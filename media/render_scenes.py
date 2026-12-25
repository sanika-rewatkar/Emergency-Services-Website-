import json
import math
import sys

from PIL import Image, ImageDraw

from render_demos import (
    FPS, HAZARD, HEADING, INK, LABEL, LIGHT, MINT, OUTPUT, SHIRT, SHIRT_SHADE,
    SIZE, SKIN, SKIN_SHADE, TROUSERS, WATER, face, house, person, text, warning, write_media,
)


LINE = "#a9c7c9"
GREEN = "#d5eeea"
YELLOW = "#ffce55"
BLUE = "#bfe5f6"


def box(draw, bounds, fill=GREEN, outline=None, radius=10):
    draw.rounded_rectangle(bounds, radius=radius, fill=fill, outline=outline, width=3)


def dot(draw, x, y, radius, fill):
    draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=fill)


def path(draw, start, end, color=MINT, width=4):
    x, y = end
    angle = math.atan2(y - start[1], x - start[0])
    draw.line((*start, x, y), fill=color, width=width)
    draw.polygon([
        end,
        (x - 12 * math.cos(angle - .54), y - 12 * math.sin(angle - .54)),
        (x - 12 * math.cos(angle + .54), y - 12 * math.sin(angle + .54)),
    ], fill=color)


def ground(draw, left=36, right=444):
    draw.line((left, 211, right, 211), fill=LINE, width=2)


def cross(draw, x, y, color=MINT):
    draw.line((x - 10, y, x + 10, y), fill=color, width=5)
    draw.line((x, y - 10, x, y + 10), fill=color, width=5)


def shield(draw, x, y):
    draw.polygon([(x - 22, y - 17), (x, y - 26), (x + 22, y - 17),
                  (x + 19, y + 7), (x, y + 25), (x - 19, y + 7)], fill=GREEN)
    draw.line((x - 9, y, x - 2, y + 7, x + 11, y - 8), fill=MINT, width=4)


def handset(draw, x, y, value="112", active=False):
    box(draw, (x, y, x + 94, y + 113), INK, radius=15)
    box(draw, (x + 5, y + 5, x + 89, y + 108), GREEN if active else LIGHT, radius=11)
    draw.line((x + 37, y + 14, x + 57, y + 14), fill=INK, width=3)
    text(draw, (x + 47, y + 51), value, INK, HEADING if len(value) <= 6 else LABEL)
    box(draw, (x + 20, y + 72, x + 74, y + 95), MINT, radius=10)
    text(draw, (x + 47, y + 83), "Call", "white")


def vehicle(draw, x, y, shelter=False):
    draw.ellipse((x - 5, y + 67, x + 164, y + 80), fill="#c6dedd")
    box(draw, (x, y + 25, x + 159, y + 65), "#428187", INK)
    draw.polygon([(x + 24, y + 26), (x + 43, y + 1), (x + 111, y + 1),
                  (x + 135, y + 26)], fill="#334b62")
    for offset in (51, 84):
        draw.polygon([(x + offset, y + 8), (x + offset + 24, y + 8),
                      (x + offset + 28, y + 23), (x + offset - 6, y + 23)], fill=GREEN if shelter else BLUE)
    draw.line((x + 12, y + 52, x + 145, y + 52), fill="#6ba2a3", width=3)
    draw.line((x + 78, y + 29, x + 78, y + 61), fill=INK, width=2)
    box(draw, (x + 144, y + 33, x + 155, y + 42), YELLOW, radius=2)
    for offset in (28, 132):
        dot(draw, x + offset, y + 65, 12, INK)
        dot(draw, x + offset, y + 65, 7, "#b7c8ce")
        dot(draw, x + offset, y + 65, 3, LIGHT)


