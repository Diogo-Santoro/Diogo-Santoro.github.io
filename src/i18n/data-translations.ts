import { projects, type Project, type ProjectRelease } from "@/data/projects";
import { experiences, education, type Experience, type Education } from "@/data/experience";
import { skills, languages, type SkillGroup } from "@/data/skills";
import type { Locale } from "@/i18n/types";

interface ProjectTranslation {
  description: string;
  longDescription: string;
  highlights: string[];
  release?: {
    headline: string;
    metrics: { label: string; value: string }[];
    architecture: { label: string; role: string; detail: string }[];
  };
}

const PROJECT_TRANSLATIONS: Record<Exclude<Locale, "en">, Record<string, ProjectTranslation>> = {
  pt: {
    homelab: {
      description:
        "Infraestrutura self-hosted zero-trust orquestrada via GitOps, Terraform e túneis criptografados WireGuard/Tailscale.",
      longDescription:
        "Project Sovereign é o plano de controle declarativo para uma infraestrutura em nuvem totalmente auto-hospedada. Gerenciada estritamente por GitOps, provisiona e documenta cargas de trabalho incluindo armazenamento privado, mídia, inferência de IA local e automação residencial. O tráfego externo entra exclusivamente por um proxy de borda VPS endurecido via túneis WireGuard/Tailscale — mantendo a rede local totalmente isolada da internet pública enquanto o estado do servidor reflete a branch main.",
      highlights: [
        "Reconciliação GitOps onde o estado ao vivo espelha estritamente a branch main",
        "Malha criptografada split-horizon usando túneis WireGuard e Tailscale",
        "Zero exposição pública de LAN — tráfego externo termina em proxy VPS",
        "Definições declarativas reproduzíveis com Terraform e Docker Compose",
      ],
      release: {
        headline:
          "Malha privada reconciliada por GitOps ligando um proxy VPS de borda a nós locais isolados via WireGuard.",
        metrics: [
          { label: "Portas LAN Abertas", value: "0" },
          { label: "Transporte", value: "WireGuard" },
          { label: "Provisionamento", value: "100% IaC" },
          { label: "Plano de Controle", value: "GitOps" },
        ],
        architecture: [
          {
            label: "Manifestos GitOps",
            role: "Fonte Única da Verdade de Infraestrutura",
            detail:
              "Cada regra de firewall, peer de túnel e stack de contêineres é versionada no Git; alterações manuais via SSH são proibidas.",
          },
          {
            label: "Proxy de Borda VPS",
            role: "Terminação TLS & Escudo Público",
            detail:
              "Absorve tráfego público na borda, termina certificados TLS e encaminha requisições verificadas pelo túnel.",
          },
          {
            label: "Malha Criptografada",
            role: "Túnel Kernel Ponto-a-Ponto",
            detail:
              "Autentica tráfego entre nós com chaves criptográficas e ACLs estritas sem abrir portas no NAT residencial.",
          },
          {
            label: "Workloads Soberanos",
            role: "Armazenamento, IA & Automação",
            detail:
              "Executa redes isoladas para nuvem privada, modelos LLM locais, streaming de mídia e telemetria residencial.",
          },
        ],
      },
    },
    "santoro-servicos": {
      description:
        "Plataforma web clínica de alta conversão construída com React 19, dicionários centralizados e metas Lighthouse CI.",
      longDescription:
        "Plataforma web em produção desenvolvida para a Santoro Serviços, clínica de fisioterapia do trabalho. Construída em React 19 e Tailwind CSS v4 com separação estrita entre componentes visuais e dicionários tipados de conteúdo. Cada pull request executa verificação E2E com Playwright e auditorias Lighthouse CI no GitHub Actions para garantir performance e acessibilidade.",
      highlights: [
        "Arquitetura corporativa de componentes apoiada por dicionários tipados",
        "Quality gates automatizados no Lighthouse CI exigindo notas >= 90 a cada commit",
        "Verificação ponta a ponta multi-navegador com Playwright",
        "Tipografia fluida responsiva e semântica WCAG",
      ],
      release: {
        headline:
          "Plataforma cliente em React 19 testada em nível corporativo com metas Lighthouse aplicadas por CI e cobertura E2E Playwright.",
        metrics: [
          { label: "Meta Lighthouse", value: "90+ Mín" },
          { label: "Runtime UI", value: "React 19" },
          { label: "Suíte E2E", value: "Playwright" },
          { label: "Pipeline", value: "GH Actions" },
        ],
        architecture: [
          {
            label: "Dicionários Tipados",
            role: "Camada de Conteúdo Desacoplada",
            detail:
              "Separa textos clínicos, serviços e metadados dos componentes JSX para atualizações instantâneas e seguras.",
          },
          {
            label: "Sistema de Componentes",
            role: "Visões Atômicas Responsivas",
            detail:
              "Compõe seções semânticas acessíveis com escalas clamp() fluidas e zero overhead de CSS-in-JS em runtime.",
          },
          {
            label: "Portão Playwright",
            role: "Verificação Automatizada em Browsers",
            detail:
              "Valida navegação, fluxos de CTA e viewports móveis automaticamente a cada push antes do deploy.",
          },
          {
            label: "Lighthouse CI",
            role: "Controle de Performance & A11y",
            detail:
              "Bloqueia builds automaticamente caso performance, acessibilidade, SEO ou boas práticas caiam abaixo do limite.",
          },
        ],
      },
    },
    sicd: {
      description:
        "Site institucional multipágina para consultoria de políticas públicas, com captura de leads.",
      longDescription:
        "Site institucional multipágina para a SICD Santoro — Instituto & Consultoria, especializada em políticas públicas, projetos estratégicos e impacto social. Conta com design system próprio, captura de leads, metadados estruturados de SEO e verificação automatizada com Playwright + Lighthouse CI.",
      highlights: [
        "Design system institucional sob medida com tokens e utilitários consistentes",
        "Pipeline de contato em produção para captura de leads",
        "Suíte de regressão ponta a ponta com Playwright",
        "Roteamento multipágina otimizado para SEO e metadados estruturados",
      ],
    },
    "email-triage": {
      description:
        "Microsserviço autônomo de IA integrado a fluxos n8n para classificar e-mails e redigir respostas contextuais.",
      longDescription:
        "EmailTriage é um microsserviço autônomo do ecossistema Organella que se integra à automação n8n para classificar e-mails recebidos, pontuar urgência e redigir respostas contextuais.",
      highlights: [
        "Microsserviço de domínio autônomo dentro da arquitetura Organella",
        "Integração orientada a eventos com fluxos n8n para triagem de entrada",
        "Classificação automatizada de severidade e rascunho contextual de respostas",
      ],
    },
    "nlw-rocketseat": {
      description:
        "Monorepo multiplataforma unindo app React Native Expo, cliente web e servidor API Node.js.",
      longDescription:
        "Aplicação full-stack multi-cliente desenvolvida durante o intensivo Next Level Week da RocketSeat. Abrange três camadas coordenadas — app móvel Expo React Native, backend REST tipado em Node.js e interface web responsiva — demonstrando entrega rápida com contratos TypeScript compartilhados.",
      highlights: [
        "Arquitetura unificada web + mobile + servidor",
        "Cliente móvel multiplataforma construído com React Native e Expo",
        "API REST tipada em Node.js",
        "Entregue ponta a ponta sob prazos intensivos de sprint",
      ],
    },
    "job-project": {
      description:
        "Plataforma de recrutamento unindo aplicação web Next.js SSR a um app móvel complementar em React Native.",
      longDescription:
        "Sistema de recrutamento multiplataforma desenvolvido para web e mobile. Utiliza Next.js com TypeScript para listagens de vagas renderizadas no servidor otimizadas para SEO junto a um aplicativo móvel complementar em React Native compartilhando modelos de domínio.",
      highlights: [
        "Frontend web Next.js SSR otimizado para indexação em buscadores",
        "Aplicativo móvel complementar em React Native",
        "Interfaces de domínio TypeScript compartilhadas entre plataformas",
      ],
    },
    "student-management-sys": {
      description:
        "Sistema de registros acadêmicos renderizado no servidor com Java, Spring Boot MVC, Thymeleaf e MySQL.",
      longDescription:
        "Aplicação completa de gestão estudantil implementando arquitetura MVC limpa na JVM. Combina backend Spring Boot com persistência relacional MySQL e templates Thymeleaf renderizados no servidor para fluxos CRUD confiáveis.",
      highlights: [
        "Arquitetura MVC em camadas com Java e Spring Boot",
        "Renderização HTML no servidor via templates Thymeleaf",
        "Persistência relacional MySQL com JPA/Hibernate",
        "Convenções limpas de roteamento RESTful",
      ],
    },
    "pyflask-project": {
      description:
        "Motor de e-commerce full-stack em Python Flask apoiado por esquema SQL normalizado de 8+ tabelas.",
      longDescription:
        "Plataforma de comércio eletrônico ponta a ponta construída em Python e blueprints Flask. Modela produtos, categorias, clientes, carrinhos, pedidos, pagamentos, avaliações e favoritos em um banco relacional normalizado com separação MVC.",
      highlights: [
        "Esquema relacional de comércio eletrônico abrangendo 8+ tabelas centrais",
        "Arquitetura MVC modular estruturada com blueprints Flask",
        "Fluxo completo de carrinho, checkout, pagamento e avaliações",
      ],
    },
    "java-crud": {
      description:
        "Serviço RESTful de gestão de usuários construído em Spring Boot, JPA/Hibernate e MySQL.",
      longDescription:
        "Serviço backend RESTful implementando operações CRUD de ciclo de vida de usuários com Java, injeção de dependências Spring Boot e persistência JPA/Hibernate em MySQL, verificado via coleções Postman.",
      highlights: [
        "Design de API RESTful orientada a recursos com Spring Boot",
        "Persistência relacional MySQL via Spring Data JPA / Hibernate",
        "Endpoints verificados por contrato com suítes Postman",
      ],
    },
    "banking-application": {
      description:
        "Livro-razão bancário orientado a objetos em Java modelando depósitos, saques e invariantes de conta.",
      longDescription:
        "Simulação bancária em Java puro focada em encapsulamento estrito, invariantes transacionais, consistência de saldo e modelagem limpa orientada a objetos.",
      highlights: [
        "Lógica financeira orientada a objetos encapsulada",
        "Transições determinísticas de depósito, saque e saldo",
      ],
    },
    "snake-game": {
      description:
        "Implementação arcade em tempo real do clássico Snake escrita em Java Swing com física determinística.",
      longDescription:
        "Recriação do clássico jogo Snake escrita em Java puro usando loops de eventos Swing e AWT, implementando movimento em passo fixo, detecção de colisão e placar em tempo real.",
      highlights: [
        "Game loop determinístico em tick fixo e renderização 2D Swing",
        "Detecção de colisão em grade e HUD de pontuação ao vivo",
        "Captura de teclado de baixa latência com eventos Java AWT",
      ],
    },
    "brick-breaker-game": {
      description:
        "Motor arcade quebra-blocos em Java Swing com física de deflexão vetorial e múltiplos níveis.",
      longDescription:
        "Jogo arcade brick-breaker desenvolvido com gráficos Java 2D, modelando ângulos de deflexão na raquete, progressão de velocidade, matrizes de blocos multi-estágio e resposta de colisão em tempo real.",
      highlights: [
        "Física vetorial de deflexão da bola e colisão com raquete",
        "Matrizes progressivas de níveis multi-estágio",
        "Renderização 2D customizada com double-buffering em Java Swing",
      ],
    },
  },
  es: {
    homelab: {
      description:
        "Infraestructura autoalojada zero-trust orquestada mediante GitOps, Terraform y túneles cifrados WireGuard/Tailscale.",
      longDescription:
        "Project Sovereign es el plano de control declarativo para una infraestructura cloud privada completa. Gestionada estrictamente vía GitOps, aprovisiona y documenta cargas de almacenamiento privado, multimedia, inferencia IA local y domótica. El tráfico externo ingresa únicamente por un proxy VPS endurecido sobre túneles WireGuard/Tailscale — manteniendo la red local oculta a internet mientras el servidor refleja siempre la rama main.",
      highlights: [
        "Reconciliación GitOps donde el estado activo refleja estrictamente la rama main",
        "Malla cifrada split-horizon mediante túneles WireGuard y Tailscale",
        "Cero exposición pública de LAN — el tráfico externo termina en un proxy VPS",
        "Definiciones declarativas reproducibles con Terraform y Docker Compose",
      ],
      release: {
        headline:
          "Malla cloud privada reconciliada por GitOps que conecta un proxy VPS de borde con cómputo local aislado vía WireGuard.",
        metrics: [
          { label: "Puertos LAN Abiertos", value: "0" },
          { label: "Transporte", value: "WireGuard" },
          { label: "Aprovisionamiento", value: "100% IaC" },
          { label: "Plano de Control", value: "GitOps" },
        ],
        architecture: [
          {
            label: "Manifiestos GitOps",
            role: "Fuente Única de Verdad",
            detail:
              "Cada regla de firewall, par del túnel y stack de contenedores se versiona en Git; se prohíben cambios manuales por SSH.",
          },
          {
            label: "Proxy de Borde VPS",
            role: "Terminación TLS y Escudo Público",
            detail:
              "Absorbe tráfico público en el borde, termina certificados TLS y reenvía peticiones verificadas al túnel cifrado.",
          },
          {
            label: "Malla Cifrada",
            role: "Túnel Kernel Punto-a-Punto",
            detail:
              "Autentica tráfico entre nodos con claves criptográficas y ACLs estrictas sin abrir puertos en el router residencial.",
          },
          {
            label: "Cargas Soberanas",
            role: "Almacenamiento, IA y Domótica",
            detail:
              "Ejecuta redes aisladas para nube privada, modelos LLM locales, streaming multimedia y telemetría doméstica.",
          },
        ],
      },
    },
    "santoro-servicos": {
      description:
        "Plataforma web clínica de alta conversión desarrollada con React 19, diccionarios centralizados y presupuestos Lighthouse CI.",
      longDescription:
        "Plataforma web en producción diseñada para Santoro Serviços, clínica de fisioterapia laboral. Construida con React 19 y Tailwind CSS v4 separando estrictamente la presentación de diccionarios tipados de contenido. Cada pull request ejecuta pruebas E2E con Playwright y auditorías Lighthouse CI en GitHub Actions para garantizar rendimiento y accesibilidad.",
      highlights: [
        "Arquitectura empresarial de componentes respaldada por diccionarios tipados",
        "Controles automáticos Lighthouse CI exigiendo puntuaciones >= 90 en cada commit",
        "Verificación E2E multi-navegador con Playwright",
        "Tipografía fluida adaptable y semántica WCAG",
      ],
      release: {
        headline:
          "Plataforma cliente en React 19 verificada con presupuestos Lighthouse en CI y cobertura E2E Playwright.",
        metrics: [
          { label: "Meta Lighthouse", value: "90+ Mín" },
          { label: "Runtime UI", value: "React 19" },
          { label: "Suite E2E", value: "Playwright" },
          { label: "Pipeline", value: "GH Actions" },
        ],
        architecture: [
          {
            label: "Diccionarios Tipados",
            role: "Capa de Contenido Desacoplada",
            detail:
              "Desacopla textos clínicos, servicios y metadatos de los componentes JSX para actualizaciones rápidas y seguras.",
          },
          {
            label: "Sistema de Componentes",
            role: "Vistas Atómicas Adaptables",
            detail:
              "Compone secciones semánticas accesibles con escalas clamp() fluidas y cero sobrecarga CSS-in-JS.",
          },
          {
            label: "Filtro Playwright",
            role: "Verificación Automatizada en Navegadores",
            detail:
              "Valida navegación, flujos de conversión y pantallas móviles automáticamente en cada push.",
          },
          {
            label: "Lighthouse CI",
            role: "Control de Rendimiento y A11y",
            detail:
              "Detiene la entrega automáticamente si rendimiento, accesibilidad, SEO o buenas prácticas bajan del umbral.",
          },
        ],
      },
    },
    sicd: {
      description:
        "Sitio institucional multipágina para consultora de políticas públicas, con captura de contactos.",
      longDescription:
        "Sitio web institucional multipágina para SICD Santoro — Instituto & Consultoria, especializada en políticas públicas, proyectos estratégicos e impacto social. Incluye sistema de diseño propio, captura de contactos, SEO estructurado y pruebas automatizadas Playwright + Lighthouse CI.",
      highlights: [
        "Sistema de diseño institucional a medida con tokens y utilidades consistentes",
        "Formulario en producción para captura de contactos",
        "Suite de regresión E2E impulsada por Playwright",
        "Enrutamiento multipágina optimizado para SEO y metadatos estructurados",
      ],
    },
    "email-triage": {
      description:
        "Microservicio autónomo de IA que integra flujos n8n para clasificar correos y redactar respuestas.",
      longDescription:
        "EmailTriage es un microservicio autónomo del ecosistema Organella que colabora con n8n para clasificar correos entrantes, puntuar urgencia y redactar respuestas contextuales.",
      highlights: [
        "Microservicio de dominio autónomo dentro de la arquitectura Organella",
        "Integración orientada a eventos con flujos n8n para correo entrante",
        "Clasificación automática de severidad y borrador contextual de respuestas",
      ],
    },
    "nlw-rocketseat": {
      description:
        "Monorepo multiplataforma que une una app React Native Expo, cliente web y servidor API Node.js.",
      longDescription:
        "Aplicación full-stack multicliente creada durante el intensivo Next Level Week de RocketSeat. Abarca tres capas coordinadas — aplicación móvil Expo React Native, backend REST tipado en Node.js e interfaz web adaptable — demostrando entrega ágil con contratos TypeScript compartidos.",
      highlights: [
        "Arquitectura unificada web + móvil + servidor",
        "Cliente móvil multiplataforma construido con React Native y Expo",
        "API REST tipada en Node.js",
        "Entregado de extremo a extremo bajo plazos estrictos de sprint",
      ],
    },
    "job-project": {
      description:
        "Plataforma de empleo que combina aplicación web Next.js SSR con una app móvil complementaria en React Native.",
      longDescription:
        "Sistema de reclutamiento multiplataforma para web y móvil. Emplea Next.js con TypeScript para listados renderizados en servidor optimizados para SEO junto a una app móvil en React Native compartiendo modelos de dominio.",
      highlights: [
        "Frontend web Next.js SSR optimizado para indexación en buscadores",
        "Aplicación móvil complementaria en React Native",
        "Interfaces de dominio TypeScript compartidas entre plataformas",
      ],
    },
    "student-management-sys": {
      description:
        "Sistema de gestión académica renderizado en servidor con Java, Spring Boot MVC, Thymeleaf y MySQL.",
      longDescription:
        "Aplicación completa de gestión estudiantil con arquitectura MVC limpia sobre JVM. Combina un backend Spring Boot con persistencia relacional MySQL y vistas Thymeleaf renderizadas en servidor para flujos CRUD fiables.",
      highlights: [
        "Arquitectura MVC por capas con Java y Spring Boot",
        "Renderizado HTML en servidor mediante plantillas Thymeleaf",
        "Persistencia relacional MySQL con JPA/Hibernate",
        "Convenciones limpias de enrutamiento RESTful",
      ],
    },
    "pyflask-project": {
      description:
        "Motor e-commerce full-stack en Python Flask respaldado por un esquema SQL normalizado de 8+ tablas.",
      longDescription:
        "Plataforma de comercio electrónico de extremo a extremo construida con Python y blueprints Flask. Modela productos, categorías, clientes, carritos, pedidos, pagos, reseñas y favoritos en una base relacional normalizada con separación MVC.",
      highlights: [
        "Esquema relacional de comercio electrónico con más de 8 tablas centrales",
        "Arquitectura MVC modular estructurada con blueprints Flask",
        "Flujo completo de carrito, compra, pago y reseñas",
      ],
    },
    "java-crud": {
      description:
        "Servicio RESTful de gestión de usuarios construido con Spring Boot, JPA/Hibernate y MySQL.",
      longDescription:
        "Servicio backend RESTful que implementa operaciones CRUD de ciclo de vida de usuarios con Java, inyección de dependencias Spring Boot y persistencia JPA/Hibernate en MySQL, verificado mediante colecciones Postman.",
      highlights: [
        "Diseño API RESTful orientada a recursos con Spring Boot",
        "Persistencia relacional MySQL mediante Spring Data JPA / Hibernate",
        "Endpoints verificados por contrato con colecciones Postman",
      ],
    },
    "banking-application": {
      description:
        "Libro mayor bancario orientado a objetos en Java que modela depósitos, retiros e invariantes de cuenta.",
      longDescription:
        "Simulación bancaria en Java puro centrada en encapsulamiento estricto, invariantes transaccionales, consistencia de saldos y modelado limpio orientado a objetos.",
      highlights: [
        "Lógica financiera orientada a objetos encapsulada",
        "Transiciones deterministas de depósito, retiro y saldo",
      ],
    },
    "snake-game": {
      description:
        "Implementación arcade en tiempo real del clásico Snake escrita en Java Swing con física determinista.",
      longDescription:
        "Recreación clásica del juego Snake en Java puro con bucles de eventos Swing y AWT, movimiento a paso fijo, detección de colisiones y marcador en tiempo real.",
      highlights: [
        "Bucle de juego determinista y renderizado 2D en Java Swing",
        "Detección de colisiones en cuadrícula y marcador en vivo",
        "Control por teclado de baja latencia con eventos Java AWT",
      ],
    },
    "brick-breaker-game": {
      description:
        "Motor arcade rompe-ladrillos en Java Swing con física de deflexión vectorial y múltiples niveles.",
      longDescription:
        "Juego arcade brick-breaker desarrollado con gráficos Java 2D, modelando ángulos de rebote en la pala, progresión de velocidad, matrices de bloques multinivel y colisiones en tiempo real.",
      highlights: [
        "Física vectorial de rebote y colisión con la pala",
        "Matrices progresivas de niveles",
        "Renderizado 2D personalizado con doble búfer en Java Swing",
      ],
    },
  },
};

