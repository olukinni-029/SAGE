const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { sendFormEmail } = require('./config/mailer');
const schema = require('./utils/validation');
const cors = require("cors");

const app = express();

app.use(
  cors({
    origin: ["https://sageconsolidated.com", "https://www.sageconsolidated.com"],
    credentials: true,
  })
);

app.get('/', (req, res) => res.send('SAGE API is live'));

// ✅ Ensure 'uploads' folder exists at runtime (ignored in git)
const uploadsPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath);
}

// ✅ Setup Multer to store files in runtime-only 'uploads/'
const upload = multer({
  dest: uploadsPath,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

app.post('/submit-form', upload.single('attachment'), async (req, res) => {
  try {
    const formData = req.body;
    const file = req.file;

    formData.hasFiles = !!file;

    // ✅ Normalize arrays
    formData.serviceInterest = [].concat(formData.serviceInterest);
    if (formData.cyberServices) {
      formData.cyberServices = [].concat(formData.cyberServices);
    }

    // ✅ Normalize booleans
    formData.subscribe = formData.subscribe === 'true';
    formData.mentorshipInterest = formData.mentorshipInterest === 'true';

    // ✅ Validate
    const { error, value } = schema.validate(formData, { abortEarly: false });
    if (error) {
      if (file) fs.unlinkSync(file.path); // cleanup uploaded file
      return res.status(400).json({
        message: 'Validation failed',
        details: error.details.map(e => e.message),
      });
    }

    // ✅ Send email
    await sendFormEmail(value, file);

    // ✅ Cleanup file after sending
    if (file) fs.unlinkSync(file.path);

    res.status(200).json({ message: 'Form and file submitted successfully.' });
  } catch (err) {
    console.error('Submit error:', err);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
