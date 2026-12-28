from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
SAMPLE_PDF = ROOT / "frontend" / "public" / "sample-contract.pdf"


@pytest.fixture
def sample_pdf_bytes():
    return SAMPLE_PDF.read_bytes()
