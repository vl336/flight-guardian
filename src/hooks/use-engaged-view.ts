import { useEffect, type RefObject } from "react";
import { reachGoal } from "@/lib/analytics";

const ENGAGED_VIEW_KEY = "airrisk:engaged_view";
const REQUIRED_ACTIVE_MS = 9_000;
const TICK_MS = 500;

/**
 * Отслеживает составную цель `engaged_view` 1 раз за сессию:
 * 1) Базовый антибот: отсутствие `navigator.webdriver` и хотя бы одно
 *    доверенное событие взаимодействия (`event.isTrusted === true`).
 * 2) Не менее 9 секунд (диапазон 8–10 сек) активного времени на видимой вкладке.
 * 3) Просмотр блока с условиями тарифов и кнопкой «Подключить защиту за 700 ₽».
 */
export function useEngagedView(targetRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (navigator.webdriver) return;

    try {
      if (sessionStorage.getItem(ENGAGED_VIEW_KEY)) return;
    } catch {
      // Приватный режим или запрещённое хранилище — продолжаем с локальным флагом.
    }

    let sent = false;
    let hasTrustedInteraction = false;
    let hasViewedOffer = false;
    let activeMs = 0;
    let lastTick = document.visibilityState === "visible" ? performance.now() : null;

    let observer: IntersectionObserver | undefined;
    let timerId = 0;

    const cleanup = () => {
      window.clearInterval(timerId);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
      window.removeEventListener("scroll", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
      window.removeEventListener("wheel", handleInteraction);
    };

    const trySend = () => {
      if (sent) return;
      if (!hasTrustedInteraction || !hasViewedOffer || activeMs < REQUIRED_ACTIVE_MS) return;

      sent = true;
      try {
        sessionStorage.setItem(ENGAGED_VIEW_KEY, "1");
      } catch {
        // Игнорируем ограничения sessionStorage.
      }
      reachGoal("engaged_view");
      cleanup();
    };

    const handleInteraction = (event: Event) => {
      if (!event.isTrusted) return;
      hasTrustedInteraction = true;
      trySend();
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        lastTick = performance.now();
      } else {
        if (lastTick !== null) {
          activeMs += performance.now() - lastTick;
          lastTick = null;
        }
      }
    };

    timerId = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const now = performance.now();
      if (lastTick !== null) {
        activeMs += now - lastTick;
      }
      lastTick = now;
      if (activeMs >= REQUIRED_ACTIVE_MS) {
        trySend();
      }
    }, TICK_MS);

    const node = targetRef.current;
    if (node && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            hasViewedOffer = true;
            observer?.disconnect();
            trySend();
          }
        },
        { threshold: 0.25 },
      );
      observer.observe(node);
    }

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pointerdown", handleInteraction, { passive: true });
    window.addEventListener("touchstart", handleInteraction, { passive: true });
    window.addEventListener("scroll", handleInteraction, { passive: true });
    window.addEventListener("keydown", handleInteraction, { passive: true });
    window.addEventListener("wheel", handleInteraction, { passive: true });

    return cleanup;
  }, [targetRef]);
}
