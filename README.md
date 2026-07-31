# Academy Desk

Internal staff workspace for The Academy at Versailles United Methodist Church.

## Current module

- Chapel Planner (`/modules/chapel/`)
  - Thursday chapel at 9:45 a.m. Eastern
  - Curriculum plans, YouTube links, lesson resources, supplies, notes, comments, and email workflow

## Planned modules

- Academy Calendar
- Food Menu
- Staff Announcements
- Staff Documents
- Supply Requests

## GitHub Pages

Upload the contents of this folder to the root of `vumc-media/academy-desk`, commit, push, and enable GitHub Pages from the main branch/root folder.

## Google Apps Script

The email backend is included in `/google-apps-script/`. Follow `SETUP.md`, deploy `Code.gs` as a web app, then paste the `/exec` URL into:

`/modules/chapel/config.js`

The same GAS files also remain inside the Chapel module for reference.


## Food Menu
The Food Menu module is located at `modules/food-menu/`. It automatically creates Monday–Friday dates and saves breakfast and snack entries in local browser storage for the first release.


## Food Menu
The Food Menu module auto-generates Monday–Friday dates and includes Breakfast, Morning Snack, and Afternoon Snack (after naptime) entries for each day.
