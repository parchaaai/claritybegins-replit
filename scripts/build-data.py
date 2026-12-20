"""Build the site's career data from the research files.

Usage: python3 scripts/build-data.py <Career_Paths.xlsx> <Pathways.csv>

Writes data/careers.json and data/pathways.json. Both are gitignored because the
research database is internal and this repository is public. Salary and cost
fields are left out on purpose: they are unverified and the product suppresses them.
"""
import csv
import json
import re
import sys

import openpyxl

CATEGORY_MAP = {
    "Finance, Commerce & Business": "Business, Finance & Commerce",
    "Law, Policy & Governance": "Law, Public Policy & Governance",
    "Environment & Sustainability": "Environment, Agriculture & Sustainability",
    "Agriculture & Food": "Environment, Agriculture & Sustainability",
    "Defence & Security": "Defence, Safety & Government Services",
}

KEEP = {
    "career_id": "id",
    "career_name": "name",
    "category": "category",
    "sub_category": "sub",
    "relevant_for": "stages",
    "stream_eligibility": "stream",
    "suggested_subjects": "subjects",
    "typical_degree_qualification": "degree",
    "entrance_exams_route": "exams",
    "govt_opportunities": "govt",
    "private_sector_opportunities": "private",
    "core_skills": "skills",
    "remote_possible": "remote",
    "entrepreneurship_possible": "entrepreneurship",
    "primary_source_url": "source",
    "official_source_type": "sourceType",
}


def careers(path):
    wb = openpyxl.load_workbook(path, read_only=True)
    rows = list(wb["career_master"].iter_rows(values_only=True))
    head = rows[0]
    out = []
    for r in rows[1:]:
        if not r[0]:
            continue
        row = dict(zip(head, r))
        c = {new: (str(row[old]).strip() if row[old] is not None else "") for old, new in KEEP.items()}
        c["category"] = CATEGORY_MAP.get(c["category"], c["category"])
        c["priority"] = int(row.get("display_priority") or 9)
        out.append(c)
    return out


def pathways(path):
    out = []
    for row in csv.DictReader(open(path, encoding="utf-8")):
        if not row.get("Pathway ID"):
            continue
        linked = sorted(set(re.findall(r"CB-CAR-\d{3}", row["Linked careers in Career Paths file (career_id)"])))
        out.append({
            "id": row["Pathway ID"],
            "name": row["Pathway"],
            "group": row["Field group"],
            "stream": row["Entry stream (Class 11–12)"],
            "route": row["Entrance exams / admission route"],
            "duration": row["Typical duration"],
            "institutions": row["Well-known institutions (examples, not a ranking)"],
            "skills": row["Key skills"],
            "myth": row["Common myth"],
            "reality": row["Reality"],
            "suits": row["Who it suits"],
            "notFor": row["Who it may not suit"],
            "firstStep": row["A real first step this month"],
            "careers": linked,
            "verification": row["Verification status"],
            "checked": row["Accessed"],
            "sources": row["Official sources checked in the verification pass"],
        })
    return out


if __name__ == "__main__":
    xlsx, pcsv = sys.argv[1], sys.argv[2]
    c, p = careers(xlsx), pathways(pcsv)
    json.dump(c, open("data/careers.json", "w"), ensure_ascii=False, indent=0)
    json.dump(p, open("data/pathways.json", "w"), ensure_ascii=False, indent=0)
    print(len(c), "careers in", len({x["category"] for x in c}), "categories;", len(p), "pathways")
