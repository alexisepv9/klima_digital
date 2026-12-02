import WhatsAppIcon from "./WhatsAppIcon";
/** Abre el chat de Klima Digital con su número chileno en formato internacional. */
export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/56993934311"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablar con Klima Digital por WhatsApp (abre una pestaña nueva)"
      title="Hablar por WhatsApp"
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 grid size-14 place-items-center rounded-full bg-[#128c4a] text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#124735] motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <WhatsAppIcon />
    </a>
  );
}

