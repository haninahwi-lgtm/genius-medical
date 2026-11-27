
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isArabic =
    pathname === "/ar" || pathname.startsWith("/ar/");

  const localePrefix = isArabic ? "/ar" : "";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // English and Arabic navigation labels
  const labels = isArabic
    ? {
        home: "الرئيسية",
        products: "المنتجات",
        about: "من نحن",
        contact: "اتصل بنا",
        getInTouch: "تواصل معنا",
        language: "English",
        announcement:
          "الموقع قيد التطوير — نعمل حالياً على استكمال بعض الخدمات. شكراً لصبركم.",
        menuLabel: "فتح قائمة التنقل",
      }
    : {
        home: "Home",
        products: "Products",
        about: "About",
        contact: "Contact",
        getInTouch: "Get in Touch",
        language: "العربية",
        announcement:
          "Website Under Development — Some features are still being completed. Thank you for your patience.",
        menuLabel: "Toggle navigation menu",
      };

  // Preserve the current page when switching languages
  const englishPath = isArabic
    ? pathname.replace(/^\/ar(?=\/|$)/, "") || "/"
    : pathname;

  const arabicPath =
    englishPath === "/" ? "/ar" : `/ar${englishPath}`;

  const languagePath = isArabic ? englishPath : arabicPath;

  const navLinks = [
    {
      href: `${localePrefix}/`,
      label: labels.home,
    },
    {
      href: `${localePrefix}/products`,
      label: labels.products,
    },
    {
      href: `${localePrefix}/about`,
      label: labels.about,
    },
    {
      href: `${localePrefix}/contact`,
      label: labels.contact,
    },
  ];

  return (
    <header
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed left-0 right-0 top-0 z-50 bg-white shadow-md"
    >
      {/* Website Under Development Notice */}
      <div className="bg-purple-700 px-4 py-2 text-center text-sm font-medium text-white">
        🚧 {labels.announcement}
      </div>

      {/* Main Header */}
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-3 sm:h-28 sm:px-8">

        {/* Logo + Company Name */}
        <Link
          href={`${localePrefix}/`}
          dir="ltr"
          className="flex min-w-0 items-center gap-2 sm:gap-4"
          onClick={closeMenu}
        >
          <Image
            src="/images/logo.png"
            alt="Genius Medical Logo"
            width={90}
            height={90}
            priority
            className="h-14 w-14 shrink-0 sm:h-[90px] sm:w-[90px]"
          />

          <div className="min-w-0">
            <h1 className="whitespace-nowrap text-lg font-bold leading-tight text-purple-700 sm:text-2xl">
              Genius Medical
            </h1>

            <p
              dir="rtl"
              className="whitespace-nowrap text-lg font-bold leading-tight text-pink-600 sm:text-3xl"
            >
              العبقرية الطبية
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 font-medium text-gray-700 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-purple-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">

          {/* Language Switcher */}
          <Link
            href={languagePath}
            onClick={closeMenu}
            className="whitespace-nowrap rounded-lg border border-purple-700 px-2 py-2 text-sm text-purple-700 transition hover:bg-purple-700 hover:text-white sm:px-4 sm:text-base"
          >
            {labels.language}
          </Link>

          {/* Get in Touch */}
          <Link
            href={`${localePrefix}/contact`}
            className="hidden whitespace-nowrap rounded-lg bg-purple-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-800 sm:inline-block"
          >
            {labels.getInTouch}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 text-2xl text-purple-700 md:hidden"
            aria-label={labels.menuLabel}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-gray-200 bg-white shadow-lg md:hidden">
          <div className="flex flex-col px-6 py-4">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-gray-100 py-3 font-medium text-gray-700 transition hover:text-purple-700"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href={`${localePrefix}/contact`}
              onClick={closeMenu}
              className="mt-3 rounded-xl bg-purple-700 py-3 text-center font-semibold text-white transition hover:bg-purple-800"
            >
              {labels.getInTouch}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