def pictogram(draw, symbol, x, y):
    box(draw, (x - 37, y - 35, x + 37, y + 35), GREEN)
    match symbol:
        case "fire":
            draw.polygon([(x - 19, y + 14), (x - 21, y + 2), (x - 11, y - 14),
                          (x - 7, y - 4), (x + 2, y - 24), (x + 19, y - 7),
                          (x + 22, y + 10), (x + 10, y + 21), (x - 8, y + 21)], fill=HAZARD)
            draw.polygon([(x - 6, y + 14), (x + 3, y + 1), (x + 11, y + 14), (x + 2, y + 20)], fill=YELLOW)
        case "water" | "cold":
            for offset in (-11, 0, 11):
                draw.arc((x - 27, y + offset - 6, x, y + offset + 8), 180, 360, fill=WATER, width=3)
                draw.arc((x, y + offset - 6, x + 27, y + offset + 8), 0, 180, fill=WATER, width=3)
            if symbol == "cold":
                draw.line((x - 21, y - 20, x + 21, y - 20), fill=INK, width=3)
        case "bolt" | "weather":
            draw.polygon([(x + 3, y - 24), (x - 15, y + 4), (x - 2, y + 4),
                          (x - 5, y + 23), (x + 17, y - 5), (x + 3, y - 5)], fill=MINT)
        case "road" | "train":
            box(draw, (x - 24, y - 9, x + 24, y + 12), MINT, radius=4)
            draw.rectangle((x - 15, y - 18, x + 15, y - 1), fill=INK)
            for offset in (-14, 14):
                dot(draw, x + offset, y + 12, 6, INK)
        case "building":
            draw.rectangle((x - 19, y - 23, x + 19, y + 24), fill=INK)
            for col in (-11, 6):
                for row in (-14, 0, 14):
                    draw.rectangle((x + col, y + row, x + col + 6, y + row + 6), fill=GREEN)
        case "plane":
            draw.polygon([(x, y - 25), (x + 4, y - 20), (x + 4, y - 3),
                          (x + 25, y + 8), (x + 25, y + 13), (x + 4, y + 8),
                          (x + 4, y + 19), (x + 11, y + 25), (x - 11, y + 25),
                          (x - 4, y + 19), (x - 4, y + 8), (x - 25, y + 13),
                          (x - 25, y + 8), (x - 4, y - 3), (x - 4, y - 20)], fill=INK)
        case "pregnancy":
            dot(draw, x, y - 15, 8, INK)
            draw.line((x, y - 6, x - 2, y + 15, x - 2, y + 25), fill=INK, width=6)
            dot(draw, x + 8, y + 8, 11, MINT)
        case "crowd" | "rescue":
            for ox, oy in ((-17, 7), (17, 7), (0, -9)):
                dot(draw, x + ox, y + oy, 8, INK)
                draw.arc((x + ox - 13, y + oy + 9, x + ox + 13, y + oy + 28),
                         180, 360, fill=MINT, width=4)
        case "hazard" | "unknown" | "shield" | "radiation":
            warning(draw, x, y, "radiation" if symbol == "radiation" else "!")
        case "animal":
            for ox, oy in ((-18, -6), (-6, -17), (7, -17), (19, -6)):
                dot(draw, x + ox, y + oy, 6, INK)
            draw.ellipse((x - 16, y, x + 16, y + 23), fill=INK)
        case "eye":
            draw.ellipse((x - 26, y - 12, x + 26, y + 12), outline=INK, width=3)
            dot(draw, x, y, 7, MINT)
        case "temperature":
            draw.line((x, y - 23, x, y + 16), fill=HAZARD, width=7)
            dot(draw, x, y + 16, 11, HAZARD)
        case _:
            cross(draw, x, y)


def lying(draw, x, y, compression=0):
    draw.ellipse((x - 19, y + 3, x + 161, y + 17), fill="#cddee4")
    draw.polygon([(x + 71, y - 13), (x + 141, y - 5), (x + 150, y + 3),
                  (x + 136, y + 9), (x + 70, y + 6)], fill=TROUSERS)
    box(draw, (x + 140, y - 9, x + 158, y + 10), INK, radius=5)
    draw.polygon([(x + 13, y - 16), (x + 48, y - 18 + compression),
                  (x + 81, y - 13), (x + 76, y + 7), (x + 16, y + 4)], fill=SHIRT)
    draw.line((x + 25, y - 7, x + 46, y + 2, x + 62, y + 1), fill=SHIRT_SHADE, width=6)
    dot(draw, x + 64, y + 1, 4, SKIN)
    box(draw, (x + 2, y - 12, x + 24, y + 1), SKIN_SHADE, radius=5)
    face(draw, x, y - 8)


def seated(draw, x, y):
    box(draw, (x - 32, y - 41, x - 22, y + 6), "#899faa", radius=4)
    draw.line((x - 28, y + 7, x + 22, y + 7, x + 22, y + 28), fill="#688391", width=6)
    draw.line((x - 27, y + 7, x - 27, y + 28), fill="#688391", width=6)
    draw.line((x - 4, y - 3, x + 29, y, x + 29, y + 23), fill=TROUSERS, width=11)
    box(draw, (x + 24, y + 20, x + 41, y + 27), INK, radius=3)
    box(draw, (x - 11, y - 37, x + 12, y - 1), SHIRT, radius=7)
    draw.line((x + 4, y - 26, x + 14, y - 14, x + 27, y - 14), fill=SHIRT_SHADE, width=7)
    dot(draw, x + 26, y - 14, 4, SKIN)
    face(draw, x + 2, y - 46)


