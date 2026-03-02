"use client";

import Link from "next/link";

export default function Sidebar({
  locale,
  version,
}: {
  locale: string;
  version: string;
}) {
  return (
    <aside
      data-testid="sidebar"
      className="w-64 bg-gray-100 dark:bg-gray-800 p-4 min-h-screen"
    >
      <h2 className="font-bold mb-4">Documentation</h2>

      <nav className="flex flex-col gap-2">
        <Link
          data-testid="sidebar-nav-link-introduction"
          href={`/${locale}/docs/${version}/introduction`}
          className="hover:underline"
        >
          Introduction
        </Link>
      </nav>
    </aside>
  );
}