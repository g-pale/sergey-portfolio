"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import LanguageSwitcher from "@/components/language-switcher";
import Portfolio from "@/components/portfolio";
import { useLang } from "@/hooks/useLang";
import type { Lang } from "@/lib/content";

type HomePageProps = {
  initialLang: Lang;
};

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export default function HomePage({ initialLang }: HomePageProps) {
  const { lang, setLang, t } = useLang(initialLang);
  const isClient = useIsClient();

  const toggle = (
    <div
      className="pointer-events-auto fixed top-4 right-4 z-[9999] isolate"
      style={{ touchAction: "manipulation" }}
    >
      <LanguageSwitcher lang={lang} onChange={setLang} />
    </div>
  );

  return (
    <>
      {isClient ? createPortal(toggle, document.body) : toggle}
      <Portfolio t={t} />
    </>
  );
}
