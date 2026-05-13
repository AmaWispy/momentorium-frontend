"use client";

import { useEffect, useState } from "react";
import type { PhotoItem } from "@/lib/types";
import { apiJson } from "@/lib/api";

type Props = {
  slug: string;
};

export function EventGallery({ slug }: Props) {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [locked, setLocked] = useState(false);
  const [unlockAt, setUnlockAt] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      await Promise.resolve();
      if (cancelled) return;
      setLoading(true);
      try {
        const data = await apiJson<{
          photos: PhotoItem[];
          gallery_locked: boolean;
          gallery_unlock_at: string;
        }>(`/events/${slug}/photos`);
        if (cancelled) return;
        setPhotos(data.photos);
        setLocked(data.gallery_locked);
        setUnlockAt(data.gallery_unlock_at);
        setError(null);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Не удалось загрузить галерею");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return <p className="text-sm text-neutral-600">Загрузка галереи…</p>;
  }

  if (error) {
    return <p className="text-sm text-red-700">{error}</p>;
  }

  if (locked) {
    const when = unlockAt ? new Date(unlockAt).toLocaleString() : "";
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        Галерея откроется после времени разблокировки: <strong>{when}</strong>
      </div>
    );
  }

  if (photos.length === 0) {
    return <p className="text-sm text-neutral-600">Пока нет фотографий.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {photos.map((p) => (
        <a
          key={p.id}
          href={p.url}
          target="_blank"
          rel="noreferrer"
          className="relative aspect-square overflow-hidden rounded-lg bg-neutral-100"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.thumbnail_url || p.url} alt="" className="h-full w-full object-cover" />
        </a>
      ))}
    </div>
  );
}
