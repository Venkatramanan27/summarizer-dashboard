import { useState } from 'react';
import UrlForm from './components/UrlForm';
import PreviewCard from './components/PreviewCard';
import SummaryPanel from './components/SummaryPanel';
import ReadingList from './components/ReadingList';
import { ingest } from './lib/api';
import type { IngestResponse, SavedItem } from './types';
import { useReadingList } from './store/useReadingList';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IngestResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { items, add, remove, update, categories } = useReadingList();

  async function handleSubmit(url: string) {
    setLoading(true); setError(null);
    try {
      const data = await ingest(url);
      setResult(data);
    } catch (e: any) {
      setError(e?.message || 'Failed to fetch');
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  function saveToList(category = 'Article') {
    if (!result) return;
    const { preview, summary, url } = result;
    const item: SavedItem = {
      id: crypto.randomUUID(),
      url,
      title: preview.title || url,
      source: preview.publisher || new URL(url).hostname,
      image: preview.image,
      author: preview.author,
      date: preview.date,
      summary: summary?.sentences?.join(' ') || '',
      category,
      status: 'wishlist',
      createdAt: Date.now()
    };
    add(item);
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Book/Article Summarizer</h1>
      </header>

      <main className="max-w-5xl mx-auto px-4 pb-20 space-y-6">
        <section className="rounded-2xl border p-4">
          <UrlForm onSubmit={handleSubmit} />
          {loading && <div className="mt-4 text-sm">Summarizing…</div>}
          {error && <div className="mt-4 text-sm text-red-600">{error}</div>}
        </section>

        {result && (
          <section className="space-y-4">
            <PreviewCard preview={result.preview} />
            <SummaryPanel summary={result.summary} />
            <div className="flex gap-2">
              <button onClick={() => saveToList('Article')} className="px-4 py-2 rounded-xl border">Save as Article</button>
              <button onClick={() => saveToList('Book')} className="px-4 py-2 rounded-xl border">Save as Book</button>
              <button onClick={() => saveToList('Research')} className="px-4 py-2 rounded-xl border">Save as Research</button>
            </div>
          </section>
        )}

        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Reading List</h2>
          <p className="text-sm text-gray-500">Saved items with categories, search & status.</p>
          <ReadingList items={items} remove={remove} update={update} categories={categories} />
        </section>
      </main>
    </div>
  );
}
