/**
 * Единая точка отправки целей. Одно достижение уходит сразу в оба счётчика —
 * Яндекс.Метрику и пиксель VK Рекламы (Top.Mail.Ru), с одинаковыми именами,
 * чтобы отчёты можно было сверять между собой.
 *
 * Имена целей передаются без префикса jse: — в интерфейсе VK Рекламы
 * JS-события пикселя отображаются с префиксом jse: автоматически.
 */

import { metrikaReachGoal } from "./metrika";
import { topMailRuReachGoal } from "./top-mail-ru";

export type Goal =
  /**
   * Осознанное изучение: ≥15 сек активного времени + просмотр блока условий
   * и кнопки + прохождение базового антибота. Основная цель для VK Ads.
   */
  | "engaged_view"
  /** Клик по кнопке «Подключить защиту за 700 ₽». */
  | "connect_click"
  /** Отправка телефона или email в окне раннего доступа. */
  | "lead_submit"
  /** Сработал error boundary. */
  | "app_error"
  /** Открыли несуществующий адрес. */
  | "page_not_found";

/**
 * Параметры цели. Персональные данные в аналитику не попадают, за исключением
 * lead_submit: на время теста без бэкенда контакт сохраняется в параметрах
 * визита Метрики для выгрузки первых заявок.
 */
export type GoalParams = Record<string, string | number | boolean>;

export function reachGoal(goal: Goal, params?: GoalParams): void {
  if (typeof window === "undefined") return;
  // Счётчики независимы: сбой или блокировка одного не должны лишать данных
  // второй, поэтому каждый вызов гасит свои ошибки сам.
  metrikaReachGoal(goal, params);
  topMailRuReachGoal(goal, params);
}
