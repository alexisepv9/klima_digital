import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import WhatsAppIcon from "./WhatsAppIcon";
import { sendInquiry } from "../lib/contact";
export default function Contact({ message, onMessage }) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [showToast, setShowToast] = useState(false);
  useEffect(() => {
    if (!showToast) return;
    const timer = window.setTimeout(() => setShowToast(false), 6500);
    return () => window.clearTimeout(timer);
  }, [showToast]);
  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setSending(true);
    setShowToast(false);
    setStatus("");
    try {
      await sendInquiry(form);
      form.reset();
      onMessage("");
      setShowToast(true);
    } catch (error) {
      setStatus(error.message.startsWith("Espera") ? error.message : "No se pudo enviar. Reintenta o contáctanos por WhatsApp.");
    } finally {
      setSending(false);
    }
  }
  return (
    <section
      className="page contactSection"
      id="contacto"
      aria-labelledby="contactTitle"
    >
      {createPortal(
        <div className="inquiry-toast-region" role="status" aria-live="polite">
          {showToast && (
            <div className="inquiry-toast">
              <span aria-hidden="true">✓</span>
              El formulario se envió correctamente.
              <button type="button" aria-label="Cerrar aviso" onClick={() => setShowToast(false)}>×</button>
            </div>
          )}
        </div>,
        document.body
      )}
      <div className="section-intro">
        <p className="label">Hablemos</p>
        <h2 id="contactTitle">
          Cuéntanos qué te gustaría <em>mejorar de tu negocio</em>
        </h2>
        <p>
          No necesitas saber de tecnología para empezar. Cuéntanos tu idea y
          conversemos sobre lo que necesita tu negocio.
        </p>
      </div>
      <div className="contactLayout grid items-start">
        <div className="contactCard">
          <h3>Envíanos un mensaje</h3>
          <p>Cuéntanos qué quieres resolver y cómo podemos contactarte.</p>
          <form
            onSubmit={submit}
            id="consulta"
            action="/api/contacto"
            method="post"
            
          >
            <div className="contactFields grid gap-4">
              <label>
                Nombre completo
                <input
                  name="nombre" maxLength={120}
                  required
                  autoComplete="name"
                  placeholder="Ej. Andrea Soto"
                />
              </label>
              <label>
                Correo electrónico
                <input
                  type="email"
                  name="email" maxLength={254}
                  required
                  autoComplete="email"
                  placeholder="Ej. andrea@empresa.cl"
                />
              </label>
            </div>
            <label>
              Teléfono o WhatsApp (opcional)
              <input
                type="tel"
                name="telefono" maxLength={40}
                autoComplete="tel"
                placeholder="Ej. +56 9 8765 4321"
              />
            </label>
            <label>
              Mensaje sobre tu negocio
              <textarea
                value={message}
                onChange={(event) => onMessage(event.target.value)}
                name="idea" maxLength={4000}
                rows="4"
                required
                placeholder="Cuéntanos qué problema quieres resolver o qué proyecto tienes en mente."
              ></textarea>
            </label>
            <div className="formActions">
              <p role="status">{status || "Tu consulta llegará a hola@klimadigital.cl."}</p>
              <button className="cta" type="submit" disabled={sending}>{sending ? "Enviando…" : "Enviar consulta →"}</button>
            </div>
          </form>
        </div>
        <div className="contactSide">
          <div className="contactCard contactQuick">
            <div className="contactQuickTitle">
              <span className="contactIcon contactWhatsApp" aria-hidden="true"><WhatsAppIcon /></span>
              <h3>¿Tienes una duda rápida?</h3>
            </div>
            <p>
              Escríbenos para consultar por un plan o conversar sobre tu
              proyecto.
            </p>
            <a className="cta contactLink" href="https://wa.me/56993934311" target="_blank" rel="noopener noreferrer">
              Escríbenos por WhatsApp →
            </a>
          </div>
          <div className="contactCard">
            <h3>Datos de contacto</h3>
            <dl className="contactData">
              <div>
                <span className="contactIcon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h3l2 5-2 2a13 13 0 0 0 5 5l2-2 5 2v3a2 2 0 0 1-2 2C11 20 4 13 4 5a2 2 0 0 1 2-2Z" /></svg></span>
                <dt>Teléfono</dt>
                <dd><a href="tel:+56993934311">+56 9 9393 4311</a></dd>
              </div>
              <div>
                <span className="contactIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 5h18v14H3z M3 6l9 7 9-7" />
                  </svg>
                </span>
                <dt>Correo electrónico</dt>
                <dd>
                  <a id="contactEmail" href="mailto:hola@klimadigital.cl">
                    hola@klimadigital.cl
                  </a>
                </dd>
              </div>
              <div>
                <span className="contactIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                </span>
                <dt>Ubicación</dt>
                <dd>Santiago, Chile</dd>
              </div>
              <div>
                <span className="contactIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M12 7v5l3 2" />
                  </svg>
                </span>
                <dt>Horario de atención</dt>
                <dd>Lunes a viernes, de 09:00 a 18:30 h</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

