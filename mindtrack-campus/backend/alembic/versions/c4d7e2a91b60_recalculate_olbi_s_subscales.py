"""Recalculate stored OLBI-S results with interleaved subscales.

Revision ID: c4d7e2a91b60
Revises: b8a4d2f931c0
"""
from typing import Sequence, Union

from alembic import context, op
import sqlalchemy as sa


revision: str = "c4d7e2a91b60"
down_revision: Union[str, Sequence[str], None] = "b8a4d2f931c0"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


DISENGAGEMENT_ITEMS = (1, 3, 6, 7, 9, 11, 13, 15)
EXHAUSTION_ITEMS = (2, 4, 5, 8, 10, 12, 14, 16)
REVERSED_ITEMS = {2, 3, 5, 6, 9, 10, 12, 14}


def upgrade() -> None:
    if context.is_offline_mode():
        return
    connection = op.get_bind()
    rows = connection.execute(
        sa.text(
            """SELECT r.id, r.item_scores
               FROM assessment_results AS r
               JOIN assessment_responses AS a ON a.id = r.response_id
               WHERE r.assessment_code = 'olbi_s'
                 AND a.assessment_code = 'olbi_s'"""
        )
    ).mappings()

    for row in rows:
        answers = row["item_scores"]
        if not isinstance(answers, list) or len(answers) != 16:
            continue
        if any(type(value) is not int or value not in (1, 2, 3, 4) for value in answers):
            continue

        scored = [5 - value if item in REVERSED_ITEMS else value for item, value in enumerate(answers, 1)]
        exhaustion = sum(scored[item - 1] for item in EXHAUSTION_ITEMS) / 8
        disengagement = sum(scored[item - 1] for item in DISENGAGEMENT_ITEMS) / 8
        connection.execute(
            sa.text(
                """UPDATE assessment_results
                   SET total_score = :total_score,
                       exhaustion_mean = :exhaustion_mean,
                       disengagement_mean = :disengagement_mean
                   WHERE id = :result_id"""
            ),
            {
                "total_score": sum(scored),
                "exhaustion_mean": round(exhaustion, 2),
                "disengagement_mean": round(disengagement, 2),
                "result_id": row["id"],
            },
        )


def downgrade() -> None:
    # The original per-item responses are preserved, but the old grouping was
    # not a meaningful OLBI-S subscale calculation, so it is not restored.
    pass
