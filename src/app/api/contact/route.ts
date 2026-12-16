// Envoi du formulaire de contact par e-mail via l'API de Resend (https://resend.com).
// Variables d'environnement nécessaires (à définir sur Vercel et dans .env.local) :
//   RESEND_API_KEY     clé API Resend
//   CONTACT_TO_EMAIL   adresse qui reçoit les messages
//   CONTACT_FROM_EMAIL (facultatif) expéditeur ; par défaut l'adresse de test de Resend

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Champ piège invisible : seuls les robots le remplissent.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const company = clean(body.company, 150);
  const message = clean(body.message, 2000);

  if (name.length < 2 || !EMAIL_PATTERN.test(email) || message.length < 10 || body.consent !== true) {
    return Response.json({ error: "Formulaire incomplet." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact : RESEND_API_KEY ou CONTACT_TO_EMAIL manquant.");
    return Response.json({ error: "Envoi indisponible." }, { status: 503 });
  }

  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  const header = [`Nom : ${name}`, `E-mail : ${email}`, company && `Entreprise : ${company}`];
  const text = `${header.filter(Boolean).join("\n")}\n\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio : message de ${name}`,
      text,
      html: `<p><strong>Nom :</strong> ${escapeHtml(name)}<br><strong>E-mail :</strong> ${escapeHtml(email)}${
        company ? `<br><strong>Entreprise :</strong> ${escapeHtml(company)}` : ""
      }</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("Contact : échec Resend", res.status, await res.text());
    return Response.json({ error: "L'envoi a échoué." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
