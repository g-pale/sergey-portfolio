"use client";

import { useCallback } from "react";
import type { Lang } from "@/lib/content";

type LanguageSwitcherProps = {
  lang: Lang;
  onChange: (lang: Lang) => void;
};

export default function LanguageSwitcher({
  lang,
  onChange,
}: LanguageSwitcherProps) {
  const handleSelect = useCallback(
    (next: Lang) => {
      onChange(next);
    },
    [onChange],
  );

  return (
    <div
      className="flex items-center gap-1 rounded-lg border border-border bg-background p-1 text-sm shadow-lg shadow-black/40"
      style={{ touchAction: "manipulation" }}
    >
      {(["en", "ru"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => handleSelect(code)}
          style={{
            touchAction: "manipulation",
            WebkitTapHighlightColor: "rgba(255,255,255,0.15)",
          }}
          className={`select-none min-h-11 min-w-11 cursor-pointer rounded-md px-3 py-2 font-medium uppercase transition-colors active:scale-95 active:opacity-80 ${
            lang === code
              ? "bg-foreground text-background"
              : "text-muted hover:text-foreground"
          }`}
          aria-pressed={lang === code}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
