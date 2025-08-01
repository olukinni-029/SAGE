const nodemailer = require('nodemailer');
const { inquiryEmailTemplate } = require('../utils/formatEmail');
const path = require('path');

console.log('MAIL_USER:', process.env.MAIL_USER);
console.log('MAIL_PASS:', process.env.MAIL_PASS ? '***HIDDEN***' : 'MISSING');


const logoPath = path.join(__dirname, '../../uploads/SAGE_LOGO_ICON_BLUE.png');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

async function sendFormEmail(formData, file) {
  const attachments = [];

  // Add uploaded form file (if any)
  if (file) {
    attachments.push({
      filename: file.originalname,
      path: file.path,
    });
  }

  // Add embedded logo for email branding
  attachments.push({
    filename: 'logo.png',
    path: logoPath,
    cid: 'logoIcon', // must match the <img src="cid:logoIcon"> in HTML
  });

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
