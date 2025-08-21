import { useEffect, useMemo, useState } from 'react';
import type { SavedItem } from '../types';

const KEY = 'readingList.v1';

export function useReadingList() {
  const [items, setItems] = useState<SavedItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  function add(item: SavedItem) {
    setItems(prev => [item, ...prev]);
  }
  function remove(id: string) { setItems(prev => prev.filter(i => i.id !== id)); }
  function update(id: string, patch: Partial<SavedItem>) {
    setItems(prev => prev.map(i => (i.id === id ? { ...i, ...patch } : i)));
  }

  const categories = useMemo(() => {
    const set = new Set(items.map(i => i.category));
    return ['All', ...Array.from(set).filter(Boolean)];
  }, [items]);

  return { items, add, remove, update, categories };
}
