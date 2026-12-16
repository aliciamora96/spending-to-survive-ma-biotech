# Prompts used to build the frontend

Tool: Claude (Anthropic), claude.ai, 1 December 2026. Files attached to the first prompt: `B03_Biotech_RD_Runway.ipynb`, `BA777-Syllabus-Business-Analytics-Toolbox.docx`, `BA777_Biotech_Guidebook_Nov7_Nov13.pdf`, `BA777-B03_Project_Proposal_Draft1.pdf`, and a text file containing the detailed brief below.

## Tools used (frontend layer)

| Tool | What it was used for |
|---|---|
| **Claude (Anthropic), claude.ai** | Designed and wrote the website code; merged the teammate's dashboard sections; checked every figure against the notebook outputs; tested the site in a headless browser; helped publish the Tableau dashboard and deploy to Vercel (using Claude's computer use and browser tools, with the team's approval at each publishing step) |
| **React 18/19 + d3 v7** | Page components (React) and the teammate's interactive charts (d3) |
| **esbuild** | Compiles `src/*.jsx` into `app.js` (`build.py`) |
| **Playwright + Chrome** | Automated layout and error checks at phone and desktop widths |
| **Google BigQuery** | Source of all figures (team notebook outputs; `company_year` view re-queried on Dec 9 to match the updated notebook) |
| **Tableau Public** | Hosts the embedded dashboard (built by the team) |
| **Vercel (Hobby, Vercel Drop)** | Free static hosting at https://spending-to-survive.vercel.app/ |

The teammate's dashboard sections (Flagship vs peers, Market context, Company explorer) came from `Spending_to_Survive_Dashboard.html`, built by a team member; their code is kept in `src/teammate.*`.

## Prompt 1 (message)
> create a front end. make it appropriate for a healthcare/finance project and easy to understand while being interactive with stakeholders. the aesthetic should show professionalism.

### Attached brief (verbatim)

Act as an experienced frontend developer, UI/UX designer and business intelligence analyst. Build a fully functional, interactive frontend for our graduate Business Analytics Toolbox (BA777) team project at Boston University Questrom School of Business.

### 1. Project context

Our project, **Spending to Survive: Biotech R&D Spending and Funding Capacity**, examines the financial sustainability of biotechnology companies in Massachusetts. We analyze R&D expenditure, cash holdings, funding capacity and differences between Flagship and non-Flagship companies.

The frontend should help stakeholders, particularly biotech executives, financial analysts and strategic decision-makers, explore our findings and understand how R&D spending affects companies' financial sustainability.

I have attached our analytical Jupyter notebook containing SQL queries, outputs, visualizations and findings, along with our course syllabus.

### 2. Data and analytical requirements

Before building the application, thoroughly review the notebook and identify:

- Our main research questions and business objectives
- Data sources and SQL query results
- Key financial metrics and trends
- Differences between company groups
- Important findings and business implications
- Data and methodological limitations

Use the actual results from the notebook. Do not fabricate data, companies, financial metrics or analytical conclusions. If written findings conflict with SQL outputs, flag the inconsistency rather than silently resolving it.

Make sure all financial metrics are correctly labeled, including whether they are quarterly or annual, and whether values are expressed in millions or billions.

### 3. Website structure

Create a professional, multipage-style analytics application with the following sections:

**Market Overview**
- Introduce the business problem and research objectives.
- Display KPI cards summarizing the most important financial metrics.
- Visualize historical trends in R&D spending, cash holdings and funding capacity.
- Include an interactive year selector.

**Flagship vs. Non-Flagship Comparison**
- Allow stakeholders to compare the two company groups.
- Visualize differences in R&D expenditure, cash holdings and funding capacity.
- Include company-size and cash-category filters wherever supported by the available data.
- Explain the implications of the observed differences.

**Funding Journey**
- Show how financial sustainability has changed over time.
- Highlight significant historical trends and turning points supported by our analysis.
- Allow stakeholders to explore company-level findings where data is available.

**R&D Runway Simulator**
- Create an interactive financial scenario calculator.
- Allow users to adjust available cash, R&D expenditure and hypothetical changes in spending.
- Calculate estimated R&D funding runway dynamically.
- Display how much additional funding would be required to maintain R&D spending for a selected period.
- Clearly distinguish hypothetical scenarios from actual historical results.
- Explain that R&D runway is not equivalent to total corporate cash runway.

**Key Findings and Business Implications**
- Summarize the most important findings from our analysis.
- Explain why they matter to stakeholders.
- Present practical implications supported by the data.
- Avoid making unsupported causal claims.

**Sources and Methodology**
- Include original data sources.
- Explain metric definitions, analytical assumptions and limitations.
- Provide transparency about how the frontend uses our SQL results.

### 4. Design requirements

Make the application look like a premium financial intelligence platform, not a generic student dashboard or a basic AI-generated website.

Use the following design principles:

