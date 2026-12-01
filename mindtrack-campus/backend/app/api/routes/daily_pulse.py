from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.profile import Profile
from app.schemas.daily_pulse import DailyPulseResponse, DailyPulseSubmitRequest, DailyPulseTodayResponse
from app.security.consent_gate import require_consent
from app.services.daily_pulse_service import create_daily_pulse, get_today_pulse, list_daily_pulses

router = APIRouter(prefix="/api/v1/wellness/daily-pulse", tags=["daily-wellness-pulse"])


def _to_response(pulse) -> DailyPulseResponse:
    return DailyPulseResponse(
        id=pulse.id,
        pulse_date=pulse.pulse_date,
        phq2_score=pulse.phq2_score,
        gad2_score=pulse.gad2_score,
        olbi_exhaustion_score=pulse.olbi_exhaustion_score,
        olbi_disengagement_score=pulse.olbi_disengagement_score,
        created_at=pulse.created_at,
    )


@router.get("/today", response_model=DailyPulseTodayResponse)
def today(profile: Profile = Depends(require_consent), db: Session = Depends(get_db)):
    pulse = get_today_pulse(db, profile.id)
    return DailyPulseTodayResponse(completed=pulse is not None, checkin=_to_response(pulse) if pulse else None)


@router.get("/history", response_model=list[DailyPulseResponse])
def history(profile: Profile = Depends(require_consent), db: Session = Depends(get_db)):
    return [_to_response(pulse) for pulse in list_daily_pulses(db, profile.id)]


@router.post("", response_model=DailyPulseResponse, status_code=status.HTTP_201_CREATED)
def submit(payload: DailyPulseSubmitRequest, profile: Profile = Depends(require_consent), db: Session = Depends(get_db)):
    return _to_response(create_daily_pulse(db, profile.id, payload.responses))
