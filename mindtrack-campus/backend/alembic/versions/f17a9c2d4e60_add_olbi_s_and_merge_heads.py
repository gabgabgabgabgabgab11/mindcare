"""Add descriptive OLBI-S assessment fields and merge current heads.

Revision ID: f17a9c2d4e60
Revises: d3f4a8c12b67, e5c1a2b47d90
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "f17a9c2d4e60"
down_revision: Union[str, Sequence[str], None] = ("d3f4a8c12b67", "e5c1a2b47d90")
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_constraint("ck_assessment_code", "assessment_responses", type_="check")
    op.create_check_constraint(
        "ck_assessment_code",
        "assessment_responses",
        "assessment_code IN ('phq9', 'gad7', 'olbi_s')",
    )
    op.add_column("assessment_results", sa.Column("exhaustion_mean", sa.Float(), nullable=True))
    op.add_column("assessment_results", sa.Column("disengagement_mean", sa.Float(), nullable=True))


def downgrade() -> None:
    op.drop_column("assessment_results", "disengagement_mean")
    op.drop_column("assessment_results", "exhaustion_mean")
    op.drop_constraint("ck_assessment_code", "assessment_responses", type_="check")
    op.create_check_constraint(
        "ck_assessment_code",
        "assessment_responses",
        "assessment_code IN ('phq9', 'gad7')",
    )