const EXPERIENCE_TRANSLATIONS: Record<
  Exclude<Locale, "en">,
  {
    experiences: Omit<Experience, "company" | "current">[];
    education: Omit<Education, "institution">[];
  }
> = {
  pt: {
    experiences: [
      {
        role: "Estagiário em Desenvolvimento de Software",
        period: "Fev 2025 — Jul 2026",
        location: "Brasil",
        mode: "Híbrido",
        achievements: [
          "Manteve e evoluiu sistemas corporativos internos utilizando Java com Spring Boot, SQL e TypeScript com React.",
          "Implementou práticas DevOps — configurou pipelines CI/CD com GitHub Actions nos repositórios da equipe.",
          "Criou testes unitários e ponta a ponta com Playwright, apoiando a garantia de qualidade de software.",
          "Analisou e corrigiu falhas em aplicações de missão crítica, assegurando continuidade operacional.",
          "Atualizou sistemas legados, eliminando vulnerabilidades de segurança e elevando a qualidade do código.",
          "Colaborou com o time técnico na otimização de consultas a banco de dados e processos internos.",
        ],
      },
      {
        role: "Desenvolvedor de Software",
        period: "Jul 2022 — Nov 2024",
        location: "Brasil",
        mode: "Presencial",
        achievements: [
          "Desenvolveu e manteve soluções de software utilizando Visual Basic, ASP (.NET) e SQL Server.",
          "Analisou e resolveu incidentes em aplicações de missão crítica.",
          "Colaborou ativamente com a equipe para otimizar consultas SQL e fluxos internos.",
        ],
      },
    ],
    education: [
      {
        degree: "Técnico em Informática",
        location: "Brasil",
        period: "Jul 2021 — Dez 2022",
      },
    ],
  },
  es: {
    experiences: [
      {
        role: "Becario de Desarrollo de Software",
        period: "Feb 2025 — Jul 2026",
        location: "Brasil",
        mode: "Híbrido",
        achievements: [
          "Mantuvo y evolucionó sistemas corporativos internos usando Java con Spring Boot, SQL y TypeScript con React.",
          "Implementó prácticas DevOps — configuró pipelines CI/CD con GitHub Actions en los repositorios del equipo.",
          "Creó pruebas unitarias y E2E con Playwright, respaldando el aseguramiento de calidad del software.",
          "Analizó y resolvió incidencias en aplicaciones de misión crítica, garantizando la continuidad del negocio.",
          "Actualizó sistemas heredados, resolviendo vulnerabilidades y mejorando la calidad del código.",
          "Colaboró con el equipo técnico en la optimización de consultas a bases de datos y procesos internos.",
        ],
      },
      {
        role: "Desarrollador de Software",
        period: "Jul 2022 — Nov 2024",
        location: "Brasil",
        mode: "Presencial",
        achievements: [
          "Desarrolló y mantuvo soluciones de software con Visual Basic, ASP (.NET) y SQL Server.",
          "Analizó y resolvió errores en aplicaciones de misión crítica.",
          "Colaboró activamente con el equipo para optimizar consultas SQL y procesos internos.",
        ],
      },
    ],
    education: [
      {
        degree: "Técnico en Informática",
        location: "Brasil",
        period: "Jul 2021 — Dic 2022",
      },
    ],
  },
};

