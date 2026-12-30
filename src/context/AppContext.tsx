import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  PageId,
  PickupRequest,
  PickupStatus,
  RecyclingCenter,
  ToastMessage,
  User,
  UserRole,
  WasteCategory,
} from '../types';
import {
  CO2_FACTORS,
  INITIAL_CENTERS,
  INITIAL_PICKUPS,
  INITIAL_USERS,
} from '../data/seedData';

interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  address: string;
  password: string;
  role: UserRole;
}

interface PickupFormPayload {
  category: WasteCategory;
  quantityKg: number | string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  instructions: string;
}

interface CollectorInfo {
  id: string;
  name: string;
  phone: string;
}

interface AppContextValue {
  users: User[];
  pickups: PickupRequest[];
  centers: RecyclingCenter[];
  currentUser: User | null;
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  quickLoginByRole: (role: UserRole) => void;
  register: (payload: RegisterPayload) => { ok: boolean; error?: string };
  logout: () => void;
  createPickupRequest: (formData: PickupFormPayload) => PickupRequest | null;
  updatePickupStatus: (
    pickupId: string,
    newStatus: PickupStatus,
    collectorInfo?: CollectorInfo | null
  ) => void;
  toggleUserActive: (userId: string) => void;
  addRecyclingCenter: (
    centerData: Omit<RecyclingCenter, 'id' | 'lat' | 'lng' | 'distance'> & {
      lat?: number | string;
      lng?: number | string;
      distance?: string;
    }
  ) => void;
  deleteRecyclingCenter: (centerId: string) => void;
  calculateCO2: (list: PickupRequest[]) => number;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEYS = {
  USERS: 'wastewise_users_v2',
  PICKUPS: 'wastewise_pickups_v2',
  CENTERS: 'wastewise_centers_v2',
  CURRENT_USER: 'wastewise_current_user_v2',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(() =>
    readStorage<User[]>(STORAGE_KEYS.USERS, INITIAL_USERS)
  );
  const [pickups, setPickups] = useState<PickupRequest[]>(() =>
    readStorage<PickupRequest[]>(STORAGE_KEYS.PICKUPS, INITIAL_PICKUPS)
  );
  const [centers, setCenters] = useState<RecyclingCenter[]>(() =>
    readStorage<RecyclingCenter[]>(STORAGE_KEYS.CENTERS, INITIAL_CENTERS)
  );
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    readStorage<User | null>(STORAGE_KEYS.CURRENT_USER, null)
  );
  const [activePage, setActivePage] = useState<PageId>(() => {
    const saved = readStorage<User | null>(STORAGE_KEYS.CURRENT_USER, null);
    if (!saved) return 'landing';
    if (saved.role === 'collector') return 'collector-dashboard';
    if (saved.role === 'admin') return 'admin-dashboard';
    return 'user-dashboard';
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PICKUPS, JSON.stringify(pickups));
  }, [pickups]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CENTERS, JSON.stringify(centers));
  }, [centers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

  const showToast = (message: string, type: ToastMessage['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const routeForRole = (role: UserRole): PageId => {
    if (role === 'collector') return 'collector-dashboard';
    if (role === 'admin') return 'admin-dashboard';
    return 'user-dashboard';
  };

  const login = (email: string, password: string) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      return { ok: false, error: 'Invalid email or password. Try a demo account below.' };
    }
    if (!found.active) {
      return { ok: false, error: 'This account has been suspended by an administrator.' };
    }
    setCurrentUser(found);
    setActivePage(routeForRole(found.role));
    showToast(`Signed in as ${found.name}.`);
    return { ok: true };
  };

  const quickLoginByRole = (role: UserRole) => {
    const found = users.find((u) => u.role === role && u.active);
    if (found) {
      setCurrentUser(found);
      setActivePage(routeForRole(role));
      showToast(`Signed in as ${found.name} (${role}).`);
    }
  };

  const register = ({ name, email, phone, address, password, role }: RegisterPayload) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const assignedRole: UserRole = role === 'collector' ? 'collector' : 'household';
    const newUser: User = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      address: address.trim(),
      password,
      role: assignedRole,
      active: true,
      joinedAt: new Date().toISOString().split('T')[0],
    };
    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    setActivePage(routeForRole(assignedRole));
    showToast('Account created. Welcome to WasteWise.');
    return { ok: true };
  };

  const logout = () => {
    setCurrentUser(null);
    setActivePage('landing');
    showToast('Signed out successfully.', 'info');
  };

  const createPickupRequest = (formData: PickupFormPayload): PickupRequest | null => {
    if (!currentUser) return null;
    const requestId = `WW-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPickup: PickupRequest = {
      id: `p-${Date.now()}`,
      requestId,
      userId: currentUser.id,
      userName: currentUser.name,
      collectorId: null,
      collectorName: null,
      collectorPhone: null,
      category: formData.category,
      quantityKg: Number(formData.quantityKg),
      address: formData.address.trim(),
      preferredDate: formData.preferredDate,
      preferredTime: formData.preferredTime,
      instructions: formData.instructions.trim(),
      status: 'Request Submitted',
      createdAt: new Date().toISOString(),
    };
    setPickups((prev) => [newPickup, ...prev]);
    showToast(`Pickup request ${requestId} submitted.`);
    return newPickup;
  };

  const updatePickupStatus = (
    pickupId: string,
    newStatus: PickupStatus,
    collectorInfo: CollectorInfo | null = null
  ) => {
    setPickups((prev) =>
      prev.map((p) => {
        if (p.id !== pickupId) return p;
        return {
          ...p,
          status: newStatus,
          collectorId: collectorInfo ? collectorInfo.id : p.collectorId,
          collectorName: collectorInfo ? collectorInfo.name : p.collectorName,
          collectorPhone: collectorInfo ? collectorInfo.phone : p.collectorPhone,
        };
      })
    );
    showToast(`Status updated to ${newStatus}.`);
  };

  const toggleUserActive = (userId: string) => {
    if (currentUser?.id === userId) {
      showToast('You cannot suspend your own active admin account.', 'error');
      return;
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, active: !u.active } : u))
    );
    showToast('Account status updated.');
  };

  const addRecyclingCenter = (
    centerData: Omit<RecyclingCenter, 'id' | 'lat' | 'lng' | 'distance'> & {
      lat?: number | string;
      lng?: number | string;
      distance?: string;
    }
  ) => {
    const newCenter: RecyclingCenter = {
      id: `rc-${Date.now()}`,
      name: centerData.name.trim(),
      address: centerData.address.trim(),
      categories: centerData.categories,
      phone: centerData.phone.trim(),
      email: centerData.email.trim(),
      hours: centerData.hours.trim() || '8:00 AM – 6:00 PM',
      lat: Number(centerData.lat) || 12.9716,
      lng: Number(centerData.lng) || 77.5946,
      distance: centerData.distance || '4.0 km',
    };
    setCenters((prev) => [newCenter, ...prev]);
    showToast(`${newCenter.name} added to directory.`);
  };

  const deleteRecyclingCenter = (centerId: string) => {
    setCenters((prev) => prev.filter((c) => c.id !== centerId));
    showToast('Recycling center removed.', 'info');
  };

  const calculateCO2 = (list: PickupRequest[]) =>
    list
      .filter((p) => p.status === 'Recycling Completed' || p.status === 'Waste Collected')
      .reduce((sum, p) => sum + p.quantityKg * (CO2_FACTORS[p.category] || 1.5), 0);

  return (
    <AppContext.Provider
      value={{
        users,
        pickups,
        centers,
        currentUser,
        activePage,
        setActivePage,
        toasts,
        showToast,
        dismissToast,
        login,
        quickLoginByRole,
        register,
        logout,
        createPickupRequest,
        updatePickupStatus,
        toggleUserActive,
        addRecyclingCenter,
        deleteRecyclingCenter,
        calculateCO2,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
