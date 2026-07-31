# Chapel Planner v0.4

A GitHub Pages chapel planning and communication app for Thursday chapel at 9:45 a.m. Eastern.

## Included

- August–December 2026 curriculum
- Editable Bible focus, activity, supplies, and leader notes
- YouTube song and Bible-story links
- Lesson resources for PDFs, coloring pages, crafts, printables, and ministry websites
- Team comments
- Local browser saving
- Email Chapel Plan workflow through Google Apps Script

## Email recipients

- worship@versaillesumc.org
- theacademyvumc@gmail.com

## Setup

Upload the contents of this folder to the root of the GitHub repository. Then follow `google-apps-script/SETUP.md` and paste the deployed Apps Script `/exec` URL into `config.js`.

> The current version saves plan edits in the browser that made them. The next GAS phase can move plans and comments into a shared Google Sheet so every authorized user sees the same data.
