require('dotenv').config();
const nodemailer = require('nodemailer');

console.log("User:", process.env.BREVO_SMTP_USER || 'monishbeast022@gmail.com');
console.log("Pass starts with:", process.env.BREVO_API_KEY ? process.env.BREVO_API_KEY.substring(0, 10) : 'undefined');

const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    auth: {
        user: 'monishbeast022@gmail.com', 
        pass: process.env.BREVO_API_KEY
    }
});

transporter.verify(function (error, success) {
  if (error) {
    console.log("Verification error:", error);
  } else {
    console.log("Server is ready to take our messages");
  }
});
