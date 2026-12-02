export type Principle = { title: string; description: string };

export const philosophy = {
  index: "05",
  label: "Filosofía",
  // Manifiesto — tipografía protagonista.
  statement:
    "El buen software no es solo código limpio: es una arquitectura clara. Separo responsabilidades, cuido los límites entre capas y construyo sistemas que el equipo puede entender, probar y hacer crecer con el tiempo.",
  principles: [
    {
      title: "Criterio antes que código",
      description:
        "Antes de elegir una tecnología analizo el problema, los requisitos y los trade-offs. Registro las decisiones importantes (ADRs) para que el equipo sepa qué se hizo y por qué, y así nadie dependa de una sola persona.",
    },
    {
      title: "Arquitectura mantenible",
      description:
        "Aplico arquitectura limpia y hexagonal: módulos con límites claros y un dominio que no depende del framework ni de la base de datos. Eso facilita los tests, el refactor y la escalabilidad sin tener que reescribir el sistema.",
    },
    {
      title: "Aprendizaje orientado al problema",
      description:
        "Adopto la herramienta que el proyecto necesita, aunque no sea la que ya domino. Cada proyecto me deja un patrón mejor o un error documentado que no repito. Recibo bien el code review y el feedback.",
    },
  ] satisfies Principle[],
};
