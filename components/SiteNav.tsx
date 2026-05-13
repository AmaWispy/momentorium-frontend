"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={
        active ? "font-medium text-accent" : "text-muted transition hover:text-accent"
      }
    >
      {children}
    </Link>
  );
}

export function SiteNav({
  user,
  onLogout,
}: {
  user: { name: string } | null;
  onLogout?: () => void;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface-elevated/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/" className="shrink-0 font-semibold tracking-tight text-foreground">
            Моменториум
          </Link>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm" aria-label="Основное меню">
            <NavLink href="/">Главная</NavLink>
            <NavLink href="/faq">FAQ</NavLink>
            {user ? <NavLink href="/dashboard">Кабинет</NavLink> : null}
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
          {user ? (
            <>
              <span
                className="hidden max-w-[12rem] truncate text-sm text-muted sm:inline"
                title={user.name}
              >
                {user.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="text-sm text-muted transition hover:text-accent"
              >
                Выход
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-3 py-2 text-sm font-medium text-muted transition hover:bg-surface hover:text-accent"
              >
                Вход
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-accent px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-accent-hover"
              >
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
