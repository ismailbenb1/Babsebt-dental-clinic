import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface BookingContextValue {
  isOpen: boolean;
  /** Service pre-selected when opening (null = general consultation). */
  serviceId: string | null;
  /** Increments on every open so the dialog always starts from a fresh state. */
  openCount: number;
  openBooking: (serviceId?: string) => void;
  closeBooking: () => void;
}

const noop = () => {};

const BookingContext = createContext<BookingContextValue>({
  isOpen: false,
  serviceId: null,
  openCount: 0,
  openBooking: noop,
  closeBooking: noop,
});

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [openCount, setOpenCount] = useState(0);

  const openBooking = useCallback((id?: string) => {
    setServiceId(id ?? null);
    setIsOpen(true);
    setOpenCount((n) => n + 1);
  }, []);
  const closeBooking = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, serviceId, openCount, openBooking, closeBooking }),
    [isOpen, serviceId, openCount, openBooking, closeBooking],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingContextValue {
  return useContext(BookingContext);
}
