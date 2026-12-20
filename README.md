# ClarityBegins 2.0

Next.js (App Router) build of the ClarityBegins 2.0 product: Discover → Explore → Try → Decide, plus My Clarity,
Schools & Colleges, Become a Mentor and Why ClarityBegins. Premium editorial design system in `app/globals.css`.

## Data

The career research data is internal and this repository is public, so it is **not committed**.

```bash
# Build the real data from the research files (Career Paths workbook + Pathways DB CSV)
python3 scripts/build-data.py path/to/Career_Paths.xlsx path/to/Pathways.csv
```

Without it, `npm run dev` / `npm run build` fall back to the small sample in `data/sample/`.
Salary and cost fields are deliberately left out until each figure is verified with a source, place and date.

## Run

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build
./scripts/make-preview.sh    # private static preview in ./preview
```
