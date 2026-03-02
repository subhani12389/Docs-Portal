"use client";

import { useState } from "react";
import { Index } from "flexsearch";

interface Doc {
  id: string;
  content: string;
  url: string;
}

export default function Search({ documents }: { documents: Doc[] }) {
  const index = new Index({ tokenize: "forward" });

  documents.forEach((doc, i) => {
    index.add(i, doc.content);
  });

  const [results, setResults] = useState<number[]>([]);
  const [query, setQuery] = useState("");

  const handleSearch = (value: string) => {
    setQuery(value);
    const res = index.search(value) as number[];
    setResults(res);
  };

  return (
    <div>
      <input
        data-testid="search-input"
        className="border p-1"
        placeholder="Search..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
      />

      {query && results.length === 0 && (
        <div data-testid="search-no-results">No results</div>
      )}

      {results.length > 0 && (
        <div data-testid="search-results" className="mt-2">
          {results.map((i) => (
            <div key={i}>
              <a href={documents[i].url} className="underline">
                {documents[i].url}
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}