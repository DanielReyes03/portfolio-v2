export type Locale = "es" | "en";

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface ProjectMinor {
  title: string;
  description: string;
  tint: "rose" | "sky" | "emerald" | "amber" | "violet";
  href?: string;
  linkLabel?: string;
}

export type StackFilterKey =
  | "all"
  | "frontend"
  | "backend"
  | "data"
  | "design"
  | "ai"
  | "infra"
  | "other";

export interface StackItem {
  name: string;
  categories: StackFilterKey[];
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  skipLink: string;
  nav: {
    about: string;
    experience: string;
    projects: string;
    stack: string;
    contact: string;
    menuLabel: string;
  };
  header: {
    name: string;
    linkedinLabel: string;
    githubLabel: string;
    langToggleLabel: string;
    themeToggleToDark: string;
    themeToggleToLight: string;
  };
  hero: {
    title: string;
    description: string;
    ctaPrimary: string;
    scrollLabel: string;
  };
  about: {
    heading: string;
    paragraph: string;
    photoAlt: string;
  };
  experience: {
    heading: string;
    items: ExperienceItem[];
  };
  projects: {
    heading: string;
    featured: {
      kicker: string;
      title: string;
      description: string;
      linkLabel: string;
      href: string;
    };
    minor: ProjectMinor[];
    loadMoreLabel: string;
  };
  stack: {
    heading: string;
    filters: Record<StackFilterKey, string>;
    items: Record<string, string>;
  };
  credentials: {
    heading: string;
    certsHeading: string;
    certs: string[];
    educationHeading: string;
    education: string[];
    languagesHeading: string;
    languages: string[];
  };
  contact: {
    heading: string;
    subheading: string;
    linkedinLabel: string;
    githubLabel: string;
  };
  footer: {
    rights: string;
  };
}

