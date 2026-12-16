# Spending to Survive: How Cash and R&D Evolved in America's Biggest Biotech Hub

BA777 Business Analytics Toolbox · Boston University Questrom School of Business · MSBA · Fall 2026

**Team:** Pakaporn (Zoe) Leetrairong · Adrian Marcell · Alicia Mora · Alejandra Hurtado Burghardt · Sharanya Srinivas

---

## Overview

Biotech companies run on research, and research runs on cash. We looked at how public biotech companies in Massachusetts (SIC 2834 and 2836) balance the two, using SEC financial statement data from 2016 Q1 to 2026 Q3.

Our main measure is **R&D funding capacity**: unrestricted cash divided by R&D expense for the same period. It tells you how many years (or quarters) of research a company could pay for with the cash it has today. We compare it over time, by company size, and between Flagship Pioneering-founded companies and the rest of the market.

**Who it's for:** biotech investors and portfolio managers who want to know which companies need a closer look at their liquidity and financing.

## Live dashboard

- **Interactive website:** [spending-to-survive.vercel.app](https://spending-to-survive.vercel.app/) (code in [`frontend/`](frontend/), originally published at [srinis-17/spending-to-survive](https://github.com/srinis-17/spending-to-survive))
- **Tableau dashboards:** [Tableau Cloud](https://us-east-1.online.tableau.com/#/site/msbafall2026/workbooks/6206296/views), with a market overview and a Flagship vs. market benchmark

## Key findings

- **Cash didn't keep up with R&D.** Total R&D spending more than tripled, from $7.1B in 2016 to a peak of $24.4B in 2023. Unrestricted cash peaked at $39.6B in 2021 and then fell.
- **Half the market is short on runway.** Starting in 2022, about half of the companies had less than one year of R&D covered by cash. In 2025 it was 51%.
- **More cash doesn't mean a longer runway.** Flagship-founded companies hold more cash (median $81.8M vs. $63.9M), but they also spend more on R&D. That gives them a shorter runway: 4.1 quarters vs. 4.8 for non-Flagship companies.
- **Size isn't the full story.** Funding capacity looks similar across Large, Mid and Small companies, so each company has to be read on its own and next to its peers.

**Recommendation:** read cash next to R&D spending, never alone, and flag companies with less than one year of coverage for a closer financial review.

## Data

| Source | What we used it for |
|---|---|
| [SEC Financial Statement Data Sets](https://www.sec.gov/data-research/sec-markets-data/financial-statement-data-sets) | 43 quarterly files (2016 Q1–2026 Q3): filings (`sub`), financial values (`num`) and tag definitions (`tag`) |
| [SEC EDGAR API](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) | Public float for each company, used to group companies by size |
| Flagship Pioneering companies list | A table we built by hand of the 20 Flagship-founded companies that went public, checked against [Flagship's website](https://www.flagshippioneering.com/companies) and SEC filings |

**From raw to clean:** 31,441 filings and about 6.1 million financial values → 4,868 filings from 245 Massachusetts companies and 34,571 cash and R&D values.

The raw SEC files are too large for GitHub (the `num` file alone is over 600 MB). You can download them from the SEC link above.

## How we did it

1. **First look in PowerShell.** The raw files were too big to open, so we used the terminal to filter down to biotech and pharma companies and combine the 43 quarters into three CSV files.
2. **Load and clean in BigQuery.** We kept 10-K and 10-Q filings from Massachusetts companies, narrowed 500+ candidate tags down to a short list for cash and R&D, removed duplicates and restatements, and built a master table.
3. **Add company size and Flagship status.** We joined in public float, bucketed into Large / Mid / Small using FINRA market-cap ranges, and the Flagship companies table.
4. **Analyze.** We answered six research questions in SQL, covering market trends, how companies change over time, and Flagship vs. the rest of the market.
5. **Visualize.** We built Tableau dashboards and an interactive website with a runway simulator.

## Repository structure

```
├── README.md
├── B03_Spending_to_Survive_How_Cash_and_R&D_Evolved_in_America's_Biggest_Biotech_Hub.ipynb  # Main notebook: cleaning, analysis, findings
├── public_float.ipynb                  # Pulls public float from the SEC EDGAR API
├── flagship_companies.csv              # Flagship-founded public companies (CIK, IPO year, status)
├── B03_Tags_for_Cash_and_RD.pdf        # Final tag list for cash and R&D
├── B03_PowerShell_Data_Exploration.pdf # First look at the raw SEC files
├── measure-filtered-size.ps1           # Estimates data size after filtering, before loading to BigQuery
├── B03_Tableau_Dashboard.twbx          # Tableau workbook (Market Overview and Flagship Benchmark)
├── B03_slides.pdf                      # Final presentation
├── erd_chart.png                       # Data model
└── frontend/                           # Website code (React + D3), deployed on Vercel
    ├── index.html
    ├── app.js
    ├── src/                            # Components and embedded team charts
    ├── vendor/                         # React and D3 libraries
    ├── PROMPTS.md                      # Prompts used to build the site
    └── spending_to_survive_standalone.html  # Offline copy of the website
```

## Data model

![ER diagram](erd_chart.png)

## Limitations

- Funding capacity covers R&D only. It leaves out other operating costs, revenue, short-term investments and new funding, so the real runway is shorter than what we report.
- We use unrestricted cash only. Companies that reported only total cash (15 company-years) have no coverage value.
- Public float is not market cap, and 75 company-years without a usable float are left out of the size comparisons.
- When a company stops filing, our data can't tell us whether it was acquired, went bankrupt or left for another reason.
- The Flagship group is small (14 to 17 companies a year), and we didn't run significance tests. Differences are descriptive.

## Next steps

- Test whether low funding capacity predicts later financial distress.
- Compare XBI (biotech ETF) returns with changes in company cash.

## Tools

Google BigQuery (SQL) · Python / Google Colab · PowerShell · Tableau · React and D3.js (website) · Vercel

## AI use

We used ChatGPT and Claude as support tools to debug SQL and Python, suggest cash and R&D tags, build the public float and Flagship datasets, guide the Tableau build, code the website and edit our writing. The team defined every question, made the analytical decisions and checked every result in BigQuery. The full disclosure, section by section, is in section 9 of the notebook.
