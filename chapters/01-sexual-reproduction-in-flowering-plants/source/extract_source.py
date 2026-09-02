from pathlib import Path
import json
import pypdfium2 as pdfium

chapter_dir = Path(__file__).resolve().parents[1]
pdf_path = chapter_dir.parents[1] / "sources" / "ncert" / "chapter-pdfs" / "lebo101.pdf"
text_path = chapter_dir / "source" / "ncert-pages.json"
image_dir = chapter_dir / "assets" / "ncert-pages"
image_dir.mkdir(parents=True, exist_ok=True)

# Pdfium reads the official figure-heavy source page by page without altering it.
document = pdfium.PdfDocument(str(pdf_path))
page_text = []
for index in range(len(document)):
    page = document[index]
    page_text.append({"page": index + 1, "text": page.get_textpage().get_text_range()})
    image = page.render(scale=1.55).to_pil()
    image.save(image_dir / f"page-{index + 1:02d}.webp", "WEBP", quality=88, method=6)
text_path.write_text(json.dumps({"source": str(pdf_path), "pages": page_text}, indent=2, ensure_ascii=False), encoding="utf-8")

print(json.dumps({"pages": len(document), "rendered": len(document), "textFile": str(text_path), "imageDir": str(image_dir)}))
