import io

from ml.preprocessing.pdf_text import extract_pdf_text


def test_extracts_text_and_page_starts(sample_pdf_bytes):
    text, page_starts = extract_pdf_text(io.BytesIO(sample_pdf_bytes))
    assert "SERVICES AGREEMENT" in text
    assert page_starts[0] == 0
    assert page_starts == sorted(page_starts)


def test_keeps_paragraph_breaks(sample_pdf_bytes):
    text, _ = extract_pdf_text(io.BytesIO(sample_pdf_bytes))
    assert "\n\n" in text
