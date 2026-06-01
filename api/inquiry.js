import nodemailer from 'nodemailer';

const isEmailConfigured = () => (
  process.env.SMTP_HOST &&
  process.env.SMTP_USER &&
  process.env.SMTP_PASS &&
  process.env.INQUIRY_TO_EMAIL
);

const createTransporter = () => nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const sendInquiryEmail = async (inquiry) => {
  if (!isEmailConfigured()) {
    return {
      sent: false,
      reason: 'Email is not configured on the hosting provider.'
    };
  }

  const transporter = createTransporter();
  const fromEmail = process.env.INQUIRY_FROM_EMAIL || process.env.SMTP_USER;
  const text = [
    `New Polaris project inquiry (${inquiry.id})`,
    '',
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Company / Channel: ${inquiry.company}`,
    `Service: ${inquiry.serviceType}`,
    `Budget: ${inquiry.budget}`,
    '',
    'Project details:',
    inquiry.projectDetails,
    '',
    `Submitted at: ${inquiry.submittedAt}`
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.5;">
      <h2>New Polaris Project Inquiry</h2>
      <p><strong>ID:</strong> ${inquiry.id}</p>
      <p><strong>Name:</strong> ${inquiry.name}</p>
      <p><strong>Email:</strong> ${inquiry.email}</p>
      <p><strong>Company / Channel:</strong> ${inquiry.company}</p>
      <p><strong>Service:</strong> ${inquiry.serviceType}</p>
      <p><strong>Budget:</strong> ${inquiry.budget}</p>
      <h3>Project Details</h3>
      <p>${String(inquiry.projectDetails).replace(/\n/g, '<br>')}</p>
      <p><strong>Submitted at:</strong> ${inquiry.submittedAt}</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Polaris Website" <${fromEmail}>`,
    to: process.env.INQUIRY_TO_EMAIL,
    replyTo: inquiry.email,
    subject: `New Polaris enquiry: ${inquiry.serviceType}`,
    text,
    html
  });

  return { sent: true };
};

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Method not allowed.' });
    return;
  }

  const { name, email, company, serviceType, projectDetails, budget } = req.body || {};

  if (!name || !email || !projectDetails) {
    res.status(400).json({
      success: false,
      message: 'Required fields (name, email, projectDetails) are missing.'
    });
    return;
  }

  const inquiry = {
    id: `INQ-${Date.now().toString().slice(-6)}`,
    name,
    email,
    company: company || 'N/A',
    serviceType: serviceType || 'N/A',
    projectDetails,
    budget: budget || 'N/A',
    submittedAt: new Date().toISOString()
  };

  try {
    const emailStatus = await sendInquiryEmail(inquiry);
    res.status(201).json({
      success: true,
      message: 'Inquiry received successfully!',
      inquiry,
      emailStatus
    });
  } catch (error) {
    console.error('[Polaris API] Email send failed:', error);
    res.status(500).json({
      success: false,
      message: 'Inquiry could not be emailed. Please try again later.'
    });
  }
}
