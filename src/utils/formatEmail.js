async function inquiryEmailTemplate(data) {
  const {
    fullName,
    email,
    phone,
    organization,
    cityCountry,
    serviceInterest = [],
    referralSource,
    courseInterest,
    experienceLevel,
    learningMode,
    motivation,
    careerSupport,
    startDate,
    questions,
    cyberServices,
    cyberChallenge,
    businessType,
    staffSize,
    existingProvider,
    engagementModel,
    projectStart,
    budget,
    hasFiles,
    additionalInfo,
    mentorshipInterest,
    subscribe
  } = data;

  const academySection = serviceInterest.includes('Enroll in Virtual Academy') || serviceInterest.includes('Both');
  const cyberSection = serviceInterest.includes('Request Cybersecurity Services') || serviceInterest.includes('Both');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>New Inquiry Received - SAGE Consolidated</title>
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
</head>
<body style="margin:0; padding:0; font-family:'Open Sans', sans-serif; background:#FFFFFF; color:#333333;">

  <div style="
    max-width:700px;
    margin:auto;
    border:1px solid #CACACC;
    border-radius:8px;
    overflow:hidden;
    background-image: url('https://res.cloudinary.com/dghrve7zl/image/upload/v1754489330/SAGE_BLUE_whqizp.png');
    background-repeat: no-repeat;
    background-position: center center;
    background-size: 50%;
    background-attachment: scroll;
    opacity: 1;
  ">

    <!-- Header -->
    <div style="background:linear-gradient(90deg,#0057B7,#003B8E); padding:20px; text-align:center; color:#ffffff;">
      <img src="https://res.cloudinary.com/dghrve7zl/image/upload/v1754489144/SAGE_LOGO_ICON_BLUE_m946cy.png" alt="SAGE Logo" style="height:50px;" />
      <h1 style="margin:0; font-size:24px;">SAGE CONSOLIDATED</h1>
    </div>

    <!-- Body -->
    <div style="padding:30px; background-color:rgba(255, 255, 255, 0.95);">
      <h2 style="color:#0057B7; font-size:18px;">General Information</h2>
      <p><strong>Full Name:</strong> ${fullName}</p>
      <p><strong>Email Address:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Organization:</strong> ${organization || 'N/A'}</p>
      <p><strong>City & Country:</strong> ${cityCountry}</p>
      <p><strong>Services Interested In:</strong> ${serviceInterest.join(', ')}</p>
      <p><strong>Referral Source:</strong> ${referralSource}</p>

      ${academySection ? `
        <h2 style="color:#0057B7; font-size:18px; margin-top:30px;">Virtual Academy</h2>
        <p><strong>Course Interest:</strong> ${courseInterest}</p>
        <p><strong>Experience Level:</strong> ${experienceLevel}</p>
        <p><strong>Preferred Learning Mode:</strong> ${learningMode}</p>
        <p><strong>Motivation:</strong> ${motivation}</p>
        <p><strong>Career Support:</strong> ${careerSupport}</p>
        <p><strong>Start Date:</strong> ${startDate}</p>
        <p><strong>Questions:</strong> ${questions || 'None'}</p>
      ` : ''}

      ${cyberSection ? `
        <h2 style="color:#0057B7; font-size:18px; margin-top:30px;">Cybersecurity Services</h2>
        <p><strong>Interested Services:</strong> ${cyberServices?.join(', ')}</p>
        <p><strong>Current Challenge:</strong> ${cyberChallenge}</p>
        <p><strong>Business Type:</strong> ${businessType}</p>
        <p><strong>Staff Size:</strong> ${staffSize}</p>
        <p><strong>Existing Provider:</strong> ${existingProvider}</p>
        <p><strong>Engagement Model:</strong> ${engagementModel}</p>
        <p><strong>Project Start:</strong> ${projectStart}</p>
        <p><strong>Estimated Budget:</strong> ${budget || 'Not provided'}</p>
        <p><strong>Documents Uploaded:</strong> ${hasFiles ? 'Yes (attached)' : 'No'}</p>
      ` : ''}

      <h2 style="color:#0057B7; font-size:18px; margin-top:30px;">Final Questions</h2>
      <p><strong>Additional Info:</strong> ${additionalInfo || 'None'}</p>
      <p><strong>Interested in Mentorship After the Academy?:</strong> ${mentorshipInterest ? 'Yes' : 'No'}</p>
      <p><strong>Subscribe to Newsletter:</strong> ${subscribe ? 'Yes' : 'No'}</p>
    </div>

    <!-- Footer -->
    <div style="background:#CACACC; color:#333333; text-align:center; padding:20px; font-size:13px;">
      <p>© ${new Date().getFullYear()} SAGE Consolidated. All rights reserved.</p>
      <p>
        <a href="https://sageconsolidated.com" style="color:#0057B7; text-decoration:none;">Website</a> |
        <a href="#" style="color:#0057B7; text-decoration:none;">LinkedIn</a> |
        <a href="#" style="color:#0057B7; text-decoration:none;">X</a>
      </p>
      <p>128 City Road, London, UK</p>
    </div>

  </div>

</body>
</html>
`;
}

module.exports = { inquiryEmailTemplate };
