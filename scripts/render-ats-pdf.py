#!/usr/bin/env python3
"""Render the 2-page ATS PDF from src/content/cv.generated.json."""
from __future__ import annotations

import json
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[1]
CV_PATH = ROOT / "src" / "content" / "cv.generated.json"
OUT = ROOT / "public" / "Vadym_Alyekseyenko_CV.pdf"

W, H = 595, 842
MARGIN = 36
LINE = 10.2
SIZE = 8.4
TITLE = 13.5
H2 = 9.2
NAME = 16


def euro(s: str) -> str:
    return s.replace("€", "EUR ").replace("–", "-").replace("—", "-")


def wrap(text: str, width: float, fontsize: float, font: str = "helv") -> list[str]:
    words = euro(text).split()
    lines: list[str] = []
    cur = ""
    for w in words:
        trial = w if not cur else f"{cur} {w}"
        if fitz.get_text_length(trial, fontname=font, fontsize=fontsize) <= width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines or [""]


def main() -> None:
    cv = json.loads(CV_PATH.read_text())
    info = cv["personal_info"]
    doc = fitz.open()

    def page():
        return doc.new_page(width=W, height=H)

    p = page()
    y = MARGIN
    maxw = W - 2 * MARGIN

    def ensure(need: float = 28):
        nonlocal p, y
        if y + need > H - 28:
            p.insert_text(
                (MARGIN, H - 18),
                f"{info['name']} | Page {p.number + 1} of 2",
                fontsize=7,
                fontname="helv",
                color=(0.35, 0.35, 0.35),
            )
            p = page()
            y = MARGIN

    def text(s, *, size=SIZE, font="helv", color=(0.12, 0.12, 0.12), dy=None):
        nonlocal y
        ensure(size + 2)
        p.insert_text((MARGIN, y), euro(s), fontsize=size, fontname=font, color=color)
        y += dy if dy is not None else LINE

    def para(s, *, indent=0, size=SIZE):
        nonlocal y
        for line in wrap(s, maxw - indent, size):
            ensure()
            p.insert_text((MARGIN + indent, y), line, fontsize=size, fontname="helv", color=(0.15, 0.15, 0.15))
            y += LINE

    def heading(s):
        nonlocal y
        y += 6
        ensure(16)
        p.insert_text((MARGIN, y), s.upper(), fontsize=H2, fontname="hebo", color=(0.08, 0.08, 0.08))
        y += 3
        p.draw_line(fitz.Point(MARGIN, y), fitz.Point(W - MARGIN, y), color=(0.75, 0.75, 0.75), width=0.4)
        y += 12

    text(info["name"], size=NAME, font="hebo", dy=16)
    text(info["title"], size=TITLE, font="hebo", dy=13)
    para(info["tagline"])
    y += 2
    para(f"{info['location']} | {info['phone']} | {info['email']}")
    para(f"{info['website']} | {info['github']}")

    heading("About")
    para(cv["summary"])

    heading("Experience")
    for role in cv["experience"]:
        ensure(40)
        left = euro(role["role"])
        right = euro(role["period"].replace("·", "-"))
        p.insert_text((MARGIN, y), left, fontsize=8.6, fontname="hebo")
        rw = fitz.get_text_length(right, fontname="helv", fontsize=8)
        p.insert_text((W - MARGIN - rw, y), right, fontsize=8, fontname="helv")
        y += LINE
        text(role["company"], size=8, color=(0.3, 0.3, 0.3), dy=LINE)
        if role.get("progression"):
            para(role["progression"], size=7.6)
        for b in role["bullets"]:
            para(f"- {b}", indent=8)
        y += 3

    heading("Leadership & process")
    for item in cv["leadership"]:
        para(f"- {item}")

    heading("Selected systems")
    para("Production platforms and data pipelines I architected and operate.")
    for proj in cv["projects"]:
        ensure(36)
        text(f"{proj['title']} ({proj['period']})", size=8.5, font="hebo", dy=11)
        para(proj["built"])
        para("Impact: " + "; ".join(proj["impact"]))
        y += 2
    if cv.get("also_built"):
        para(cv["also_built"])

    heading("Community projects")
    for c in cv["community"]:
        text(c["title"], size=8.5, font="hebo", dy=11)
        para(c["summary"])
        y += 2

    heading("Technical stack")
    if cv.get("skill_methodology"):
        para(cv["skill_methodology"])
    for name, skills in cv["skill_groups"].items():
        para(f"{name}: {', '.join(skills)}")

    heading("Education")
    for ed in cv["education"]:
        para(f"{ed['degree']} — {ed['institution']} ({ed['details']})")

    heading("Certifications")
    for cert in cv["certifications"]:
        extra = ""
        if cert.get("issuer"):
            extra = f" · {cert['issuer']}"
            if cert.get("issued"):
                extra += f" ({cert['issued']})"
        para(f"{cert['name']}{extra}")

    heading("Languages")
    para(" · ".join(cv["languages"]))

    p.insert_text(
        (MARGIN, H - 18),
        f"{info['name']} | Page {p.number + 1} of 2",
        fontsize=7,
        fontname="helv",
        color=(0.35, 0.35, 0.35),
    )

    # force two-page footer on page 1 as well
    if len(doc) == 1:
        pass
    for pg in doc:
        # rewrite last-page count after all pages exist
        pass
    n = len(doc)
    for pg in doc:
        r = fitz.Rect(MARGIN, H - 22, W - MARGIN, H - 8)
        pg.add_redact_annot(r, fill=(1, 1, 1))
        pg.apply_redactions()
        pg.insert_text(
            (MARGIN, H - 18),
            f"{info['name']} | Page {pg.number + 1} of {n}",
            fontsize=7,
            fontname="helv",
            color=(0.35, 0.35, 0.35),
        )

    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(OUT), deflate=True)
    print(f"Wrote {OUT} ({n} pages)")


if __name__ == "__main__":
    main()
