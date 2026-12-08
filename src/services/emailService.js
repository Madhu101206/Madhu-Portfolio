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
  // 1. Use EmailJS if environment variables are configured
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

  // 2. Zero-config direct inbox delivery via FormSubmit AJAX endpoint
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
      subject,
      message,
      _template: 'table',
    }),
  });

  const data = await res.json().catch(() => ({}));
  const succeeded = res.ok && (data.success === 'true' || data.success === true);

  if (!succeeded) {
    throw new Error(data.message || 'Email delivery request did not succeed.');
  }

  return {
    sent: true,
    provider: 'formsubmit',
    detail:
      data.message && data.message.toLowerCase().includes('activat')
        ? `Message queued — please click the one-time activation link sent to ${PROFILE.email} to confirm future form deliveries.`
        : 'Thank you for reaching out! Your message has been delivered.',
  };
}
