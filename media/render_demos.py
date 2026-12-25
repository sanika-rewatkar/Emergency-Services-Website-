import math
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont


SIZE = (480, 270)
FPS = 12
FRAMES = 4 * FPS
DIAGRAM_FRAMES = 28
OUTPUT = Path(__file__).resolve().parents[1] / "assets" / "demos"
INK, LIGHT, MINT, HAZARD, WATER = "#173047", "#eff8f8", "#0c6869", "#a52c38", "#1476b0"
SKIN, SKIN_SHADE, HAIR = "#bf8663", "#9d6546", "#342c2c"
SHIRT, SHIRT_SHADE, TROUSERS = "#398388", "#235d65", "#2f465c"
HEADING = ImageFont.load_default(size=22)
LABEL = ImageFont.load_default(size=16)


def text(draw, xy, value, color=INK, font=LABEL):
    draw.text(xy, value, fill=color, font=font, anchor="mm")


def arrow(draw, start, end, y):
    draw.line((start, y, end, y), fill=MINT, width=5)
    draw.polygon(((end, y), (end - 15, y - 10), (end - 15, y + 10)), fill=MINT)


def face(draw, x, y, direction=1):
    draw.ellipse((x - 8, y - 11, x + 8, y + 10), fill=SKIN)
    draw.pieslice((x - 9, y - 12, x + 8, y + 7), 160, 330, fill=HAIR)
    draw.ellipse((x - 4, y - 2, x + 1, y + 4), fill=SKIN_SHADE)
    draw.polygon(((x + direction * 7, y - 1), (x + direction * 10, y + 3),
                  (x + direction * 6, y + 5)), fill=SKIN)
    eye = x + direction * 4
    draw.ellipse((eye - 1, y - 2, eye + 1, y), fill=HAIR)


def person(draw, x, y, stride=0, direction=1):
    reach = 7 * stride
    draw.ellipse((x - 17, y + 9, x + 25, y + 16), fill="#c6dedd")
    for sign, fabric in ((-1, INK), (1, TROUSERS)):
        foot = x + sign * (8 + reach)
        draw.line((x + sign * 4, y - 12, x + sign * 6, y + 1, foot, y + 11), fill=fabric, width=7)
        draw.rounded_rectangle((foot - 3, y + 9, foot + 7, y + 13), radius=2, fill=INK)
    draw.line((x - 7, y - 29, x - 12 - reach, y - 12), fill=SHIRT_SHADE, width=6)
    draw.ellipse((x - 15 - reach, y - 14, x - 9 - reach, y - 8), fill=SKIN)
    draw.rectangle((x - 4, y - 39, x + 4, y - 33), fill=SKIN_SHADE)
    draw.polygon(((x - 9, y - 35), (x + 7, y - 35), (x + 11, y - 29),
                  (x + 7, y - 9), (x - 8, y - 9), (x - 11, y - 29)), fill=SHIRT)
    draw.line((x + 7, y - 31, x + 9, y - 20, x + 13 + reach, y - 15), fill=SHIRT_SHADE, width=6)
    draw.ellipse((x + 11 + reach, y - 16, x + 17 + reach, y - 10), fill=SKIN)
    face(draw, x + 2, y - 46, direction)


def house(draw, x, y):
    draw.ellipse((x - 8, y + 83, x + 123, y + 96), fill="#c6dedd")
    draw.rectangle((x, y, x + 112, y + 89), fill="#e2ded1", outline=INK, width=3)
    draw.rectangle((x + 102, y + 2, x + 110, y + 87), fill="#c6c3b9")
    draw.polygon(((x - 12, y + 1), (x + 56, y - 49), (x + 124, y + 1)), fill="#40566b")
    for delta in (12, 24, 36):
        half = delta * 1.22
        draw.line((x + 56 - half, y - 46 + delta, x + 56 + half, y - 46 + delta), fill="#637687", width=2)
    draw.rectangle((x + 68, y + 27, x + 99, y + 89), fill=INK)
    draw.rectangle((x + 72, y + 31, x + 95, y + 88), fill="#497780")
    draw.ellipse((x + 73, y + 57, x + 78, y + 62), fill="#ffd47a")
    draw.rectangle((x + 15, y + 23, x + 46, y + 55), fill="#b7dfec", outline=INK, width=3)
    draw.line((x + 30, y + 24, x + 30, y + 54), fill=INK, width=2)
    draw.line((x + 15, y + 39, x + 45, y + 39), fill=INK, width=2)


