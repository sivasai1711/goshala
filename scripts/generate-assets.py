"""Generate the local placeholder OG image and annual-report PDF covers.

Run with: python scripts/generate-assets.py
Requires Pillow. These are intentionally marked as placeholders.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
REPORTS = PUBLIC / "reports"
REPORTS.mkdir(parents=True, exist_ok=True)

CREAM = "#FFF8EC"
GREEN = "#1F3D27"
GREEN_700 = "#2F5D3A"
SAFFRON = "#E8872B"
SAFFRON_LIGHT = "#F4A24F"
WHITE = "#FFFFFF"
MUTED = "#C9D9C9"

FONTS = Path("C:/Windows/Fonts")
GEORGIA = FONTS / "georgia.ttf"
GEORGIA_BOLD = FONTS / "georgiab.ttf"
GEORGIA_ITALIC = FONTS / "georgiai.ttf"
SANS = FONTS / "segoeui.ttf"
SANS_BOLD = FONTS / "segoeuib.ttf"


def font(path: Path, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(path), size=size)


def draw_cow(draw: ImageDraw.ImageDraw, cx: int, cy: int, scale: float = 1.0) -> None:
    """Minimal line-art cow head used on social and report assets."""
    w = 5
    ink = CREAM
    # Ears
    draw.arc((cx - int(105 * scale), cy - int(100 * scale), cx - int(35 * scale), cy - int(30 * scale)), 150, 330, fill=ink, width=w)
    draw.arc((cx + int(35 * scale), cy - int(100 * scale), cx + int(105 * scale), cy - int(30 * scale)), 210, 390, fill=ink, width=w)
    # Head
    draw.arc(
        (cx - int(90 * scale), cy - int(85 * scale), cx + int(90 * scale), cy + int(100 * scale)),
        180,
        360,
        fill=ink,
        width=w,
    )
    draw.line((cx - int(90 * scale), cy - int(5 * scale), cx - int(90 * scale), cy + int(60 * scale)), fill=ink, width=w)
    draw.line((cx + int(90 * scale), cy - int(5 * scale), cx + int(90 * scale), cy + int(60 * scale)), fill=ink, width=w)
    draw.arc(
        (cx - int(90 * scale), cy + int(5 * scale), cx + int(90 * scale), cy + int(125 * scale)),
        0,
        180,
        fill=ink,
        width=w,
    )
    # Eyes and muzzle
    draw.ellipse(
        (cx - int(45 * scale), cy - int(18 * scale), cx - int(27 * scale), cy + int(2 * scale)),
        fill=ink,
    )
    draw.ellipse(
        (cx + int(27 * scale), cy - int(18 * scale), cx + int(45 * scale), cy + int(2 * scale)),
        fill=ink,
    )
    draw.arc(
        (cx - int(22 * scale), cy + int(30 * scale), cx + int(22 * scale), cy + int(82 * scale)),
        0,
        180,
        fill=SAFFRON_LIGHT,
        width=w,
    )
    draw.arc(
        (cx - int(30 * scale), cy + int(75 * scale), cx + int(30 * scale), cy + int(118 * scale)),
        20,
        160,
        fill=ink,
        width=w,
    )


def make_og() -> None:
    width, height = 1200, 630
    image = Image.new("RGB", (width, height), GREEN)
    draw = ImageDraw.Draw(image, "RGBA")

    # Warm radial glow, approximated with translucent ellipses.
    for radius in range(420, 20, -20):
        alpha = max(0, int(16 * (radius / 420)))
        draw.ellipse((1000 - radius, 0 - radius, 1000 + radius, 0 + radius), fill=(232, 135, 43, alpha))

    # Dot texture.
    for x in range(24, width, 30):
        for y in range(24, height, 30):
            draw.ellipse((x, y, x + 2, y + 2), fill=(255, 248, 236, 22))

    draw.text((88, 92), "GAU SEVA GOSHALA", font=font(SANS_BOLD, 24), fill=SAFFRON_LIGHT)
    draw.text((88, 198), "Every Cow Deserves", font=font(GEORGIA, 76), fill=CREAM)
    draw.text((88, 290), "Love, Shelter", font=font(GEORGIA_ITALIC, 88), fill=SAFFRON_LIGHT)
    draw.text((88, 394), "and Care.", font=font(GEORGIA, 76), fill=CREAM)
    draw.text((92, 520), "A cow sanctuary near Hyderabad · Founded 2014", font=font(SANS, 22), fill=MUTED)
    draw.line((88, 152, 150, 152), fill=SAFFRON, width=3)

    draw.ellipse((824, 90, 1136, 402), outline=(255, 248, 236, 20), width=1)
    draw.ellipse((854, 120, 1106, 372), outline=(232, 135, 43, 100), width=2)
    for angle_radius in (30, 44):
        draw.ellipse(
            (980 - angle_radius * 4, 246 - angle_radius * 4, 980 + angle_radius * 4, 246 + angle_radius * 4),
            outline=(232, 135, 43, 45),
            width=1,
        )
    draw_cow(draw, 980, 246, 1.25)

    draw.text((88, 564), "DEMO SITE · placeholder photography and figures", font=font(SANS, 16), fill=(201, 217, 201, 150))

    path = PUBLIC / "og-image.png"
    image.save(path, format="PNG", optimize=True)
    print(f"Wrote {path}")


REPORTS_DATA = [
    ("annual-report-2025-26.pdf", "2025–26", "Annual Report 2025–26", "124 cows in care · 94% to programmes · audited accounts"),
    ("annual-report-2024-25.pdf", "2024–25", "Annual Report 2024–25", "107 cows in care · workshop launched · 46 new sponsors"),
    ("annual-report-2023-24.pdf", "2023–24", "Annual Report 2023–24", "Drought response · first programme audit · 18 volunteers onboarded"),
]


def make_report(filename: str, year: str, title: str, summary: str) -> None:
    width, height = 1240, 1754
    image = Image.new("RGB", (width, height), CREAM)
    draw = ImageDraw.Draw(image, "RGBA")
    draw.rectangle((0, 0, width, 190), fill=GREEN)
    draw.text((90, 68), "GAU SEVA GOSHALA", font=font(SANS_BOLD, 22), fill=SAFFRON_LIGHT)
    draw.text((90, 108), f"ANNUAL REPORT · {year}", font=font(SANS, 26), fill=CREAM)
    draw.line((90, 212, 1150, 212), fill=GREEN_700, width=2)

    draw.text((90, 300), "PLACEHOLDER", font=font(SANS_BOLD, 18), fill=SAFFRON)
    draw.text((90, 345), title, font=font(GEORGIA_BOLD, 62), fill=GREEN)
    draw.text((90, 455), "A PUBLIC RECORD OF A WORKING SHELTER", font=font(SANS_BOLD, 18), fill=SAFFRON)
    draw.text((90, 500), summary, font=font(GEORGIA_ITALIC, 28), fill=GREEN_700)

    draw.text(
        (90, 620),
        "This is a placeholder PDF generated for the Gau Seva Goshala\n"
        "demonstration website. Replace it with the trust's audited\n"
        "annual report before publishing.",
        font=font(SANS, 22),
        fill="#5F5B53",
        spacing=14,
    )

    rows = [
        ("Programme spend", "₹42,00,000 (placeholder)"),
        ("Cows in care", "124"),
        ("Rescues during the year", "31"),
        ("Volunteers engaged", "214"),
        ("Auditor", "To be appointed"),
    ]
    y = 820
    for label, value in rows:
        draw.line((90, y, 1150, y), fill="#E7D9C2", width=1)
        draw.text((90, y + 24), label, font=font(SANS, 22), fill="#6B4423")
        draw.text((760, y + 24), value, font=font(SANS_BOLD, 22), fill=GREEN)
        y += 92

    draw_cow(draw, 980, 1400, 0.9)
    draw.text((90, 1440), "Registered public charitable trust (placeholder)", font=font(SANS, 18), fill="#6B4423")
    draw.text((90, 1472), "80G / 12A details are placeholders. Verify before claiming any deduction.", font=font(SANS, 15), fill="#8A634A")

    path = REPORTS / filename
    image.save(path, format="PDF", resolution=150.0)
    print(f"Wrote {path}")


if __name__ == "__main__":
    make_og()
    for item in REPORTS_DATA:
        make_report(*item)