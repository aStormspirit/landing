import type { Metadata, Viewport } from "next";
import YandexMetrika from "@/components/YandexMetrika";
import "./globals.css";

const siteUrl = "https://shinkadev.org";
const siteName = "Shinka.DEV";
const title = "Shinka.DEV — Разработка сайтов и веб-приложений";
const description = "Разработка сайтов, веб-приложений, Telegram Mini Apps и ботов.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title,
    description,
    locale: "ru_RU",
    images: [
      {
        url: "/og-thumb.png",
        width: 400,
        height: 400,
        alt: title,
      },
    ],
  },
  twitter: {
    // Compact card: small thumbnail on the right (not the large image layout).
    card: "summary",
    title,
    description,
    images: ["/og-thumb.png"],
  },
  alternates: {
    languages: {
      ru: "/",
      en: "/?lang=en",
      "x-default": "/",
    },
  },
  verification: {
    yandex: "d05547df0e2ac295",
  },
};

// Runs before the page renders. Language lives in the `?lang=` query parameter (static export, so only
// the browser can read it): redirects legacy /ru/ and /en/ URLs, sets <html lang>, adds the canonical
// link for the current language and hides the page until LocalizedSite has applied a non-default locale.
const localeScript = `(function(){
var l=location,d=document.documentElement,q=new URLSearchParams(l.search),m=l.pathname.match(/^\\/(en|ru)(\\/|$)/);
if(m){if(m[1]==="en"){q.set("lang","en")}else{q.delete("lang")}var s=q.toString();l.replace("/"+(s?"?"+s:"")+l.hash);return}
if(l.pathname!=="/")return;
var en=q.get("lang")==="en",c=document.createElement("link");
c.rel="canonical";c.href="${siteUrl}/"+(en?"?lang=en":"");document.head.appendChild(c);
if(en){d.lang="en";d.classList.add("i18n-pending");setTimeout(function(){d.classList.remove("i18n-pending")},3000)}
})();`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: localeScript,
          }}
        />
      </head>
      <body className="antialiased">
        <YandexMetrika />
        {children}
      </body>
    </html>
  );
}
