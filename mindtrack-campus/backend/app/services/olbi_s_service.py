from dataclasses import dataclass


# Student adaptation of the Oldenburg Burnout Inventory (OLBI-S), described by
# Reis, Xanthopoulou & Tsaousis (2015), doi:10.1016/j.burn.2014.11.001.
# This is descriptive reflection only; no clinical cutoffs are defined here.
OLBI_S_ITEMS: list[str] = [
    "I always find new and interesting aspects in my studies.",
    "It happens more and more often that I talk about my studies in a negative way.",
    "Lately, I tend to think less about my academic tasks and do them almost mechanically.",
    "I find my studies to be a positive challenge.",
    "Over time, one can become disconnected from this type of study.",
    "Sometimes I feel sickened by my studies.",
    "This is the only field of study that I can imagine myself doing.",
    "I feel more and more engaged in my studies.",
    "There are days when I feel tired before I arrive in class or start studying.",
    "After a class or after studying, I tend to need more time than in the past to relax and feel better.",
    "I can tolerate the pressure of my studies very well.",
    "While studying, I often feel emotionally drained.",
    "After a class or after studying, I have enough energy for my leisure activities.",
    "After a class or after studying, I usually feel worn out and weary.",
    "I can usually manage my study-related workload well.",
    "When I study, I usually feel energized.",
]

OLBI_S_SCALE = {
    1: "Strongly agree",
    2: "Agree",
    3: "Disagree",
    4: "Strongly disagree",
}

# Item numbers from OLBI-S wording (1-based), negatively phrased items.
# With this response scale (1 = strongly agree), reverse these so higher
# values consistently mean more exhaustion/disengagement experiences.
_REVERSE_SCORE = {2, 3, 5, 6, 9, 10, 12, 14}

# OLBI-S subscales are interleaved in the questionnaire, not grouped into the
# first and last eight questions.
_DISENGAGEMENT_ITEMS = (1, 3, 6, 7, 9, 11, 13, 15)
_EXHAUSTION_ITEMS = (2, 4, 5, 8, 10, 12, 14, 16)


@dataclass(frozen=True)
class OlbiSScoringResult:
    total_score: int
    severity: str = "descriptive"
    escalated: bool = False
    exhaustion_mean: float = 0.0
    disengagement_mean: float = 0.0


class InvalidOlbiSResponsesError(ValueError):
    pass


def score_olbi_s(responses: list[int]) -> OlbiSScoringResult:
    if len(responses) != 16 or any(type(value) is not int or value not in (1, 2, 3, 4) for value in responses):
        raise InvalidOlbiSResponsesError("OLBI-S requires 16 answers, each from 1 to 4.")
    scored = [5 - value if index in _REVERSE_SCORE else value for index, value in enumerate(responses, 1)]
    disengagement = [scored[item - 1] for item in _DISENGAGEMENT_ITEMS]
    exhaustion = [scored[item - 1] for item in _EXHAUSTION_ITEMS]
    return OlbiSScoringResult(
        total_score=sum(scored),
        exhaustion_mean=round(sum(exhaustion) / 8, 2),
        disengagement_mean=round(sum(disengagement) / 8, 2),
    )
