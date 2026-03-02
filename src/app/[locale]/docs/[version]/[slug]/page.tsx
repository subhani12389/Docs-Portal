import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";

export const revalidate = 60;

export async function generateStaticParams() {
  const versions = ["v1", "v2"];
  const locales = ["en", "es", "fr", "de"];

  const paths = [];

  for (const version of versions) {
    for (const locale of locales) {
      const dir = path.join(process.cwd(), "_docs", version, locale);

      if (!fs.existsSync(dir)) continue;

      const files = fs.readdirSync(dir);

      for (const file of files) {
        if (!file.endsWith(".md")) continue;

        paths.push({
          locale,
          version,
          slug: file.replace(".md", ""),
        });
      }
    }
  }

  return paths;
}

export default async function DocPage(props: any) {
  const { locale, version, slug } = await props.params;

  const filePath = path.join(
    process.cwd(),
    "_docs",
    version,
    locale,
    `${slug}.md`
  );

  if (!fs.existsSync(filePath)) {
    return <div>Document not found</div>;
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { content } = matter(fileContent);

  const processed = await remark()
    .use(gfm)
    .use(html)
    .process(content);

  const htmlContent = processed.toString();

  // ✅ Add safe IDs to headings
  const htmlWithIds = htmlContent.replace(
    /<h([1-3])>(.*?)<\/h\1>/g,
    (match, level, text) => {
      const baseSlug = text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      const slugId =
        baseSlug || `heading-${Math.random().toString(36).slice(2, 8)}`;

      return `<h${level} id="${slugId}">${text}</h${level}>`;
    }
  );

  // ✅ Inject Copy Button correctly
  const enhancedHtml = htmlWithIds.replace(
    /<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g,
    (match, codeContent) => {
      return `
        <pre data-testid="code-block" style="position:relative;">
          <button
            data-testid="copy-code-button"
            onclick="navigator.clipboard.writeText(this.nextElementSibling.innerText); this.innerText='Copied!'; setTimeout(()=>this.innerText='Copy',1500);"
            style="position:absolute;top:6px;right:6px;background:#ddd;padding:4px 8px;font-size:12px;cursor:pointer;border:none;border-radius:4px;"
          >
            Copy
          </button>
          <code>${codeContent}</code>
        </pre>
      `;
    }
  );

  return (
    <div
      data-testid="doc-content"
      dangerouslySetInnerHTML={{ __html: enhancedHtml }}
    />
  );
}