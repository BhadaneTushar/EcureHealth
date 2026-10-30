"""Print the text of a .docx (e.g. project-docs/Existing-MoM/*.docx) for the MOM agent's history lookup.

    python automation/scripts/mom/docx-text.py <file.docx>

Standard library only (python-docx is not required). Paragraphs print one per line; table cells
are joined with " | " so action-item and decision tables stay readable.
"""
import re
import sys
import zipfile
from xml.etree import ElementTree as ET

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def para_text(p):
    return "".join(t.text or "" for t in p.iter(W + "t")).strip()


def main(path):
    with zipfile.ZipFile(path) as z:
        body = ET.fromstring(z.read("word/document.xml")).find(W + "body")
    for el in body:
        if el.tag == W + "p":
            text = para_text(el)
            if text:
                print(text)
        elif el.tag == W + "tbl":
            for row in el.iter(W + "tr"):
                cells = [" ".join(para_text(p) for p in c.iter(W + "p")).strip() for c in row.iter(W + "tc")]
                print("| " + " | ".join(re.sub(r"\s+", " ", c) for c in cells) + " |")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python docx-text.py <file.docx>")
    sys.stdout.reconfigure(encoding="utf-8")
    main(sys.argv[1])