const es: Dictionary = {
  meta: {
    title: "Fredy Reyes — Desarrollador Full-Stack",
    description:
      "Construyo soluciones que aportan al día a día de las personas. Desde un sitio web hasta sistemas que eliminan trabajo repetitivo.",
  },
  skipLink: "Saltar al contenido",
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    stack: "Stack",
    contact: "Contacto",
    menuLabel: "Menú",
  },
  header: {
    name: "Fredy Reyes",
    linkedinLabel: "LinkedIn de Fredy Reyes",
    githubLabel: "GitHub de Fredy Reyes",
    langToggleLabel: "Cambiar idioma a inglés",
    themeToggleToDark: "Cambiar a modo oscuro",
    themeToggleToLight: "Cambiar a modo claro",
  },
  hero: {
    title: "Hola, soy Fredy Reyes",
    description:
      "Construyo soluciones que aportan al día a día de las personas. Desde un sitio web hasta sistemas que eliminan trabajo repetitivo.",
    ctaPrimary: "Ver proyectos",
    scrollLabel: "Bajar a la sección Sobre mí",
  },
  about: {
    heading: "Sobre mí",
    paragraph:
      "Soy un Ingeniero en Sistemas y desarrollador full-stack con 5 años de experiencia. Me gusta aportar mi conocimiento en nuevos proyectos, dirigir equipos y construir soluciones para que las personas puedan enfocar su tiempo en las cosas que realmente importan.",
    photoAlt: "Retrato de Fredy Reyes",
  },
  experience: {
    heading: "Experiencia",
    items: [
      {
        role: "Technical Lead & Co-founder",
        company: "Setus Technologies",
        period: "Dic 2024 — Ago 2026",
        bullets: [
          "Defino la arquitectura de los sistemas que entrega el equipo, los estándares de código y los plazos de cada release.",
          "Construyo ERPs a la medida, automatizaciones RPA, dashboards de BI y add-ons para SAP Business One vía DI API.",
          "Levanto requerimientos, estimo proyectos y negocio propuestas directamente con los clientes.",
          "Despliego y opero las aplicaciones en producción, incluida la infraestructura de servidores y red.",
        ],
      },
      {
        role: "Freelance Software Developer",
        company: "",
        period: "Feb 2022 — Sep 2025",
        bullets: [
          "Entregué soluciones a la medida a clientes de sectores distintos, entre aplicaciones web y bots de automatización.",
          "Manejé el ciclo completo por mi cuenta: alcance, desarrollo, entrega y soporte post-producción.",
        ],
      },
      {
        role: "Junior Frontend Developer",
        company: "Blautech",
        period: "Jul 2021 — Ene 2022",
        bullets: [
          "Armé automatizaciones sobre ELK Stack para monitoreo y análisis de logs.",
          "Desarrollé servicios backend en Python y Ruby, y bots de Telegram para la operación interna.",
        ],
      },
      {
        role: "Practicante de Informática",
        company: "Panifresh S.A.",
        period: "Sep 2019 — Nov 2019",
        bullets: [
          "Implementé reconocimiento óptico de caracteres para sistemas de seguridad y di soporte a los servidores de producción.",
        ],
      },
    ],
  },
  projects: {
    heading: "Proyectos",
    featured: {
      kicker: "Destacado",
      title: "Dentoo · ERP dental multi-tenant",
      description:
        "SaaS propio para clínicas dentales, pensado para el reto real del sector: conciliar tratamientos, pagos mixtos y facturación electrónica sin que nada se pierda en el camino. Diseñé la arquitectura completa, desde el modelo de datos hasta la API, sobre una plataforma multi-tenant que hoy usan varias clínicas.",
      linkLabel: "Ver proyecto",
      href: "https://www.dentoo.app/",
    },
    minor: [
      {
        title: "BOT FEL · Automatización de facturación electrónica",
        description:
          "Los negocios pequeños en Guatemala emiten sus facturas electrónicas a mano, una por una. BOT FEL automatiza ese proceso de principio a fin, sin intervención humana. Lo licencio a clientes bajo un modelo recurrente que también diseñé.",
        tint: "sky",
        href: "https://www.setus.com.gt/es/bot-fel",
        linkLabel: "Ver proyecto",
      },
      {
        title: "ERP para importadora y distribuidora",
        description:
          "Sistema a la medida para una empresa importadora y distribuidora, enfocado en resolver su reto más complejo: calcular el costo real de cada producto según lo que costó traerlo al país. Hice el levantamiento, la arquitectura y la estimación del proyecto completo.",
        tint: "emerald",
      },
      {
        title: "BOT Retenciones IVA · Automatización fiscal",
        description:
          "Bot que genera las retenciones de IVA de forma automática, eliminando el trabajo manual y reduciendo el riesgo de error en el cumplimiento fiscal. Corre de forma continua, se integra con SAP y guarda cada retención generada de forma organizada y segura.",
        tint: "rose",
        href: "https://www.setus.com.gt/es/bot-retenciones-iva",
        linkLabel: "Ver proyecto",
      },
      {
        title: "Sistema de votaciones en tiempo real",
        description:
          "Plataforma para asambleas y eventos que permite a los asistentes votar desde su dispositivo, con resultados en vivo, generación de informes y actas oficiales listas al cierre de cada votación.",
        tint: "violet",
      },
      {
        title: "LMS a la medida para coach de vida",
        description:
          "Plataforma de aprendizaje a la medida para un coach de vida: cursos, tareas, blog y sitio web propio, con compra de cursos integrada de principio a fin.",
        tint: "amber",
      },
    ],
    loadMoreLabel: "Cargar más proyectos",
  },
  stack: {
    heading: "Stack",
    filters: {
      all: "Todo",
      frontend: "Frontend",
      backend: "Backend",
      data: "Bases de datos",
      design: "Diseño",
      ai: "IAs",
      infra: "Infra y CI/CD",
      other: "Otros",
    },
    items: {
      typescript: "TypeScript",
      nestjs: "NestJS",
      nextjs: "Next.js",
      nodejs: "Node.js",
      mysql: "MySQL",
      docker: "Docker",
      python: "Python",
      angular: "Angular",
      csharp: "C#",
      java: "Java",
      php: "PHP",
      sql: "SQL",
      dotnet: ".NET",
      react: "React",
      vuejs: "Vue.js",
      nuxtjs: "Nuxt.js",
      html5: "HTML5",
      css: "CSS",
      scss: "SCSS",
      astro: "Astro",
      tailwindcss: "Tailwind CSS",
      express: "Express",
      fastapi: "FastAPI",
      figma: "Figma",
      adobeXd: "Adobe XD",
      claudeCode: "Claude Code",
      codex: "Codex",
      cursor: "Cursor",
      ollama: "Ollama",
      mongodb: "MongoDB",
      redis: "Redis",
      mariadb: "MariaDB",
      typeorm: "TypeORM",
      supabase: "Supabase",
      firebase: "Firebase",
      awsS3: "AWS S3",
      azure: "Azure",
      jenkins: "Jenkins",
      githubActions: "GitHub Actions",
      gitlab: "GitLab",
      cisco: "Redes Cisco",
      grafana: "Grafana",
      nginx: "Nginx",
      rpa: "RPA",
      ocr: "OCR",
      elk: "ELK Stack",
      bi: "Dashboards de BI",
      sap: "SAP Business One",
      playwright: "Playwright",
      selenium: "Selenium",
      wordpress: "WordPress",
      redux: "Redux",
      restApi: "REST API",
      webpack: "Webpack",
    },
  },
  credentials: {
    heading: "Certificaciones y formación",
    certsHeading: "Certificaciones",
    certs: [
      "CCNA Switching & Routing - Cisco",
      "M320 Data Modeling - MongoDB",
      "Scrum Profesional - Platzi",
      "Automatizaciones con n8n - Platzi",
      "Enseñanza y Mentoría de Programación con Python - Universidad de los Andes",
    ],
    educationHeading: "Formación",
    education: [
      "Ingeniería en Sistemas — Universidad Mariano Gálvez (en curso)",
      "Perito en Informática — Fundación Kinal",
    ],
    languagesHeading: "Idiomas",
    languages: ["Español (nativo)", "Inglés (profesional)"],
  },
  contact: {
    heading: "¿Trabajamos juntos?",
    subheading: "Escríbeme directamente o encontrame en estas redes.",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
  footer: {
    rights: "© 2026 Fredy Reyes",
  },
};

