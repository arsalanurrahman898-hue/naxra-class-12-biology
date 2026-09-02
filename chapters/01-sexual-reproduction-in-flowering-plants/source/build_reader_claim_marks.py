"""Build exact, sentence-level NCERT reader marks from a reviewed source manifest."""

from pathlib import Path
import json
import re

import pypdfium2 as pdfium


chapter_dir = Path(__file__).resolve().parents[1]
manifest_path = chapter_dir / "source" / "reader-claim-manifest.json"
output_path = chapter_dir / "reader-annotations.generated.js"
pdf_path = chapter_dir.parents[1] / "sources" / "ncert" / "chapter-pdfs" / "lebo101.pdf"


def normalise_with_positions(text):
    result, positions, previous_space = [], [], False
    for index, character in enumerate(text):
        if character.isspace() or character == "\ufffe":
            if not previous_space:
                result.append(" ")
                positions.append(index)
                previous_space = True
        else:
            result.append(character.lower())
            positions.append(index)
            previous_space = False
    return "".join(result).strip(), positions


def normalise_phrase(text):
    return re.sub(r"\s+", " ", text.replace("\ufffe", " ")).strip().lower()


manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
document = pdfium.PdfDocument(str(pdf_path))
marks_by_page, unresolved = {}, []
page_cache = {}

for entry in manifest:
    page_number = entry["page"]
    if page_number not in page_cache:
        page = document[page_number - 1]
        text_page = page.get_textpage()
        raw_text = text_page.get_text_range()
        normalised_text, positions = normalise_with_positions(raw_text)
        page_cache[page_number] = (page, text_page, normalised_text, positions)
    page, text_page, normalised_text, positions = page_cache[page_number]
    phrase = normalise_phrase(entry["source"])
    start = normalised_text.find(phrase)
    if start < 0:
        unresolved.append({"page": page_number, "source": entry["source"]})
        continue
    raw_indices = positions[start : start + len(phrase)]
    boxes = [text_page.get_charbox(index) for index in raw_indices]
    boxes = [box for box in boxes if box]
    width, height = page.get_width(), page.get_height()
    # A wrapped sentence must become multiple narrow, text-aligned strips.
    # Group glyphs by baseline rather than using one large bounding rectangle.
    lines = []
    for box in boxes:
        centre = (box[1] + box[3]) / 2
        line = next((item for item in lines if abs(item["centre"] - centre) <= 2.5), None)
        if line is None:
            line = {"centre": centre, "boxes": []}
            lines.append(line)
        line["boxes"].append(box)
        line["centre"] = sum((item[1] + item[3]) / 2 for item in line["boxes"]) / len(line["boxes"])
    claim_id = f"p{page_number}-{entry['id']}"
    for line in sorted(lines, key=lambda item: item["centre"], reverse=True):
        line_boxes = line["boxes"]
        left, bottom = min(box[0] for box in line_boxes), min(box[1] for box in line_boxes)
        right, top = max(box[2] for box in line_boxes), max(box[3] for box in line_boxes)
        mark = {
            "id": claim_id,
            "tone": entry["tone"],
            "top": round((height - top) / height * 100 - 0.12, 2),
            "left": round(left / width * 100 - 0.08, 2),
            "width": round((right - left) / width * 100 + 0.16, 2),
            "height": round((top - bottom) / height * 100 + 0.24, 2),
            "anchor": entry["anchor"],
            "title": entry["title"],
            "meaning": entry["meaning"],
            "exam": entry["exam"],
        }
        marks_by_page.setdefault(str(page_number), []).append(mark)

if unresolved:
    print(json.dumps({"unresolved": unresolved}, indent=2))
    raise SystemExit(1)

output_path.write_text(
    "/* Generated from reviewed, sentence-level NCERT source anchors. Do not hand-position marks. */\n"
    + "window.NAXRA_FLOWER_READER_MARKS = "
    + json.dumps(marks_by_page, ensure_ascii=False, separators=(",", ":"))
    + ";\n",
    encoding="utf-8",
)
print(json.dumps({"pages": len(marks_by_page), "marks": sum(map(len, marks_by_page.values()))}))
