"""Render a local PYQ scan into numbered contact sheets for human visual audit."""

from pathlib import Path
import math
import sys

from PIL import Image, ImageDraw, ImageFont
import pypdfium2 as pdfium


def main() -> int:
    if len(sys.argv) != 3:
        raise SystemExit("Usage: render_pyq_contact_sheets.py <pyq.pdf> <output-dir>")
    source = Path(sys.argv[1])
    output_dir = Path(sys.argv[2])
    output_dir.mkdir(parents=True, exist_ok=True)
    document = pdfium.PdfDocument(str(source))
    cols, rows, scale = 3, 4, 0.32
    per_sheet = cols * rows
    font = ImageFont.load_default()
    for sheet_index, start in enumerate(range(0, len(document), per_sheet), start=1):
        renders = []
        for page_index in range(start, min(start + per_sheet, len(document))):
            bitmap = document[page_index].render(scale=scale)
            rendered = bitmap.to_pil().convert("RGB")
            renders.append((page_index + 1, rendered))
        tile_width = max(image.width for _, image in renders)
        tile_height = max(image.height for _, image in renders)
        canvas = Image.new("RGB", (cols * tile_width, rows * (tile_height + 22)), "#e8edf2")
        draw = ImageDraw.Draw(canvas)
        for offset, (page_number, image) in enumerate(renders):
            col, row = offset % cols, offset // cols
            x, y = col * tile_width, row * (tile_height + 22)
            canvas.paste(image, (x, y + 22))
            draw.rectangle((x, y, x + tile_width, y + 22), fill="#21334a")
            draw.text((x + 8, y + 5), f"PDF PAGE {page_number}", font=font, fill="white")
        filename = output_dir / f"pyq-contact-{sheet_index:02d}-pages-{start+1:03d}-{min(start+per_sheet, len(document)):03d}.jpg"
        canvas.save(filename, quality=88)
        print(filename)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
