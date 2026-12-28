import pytest

from ml.risk.risk_scorer import risk_map, score_clause


@pytest.mark.parametrize("label, level", [
    ("Non-Compete", "High"),
    ("non-compete", "High"),
    ("NON-COMPETE", "High"),
])
def test_case_insensitive(label, level):
    assert score_clause(label) == level


def test_every_level_is_known():
    assert set(risk_map.values()) <= {"High", "Medium", "Low"}


def test_unknown_label():
    assert score_clause("Not A Clause Type") == "Unknown"
