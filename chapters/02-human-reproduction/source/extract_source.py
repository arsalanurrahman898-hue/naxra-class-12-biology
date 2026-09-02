"""Render the local official NCERT Human Reproduction chapter page by page."""

from pathlib import Path
import json

import pypdfium2 as pdfium


chapter_dir = Path(__file__).resolve().parents[1]
pdf_path = chapter_dir.parents[1] / "sources" / "ncert" / "chapter-pdfs" / "lebo102.pdf"
text_path = chapter_dir / "source" / "ncert-pages.json"
image_dir = chapter_dir / "assets" / "ncert-pages"
image_dir.mkdir(parents=True, exist_ok=True)

document = pdfium.PdfDocument(str(pdf_path))
pages = []
for index in range(len(document)):
    page = document[index]
    pages.append({"page": index + 1, "text": page.get_textpage().get_text_range()})
    page.render(scale=1.55).to_pil().save(image_dir / f"page-{index + 1:02d}.webp", "WEBP", quality=88, method=6)

text_path.write_text(json.dumps({"source": str(pdf_path), "pages": pages}, indent=2, ensure_ascii=False), encoding="utf-8")
print(json.dumps({"pages": len(document), "rendered": len(pages), "textFile": str(text_path)}))
