import type { Preview } from '../types';

export default function PreviewCard({ preview }: { preview: Preview }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[160px,1fr] gap-4 rounded-2xl border p-4">
      {preview.image ? (
        <img src={preview.image} alt="" className="w-full h-40 md:h-full object-cover rounded-xl" />
      ) : (
        <div className="w-full h-40 md:h-full bg-gray-100 rounded-xl" />
      )}
      <div className="space-y-2">
        <a href={preview.sourceUrl} target="_blank" className="text-xl font-semibold hover:underline" rel="noreferrer">
          {preview.title || preview.sourceUrl}
        </a>
        <p className="text-sm text-gray-600">{preview.description}</p>
        <div className="text-xs text-gray-500 flex gap-3">
          {preview.publisher && <span>{preview.publisher}</span>}
          {preview.author && <span>• {preview.author}</span>}
          {preview.date && <span>• {new Date(preview.date).toDateString()}</span>}
        </div>
      </div>
    </div>
  );
}
