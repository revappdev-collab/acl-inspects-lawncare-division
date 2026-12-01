import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { clearStorage, readStorage, writeStorage } from "./storage";

export type Toast = { id: number; title: string; body?: string; tone?: "default" | "error" | "success" };

export type AppUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyType: string;
  avatar?: string;
};

export type Property = {
  id: string;
  label: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  sizeNote?: string;
  notes?: string;
};

export type Visit = {
  id: string;
  date: string;
  service: string;
  status: "Scheduled" | "On the way" | "In progress" | "Completed";
  crew?: string;
  notes?: string;
  photos?: string[];
};

export type Booking = {
  id: string;
  requestId: string;
  service: string;
  date: string;
  timeWindow: string;
  address: string;
  status: "Confirmed" | "Pending" | "Completed" | "Cancelled";
  amount: string;
  frequency?: string;
};

export type ChatMessage = {
  id: string;
  bookingId: string;
  sender: "user" | "office";
  text: string;
  time: string;
};

export type Invoice = {
  id: string;
  title: string;
  amount: string;
  date: string;
  status: "Paid" | "Pending";
};

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  group: "Visits" | "Offers" | "Quotes";
  read: boolean;
  date: string;
};

export type BookingDraft = {
  propertyType: string;
  services: string[];
  frequency: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  date: string;
  timeWindow: string;
  contactPref: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type Appearance = "light" | "dark" | "system";

type Store = {
  user: AppUser | null;
  guest: boolean;
  onboarded: boolean;
  markOnboarded: () => void;
  continueAsGuest: () => void;
  login: (email: string, password: string) => { ok: true } | { ok: false; reason: string };
  register: (input: {
    name: string;
    email: string;
    phone: string;
    password: string;
    propertyType: string;
  }) => { ok: true } | { ok: false; reason: string };
  logout: () => void;
  updateUser: (patch: Partial<AppUser>) => void;
  properties: Property[];
  addProperty: (p: Omit<Property, "id">) => void;
  updateProperty: (id: string, patch: Partial<Property>) => void;
  removeProperty: (id: string) => void;
  visits: Visit[];
  bookings: Booking[];
  chatMessages: ChatMessage[];
  getBookingMessages: (bookingId: string) => ChatMessage[];
  sendChatMessage: (bookingId: string, text: string) => void;
  plan: {
    name: string;
    frequency: string;
    nextVisit: string;
    services: string[];
  } | null;
  invoices: Invoice[];
  notifications: AppNotification[];
  markAllRead: () => void;
  markNotificationRead: (id: string) => void;
  pushEnabled: boolean;
  setPushEnabled: (v: boolean) => void;
  appearance: Appearance;
  setAppearance: (a: Appearance) => void;
  booking: BookingDraft;
  setBooking: (patch: Partial<BookingDraft>) => void;
  resetBooking: () => void;
  lastRequestId: string | null;
  submitBooking: () => string;
  toasts: Toast[];
  pushToast: (title: string, body?: string, tone?: Toast["tone"]) => void;
  dismissToast: (id: number) => void;
  hideTabBar: boolean;
  setHideTabBar: (v: boolean) => void;
};

const Ctx = createContext<Store | null>(null);

const emptyBooking = (): BookingDraft => ({
  propertyType: "Residential",
  services: [],
  frequency: "Bi-weekly",
  address1: "",
  address2: "",
  city: "",
  state: "MD",
  zip: "",
  date: "",
  timeWindow: "Anytime",
  contactPref: "Text",
  name: "",
  email: "",
  phone: "",
  message: "",
});

const seedUser: AppUser = {
  id: "u1",
  name: "Alex Morgan",
  email: "alex@example.com",
  phone: "(301) 555-0142",
  propertyType: "Residential",
};

const seedProperties: Property[] = [
  {
    id: "p1",
    label: "Home",
    address1: "1204 Maple Grove Ave",
    city: "Hyattsville",
    state: "MD",
    zip: "20781",
    sizeNote: "~8,500 sq ft lot",
  },
];

const seedVisits: Visit[] = [
  {
    id: "v1",
    date: "2026-05-06",
    service: "Bi-Weekly Maintenance",
    status: "Scheduled",
    crew: "Crew A",
  },
  {
    id: "v2",
    date: "2026-04-22",
    service: "Bi-Weekly Maintenance",
    status: "Completed",
    crew: "Crew A",
    notes: "Striped front and rear. Edges cleaned.",
    photos: [],
  },
];

const seedBookings: Booking[] = [
  {
    id: "b1",
    requestId: "ACL-482910",
    service: "Bi-Weekly Maintenance",
    date: "2026-05-06",
    timeWindow: "8–11 AM",
    address: "1204 Maple Grove Ave, Hyattsville, MD",
    status: "Confirmed",
    amount: "$120.00",
    frequency: "Bi-weekly",
  },
  {
    id: "b2",
    requestId: "ACL-471203",
    service: "Core Aeration",
    date: "2026-05-14",
    timeWindow: "Anytime",
    address: "1204 Maple Grove Ave, Hyattsville, MD",
    status: "Pending",
    amount: "$229.00",
  },
  {
    id: "b3",
    requestId: "ACL-458877",
    service: "Spring Cleanup",
    date: "2026-04-08",
    timeWindow: "12–3 PM",
    address: "1204 Maple Grove Ave, Hyattsville, MD",
    status: "Completed",
    amount: "$189.00",
  },
];

const seedChatMessages: ChatMessage[] = [
  {
    id: "c1",
    bookingId: "b1",
    sender: "office",
    text: "Hi Alex — your bi-weekly visit is confirmed for Wed, May 6 (8–11 AM). Crew A is assigned.",
    time: "Yesterday · 4:12 PM",
  },
  {
    id: "c2",
    bookingId: "b1",
    sender: "user",
    text: "Perfect. Please leave the gate unlocked? The dog will be inside.",
    time: "Yesterday · 4:18 PM",
  },
  {
    id: "c3",
    bookingId: "b1",
    sender: "office",
    text: "Noted — we’ll check in when the crew arrives.",
    time: "Yesterday · 4:20 PM",
  },
  {
    id: "c4",
    bookingId: "b2",
    sender: "office",
    text: "Thanks for booking Core Aeration. We’re confirming a crew for May 14 and will update you soon.",
    time: "Mon · 10:05 AM",
  },
  {
    id: "c5",
    bookingId: "b2",
    sender: "user",
    text: "Can you water beforehand if the soil is dry?",
    time: "Mon · 10:22 AM",
  },
  {
    id: "c6",
    bookingId: "b3",
    sender: "office",
    text: "Spring cleanup is complete. Bags were left at the curb for pickup.",
    time: "Apr 8 · 3:40 PM",
  },
  {
    id: "c7",
    bookingId: "b3",
    sender: "user",
    text: "Looks great — thank you!",
    time: "Apr 8 · 5:01 PM",
  },
];

const seedInvoices: Invoice[] = [
  { id: "inv1", title: "April Maintenance", amount: "$120.00", date: "2026-04-22", status: "Paid" },
  { id: "inv2", title: "Core Aeration", amount: "$229.00", date: "2026-04-10", status: "Pending" },
];

const seedNotifications: AppNotification[] = [
  {
    id: "n1",
    title: "Visit reminder",
    body: "Your bi-weekly service is scheduled for tomorrow morning.",
    group: "Visits",
    read: false,
    date: "Today",
  },
  {
    id: "n2",
    title: "Limited offer",
    body: "Buy 3 lawncare services, get the 4th free.",
    group: "Offers",
    read: false,
    date: "Yesterday",
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(() => {
    const raw = readStorage("user");
    if (raw) {
      try {
        return JSON.parse(raw) as AppUser;
      } catch {
        return null;
      }
    }
    return null;
  });
  const [guest, setGuest] = useState(() => readStorage("guest") === "1");
  const [onboarded, setOnboarded] = useState(() => readStorage("onboarded") === "1");
  const [properties, setProperties] = useState<Property[]>(seedProperties);
  const [visits] = useState<Visit[]>(seedVisits);
  const [bookings] = useState<Booking[]>(seedBookings);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(seedChatMessages);
  const [invoices] = useState<Invoice[]>(seedInvoices);
  const [notifications, setNotifications] = useState(seedNotifications);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [appearance, setAppearanceState] = useState<Appearance>(
    () => (readStorage("appearance") as Appearance) || "system",
  );
  const [booking, setBookingState] = useState<BookingDraft>(emptyBooking);
  const [lastRequestId, setLastRequestId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [hideTabBar, setHideTabBar] = useState(false);
  const [toastId, setToastId] = useState(1);

  const plan = user
    ? {
        name: "Bi-Weekly Maintenance",
        frequency: "Bi-weekly",
        nextVisit: "Wed, May 6",
        services: ["Precision Mowing & Edging", "Debris Blow-Off"],
      }
    : null;

  const pushToast = useCallback((title: string, body?: string, tone: Toast["tone"] = "default") => {
    setToastId((n) => {
      const id = n;
      setToasts((t) => [...t, { id, title, body, tone }]);
      window.setTimeout(() => {
        setToasts((t) => t.filter((x) => x.id !== id));
      }, 3000);
      return n + 1;
    });
  }, []);

  const value = useMemo<Store>(
    () => ({
      user,
      guest,
      onboarded,
      markOnboarded: () => {
        writeStorage("onboarded", "1");
        setOnboarded(true);
      },
      continueAsGuest: () => {
        writeStorage("guest", "1");
        writeStorage("onboarded", "1");
        setGuest(true);
        setOnboarded(true);
        setUser(null);
      },
      login: (email, password) => {
        const next = {
          ...seedUser,
          email: email || seedUser.email,
          name: (email || seedUser.email).split("@")[0] || seedUser.name,
        };
        void password;
        setUser(next);
        setGuest(false);
        writeStorage("user", JSON.stringify(next));
        clearStorage("guest");
        writeStorage("onboarded", "1");
        setOnboarded(true);
        return { ok: true };
      },
      register: (input) => {
        const next: AppUser = {
          id: "u" + Date.now(),
          name: input.name || "Guest User",
          email: input.email || "guest@aclinspects.com",
          phone: input.phone || "",
          propertyType: input.propertyType || "Residential",
        };
        setUser(next);
        setGuest(false);
        writeStorage("user", JSON.stringify(next));
        clearStorage("guest");
        writeStorage("onboarded", "1");
        setOnboarded(true);
        return { ok: true };
      },
      logout: () => {
        setUser(null);
        setGuest(false);
        clearStorage("user");
        clearStorage("guest");
      },
      updateUser: (patch) => {
        setUser((u) => {
          if (!u) return u;
          const next = { ...u, ...patch };
          writeStorage("user", JSON.stringify(next));
          return next;
        });
      },
      properties,
      addProperty: (p) =>
        setProperties((list) => [...list, { ...p, id: "p" + Date.now() }]),
      updateProperty: (id, patch) =>
        setProperties((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p))),
      removeProperty: (id) => setProperties((list) => list.filter((p) => p.id !== id)),
      visits,
      bookings,
      chatMessages,
      getBookingMessages: (bookingId) =>
        chatMessages.filter((m) => m.bookingId === bookingId),
      sendChatMessage: (bookingId, text) => {
        const trimmed = text.trim();
        if (!trimmed) return;
        const now = new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        });
        setChatMessages((list) => [
          ...list,
          {
            id: "c" + Date.now(),
            bookingId,
            sender: "user",
            text: trimmed,
            time: `Today · ${now}`,
          },
        ]);
        window.setTimeout(() => {
          setChatMessages((list) => [
            ...list,
            {
              id: "c" + (Date.now() + 1),
              bookingId,
              sender: "office",
              text: "Thanks — the office received your message and will follow up shortly.",
              time: `Today · ${new Date().toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}`,
            },
          ]);
        }, 900);
      },
      plan,
      invoices,
      notifications,
      markAllRead: () => setNotifications((n) => n.map((x) => ({ ...x, read: true }))),
      markNotificationRead: (id) =>
        setNotifications((n) => n.map((x) => (x.id === id ? { ...x, read: true } : x))),
      pushEnabled,
      setPushEnabled,
      appearance,
      setAppearance: (a) => {
        writeStorage("appearance", a);
        setAppearanceState(a);
        const root = document.documentElement;
        const preferDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const dark = a === "dark" || (a === "system" && preferDark);
        root.classList.toggle("dark", dark);
      },
      booking,
      setBooking: (patch) => setBookingState((b) => ({ ...b, ...patch })),
      resetBooking: () => setBookingState(emptyBooking()),
      lastRequestId,
      submitBooking: () => {
        const id = "ACL-" + Math.floor(100000 + Math.random() * 900000);
        setLastRequestId(id);
        return id;
      },
      toasts,
      pushToast,
      dismissToast: (id) => setToasts((t) => t.filter((x) => x.id !== id)),
      hideTabBar,
      setHideTabBar,
    }),
    [
      user,
      guest,
      onboarded,
      properties,
      visits,
      bookings,
      chatMessages,
      plan,
      invoices,
      notifications,
      pushEnabled,
      appearance,
      booking,
      lastRequestId,
      toasts,
      pushToast,
      hideTabBar,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
