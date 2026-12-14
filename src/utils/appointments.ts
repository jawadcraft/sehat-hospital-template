import type { Appointment, Doctor } from '../types';
import {
  getDayIndex,
  isPastDate,
  isTimeInPast,
  minutesFromTime,
  parseISODate,
  timeFromMinutes,
} from './date';

export interface Slot {
  time: string;
  available: boolean;
  reason?: string;
}

function parseHours(hours: string): { start: number; end: number } | null {
  const match = hours.match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const start = Number(match[1]) * 60 + Number(match[2]);
  const end = Number(match[3]) * 60 + Number(match[4]);
  return { start, end };
}

export function getSlotsForDate(
  doctor: Doctor,
  date: string,
  appointments: Appointment[] = [],
  now: Date = new Date(),
): Slot[] {
  if (isPastDate(date)) return [];
  if (!doctor.availabilityDays.includes(getDayIndex(date))) return [];
  const hours = parseHours(doctor.hours);
  if (!hours) return [];

  const booked = new Set(
    appointments
      .filter(
        (appointment) =>
          appointment.status === 'upcoming' &&
          appointment.doctorSlug === doctor.slug &&
          appointment.date === date,
      )
      .map((appointment) => appointment.time),
  );

  const slots: Slot[] = [];
  const dayOfMonth = parseISODate(date).getDate();
  let index = 0;
  for (let minute = hours.start; minute + 30 <= hours.end; minute += 30) {
    const time = timeFromMinutes(minute);
    const pattern =
      (dayOfMonth + index * 3 + doctor.experience + doctor.slug.length) % 7 === 0;
    let available = !pattern;
    let reason = pattern ? 'Already booked' : undefined;
    if (booked.has(time)) {
      available = false;
      reason = 'Already booked';
    }
    if (isTimeInPast(date, time) && now.getTime() > 0) {
      available = false;
      reason = 'Past time';
    }
    slots.push({ time, available, reason });
    index += 1;
  }
  return slots;
}

export function getNextAvailableDate(
  doctor: Doctor,
  appointments: Appointment[] = [],
  fromDate?: Date,
): string | null {
  const start = fromDate ? new Date(fromDate) : new Date();
  start.setHours(0, 0, 0, 0);
  for (let i = 0; i < 45; i += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    if (date.getDay() === 0) continue;
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
      date.getDate(),
    ).padStart(2, '0')}`;
    const slots = getSlotsForDate(doctor, iso, appointments);
    if (slots.some((slot) => slot.available)) return iso;
  }
  return null;
}

export function isDoctorAvailableInNextDays(
  doctor: Doctor,
  days: number,
  appointments: Appointment[] = [],
): boolean {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  for (let i = 0; i < days; i += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    if (date.getDay() === 0) continue;
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
      date.getDate(),
    ).padStart(2, '0')}`;
    if (getSlotsForDate(doctor, iso, appointments).some((slot) => slot.available)) return true;
  }
  return false;
}

export function getSlotLabel(time: string): string {
  const minutes = minutesFromTime(time);
  const hours = Math.floor(minutes / 60);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${displayHour}:${String(minutes % 60).padStart(2, '0')} ${suffix}`;
}

export function createBookingReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && 'getRandomValues' in crypto) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  const code = Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('');
  return `AC-${code}`;
}
