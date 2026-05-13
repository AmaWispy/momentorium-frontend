"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiJson } from "@/lib/api";

export default function NewEventPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [unlockAfterHours, setUnlockAfterHours] = useState(14);
  const [startsAt, setStartsAt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const body: Record<string, unknown> = {
        name,
        unlock_after_hours: unlockAfterHours,
      };
      if (startsAt) {
        body.starts_at = new Date(startsAt).toISOString();
      }
      const res = await apiJson<{ event: { slug: string } }>("/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      router.push(`/e/${res.event.slug}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось создать");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="flex items-center gap-3 text-sm">
        <Link href="/dashboard" className="text-blue-700 hover:underline">
          ← Назад
        </Link>
      </div>
      <h1 className="text-2xl font-semibold text-neutral-900">Новое мероприятие</h1>
      <form onSubmit={(e) => void submit(e)} className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6 text-neutral-900 shadow-sm">
        {error && (
          <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>
        )}
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-900">Название</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
            placeholder="Свадьба Анны и Петра"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-900">
            Через сколько часов открыть общую галерею
          </label>
          <input
            type="number"
            min={1}
            max={168}
            value={unlockAfterHours}
            onChange={(e) => setUnlockAfterHours(Number(e.target.value))}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900"
          />
          <p className="mt-1 text-xs text-neutral-700">
            Отсчёт от момента создания мероприятия (можно 12–14 часов).
          </p>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-900">Начало мероприятия (необязательно)</label>
          <input
            type="datetime-local"
            value={startsAt}
            onChange={(e) => setStartsAt(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-neutral-900 py-2.5 font-medium text-white disabled:opacity-50"
        >
          {busy ? "Создание…" : "Создать"}
        </button>
      </form>
    </div>
  );
}
