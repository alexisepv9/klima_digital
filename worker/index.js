import { EmailMessage } from "cloudflare:email";


const sender = "formulario@klimadigital.cl";
const reply = (ok, status) => Response.json({ ok }, { status, headers: { "Cache-Control": "no-store" } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/contacto") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return reply(false, 405);
    if (request.headers.get("Origin") !== url.origin) return reply(false, 403);
    if (!request.headers.get("Content-Type")?.startsWith("application/json")) return reply(false, 415);
    if (+request.headers.get("Content-Length") > 32768) return reply(false, 413);
    const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") || "local" });
    if (!success) return reply(false, 429);
    const fields = await request.json().catch(() => null);
    if (!fields || typeof fields !== "object") return reply(false, 400);
    for (const [key, max] of Object.entries({nombre:120, email:254, telefono:40, idea:4000})) {
      if (typeof fields[key] !== "string" || fields[key].length > max) return reply(false, 400);
    }
    const { nombre, email, telefono, idea } = fields;
    if (!nombre.trim() || !idea.trim() || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) || /[\r\n]/.test(email)) return reply(false, 400);

    // La dirección del visitante solo se usa para responder. El destino es fijo.
    const inbox = env.CONTACT_INBOX;
    if (!inbox) return reply(false, 503);
    const text = [nombre, email, telefono, "", idea].join("\r\n");
    const base64 = btoa(String.fromCharCode(...new TextEncoder().encode(text)));
    const mime = [
      "From: Klima Digital <" + sender + ">", "To: " + inbox, "Reply-To: " + email,
      "Subject: Consulta desde Klima Digital", "Date: " + new Date().toUTCString(),
      "Message-ID: <" + crypto.randomUUID() + "@klimadigital.cl>", "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64",
      "", base64.match(/.{1,76}/g).join("\r\n"),
    ].join("\r\n");
    try {
      await env.CONTACT_EMAIL.send(new EmailMessage(sender, inbox, mime));
      return reply(true, 200);
    } catch (error) {
      console.error("contact_delivery_failed", error.code || error.name);
      return reply(false, 503);
    }
  },
};
