"""Render the Chapter 4 section from the local official NCERT PDF."""
from pathlib import Path
import json
import pypdfium2 as pdfium

chapter_dir=Path(__file__).resolve().parents[1]
pdf_path=chapter_dir.parents[1]/'sources'/'ncert'/'chapter-pdfs'/'lebo104.pdf'
text_path=chapter_dir/'source'/'ncert-pages.json'
image_dir=chapter_dir/'assets'/'ncert-pages'; image_dir.mkdir(parents=True,exist_ok=True)
document=pdfium.PdfDocument(str(pdf_path)); pages=[]
for index in range(2,len(document)):
    page=document[index]; number=index-1
    pages.append({'page':number,'sourcePdfPage':index+1,'text':page.get_textpage().get_text_range()})
    page.render(scale=1.42).to_pil().save(image_dir/f'page-{number:02d}.webp','WEBP',quality=86,method=6)
text_path.write_text(json.dumps({'source':str(pdf_path),'pages':pages},indent=2,ensure_ascii=False),encoding='utf-8')
print(json.dumps({'pages':len(pages),'rendered':len(pages),'textFile':str(text_path)}))
