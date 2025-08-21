import { useMemo, useState } from 'react';
import type { SavedItem } from '../types';

type Props = {
  items: SavedItem[];
  remove: (id: string) => void;
  update: (id: string, patch: Partial<SavedItem>) => void;
  categories: string[];
};

export default function ReadingList({ items, remove, update, categories }: Props) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [status, setStatus] = useState<'all' | 'wishlist' | 'reading' | 'done'>('all');

  const filtered = useMemo(() => {
    return items.filter(i => {
      const matchQ = !q || `${i.title} ${i.source} ${i.summary}`.toLowerCase().includes(q.toLowerCase());
      const matchCat = cat === 'All' || i.category === cat;
      const matchStatus = status === 'all' || i.status === status;
      return matchQ && matchCat && matchStatus;
    });
  }, [items, q, cat, status]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 items-center">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search…" className="border rounded-lg px-3 py-2" />
        <select value={cat} onChange={e => setCat(e.target.value)} className="border rounded-lg px-3 py-2">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={status} onChange={e => setStatus(e.target.value as any)} className="border rounded-lg px-3 py-2">
          <option value="all">All</option>
          <option value="wishlist">Wishlist</option>
          <option value="reading">Reading</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div className="grid gap-3">
        {filtered.map(item => (
          <div key={item.id} className="rounded-2xl border p-4 grid grid-cols-1 md:grid-cols-[120px,1fr,auto] gap-3">
            {item.image ? (
              <img src={item.image} className="w-full h-28 object-cover rounded-xl" />
            ) : (
              <div className="w-full h-28 bg-gray-100 rounded-xl" />
            )}

            <div className="space-y-2">
              <a href={item.url} target="_blank" className="font-semibold hover:underline" rel="noreferrer">{item.title || item.url}</a>
              <div className="text-xs text-gray-500">{item.source} • {item.author || ''}</div>
              {item.summary && <p className="text-sm line-clamp-3">{item.summary}</p>}
              <div className="flex gap-2">
                <select value={item.category} onChange={e => update(item.id, { category: e.target.value })} className="border rounded-md px-2 py-1 text-sm">
                  {['Book','Article','Research','Podcast','Other'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={item.status} onChange={e => update(item.id, { status: e.target.value as any })} className="border rounded-md px-2 py-1 text-sm">
                  <option value="wishlist">Wishlist</option>
                  <option value="reading">Reading</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>

            <div className="flex md:flex-col gap-2 self-start">
              <button onClick={() => remove(item.id)} className="px-3 py-2 rounded-md border">Delete</button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-sm text-gray-500">No items yet. Add something above!</div>
        )}
      </div>
    </div>
  );
}
