import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: {
    default: "Моменториум — фото с мероприятия в одной ленте",
    template: "%s — Моменториум",
  },
  description:
    "Сервис для свадеб и событий: гости снимают в браузере по QR или ссылке, общая галерея открывается с выбранной задержкой.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-surface text-foreground antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
