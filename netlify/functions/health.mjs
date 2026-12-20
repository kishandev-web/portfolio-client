const isRealValue = (value) => {
  if (!value) return false;
  const trimmed = String(value).trim();
  if (!trimmed) return false;
  if (trimmed.includes('your-email@example.com')) return false;
  if (trimmed.includes('your-app-password')) return false;
  return true;
};

export const handler = async () => {
  const isConfigured =
    isRealValue(process.env.SMTP_HOST) &&
    isRealValue(process.env.SMTP_USER) &&
    isRealValue(process.env.SMTP_PASS) &&
    isRealValue(process.env.MAIL_TO || process.env.SMTP_USER);

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ok: true,
      service: 'portfolio-netlify-api',
      emailMode: isConfigured ? 'smtp' : 'preview',
      timestamp: new Date().toISOString(),
    }),
  };
};
