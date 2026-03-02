"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function VersionSelector() {
  const pathname = usePathname();
  const segments = pathname.split("/");

  const locale = segments[1];
  const currentVersion = segments[3];
  const slug = segments[4];

  return (
    <div className="flex gap-2 items-center">
      <span data-testid="version-selector" className="font-bold">
        Versions:
      </span>

      <Link
        data-testid="version-option-v1"
        href={`/${locale}/docs/v1/${slug}`}
        className={currentVersion === "v1" ? "underline font-bold" : ""}
      >
        v1
      </Link>

      <Link
        data-testid="version-option-v2"
        href={`/${locale}/docs/v2/${slug}`}
        className={currentVersion === "v2" ? "underline font-bold" : ""}
      >
        v2
      </Link>
    </div>
  );
}