import type { Summary } from '../types';

export default function SummaryPanel({ summary }: { summary: Summary }) {
  if (!summary?.sentences?.length) return null;

  // helper to strip HTML tags
  function clean(text: string) {
    return text.replace(/<[^>]+>/g, "");
  }

  return (
    <div className="rounded-2xl border p-4 space-y-3">
      <div className="text-sm text-gray-500">Summary ({summary.provider})</div>
      <ul className="list-disc pl-5 space-y-2">
        {summary.sentences.map((s, i) => (
          <li key={i}>{clean(s)}</li>
        ))}
      </ul>
    </div>
  );
}
