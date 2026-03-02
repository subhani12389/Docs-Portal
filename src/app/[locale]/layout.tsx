import Sidebar from "@/components/Sidebar";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import VersionSelector from "@/components/VersionSelector";
import ThemeToggle from "@/components/ThemeToggle";
import Search from "@/components/Search";
import { getAllDocsContent } from "@/lib/searchIndex";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; version?: string }>;
}) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;

  // ✅ Load markdown content server-side
  const documents = getAllDocsContent();

  return (
    <div className="flex w-full">
      <Sidebar locale={locale} version={resolvedParams.version || "v1"} />

      <main className="flex-1 p-6">
        <header className="flex flex-wrap gap-4 items-center justify-between mb-6">
          <LanguageSwitcher />
          <VersionSelector />
          <Search documents={documents} /> {/* ✅ Now search works */}
          <ThemeToggle />
        </header>

        {children}
      </main>
    </div>
  );
}