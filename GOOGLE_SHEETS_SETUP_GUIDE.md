# Google Sheets Integration Setup Guide

This guide will help you set up the contact form to store data in Google Sheets.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Serene Aquatics Contact Form Responses"
4. Add the following headers in the first row:
   - A1: Timestamp
   - B1: First Name
   - C1: Last Name
   - D1: Email
   - E1: Phone Number
   - F1: Subject
   - G1: Message

## Step 2: Get Your Spreadsheet ID

1. Open your Google Sheet
2. Look at the URL in your browser
3. The URL will look like: `https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID_HERE/edit`
4. Copy the `YOUR_SPREADSHEET_ID_HERE` part (it's a long string of letters and numbers)

## Step 3: Create Google Apps Script

1. Go to [Google Apps Script](https://script.google.com)
2. Click "New Project"
3. Delete the default code and replace it with the content from `google-apps-script.js`
4. Replace `YOUR_SPREADSHEET_ID_HERE` in the script with your actual spreadsheet ID
5. Save the project with a name like "Contact Form Handler"

## Step 4: Deploy as Web App

1. In your Google Apps Script project, click "Deploy" → "New deployment"
2. Choose "Web app" as the type
3. Set the following options:
   - Execute as: "Me"
   - Who has access: "Anyone"
4. Click "Deploy"
5. Copy the Web app URL that appears

## Step 5: Update Your HTML File

1. Open `contact.html`
2. Find the line: `const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';`
3. Replace `YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with the Web app URL you copied in Step 4

## Step 6: Test the Integration

1. Upload your updated `contact.html` to your web server
2. Fill out the contact form and submit
3. Check your Google Sheet to see if the data appears

## Troubleshooting

### If the form doesn't work:

1. Check the browser console for errors
2. Verify the Google Apps Script URL is correct
3. Make sure the spreadsheet ID is correct
4. Check that the Google Apps Script is deployed as a web app

### If data doesn't appear in Google Sheets:

1. Check the Google Apps Script logs (View → Execution log)
2. Verify the spreadsheet ID is correct
3. Make sure the Google Apps Script has permission to access the spreadsheet

### CORS Issues:

The current implementation uses `mode: 'no-cors'` to handle cross-origin requests. This means we can't read the response, but the data should still be sent to Google Sheets.

## Security Notes

- The Google Apps Script is set to "Anyone" access, which means anyone can call it
- For production use, consider implementing additional security measures
- The form data is sent over HTTPS to Google's servers

## Alternative: Using Google Forms

If you prefer a simpler solution, you can also:

1. Create a Google Form
2. Set the form action to submit to the Google Form
3. Responses will automatically be stored in a Google Sheet

This would require changing the form action instead of using JavaScript.
