import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useAppointmentStore } from '../../store/appointmentStore';
import { useToast } from '../../context/ToastContext';
import { addDays, startOfToday, toISODate } from '../../utils/date';

function nextWeekday(target: number): string {
  const today = startOfToday();
  let offset = 1;
  while (addDays(today, offset).getDay() !== target) offset += 1;
  return toISODate(addDays(today, offset));
}

export function DemoAccess({ redirect = '/my-account' }: { redirect?: string }) {
  const enterDemo = useAuthStore((state) => state.enterDemo);
  const navigate = useNavigate();
  const { toast } = useToast();

  const openDemo = () => {
    const result = enterDemo();
    if (!result.ok || !result.userId) {
      toast({
        tone: 'error',
        title: 'The demo account could not be opened',
        message: 'Local browser storage may be unavailable. Try a normal browser window.',
      });
      return;
    }

    const store = useAppointmentStore.getState();
    const hasDemoAppointments = store.appointments.some(
      (appointment) => appointment.userId === result.userId,
    );

    if (!hasDemoAppointments) {
      store.addAppointment({
        userId: result.userId,
        patientName: 'Ayesha Farooq',
        email: 'ayesha.farooq@demo.aureliacare.pk',
        phone: '+92 300 1234567',
        departmentSlug: 'cardiology',
        doctorSlug: 'adaeze-okonkwo',
        date: nextWeekday(3),
        time: '09:30',
        type: 'In-person consultation',
        reason: 'Illustrative follow-up about blood pressure and a care plan.',
      });
      store.addAppointment({
        userId: result.userId,
        patientName: 'Ayesha Farooq',
        email: 'ayesha.farooq@demo.aureliacare.pk',
        phone: '+92 300 1234567',
        departmentSlug: 'neurology',
        doctorSlug: 'julian-mercado',
        date: toISODate(addDays(startOfToday(), -32)),
        time: '11:00',
        type: 'Follow-up consultation',
        reason: 'Illustrative review of migraine tracking and next steps.',
      });
    }

    toast({
      tone: 'success',
      title: 'Demo account opened',
      message: 'Signed in as Ayesha Farooq. Two sample appointments are ready to explore.',
    });
    navigate(redirect, { replace: true });
  };

  return (
    <div className="demo-access">
      <div className="demo-access__copy">
        <p className="demo-access__eyebrow">
          <Sparkles size={13} aria-hidden="true" />
          No sign-up needed
        </p>
        <strong>In a hurry? Step inside a ready-made account.</strong>
        <p>
          One click opens the patient portal as Ayesha Farooq, with a sample appointment already
          booked. No email, password or real data required.
        </p>
      </div>
      <button type="button" className="btn btn--primary demo-access__button" onClick={openDemo}>
        Open the demo account
        <ArrowUpRight size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
