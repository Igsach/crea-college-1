export function triggerDocumentDownload(filename: string, title: string, bodyContent: string) {
  const htmlDocument = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title} - Crea College</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #253247; max-width: 780px; margin: 48px auto; padding: 0 24px; line-height: 1.6; }
    .header { border-bottom: 3px solid #102544; padding-bottom: 16px; margin-bottom: 24px; }
    .brand { color: #102544; font-size: 22px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; }
    .sub { color: #C6A15B; font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 4px; }
    h1 { color: #102544; font-size: 20px; margin: 0 0 16px; }
    pre { white-space: pre-wrap; font-family: inherit; background: #F3F6FA; padding: 24px; border-left: 4px solid #234F85; border-radius: 4px; }
    .footer { margin-top: 32px; font-size: 12px; color: #64748B; border-top: 1px solid #E2E8F0; padding-top: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">Crea College</div>
    <div class="sub">NAAC A+ Accredited • Autonomous Higher Education Institution</div>
  </div>
  <h1>${title}</h1>
  <pre>${bodyContent}</pre>
  <div class="footer">
    Crea Knowledge Campus, Sector 14, Academic Avenue, Pune – 411045 | registrar@creacollege.edu.in
  </div>
</body>
</html>`;

  const blob = new Blob([htmlDocument], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
