export type Shot = { src: string; alt: string };

export type Project = {
  name: string;
  description: string;
  tech: string[];
  desktop?: Shot[]; // si falta, se muestra solo el marco de teléfono
  mobile?: Shot[]; // el toggle Desktop/Mobile solo aparece si hay ambos
  liveUrl?: string; // opcional — sin él, no se muestra "Ver en vivo"
  repoUrl?: string; // opcional — sin él, no se muestra "Ver código"
};

export const projects = {
  index: "03",
  label: "Proyectos",
  heading: "Proyectos recientes.",
  items: [
    {
      name: "Psicología Para Ti",
      description:
        "Sitio para un centro psicológico especializado en Quito: catálogo de servicios (psicoterapia, evaluaciones, neuropsicología, atención a instituciones educativas), buscador de servicios, orientación por WhatsApp y atención presencial, online y a domicilio.",
      tech: ["Next.js", "React", "TypeScript", "CSS"],
      desktop: [
        { src: "/projects/psicologia-desktop-1.webp", alt: "Psicología Para Ti — inicio" },
        { src: "/projects/psicologia-desktop-2.webp", alt: "Psicología Para Ti — servicios" },
        { src: "/projects/psicologia-desktop-3.webp", alt: "Psicología Para Ti — orientación y contacto" },
      ],
      mobile: [
        { src: "/projects/psicologia-mobile-1.webp", alt: "Psicología Para Ti móvil — inicio" },
        { src: "/projects/psicologia-mobile-2.webp", alt: "Psicología Para Ti móvil — servicios" },
      ],
      liveUrl: "https://web-psicologia-lilac.vercel.app",
    },
    {
      name: "Foody",
      description:
        "Plataforma SaaS de gestión para restaurantes que une mesas, cocina y caja: pedidos enviados a cocina en tiempo real, cobro con división de cuenta, historial de ventas, panel del dueño y acceso del personal con PIN según su rol.",
      tech: ["React", "TypeScript", "Vite", "Tailwind"],
      desktop: [
        { src: "/projects/foody-desktop-1.webp", alt: "Foody — inicio" },
        { src: "/projects/foody-desktop-2.webp", alt: "Foody — funcionalidades" },
        { src: "/projects/foody-desktop-3.webp", alt: "Foody — cómo empezar y testimonios" },
      ],
      mobile: [
        { src: "/projects/foody-mobile-1.webp", alt: "Foody móvil — inicio" },
        { src: "/projects/foody-mobile-2.webp", alt: "Foody móvil — funcionalidades" },
      ],
      liveUrl: "https://foodyec.vercel.app",
    },
    {
      name: "Jornales",
      description:
        "App Android que funciona sin internet para agricultores: controla a quién se le debe, pagos parciales y gastos separados por cultivo, con resúmenes por período y respaldo por archivo. Los datos viven solo en el celular.",
      tech: ["React Native", "Expo", "TypeScript", "SQLite"],
      mobile: [
        { src: "/projects/jornales-mobile-1.webp", alt: "Jornales — a quién debo" },
        { src: "/projects/jornales-mobile-2.webp", alt: "Jornales — registrar jornal para varios trabajadores" },
        { src: "/projects/jornales-mobile-3.webp", alt: "Jornales — gastos del mes" },
        { src: "/projects/jornales-mobile-4.webp", alt: "Jornales — resumen mensual" },
      ],
      repoUrl: "https://github.com/danielcfell/appCris",
    },
  ] satisfies Project[],
};
