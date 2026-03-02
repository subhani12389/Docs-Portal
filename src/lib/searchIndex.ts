import fs from "fs";
import path from "path";

export function getAllDocsContent() {
  const docsDir = path.join(process.cwd(), "_docs");
  const versions = fs.readdirSync(docsDir);

  const documents: { id: string; content: string; url: string }[] = [];

  versions.forEach((version) => {
    const versionPath = path.join(docsDir, version);
    const locales = fs.readdirSync(versionPath);

    locales.forEach((locale) => {
      const localePath = path.join(versionPath, locale);
      const files = fs.readdirSync(localePath);

      files.forEach((file) => {
        const filePath = path.join(localePath, file);
        const content = fs.readFileSync(filePath, "utf-8");

        documents.push({
          id: `${locale}-${version}-${file}`,
          content,
          url: `/${locale}/docs/${version}/${file.replace(".md", "")}`,
        });
      });
    });
  });

  return documents;
}