def phone(draw, x, y):
    draw.rounded_rectangle((x, y, x + 58, y + 91), radius=9, fill=INK)
    draw.rounded_rectangle((x + 4, y + 5, x + 54, y + 86), radius=6, fill="#e0f6f1")
    draw.line((x + 22, y + 11, x + 36, y + 11), fill=INK, width=2)
    text(draw, (x + 29, y + 40), "112", MINT, HEADING)
    draw.rounded_rectangle((x + 12, y + 64, x + 46, y + 76), radius=6, fill=MINT)


def warning(draw, x, y, marker):
    draw.rounded_rectangle((x - 43, y - 43, x + 43, y + 43), radius=14, fill="#ffce55")
    if marker == "!":
        text(draw, (x, y), marker, HAZARD, HEADING)
    else:
        for angle in (30, 150, 270):
            draw.pieslice((x - 31, y - 31, x + 31, y + 31), angle, angle + 60, fill=INK)
        draw.ellipse((x - 12, y - 12, x + 12, y + 12), fill="#ffce55")
        draw.ellipse((x - 6, y - 6, x + 6, y + 6), fill=INK)


def draw_frame(scene, heading, index):
    image = Image.new("RGB", SIZE, LIGHT)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 480, 51), fill=INK)
    text(draw, (240, 26), heading, "white", HEADING)
    progress = min(1, index / 25)

    if scene == "fire-leave":
        house(draw, 70, 120)
        arrow(draw, 200, 382, 142)
        person(draw, 214 + int(138 * progress), 188, math.sin(index * math.tau / 10) if progress < 1 else 0)
        text(draw, (350, 233), "Clear exit")
    elif scene == "fire-call":
        house(draw, 58, 120)
        person(draw, 260, 186)
        phone(draw, 342, 111 - int(8 * progress))
        text(draw, (300, 235), "Stay outside")
    elif scene in ("acid-safe", "radiation-away"):
        warning(draw, 104, 151, "!" if scene == "acid-safe" else "radiation")
        arrow(draw, 158, 321, 128)
        person(draw, 222 + int(69 * progress), 183, math.sin(index * math.tau / 10) if progress < 1 else 0)
        phone(draw, 356, 102)
        text(draw, (250, 233), "Move away before calling for help")
    elif scene == "acid-rinse":
        draw.line((173, 117, 173, 87, 258, 87, 258, 119), fill=INK, width=10, joint="curve")
        draw.rounded_rectangle((244, 115, 272, 124), radius=4, fill=INK)
        draw.rounded_rectangle((136, 177, 339, 206), radius=14, fill="#dac4a8", outline=INK, width=3)
        draw.ellipse((247, 177, 268, 187), fill=HAZARD)
        for row in range(3):
            for dx in (-7, 0, 7):
                y = 131 + (index * 4 + row * 16) % 46
                draw.line((258 + dx, y, 258 + dx, y + 5), fill=WATER, width=3)
        text(draw, (240, 235), "Keep rinsing with clean running water")
    elif scene == "radiation-shelter":
        house(draw, 310, 120)
        arrow(draw, 100, 295, 141)
        person(draw, 102 + int(255 * progress), 183, math.sin(index * math.tau / 10) if progress < 1 else 0)
        text(draw, (248, 235), "Get inside and follow official alerts")
    else:
        raise ValueError(f"Unknown demo scene: {scene}")

    return image


def write_media(scene, frames):
    frames[-1].save(OUTPUT / f"{scene}.png", optimize=True)
    frames[0].save(
        OUTPUT / f"{scene}.webp", save_all=True, append_images=frames[1:DIAGRAM_FRAMES],
        duration=round(1000 / FPS), loop=1, quality=82,
    )
    target = OUTPUT / f"{scene}.webm"
    writer = cv2.VideoWriter(str(target), cv2.VideoWriter_fourcc(*"VP80"), FPS, SIZE)
    if not writer.isOpened():
        raise RuntimeError(f"Could not open the VP8 encoder for {target}")
    try:
        for frame in frames:
            writer.write(cv2.cvtColor(np.asarray(frame), cv2.COLOR_RGB2BGR))
    finally:
        writer.release()

    reader = cv2.VideoCapture(str(target))
    try:
        valid, _ = reader.read()
        if not valid:
            raise RuntimeError(f"Could not decode the generated demo {target}")
    finally:
        reader.release()


def render(scene, title):
    write_media(scene, [draw_frame(scene, title, index) for index in range(FRAMES)])


if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for key, title in (
        ("fire-leave", "Leave by a clear exit"),
        ("fire-call", "Call 112 from outside"),
        ("acid-safe", "Get to safety"),
        ("acid-rinse", "Start rinsing immediately"),
        ("radiation-away", "Move away from the source"),
        ("radiation-shelter", "Shelter during a public emergency"),
    ):
        render(key, title)
    print("Rendered six still diagrams, animated diagrams, and videos.")
