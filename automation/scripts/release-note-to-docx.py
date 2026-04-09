#!/usr/bin/env python3
"""
Release Note Markdown to DOCX Converter
Converts release note Markdown files to professionally formatted Word documents.
Usage: python release-note-to-docx.py --input <path.md> --output <path.docx>
"""

import argparse
import re
import sys
from pathlib import Path

try:
    from docx import Document
    from docx.shared import Inches, Pt, Cm, RGBColor
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.oxml.ns import qn
    from docx.oxml import OxmlElement
except ImportError:
    print("ERROR: python-docx is required. Install with: pip install python-docx")
    sys.exit(1)


def set_cell_border(cell, **kwargs):
    """Set cell border properties."""
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcBorders = OxmlElement('w:tcBorders')
    for edge in ('start', 'top', 'end', 'bottom', 'insideH', 'insideV'):
        if edge in kwargs:
            element = OxmlElement(f'w:{edge}')
            for attr, val in kwargs[edge].items():
                element.set(qn(f'w:{attr}'), str(val))
            tcBorders.append(element)
    tcPr.append(tcBorders)


def set_table_borders(table):
    """Apply borders to all cells in a table."""
    border_props = {
        'sz': '4', 'val': 'single', 'color': '000000', 'space': '0'
    }
    tbl = table._tbl
    tblPr = tbl.tblPr if tbl.tblPr is not None else OxmlElement('w:tblPr')
    borders = OxmlElement('w:tblBorders')
    for edge in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        element = OxmlElement(f'w:{edge}')
        for attr, val in border_props.items():
            element.set(qn(f'w:{attr}'), str(val))
        borders.append(element)
    tblPr.append(borders)


def parse_markdown_table(lines):
    """Parse a markdown table into rows of cells."""
    rows = []
    for line in lines:
        line = line.strip()
        if not line.startswith('|'):
            continue
        # Skip separator rows (|---|---|)
        if re.match(r'^\|[\s\-:|]+\|$', line):
            continue
        cells = [c.strip() for c in line.split('|')[1:-1]]
        if cells:
            rows.append(cells)
    return rows


def parse_markdown(md_text):
    """Parse markdown into a list of blocks (heading, paragraph, table, list)."""
    blocks = []
    lines = md_text.split('\n')
    i = 0

    while i < len(lines):
        line = lines[i]

        # Heading
        if line.startswith('#'):
            level = len(line) - len(line.lstrip('#'))
            text = line.lstrip('#').strip()
            blocks.append({'type': 'heading', 'level': level, 'text': text})
            i += 1
            continue

        # Table
        if line.strip().startswith('|') and i + 1 < len(lines) and re.match(r'^\|[\s\-:|]+\|$', lines[i + 1].strip()):
            table_lines = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                table_lines.append(lines[i])
                i += 1
            rows = parse_markdown_table(table_lines)
            if rows:
                blocks.append({'type': 'table', 'rows': rows})
            continue

        # List item
        if re.match(r'^[\s]*[-*]\s', line):
            text = re.sub(r'^[\s]*[-*]\s', '', line).strip()
            blocks.append({'type': 'list_item', 'text': text})
            i += 1
            continue

        # Numbered list
        if re.match(r'^[\s]*\d+\.\s', line):
            text = re.sub(r'^[\s]*\d+\.\s', '', line).strip()
            blocks.append({'type': 'list_item', 'text': text, 'numbered': True})
            i += 1
            continue

        # Horizontal rule
        if re.match(r'^---+$', line.strip()):
            blocks.append({'type': 'hr'})
            i += 1
            continue

        # Regular paragraph
        if line.strip():
            blocks.append({'type': 'paragraph', 'text': line.strip()})

        i += 1

    return blocks


def add_formatted_text(paragraph, text):
    """Add text with bold/italic markdown formatting to a paragraph."""
    # Split on bold markers (**text**)
    parts = re.split(r'(\*\*[^*]+\*\*)', text)
    for part in parts:
        if part.startswith('**') and part.endswith('**'):
            run = paragraph.add_run(part[2:-2])
            run.bold = True
        else:
            paragraph.add_run(part)


def convert_md_to_docx(input_path, output_path):
    """Convert a release note Markdown file to a formatted Word document."""
    md_text = Path(input_path).read_text(encoding='utf-8')
    blocks = parse_markdown(md_text)

    doc = Document()

    # Set default font
    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(11)

    # Set narrow margins
    for section in doc.sections:
        section.top_margin = Cm(2.54)
        section.bottom_margin = Cm(2.54)
        section.left_margin = Cm(2.54)
        section.right_margin = Cm(2.54)

    for block in blocks:
        if block['type'] == 'heading':
            level = min(block['level'], 4)
            heading = doc.add_heading(block['text'], level=level)

        elif block['type'] == 'table':
            rows = block['rows']
            if not rows:
                continue
            num_cols = len(rows[0])
            table = doc.add_table(rows=len(rows), cols=num_cols)
            table.alignment = WD_TABLE_ALIGNMENT.CENTER
            set_table_borders(table)

            for r_idx, row in enumerate(rows):
                for c_idx, cell_text in enumerate(row):
                    if c_idx < num_cols:
                        cell = table.cell(r_idx, c_idx)
                        cell.text = ''
                        p = cell.paragraphs[0]
                        # Bold header row and bold markers
                        if r_idx == 0:
                            run = p.add_run(cell_text.replace('**', ''))
                            run.bold = True
                            run.font.size = Pt(10)
                        elif '**' in cell_text:
                            add_formatted_text(p, cell_text)
                            for run in p.runs:
                                run.font.size = Pt(10)
                        else:
                            run = p.add_run(cell_text)
                            run.font.size = Pt(10)

        elif block['type'] == 'list_item':
            p = doc.add_paragraph(style='List Bullet')
            add_formatted_text(p, block['text'])

        elif block['type'] == 'paragraph':
            p = doc.add_paragraph()
            add_formatted_text(p, block['text'])

        elif block['type'] == 'hr':
            # Add a thin line as paragraph border
            p = doc.add_paragraph()
            p.add_run('_' * 70)
            p.runs[0].font.color.rgb = RGBColor(200, 200, 200)

    doc.save(output_path)
    print(f"DOCX saved: {output_path}")


def main():
    parser = argparse.ArgumentParser(description='Convert release note Markdown to DOCX')
    parser.add_argument('--input', required=True, help='Input Markdown file path')
    parser.add_argument('--output', required=True, help='Output DOCX file path')
    args = parser.parse_args()

    if not Path(args.input).exists():
        print(f"ERROR: Input file not found: {args.input}")
        sys.exit(1)

    Path(args.output).parent.mkdir(parents=True, exist_ok=True)
    convert_md_to_docx(args.input, args.output)


if __name__ == '__main__':
    main()
