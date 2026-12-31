export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}

export function addDays(iso: string, days: number): string {
  const d = parseISODate(iso);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

export function diffDays(fromIso: string, toIso: string): number {
  const a = parseISODate(fromIso).getTime();
  const b = parseISODate(toIso).getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export function formatShortBR(iso: string): string {
  const d = parseISODate(iso);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

export function formatFullBR(iso: string): string {
  const d = parseISODate(iso);
  return d.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });
}

export function formatMonthYearBR(year: number, monthIndex: number): string {
  const d = new Date(year, monthIndex, 15);
  return d.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
}

export function getTodayISO(): string {
  return toISODate(new Date());
}

export function getWeekdayName(iso: string): string {
  const d = parseISODate(iso);
  return d.toLocaleDateString('pt-BR', { weekday: 'long' });
}

export function formatMinutes(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h${String(m).padStart(2, '0')}`;
}
