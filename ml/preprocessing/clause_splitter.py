"""Preprocessing and cleaning the data to train our model"""
import pandas as pd
import re


def clean_text(text):
    """Clean and normalize text"""
    clean = text.lower()
    clean = re.sub(r'[^a-zA-Z0-9\s]', '', clean)
    clean = clean.strip()
    return clean

PARAGRAPH_BREAK = re.compile(r"\n\s*\n")
SENTENCE_BREAK = re.compile(r"(?<=[.;])\s+(?=[A-Z0-9(\"\u201c])")
ABBREVIATIONS = {"inc", "ltd", "llc", "co", "corp", "no", "nos", "sec", "art",
                 "mr", "mrs", "ms", "dr", "e.g", "i.e", "u.s", "vs", "etc"}
MIN_PIECE_WORDS = 5


def _trim(text, start, end):
    """Shrink a span so it doesn't start or end with whitespace."""
    while start < end and text[start].isspace():
        start += 1
    while end > start and text[end - 1].isspace():
        end -= 1
    return start, end


def split_contract(text):
    """Split a contract into paragraph and sentence pieces.

    Returns (start, end) character offsets into the original text, so callers
    can highlight the exact source text.
    """
    spans = []
    para_start = 0
    breaks = [(m.start(), m.end()) for m in PARAGRAPH_BREAK.finditer(text)]
    breaks.append((len(text), len(text)))

    for para_end, next_start in breaks:
        piece_start = para_start
        for m in SENTENCE_BREAK.finditer(text, para_start, para_end):
            words = text[piece_start:m.start()].split()
            # Keep numbers and short headings ("1. Term.") with the sentence after them.
            if len(words) < MIN_PIECE_WORDS:
                continue
            if words[-1].rstrip(".;").lower() in ABBREVIATIONS:
                continue
            spans.append(_trim(text, piece_start, m.start()))
            piece_start = m.end()
        spans.append(_trim(text, piece_start, para_end))
        para_start = next_start

    return [(s, e) for s, e in spans if e > s]


def drop_columns(df):
    """Remove columns we don't need from our dataset"""
    new_df = df.drop(columns=['file_name', 'pages', 'start_at', 'end_at'])
    return new_df

def preprocessing():
    """Processing data"""
    from ml.data.cuad_loader import load_cuad  # imported here so split_contract stays light

    df = load_cuad()
    new_df = drop_columns(df).copy()
    new_df["clause"] = new_df["clause"].apply(clean_text)
    
    return new_df



if __name__ == "__main__":
    df = preprocessing()
    print(df.head(3))
    print(df.shape)