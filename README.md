# Team meeting: ECHO or In-Person? DCE

Agenda and note-taking site for the study team meeting of *ECHO or In-Person? Health Professionals' Preferences for Scalable Training in Ethiopia and Somaliland: A Discrete Choice Experiment* (London School of Economics and Political Science, with partners in Ethiopia and Somaliland).

The site lists 42 items to raise, in eight sections. Each item has the question, the background and evidence, a recommended answer with sources, and boxes to record what the team decides. Follow-up boxes appear only when an answer needs them, and the site warns when answers do not fit together (for example, a launch date set before the pilot ends, or fewer than six experts).

## Sections

| Section | Items |
| --- | --- |
| Approvals and governance | Local ethics approval, LSE amendment, data protection, partner agreements |
| Attributes and levels | Delivery mode, number of features, per diems, fee, money attribute, language, CPD and promotion, time, blocked combinations, shortlist rule |
| Expert panel | Members, rounds, contact and deadline |
| Experimental design | NGENE design and priors, pilot wave, tasks and blocks (with a size check), dual response, practice task and exclusions, sample size (with calculators) |
| Survey questions and logic | Health officers, languages and translation, logic test checklist, length on a phone, duplicates, respondent incentive |
| Think-aloud interviews | Interviewers, payment, number and rounds, platform |
| Recruitment and timeline | Channels, monitoring by cadre, timeline with order checks |
| Analysis and outputs | Registered analysis plan, comparing countries, models and uptake scenarios, papers and policy briefs |

## How notes are saved

- Everything typed saves in the browser on that device as you go. Closing the page keeps it.
- The summary at the end lists the decisions and the action list, and offers:
  - **Download minutes** (Markdown, opens in any text editor and pastes into Word or a Claude Doc)
  - **Download decisions** (CSV, opens in Excel)
  - **Download notes file** (JSON, the full record, used for merging)
  - **Print or save as PDF**
- If more than one person takes notes, each downloads a notes file and one person uses **Merge a notes file**. Text that differs is kept from both.

### Optional: one shared Google Sheet

To collect notes from several devices without passing files around, deploy `apps-script/Code.gs` (steps at the top of that file) and paste the web app URL into `js/config.js`:

```js
endpoint: "https://script.google.com/macros/s/XXXX/exec",
```

The summary then shows **Send to team sheet** and **Load latest from team sheet**. Anyone with the site address could send to the sheet, so keep the address within the team.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell |
| `css/style.css` | Layout and colours (light and dark), print layout |
| `js/config.js` | Optional Google Sheet address and the storage key |
| `js/items.js` | All agenda content: questions, background, recommended answers, fields and checks. Edit this file to change wording |
| `js/app.js` | Builds the page, conditional fields, checks, saving, merging and export |
| `apps-script/Code.gs` | Optional Google Apps Script for the shared sheet |

No build step and no libraries. The only outside request is for the Google Fonts stylesheet.

## Publish on GitHub Pages

1. Create a new repository (details below). GitHub Pages works on public repositories with a free account; private repositories need a paid plan.
2. Upload all files in this folder to the root of the repository (Add file > Upload files), keeping the `css`, `js` and `apps-script` folders.
3. Settings > Pages > Build and deployment: Source **Deploy from a branch**, Branch **main**, folder **/ (root)**. Save.
4. After a minute the site is live at `https://<your-username>.github.io/dce-team-meeting/`, or under your custom domain if one is set for your account.

Notes are never sent to GitHub. A public repository shows the agenda and recommendations to anyone with the link, but not what anyone types.

## Repository details

- **Name:** `dce-team-meeting`
- **Description:** Agenda, evidence and shared notes for the study team meeting of the ECHO or In-Person? discrete choice experiment on health professionals' training preferences in Ethiopia and Somaliland.
- **Topics:** `discrete-choice-experiment`, `health-workforce`, `continuing-professional-development`, `project-echo`, `ethiopia`, `somaliland`, `meeting-notes`, `github-pages`

## Before a later meeting

Change `storageKey` in `js/config.js` (for example to `dce-team-meeting-2027-01-15`) so the new meeting starts with empty notes, and edit the date in `js/items.js`.
