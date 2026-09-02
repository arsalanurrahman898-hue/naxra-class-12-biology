"""Print exact NCERT text-character boxes for a supplied phrase on one PDF page."""

from pathlib import Path
import sys

import pypdfium2 as pdfium


if len(sys.argv) != 4:
    raise SystemExit("Usage: inspect_text_boxes.py <pdf> <one-based-page> <phrase>")

document = pdfium.PdfDocument(str(Path(sys.argv[1])))
page = document[int(sys.argv[2]) - 1]
text_page = page.get_textpage()
text = text_page.get_text_range()
phrase = sys.argv[3]
start = text.lower().find(phrase.lower())
if start < 0:
    raise SystemExit(f"Phrase not found. Text preview: {text[:500]!r}")

boxes = [text_page.get_charbox(index) for index in range(start, start + len(phrase))]
boxes = [box for box in boxes if box]
left = min(box[0] for box in boxes)
bottom = min(box[1] for box in boxes)
right = max(box[2] for box in boxes)
top = max(box[3] for box in boxes)
print({"pageWidth": page.get_width(), "pageHeight": page.get_height(), "phrase": phrase, "start": start, "box": [left, bottom, right, top]})
