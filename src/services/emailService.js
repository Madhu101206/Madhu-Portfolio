export async function sendContactMessage({ name, email, subject, message, website = '' }) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      website,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || data?.ok !== true) {
    throw new Error(
      data?.error ||
        "Unable to send your message right now. Please try again later or contact me directly via email."
    );
  }

  return {
    ok: true,
    id: data.id,
  };
}
