"""Generate temporary placeholder screenshots for the Effelix portfolio page.

These are NOT real application screenshots. Each image is clearly labelled
"SCREENSHOT PLACEHOLDER" so it cannot be mistaken for proof of UI work.
Replace the generated PNG with the actual application screenshot at the
same path (see assets/projects/<slug>/ layout in our-work.html).

Usage:
    python scripts/generate-project-placeholders.py
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "projects"
W, H = 1200, 750  # 16:10, matching the card media aspect-ratio

FONT_CANDIDATES_BOLD = [
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\segoeuib.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]
FONT_CANDIDATES_REG = [
    r"C:\Windows\Fonts\arial.ttf",
    r"C:\Windows\Fonts\segoeui.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]


def font(candidates, size):
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def make_image(slug, filename, title, subtitle, accent):
    """Render one branded placeholder panel (1200x675)."""
    img = Image.new("RGB", (W, H))
    px = img.load()
    top, bottom = (18, 16, 32), (10, 10, 15)
    for y in range(H):
        row = lerp(top, bottom, y / H)
        for x in range(0, W, 4):
            c = lerp(row, accent, max(0.0, 1.0 - ((x - W) ** 2 + (y - H // 3) ** 2) ** 0.5 / 900) * 0.35)
            for dx in range(4):
                if x + dx < W:
                    px[x + dx, y] = c

    d = ImageDraw.Draw(img, "RGBA")
    # Decorative rings (purple gradient-wave motif)
    for r, alpha in ((420, 60), (300, 45), (180, 30)):
        d.ellipse([W - r - 80, H // 3 - r, W - 80 + r, H // 3 + r], outline=(139, 92, 246, alpha), width=2)
    d.ellipse([-220, H - 320, 220, H + 120], outline=(212, 165, 116, 50), width=2)
    # Cover the margins outside the window frame so ring strokes do not
    # leak into the page gutter when the image is cropped by object-fit.
    margin = (12, 12, 20)
    d.rectangle([0, 0, W, 56], fill=margin)
    d.rectangle([0, H - 56, W, H], fill=margin)
    d.rectangle([0, 0, 56, H], fill=margin)
    d.rectangle([W - 56, 0, W, H], fill=margin)

    # Browser-window frame
    m = 56
    d.rounded_rectangle([m, m, W - m, H - m], radius=24, fill=(18, 18, 26), outline=(139, 92, 246, 110), width=2)
    d.rounded_rectangle([m, m, W - m, m + 52], radius=24, fill=(26, 26, 36))
    d.rectangle([m, m + 28, W - m, m + 52], fill=(26, 26, 36))
    for i, col in enumerate(((248, 113, 113), (251, 191, 36), (52, 211, 153))):
        cx = m + 30 + i * 26
        d.ellipse([cx - 7, m + 19, cx + 7, m + 33], fill=col)
    d.text((m + 110, m + 17), f"assets/projects/{slug}/{filename}", font=font(FONT_CANDIDATES_REG, 20), fill=(156, 163, 175))

    f_title = font(FONT_CANDIDATES_BOLD, 52)
    f_sub = font(FONT_CANDIDATES_REG, 27)
    f_chip = font(FONT_CANDIDATES_BOLD, 22)

    # Placeholder chip
    chip = "SCREENSHOT PLACEHOLDER"
    tw = d.textlength(chip, font=f_chip)
    cx, cy = W // 2, H // 2 - 118
    d.rounded_rectangle([cx - tw / 2 - 22, cy - 16, cx + tw / 2 + 22, cy + 34], radius=25, outline=(212, 165, 116), width=2)
    d.text((cx - tw / 2, cy - 4), chip, font=f_chip, fill=(212, 165, 116))

    d.text((cx - d.textlength(title, font=f_title) / 2, cy + 56), title, font=f_title, fill=(255, 255, 255))
    d.text((cx - d.textlength(subtitle, font=f_sub) / 2, cy + 130), subtitle, font=f_sub, fill=(196, 181, 253))
    # (No footer note: the card chip in our-work.html identifies the
    # image as a placeholder; remove that chip when real screenshots
    # replace these files.)

    path = OUT / slug / filename
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, optimize=True)
    print(f"wrote {path.relative_to(ROOT)}")


PROJECTS = [
    ("avengers-holidays", (139, 92, 246), [
        ("cover.png", "Avengers Holidays", "Travel website - homepage overview"),
        ("homepage.png", "Avengers Holidays", "Homepage and tour package browsing"),
        ("admin-dashboard.png", "Admin Dashboard", "Destination and package management"),
    ]),
    ("dr-screening-ai", (109, 40, 217), [
        ("cover.png", "DR-Screening-AI", "Retinal screening interface overview"),
        ("mobile-home.png", "Mobile Application", "Screening home screen (Flutter)"),
        ("screening-result.png", "Screening Result", "Explainable prediction view"),
    ]),
    ("ecommerce-recommendation", (139, 92, 246), [
        ("cover.png", "E-commerce Recommendations", "Product recommendation overview"),
        ("recommendations.png", "Recommendations", "Image-similarity product matches"),
        ("product-details.png", "Product Details", "Recommended product detail view"),
    ]),
    # Minerva: real screenshots captured from the live site now live in
    # images/minerva-*.png (exactly 4) — intentionally NOT generated here.
    # ABC App: no source material in this repo yet — placeholders only.
    ("abc-app", (124, 58, 237), [
        ("cover.png", "ABC App", "Application project - overview"),
        ("app-screen-01.png", "ABC App", "Application screen (placeholder - actual screenshot to be provided)"),
        ("app-screen-02.png", "ABC App", "Application screen (placeholder - actual screenshot to be provided)"),
    ]),
    # NOTE: staff-scheduling-app is intentionally NOT generated here.
    # Its portfolio images are real screenshots of the working prototype
    # in apps/staff-scheduling/, captured from the running app.
]


if __name__ == "__main__":
    for slug, accent, images in PROJECTS:
        for filename, title, subtitle in images:
            make_image(slug, filename, title, subtitle, accent)
    print("Done. 15 placeholder images generated.")
