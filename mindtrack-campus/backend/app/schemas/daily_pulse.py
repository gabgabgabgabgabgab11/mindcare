from datetime import date, datetime
from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel, Field


class DailyPulseSubmitRequest(BaseModel):
    responses: List[int] = Field(..., min_length=6, max_length=6)


class DailyPulseResponse(BaseModel):
    id: UUID
    pulse_date: date
    phq2_score: int
    gad2_score: int
    olbi_exhaustion_score: int
    olbi_disengagement_score: int
    created_at: datetime
    disclaimer: str = (
        "The Daily Wellness Pulse is a brief self-reflection using adapted items. "
        "It is not a validated daily screening, diagnosis, or clinical risk score."
    )


class DailyPulseTodayResponse(BaseModel):
    completed: bool
    checkin: Optional[DailyPulseResponse] = None
