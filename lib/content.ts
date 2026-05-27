import { caseStudyFiles, links, repos, siteUrl } from "./links";

export type Lang = "en" | "ru";

export type Content = {
  site: {
    name: string;
    role: string;
    tagline: string;
    description: string;
    url: string;
  };
  techStack: string[];
  cta: {
    github: string;
    caseStudies: string;
    contact: string;
  };
  sections: {
    workflow: { title: string; subtitle: string };
    work: { title: string; subtitle: string };
    private: {
      title: string;
      subtitle: string;
      badge: string;
      readCaseStudy: string;
      demoOnRequest: string;
    };
    contact: { title: string; subtitle: string };
  };
  workflow: { title: string; description: string }[];
  featuredWork: {
    title: string;
    description: string;
    href: string;
    tags: string[];
  }[];
  privateWork: {
    title: string;
    description: string;
    href: string;
    contactHref: string;
  }[];
  contacts: { label: string; href: string }[];
};

export const content: Record<Lang, Content> = {
  en: {
    site: {
      name: "Sergey Saburkin",
      role: "AI-first Python Backend Developer",
      tagline:
        "I build reliable backend systems and Telegram bots with an AI-accelerated workflow — from architecture to production.",
      description:
        "Portfolio of Sergey Saburkin — AI-first Python backend developer specializing in FastAPI, Django, Telegram bots, and production-ready APIs.",
      url: siteUrl,
    },
    techStack: [
      "FastAPI/Django",
      "Postgres",
      "Docker/Linux",
      "Telegram Bots",
      "n8n",
    ],
    cta: {
      github: "GitHub",
      caseStudies: "Case Studies",
      contact: "Telegram",
    },
    sections: {
      workflow: {
        title: "AI-first workflow",
        subtitle: "How I ship faster without cutting corners on quality.",
      },
      work: {
        title: "Featured work",
        subtitle: "Open-source projects and public repositories.",
      },
      private: {
        title: "Private work",
        subtitle:
          "Selected client and founder projects — demos available on request.",
        badge: "Private",
        readCaseStudy: "Read case study",
        demoOnRequest: "Demo on request",
      },
      contact: {
        title: "Contacts",
        subtitle:
          "Open to backend roles, bot projects, and technical collaborations.",
      },
    },
    workflow: [
      {
        title: "Cursor + Claude Code",
        description:
          "Primary development loop: rapid implementation, refactors, and test scaffolding inside the IDE.",
      },
      {
        title: "Codex review",
        description:
          "Second-pass code review for edge cases, security, and maintainability before merge.",
      },
      {
        title: "ChatGPT / Gemini validation",
        description:
          "Cross-model checks for API design, docs clarity, and alternative approaches.",
      },
    ],
    featuredWork: [
      {
        title: "Case Studies",
        description:
          "Structured write-ups of backend and bot projects — architecture, trade-offs, and outcomes.",
        href: links.caseStudies,
        tags: ["Documentation", "Backend"],
      },
      {
        title: "HH.ru Bot",
        description:
          "Scheduled resume lift on HH.ru — automated promotion runs on a VPS with systemd.",
        href: repos.hhRu,
        tags: ["VPS", "systemd"],
      },
      {
        title: "Dimatech",
        description:
          "Async REST API demo with accounts/payments domain logic, validation, persistence and integration-ready endpoints.",
        href: repos.dimatech,
        tags: ["FastAPI", "REST", "Postgres"],
      },
      {
        title: "Social-network-Django",
        description:
          "Django-based social network with auth, posts, and user interactions.",
        href: repos.socialNetwork,
        tags: ["Django", "Postgres"],
      },
      {
        title: "IstanbulGuide",
        description:
          "Telegram guide bot for Istanbul — curated tips, routes, and on-demand content.",
        href: repos.istanbulGuide,
        tags: ["Telegram", "Bot"],
      },
      {
        title: "n8n Self-hosted Infrastructure",
        description:
          "Docker Compose setup for self-hosted n8n on Ubuntu: server deployment, local dev mode, SSH helpers, backup/update scripts, HTTPS with Caddy, and Telegram proxy/webhook notes.",
        href: repos.n8n,
        tags: ["n8n", "Docker", "DevOps"],
      },
    ],
    privateWork: [
      {
        title: "NonGrata",
        description:
          "KYC/Compliance risk screening with parsers and data ingestion (private/NDA).",
        href: caseStudyFiles.nonGrata,
        contactHref: links.telegram,
      },
      {
        title: "Founder Table",
        description:
          "Founder networking product — landing, onboarding flows, and backend automation.",
        href: caseStudyFiles.founderTable,
        contactHref: links.telegram,
      },
      {
        title: "FounderThemeBot",
        description:
          "Non-anonymous voting workaround for Telegram channels (private client repo).",
        href: caseStudyFiles.founderThemeBot,
        contactHref: links.telegram,
      },
    ],
    contacts: [
      { label: "LinkedIn", href: links.linkedin },
      { label: "GitHub", href: links.github },
      { label: "Habr", href: links.habr },
      { label: "Telegram", href: links.telegram },
      { label: "Tilda", href: links.tilda },
      { label: "TechRadar AI", href: links.techRadar },
    ],
  },
  ru: {
    site: {
      name: "Сабуркин Сергей",
      role: "Python backend-разработчик с AI-подходом",
      tagline:
        "Строю надёжные backend-системы и Telegram-ботов с AI-ускоренным workflow — от архитектуры до продакшена.",
      description:
        "Портфолио Сергея Сабуркина — Python backend-разработчик с AI-подходом: FastAPI, Django, Telegram-боты и production-ready API.",
      url: siteUrl,
    },
    techStack: [
      "FastAPI/Django",
      "Postgres",
      "Docker/Linux",
      "Telegram Bots",
      "n8n",
    ],
    cta: {
      github: "GitHub",
      caseStudies: "Case Studies",
      contact: "Написать в Telegram",
    },
    sections: {
      workflow: {
        title: "AI-first workflow",
        subtitle: "Как ускорять разработку без компромиссов по качеству.",
      },
      work: {
        title: "Избранные проекты",
        subtitle: "Open-source и публичные репозитории.",
      },
      private: {
        title: "Закрытые проекты",
        subtitle:
          "Клиентские и founder-проекты — демо по запросу.",
        badge: "Private",
        readCaseStudy: "Открыть кейс",
        demoOnRequest: "Демо по запросу",
      },
      contact: {
        title: "Контакты",
        subtitle:
          "Открыт к backend-ролям, bot-проектам и техническим коллаборациям.",
      },
    },
    workflow: [
      {
        title: "Cursor + Claude Code",
        description:
          "Основной цикл разработки: быстрая реализация, рефакторинг и тесты прямо в IDE.",
      },
      {
        title: "Codex review",
        description:
          "Второй проход по коду: edge cases, безопасность и поддерживаемость перед merge.",
      },
      {
        title: "ChatGPT / Gemini validation",
        description:
          "Кросс-модельная проверка API-дизайна, документации и альтернативных решений.",
      },
    ],
    featuredWork: [
      {
        title: "Case Studies",
        description:
          "Структурированные разборы backend- и bot-проектов — архитектура, trade-offs и результаты.",
        href: links.caseStudies,
        tags: ["Documentation", "Backend"],
      },
      {
        title: "HH.ru Bot",
        description:
          "Поднятие резюме на HH.ru по расписанию — автоматизация на VPS с systemd.",
        href: repos.hhRu,
        tags: ["VPS", "systemd"],
      },
      {
        title: "Dimatech",
        description:
          "Async REST API demo: домен accounts/payments, валидация, persistence и integration-ready endpoints.",
        href: repos.dimatech,
        tags: ["FastAPI", "REST", "Postgres"],
      },
      {
        title: "Social-network-Django",
        description:
          "Социальная сеть на Django — авторизация, посты и взаимодействие пользователей.",
        href: repos.socialNetwork,
        tags: ["Django", "Postgres"],
      },
      {
        title: "IstanbulGuide",
        description:
          "Telegram-гид по Стамбулу — подборки, маршруты и контент по запросу.",
        href: repos.istanbulGuide,
        tags: ["Telegram", "Bot"],
      },
      {
        title: "n8n Self-hosted Infrastructure",
        description:
          "Инфраструктурный репозиторий для self-hosted n8n на Ubuntu: Docker Compose, локальный запуск, деплой на VPS, SSH-скрипты, backup/update, HTTPS через Caddy и заметки по Telegram proxy/webhooks.",
        href: repos.n8n,
        tags: ["n8n", "Docker", "DevOps"],
      },
    ],
    privateWork: [
      {
        title: "NonGrata",
        description:
          "KYC/Compliance risk screening, парсеры и data ingestion (private/NDA).",
        href: caseStudyFiles.nonGrata,
        contactHref: links.telegram,
      },
      {
        title: "Founder Table",
        description:
          "Founder networking — лендинг, onboarding и backend-автоматизация.",
        href: caseStudyFiles.founderTable,
        contactHref: links.telegram,
      },
      {
        title: "FounderThemeBot",
        description:
          "Обход неанонимного голосования в Telegram-каналах (private client repo).",
        href: caseStudyFiles.founderThemeBot,
        contactHref: links.telegram,
      },
    ],
    contacts: [
      { label: "LinkedIn", href: links.linkedin },
      { label: "GitHub", href: links.github },
      { label: "Habr", href: links.habr },
      { label: "Telegram", href: links.telegram },
      { label: "Tilda", href: links.tilda },
      { label: "TechRadar AI", href: links.techRadar },
    ],
  },
};
