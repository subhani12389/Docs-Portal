"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const locales = ["en", "es", "fr", "de"];

  const segments = pathname.split("/");
  const currentLocale = segments[1];

  return (
    <div data-testid="language-switcher">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={pathname.replace(`/${currentLocale}`, `/${locale}`)}
          className="mr-2 underline"
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}