def infant(draw, x, y):
    box(draw, (x - 40, y - 15, x + 43, y + 29), BLUE)
    face(draw, x - 21, y - 4)
    draw.line((x - 4, y - 5, x + 22, y + 21), fill=WATER, width=4)
    draw.line((x - 1, y + 20, x + 20, y - 4), fill=WATER, width=4)


def monitor(draw, x, y, phase):
    points = [(x, y), (x + 20, y), (x + 29, y - 12), (x + 38, y + 12),
              (x + 45, y - 6), (x + 59, y), (x + 83, y)]
    draw.line(points, fill=MINT, width=3)
    dot(draw, x + 81 * phase, y, 3, MINT)


def communication(draw, scene, job, p, tick):
    kind = job["symbol"]
    call = "HELP" if scene == "contact" else "112"
    if scene == "poison-call":
        call = "POISON"
    if scene == "call-infant":
        infant(draw, 132, 149)
        monitor(draw, 88, 194, p)
    elif scene == "time":
        dot(draw, 139, 151, 34, GREEN)
        draw.line((139, 126, 139, 151, 157, 151 - 10 * p), fill=INK, width=4)
    elif scene == "report":
        pictogram(draw, kind, 134, 141)
        draw.line((129, 187, 150, 195, 164, 186), fill=MINT, width=3)
        dot(draw, 129, 187, 5, HAZARD)
    elif scene == "private-call":
        shield(draw, 139, 148)
        text(draw, (139, 198), "Safe place", MINT)
    elif scene == "call-aed":
        box(draw, (100, 112, 184, 183), GREEN, MINT)
        cross(draw, 142, 135)
        text(draw, (142, 163), "AED")
    elif scene == "poison-call":
        pictogram(draw, "hazard", 139, 139)
        text(draw, (139, 196), "1800 116 117", MINT)
    else:
        pictogram(draw, kind, 139, 146)
    path(draw, (192, 154), (284, 154))
    dot(draw, 194 + p * 80, 154, 5, MINT)
    handset(draw, 309, 94, call, tick > 12)


