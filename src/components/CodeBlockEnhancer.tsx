"use client";

import { useEffect } from "react";

export default function CodeBlockEnhancer() {
  useEffect(() => {
    const blocks = document.querySelectorAll("pre");

    blocks.forEach((block) => {
      // Prevent duplicate button
      if (block.querySelector("button")) return;

      block.setAttribute("data-testid", "code-block");

      const button = document.createElement("button");
      button.innerText = "Copy";
      button.setAttribute("data-testid", "copy-code-button");
      button.className =
        "bg-gray-300 dark:bg-gray-700 px-2 py-1 text-xs rounded mb-2";

      button.onclick = () => {
        const code = block.querySelector("code");
        if (code) {
          navigator.clipboard.writeText(code.textContent || "");
          button.innerText = "Copied!";
          setTimeout(() => (button.innerText = "Copy"), 1500);
        }
      };

      block.prepend(button);
    });
  }, []);

  return null;
}