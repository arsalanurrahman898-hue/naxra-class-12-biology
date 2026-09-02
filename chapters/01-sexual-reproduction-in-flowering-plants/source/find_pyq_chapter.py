"""List pages in the local PYQ scan that contain chapter-title terms.

This only narrows the visual-audit range. It never treats OCR text as verified
question data; each candidate page must still be rendered and checked by eye.
"""

from pathlib import Path
import sys

import pypdfium2 as pdfium


def extract_text(page) -> str:
    text_page = page.get_textpage()
    return text_page.get_text_range().replace("\r", " ").replace("\n", " ")


def main() -> int:
    if len(sys.argv) != 2:
        raise SystemExit("Usage: find_pyq_chapter.py <pyq.pdf>")
    source = Path(sys.argv[1])
    document = pdfium.PdfDocument(str(source))
    terms = ("sexual reproduction", "flowering plants", "pollination", "double fertilisation")
    matches = []
    for index in range(len(document)):
        text = extract_text(document[index])
        normalized = " ".join(text.lower().split())
        found = [term for term in terms if term in normalized]
        if found:
            matches.append({"pdfPage": index + 1, "terms": found, "excerpt": normalized[:260]})
    print({"pages": len(document), "matches": matches})
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
