# Servaddis — Coming Soon

A responsive HTML5/CSS3/vanilla JavaScript landing page with:
- Smaller animated bell logo
- White premium theme and subtle hospitality-inspired tableware line pattern
- Enlarged launch countdown (1 January 2027, midnight East Africa Time / UTC+3)
- Success toast after signup
- `info@servaddis.com` contact email

## Connect the signup form to Google Sheets
The form is designed to save emails directly to a Google spreadsheet using the included `Code.gs` Google Apps Script.

1. Sign in to the Google account where you want the subscriber list stored.
2. Open https://script.google.com/ and create a new project.
3. Replace the starter contents with the included `Code.gs`.
4. Choose **Deploy → New deployment → Web app**.
5. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then deploy and authorize it.
6. Copy the Web App URL (ending in `/exec`).
7. In `index.html`, replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with that URL.
8. Upload the updated website to your hosting provider.

The Apps Script automatically creates a Google spreadsheet called **Servaddis Website Updates** in the deploying account's Drive on the first signup, with an **Email signups** tab. It records email, timestamp and source, and avoids duplicate email entries.

## Important
The website's success toast appears after the browser dispatches the signup request. For production use, test the deployed Apps Script endpoint and review its execution log. Do not set Apps Script access more broadly than necessary for your intended public signup workflow.