def movement(draw, scene, job, p, tick):
    ground(draw)
    symbol = job["symbol"]
    stride = math.sin(tick * math.tau / 10) if p < 1 else 0
    if scene == "stairs":
        delta = -1 if "Underground" in job["incident"] else 1
        point = [(140 + i * 27, 184 + delta * (i - 3) * 8) for i in range(7)]
        for (x1, y1), (x2, y2) in zip(point[:-1], point[1:]):
            draw.line((x1, y1, x2, y1, x2, y2), fill=INK, width=3)
        path(draw, (133, point[0][1] - 33), (318, point[-1][1] - 33))
        idx = min(6, int(p * 7))
        person(draw, point[idx][0] + 8, point[idx][1] - 14, stride)
    elif scene in {"higher-ground", "stop-ascent", "descend"}:
        flooded = scene == "higher-ground"
        if flooded:
            draw.rectangle((39, 177, 154, 218), fill=BLUE)
            for yy in (187, 199, 211):
                draw.arc((46, yy - 3, 119, yy + 7), 185, 347, fill=WATER, width=2)
        draw.polygon([(124, 208), (323, 166), (437, 166), (437, 216), (124, 216)], fill=GREEN)
        draw.line((125, 208, 323, 166, 437, 166), fill=MINT, width=3)
        if scene == "stop-ascent":
            person(draw, 209, 177)
            box(draw, (270, 99, 348, 130), HAZARD)
            text(draw, (309, 114), "STOP", "white")
            draw.arc((167 - p * 8, 111 - p * 6, 249 + p * 8, 181 + p * 6), 200, 307, fill=MINT, width=3)
        else:
            here, there = ((165, 184), (336, 149)) if flooded else ((336, 149), (165, 184))
            path(draw, (here[0], here[1] + 25), (there[0], there[1] + 25))
            person(draw, here[0] + (there[0] - here[0]) * p, here[1] + (there[1] - here[1]) * p + 3,
                   stride, direction=1 if flooded else -1)
    elif scene in {"shelter", "low-room"}:
        pictogram(draw, symbol, 102, 144)
        if scene == "shelter":
            house(draw, 299, 112)
        else:
            draw.rectangle((290, 92, 428, 199), outline=INK, width=4)
            for yy in (129, 165):
                draw.line((290, yy, 428, yy), fill=LINE, width=3)
            box(draw, (330, 165, 388, 196), GREEN, MINT, radius=2)
        path(draw, (160, 153), (300, 153))
        if p > .9:
            dot(draw, 364, 181, 8, MINT)
        else:
            person(draw, 183 + p * 146, 196, stride)
    elif scene == "stand-back":
        pictogram(draw, symbol, 104, 151)
        for x in range(169, 236, 17):
            draw.line((x, 165, x + 13, 144), fill=HAZARD, width=4)
        draw.line((163, 165, 250, 165), fill=HAZARD, width=2)
        path(draw, (249, 121), (378, 121))
        person(draw, 268 + p * 110, 196, stride)
        text(draw, (367, 228), "Safe distance", MINT)
    elif scene == "hide":
        shield(draw, 107, 151)
        box(draw, (292, 92, 415, 211), GREEN, INK, radius=4)
        draw.line((340, 94, 340, 210), fill=INK, width=4)
        path(draw, (144, 145), (327, 145))
        person(draw, 167 + p * 197, 194, stride)
        if p > .9:
            dot(draw, 349, 149, 5, MINT)
    elif scene == "signal":
        box(draw, (121, 104, 279, 204), GREEN, INK, radius=4)
        draw.line((121, 159, 279, 159), fill=INK, width=3)
        person(draw, 196, 184)
        for i in range(3):
            radius = 15 + i * 14 + p * 11
            draw.arc((269 - radius, 144 - radius, 269 + radius, 144 + radius),
                     -61, 61, fill=MINT, width=3)
        text(draw, (356, 196), "Signal", MINT)
    elif scene == "lookout":
        draw.rectangle((249, 178, 432, 215), fill=BLUE)
        person(draw, 122, 194)
        path(draw, (153, 143), (345, 172))
        dot(draw, 345, 173, 9 + p * 3, WATER)
        text(draw, (334, 231), "Last seen", MINT)
    elif scene == "aircraft-exit":
        pictogram(draw, "plane", 109, 136)
        box(draw, (330, 103, 395, 196), GREEN, INK, radius=4)
        text(draw, (362, 123), "EXIT", MINT)
        path(draw, (171, 151), (336, 151))
        person(draw, 182 + p * 186, 194, stride)
    elif scene == "stay-vehicle":
        vehicle(draw, 153, 126, True)
        draw.line((93, 99, 158, 107, 212, 125), fill=HAZARD, width=4)
        dot(draw, 218, 144 + p * 2, 6, INK)
        handset(draw, 337, 96, "112", tick > 12)
        text(draw, (223, 229), "Stay inside", MINT)
    elif scene == "window-escape":
        draw.rectangle((92, 187, 336, 216), fill=BLUE)
        vehicle(draw, 109, 116, True)
        path(draw, (198, 113), (379, 106))
        person(draw, 224 + p * 147, 167, stride)
        text(draw, (335, 221), "Side window", MINT)
    else:
        pictogram(draw, symbol, 102, 151)
        path(draw, (159, 140), (385, 140))
        person(draw, 167 + p * 210, 194, stride)
        shield(draw, 395, 183)


