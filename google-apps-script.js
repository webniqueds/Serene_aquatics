// Google Apps Script for Contact Form
// Deploy this as a web app in Google Apps Script

function doPost(e) {
  try {
    // Parse the JSON data from the form
    const data = JSON.parse(e.postData.contents);

    // Get the active spreadsheet (you'll need to replace this with your actual spreadsheet ID)
    const spreadsheetId = "YOUR_SPREADSHEET_ID_HERE"; // Replace with your actual spreadsheet ID
    const sheet = SpreadsheetApp.openById(spreadsheetId).getActiveSheet();

    // Get current timestamp
    const timestamp = new Date();

    // Prepare the row data
    const rowData = [
      timestamp, // Timestamp
      data.firstName, // First Name
      data.lastName, // Last Name
      data.email, // Email
      data.phone, // Phone Number
      data.subject, // Subject
      data.message, // Message
    ];

    // Append the data to the sheet
    sheet.appendRow(rowData);

    // Return success response
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "success",
        message: "Form submitted successfully!",
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "error",
        message:
          "An error occurred while submitting the form: " + error.toString(),
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Contact Form Handler is running!");
}
