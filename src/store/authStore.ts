import { create } from 'zustand';
import type { PatientAccount, PatientSession } from '../types';
import {
  STORAGE_KEYS,
  safeRead,
  safeWrite,
  sessionRead,
  sessionRemove,
  sessionWrite,
} from '../utils/storage';
import { generateId, hashPassword } from '../utils/identity';

interface RegisterInput {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  remember: boolean;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthState {
  accounts: PatientAccount[];
  session: PatientSession | null;
  register: (input: RegisterInput) => Promise<AuthResult>;
  login: (email: string, password: string, remember: boolean) => Promise<AuthResult>;
  enterDemo: () => { ok: boolean; userId?: string; created?: boolean };
  logout: () => void;
  updateProfile: (input: {
    fullName: string;
    email: string;
    phone: string;
  }) => Promise<AuthResult>;
}

function loadAccounts(): PatientAccount[] {
  const accounts = safeRead<PatientAccount[]>(STORAGE_KEYS.accounts, []);
  return Array.isArray(accounts) ? accounts : [];
}

function loadSession(accounts: PatientAccount[]): PatientSession | null {
  const stored =
    safeRead<PatientSession | null>(STORAGE_KEYS.session, null) ??
    sessionRead<PatientSession | null>(STORAGE_KEYS.session, null);
  if (!stored) return null;
  if (!accounts.some((account) => account.id === stored.userId)) {
    sessionRemove(STORAGE_KEYS.session);
    return null;
  }
  return stored;
}

function persistSession(session: PatientSession | null): void {
  if (!session) {
    safeWrite(STORAGE_KEYS.session, null);
    sessionRemove(STORAGE_KEYS.session);
    return;
  }
  if (session.remember) {
    safeWrite(STORAGE_KEYS.session, session);
    sessionRemove(STORAGE_KEYS.session);
  } else {
    sessionWrite(STORAGE_KEYS.session, session);
    safeWrite(STORAGE_KEYS.session, null);
  }
}

const initialAccounts = loadAccounts();

export const useAuthStore = create<AuthState>((set, get) => ({
  accounts: initialAccounts,
  session: loadSession(initialAccounts),

  register: async ({ fullName, email, phone, password, remember }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = get().accounts.some(
      (account) => account.email.toLowerCase() === normalizedEmail,
    );
    if (exists) {
      return {
        ok: false,
        error: 'An account with this email already exists. Try signing in instead.',
      };
    }
    const salt = generateId('salt');
    const passwordHash = await hashPassword(password, salt);
    const account: PatientAccount = {
      id: generateId('patient'),
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      passwordHash,
      salt,
      createdAt: new Date().toISOString(),
    };
    const accounts = [...get().accounts, account];
    const session: PatientSession = {
      userId: account.id,
      remember,
      signedInAt: new Date().toISOString(),
    };
    safeWrite(STORAGE_KEYS.accounts, accounts);
    persistSession(session);
    set({ accounts, session });
    return { ok: true };
  },

  login: async (email, password, remember) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = get().accounts.find(
      (candidate) => candidate.email.toLowerCase() === normalizedEmail,
    );
    if (!account) {
      return { ok: false, error: 'No demonstration account matches that email address.' };
    }
    const passwordHash = await hashPassword(password, account.salt);
    if (passwordHash !== account.passwordHash) {
      return { ok: false, error: 'That password does not match this demonstration account.' };
    }
    const session: PatientSession = {
      userId: account.id,
      remember,
      signedInAt: new Date().toISOString(),
    };
    persistSession(session);
    set({ session });
    return { ok: true };
  },

  enterDemo: () => {
    const demoEmail = 'ayesha.farooq@demo.aureliacare.pk';
    const existing =
      get().accounts.find((account) => account.id === 'patient_demo_ayesha') ??
      get().accounts.find((account) => account.email.toLowerCase() === demoEmail);
    let account = existing;
    let created = false;

    if (!account) {
      account = {
        id: 'patient_demo_ayesha',
        fullName: 'Ayesha Farooq',
        email: demoEmail,
        phone: '+92 300 1234567',
        passwordHash: 'demo-account-no-password',
        salt: 'demo-salt',
        createdAt: new Date().toISOString(),
      };
      const accounts = [...get().accounts, account];
      safeWrite(STORAGE_KEYS.accounts, accounts);
      set({ accounts });
      created = true;
    }

    const session: PatientSession = {
      userId: account.id,
      remember: true,
      signedInAt: new Date().toISOString(),
    };
    persistSession(session);
    set({ session });
    return { ok: true, userId: account.id, created };
  },

  logout: () => {
    persistSession(null);
    set({ session: null });
  },

  updateProfile: async ({ fullName, email, phone }) => {
    const session = get().session;
    if (!session) return { ok: false, error: 'Please sign in to update your profile.' };
    const normalizedEmail = email.trim().toLowerCase();
    const duplicate = get().accounts.some(
      (account) =>
        account.id !== session.userId && account.email.toLowerCase() === normalizedEmail,
    );
    if (duplicate) {
      return { ok: false, error: 'Another demonstration account already uses this email.' };
    }
    const accounts = get().accounts.map((account) =>
      account.id === session.userId
        ? {
            ...account,
            fullName: fullName.trim(),
            email: normalizedEmail,
            phone: phone.trim(),
          }
        : account,
    );
    safeWrite(STORAGE_KEYS.accounts, accounts);
    set({ accounts });
    return { ok: true };
  },
}));

export const useCurrentUser = () =>
  useAuthStore((state) => {
    if (!state.session) return null;
    return state.accounts.find((account) => account.id === state.session?.userId) ?? null;
  });