const en: Dictionary = {
  meta: {
    title: "Fredy Reyes — Full-Stack Developer",
    description:
      "I build solutions that make a difference in people's everyday work. From a website to systems that eliminate repetitive tasks.",
  },
  skipLink: "Skip to content",
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    stack: "Stack",
    contact: "Contact",
    menuLabel: "Menu",
  },
  header: {
    name: "Fredy Reyes",
    linkedinLabel: "Fredy Reyes on LinkedIn",
    githubLabel: "Fredy Reyes on GitHub",
    langToggleLabel: "Switch language to Spanish",
    themeToggleToDark: "Switch to dark mode",
    themeToggleToLight: "Switch to light mode",
  },
  hero: {
    title: "Hi, I'm Fredy Reyes",
    description:
      "I build solutions that make a difference in people's everyday work. From a website to systems that eliminate repetitive tasks.",
    ctaPrimary: "View projects",
    scrollLabel: "Scroll to the About section",
  },
  about: {
    heading: "About me",
    paragraph:
      "I'm a Systems Engineer and full-stack developer with 5 years of experience. I enjoy bringing my knowledge to new projects, leading teams, and building solutions that let people focus their time on what really matters.",
    photoAlt: "Portrait of Fredy Reyes",
  },
  experience: {
    heading: "Experience",
    items: [
      {
        role: "Technical Lead & Co-founder",
        company: "Setus Technologies",
        period: "Dec 2024 — Aug 2026",
        bullets: [
          "I define the architecture for everything the team ships, our coding standards, and the timeline for each release.",
          "I build custom ERPs, RPA automations, BI dashboards, and SAP Business One add-ons via the DI API.",
          "I gather requirements, estimate projects, and negotiate proposals directly with clients.",
          "I deploy and operate the applications in production, including server and network infrastructure.",
        ],
      },
      {
        role: "Freelance Software Developer",
        company: "",
        period: "Feb 2022 — Sep 2025",
        bullets: [
          "Delivered custom solutions for clients across different industries, from web applications to automation bots.",
          "Owned the full cycle solo: scope, development, delivery, and post-launch support.",
        ],
      },
      {
        role: "Junior Frontend Developer",
        company: "Blautech",
        period: "Jul 2021 — Jan 2022",
        bullets: [
          "Built automations on the ELK Stack for log monitoring and analysis.",
          "Developed backend services in Python and Ruby, and Telegram bots for internal operations.",
        ],
      },
      {
        role: "IT Intern",
        company: "Panifresh S.A.",
        period: "Sep 2019 — Nov 2019",
        bullets: [
          "Implemented optical character recognition for security systems and supported production servers.",
        ],
      },
    ],
  },
  projects: {
    heading: "Projects",
    featured: {
      kicker: "Featured",
      title: "Dentoo · Multi-tenant dental ERP",
      description:
        "A proprietary SaaS for dental clinics, built around the sector's real challenge: reconciling treatments, mixed payments, and electronic invoicing without anything falling through the cracks. I designed the full architecture, from the data model to the API, on a multi-tenant platform now used by several clinics.",
      linkLabel: "View project",
      href: "https://www.dentoo.app/",
    },
    minor: [
      {
        title: "BOT FEL · Electronic invoicing automation",
        description:
          "Small businesses in Guatemala issue their electronic invoices by hand, one at a time. BOT FEL automates that process end to end, without human intervention. I license it to clients on a recurring model that I also designed.",
        tint: "sky",
        href: "https://www.setus.com.gt/es/bot-fel",
        linkLabel: "View project",
      },
      {
        title: "ERP for an import & distribution company",
        description:
          "A custom system for an import and distribution company, built around its hardest challenge: calculating each product's real cost based on what it took to bring it into the country. I handled requirements gathering, architecture, and the full project estimate.",
        tint: "emerald",
      },
      {
        title: "BOT Withholdings · Tax automation",
        description:
          "A bot that generates VAT withholdings automatically, removing manual work and reducing the risk of error in tax compliance. It runs continuously, integrates with SAP, and keeps every withholding generated securely organized.",
        tint: "rose",
        href: "https://www.setus.com.gt/es/bot-retenciones-iva",
        linkLabel: "View project",
      },
      {
        title: "Real-time voting system",
        description:
          "A platform for assemblies and events that lets attendees vote from their own device, with live results, generated reports, and official minutes ready as soon as each vote closes.",
        tint: "violet",
      },
      {
        title: "Custom LMS for a life coach",
        description:
          "A custom learning platform for a life coach: courses, assignments, a blog, and a website of their own, with course purchases built in end to end.",
        tint: "amber",
      },
    ],
    loadMoreLabel: "Load more projects",
  },
  stack: {
    heading: "Stack",
    filters: {
      all: "All",
      frontend: "Frontend",
      backend: "Backend",
      data: "Databases",
      design: "Design",
      ai: "AI",
      infra: "Infra & CI/CD",
      other: "Other",
    },
    items: {
      typescript: "TypeScript",
      nestjs: "NestJS",
      nextjs: "Next.js",
      nodejs: "Node.js",
      mysql: "MySQL",
      docker: "Docker",
      python: "Python",
      angular: "Angular",
      csharp: "C#",
      java: "Java",
      php: "PHP",
      sql: "SQL",
      dotnet: ".NET",
      react: "React",
      vuejs: "Vue.js",
      nuxtjs: "Nuxt.js",
      html5: "HTML5",
      css: "CSS",
      scss: "SCSS",
      astro: "Astro",
      tailwindcss: "Tailwind CSS",
      express: "Express",
      fastapi: "FastAPI",
      figma: "Figma",
      adobeXd: "Adobe XD",
      claudeCode: "Claude Code",
      codex: "Codex",
      cursor: "Cursor",
      ollama: "Ollama",
      mongodb: "MongoDB",
      redis: "Redis",
      mariadb: "MariaDB",
      typeorm: "TypeORM",
      supabase: "Supabase",
      firebase: "Firebase",
      awsS3: "AWS S3",
      azure: "Azure",
      jenkins: "Jenkins",
      githubActions: "GitHub Actions",
      gitlab: "GitLab",
      cisco: "Cisco networking",
      grafana: "Grafana",
      nginx: "Nginx",
      rpa: "RPA",
      ocr: "OCR",
      elk: "ELK Stack",
      bi: "BI dashboards",
      sap: "SAP Business One",
      playwright: "Playwright",
      selenium: "Selenium",
      wordpress: "WordPress",
      redux: "Redux",
      restApi: "REST API",
      webpack: "Webpack",
    },
  },
  credentials: {
    heading: "Certifications & education",
    certsHeading: "Certifications",
    certs: [
      "CCNA Switching & Routing - Cisco",
      "M320 Data Modeling - MongoDB",
      "Professional Scrum - Platzi",
      "Automation with n8n - Platzi",
      "Teaching & Mentoring Programming with Python - Universidad de los Andes",
    ],
    educationHeading: "Education",
    education: [
      "Systems Engineering — Universidad Mariano Gálvez (in progress)",
      "IT Technician Diploma — Fundación Kinal",
    ],
    languagesHeading: "Languages",
    languages: ["Spanish (native)", "English (professional)"],
  },
  contact: {
    heading: "Let's work together",
    subheading: "Email me directly or find me on these platforms.",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
  footer: {
    rights: "© 2026 Fredy Reyes",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };

export const socials = {
  linkedin: "https://www.linkedin.com/in/fredy-reyes-404179200/",
  github: "https://github.com/DanielReyes03",
  email: "fredy.reyess@outlook.com",
};
