import { useState } from 'react';

export default function UrlForm({ onSubmit }: { onSubmit: (url: string) => void }) {
  const [url, setUrl] = useState('');
  const valid = /^https?:\/\//i.test(url);

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (valid) onSubmit(url.trim()); }}
      className="flex flex-col gap-3 md:flex-row md:items-center w-full"
    >
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Paste an article or book page URL…"
        className="flex-1 rounded-xl border px-4 py-3 outline-none focus:ring-2"
      />
      <button
        type="submit"
        disabled={!valid}
        className="rounded-xl px-5 py-3 bg-black text-white disabled:opacity-40"
      >
        Fetch & Summarize
      </button>
    </form>
  );
}
