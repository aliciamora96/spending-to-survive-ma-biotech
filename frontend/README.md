# Spending to Survive: website

BA777 Team B03, Boston University Questrom. A one-page website for stakeholders, in Flagship Pioneering-inspired colors:

1. **Dashboard**: the team's Tableau Public workbook, embedded with two tabs: *Market Overview* (cash, R&D, runway and under-1-year KPIs; cash vs R&D; how long cash covers R&D; funding status by years in sample) and *Flagship Benchmark* (cash and runway KPIs; cash vs R&D burn by company; quarterly R&D by size; cash holdings by type).
2. **Flagship vs peers**: runway over time (Flagship vs non-Flagship) and company size mix, with a year filter.
3. **R&D runway simulator**: sliders for cash and quarterly R&D spending; shows runway in quarters and any funding gap.
4. **More on the market**: number of public MA biotechs, whether cash and R&D move together, and Moderna.
5. **Company explorer**: company lookup (year, Flagship and size filters; profile, runway vs market, cash vs R&D, size scatter, watch list).

To avoid repeating the Tableau dashboard, these teammate charts were removed from the site: Flagship cash holdings, Flagship runway bars, R&D by size (dumbbell), market path, cash vs R&D lines with year snapshot, and cash ÷ R&D ratio.

Sections 2, 4 and 5 come unchanged from the teammate dashboard (`Spending_to_Survive_Dashboard.html`); their figures use the team notebook and the Dec 3, 2026 master-table export.

## Add the Tableau dashboard
1. Publish the dashboard to Tableau Public and click **Share**. Copy the link (looks like `https://public.tableau.com/views/<Workbook>/<Dashboard>`).
2. Open `config.js` and paste it between the quotes: `window.TABLEAU_URL = "https://public.tableau.com/views/...";`
3. Save and redeploy (`npx vercel --prod`). No rebuild needed; the site embeds it automatically.

## Tableau dashboard
Workbook: `Tableau_Dashboard/Spend-to-Survive_Dashboard_final.twbx` (not edited by the site). The site expects it on Tableau Public under the title **Spend-to-Survive_Dashboard_newquery_fixed**, so the link in `config.js` is `https://public.tableau.com/views/Spend-to-Survive_Dashboard_newquery_fixed/MarketOverview` (the embed shows both dashboards as tabs). If it is published under another title, paste the new link into `config.js`.

## Run locally
```
python3 -m http.server 8000   # open http://localhost:8000
python3 build.py              # only after editing src/ (needs Node.js)
```
Edit `src/` and `config.js`; `index.html`, `app.js` and `teammate.js` are generated.

## Deploy (Vercel, free Hobby plan)
```
npx vercel login      # once
npx vercel --prod     # from this folder
```
Static files only: no backend, no API keys, no datasets. React and d3 are bundled in `vendor/` (no CDN needed); fonts load from Google Fonts with system fallbacks. `spending_to_survive_standalone.html` is the whole site in one file and works offline.

## Files
| Path | What it is |
|---|---|
| `src/app.jsx` | Dashboard and Runway simulator (React) |
| `src/components.jsx` | Shared pieces: line chart, tooltip, number count-up |
| `src/template.html` | Page shell and site styles |
| `src/teammate_flagship.html`, `src/teammate_market.html`, `src/teammate_explore.html` | Teammate's three sections (markup) |
| `src/teammate.css` | Teammate's chart styles (scoped to `.sts`) |
| `src/teammate.js` → `teammate.js` | Teammate's chart code and embedded data (uses d3) |
| `config.js` | Tableau link |
| `index.html`, `app.js`, `teammate.js` | Built site that Vercel serves (generated) |

## Data and definitions
- Source: SEC Financial Statement Data Sets (2016–2026), SEC EDGAR (company size), FINRA size groups, Flagship Pioneering company list.
- 245 Massachusetts biotech/pharma companies, 4,868 filings. Dollar figures in $ millions unless shown as $B.
- **R&D runway** = cash and cash equivalents ÷ R&D spending. Annual figures (overview, findings 1–3) use fiscal-year 10-K filings and are in **years**; Flagship comparison uses quarterly 10-Q filings and is in **quarters**.
- **Typical** = median company.
- The simulator presets use typical (median) cash from the Flagship comparison and an illustrative quarterly R&D figure; they are examples, not real companies. The simulator estimates R&D funding capacity only, not company survival.

## Limitations
Runway compares cash with R&D only (other costs, revenue, short-term investments and new funding excluded). Results show patterns, not cause and effect; nothing here claims that Flagship affiliation causes a difference. Company-level filters are not offered because the notebook saves only aggregated results.

## Inconsistencies found in the notebook (for the team to fix)
These are inconsistencies between the notebook's written text and its SQL outputs (or gaps in the saved outputs). The dashboard always uses the SQL output values and avoids the affected claims.

1. **5.1.3 cash total double-counts.** The combined "Cash" series adds unrestricted + restricted + total cash, but total cash already includes the other two. The growth rates in the text (−21%, −13%, −24%, +8.6%) come from this series; cash-on-hand growth was −23.6%, −9.2%, −27.2%, +9.7%.
2. **5.1.6 text vs output:** text says Mid 1.19 / Small 1.10 years; output says 1.18 / 1.08. Output also has two missing-size buckets ("None", "No data").
3. **5.1.4 and 5.1.7 outputs are truncated** in the saved notebook (10 of 80 rows; 10 of 100 rows). Claims about Mid-size companies in 2022/2025, "Large = 10–15 per year" and top-10 concentration cannot be checked, so the dashboard does not use them.
4. **5.2.1:** text says 190 companies; output and 5.2.2 use 170.
5. **5.6 text vs output:** text quotes $329.7M vs $107.63M (Large) and $25.84M vs $21.51M (Mid) and 2 Large Flagship companies; output shows $278.73M vs $103.43M, $26.53M vs $25.43M, and 3 companies. Flagship counts in 5.6 sum to 24 because a company is counted in every size band it held.
6. **5.4:** text says Q4 is derived as annual minus Q1–Q3, but no query does this.
7. **5.1.2:** a few companies may be counted twice in cash on hand if they report both `Cash` and `CashAndCashEquivalentsAtCarryingValue`.
8. **Wording:** limitations say revised filings were "dropped" but 4.5.6 keeps the latest value; 4.4 says "more than 800" tags but the output shows 541.
9. **Proposal question not answered:** the proposal asks whether Flagship companies that shut down saw their runway shrink before closing. The saved outputs do not include per-company runway for exited companies, so the dashboard does not answer it. Consider adding that query or noting it as future work.
10. **AI disclosure:** section 5.2 says "not yet documented"; section 5.4 credits "Anya", who is not on the team list.

## AI-use documentation
This site was designed and coded with Claude (Anthropic) from the team's notebook, proposal and instructions. Claude built the Dashboard and Runway simulator and merged in the teammate's Flagship vs peers, Market context and Company explorer sections (code and data unchanged), then restyled the page in Flagship Pioneering-inspired colors. The team reviewed the wording and findings. Prompts used are listed in `PROMPTS.md`.
