import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { reachGoal } from "@/lib/analytics";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseContact(raw: string): { kind: "email" | "phone"; value: string } | null {
  const clean = raw.trim();
  if (EMAIL_RE.test(clean)) {
    return { kind: "email", value: clean };
  }
  const digits = clean.replace(/\D/g, "");
  if (digits.length >= 10 && digits.length <= 15 && !/[a-zA-Zа-яА-Я]/.test(clean)) {
    return { kind: "phone", value: clean };
  }
  return null;
}

/**
 * Окно раннего доступа (Fake Door): собирает телефон или email с закреплением
 * скидки 30% (490 ₽ вместо 700 ₽) и отправляет лид в Яндекс.Метрику и VK Пиксель.
 */
export function EarlyAccessModal({ open, onOpenChange }: Props) {
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseContact(contact);
    if (!parsed) {
      const clean = contact.trim();
      const looksLikeEmail = /[@a-zA-Zа-яА-Я]/.test(clean);
      setError(
        looksLikeEmail
          ? "Проверьте email — например, name@example.com"
          : "Введите телефон (от 10 цифр, например +7 999 123-45-67) или email",
      );
      return;
    }

    reachGoal("lead_submit", {
      contact: parsed.value,
      contact_type: parsed.kind,
    });
    setSubmitted(true);
    setError("");
  };

  const handleClose = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      window.setTimeout(() => {
        setSubmitted(false);
        setContact("");
        setError("");
      }, 200);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md rounded-3xl p-6 sm:p-7">
        {!submitted ? (
          <div>
            <DialogHeader className="text-left">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-sky-soft text-accent-foreground">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <DialogTitle className="mt-3 text-xl font-extrabold sm:text-2xl">
                Сервис готовится к открытию
              </DialogTitle>
              <DialogDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Прямо сейчас мы завершаем настройку подключения и открываем доступ первым
                пользователям. Оставьте телефон или почту — мы напишем, как только запуск состоится,
                и закрепим за вами скидку 30% (490&nbsp;₽ вместо 700&nbsp;₽) на защиту первого
                перелёта.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <div>
                <Input
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (error) setError("");
                  }}
                  type="text"
                  inputMode="email"
                  autoComplete="email tel"
                  placeholder="+7 999 123-45-67 или name@example.com"
                  aria-label="Телефон или email"
                  aria-describedby="contact-format-hint"
                  autoFocus
                  className="h-12 rounded-2xl border-border bg-secondary/40 px-3.5 text-base"
                />
                {error ? (
                  <p id="contact-format-hint" className="mt-1.5 text-xs font-semibold text-danger">
                    {error}
                  </p>
                ) : (
                  <p id="contact-format-hint" className="mt-1.5 text-xs text-muted-foreground">
                    Например: +7 999 123-45-67, 89991234567 или name@example.com
                  </p>
                )}
              </div>

              <Button type="submit" className="h-12 w-full rounded-2xl text-base font-bold">
                Получить доступ и скидку 30%
              </Button>
            </form>
          </div>
        ) : (
          <div className="py-2 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-success-soft text-success">
              <Check className="h-7 w-7" />
            </span>
            <h3 className="mt-4 text-xl font-black">Скидка 30% закреплена!</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Готово! Мы записали ваш контакт и закрепили за вами скидку 30%. Сообщим на почту или
              по телефону, как только откроется подключение.
            </p>
            <Button
              onClick={() => handleClose(false)}
              className="mt-6 h-12 w-full rounded-2xl text-base font-bold"
            >
              Понятно
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
