/**
 * "Today" for the daily fortune. Everyone shares one calendar (Korea time), so
 * a card shared in the evening is the same card for the friend who opens it.
 */
const ZONE = 'Asia/Seoul';
const WEEKDAYS = '일월화수목금토';

/** YYYY-MM-DD in Korea time. */
export function todayKey(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export const isDayKey = (value: string | null | undefined): value is string =>
  !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));

/** "11월 29일 (토)" */
export function dayLabel(key: string): string {
  const [y, m, d] = key.split('-').map(Number) as [number, number, number];
  const weekday = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${m}월 ${d}일 (${weekday})`;
}

/** "11.29" — printed on the card face. */
export const dayStamp = (key: string) => key.slice(5).replace('-', '.');
