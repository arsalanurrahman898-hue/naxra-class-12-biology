"""Derive exact PDF-space boxes for reviewed NCERT phrases behind visible PYQs."""

from pathlib import Path
import json

import pypdfium2 as pdfium


chapter_dir = Path(__file__).resolve().parents[1]
pdf_path = chapter_dir.parents[1] / "sources" / "ncert" / "chapter-pdfs" / "lebo101.pdf"
phrases = {
    5: ["It nourishes the developing pollen grains."],
    7: [
        "Pollen grains are generally spherical measuring about 25-50 micrometers in diameter.",
        "The hard outer layer called the exine is made up of sporopollenin which is one of the most resistant organic material known.",
        "Pollen grain exine has prominent apertures called germ pores where sporopollenin is absent.",
        "In the remaining species, the generative cell divides mitotically to give rise to the two male gametes before pollen grains are shed (3-celled stage)."
    ],
    8: ["lose viability within 30 minutes", "liquid nitrogen (-1960C)", "landing platform"],
    9: ["commonly called ovules", "junction between ovule and funicle"],
    10: ["one of the megaspores is functional", "megaspore mother cell"],
    11: ["8-nucleate is 7-celled", "filiform apparatus"],
    12: ["Geitonogamy", "invariably autogamous"],
    13: ["light and non-sticky", "water hyacinth and water lily"],
    14: ["rich in nectar", "sticky in animal pollinated flowers"],
    15: ["inbreeding depression", "self-incompatibility"],
    16: ["pistil rejects the pollen", "pollen tube growth in the style"],
    17: ["emasculation", "process is called bagging"],
    18: ["double fertilisation", "triploid primary endosperm nucleus"],
    20: ["perisperm", "false fruits"]
}

document = pdfium.PdfDocument(str(pdf_path))
output = {}
for page_number, page_phrases in phrases.items():
    page = document[page_number - 1]
    text_page = page.get_textpage()
    text = text_page.get_text_range()
    page_entries = []
    for phrase in page_phrases:
        start = text.lower().find(phrase.lower())
        if start < 0:
            page_entries.append({"phrase": phrase, "found": False})
            continue
        boxes = [text_page.get_charbox(index) for index in range(start, start + len(phrase))]
        boxes = [box for box in boxes if box]
        left, bottom = min(box[0] for box in boxes), min(box[1] for box in boxes)
        right, top = max(box[2] for box in boxes), max(box[3] for box in boxes)
        page_entries.append({"phrase": phrase, "found": True, "box": [left, bottom, right, top], "pageSize": [page.get_width(), page.get_height()]})
    output[page_number] = page_entries

print(json.dumps(output, indent=2))
