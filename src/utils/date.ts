export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseISODate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

export function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function addDays(date: Date, amount: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function isPastDate(value: string): boolean {
  return parseISODate(value).getTime() < startOfToday().getTime();
}

export function isToday(value: string): boolean {
  return value === toISODate(new Date());
}

export function isFutureDate(value: string): boolean {
  return parseISODate(value).getTime() > startOfToday().getTime();
}

export function getDayIndex(value: string): number {
  return parseISODate(value).getDay();
}

export function formatDate(
  value: string | Date,
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' },
): string {
  const date = typeof value === 'string' ? parseISODate(value) : value;
  return new Intl.DateTimeFormat('en-US', options).format(date);
}

export function formatDateShort(value: string | Date): string {
  return formatDate(value, { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatDateWithWeekday(value: string): string {
  return formatDate(value, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export function formatMonthYear(value: string): string {
  return formatDate(value, { month: 'long', year: 'numeric' });
}

export function getWeekdayName(value: string): string {
  return WEEKDAYS[getDayIndex(value)];
}

export function getRelativeDayLabel(value: string): string {
  const today = startOfToday();
  const target = parseISODate(value);
  const diff = Math.round((target.getTime() - today.getTime()) / 86_400_000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  return WEEKDAYS_SHORT[target.getDay()];
}

export function getBookingDates(count = 21, startOffset = 1): string[] {
  const dates: string[] = [];
  const today = startOfToday();
  for (let i = startOffset; i < startOffset + count; i += 1) {
    const date = addDays(today, i);
    if (date.getDay() === 0) continue;
    dates.push(toISODate(date));
  }
  return dates;
}

export function isSameDate(a: string, b: string): boolean {
  return a === b;
}

export function formatTime(value: string): string {
  const [hours, minutes] = value.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export function isTimeInPast(date: string, time: string, leadMinutes = 120): boolean {
  const now = new Date();
  const target = parseISODate(date);
  const [hours, minutes] = time.split(':').map(Number);
  target.setHours(hours, minutes, 0, 0);
  return target.getTime() < now.getTime() + leadMinutes * 60_000;
}

export function minutesFromTime(value: string): number {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

export function timeFromMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function getUpcomingLabel(date: string, time: string): string {
  return `${formatDateWithWeekday(date)} at ${formatTime(time)}`;
}
