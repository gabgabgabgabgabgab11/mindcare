import uuid
from datetime import date, datetime, timezone

from sqlalchemy import Column, Date, DateTime, ForeignKey, Integer, JSON, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID as PG_UUID

from app.db.session import Base


class DailyPulseCheckIn(Base):
    """Daily, descriptive six-item pulse; deliberately separate from baseline scales."""

    __tablename__ = "daily_pulse_checkins"
    __table_args__ = (UniqueConstraint("user_id", "pulse_date", name="uq_daily_pulse_user_date"),)

    id = Column(PG_UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(PG_UUID(as_uuid=True), ForeignKey("profiles.id"), nullable=False, index=True)
    pulse_date = Column(Date, nullable=False, default=date.today)
    item_responses = Column(JSON, nullable=False)
    phq2_score = Column(Integer, nullable=False)
    gad2_score = Column(Integer, nullable=False)
    olbi_exhaustion_score = Column(Integer, nullable=False)
    olbi_disengagement_score = Column(Integer, nullable=False)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False)
