# Google Apps Script email setup

1. Open `script.google.com` and create a **New project** named **Chapel Planner Email**.
2. Replace the default code with the contents of `Code.gs`.
3. Select **Deploy → New deployment**.
4. Choose **Web app**.
5. Set **Execute as** to **Me**.
6. Set **Who has access** to **Anyone**.
7. Deploy and authorize the project to send email.
8. Copy the Web app URL ending in `/exec`.
9. Open the website file `config.js` and replace:

   `PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE`

   with the copied `/exec` URL.
10. Commit and push the updated `config.js` to GitHub.

The GAS code always sends plans to:

- worship@versaillesumc.org
- theacademyvumc@gmail.com

After changing `Code.gs` later, create a **new version** under **Manage deployments → Edit → Version → New version**, then deploy it.
