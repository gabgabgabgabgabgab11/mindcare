"""Add once-per-day Daily Wellness Pulse storage.

Revision ID: b8a4d2f931c0
Revises: f17a9c2d4e60
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision: str = "b8a4d2f931c0"
down_revision: Union[str, Sequence[str], None] = "f17a9c2d4e60"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "daily_pulse_checkins",
        sa.Column("id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("user_id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("pulse_date", sa.Date(), nullable=False),
        sa.Column("item_responses", sa.JSON(), nullable=False),
        sa.Column("phq2_score", sa.Integer(), nullable=False),
        sa.Column("gad2_score", sa.Integer(), nullable=False),
        sa.Column("olbi_exhaustion_score", sa.Integer(), nullable=False),
        sa.Column("olbi_disengagement_score", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["user_id"], ["profiles.id"]),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("user_id", "pulse_date", name="uq_daily_pulse_user_date"),
    )
    op.create_index(op.f("ix_daily_pulse_checkins_user_id"), "daily_pulse_checkins", ["user_id"], unique=False)


def downgrade() -> None:
    op.drop_index(op.f("ix_daily_pulse_checkins_user_id"), table_name="daily_pulse_checkins")
    op.drop_table("daily_pulse_checkins")
