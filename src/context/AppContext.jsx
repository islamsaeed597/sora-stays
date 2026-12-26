import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import {
  SEED_PROPERTIES,
  SEED_REVIEWS,
  SEED_RESERVATIONS,
} from "../data/seedData";

const STORAGE_KEYS = {
  PROPERTIES: "sora_properties_v1",
  REVIEWS: "sora_reviews_v1",
  RESERVATIONS: "sora_reservations_v1",
  WISHLIST: "sora_wishlist_v1",
  COMPARE: "sora_compare_v1",
  USER: "sora_user_v1",
  THEME: "sora_theme",
};

const DEFAULT_GUEST_USER = {
  id: "user-guest-1",
  name: "Alex Mercer",
  email: "alex.mercer@sora.demo",
  phone: "+1 (212) 555-0101",
  role: "guest",
};

const DEFAULT_ADMIN_USER = {
  id: "user-admin-1",
  name: "Clara Lindholm",
  email: "admin@sora.demo",
  phone: "+1 (212) 555-0109",
  role: "admin",
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [properties, setProperties] = useState(() =>
    loadJSON(STORAGE_KEYS.PROPERTIES, SEED_PROPERTIES)
  );
  const [reviews, setReviews] = useState(() =>
    loadJSON(STORAGE_KEYS.REVIEWS, SEED_REVIEWS)
  );
  const [reservations, setReservations] = useState(() =>
    loadJSON(STORAGE_KEYS.RESERVATIONS, SEED_RESERVATIONS)
  );
  const [wishlist, setWishlist] = useState(() =>
    loadJSON(STORAGE_KEYS.WISHLIST, ["prop-01", "prop-02", "prop-05"])
  );
  const [compareIds, setCompareIds] = useState(() =>
    loadJSON(STORAGE_KEYS.COMPARE, [])
  );
  const [user, setUser] = useState(() =>
    loadJSON(STORAGE_KEYS.USER, DEFAULT_GUEST_USER)
  );
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME) || "light";
    } catch {
      return "light";
    }
  });
  const [toasts, setToasts] = useState([]);

  // Sync theme to document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Persist domain state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
    } catch {
      // ignore
    }
  }, [properties]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(reservations));
    } catch {
      // ignore
    }
  }, [reservations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  const addToast = useCallback((message, type = "info") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  // Auth & Role Switcher
  const switchRole = useCallback(
    (targetRole) => {
      if (targetRole === "admin") {
        setUser(DEFAULT_ADMIN_USER);
        addToast("Switched to Admin workspace view", "success");
      } else {
        setUser(DEFAULT_GUEST_USER);
        addToast("Switched to Guest storefront view", "info");
      }
    },
    [addToast]
  );

  const loginUser = useCallback(
    ({ name, email, role = "guest" }) => {
      const nextUser = {
        id: `user-${Date.now()}`,
        name: name || (role === "admin" ? DEFAULT_ADMIN_USER.name : "Guest User"),
        email,
        phone: "+1 (212) 555-0101",
        role,
      };
      setUser(nextUser);
      addToast(`Welcome back, ${nextUser.name}`, "success");
    },
    [addToast]
  );

  const logoutUser = useCallback(() => {
    setUser(null);
    addToast("Signed out of SORA", "info");
  }, [addToast]);

  // Wishlist
  const toggleWishlist = useCallback(
    (propertyId) => {
      const exists = wishlist.includes(propertyId);
      if (exists) {
        setWishlist((prev) => prev.filter((id) => id !== propertyId));
        addToast("Removed from saved residences", "info");
      } else {
        setWishlist((prev) => (prev.includes(propertyId) ? prev : [...prev, propertyId]));
        addToast("Saved to your wishlist", "success");
      }
    },
    [wishlist, addToast]
  );

  // Compare (up to 3)
  const toggleCompare = useCallback(
    (propertyId) => {
      if (compareIds.includes(propertyId)) {
        setCompareIds((prev) => prev.filter((id) => id !== propertyId));
        return;
      }
      if (compareIds.length >= 3) {
        addToast("You can compare up to 3 residences side by side", "warning");
        return;
      }
      setCompareIds((prev) => (prev.includes(propertyId) ? prev : [...prev, propertyId]));
      addToast("Added to comparison tray", "info");
    },
    [compareIds, addToast]
  );

  const clearCompare = useCallback(() => setCompareIds([]), []);

  // Property CRUD
  const createProperty = useCallback(
    (data) => {
      const newProperty = {
        ...data,
        id: `prop-${Date.now().toString(36)}`,
        rating: Number(data.rating) || 4.9,
        reviewCount: 0,
        createdAt: new Date().toISOString(),
      };
      setProperties((prev) => [newProperty, ...prev]);
      addToast(`Published "${newProperty.name}"`, "success");
      return newProperty;
    },
    [addToast]
  );

  const updateProperty = useCallback(
    (id, updates) => {
      setProperties((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
      );
      addToast("Residence details updated", "success");
    },
    [addToast]
  );

  const deleteProperty = useCallback(
    (id) => {
      setProperties((prev) => prev.filter((p) => p.id !== id));
      setWishlist((prev) => prev.filter((wId) => wId !== id));
      setCompareIds((prev) => prev.filter((cId) => cId !== id));
      addToast("Residence removed from catalog", "info");
    },
    [addToast]
  );

  // Reservations
  const createReservation = useCallback(
    (payload) => {
      const code = `SORA-${Math.floor(2700 + Math.random() * 7200)}`;
      const newRes = {
        ...payload,
        id: `res-${Date.now()}`,
        bookingCode: code,
        status: payload.instantBook ? "confirmed" : "pending",
        paymentStatus: payload.instantBook ? "paid" : "pending",
        createdAt: new Date().toISOString(),
      };
      setReservations((prev) => [newRes, ...prev]);
      addToast(
        payload.instantBook
          ? `Booking ${code} confirmed instantly`
          : `Booking request ${code} submitted`,
        "success"
      );
      return newRes;
    },
    [addToast]
  );

  const updateReservationStatus = useCallback(
    (id, status, paymentStatus) => {
      setReservations((prev) =>
        prev.map((r) => {
          if (r.id !== id) return r;
          return {
            ...r,
            status: status ?? r.status,
            paymentStatus: paymentStatus ?? r.paymentStatus,
          };
        })
      );
      addToast("Reservation status updated", "success");
    },
    [addToast]
  );

  // Reviews
  const addReview = useCallback(
    (reviewPayload) => {
      const newReview = {
        ...reviewPayload,
        id: `rev-${Date.now()}`,
        createdAt: new Date().toISOString().split("T")[0],
      };
      setReviews((prev) => [newReview, ...prev]);

      // Recalculate property rating & reviewCount
      setProperties((prev) =>
        prev.map((p) => {
          if (p.id !== reviewPayload.propertyId) return p;
          const nextCount = (p.reviewCount || 0) + 1;
          const nextRating = Number(
            (((p.rating || 4.8) * (p.reviewCount || 1) + reviewPayload.rating) /
              nextCount).toFixed(2)
          );
          return { ...p, reviewCount: nextCount, rating: Math.min(5, nextRating) };
        })
      );
      addToast("Thank you — your review is now live", "success");
    },
    [addToast]
  );

  // Reset Demo Data
  const resetDemoData = useCallback(() => {
    setProperties(SEED_PROPERTIES);
    setReviews(SEED_REVIEWS);
    setReservations(SEED_RESERVATIONS);
    setWishlist(["prop-01", "prop-02", "prop-05"]);
    setCompareIds([]);
    addToast("Demo catalog & bookings reset to defaults", "info");
  }, [addToast]);

  // Derived customers directory from reservations
  const customers = useMemo(() => {
    const map = new Map();
    reservations.forEach((res) => {
      const key = res.guestEmail.toLowerCase();
      const existing = map.get(key) || {
        id: key,
        name: res.guestName,
        email: res.guestEmail,
        phone: res.guestPhone || "—",
        totalBookings: 0,
        totalSpent: 0,
        lastBooking: res.checkIn,
        cities: new Set(),
      };
      existing.totalBookings += 1;
      if (res.status !== "cancelled") {
        existing.totalSpent += Number(res.totalPrice) || 0;
      }
      if (res.checkIn > existing.lastBooking) {
        existing.lastBooking = res.checkIn;
      }
      if (res.propertyCity) existing.cities.add(res.propertyCity);
      map.set(key, existing);
    });
    return Array.from(map.values())
      .map((c) => ({ ...c, cities: Array.from(c.cities) }))
      .sort((a, b) => b.totalSpent - a.totalSpent);
  }, [reservations]);

  const value = useMemo(
    () => ({
      properties,
      reviews,
      reservations,
      customers,
      wishlist,
      compareIds,
      user,
      theme,
      toasts,
      toggleTheme,
      addToast,
      dismissToast,
      switchRole,
      loginUser,
      logoutUser,
      toggleWishlist,
      toggleCompare,
      clearCompare,
      createProperty,
      updateProperty,
      deleteProperty,
      createReservation,
      updateReservationStatus,
      addReview,
      resetDemoData,
    }),
    [
      properties,
      reviews,
      reservations,
      customers,
      wishlist,
      compareIds,
      user,
      theme,
      toasts,
      toggleTheme,
      addToast,
      dismissToast,
      switchRole,
      loginUser,
      logoutUser,
      toggleWishlist,
      toggleCompare,
      clearCompare,
      createProperty,
      updateProperty,
      deleteProperty,
      createReservation,
      updateReservationStatus,
      addReview,
      resetDemoData,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
