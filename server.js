import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;
const SUBMISSIONS_FILE = path.join(__dirname, 'submissions.json');

// Middleware
app.use(cors());
app.use(express.json());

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
      reason: 'Email is not configured. Add SMTP settings in .env to receive enquiries by mail.'
    };
  }

  const transporter = createTransporter();
  const fromEmail = process.env.INQUIRY_FROM_EMAIL || process.env.SMTP_USER;
  const subject = `New Polaris enquiry: ${inquiry.serviceType}`;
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
    subject,
    text,
    html
  });

  return { sent: true };
};

// Helper function to read submissions
const readSubmissions = () => {
  try {
    if (!fs.existsSync(SUBMISSIONS_FILE)) {
      return [];
    }
    const data = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error('Error reading submissions file:', error);
    return [];
  }
};

// Helper function to write submissions
const writeSubmissions = (submissions) => {
  try {
    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing to submissions file:', error);
    return false;
  }
};

// POST Endpoint for Client Inquiries
app.post('/api/inquiry', async (req, res) => {
  const { name, email, company, serviceType, projectDetails, budget, customBudget } = req.body;

  // Validation check
  if (!name || !email || !projectDetails) {
    return res.status(400).json({ 
      success: false, 
      message: 'Required fields (name, email, projectDetails) are missing.' 
    });
  }

  const submissions = readSubmissions();
  
  const newInquiry = {
    id: `INQ-${Date.now().toString().slice(-6)}`,
    name,
    email,
    company: company || 'N/A',
    serviceType,
    projectDetails,
    budget: budget === 'Custom' && customBudget ? customBudget : budget,
    submittedAt: new Date().toISOString()
  };

  submissions.push(newInquiry);

  if (writeSubmissions(submissions)) {
    let emailStatus = { sent: false };
    try {
      emailStatus = await sendInquiryEmail(newInquiry);
      if (emailStatus.sent) {
        console.log(`[Polaris Backend] Email sent for inquiry: ${newInquiry.id}`);
      } else {
        console.log(`[Polaris Backend] Email skipped: ${emailStatus.reason}`);
      }
    } catch (error) {
      emailStatus = { sent: false, reason: 'Failed to send email. Inquiry was still saved locally.' };
      console.error('[Polaris Backend] Email send failed:', error);
    }

    console.log(`[Polaris Backend] Saved new client inquiry: ${newInquiry.id}`);
    res.status(201).json({
      success: true,
      message: 'Inquiry received successfully!',
      inquiry: newInquiry,
      emailStatus
    });
  } else {
    res.status(500).json({
      success: false,
      message: 'Failed to write data to local database.'
    });
  }
});

// GET Endpoint to list inquiries (for dashboard preview)
app.get('/api/inquiries', (req, res) => {
  const submissions = readSubmissions();
  res.status(200).json({
    success: true,
    count: submissions.length,
    inquiries: submissions
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`  Polaris Backend API Server Running on port ${PORT}`);
  console.log(`  Local Endpoint: http://localhost:${PORT}/api/inquiries`);
  console.log(`==================================================\n`);
});
