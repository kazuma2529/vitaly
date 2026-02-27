import { format, startOfWeek } from "date-fns";
import { ja } from "date-fns/locale";

export function getTodayString(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export function getDayOfWeek(date: Date): number {
  return date.getDay();
}

export function getMonday(date: Date): Date {
  return startOfWeek(date, { weekStartsOn: 1 });
}

export function formatDateJa(dateStr: string): string {
  return format(new Date(dateStr), "M月d日(E)", { locale: ja });
}
