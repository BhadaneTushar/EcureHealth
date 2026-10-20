"""write_xlsx.py — openpyxl fallback for Gatekeeper's RetestReport-{date}.xlsx.

Usage: python -I write_xlsx.py <sheets.json> <out.xlsx>
sheets.json = {"Sheet name": [ {col: value, ...}, ... ], ...}
"""
import json
import sys

from openpyxl import Workbook
from openpyxl.styles import Font


def main(src, dst):
    with open(src, encoding="utf-8") as f:
        sheets = json.load(f)
    wb = Workbook()
    wb.remove(wb.active)
    for name, rows in sheets.items():
        ws = wb.create_sheet(title=name[:31])
        rows = rows or [{"Note": "none"}]
        cols = []
        for r in rows:
            for k in r:
                if k not in cols:
                    cols.append(k)
        ws.append(cols)
        for c in ws[1]:
            c.font = Font(bold=True)
        for r in rows:
            ws.append([r.get(k, "") for k in cols])
        for i, k in enumerate(cols, start=1):
            width = max(len(str(k)), *(len(str(r.get(k, ""))) for r in rows))
            ws.column_dimensions[ws.cell(row=1, column=i).column_letter].width = min(max(width + 2, 10), 60)
    wb.save(dst)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
