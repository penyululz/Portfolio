import type { DayDate, Period, Role, YearMonth } from "../data/types";

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDayDate({ year, month, day }: DayDate): string {
  return dayDateFormat.format(Date.UTC(year, month - 1, day));
}

export function formatYearMonth(ym: YearMonth): string {
  return ym.month ? `${MONTHS[ym.month - 1]} ${ym.year}` : String(ym.year);
}

export function formatPeriod(p: Period): string {
  const start = formatYearMonth(p.start);
  if (p.end !== "present") return `${start} – ${formatYearMonth(p.end)}`;
  if (!p.contractEnd) return `${start} – Present`;

  return `${start} – ${formatDayDate(p.contractEnd)}`;
}

const validMonth = (ym: YearMonth) =>
  ym.month === undefined || (Number.isInteger(ym.month) && ym.month >= 1 && ym.month <= 12);

/** Months since year 0; a missing month counts as January for starts and December for ends. */
const monthKey = (ym: YearMonth, fallbackMonth: number) => ym.year * 12 + (ym.month ?? fallbackMonth) - 1;

export function isValidPeriod(p: Period): boolean {
  if (!validMonth(p.start)) return false;
  if (p.end === "present") return true;
  if (!validMonth(p.end)) return false;
  return monthKey(p.end, 12) >= monthKey(p.start, 1);
}

export function sortRolesByStartDesc(roles: Role[]): Role[] {
  return [...roles].sort((a, b) => {
    const byStart = monthKey(b.period.start, 1) - monthKey(a.period.start, 1);
    if (byStart !== 0) return byStart;
    const aOpen = a.period.end === "present" ? 0 : 1;
    const bOpen = b.period.end === "present" ? 0 : 1;
    if (aOpen !== bOpen) return aOpen - bOpen;
    return a.id.localeCompare(b.id);
  });
}
