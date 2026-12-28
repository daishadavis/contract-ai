"""Pull the text out of an uploaded PDF contract."""
from statistics import median

import pdfplumber

# A vertical gap larger than this share of the usual line height starts a new paragraph.
PARAGRAPH_GAP = 0.6


def _page_text(page):
    """Page text with a blank line between paragraphs, judged from line spacing."""
    lines = page.extract_text_lines()
    if not lines:
        return ""
    heights = [line["bottom"] - line["top"] for line in lines]
    usual = median(heights) or 1
    out = [lines[0]["text"]]
    for previous, line in zip(lines, lines[1:]):
        gap = line["top"] - previous["bottom"]
        out.append("\n\n" if gap > PARAGRAPH_GAP * usual else "\n")
        out.append(line["text"])
    return "".join(out).strip()


def extract_pdf_text(stream):
    """Return (text, page_starts) for a PDF file object.

    Pages are joined with a blank line. page_starts[i] is the character offset
    where page i + 1 begins in text, so offsets can be mapped back to pages.
    Pages without a text layer (scans) contribute nothing.
    """
    parts = []
    page_starts = []
    offset = 0
    with pdfplumber.open(stream) as pdf:
        for page in pdf.pages:
            page_text = _page_text(page)
            page_starts.append(offset)
            parts.append(page_text)
            offset += len(page_text) + 2  # the "\n\n" added by join below
    return "\n\n".join(parts), page_starts
