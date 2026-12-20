# Study team meeting, Monday 21 December 2026

Meeting paper and comment form for the *ECHO or In-Person?* study team (Rocco Friebel, Meskerem Kebede, Mesfin Genie).

Meeting time: 09:00 London (GMT), 12:00 Addis Ababa (EAT), 20:00 Sydney (AEDT), on Zoom, 40 minutes.

## What the page does

- Sets out ten agenda items, each with a short background, what Mesfin suggests, and what needs deciding. There are no time slots per item. Items that hold up the scorecard, think-aloud interviews or translation are marked "decision needed".
- Shows the meeting time in London, Addis Ababa and Sydney, and where the meeting sits in the study.
- Gives each reader a "Your view" box under each item: agree, agree with changes or see it differently, a few short fields where a number or name is needed, and a comment box.
- At the end, "Email my comments to Mesfin" opens the reader's email app with everything they wrote, addressed to mesfin.genie@newcastle.edu.au. Long comments are copied to the clipboard to paste in. Copy and Download (text file) are there as fallbacks.
- Comments are kept in the reader's own browser until they send them. Nothing is collected by the site.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell |
| `css/style.css` | Layout, colours (light and dark), print layout |
| `js/agenda.js` | All wording: meeting details, time zones, study stages, agenda items, sources. Edit this file to change content |
| `js/app.js` | Builds the page, saves comments in the browser, builds and sends the email |

No build step and no libraries. Fonts (Newsreader and IBM Plex Sans) load from Google Fonts.

## Publish on GitHub Pages

1. Upload the contents of this folder to the root of the `dce-team-meeting` repository, replacing the old files. Delete the old `js/items.js`, `js/config.js` and `apps-script` folder if they are still there; the page no longer uses them.
2. Settings > Pages: deploy from the `main` branch, `/ (root)`.
3. The page is at `https://mesfingenie.com/dce-team-meeting/`.

## Repository details

- **Description:** Meeting paper and comment form for the ECHO or In-Person? study team meeting on health professionals' training preferences in Ethiopia and Somaliland.
- **Topics:** `discrete-choice-experiment`, `health-workforce`, `continuing-professional-development`, `project-echo`, `ethiopia`, `somaliland`, `meeting-notes`, `github-pages`
