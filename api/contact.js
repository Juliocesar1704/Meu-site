// Vercel Serverless Function: POST /api/contact
// Envia mensagens do formulário usando a API do Resend (zero dependências).
// Configure RESEND_API_KEY na Vercel para ativar o envio real por e-mail.

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Método não permitido." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (_) {
      return res.status(400).json({ ok: false, error: "JSON inválido." });
    }
  }

  const name = String((body && body.name) || "").trim();
  const email = String((body && body.email) || "").trim();
  const subject = String((body && body.subject) || "Contato pelo portfólio JC.Net").trim();
  const message = String((body && body.message) || "").trim();
  const website = String((body && body.website) || "").trim();

  // Honeypot anti-spam: bots costumam preencher campos ocultos
  if (website) {
    return res.status(200).json({ ok: true });
  }

  if (name.length < 2 || name.length > 80) {
    return res.status(400).json({ ok: false, error: "Informe um nome válido (2 a 80 caracteres)." });
  }
  if (!isValidEmail(email) || email.length > 120) {
    return res.status(400).json({ ok: false, error: "Informe um e-mail válido." });
  }
  if (subject.length > 120) {
    return res.status(400).json({ ok: false, error: "Assunto muito longo (máx. 120 caracteres)." });
  }
  if (message.length < 10 || message.length > 2000) {
    return res.status(400).json({ ok: false, error: "A mensagem deve ter entre 10 e 2000 caracteres." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "juliobezerra.work@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "JC.Net <onboarding@resend.dev>";

  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: "Envio automático de e-mail ainda não configurado no servidor."
    });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: "[JC.Net] " + subject,
        text:
          "Nova mensagem recebida pelo portfólio JC.Net\n\n" +
          "Nome: " + name + "\n" +
          "E-mail: " + email + "\n" +
          "Assunto: " + subject + "\n\n" +
          message,
        html:
          "<h2>Nova mensagem pelo portfólio JC.Net</h2>" +
          "<p><strong>Nome:</strong> " + escapeHtml(name) + "</p>" +
          "<p><strong>E-mail:</strong> " + escapeHtml(email) + "</p>" +
          "<p><strong>Assunto:</strong> " + escapeHtml(subject) + "</p>" +
          "<hr>" +
          "<p style=\"white-space:pre-line\">" + escapeHtml(message) + "</p>"
      })
    });

    if (!response.ok) {
      const details = await response.text().catch(() => "");
      console.error("Resend error:", response.status, details);
      return res.status(502).json({
        ok: false,
        error: "Erro ao encaminhar a mensagem pelo provedor de e-mail."
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact handler error:", err);
    return res.status(500).json({ ok: false, error: "Erro interno ao enviar a mensagem." });
  }
};
