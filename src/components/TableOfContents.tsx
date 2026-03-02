"use client";

import { useEffect, useState } from "react";

interface Heading {
  id: string;
  text: string;
}

export default function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll("h1, h2, h3")
    ) as HTMLHeadingElement[];

    const mapped = elements
      .filter((el) => el.id && el.innerText.trim() !== "")
      .map((el) => ({
        id: el.id,
        text: el.innerText,
      }));

    setHeadings(mapped);
      if (mapped.length > 0) {
  setActiveId(mapped[0].id);
}
    const observer = new IntersectionObserver(
  (entries) => {
    const visibleHeadings = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (visibleHeadings.length > 0) {
      setActiveId(visibleHeadings[0].target.id);
    }
  },
  {
    rootMargin: "0px 0px -70% 0px",
    threshold: 0.1,
  }
);

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      data-testid="table-of-contents"
      className="w-64 p-4 border-l hidden lg:block"
    >
      <h3 className="font-bold mb-2">On this page</h3>

      <ul className="space-y-1">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              data-testid={`toc-link-${heading.id}`}
              data-active={activeId === heading.id ? "true" : "false"}
              className={
                activeId === heading.id
                  ? "font-bold text-blue-600"
                  : "text-gray-600"
              }
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}