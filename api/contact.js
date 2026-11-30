// In Formspree mode, Formspree verifies the single-use hCaptcha token.
import process from "node:process";

const clean = (v, max) => String(v ?? "").trim().slice(0, max);
const captchaErrorCodes = new Set([
  "missing-input-secret", "invalid-input-secret", "missing-input-response",
  "invalid-input-response", "bad-request", "already-seen-response",
  "sitekey-secret-mismatch", "not-using-dummy-passcode"
]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};

  // Honeypot: real visitors never see or fill this field.
  if (body.website) return res.status(200).json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const message = clean(body.message, 5000);
  const token = clean(body.captchaToken, 5000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return res.status(400).json({ error: "Please fill in your name, a valid email and a message." });
  }
  if (!token) return res.status(400).json({ error: "Please complete the captcha." });

  const verifier = process.env.CAPTCHA_VERIFIER || "server";
  if (verifier !== "server" && verifier !== "formspree") {
    console.error("Invalid CAPTCHA_VERIFIER configuration.");
    return res.status(500).json({ error: "Server is not configured." });
  }

  if (verifier === "server") {
    const secret = process.env.HCAPTCHA_SECRET || process.env.VITE_HCAPTCHA_SECRET;
    if (!secret) return res.status(500).json({ error: "Server is not configured." });

    const verify = await fetch("https://api.hcaptcha.com/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token })
    }).then((r) => r.json()).catch((error) => {
      console.error("hCaptcha verification failed:", error.message);
      return null;
    });

    if (!verify?.success) return res.status(400).json({ error: "Captcha check failed. Please try again." });
  }

  const formId = process.env.FORMSPREE_FORM_ID || process.env.VITE_FORMSPREE_FORM_ID;
  if (!formId) return res.status(500).json({ error: "Server is not configured." });

  const sent = await fetch(`https://formspree.io/f/${formId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name, email, phone, message, _replyto: email,
      ...(verifier === "formspree" ? { "h-captcha-response": token } : {})
    })
  }).catch((error) => {
    console.error("Formspree request failed:", error.message);
    return null;
  });

  if (!sent?.ok) {
    if (sent) {
      console.error("Formspree rejected the submission:", sent.status);
      try {
        const details = await sent.json();
        const codes = typeof details?.error === "string"
          ? details.error.match(/error_codes=\[([a-z,-]+)\]/)?.[1].split(",").filter((code) => captchaErrorCodes.has(code))
          : [];
        if (codes?.length) console.error("Formspree CAPTCHA error codes:", codes.join(","));
      } catch {
        console.error("Could not read Formspree error response.");
      }
    }
    return res.status(502).json({ error: "Could not send your message. Please email me directly." });
  }
  return res.status(200).json({ ok: true });
}
