import io

import pytest

from api.app import MAX_CONTRACT_CHARS, create_app


class FakePipeline:
    """Stands in for LegalRiskPipeline so tests don't load the model."""

    def analyze(self, clause):
        return "Non-Compete", "High"

    def analyze_contract(self, text):
        return [{
            "start": 0, "end": 10, "text": text[:10], "clause_type": "Non-Compete",
            "risk_level": "High", "confidence": 0.9, "highlighted": True,
        }]


@pytest.fixture
def client():
    return create_app(FakePipeline()).test_client()


def upload(client, data, filename="contract.pdf"):
    return client.post("/analyze-file", data={"file": (io.BytesIO(data), filename)},
                       content_type="multipart/form-data")


def test_analyze(client):
    response = client.post("/analyze", json={"clause": "No competing."})
    assert response.status_code == 200
    assert response.get_json() == {"clause_type": "Non-Compete", "risk_level": "High"}


@pytest.mark.parametrize("body", [{}, {"clause": ""}, {"clause": "   "}])
def test_analyze_missing_clause(client, body):
    assert client.post("/analyze", json=body).status_code == 400


def test_analyze_contract(client):
    response = client.post("/analyze-contract", json={"contract": "A contract text."})
    assert response.status_code == 200
    assert response.get_json()["segments"][0]["risk_level"] == "High"


@pytest.mark.parametrize("body", [{}, {"contract": " "}, {"contract": 5}])
def test_analyze_contract_missing(client, body):
    assert client.post("/analyze-contract", json=body).status_code == 400


def test_analyze_contract_too_long(client):
    response = client.post("/analyze-contract", json={"contract": "a" * (MAX_CONTRACT_CHARS + 1)})
    assert response.status_code == 413


def test_file_missing(client):
    assert client.post("/analyze-file", data={}, content_type="multipart/form-data").status_code == 400


def test_file_not_pdf(client):
    assert upload(client, b"just some text", "notes.txt").status_code == 415


def test_file_broken_pdf(client):
    assert upload(client, b"%PDF-1.7 this is not really a pdf").status_code == 422


def test_file_sample_pdf(client, sample_pdf_bytes):
    response = upload(client, sample_pdf_bytes, "sample-contract.pdf")
    assert response.status_code == 200
    body = response.get_json()
    assert body["filename"] == "sample-contract.pdf"
    assert body["pages"] >= 1
    assert body["segments"][0]["page"] == 1
