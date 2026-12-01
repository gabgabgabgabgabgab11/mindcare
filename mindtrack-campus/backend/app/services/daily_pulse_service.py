from datetime import date, datetime, timedelta, timezone

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.assessment import AssessmentResult
from app.models.daily_pulse import DailyPulseCheckIn

# Manila uses UTC+8 year-round. A fixed offset avoids requiring the optional
# system IANA timezone database on Windows installations.
PULSE_TIMEZONE = timezone(timedelta(hours=8), name="Asia/Manila")


def current_pulse_date() -> date:
    return datetime.now(PULSE_TIMEZONE).date()


def get_completed_baselines(db: Session, user_id) -> set[str]:
    return set(db.execute(
        select(AssessmentResult.assessment_code)
        .where(
            AssessmentResult.user_id == user_id,
            AssessmentResult.assessment_code.in_(("phq9", "gad7", "olbi_s")),
        )
        .distinct()
    ).scalars().all())


def get_today_pulse(db: Session, user_id) -> DailyPulseCheckIn | None:
    return db.execute(
        select(DailyPulseCheckIn).where(
            DailyPulseCheckIn.user_id == user_id,
            DailyPulseCheckIn.pulse_date == current_pulse_date(),
        )
    ).scalar_one_or_none()


def create_daily_pulse(db: Session, user_id, responses: list[int]) -> DailyPulseCheckIn:
    missing = {"phq9", "gad7", "olbi_s"} - get_completed_baselines(db, user_id)
    if missing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Complete the PHQ-9, GAD-7, and OLBI-S baseline assessments before your Daily Wellness Pulse.",
        )
    if len(responses) != 6 or any(type(v) is not int or not 0 <= v <= 3 for v in responses[:4]) or any(type(v) is not int or not 1 <= v <= 4 for v in responses[4:]):
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Answers must use the displayed choices for each item.")
    pulse_date = current_pulse_date()
    if get_today_pulse(db, user_id):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="You have already completed today's Daily Wellness Pulse.")

    pulse = DailyPulseCheckIn(
        user_id=user_id,
        pulse_date=pulse_date,
        item_responses=responses,
        phq2_score=sum(responses[:2]),
        gad2_score=sum(responses[2:4]),
        # OLBI's two negatively worded items are reverse-coded to match its
        # full baseline scoring direction (1-4); they have no daily cutoff.
        olbi_exhaustion_score=5 - responses[4],
        olbi_disengagement_score=5 - responses[5],
    )
    db.add(pulse)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="You have already completed today's Daily Wellness Pulse.")
    db.refresh(pulse)
    return pulse


def list_daily_pulses(db: Session, user_id) -> list[DailyPulseCheckIn]:
    return list(db.execute(
        select(DailyPulseCheckIn)
        .where(DailyPulseCheckIn.user_id == user_id)
        .order_by(DailyPulseCheckIn.pulse_date.desc())
    ).scalars().all())
