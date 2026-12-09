const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(str) {
  return String(str).replace(/[\r\n]+/g, ' ').trim();
}

function buildEmailHtml({ name, email, subject, message, submittedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');
  const safeTime = escapeHtml(submittedAt);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Portfolio Contact Form Submission</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#F7F8FA;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#101820;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #B9D9DC;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;background:linear-gradient(135deg,#3B5C6B 0%,#6795A0 55%,#88799F 100%);color:#FFFFFF;">
          <p style="margin:0;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;opacity:0.9;">Portfolio Notification</p>
          <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;">Portfolio Contact Form Submission</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E6EEF0;font-size:13px;color:#3B5C6B;width:110px;font-weight:600;">Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #E6EEF0;font-size:14px;color:#101820;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E6EEF0;font-size:13px;color:#3B5C6B;font-weight:600;">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #E6EEF0;font-size:14px;color:#101820;">
                <a href="mailto:${safeEmail}" style="color:#3B5C6B;text-decoration:underline;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E6EEF0;font-size:13px;color:#3B5C6B;font-weight:600;">Subject</td>
              <td style="padding:10px 0;border-bottom:1px solid #E6EEF0;font-size:14px;color:#101820;">${safeSubject}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E6EEF0;font-size:13px;color:#3B5C6B;font-weight:600;">Submitted At</td>
              <td style="padding:10px 0;border-bottom:1px solid #E6EEF0;font-size:13px;color:#89969F;">${safeTime}</td>
            </tr>
          </table>

          <div style="margin-top:22px;padding:16px 18px;background-color:#F7F8FA;border-left:3px solid #88799F;border-radius:8px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#3B5C6B;">Message</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#101820;">${safeMessage}</p>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background-color:#F7F8FA;border-top:1px solid #E6EEF0;font-size:12px;color:#89969F;">
          Reply directly to this email to respond to ${safeName} (${safeEmail}).
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'Request body is required.' });
  }

  // Basic honeypot spam protection
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(400).json({ ok: false, error: 'Submission rejected.' });
  }

  const name = stripHeaderBreaks(body.name || '');
  const email = stripHeaderBreaks(body.email || '');
  const subject = stripHeaderBreaks(body.subject || '');
  const message = String(body.message || '').trim();

  if (!name || name.length > 120) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid name (1–120 characters).' });
  }
  if (!email || !EMAIL_REGEX.test(email) || email.length > 200) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
  }
  if (!subject || subject.length > 200) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid subject (1–200 characters).' });
  }
  if (!message || message.length < 3 || message.length > 5000) {
    return res.status(400).json({ ok: false, error: 'Please provide a message (3–5000 characters).' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL || 'madhusriranganathan@gmail.com';
  const fromEmail = process.env.FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  if (!resendApiKey || resendApiKey.startsWith('re_your_')) {
    return res.status(503).json({
      ok: false,
      error: 'Email service is not configured on the server.',
    });
  }

  const submittedAt = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

  const emailSubject = `New Portfolio Contact Message – ${subject}`;
  const html = buildEmailHtml({ name, email, subject, message, submittedAt });
  const text = [
    'Portfolio Contact Form Submission',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    `Submitted At: ${submittedAt} (IST)`,
    '',
    'Message:',
    message,
  ].join('\n');

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [contactEmail],
        reply_to: email,
        subject: emailSubject,
        html,
        text,
      }),
    });

    const data = await resendResponse.json().catch(() => ({}));

    if (!resendResponse.ok || !data?.id) {
      return res.status(502).json({
        ok: false,
        error: data?.message || 'Email provider failed to accept the message.',
      });
    }

    return res.status(200).json({
      ok: true,
      id: data.id,
    });
  } catch {
    return res.status(502).json({
      ok: false,
      error: 'Unable to reach the email delivery service.',
    });
  }
}
