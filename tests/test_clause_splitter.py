from ml.preprocessing.clause_splitter import clean_text, split_contract

CONTRACT = (
    "SERVICES AGREEMENT\n\n"
    "1. Term. This Agreement begins on the Effective Date and continues for two years. "
    "It renews automatically for successive one-year terms unless either party objects.\n\n"
    "2. Fees. Customer pays all invoices within thirty days of receipt by Northwind Analytics Inc. "
    "and keeps records of every payment."
)


def test_spans_point_into_original_text():
    spans = split_contract(CONTRACT)
    assert spans
    for start, end in spans:
        piece = CONTRACT[start:end]
        assert piece == piece.strip()
        assert piece


def test_splits_on_blank_lines_and_sentences():
    pieces = [CONTRACT[s:e] for s, e in split_contract(CONTRACT)]
    assert pieces[0] == "SERVICES AGREEMENT"
    assert pieces[2].startswith("It renews automatically")


def test_short_lead_in_stays_with_next_sentence():
    pieces = [CONTRACT[s:e] for s, e in split_contract(CONTRACT)]
    assert pieces[1].startswith("1. Term. This Agreement begins")


def test_does_not_split_after_abbreviation():
    pieces = [CONTRACT[s:e] for s, e in split_contract(CONTRACT)]
    assert any("Northwind Analytics Inc. and keeps records" in p for p in pieces)


def test_empty_text_gives_no_spans():
    assert split_contract("") == []
    assert split_contract("  \n\n  ") == []


def test_clean_text():
    assert clean_text("  Non-Compete, Section 4!  ") == "noncompete section 4"
