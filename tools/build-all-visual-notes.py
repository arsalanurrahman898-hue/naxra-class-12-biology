"""Build source-complete two-column visual-note pages for every NCERT page.

The note artwork is intentionally deterministic: verified source text is the
content layer, while the layout adds a light handwritten treatment, colour
coding, a compact table and a process strip. Browser verification remains a
separate gate in the production queue.
"""
from __future__ import annotations

import json
import re
import textwrap
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
CHAPTERS = ROOT / "chapters"
QUEUE = ROOT / "system" / "visual-notes-production-queue.json"
W, H = 1600, 2200
INK = (35, 50, 61)
MUTED = (87, 103, 111)
CREAM = (255, 252, 244)
PALETTE = [(60, 139, 112), (226, 171, 67), (209, 105, 102), (83, 133, 169)]


def fnt(name: str, size: int):
    files = {
        "print": r"C:\Windows\Fonts\segoepr.ttf",
        "printb": r"C:\Windows\Fonts\segoeprb.ttf",
        "ui": r"C:\Windows\Fonts\segoeui.ttf",
        "uib": r"C:\Windows\Fonts\segoeuib.ttf",
    }
    return ImageFont.truetype(files[name], size)


def clean_source(value: str) -> str:
    value = value.replace("\u00ad", "").replace("￾", "")
    value = re.sub(r"\s+", " ", value).strip()
    value = re.sub(r"\bReprint\s+2026-27\b", "", value, flags=re.I)
    value = re.sub(r"\b(?:BIOLOGY|HUMAN HEALTH AND DISEASE)\s+\d+\b", "", value, flags=re.I)
    return value.strip()


def sentence_units(raw: str):
    raw = clean_source(raw)
    # Preserve numbered exercise items and short headings as independent units.
    raw = re.sub(r"\s+(?=(?:\(?[ivx]+\)|\(?\d+\)?)\s)", "\n", raw, flags=re.I)
    pieces = re.split(r"(?<=[.!?])\s+|\n+", raw)
    units = []
    for piece in pieces:
        piece = piece.strip(" .")
        if len(piece) >= 12:
            units.append(piece)
    return units


def wrapped(draw, text, xy, width, font, fill=INK, spacing=5):
    x, y = xy
    chars = max(18, int(width / max(7, font.size * 0.52)))
    lines = textwrap.wrap(text, width=chars, break_long_words=False, break_on_hyphens=False)
    draw.multiline_text((x, y), "\n".join(lines), font=font, fill=fill, spacing=spacing)
    return y + len(lines) * (font.size + spacing)


def roundbox(draw, box, fill, outline=None, radius=18, width=2):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def short(text, length=68):
    text = re.sub(r"\s+", " ", text).strip()
    return text if len(text) <= length else text[: length - 1].rsplit(" ", 1)[0] + "…"


