import nodemailer from 'nodemailer';
import { z } from 'zod';

const contactSchema = z.object({
  name: z
    .string({ required_error: 'Name is required.' })
    .trim()
    .min(2, 'Please enter at least 2 characters for your name.')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string({ required_error: 'Email address is required.' })
    .trim()
    .toLowerCase()
    .email('Please provide a valid email address.')
    .max(160, 'Email address must be 160 characters or fewer.'),
  subject: z
    .string({ required_error: 'Subject is required.' })
    .trim()
    .min(3, 'Please enter a subject of at least 3 characters.')
    .max(140, 'Subject must be 140 characters or fewer.'),
  message: z
    .string({ required_error: 'Message is required.' })
    .trim()
    .min(10, 'Please include at least 10 characters in your message.')
    .max(4000, 'Message must be 4000 characters or fewer.'),
});

const jsonResponse = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

const escapeHtml = (input) =>
  String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isRealValue = (value) => {
  if (!value) return false;
  const trimmed = String(value).trim();
  if (!trimmed) return false;
  if (trimmed.includes('your-email@example.com')) return false;
  if (trimmed.includes('your-app-password')) return false;
  return true;
};

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: {
        Allow: 'POST, OPTIONS',
      },
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, {
      ok: false,
      message: 'Method not allowed. Use POST.',
    });
  }

  let body;
  try {
    body = event.body ? JSON.parse(event.body) : {};
  } catch {
    return jsonResponse(400, {
      ok: false,
      message: 'Invalid JSON payload.',
    });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return jsonResponse(400, {
      ok: false,
      message: 'Please review the highlighted fields and try again.',
      errors: fieldErrors,
    });
  }

  const smtpHost = (process.env.SMTP_HOST || '').trim();
  const smtpPort = Number.parseInt(process.env.SMTP_PORT || '587', 10);
  const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim().replace(/\s+/g, '');
  const mailTo = (process.env.MAIL_TO || smtpUser).trim();
  const mailFrom = (process.env.MAIL_FROM || smtpUser).trim();

  const isConfigured =
    isRealValue(smtpHost) &&
    isRealValue(smtpUser) &&
    isRealValue(smtpPass) &&
    isRealValue(mailTo);

  if (!isConfigured) {
    return jsonResponse(202, {
      ok: true,
      mode: 'preview',
      message:
        'Your message passed validation (configure SMTP environment variables in Netlify for live email delivery).',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isNaN(smtpPort) ? 587 : smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const { name, email, subject, message } = parsed.data;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    await transporter.sendMail({
      from: mailFrom,
      to: mailTo,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: [
        'New portfolio contact inquiry',
        '-----------------------------',
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        '',
        'Message:',
        message,
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #0F151D; color: #F2F0EB; padding: 32px; border: 1px solid #222B38; border-radius: 8px;">
          <p style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #34D399; margin: 0 0 12px;">Portfolio Contact Inquiry</p>
          <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 24px; color: #F2F0EB;">${safeSubject}</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #A9B2C0; width: 90px;">From</td>
              <td style="padding: 8px 0; color: #F2F0EB;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #A9B2C0;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #34D399; text-decoration: none;">${safeEmail}</a></td>
            </tr>
          </table>
          <div style="padding: 16px; background: #171F2B; border-left: 2px solid #34D399; font-size: 14px; line-height: 1.6; color: #E2E0DA;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    return jsonResponse(200, {
      ok: true,
      mode: 'smtp',
      message: "Thank you for reaching out. Your message has been sent and I'll reply soon.",
    });
  } catch (err) {
    console.error('[netlify:contact] Mail error:', err);
    return jsonResponse(500, {
      ok: false,
      message: 'Unable to send your message right now. Please try again later.',
    });
  }
};
