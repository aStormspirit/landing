"use client";
import { useEffect, useSyncExternalStore } from "react";
import About from "@/components/About";
import BottomNavBar from "@/components/BottomNavBar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import { defaultLocale, getMessages, localeFromSearch, type Locale } from "@/lib/i18n";

/**
 * The site is a static export, so the server never sees `?lang=`. The HTML is prerendered in the
 * default locale and the locale from the query string is applied right after hydration.
 * The inline script in app/layout.tsx hides the page until then, so there is no flash of Russian.
 */
// The URL only changes through full page loads (the language switch is a plain link), so there is
// nothing to subscribe to. During prerender and hydration React uses the server snapshot.
const subscribe = () => () => {};
const getLocale = () => localeFromSearch(window.location.search);
const getServerLocale = () => defaultLocale;

export default function LocalizedSite() {
  const lang: Locale = useSyncExternalStore(subscribe, getLocale, getServerLocale);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.classList.remove("i18n-pending");
    if (lang === defaultLocale) return;

    // Next hydrates the prerendered (default-locale) <title> and description after this effect and
    // puts the server text back, so keep re-applying the localized values while this page is mounted.
    const { title, description } = getMessages(lang).meta;
    const apply = () => {
      if (document.title !== title) document.title = title;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && meta.getAttribute("content") !== description) meta.setAttribute("content", description);
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true });
    return () => observer.disconnect();
  }, [lang]);

  const messages = getMessages(lang);

  return (
    <>
      <Navbar lang={lang} messages={messages.navbar} />
      <main className="pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <Hero messages={messages.hero} />
        <About messages={messages.about} />
        <Projects messages={messages.projects} />
        <TechStack heading={messages.techStack.heading} />
        <Contact messages={messages.contact} />
      </main>
      <Footer messages={messages.footer} />
      <BottomNavBar lang={lang} messages={messages.bottomNav} />
    </>
  );
}
