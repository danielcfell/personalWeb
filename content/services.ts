// Icon keys map to a line glyph in the component (presentation decides the
// actual glyph; content only declares intent).
export type ServiceIcon = "delivery" | "business" | "ai" | "communication";

export type Service = {
  icon: ServiceIcon;
  name: string;
  description: string;
};

export const services = {
  index: "02",
  label: "Cómo trabajo",
  heading: "Resuelvo problemas reales y los llevo a producción.",
  items: [
    {
      icon: "delivery",
      name: "De la idea al deploy",
      description:
        "Tomo un problema sin definir, lo aterrizo en requisitos, lo construyo y lo dejo funcionando en producción. No entrego “mi parte”: entrego algo que se usa.",
    },
    {
      icon: "business",
      name: "Entiendo el negocio antes de construir",
      description:
        "He desarrollado sistemas de facturación, gestión y automatización para negocios reales en Ecuador. Antes de escribir código pregunto qué duele, cuánto cuesta y qué pasa si no se resuelve.",
    },
    {
      icon: "ai",
      name: "Uso IA, respondo por el resultado",
      description:
        "Trabajo con IA a diario para ir más rápido. Mi parte es la que no se delega: definir bien el problema, revisar lo generado, detectar errores y decidir qué llega a producción.",
    },
    {
      icon: "communication",
      name: "Comunico decisiones, no solo código",
      description:
        "Explico los trade-offs en lenguaje claro, tanto a clientes no técnicos como a otros devs, y documento el porqué de cada decisión para que el equipo no dependa de mí.",
    },
  ] satisfies Service[],
};
