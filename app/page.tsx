import type { Metadata } from "next";
import LocalizedSite from "@/components/LocalizedSite";
import { defaultLocale, getMessages } from "@/lib/i18n";

// The HTML is prerendered in the default locale; LocalizedSite swaps title/description for ?lang=en.
const { title, description } = getMessages(defaultLocale).meta;
const image = { url: "/og-thumb.png", width: 400, height: 400, alt: title };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    type: "website",
    siteName: "Shinka.DEV",
    title,
    url: "/",
    description,
    locale: "ru_RU",
    alternateLocale: ["en_US"],
    images: [image],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [image.url],
  },
};

export default function Home() {
  return <LocalizedSite />;
}