def care(draw, scene, job, p, tick):
    ground(draw)
    if scene in {"seated", "seated-call", "drink", "inhaler", "cough", "seatbelt"}:
        seated(draw, 185, 180)
        if scene == "seated-call":
            handset(draw, 299, 95, "112", tick > 12)
        elif scene == "drink":
            y = 152 - p * 20
            draw.polygon([(218, y), (246, y), (242, y + 27), (223, y + 27)], fill=BLUE, outline=WATER)
        elif scene == "inhaler":
            box(draw, (205, 132 - p * 7, 233, 169 - p * 7), MINT, radius=4)
            draw.line((208, 147 - p * 7, 197, 145 - p * 7), fill=MINT, width=5)
            text(draw, (326, 148), "Prescribed reliever", MINT)
        elif scene == "cough":
            for i in range(3):
                radius = 19 + 10 * i + p * 13
                draw.arc((203 - radius, 139 - radius, 203 + radius, 139 + radius),
                         -39, 39, fill=MINT, width=3)
            text(draw, (335, 169), "Strong cough", MINT)
        elif scene == "seatbelt":
            draw.line((159, 180, 222, 179), fill=MINT, width=7)
            box(draw, (186, 171, 213, 186), YELLOW if tick > 10 else GREEN, INK, radius=3)
            text(draw, (329, 176), "Belt fastened", MINT)
        else:
            monitor(draw, 273, 146, p)
    elif scene in {"rest", "still", "side", "check-breathing", "head-care", "warm"}:
        if scene == "head-care":
            box(draw, (133 - p * 24, 178, 167 - p * 24, 199), BLUE, radius=5)
        lying(draw, 131, 175)
        if scene == "side":
            draw.line((207, 168, 231, 153, 255, 171), fill=INK, width=7)
            path(draw, (125, 156), (96, 156), WATER)
        elif scene == "warm":
            box(draw, (150, 155, 282 - (1 - p) * 105, 192), GREEN)
            draw.line((161, 181, 280 - (1 - p) * 105, 181), fill=MINT, width=3)
        elif scene == "check-breathing":
            person(draw, 228, 149)
            draw.arc((153, 134 - p * 9, 183, 162), 180, 345, fill=WATER, width=3)
            draw.arc((166, 131 - p * 10, 204, 156), 185, 347, fill=WATER, width=3)
        monitor(draw, 316, 151, p)
    elif scene == "newborn-warm":
        infant(draw, 193, 159)
        box(draw, (193, 164, 229 - (1 - p) * 25, 187), GREEN, radius=5)
        monitor(draw, 301, 147, p)
    elif scene == "support":
        seated(draw, 145, 178)
        seated(draw, 319, 178)
        box(draw, (204, 96, 289, 133), GREEN)
        for x in (228, 245, 262):
            dot(draw, x, 114, 4, MINT if p * 3 >= (x - 226) / 17 else LINE)
    elif scene == "medical-help":
        person(draw, 130, 195)
        path(draw, (191, 157), (296, 157))
        x = 299 - (1 - p) * 29
        box(draw, (x, 138, x + 105, 181), GREEN, MINT)
        cross(draw, x + 52, 159)
    elif scene == "cpr":
        phase = tick * 110 / (60 * FPS) % 1
        compression = math.sin(phase * math.pi) * 8
        lying(draw, 94, 195, compression)
        draw.ellipse((144, 163, 250, 174), fill="#cddee4")
        draw.line((191, 134, 211, 165, 242, 165), fill=TROUSERS, width=13)
        box(draw, (235, 159, 251, 169), INK, radius=3)
        draw.line((143, 111 + compression, 189, 134), fill="#4a697e", width=19)
        face(draw, 139, 94 + compression, direction=-1)
        draw.line((146, 117 + compression, 143, 173 + compression), fill="#4a697e", width=10)
        box(draw, (136, 171 + compression, 157, 179 + compression), SKIN_SHADE, radius=4)
        path(draw, (117, 129), (117, 162))
        text(draw, (342, 137), "Adult example", MINT)
        text(draw, (342, 168), "Follow the dispatcher")
    elif scene == "aed":
        draw.polygon([(205, 109), (227, 109), (233, 124), (255, 131),
                      (248, 198), (185, 198), (175, 131), (199, 124)], fill="#e4b390", outline=SKIN_SHADE)
        draw.line((215, 121, 215, 191), fill="#d19b77", width=2)
        box(draw, (70, 127, 141, 197), INK)
        text(draw, (105, 144), "AED", "white")
        dot(draw, 102, 174, 9 + 2 * p, YELLOW)
        draw.line((142, 153, 180, 145, 192, 137), fill=MINT, width=3)
        draw.line((142, 167, 197, 194, 237, 177), fill=MINT, width=3)
        for x, y in ((193, 136), (237, 176)):
            box(draw, (x - 10, y - 7, x + 10, y + 7), BLUE, MINT, radius=3)
        text(draw, (353, 162), "Follow the prompts", MINT)
    elif scene in {"adrenaline", "naloxone"}:
        box(draw, (85, 151, 249, 187), GREEN, MINT, radius=6)
        draw.line((116, 165, 201 + p * 11, 165), fill=INK, width=10)
        text(draw, (166, 207), "Auto-injector" if scene == "adrenaline" else "Naloxone", MINT)
        handset(draw, 323, 94, "112", tick > 12)
        text(draw, (165, 113), "Follow device instructions")
    elif scene in {"pressure", "around-wound", "limb-support", "dressing"}:
        if scene == "limb-support":
            x = 225 - p * 42
            box(draw, (x, 180, x + 139, 210), BLUE, radius=8)
        box(draw, (100, 153, 370, 182), SKIN, INK, radius=14)
        if scene == "around-wound":
            draw.line((239, 157, 245, 131), fill=HAZARD, width=5)
            for x in (207, 277):
                path(draw, (x, 103 + p * 15), (x, 145), MINT)
        elif scene == "pressure":
            box(draw, (211, 146, 266, 176), LIGHT, radius=4)
            box(draw, (224, 110 + p * 17, 256, 141 + p * 17), INK, radius=8)
            path(draw, (276, 111), (276, 146), MINT)
        elif scene == "dressing":
            box(draw, (213, 118 + p * 33, 263, 140 + p * 33), LIGHT, MINT, radius=4)
        else:
            path(draw, (296, 206), (296, 185), WATER)
            text(draw, (233, 232), "Support without moving", MINT)
    elif scene == "bag-cool":
        box(draw, (215, 164, 343, 218), BLUE, WATER, radius=4)
        for x in (227, 313):
            box(draw, (x, 181, x + 17, 196), LIGHT, radius=3)
        box(draw, (250, 110 + p * 46, 308, 148 + p * 46), GREEN, MINT, radius=5)
        text(draw, (279, 127 + p * 46), "Bag")
        text(draw, (162, 193), "No direct ice", MINT)
    else:
        for i, label in enumerate(("Face", "Arms", "Speech")):
            x = 111 + i * 129
            box(draw, (x - 51, 104, x + 51, 207), GREEN if min(2, int(p * 3)) == i else LIGHT, LINE)
            if label == "Face":
                dot(draw, x, 144, 18, BLUE)
                for dx in (-6, 6):
                    dot(draw, x + dx, 138, 2, INK)
                draw.line((x - 8, 151, x + 7, 154), fill=INK, width=3)
            elif label == "Arms":
                dot(draw, x, 131, 8, INK)
                draw.line((x, 139, x, 167), fill=INK, width=4)
                draw.line((x - 21, 143, x, 145, x + 22, 157), fill=INK, width=4)
            else:
                box(draw, (x - 27, 130, x + 27, 158), BLUE)
                for dx in (-12, 0, 12):
                    dot(draw, x + dx, 144, 3, INK)
            text(draw, (x, 185), label, MINT)


