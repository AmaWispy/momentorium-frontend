import Link from "next/link";

function IconCamera({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7a2 2 0 0 1 2-2h1.5l1-1.5h5l1 1.5H16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="3.25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconQr({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 4h7v7H4V4Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 4h7v7h-7V4Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 13h7v7H4v-7Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M17 17h3v3h-3v-3Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 13h3v3h-3v-3Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 17h2v2h-2v-2Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconGallery({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="m3 15 4.5-4.5a1.5 1.5 0 0 1 2.1 0L14 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="15.5" cy="9.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconClock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const features = [
  {
    title: "Гости без приложения",
    body: "Достаточно ссылки, QR или кода доступа — снимают в браузере на телефоне.",
    Icon: IconQr,
  },
  {
    title: "Камера в одном касании",
    body: "Съёмка и загрузка прямо со страницы мероприятия, без лишних шагов.",
    Icon: IconCamera,
  },
  {
    title: "Общая галерея позже",
    body: "Открытие галереи после задержки (например, 12–14 часов) — чтобы сохранить интригу.",
    Icon: IconClock,
  },
  {
    title: "Один поток кадров",
    body: "Все гости видят одну ленту фото — удобно для свадеб, корпоративов и вечеринок.",
    Icon: IconGallery,
  },
];

const steps = [
  {
    n: "1",
    title: "Создайте мероприятие",
    text: "Зарегистрируйтесь и добавьте событие в личном кабинете.",
  },
  {
    n: "2",
    title: "Поделитесь доступом",
    text: "Отправьте гостям QR, ссылку или код — как вам удобнее.",
  },
  {
    n: "3",
    title: "Гости снимают",
    text: "Фото попадают в общий поток; при желании можно добавить на экран «Домой» (PWA).",
  },
  {
    n: "4",
    title: "Откройте галерею",
    text: "После выбранной задержки лента становится видна всем участникам.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20 pb-16">
      <section
        className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden bg-gradient-to-br from-[var(--hero-a)] via-[var(--hero-b)] to-[var(--hero-c)] px-4 pb-16 pt-12 sm:pb-24 sm:pt-16"
        aria-labelledby="hero-heading"
      >
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent-soft/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Свадьбы · вечеринки · корпоративы
          </p>
          <h1
            id="hero-heading"
            className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]"
          >
            Общая фотолента мероприятия — без хаоса в чатах
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Организатор создаёт событие и делится доступом. Гости снимают в браузере, а общая
            галерея открывается ровно тогда, когда вы решите.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-2xl bg-accent px-7 py-3.5 text-center text-base font-medium text-white shadow-sm transition hover:bg-accent-hover"
            >
              Создать аккаунт
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-2xl border border-border bg-surface-elevated/80 px-7 py-3.5 text-center text-base font-medium text-foreground shadow-sm backdrop-blur transition hover:border-accent-soft hover:text-accent"
            >
              Войти
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-center text-base font-medium text-accent underline-offset-4 hover:underline"
            >
              Личный кабинет
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="features-heading" className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 id="features-heading" className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Всё нужное — в одном месте
          </h2>
          <p className="text-muted">
            Без сиреневых «магических» градиентов — только понятный сценарий для гостей и спокойный
            визуальный стиль под событие.
          </p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, body, Icon }) => (
            <li
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm transition hover:border-accent-soft/60 hover:shadow-md"
            >
              <Icon className="h-9 w-9 shrink-0 text-accent" />
              <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="rounded-3xl border border-border bg-surface-elevated px-5 py-12 sm:px-10 sm:py-14"
        aria-labelledby="how-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="how-heading" className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Как это работает
          </h2>
          <p className="mt-3 text-muted">Четыре шага от идеи до общей галереи.</p>
        </div>
        <div className="relative mx-auto mt-12 max-w-5xl">
          <div
            className="pointer-events-none absolute left-4 right-4 top-8 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden
          />
          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((s) => (
            <li key={s.n} className="relative flex flex-col items-center text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent-soft bg-surface text-lg font-semibold text-accent">
                {s.n}
              </span>
              <h3 className="mt-4 font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="trust-heading" className="space-y-8">
        <h2 id="trust-heading" className="sr-only">
          В цифрах и фактах
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-dashed border-border bg-surface-elevated/60 px-6 py-8 text-center">
            <p className="text-3xl font-semibold tabular-nums text-accent sm:text-4xl">0</p>
            <p className="mt-2 text-sm font-medium text-foreground">установок приложения</p>
            <p className="mt-1 text-xs text-muted">гости работают в браузере</p>
          </div>
          <div className="rounded-2xl border border-dashed border-border bg-surface-elevated/60 px-6 py-8 text-center">
            <p className="text-3xl font-semibold tabular-nums text-accent sm:text-4xl">12–24</p>
            <p className="mt-2 text-sm font-medium text-foreground">часов до галереи</p>
            <p className="mt-1 text-xs text-muted">типичная задержка — настраивается</p>
          </div>
          <div className="rounded-2xl border border-dashed border-border bg-surface-elevated/60 px-6 py-8 text-center">
            <p className="text-3xl font-semibold tabular-nums text-accent sm:text-4xl">1</p>
            <p className="mt-2 text-sm font-medium text-foreground">общая лента</p>
            <p className="mt-1 text-xs text-muted">все кадры в одном месте</p>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-gradient-to-r from-surface-elevated to-surface px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="font-medium text-foreground">Есть вопросы по сценарию?</p>
            <p className="mt-1 text-sm text-muted">Собрали ответы про QR, задержку галереи и роли.</p>
          </div>
          <Link
            href="/faq"
            className="inline-flex shrink-0 rounded-xl border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent-hover"
          >
            Частые вопросы
          </Link>
        </div>
      </section>
    </div>
  );
}
