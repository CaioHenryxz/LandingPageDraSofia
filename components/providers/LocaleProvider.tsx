"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { CONTENT } from "@/lib/content";
import type { Locale, LocaleContent } from "@/types";

interface LocaleCtx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: LocaleContent;
}

const Ctx = createContext<LocaleCtx | null>(null);

export function LocaleProvider({
  children,
  initial = "pt",
}: {
  children: ReactNode;
  initial?: Locale;
}) {
  const [locale, setLocale] = useState<Locale>(initial);

  const value = useMemo<LocaleCtx>(
    () => ({ locale, setLocale, t: CONTENT[locale] }),
    [locale],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLocale(): LocaleCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}
