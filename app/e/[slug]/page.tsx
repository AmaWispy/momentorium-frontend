"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { EventCamera } from "@/components/EventCamera";
import { EventGallery } from "@/components/EventGallery";
import { apiJson } from "@/lib/api";
import type { EventPublic } from "@/lib/types";

export default function EventGuestPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const [event, setEvent] = useState<EventPublic | null>(null);
  const [joinCode, setJoinCode] = useState("");
  const [joinError, setJoinError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [galleryKey, setGalleryKey] = useState(0);

  const loadEvent = useCallback(async () => {
    const data = await apiJson<{ event: EventPublic }>(`/events/${slug}`);
    setEvent(data.event);
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    void (async () => {
      try {
        await loadEvent();
      } catch {
        setEvent(null);
      }
    })();
  }, [slug, loadEvent]);

  async function join(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setJoinError(null);
    try {
      await apiJson(`/events/${slug}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access_code: joinCode }),
      });
      await loadEvent();
      setJoinCode("");
    } catch (err) {
      setJoinError(err instanceof Error ? err.message : "Неверный код");
    } finally {
      setBusy(false);
    }
  }

  const canUse =
    event && (event.is_owner || event.has_guest_access);

  const bumpGallery = () => setGalleryKey((k) => k + 1);

  if (!slug) {
    return null;
  }

  if (!event) {
    return <p className="text-neutral-600">Загрузка или мероприятие не найдено.</p>;
  }

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm text-neutral-500">
          <Link href="/" className="hover:underline">
            На главную
          </Link>
        </p>
        <h1 className="mt-2 text-2xl font-semibold">{event.name}</h1>
        <p className="mt-2 text-sm text-neutral-600">
          Галерея для всех гостей с:{" "}
          <strong>{new Date(event.gallery_unlock_at).toLocaleString()}</strong>
          {event.gallery_unlocked ? " (уже открыта)" : ""}
        </p>
        {event.is_owner && event.access_code_hint && (
          <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-900">
            Вы организатор. Код для гостей:{" "}
            <span className="font-mono font-bold">{event.access_code_hint}</span>
          </p>
        )}
      </div>

      {!canUse && (
        <section className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="font-medium">Вход для гостей</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Введите цифровой код, который показал организатор.
          </p>
          <form onSubmit={(e) => void join(e)} className="mt-4 flex flex-wrap gap-3">
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={8}
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              placeholder="Код"
              className="rounded-lg border border-neutral-300 px-3 py-2 font-mono"
            />
            <button
              type="submit"
              disabled={busy}
              className="rounded-lg bg-neutral-900 px-4 py-2 text-white disabled:opacity-50"
            >
              Войти
            </button>
          </form>
          {joinError && <p className="mt-2 text-sm text-red-700">{joinError}</p>}
        </section>
      )}

      {canUse && (
        <>
          <section className="space-y-3">
            <h2 className="text-lg font-medium">Камера</h2>
            <EventCamera slug={slug} canUpload onUploaded={bumpGallery} />
          </section>
          <section className="space-y-3">
            <h2 className="text-lg font-medium">Галерея</h2>
            <EventGallery key={galleryKey} slug={slug} />
          </section>
        </>
      )}
    </div>
  );
}
