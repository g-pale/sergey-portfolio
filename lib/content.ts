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
        "I build backend services, APIs, Telegram bots, and automation systems with a focus on reliability, testing, and maintainability.",
      description:
        "Portfolio of Sergey Saburkin — AI-first Python Backend Developer focused on backend services, API integrations, Telegram bots, and AI automation.",
      url: siteUrl,
    },
    techStack: [
      "FastAPI/Django",
      "PostgreSQL",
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
        title: "AI-assisted engineering",
        subtitle:
          "AI tools support development, while engineering decisions, verification, and responsibility remain mine.",
      },
      work: {
        title: "Public repositories",
        subtitle: "Selected code samples and infrastructure projects.",
      },
      private: {
        title: "Engineering case studies",
        subtitle:
          "Public-safe descriptions of team projects, independent developments, and client MVPs.",
        badge: "Private source",
        readCaseStudy: "Read case study",
        demoOnRequest: "Discuss project",
      },
      contact: {
        title: "Contacts",
        subtitle:
          "Open to junior and internship opportunities in Python backend development, API integrations, and AI automation.",
      },
    },
    workflow: [
      {
        title: "Cursor / Claude Code",
        description:
          "Implementation, refactoring, task decomposition, and testing within a structured development workflow.",
      },
      {
        title: "Codex review",
        description:
          "Code review focused on edge cases, security, and maintainability.",
      },
      {
        title: "ChatGPT / Gemini",
        description:
          "Research, architectural validation, documentation, and evaluation of alternative approaches.",
      },
    ],
    featuredWork: [
      {
        title: "Dimatech",
        description:
          "Asynchronous REST API demo for accounts and payments, with validation, persistence, and database migrations.",
        href: repos.dimatech,
        tags: ["Python", "Sanic", "PostgreSQL"],
      },
      {
        title: "Social-network-Django",
        description:
          "Educational Django project featuring authentication, posts, messaging, and user interactions.",
        href: repos.socialNetwork,
        tags: ["Django", "PostgreSQL", "Redis"],
      },
      {
        title: "n8n Self-hosted Infrastructure",
        description:
          "Docker-based n8n infrastructure with deployment, backup, update scripts, and HTTPS configuration.",
        href: repos.n8n,
        tags: ["n8n", "Docker", "Linux"],
      },
      {
        title: "GuidIstanbul",
        description:
          "Telegram travel guide for Istanbul with routes, recommendations, and external API integrations.",
        href: repos.istanbulGuide,
        tags: ["Python", "Telegram", "APIs"],
      },
    ],
    privateWork: [
      {
        title: "NonGrata",
        description:
          "Operational KYC/compliance platform. Backend data ingestion, idempotent imports, PostgreSQL search, authentication, and backend team coordination.",
        href: caseStudyFiles.nonGrata,
        contactHref: links.telegram,
      },
      {
        title: "VPN IP Rotation",
        description:
          "Python backend for safe DNS updates, preflight, dry-run, and rollback. 450+ automated tests passed locally; automated HTTP Apply remains disabled.",
        href: caseStudyFiles.vpnIpRotation,
        contactHref: links.telegram,
      },
      {
        title: "Cinema Facts",
        description:
          "Production AI content automation with separate research and publishing workflows, evidence validation, and human editorial approval.",
        href: caseStudyFiles.cinemaFacts,
        contactHref: links.telegram,
      },
      {
        title: "TechnoRadarAI",
        description:
          "Production news automation using RSS, LLM-based translation and summarization, deduplication, and Telegram publishing.",
        href: caseStudyFiles.technoRadarAI,
        contactHref: links.telegram,
      },
      {
        title: "Baybou",
        description:
          "Multi-tenant loyalty platform MVP in development, with tenant isolation, database migrations, CI, integration tests, and an initial customer PWA.",
        href: caseStudyFiles.baybou,
        contactHref: links.telegram,
      },
      {
        title: "The Founder Table",
        description:
          "Client MVP combining a landing page and Telegram bot for applications, moderation, messaging, and Google Sheets integration.",
        href: caseStudyFiles.founderTable,
        contactHref: links.telegram,
      },
      {
        title: "FounderThemeBot",
        description:
          "Client Telegram voting MVP with persistent vote records, results tracking, and CSV export.",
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
      { label: "TechnoRadarAI", href: links.techRadar },
    ],
  },
  ru: {
    site: {
      name: "Сабуркин Сергей",
      role: "Python backend-разработчик с AI-подходом",
      tagline:
        "Разрабатываю backend-сервисы, API, Telegram-ботов и системы автоматизации с акцентом на надёжность, тестирование и поддерживаемость.",
      description:
        "Портфолио Сергея Сабуркина — Python backend-разработчика с AI-подходом, специализирующегося на backend-сервисах, API-интеграциях, Telegram-ботах и автоматизации.",
      url: siteUrl,
    },
    techStack: [
      "FastAPI/Django",
      "PostgreSQL",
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
        title: "AI в инженерной разработке",
        subtitle:
          "AI-инструменты помогают в разработке, но инженерные решения, проверка и ответственность за результат остаются за мной.",
      },
      work: {
        title: "Публичные репозитории",
        subtitle: "Примеры кода и инфраструктурные проекты.",
      },
      private: {
        title: "Инженерные кейсы",
        subtitle:
          "Описания командных, самостоятельных и клиентских проектов без раскрытия закрытого кода.",
        badge: "Закрытый код",
        readCaseStudy: "Открыть кейс",
        demoOnRequest: "Обсудить проект",
      },
      contact: {
        title: "Контакты",
        subtitle:
          "Открыт к junior-позициям и стажировкам в Python backend, API-интеграциях и AI-автоматизации.",
      },
    },
    workflow: [
      {
        title: "Cursor / Claude Code",
        description:
          "Реализация, рефакторинг, декомпозиция задач и тестирование в рамках структурированного процесса разработки.",
      },
      {
        title: "Codex review",
        description:
          "Проверка кода с акцентом на граничные случаи, безопасность и поддерживаемость.",
      },
      {
        title: "ChatGPT / Gemini",
        description:
          "Исследование, проверка архитектурных решений, документация и оценка альтернативных подходов.",
      },
    ],
    featuredWork: [
      {
        title: "Dimatech",
        description:
          "Демонстрационный асинхронный REST API для работы со счетами и платежами, с валидацией и миграциями БД.",
        href: repos.dimatech,
        tags: ["Python", "Sanic", "PostgreSQL"],
      },
      {
        title: "Social-network-Django",
        description:
          "Учебный Django-проект с аутентификацией, публикациями, сообщениями и взаимодействием пользователей.",
        href: repos.socialNetwork,
        tags: ["Django", "PostgreSQL", "Redis"],
      },
      {
        title: "n8n Self-hosted Infrastructure",
        description:
          "Инфраструктура self-hosted n8n на Docker: развёртывание, резервное копирование, обновления и HTTPS.",
        href: repos.n8n,
        tags: ["n8n", "Docker", "Linux"],
      },
      {
        title: "GuidIstanbul",
        description:
          "Telegram-гид по Стамбулу с маршрутами, рекомендациями и интеграциями внешних API.",
        href: repos.istanbulGuide,
        tags: ["Python", "Telegram", "APIs"],
      },
    ],
    privateWork: [
      {
        title: "NonGrata",
        description:
          "Действующая KYC/compliance-платформа. Загрузка данных, идемпотентный импорт, поиск в PostgreSQL, аутентификация и координация backend-команды.",
        href: caseStudyFiles.nonGrata,
        contactHref: links.telegram,
      },
      {
        title: "VPN IP Rotation",
        description:
          "Python backend для безопасного обновления DNS, dry-run и rollback. Локально пройдено 450+ автотестов; автоматический HTTP Apply отключён.",
        href: caseStudyFiles.vpnIpRotation,
        contactHref: links.telegram,
      },
      {
        title: "Cinema Facts",
        description:
          "Production-система AI-автоматизации контента с отдельными workflow исследования и публикации, проверкой доказательств по источникам и редакторским согласованием.",
        href: caseStudyFiles.cinemaFacts,
        contactHref: links.telegram,
      },
      {
        title: "TechnoRadarAI",
        description:
          "Production-автоматизация новостей: RSS, LLM-перевод и краткие выжимки, предотвращение повторов и публикация в Telegram.",
        href: caseStudyFiles.technoRadarAI,
        contactHref: links.telegram,
      },
      {
        title: "Baybou",
        description:
          "MVP платформы лояльности в разработке: multi-tenant архитектура, изоляция данных, миграции БД, CI, интеграционные тесты и базовое клиентское PWA.",
        href: caseStudyFiles.baybou,
        contactHref: links.telegram,
      },
      {
        title: "The Founder Table",
        description:
          "Клиентский MVP: лендинг и Telegram-бот для обработки заявок, модерации, уведомлений и интеграции с Google Sheets.",
        href: caseStudyFiles.founderTable,
        contactHref: links.telegram,
      },
      {
        title: "FounderThemeBot",
        description:
          "Клиентский MVP Telegram-бота для голосований с сохранением голосов, подсчётом результатов и экспортом CSV.",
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
      { label: "TechnoRadarAI", href: links.techRadar },
    ],
  },
};
