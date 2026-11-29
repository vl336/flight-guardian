import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BellRing,
  Building2,
  Coffee,
  Crown,
  Lock,
  QrCode,
  Radar,
  ShieldCheck,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { EarlyAccessModal } from "@/components/EarlyAccessModal";
import { useEngagedView } from "@/hooks/use-engaged-view";
import { reachGoal } from "@/lib/analytics";

const STEPS = [
  {
    icon: Radar,
    title: "1. Оформите защиту перед вылетом за 700\u00A0₽",
    text: "Сервис автоматически отслеживает ваш рейс по данным онлайн-табло аэропорта.",
  },
  {
    icon: Coffee,
    title: "2. Задержка от 1 часа — ваучер на 500\u00A0₽",
    text: "Кофе и перекус в кафе аэропорта. Действует 12 месяцев — можно использовать сразу или в следующей поездке.",
  },
  {
    icon: Crown,
    title: "3. Задержка от 3 часов — бизнес-зал или 1\u00A0500\u00A0₽",
    text: "На ваш выбор: доступ в бизнес-зал или ваучер на ресторан на 1\u00A0500\u00A0₽ (действуют 12 месяцев) + бесплатная защита следующего перелёта.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Какие причины задержки подходят?",
    answer:
      "Любые: погодные условия, техническая замена борта, сбой расписания авиакомпании или временное закрытие аэропорта (включая режим «Ковёр»).",
  },
  {
    question: "Как я получу ваучер?",
    answer:
      "Автоматически в личном кабинете сразу после фиксации задержки на онлайн-табло. Никаких заявлений и справок.",
  },
  {
    question: "Что если я не успею зайти в бизнес-зал?",
    answer:
      "Ваучеры и проходки действуют 12 месяцев. Ими можно воспользоваться в любом аэропорту сети в следующей поездке.",
  },
];

const TRUST_ITEMS = [
  {
    icon: Radar,
    title: "Источник данных",
    text: "Автоматическая сверка по официальным онлайн-табло аэропортов РФ и данным Росавиации без ручного подтверждения и сбора справок.",
  },
  {
    icon: Building2,
    title: "Прозрачность использования",
    text: "Ваучеры и проходки действуют 12 месяцев в сети партнёрских бизнес-залов и кафе более чем в 30 аэропортах России (Шереметьево, Домодедово, Внуково, Пулково, Кольцово, Сочи и др.).",
  },
  {
    icon: Lock,
    title: "Безопасность",
    text: "Оплата и активация происходят только после подтверждения тарифа — никаких скрытых подписок и автосписаний.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Airrisk — Защита перелёта при задержке рейса" },
      {
        name: "description",
        content:
          "Защита перелёта за 700 ₽: ваучер на еду от 500 ₽ до 1 500 ₽ или проход в бизнес-зал при задержке рейса от 1 часа или закрытии аэропорта.",
      },
      { property: "og:title", content: "Airrisk — Защита перелёта при задержке рейса" },
      {
        property: "og:description",
        content:
          "Подключите защиту перелёта за 700 ₽: ваучер на питание или доступ в бизнес-зал без сбора справок у авиакомпании.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [modalOpen, setModalOpen] = useState(false);
  const offerSectionRef = useRef<HTMLElement>(null);

  useEngagedView(offerSectionRef);

  const handleConnectClick = () => {
    reachGoal("connect_click");
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-hero px-4 pt-5 pb-16 text-primary-foreground sm:pt-8 sm:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary-foreground/15 bg-primary-foreground/10 px-3.5 py-1 text-xs font-bold tracking-wide text-primary-foreground/90">
            Сервис комфорта при задержке рейса
          </span>
          <h1 className="mt-4 text-3xl leading-tight font-black sm:text-4xl sm:leading-tight">
            Задержали рейс? Проведите время в бизнес-зале или за наш счёт в кафе
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
            Подключите защиту перелёта за 700&nbsp;₽. Если вылет перенесут по любой причине — от
            непогоды до закрытия аэропорта — автоматически начислим ваучер на еду или проход в
            бизнес-зал. Без сбора справок у авиакомпании.
          </p>

          <div
            aria-label="Пример уведомления на экране телефона"
            className="mx-auto mt-6 max-w-md rounded-3xl border border-primary-foreground/15 bg-navy/65 p-4 text-left shadow-float backdrop-blur"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-primary-foreground/60">
              <span className="inline-flex items-center gap-1.5">
                <BellRing className="h-3.5 w-3.5 text-sky" />
                Уведомление Airrisk
              </span>
              <span>сейчас</span>
            </div>
            <div className="mt-2.5 flex items-center gap-3.5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary-foreground/10 text-sky ring-1 ring-primary-foreground/15">
                <QrCode className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <p className="text-sm leading-snug font-bold text-primary-foreground">
                  Рейс SU 1124 задержан на 1&nbsp;ч 15&nbsp;мин
                </p>
                <p className="mt-0.5 text-xs leading-snug text-primary-foreground/75">
                  Автоматически начислен ваучер на 500&nbsp;₽ (QR-код для кафе в терминале)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto -mt-10 max-w-3xl space-y-6 px-4 pb-12">
        <section
          ref={offerSectionRef}
          aria-labelledby="how-it-works-title"
          className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7"
        >
          <h2 id="how-it-works-title" className="text-xl font-black sm:text-2xl">
            Как это работает
          </h2>

          <ol className="mt-5 grid gap-4">
            {STEPS.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex items-start gap-3.5 rounded-2xl border border-border/80 bg-secondary/40 p-4"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-sky-soft text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-base leading-snug font-extrabold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-5">
            <Button
              size="lg"
              onClick={handleConnectClick}
              className="h-14 w-full rounded-2xl text-base font-bold"
            >
              Подключить защиту за 700&nbsp;₽
              <ArrowRight className="ml-1.5 h-5 w-5" />
            </Button>
          </div>
        </section>

        <section
          aria-labelledby="faq-title"
          className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7"
        >
          <h2 id="faq-title" className="text-xl font-black sm:text-2xl">
            Частые вопросы
          </h2>

          <Accordion type="single" collapsible className="mt-3">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={item.question} value={`faq-${i}`} className="last:border-b-0">
                <AccordionTrigger className="text-left text-base font-bold hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section
          aria-labelledby="trust-title"
          className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7"
        >
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky-soft text-accent-foreground">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 id="trust-title" className="text-xl font-black sm:text-2xl">
              Надёжность и условия
            </h2>
          </div>

          <ul className="mt-5 grid gap-4">
            {TRUST_ITEMS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="text-sm font-extrabold">{title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-8 text-center text-xs leading-relaxed text-muted-foreground">
        <div className="mx-auto max-w-3xl space-y-2">
          <p>
            Поддержка:{" "}
            <a
              href="mailto:support@airrisk.ru"
              className="font-semibold text-foreground hover:underline"
            >
              support@airrisk.ru
            </a>
          </p>
          <p>
            Сервис не является страховой компанией; предоставление сервисного пакета и бонусов
            осуществляется по договору оферты.{" "}
            <span className="whitespace-nowrap">Пользовательское соглашение</span> |{" "}
            <span className="whitespace-nowrap">Политика конфиденциальности</span>
          </p>
        </div>
      </footer>

      <EarlyAccessModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
