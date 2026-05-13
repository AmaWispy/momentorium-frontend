"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SiteNav } from "@/components/SiteNav";
import type { SafeUser } from "@/lib/types";
import { apiJson } from "@/lib/api";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SafeUser | null | undefined>(undefined);

  const refreshUser = useCallback(async () => {
    try {
      const data = await apiJson<{ user: SafeUser | null }>("/user");
      setUser(data.user);
    } catch {
      setUser(null);
    }
  }, []);

  const pathname = usePathname();

  useEffect(() => {
    queueMicrotask(() => {
      void refreshUser();
    });
  }, [pathname, refreshUser]);

  async function logout() {
    try {
      await apiJson("/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  }

  if (user === undefined) {
    return (
      <div className="flex min-h-screen flex-col">
        <div className="flex flex-1 items-center justify-center text-sm text-muted">
          Загрузка…
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav user={user} onLogout={() => void logout()} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
    </div>
  );
}
