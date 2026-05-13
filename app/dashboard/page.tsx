"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiJson } from "@/lib/api";
import type { EventSummary } from "@/lib/types";

export default function DashboardPage() {
  const router = useRouter();
  const [events, setEvents] = useState<EventSummary[]>([]);

  useEffect(() => {
    void (async () => {
      try {
        const data = await apiJson<{ events: EventSummary[] }>("/my/events");
        setEvents(data.events);
      } catch {
        router.replace("/login");
      }
    })();
  }, [router]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Мои мероприятия</h1>
        <Link
          href="/dashboard/events/new"
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
        >
          Новое мероприятие
        </Link>
      </div>
      {events.length === 0 ? (
        <p className="text-neutral-600">
          Пока нет мероприятий. Создайте первое — гости смогут зайти по ссылке или коду.
        </p>
      ) : (
        <ul className="space-y-4">
          {events.map((e) => (
            <li
              key={e.id}
              className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-medium">{e.name}</h2>
                  <p className="mt-1 text-sm text-neutral-600">
                    Код доступа:{" "}
                    <span className="font-mono font-semibold">{e.access_code}</span>
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    Галерея открывается:{" "}
                    {new Date(e.gallery_unlock_at).toLocaleString()} ({e.gallery_unlocked ? "открыта" : "ожидание"})
                  </p>
                  <p className="mt-2 text-xs break-all text-neutral-500">
                    Ссылка для гостей: {e.share_url}
                  </p>
                </div>
                <Link
                  href={`/e/${e.slug}`}
                  className="shrink-0 rounded-lg border border-neutral-300 px-3 py-1.5 text-sm hover:bg-neutral-50"
                >
                  Открыть
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
