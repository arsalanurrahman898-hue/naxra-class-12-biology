"""Render named pages from the local scan at readable resolution for manual audit."""

from pathlib import Path
import sys

import pypdfium2 as pdfium


def main() -> int:
    if len(sys.argv) < 4:
        raise SystemExit("Usage: render_pyq_pages.py <pyq.pdf> <output-dir> <one-based-page> [...]")
    source = Path(sys.argv[1])
    output_dir = Path(sys.argv[2])
    page_numbers = [int(value) for value in sys.argv[3:]]
    output_dir.mkdir(parents=True, exist_ok=True)
    document = pdfium.PdfDocument(str(source))
    for page_number in page_numbers:
        if not 1 <= page_number <= len(document):
            raise SystemExit(f"Page {page_number} is outside 1..{len(document)}")
        bitmap = document[page_number - 1].render(scale=1.8)
        output = output_dir / f"pyq-page-{page_number:03d}.png"
        bitmap.to_pil().convert("RGB").save(output, optimize=True)
        print(output)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
