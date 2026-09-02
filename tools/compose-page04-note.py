from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import textwrap

ROOT = Path(__file__).resolve().parents[1]
out = ROOT / "assets" / "visual-notes" / "chapter-01" / "page-04.png"
ref = Path(r"C:\Users\arsal\.codex\generated_images\01a0115b-9d50-7b50-a120-7128569e1ea3\exec-1a037af3-0da8-4abd-9723-471b06513b24.png")
W, H = 1600, 2200
cream, ink, muted = (255, 251, 241), (38, 47, 58), (90, 101, 111)
green, gold, coral, blue = (52, 123, 93), (224, 170, 66), (219, 112, 101), (82, 128, 165)
paper = Image.new("RGB", (W, H), cream)
d = ImageDraw.Draw(paper)

def font(name, size):
    paths = {"print": r"C:\Windows\Fonts\segoepr.ttf", "printb": r"C:\Windows\Fonts\segoeprb.ttf", "ui": r"C:\Windows\Fonts\segoeui.ttf", "uib": r"C:\Windows\Fonts\segoeuib.ttf"}
    return ImageFont.truetype(paths[name], size)

F_TITLE, F_SECTION, F_TEXT = font("printb", 48), font("printb", 31), font("print", 25)
F_SMALL, F_LABEL, F_FLOW = font("ui", 21), font("uib", 22), font("printb", 24)

def rounded(box, fill, outline=None, radius=22, width=3):
    d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)

def wrapped(text, x, y, width, f=F_TEXT, fill=ink, spacing=8):
    chars = max(20, int(width / (f.size * 0.53)))
    lines = textwrap.wrap(text, width=chars)
    d.multiline_text((x, y), "\n".join(lines), font=f, fill=fill, spacing=spacing)
    return y + len(lines) * (f.size + spacing)

def bullet(text, x, y, width, colour=green):
    d.ellipse((x, y + 8, x + 14, y + 22), fill=colour)
    return wrapped(text, x + 28, y, width - 28)

d.rectangle((0, 0, W, 170), fill=(232, 244, 235))
d.text((70, 38), "SEXUAL REPRODUCTION IN FLOWERING PLANTS", font=F_TITLE, fill=ink)
d.text((74, 105), "PAGE 04  •  PRE-FERTILISATION: STRUCTURES & EVENTS", font=F_SMALL, fill=green)
d.line((70, 170, W - 70, 170), fill=gold, width=5)
left_x, right_x, col_w = 70, 840, 680
d.line((800, 205, 800, 2095), fill=(226, 216, 195), width=3)

d.text((left_x, 215), "1. Why the flower matters", font=F_SECTION, fill=green)
y = 270
y = bullet("Flowers are morphological and embryological marvels.", left_x, y, col_w)
y += 12
y = bullet("They are the sites of sexual reproduction in flowering plants.", left_x, y, col_w, coral)
y += 12
y = bullet("Use the flower diagram to recall its parts and locate where the two key reproductive units develop.", left_x, y, col_w, gold)
y += 20
rounded((left_x, y, left_x + col_w, y + 760), (255, 255, 252), (223, 211, 187), 26, 3)
d.text((left_x + 28, y + 24), "L.S. OF A TYPICAL FLOWER", font=F_LABEL, fill=blue)
img = Image.open(ref).convert("RGB")
img.thumbnail((450, 520))
ix = left_x + 58 + (450 - img.width)//2
iy = y + 74
paper.paste(img, (ix, iy))
labels = [("stigma", ix + img.width - 12, iy + 105, left_x + col_w - 92, iy + 85),
          ("anther", ix + img.width - 18, iy + 255, left_x + col_w - 92, iy + 240),
          ("filament", ix + img.width - 18, iy + 395, left_x + col_w - 92, iy + 385),
          ("ovary", ix + 135, iy + img.height - 80, left_x + 34, iy + img.height - 36),
          ("sepal", ix + 5, iy + img.height - 180, left_x + 34, iy + img.height - 165)]
for name, x1, y1, x2, y2 in labels:
    d.line((x1, y1, x2, y2), fill=muted, width=2)
    d.text((x2 + 5, y2 - 12), name, font=F_SMALL, fill=ink)
d.text((left_x + 28, y + 706), "Recall: androecium = stamens • gynoecium = female organ", font=F_SMALL, fill=muted)

ry = 215
d.text((right_x, ry), "2. Before the flower opens", font=F_SECTION, fill=coral)
ry += 62
ry = wrapped("The plant has already made the decision to flower long before the actual flower is seen.", right_x, ry, col_w)
ry += 26
rounded((right_x, ry, right_x + col_w, ry + 460), (246, 250, 244), (180, 210, 184), 24, 3)
d.text((right_x + 28, ry + 24), "FORMATION FLOW", font=F_LABEL, fill=green)
fy = ry + 82
flow = [("Hormonal + structural changes", gold), ("Floral primordium differentiates", blue), ("Further development continues", coral), ("Inflorescence bears floral buds", green), ("Flowers develop reproductive whorls", gold)]
for i, (txt, colour) in enumerate(flow):
    rounded((right_x + 38, fy, right_x + col_w - 38, fy + 54), (255, 255, 252), colour, 15, 3)
    d.text((right_x + 58, fy + 11), txt, font=F_FLOW, fill=ink)
    if i < len(flow) - 1:
        d.line((right_x + col_w//2, fy + 55, right_x + col_w//2, fy + 78), fill=muted, width=3)
        d.polygon([(right_x + col_w//2 - 7, fy + 76), (right_x + col_w//2 + 7, fy + 76), (right_x + col_w//2, fy + 88)], fill=muted)
    fy += 78
ry += 500
d.text((right_x, ry), "3. The two reproductive structures", font=F_SECTION, fill=blue)
ry += 62
ry = wrapped("Inside the developing flower, the male and female reproductive structures differentiate and develop.", right_x, ry, col_w)
ry += 24
rounded((right_x, ry, right_x + col_w, ry + 300), (252, 247, 239), (222, 194, 146), 24, 3)
d.text((right_x + 28, ry + 24), "VOCABULARY THAT CONNECTS TO THE DIAGRAM", font=F_LABEL, fill=gold)
wrapped("ANDROECIUM  →  a whorl of stamens; represents the male reproductive organ.", right_x + 30, ry + 76, col_w - 60)
wrapped("GYNOECIUM  →  the female reproductive organ of the flower.", right_x + 30, ry + 170, col_w - 60)
ry += 340
rounded((right_x, ry, right_x + col_w, ry + 430), (239, 246, 251), (159, 192, 217), 24, 3)
d.text((right_x + 28, ry + 24), "EXAM HOOK", font=F_LABEL, fill=blue)
wrapped("The sequence is not ‘flower first, hormones later’. Hormonal and structural changes begin first; the floral primordium differentiates; inflorescences carry buds; then androecium and gynoecium develop.", right_x + 30, ry + 78, col_w - 60)
wrapped("Floriculture = cultivation and management of flowers and ornamental plants.", right_x + 30, ry + 285, col_w - 60)

d.line((70, 2100, W - 70, 2100), fill=(226, 216, 195), width=3)
d.text((70, 2122), "SOURCE TRACE  •  NCERT Biology 2026–27  •  Unit VI  •  Chapter 1  •  printed page 4", font=F_SMALL, fill=muted)
paper.save(out, optimize=True)
print(out)
