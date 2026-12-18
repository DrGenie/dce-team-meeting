# Team meeting: ECHO or In-Person? DCE

Agenda and note-taking site for the study team meeting of *ECHO or In-Person? Health Professionals' Preferences for Scalable Training in Ethiopia and Somaliland: A Discrete Choice Experiment* (London School of Economics and Political Science, with partners in Ethiopia and Somaliland).

A one-hour Zoom agenda for Rocco, Mesfin and Meskerem: 18 points in four timed blocks (50 minutes), each with the question, a one-line suggested answer (reasons behind a click), and boxes for the decision, notes and an action with who and by when. Follow-up boxes appear only when an answer needs them, and the page warns when answers do not fit together. A further 23 points to settle by email sit in a closed list at the end.

The running order is set in `window.AGENDA` and the one-line answers in `window.SHORT`, near the end of `js/items.js`. The names offered for actions are in `window.PEOPLE`.

## How notes are saved

- Everything typed saves in the browser on that device as you go. Closing the page keeps it.
- The summary at the end lists the decisions and the action list, and offers:
  - **Copy minutes** and **Download minutes** (Markdown, pastes into Word or an email)
  - **Download as spreadsheet** (CSV, opens in Excel)
  - **Print or save as PDF**
- Under **More options**: download the full notes file (JSON), merge someone else's file, or clear the page.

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
