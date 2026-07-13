# Woodworks Furniture Backend Setup

## Gmail OTP Email Configuration

This project sends OTP codes by email using Gmail SMTP. To enable it, set the following environment variables before running the backend.

### Windows PowerShell
```powershell
$env:GMAIL_USER = "woodworks51226@gmail.com"
$env:GMAIL_PASS = "rcku onga oxkz pahi"
node server.js
```

### macOS / Linux
```bash
export GMAIL_USER="youremail@gmail.com"
export GMAIL_PASS="your-app-password"
node server.js
```

> If your Gmail account uses 2FA, create a Gmail App Password and use that value for `GMAIL_PASS`.

## Start Server

```bash
npm install
npm start
```

## Notes

- The backend listens on `http://localhost:3000`
- The checkout page uses `/api/send-otp` and `/api/verify-otp`
- Make sure `nodemailer` is installed and configured before testing OTP email delivery
