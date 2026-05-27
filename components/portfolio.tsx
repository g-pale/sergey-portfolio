"use client";

import Image from "next/image";
import { useState } from "react";
import Reveal from "@/components/reveal";
import { links } from "@/lib/links";
import type { Content } from "@/lib/content";

const CARD_STAGGER = 0.06;

const cardHover =
  "transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-600 hover:shadow-lg hover:shadow-black/20";

const ctaPrimary =
  "inline-flex items-center rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(250,250,250,0.12)] active:scale-[0.99]";

const ctaSecondary =
  "inline-flex items-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:scale-[1.02] hover:border-zinc-600 hover:shadow-[0_0_16px_rgba(255,255,255,0.06)] active:scale-[0.99]";

const privateActionClass =
  "inline-flex items-center rounded-md border border-border px-3 py-1.5 text-xs text-foreground transition-colors hover:border-zinc-600 hover:bg-zinc-800/50";

const avatarClassName =
  "relative h-40 w-40 rounded-full border border-white/10 object-cover shadow-lg shadow-black/30 md:h-48 md:w-48";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function HeroAvatar({ name }: { name: string }) {
  const [photoSrc, setPhotoSrc] = useState<"/avatar.png" | "/avatar.svg" | "fallback">(
    "/avatar.png",
  );

  return (
    <div className="relative h-40 w-40 shrink-0 md:h-48 md:w-48">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-2 rounded-full bg-white/[0.07] blur-2xl"
      />
      {photoSrc === "fallback" ? (
        <div
          className={`${avatarClassName} flex items-center justify-center bg-zinc-800 text-3xl font-semibold text-zinc-300 md:text-4xl`}
          aria-label={name}
        >
          {getInitials(name)}
        </div>
      ) : (
        <Image
          src={photoSrc}
          alt={name}
          width={192}
          height={192}
          priority
          unoptimized
          onError={() => {
            setPhotoSrc((current) =>
              current === "/avatar.png" ? "/avatar.svg" : "fallback",
            );
          }}
          className={avatarClassName}
        />
      )}
    </div>
  );
}

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8 md:mb-10">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 max-w-2xl text-muted leading-relaxed">{subtitle}</p>
      ) : null}
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-sm text-muted">
      {children}
    </span>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300">
      {children}
    </span>
  );
}

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

type PortfolioProps = {
  t: Content;
};

export default function Portfolio({ t }: PortfolioProps) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 md:px-8 md:py-24">
      <header className="mb-20 md:mb-28">
        <Reveal className="mb-6 pr-24">
          <p className="text-sm text-muted">{t.site.role}</p>
        </Reveal>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-12">
          <Reveal className="order-2 md:order-1 md:min-w-0 md:flex-1">
            <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
              {t.site.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300 md:text-xl">
              {t.site.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalLink href={links.github} className={ctaPrimary}>
                {t.cta.github}
              </ExternalLink>
              <ExternalLink href={links.caseStudies} className={ctaSecondary}>
                {t.cta.caseStudies}
              </ExternalLink>
              <ExternalLink href={links.telegram} className={ctaSecondary}>
                {t.cta.contact}
              </ExternalLink>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {t.techStack.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </Reveal>

          <Reveal
            className="order-1 mb-8 flex justify-center md:order-2 md:mb-0 md:justify-end"
            delay={0.08}
          >
            <HeroAvatar name={t.site.name} />
          </Reveal>
        </div>
      </header>

      <section className="mb-20 md:mb-28" id="workflow">
        <Reveal>
          <SectionHeading
            title={t.sections.workflow.title}
            subtitle={t.sections.workflow.subtitle}
          />
        </Reveal>
        <div className="grid items-stretch gap-4 md:grid-cols-3">
          {t.workflow.map((item, index) => (
            <article
              key={item.title}
              className={`h-full rounded-xl border border-border bg-card p-6 ${cardHover}`}
            >
              <Reveal delay={index * CARD_STAGGER}>
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-20 md:mb-28" id="work">
        <Reveal>
          <SectionHeading
            title={t.sections.work.title}
            subtitle={t.sections.work.subtitle}
          />
        </Reveal>
        <div className="grid items-stretch gap-4 sm:grid-cols-2">
          {t.featuredWork.map((project, index) => (
            <ExternalLink
              key={project.title}
              href={project.href}
              className={`group block h-full rounded-xl border border-border bg-card p-6 ${cardHover}`}
            >
              <Reveal delay={index * CARD_STAGGER}>
                <h3 className="text-lg font-medium group-hover:text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </Reveal>
            </ExternalLink>
          ))}
        </div>
      </section>

      <section className="mb-20 md:mb-28" id="private">
        <Reveal>
          <SectionHeading
            title={t.sections.private.title}
            subtitle={t.sections.private.subtitle}
          />
        </Reveal>
        <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.privateWork.map((project, index) => (
            <article
              key={project.title}
              className={`flex h-full flex-col rounded-xl border border-border bg-card p-6 ${cardHover}`}
            >
              <Reveal
                className="flex h-full flex-col"
                delay={index * CARD_STAGGER}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-medium">{project.title}</h3>
                  <span className="shrink-0 rounded-md border border-zinc-700 px-2 py-0.5 text-xs text-zinc-400">
                    {t.sections.private.badge}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  <ExternalLink
                    href={project.href}
                    className={privateActionClass}
                  >
                    {t.sections.private.readCaseStudy}
                  </ExternalLink>
                  <ExternalLink
                    href={project.contactHref}
                    className={privateActionClass}
                  >
                    {t.sections.private.demoOnRequest}
                  </ExternalLink>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section id="contact">
        <Reveal>
          <SectionHeading
            title={t.sections.contact.title}
            subtitle={t.sections.contact.subtitle}
          />
        </Reveal>
        <div className="flex flex-wrap gap-3">
          {t.contacts.map((contact, index) => (
            <Reveal
              key={contact.label}
              className="inline-block"
              delay={index * CARD_STAGGER}
            >
              <ExternalLink
                href={contact.href}
                className="inline-flex items-center rounded-lg border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-zinc-600 hover:bg-card"
              >
                {contact.label}
              </ExternalLink>
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="mt-20 border-t border-border pt-8 text-sm text-zinc-500">
        © {new Date().getFullYear()} {t.site.name}
      </footer>
    </div>
  );
}