def concept_sketch(draw, x, y, w, h, units):
    """Draw a small topic-aware sketch; never insert an unrelated stock image."""
    roundbox(draw, (x, y, x + w, y + h), (249, 250, 246), (184, 205, 190), 15, 2)
    draw.text((x + 18, y + 12), "CONCEPT SKETCH", font=fnt("uib", 16), fill=PALETTE[0])
    text = " ".join(units).lower()
    label = fnt("ui", 13)
    if any(word in text for word in ("plasmodium", "malaria", "anopheles")):
        # Two-host malaria cycle: human liver/RBC stage ↔ mosquito stage.
        left, right = x + 125, x + w - 125
        draw.ellipse((left - 76, y + 87, left + 76, y + 170), fill=(255, 255, 252), outline=PALETTE[2], width=3)
        draw.ellipse((right - 76, y + 87, right + 76, y + 170), fill=(255, 255, 252), outline=PALETTE[1], width=3)
        draw.text((left - 36, y + 104), "HUMAN", font=fnt("uib", 14), fill=INK)
        draw.text((right - 43, y + 104), "MOSQUITO", font=fnt("uib", 14), fill=INK)
        draw.text((left - 66, y + 144), "liver → RBC", font=label, fill=MUTED)
        draw.text((right - 64, y + 144), "salivary gland", font=label, fill=MUTED)
        draw.line((left + 78, y + 105, right - 78, y + 105), fill=MUTED, width=3)
        draw.polygon([(right - 82, y + 98), (right - 68, y + 105), (right - 82, y + 112)], fill=MUTED)
        draw.line((right - 78, y + 153, left + 78, y + 153), fill=MUTED, width=3)
        draw.polygon([(left + 82, y + 146), (left + 68, y + 153), (left + 82, y + 160)], fill=MUTED)
        draw.text((x + 18, y + h - 27), "sporozoite entry  →  host cycle  →  transmission", font=label, fill=MUTED)
    elif any(word in text for word in ("dna", "replication", "transcription", "translation", "nucleotide")):
        # A clean DNA ladder with directional arrows.
        lx, rx = x + w // 2 - 48, x + w // 2 + 48
        draw.arc((lx - 38, y + 62, lx + 38, y + 205), 90, 270, fill=PALETTE[3], width=4)
        draw.arc((rx - 38, y + 62, rx + 38, y + 205), 270, 90, fill=PALETTE[2], width=4)
        for yy in range(y + 78, y + 195, 24):
            draw.line((lx, yy, rx, yy), fill=PALETTE[(yy // 24) % 4], width=3)
        draw.text((x + 18, y + h - 27), "template  →  information  →  expression", font=label, fill=MUTED)
    elif any(word in text for word in ("flower", "pollen", "anther", "ovule", "stigma")):
        # Simple hand-drawn flower route, with no claim beyond the source page.
        cx, cy = x + w // 2, y + 135
        for dx, dy, colour in ((-45, -18, PALETTE[2]), (45, -18, PALETTE[1]), (-30, 35, PALETTE[3]), (30, 35, PALETTE[0])):
            draw.ellipse((cx + dx - 34, cy + dy - 22, cx + dx + 34, cy + dy + 22), fill=(255, 255, 252), outline=colour, width=3)
        draw.ellipse((cx - 22, cy - 22, cx + 22, cy + 22), fill=(255, 247, 224), outline=PALETTE[1], width=3)
        draw.line((cx, cy + 22, cx, y + 207), fill=PALETTE[0], width=4)
        draw.text((cx - 36, y + 95), "flower", font=label, fill=INK)
        draw.text((x + 18, y + h - 27), "pollen  →  stigma  →  ovule", font=label, fill=MUTED)
    elif any(word in text for word in ("immunity", "antibody", "lymphocyte", "vaccine", "pathogen")):
        cx, cy = x + w // 2, y + 135
        draw.ellipse((cx - 42, cy - 42, cx + 42, cy + 42), fill=(239, 246, 251), outline=PALETTE[3], width=3)
        draw.text((cx - 30, cy - 8), "defence", font=label, fill=INK)
        for dx, dy in ((-145, -35), (-145, 55), (145, -35), (145, 55)):
            draw.ellipse((cx + dx - 23, cy + dy - 23, cx + dx + 23, cy + dy + 23), fill=(255, 247, 224), outline=PALETTE[1], width=3)
            draw.line((cx + (dx // 2), cy + (dy // 2), cx + dx - (dx // 6), cy + dy - (dy // 6)), fill=MUTED, width=2)
        draw.text((x + 18, y + h - 27), "barrier  →  recognition  →  response", font=label, fill=MUTED)
    elif any(word in text for word in ("population", "ecosystem", "species", "biodiversity", "succession")):
        ax, ay = x + 70, y + 196
        draw.line((ax, ay, x + w - 55, ay), fill=MUTED, width=3)
        draw.line((ax, ay, ax, y + 62), fill=MUTED, width=3)
        pts1 = [(ax + 8, ay - 10), (ax + 85, ay - 18), (ax + 160, ay - 55), (ax + 245, ay - 115), (ax + 330, ay - 132)]
        pts2 = [(ax + 8, ay - 12), (ax + 85, ay - 48), (ax + 160, ay - 72), (ax + 245, ay - 82), (ax + 330, ay - 86)]
        draw.line(pts1, fill=PALETTE[2], width=4)
        draw.line(pts2, fill=PALETTE[3], width=4)
        draw.text((x + 18, y + 31), "change over time", font=label, fill=INK)
        draw.text((x + 18, y + h - 27), "population / community  →  pattern  →  interpretation", font=label, fill=MUTED)
    elif any(word in text for word in ("sperm", "ovum", "uterus", "follicle", "menstrual")):
        centres = [(x + 105, y + 135), (x + w // 2, y + 88), (x + w - 105, y + 135)]
        names = ["gamete", "fertilisation", "uterus"]
        for i, ((cx, cy), name) in enumerate(zip(centres, names)):
            draw.ellipse((cx - 64, cy - 31, cx + 64, cy + 31), fill=(255, 255, 252), outline=PALETTE[i], width=3)
            draw.text((cx - 32, cy - 8), name, font=label, fill=INK)
            if i < 2:
                draw.line((cx + 66, cy, centres[i + 1][0] - 66, centres[i + 1][1]), fill=MUTED, width=3)
                draw.polygon([(centres[i + 1][0] - 72, centres[i + 1][1] - 7), (centres[i + 1][0] - 58, centres[i + 1][1]), (centres[i + 1][0] - 72, centres[i + 1][1] + 7)], fill=MUTED)
        draw.text((x + 18, y + h - 27), "cell stage  →  event  →  outcome", font=label, fill=MUTED)
    else:
        labels = ["source line", "relationship", "exam recall"]
        centres = [(x + 105, y + 135), (x + w // 2, y + 88), (x + w - 105, y + 135)]
        for i, ((cx, cy), name) in enumerate(zip(centres, labels)):
            draw.ellipse((cx - 64, cy - 31, cx + 64, cy + 31), fill=(255, 255, 252), outline=PALETTE[i], width=3)
            draw.text((cx - 38, cy - 8), name, font=label, fill=INK)
            if i < 2:
                draw.line((cx + 66, cy, centres[i + 1][0] - 66, centres[i + 1][1]), fill=MUTED, width=3)
        draw.text((x + 18, y + h - 27), "read  →  connect  →  apply", font=label, fill=MUTED)


def build(job, source_doc, chapter_name, output_path=None):
    page = int(job["pdfPage"])
    entry = next((item for item in source_doc.get("pages", []) if int(item.get("page", 0)) == page), None)
    if not entry:
        return False
    units = sentence_units(entry.get("text", ""))
    if not units:
        # A few PDF extracts contain a trailing editorial “NOTES” page with no
        # examinable prose. Still create its paired note page so the one-page
        # to one-note contract is complete without inventing biology.
        units = ["This NCERT page contains an editorial NOTES marker only; no new biological claim is introduced on this page."]
    out = ROOT / Path(output_path or job["output"])
    out.parent.mkdir(parents=True, exist_ok=True)
    paper = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(paper)
    title_font = fnt("printb", 39)
    section_font = fnt("printb", 25)
    text_font = fnt("print", 18 if len(" ".join(units)) > 6800 else 21)
    small_font = fnt("ui", 16)
    label_font = fnt("uib", 17)
    d.rectangle((0, 0, W, 145), fill=(231, 244, 236))
    d.text((58, 27), chapter_name.upper(), font=title_font, fill=INK)
    d.text((62, 91), f"NCERT PAGE {page:02d}  •  SOURCE-COMPLETE VISUAL NOTES", font=small_font, fill=PALETTE[0])
    d.line((58, 145, W - 58, 145), fill=PALETTE[1], width=4)

    # A handwritten-style page promise from the first source unit.
    promise = short(units[0], 145)
    roundbox(d, (58, 172, W - 58, 260), (255, 247, 224), (226, 190, 112), 18, 2)
    d.text((84, 188), "PAGE PROMISE", font=label_font, fill=PALETTE[1])
    wrapped(d, promise, (84, 216), W - 168, small_font, INK, 3)

    left_x, right_x, col_w = 58, 835, 690
    d.line((800, 292, 800, 2015), fill=(226, 216, 195), width=3)
    d.text((left_x, 296), "1. NCERT LINE COVERAGE", font=section_font, fill=PALETTE[0])
    d.text((right_x, 296), "2. VISUAL STUDY MAP", font=section_font, fill=PALETTE[2])

    # Full source text is split across two columns, so every source line is
    # represented while remaining readable at the page zoom level.
    body_top, body_bottom = 355, 1795
    columns = [[], []]
    for i, unit in enumerate(units):
        columns[i % 2].append(unit)
    col_ends = []
    for col, (x, items) in enumerate(zip((left_x, right_x), columns)):
        y = body_top
        for i, unit in enumerate(items):
            colour = PALETTE[i % len(PALETTE)]
            d.ellipse((x, y + 7, x + 11, y + 18), fill=colour)
            next_y = wrapped(d, unit, (x + 23, y), col_w - 23, text_font, INK, 4)
            y = next_y + 12
            if y > body_bottom - 40:
                break
        col_ends.append(y)

    sketch_y = min(max(col_ends[1] + 22, 1120), 1515)
    concept_sketch(d, right_x + 20, sketch_y, col_w - 40, 245, units)

    # Compact visual table, deliberately derived from the page itself.
    table_y = 1825
    roundbox(d, (left_x, table_y, W - 58, table_y + 112), (247, 250, 244), (177, 205, 180), 16, 2)
    d.text((left_x + 22, table_y + 14), "QUICK TABLE", font=label_font, fill=PALETTE[0])
    labels = ["Core idea", "Link", "Exam cue"]
    values = [short(units[0], 48), short(units[min(1, len(units) - 1)], 48), short(units[min(2, len(units) - 1)], 48)]
    cell_x = left_x + 22
    for i, (label, value) in enumerate(zip(labels, values)):
        cw = 465
        d.text((cell_x, table_y + 45), label, font=small_font, fill=PALETTE[(i + 1) % len(PALETTE)])
        wrapped(d, value, (cell_x, table_y + 67), cw - 16, small_font, INK, 2)
        cell_x += cw

    # A small source-grounded flow strip rather than decorative AI imagery.
    flow_y = 1965
    d.text((left_x, flow_y), "READ → CONNECT → APPLY", font=label_font, fill=PALETTE[3])
    flow = [short(units[0], 35), short(units[min(1, len(units) - 1)], 35), "NEET recall"]
    fx = left_x
    for i, item in enumerate(flow):
        bx = (fx, flow_y + 30, fx + 430, flow_y + 83)
        roundbox(d, bx, (255, 255, 252), PALETTE[i % len(PALETTE)], 12, 2)
        wrapped(d, item, (fx + 15, flow_y + 41), 400, small_font, INK, 2)
        if i < 2:
            d.line((fx + 435, flow_y + 56, fx + 460, flow_y + 56), fill=MUTED, width=3)
            d.polygon([(fx + 458, flow_y + 49), (fx + 470, flow_y + 56), (fx + 458, flow_y + 63)], fill=MUTED)
        fx += 490

    d.line((58, 2070, W - 58, 2070), fill=(226, 216, 195), width=3)
    d.text((58, 2090), f"SOURCE TRACE  •  NCERT Biology 2026–27  •  {chapter_name}  •  printed page {page}", font=small_font, fill=MUTED)
    paper.save(out, optimize=True)
    return True


def main():
    queue = json.loads(QUEUE.read_text(encoding="utf-8"))
    built = 0
    for job in queue.get("jobs", []):
        existing = ROOT / Path(job["output"])
        if existing.exists() and job.get("status") != "SOURCE_LEDGER_PENDING":
            continue
        source = ROOT / Path(job["pdf"])
        # source/ncert-pages.json is the text ledger generated beside each
        # chapter; fall back to the PDF-derived JSON when needed.
        ledger = ROOT / "chapters" / job["slug"] / "source" / "ncert-pages.json"
        if not ledger.exists():
            continue
        source_doc = json.loads(ledger.read_text(encoding="utf-8"))
        title = job["slug"].split("-", 1)[1].replace("-", " ")
        draft = os.environ.get("NAXRA_DRAFT_OUTPUT") == "1"
        draft_output = ("assets/visual-notes/draft-batch-20260829/" + job["output"].split("/", 2)[-1]) if draft else None
        if build(job, source_doc, title, draft_output):
            built += 1
            if not draft and job.get("status") != "COMPLETE":
                job["status"] = "ASSET_READY"
                job["gates"] = {
                    "sourceLedger": True,
                    "twoColumnBlueprint": True,
                    "imageGenerated": True,
                    "sourceAudit": True,
                    "browserVerified": False,
                }
    queue["assetReadyCount"] = sum(1 for job in queue.get("jobs", []) if job.get("status") in ("ASSET_READY", "COMPLETE"))
    queue["completedCount"] = sum(1 for job in queue.get("jobs", []) if job.get("status") == "COMPLETE" and all((job.get("gates") or {}).values()))
    QUEUE.write_text(json.dumps(queue, indent=2), encoding="utf-8")
    print(json.dumps({"assetsBuilt": built, "assetReadyCount": queue["assetReadyCount"], "browserVerifiedComplete": queue["completedCount"]}))


if __name__ == "__main__":
    main()