def rinse(draw, scene, job, p, tick):
    eye = scene in {"rinse-eye", "eye-choice"} or job["symbol"] == "eye"
    x = 132 if scene in {"eye-choice", "rinse-call"} else 240
    draw.line((x - 73, 125, x - 73, 101, x, 101, x, 117), fill=INK, width=8)
    if eye:
        box(draw, (x - 51, 142, x + 60, 184), "#e4b390", SKIN_SHADE, radius=15)
        draw.arc((x - 31, 144, x + 35, 162), 195, 335, fill=SKIN_SHADE, width=3)
        draw.ellipse((x - 23, 154, x + 31, 172), fill=LIGHT, outline=INK, width=2)
        dot(draw, x + 4, 164, 7, MINT)
        dot(draw, x + 4, 164, 3, INK)
        path(draw, (x + 9, 174), (x + 38, 192), WATER)
    else:
        box(draw, (x - 93, 172, x + 72, 196), "#e4b390", SKIN_SHADE, radius=12)
        box(draw, (x + 51, 179, x + 90, 197), SKIN, radius=6)
        for offset in (3, 7, 11):
            draw.line((x + 78, 179 + offset, x + 88, 179 + offset), fill=SKIN_SHADE, width=1)
        dot(draw, x, 176, 5, HAZARD)
    for row in range(3):
        for dx in (-6, 0, 6):
            y = 123 + (tick * 4 + row * 14) % (34 if eye else 46)
            draw.line((x + dx, y, x + dx + 2, y + 4), fill=WATER, width=3)
    if scene == "rinse-call":
        handset(draw, 316, 95, "112", tick > 12)
    elif scene == "eye-choice":
        pictogram(draw, "eye", 350, 147)
        draw.line((299, 185, 398, 111), fill=HAZARD, width=4)
        text(draw, (350, 207), "Penetrating: no pressure", HAZARD)
    elif scene == "wash":
        box(draw, (318, 136 - p * 6, 368, 165 - p * 6), GREEN, MINT)
        text(draw, (343, 150 - p * 6), "Soap", MINT)


