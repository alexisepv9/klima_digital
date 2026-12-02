export async function sendInquiry(form) {
  const response = await fetch("/api/contacto", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
  });
  if (response.status === 429) throw new Error("Espera un minuto antes de volver a enviar.");
  if (!response.ok || !(await response.json()).ok) throw new Error("No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.");
}
