import emailjs from '@emailjs/browser';
import { PROFILE } from '../data/profile';

export function isEmailJsConfigured() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  return Boolean(
    serviceId &&
      templateId &&
      publicKey &&
      !serviceId.startsWith('your_') &&
      !templateId.startsWith('your_') &&
      !publicKey.startsWith('your_')
  );
}

export async function sendContactMessage({ name, email, subject, message }) {
  // 1. Primary: EmailJS when configured in .env / Vercel Environment Variables
  if (isEmailJsConfigured()) {
    const response = await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: name,
        reply_to: email,
        subject,
        message,
        to_name: 'Madhu Sri R',
      },
      { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
    );

    return {
      sent: true,
      provider: 'emailjs',
      status: response.status,
      detail: 'Thank you for reaching out! Your message has been sent.',
    };
  }

  // 2. Fallback: FormSubmit AJAX endpoint
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      _replyto: email,
      _subject: `Portfolio Inquiry: ${subject}`,
      message,
    }),
  });

  const data = await res.json().catch(() => ({}));
  const succeeded = res.ok && (data.success === 'true' || data.success === true);

  if (!succeeded) {
    throw new Error(
      data.message || `Delivery failed (HTTP ${res.status}). Please configure EmailJS or use your email app.`
    );
  }

  return {
    sent: true,
    provider: 'formsubmit',
    detail:
      data.message && data.message.toLowerCase().includes('activat')
        ? `Activation email sent to ${PROFILE.email} — click Activate Form once in your inbox.`
        : 'Thank you for reaching out! Your message has been delivered.',
  };
}
