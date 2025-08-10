const nodemailer = require('nodemailer');
const { inquiryEmailTemplate } = require('../utils/formatEmail');

console.log('MAIL_USER:', process.env.MAIL_USER);
console.log('MAIL_PASS:', process.env.MAIL_PASS ? '***HIDDEN***' : 'MISSING');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

async function sendFormEmail(formData, file) {
  const attachments = [];

  // ✅ Add uploaded form file (if any)
  if (file) {
    attachments.push({
      filename: file.originalname,
      path: file.path,
    });
  }

  const mailOptions = {
    from: `"Inquiry Submission" <${process.env.MAIL_USER}>`,
    to: process.env.MAIL_RECEIVER,
    subject: `Service Inquiry - ${formData.fullName}`,
    html: await inquiryEmailTemplate(formData),
    attachments,
  };

  await transporter.sendMail(mailOptions);
}

module.exports = { sendFormEmail };