def rescue_equipment(draw, scene, job, p, tick):
    ground(draw)
    if scene == "throw-float":
        draw.rectangle((202, 172, 441, 220), fill=BLUE)
        draw.line((202, 172, 202, 220), fill=INK, width=3)
        person(draw, 124, 193)
        dot(draw, 370, 167, 10, INK)
        x, y = 161 + 182 * p, 147 - 59 * math.sin(p * math.pi) + p * 27
        draw.ellipse((x - 12, y - 9, x + 12, y + 9), outline=HAZARD, width=5)
    elif scene == "flotation":
        person(draw, 233, 197)
        draw.polygon([(205, 161), (221, 155), (233, 165), (245, 155),
                      (261, 161), (255, 188), (210, 188)], fill=YELLOW, outline=INK)
        width = 13 + 19 * p
        draw.line((233 - width, 179, 233 + width, 179), fill=MINT, width=4)
        text(draw, (350, 169), "Life jacket", MINT)
    elif scene == "switch":
        pictogram(draw, job["symbol"], 112, 153)
        box(draw, (294, 112, 407, 195), GREEN, INK)
        if "Machinery" in job["incident"]:
            dot(draw, 350, 153, 18 - 3 * p, HAZARD)
            text(draw, (350, 219), "Emergency stop", MINT)
        else:
            box(draw, (321, 131, 382, 169), LIGHT, INK)
            dot(draw, 370 - 36 * p, 150, 13, MINT)
            text(draw, (350, 219), "Safe breaker only", MINT)
    elif scene == "backup":
        box(draw, (76, 130, 171, 189), GREEN, MINT)
        draw.rectangle((171, 148, 183, 169), fill=MINT)
        draw.rectangle((85, 140, 99 + p * 60, 179), fill=MINT)
        path(draw, (198, 161), (295, 161))
        box(draw, (313, 122, 423, 195), GREEN, INK)
        monitor(draw, 327, 157, p)
    elif scene == "safe-water":
        draw.line((91, 156, 91, 123, 151, 123, 151, 139), fill=INK, width=7)
        draw.line((112, 188, 180, 113), fill=HAZARD, width=4)
        path(draw, (195, 161), (291, 161))
        box(draw, (315, 124, 368, 198), BLUE, WATER)
        box(draw, (328, 110, 356, 127), WATER, radius=3)
        shield(draw, 391 + p * 8, 161)
    elif scene == "food-stop":
        draw.ellipse((80, 131, 227, 186), outline=INK, width=4)
        for x in (123, 155, 186):
            dot(draw, x, 153, 9, WATER)
        dot(draw, 293, 155, 20 + p * 8, HAZARD)
        draw.line((279, 155, 307, 155), fill=LIGHT, width=5)
    elif scene == "pan-lid":
        draw.rectangle((115, 186, 341, 215), fill=INK)
        box(draw, (164, 151, 301, 183), GREEN, INK, radius=6)
        draw.line((306, 163, 364, 155), fill=INK, width=6)
        if p < .65:
            draw.polygon([(214, 148), (219, 126), (228, 137), (235, 119),
                          (248, 140), (249, 148)], fill=HAZARD)
        draw.line((86 + p * 78, 124 + p * 27, 222 + p * 78, 124 + p * 27), fill=MINT, width=7)
        dot(draw, 152 + p * 78, 116 + p * 27, 7, MINT)
    elif scene == "temperature-care":
        draw.line((240, 98, 240, 219), fill=LINE, width=2)
        lying(draw, 76, 182)
        lying(draw, 274, 182)
        box(draw, (300, 158, 332 + 78 * p, 193), GREEN)
        for x in (132, 150, 169):
            y = 126 + (tick * 3 + x) % 29
            draw.line((x, y, x - 4, y + 6), fill=WATER, width=3)
        text(draw, (147, 222), "Heat: cool the skin", MINT)
        text(draw, (351, 222), "Cold: insulate", MINT)
    elif scene == "cool":
        lying(draw, 115, 180)
        draw.line((102, 105, 142, 88, 268, 88, 303, 105), fill=MINT, width=5)
        dot(draw, 351, 137, 27, BLUE)
        for i in range(3):
            a = (tick / 12 + i / 3) * 2 * math.pi
            draw.line((351, 137, 351 + 20 * math.cos(a), 137 + 20 * math.sin(a)), fill=WATER, width=5)
        draw.line((351, 164, 351, 204), fill=INK, width=4)
        for x in (201, 222, 242):
            y = 120 + (tick * 3 + x) % 30
            draw.line((x, y, x - 4, y + 7), fill=WATER, width=3)
    elif scene == "crowd":
        for row in range(3):
            for col in range(6 - row):
                x, y = 106 + col * 37 + row * 10, 115 + row * 31
                dot(draw, x, y, 9, LINE if (col + row) % 3 else INK)
        point = (211 + p * 152, 163 + p * 36)
        path(draw, (204, 153), (383, 201))
        dot(draw, point[0], point[1], 12, MINT)
        draw.arc((point[0] - 17, point[1] - 19, point[0] + 17, point[1] + 11), 290, 430, fill=INK, width=3)
        text(draw, (324, 230), "Toward open space", MINT)
    elif scene in {"drop-cover", "head-cover"}:
        x = 153 + p * 51 if scene == "drop-cover" else 239 - p * 12
        y = 159 + p * 28 if scene == "drop-cover" else 170 + p * 8
        if scene == "drop-cover":
            draw.line((137, 127, 324, 127), fill=INK, width=10)
            for leg in (150, 311):
                draw.line((leg, 132, leg, 210), fill=INK, width=7)
        dot(draw, x - 20, y - 7, 12, INK)
        draw.arc((x - 11, y - 27, x + 51, y + 22), 198, 392, fill=INK, width=7)
        draw.line((x + 17, y + 16, x + 38, y + 10, x + 58, y + 18), fill=INK, width=6)
        draw.line((x + 5, y + 1, x - 22, y - 22), fill=MINT, width=5)
        if scene == "drop-cover" and p > .65:
            draw.line((x + 14, y, 310, y + 2), fill=INK, width=5)
    else:
        for i, (age, second) in enumerate((("Age 1 and older", "Abdominal thrusts*"), ("Under age 1", "Chest thrusts"))):
            x = 31 + i * 216
            box(draw, (x, 97, x + 201, 206), LIGHT, LINE)
            text(draw, (x + 100, 114), age, INK)
            for j, action in enumerate(("5 back blows", f"5 {second.lower()}")):
                y = 134 + j * 30
                box(draw, (x + 10, y, x + 191, y + 26),
                    GREEN if (tick // 12) % 2 == j else "#e8eeee", radius=5)
                text(draw, (x + 100, y + 13), action, MINT)
        text(draw, (240, 228), "*Chest thrusts: late pregnancy or cannot encircle", INK)


def header(draw, title, incident):
    draw.rectangle((0, 0, 480, 78), fill=INK)
    lines = [""]
    for word in title.split():
        candidate = " ".join((lines[-1], word)).strip()
        if draw.textlength(candidate, font=HEADING) <= 444:
            lines[-1] = candidate
        else:
            lines.append(word)
    for i, line in enumerate(lines):
        text(draw, (240, 33 + (i - (len(lines) - 1) / 2) * 23), line, "white", HEADING)
    context = incident
    while draw.textlength(context, font=LABEL) > 445:
        context = context[:-5].rstrip() + "..."
    text(draw, (240, 64), context, "#a8e1de")


def render_frame(job, draw_scene, index):
    image = Image.new("RGB", SIZE, LIGHT)
    draw = ImageDraw.Draw(image)
    header(draw, job["title"], job["incident"])
    p = min(1.0, index / 24)
    draw_scene(draw, job["scene"], job, p, index)
    return image


SCENES = {
    communication: "call-112 call-aed call-infant contact poison-call private-call report time",
    movement: "aircraft-exit descend hide higher-ground leave lookout low-room shelter signal stairs stand-back stay-vehicle stop-ascent window-escape",
    care: (
        "adrenaline aed around-wound bag-cool check-breathing cough cpr dressing drink head-care "
        "inhaler limb-support medical-help naloxone newborn-warm pressure rest seated seated-call "
        "seatbelt side still stroke support warm"
    ),
    rinse: "eye-choice rinse-call rinse-eye rinse-skin wash",
    rescue_equipment: "backup choking cool crowd drop-cover flotation food-stop head-cover pan-lid safe-water switch temperature-care throw-float",
}


def main():
    jobs = json.load(sys.stdin)
    renderers = {key: renderer for renderer, keys in SCENES.items() for key in keys.split()}
    if bad := sorted({job["scene"] for job in jobs} - renderers.keys()):
        raise ValueError(f"No renderer for: {', '.join(bad)}")
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for index, job in enumerate(jobs, 1):
        renderer = renderers[job["scene"]]
        frames = [render_frame(job, renderer, i) for i in range(job["seconds"] * FPS)]
        write_media(job["id"], frames)
        if index % 50 == 0:
            print(f"Rendered {index}/{len(jobs)} step demos.", flush=True)
    print(f"Rendered {len(jobs)} illustrated step demos with matching stills and animations.")


if __name__ == "__main__":
    main()
