from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.profile import Profile
from app.schemas.assessment import OlbiSHistoryItem, OlbiSQuestionsResponse, OlbiSResultResponse, OlbiSSubmitRequest
from app.security.consent_gate import require_consent
from app.services.assessment_repository import create_assessment_submission, get_assessment_history_for_user, get_assessment_result_for_user
from app.services.olbi_s_service import OLBI_S_ITEMS, OLBI_S_SCALE, InvalidOlbiSResponsesError, score_olbi_s

router = APIRouter(prefix="/api/v1/assessments/olbi-s", tags=["assessments"])


def _result(result) -> OlbiSResultResponse:
    return OlbiSResultResponse(
        id=result.id,
        severity_band=result.severity_band,
        qualitative_feedback="Your two scores summarize study exhaustion and disengagement separately. They are descriptive and have no clinical cutoff.",
        escalated=False,
        exhaustion_mean=result.exhaustion_mean,
        disengagement_mean=result.disengagement_mean,
        created_at=result.created_at,
    )


@router.get("", response_model=OlbiSQuestionsResponse)
def questions():
    return OlbiSQuestionsResponse(scale=OLBI_S_SCALE, items=OLBI_S_ITEMS)


@router.post("", response_model=OlbiSResultResponse, status_code=status.HTTP_201_CREATED)
def submit(payload: OlbiSSubmitRequest, profile: Profile = Depends(require_consent), db: Session = Depends(get_db)):
    try:
        scoring = score_olbi_s(payload.responses)
    except InvalidOlbiSResponsesError as exc:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(exc))
    result = create_assessment_submission(db, profile.id, "olbi_s", payload.responses, scoring)
    return _result(result)


@router.get("/history", response_model=list[OlbiSHistoryItem])
def history(profile: Profile = Depends(require_consent), db: Session = Depends(get_db)):
    return [_result(item) for item in get_assessment_history_for_user(db, profile.id, "olbi_s")]


@router.get("/{result_id}", response_model=OlbiSResultResponse)
def get_result(result_id: UUID, profile: Profile = Depends(require_consent), db: Session = Depends(get_db)):
    result = get_assessment_result_for_user(db, profile.id, result_id)
    if result.assessment_code != "olbi_s":
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Result not found")
    return _result(result)
