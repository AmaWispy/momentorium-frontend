import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Частые вопросы",
  description:
    "Что такое сервис, как гости подключаются по QR и коду, когда открывается галерея, камера и PWA, хранение данных и роли.",
};

const faqItems: { q: string; a: string }[] = [
  {
    q: "Что такое Моменториум?",
    a: "Это сервис для мероприятий: организатор создаёт событие, а гости загружают фото в общую ленту через браузер — без установки отдельного приложения. Галерея может открываться с задержкой после окончания съёмки.",
  },
  {
    q: "Как гости попадают на страницу мероприятия?",
    a: "Обычно вы делитесь короткой ссылкой, показываете QR-код или называете код доступа (если он включён). Гость открывает страницу на телефоне и сразу может снимать или выбирать кадр из галереи — в зависимости от этапа события.",
  },
  {
    q: "Когда открывается общая галерея?",
    a: "Время настраивается при создании мероприятия: часто используют задержку вроде 12–14 часов после начала или после окончания, чтобы кадры не «светились» в реальном времени. Точные правила зависят от ваших настроек.",
  },
  {
    q: "Нужна ли камера в приложении?",
    a: "Нет отдельного приложения: используется камера браузера (getUserMedia). На многих телефонах страницу можно добавить на главный экран (PWA) для быстрого доступа — это по желанию гостя.",
  },
  {
    q: "Что с данными и хранением фото?",
    a: "Файлы хранятся на стороне сервиса в рамках вашего мероприятия. Рекомендуем ознакомиться с политикой конфиденциальности и условиями хостинга в актуальной версии продукта — здесь даны лишь общие ориентиры.",
  },
  {
    q: "В чём разница между администратором и организатором?",
    a: "В типичной схеме организатор создаёт мероприятие и управляет доступом и настройками. Под «администратором» иногда имеют в виду владельца аккаунта или роль с расширенными правами — в интерфейсе кабинета смотрите фактические названия ролей.",
  },
  {
    q: "Можно ли использовать без интернета?",
    a: "Для загрузки и просмотра ленты нужен доступ в интернет. Оффлайн-съёмка без синхронизации в сервис не подставляется в общую галерею автоматически.",
  },
];

export default function FaqPage() {
  return (
    <div className="space-y-10 pb-8">
      <div className="space-y-4 border-b border-border pb-10">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">Помощь</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Частые вопросы
        </h1>
        <p className="max-w-2xl text-lg text-muted">
          Кратко о том, как устроен сервис для гостей и организаторов. Если чего-то не хватает —
          напишите в поддержку из кабинета (когда появится).
        </p>
        <Link href="/" className="inline-flex text-sm font-medium text-accent underline-offset-4 hover:underline">
          ← На главную
        </Link>
      </div>

      <div className="space-y-3">
        {faqItems.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border border-border bg-surface-elevated px-5 py-1 shadow-sm transition open:border-accent-soft/50 open:shadow-md"
          >
            <summary className="cursor-pointer list-none py-4 pr-2 font-medium text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                <span>{item.q}</span>
                <span
                  className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted transition group-open:rotate-45 group-open:border-accent-soft group-open:text-accent"
                  aria-hidden
                >
                  +
                </span>
              </span>
            </summary>
            <div className="border-t border-border/80 pb-4 pt-1">
              <p className="text-sm leading-relaxed text-muted">{item.a}</p>
            </div>
          </details>
        ))}
      </div>

      <section className="rounded-2xl border border-border bg-gradient-to-br from-surface-elevated to-surface px-6 py-8 sm:px-8">
        <h2 className="text-lg font-semibold text-foreground">Готовы попробовать?</h2>
        <p className="mt-2 text-sm text-muted">Создайте аккаунт или войдите и добавьте первое мероприятие.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/register"
            className="inline-flex rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Регистрация
          </Link>
          <Link
            href="/login"
            className="inline-flex rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent-soft"
          >
            Вход
          </Link>
        </div>
      </section>
    </div>
  );
}
