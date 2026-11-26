import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localeHref, locales } from "@/lib/i18n";

// Legacy /ru/ and /en/ URLs. The inline script in app/layout.tsx redirects them to `/` and
// `/?lang=en` (keeping other query parameters and the hash); the meta refresh covers no-JS clients.

type LangPageProps = {
  params: Promise<{ lang: string }>;
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LangPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  return {
    alternates: { canonical: localeHref(lang) },
    robots: { index: false, follow: true },
  };
}

export default async function LegacyLocaleRedirect({ params }: LangPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const target = localeHref(lang);

  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <a href={target}>Shinka.DEV</a>
    </>
  );
}