const SKILLS_TRANSLATIONS: Record<
  Exclude<Locale, "en">,
  {
    categories: string[];
    languages: { name: string; level: string }[];
  }
> = {
  pt: {
    categories: [
      "Linguagens & Frameworks",
      "Infraestrutura & DevOps",
      "Bancos de Dados",
      "Testes & Qualidade",
      "Ferramentas & Práticas",
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Avançado / Profissional" },
      { name: "Espanhol", level: "Técnico / Intermediário" },
    ],
  },
  es: {
    categories: [
      "Lenguajes y Frameworks",
      "Infraestructura y DevOps",
      "Bases de Datos",
      "Pruebas y Calidad",
      "Herramientas y Prácticas",
    ],
    languages: [
      { name: "Portugués", level: "Nativo" },
      { name: "Inglés", level: "Avanzado / Profesional" },
      { name: "Español", level: "Técnico / Intermedio" },
    ],
  },
};

export function getLocalizedProjects(locale: Locale): Project[] {
  if (locale === "en") return projects;

  const map = PROJECT_TRANSLATIONS[locale];
  return projects.map((project) => {
    const tr = map[project.slug];
    if (!tr) return project;

    let localizedRelease: ProjectRelease | undefined = project.release;
    if (project.release && tr.release) {
      localizedRelease = {
        ...project.release,
        headline: tr.release.headline,
        metrics: tr.release.metrics,
        architecture: project.release.architecture.map((node, i) => ({
          ...node,
          label: tr.release?.architecture[i]?.label ?? node.label,
          role: tr.release?.architecture[i]?.role ?? node.role,
          detail: tr.release?.architecture[i]?.detail ?? node.detail,
        })),
      };
    }

    return {
      ...project,
      description: tr.description,
      longDescription: tr.longDescription,
      highlights: tr.highlights,
      release: localizedRelease,
    };
  });
}

export function getLocalizedProjectBySlug(slug: string, locale: Locale): Project | undefined {
  return getLocalizedProjects(locale).find((p) => p.slug === slug);
}

export function getLocalizedExperiences(locale: Locale): Experience[] {
  if (locale === "en") return experiences;
  const trList = EXPERIENCE_TRANSLATIONS[locale].experiences;
  return experiences.map((exp, i) => ({
    ...exp,
    ...(trList[i] ?? {}),
  }));
}

export function getLocalizedEducation(locale: Locale): Education[] {
  if (locale === "en") return education;
  const trList = EXPERIENCE_TRANSLATIONS[locale].education;
  return education.map((edu, i) => ({
    ...edu,
    ...(trList[i] ?? {}),
  }));
}

export function getLocalizedSkills(locale: Locale): {
  skills: SkillGroup[];
  languages: { name: string; level: string }[];
} {
  if (locale === "en") return { skills, languages };
  const tr = SKILLS_TRANSLATIONS[locale];
  return {
    skills: skills.map((group, i) => ({
      ...group,
      category: tr.categories[i] ?? group.category,
    })),
    languages: tr.languages,
  };
}
