"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiJson } from "@/lib/api";
import type { SafeUser } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await apiJson<{ user: SafeUser }>("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, remember }),
      });
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка входа");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="text-2xl font-semibold text-neutral-900">Вход</h1>
      <form onSubmit={(e) => void submit(e)} className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6 text-neutral-900 shadow-sm">
        {error && (
          <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>
        )}
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-900">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
            autoComplete="email"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-900">Пароль</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900"
            autoComplete="current-password"
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-neutral-800">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          Запомнить меня (длинная сессия в браузере)
        </label>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-neutral-900 py-2.5 font-medium text-white disabled:opacity-50"
        >
          {busy ? "Вход…" : "Войти"}
        </button>
      </form>
      <p className="text-center text-sm text-neutral-700">
        Нет аккаунта?{" "}
        <Link href="/register" className="text-blue-700 hover:underline">
          Регистрация
        </Link>
      </p>
    </div>
  );
}
