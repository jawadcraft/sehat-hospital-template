import { create } from 'zustand';
import type { Appointment } from '../types';
import { STORAGE_KEYS, safeRead, safeWrite } from '../utils/storage';
import { createBookingReference } from '../utils/appointments';
import { generateId } from '../utils/identity';
import { isPastDate, isToday, isTimeInPast } from '../utils/date';

interface NewAppointment {
  userId?: string;
  patientName: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  departmentSlug: string;
  doctorSlug: string;
  date: string;
  time: string;
  type: Appointment['type'];
  reason?: string;
}

interface AppointmentState {
  appointments: Appointment[];
  addAppointment: (input: NewAppointment) => Appointment;
  cancelAppointment: (id: string) => boolean;
  clearDemoAppointments: () => void;
}

const initialAppointments = safeRead<Appointment[]>(STORAGE_KEYS.appointments, []);

export const useAppointmentStore = create<AppointmentState>((set, get) => ({
  appointments: Array.isArray(initialAppointments) ? initialAppointments : [],

  addAppointment: (input) => {
    const appointment: Appointment = {
      ...input,
      id: generateId('appt'),
      reference: createBookingReference(),
      status: 'upcoming',
      createdAt: new Date().toISOString(),
    };
    const appointments = [...get().appointments, appointment];
    safeWrite(STORAGE_KEYS.appointments, appointments);
    set({ appointments });
    return appointment;
  },

  cancelAppointment: (id) => {
    const appointment = get().appointments.find((item) => item.id === id);
    if (!appointment || appointment.status === 'cancelled') return false;
    if (isPastDate(appointment.date)) return false;
    if (isToday(appointment.date) && isTimeInPast(appointment.date, appointment.time, 0)) {
      return false;
    }
    const appointments = get().appointments.map((item) =>
      item.id === id ? { ...item, status: 'cancelled' as const } : item,
    );
    safeWrite(STORAGE_KEYS.appointments, appointments);
    set({ appointments });
    return true;
  },

  clearDemoAppointments: () => {
    safeWrite(STORAGE_KEYS.appointments, []);
    set({ appointments: [] });
  },
}));

export function appointmentsForAccount(
  appointments: Appointment[],
  userId?: string,
  email?: string,
): Appointment[] {
  const normalizedEmail = email?.trim().toLowerCase();
  return appointments.filter(
    (appointment) =>
      (userId && appointment.userId === userId) ||
      (normalizedEmail && appointment.email.trim().toLowerCase() === normalizedEmail),
  );
}