- Clean, modern, professional design inspired by financial research platforms such as Bloomberg and PitchBook, without copying their branding.
- Deep navy, muted teal, off-white and subtle gray color palette.
- Consistent, accessible colors across all charts.
- Professional typography with clear visual hierarchy.
- Fixed or collapsible sidebar navigation.
- Well-designed KPI cards with relevant contextual information.
- Interactive charts with hover tooltips, clear axis labels and legends.
- Balanced whitespace and consistent alignment.
- Responsive layouts that work on laptops, desktops and mobile devices.
- Minimal animations and subtle transitions.
- Avoid excessive gradients, emojis, decorative elements and unnecessary cards.

The landing page should immediately communicate what the project is about, why it matters and what stakeholders can explore.

### 5. Interactivity requirements

This must be a functional application, not just a visual mockup.

Implement working:

- Navigation between sections
- Year selectors
- Data-supported filters
- Interactive charts and tooltips
- Company group comparisons
- Scenario analysis sliders and inputs
- Dynamic calculations
- Reset filter buttons

Ensure that filters update the relevant visualizations and metrics correctly. Do not include controls that have no functionality.

### 6. Technical requirements

Build the frontend as an interactive React application using Claude Artifacts for immediate preview.

Use reusable components and maintainable, well-organized code. Also provide a downloadable standalone version using HTML, CSS and JavaScript, or complete project files with clear setup instructions.

Where possible, use the analytical outputs already available in the notebook so the application can function without requiring private database credentials.

Clearly disclose whether the application uses embedded SQL results or a live database connection.

### 7. Academic requirements

Our professor requires a frontend that allows stakeholders to interact with our data and analytical results. AI use is explicitly permitted for the frontend layer, but we must retain our prompts, project files and sources.

Include a README containing:

- Instructions for running the application
- Description of the frontend architecture
- Data sources
- Metric definitions
- Assumptions and limitations
- AI-use documentation
- Any dependencies

### 8. Final deliverable

Create the complete working frontend, not merely a plan, wireframe or description.

Prioritize analytical accuracy, meaningful stakeholder interaction and professional design.

Before finalizing, check that the charts, financial calculations, navigation and filters work correctly. Identify any missing data or inconsistencies that our team needs to verify.

## Prompt 2
> make more aesthetic and user friendly

## Prompt 3
> the formatting is messed up, go over thoroughly and ensure that langauge and visbility is clear

## Prompt 4
> this is more of a dashboard for the business owner/main stakeholder for this project. i should give a high level understanding of the project and be easy enough to understand and operate. In terms of content it looks good but it just needs to give information that our main stakeholder would be interested in. Make it interactive and inclde graphs where necessary. do not fabricate information and no heavy jargon, just useful. go through and make sure formatting is all good and that everything is correct and ready for submission

## Prompt 5
> the prof said to make it a lot more simpler and much fewer writing

## Prompt 6
> what is the runway planer doing

## Prompt 7
> make it more playful but professional and interactive but show the grpahs the way the prof wants it

(Clarified in follow-up: keep the current graphs.)

## Prompt 8
> create a tableau dashboard for this project as well

## Prompt 9
> create a tableau dasboard and then input into the fornt end

## 10. Redesign (single page)
"Improve the existing frontend… four sections: Interactive Tableau Dashboard, Overview, R&D Runway Simulator, Key Findings… navy, teal, sage green, warm off-white… Use only the actual data and results available in our project files…"
Follow-up: "ok do the front end from before and the vercel deployment, ill add the tableau dashboard later but the dashboard should be the first section"

## 11. Vercel deployment
"Configure the existing frontend for deployment on Vercel. Use the free Hobby plan… Ask for my approval before publishing publicly…"

## 12. Merge with teammate dashboard
"use the html that i just uploaded and replace overview and key findings with her flagship vs peers and her market context. also change the color scheme to flagship pioneering colors so similar to what her dashboard showed"
Follow-up: "the company explorer page should also be added and make it seamless with the existing format. ensure the colors and fonts match"

## 13. Final Tableau dashboard
"add this dashboard to the frontend and don't edit it. ensure that there are no repeated graphs in the front end that are there in the tableau dashboard. evaluate whether all graphs are required for the flagship vs peers page as well, formatting should be consistent. once the final version is done i can decide whether to publish it or not"

## 14. Tableau dashboard updates (Dec 6)
"this is the new dashboard adjusted so can you put this up on the front end and refresh it" (1000×800 workbook)
"can you fix the tableau dashboard? its still cutoff at the top" (title padding reduced; republished)

## 15. Sharing and deployment (Dec 6–8)
"is there a way to send this front end to my teammates for them to view without publishing it on vercel yet"
"ok deploy the front end on vercel"

## 16. Updated notebook outputs (Dec 9)
"this is the notebook with update outpts that should reflect in the front end and the new dashboard that should be on there as we;;, decide whether to pause or just work on it and use my computer to do so"
Result: market and company-explorer data updated to the notebook's Section 5 outputs and `company_year` view (e.g. cash–R&D co-movement 50%/50% and 44%/56%).

## 17. Dashboard fix (Dec 9)
"on the flagship page of the dashboard its grayed out, fix this for me" (saved "Non-Flagship" legend highlight cleared; republished as `Spend-to-Survive_Dashboard_newquery_fixed`; site link updated)
