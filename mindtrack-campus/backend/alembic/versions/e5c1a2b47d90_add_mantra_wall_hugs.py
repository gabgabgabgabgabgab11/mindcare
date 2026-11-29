"""Persist Mantra Wall hugs.

Revision ID: e5c1a2b47d90
Revises: fc48e0764766
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = "e5c1a2b47d90"
down_revision = "fc48e0764766"
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "mantra_wall_hugs",
        sa.Column("post_id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("user_id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("now()"), nullable=False),
        sa.ForeignKeyConstraint(["post_id"], ["mantra_wall_posts.id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["user_id"], ["profiles.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("post_id", "user_id"),
    )
    op.execute("ALTER TABLE public.mantra_wall_hugs ENABLE ROW LEVEL SECURITY")


def downgrade():
    op.drop_table("mantra_wall_hugs")
