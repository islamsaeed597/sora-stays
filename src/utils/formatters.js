export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

export function calculateNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = end.getTime() - start.getTime();
  if (Number.isNaN(diff) || diff <= 0) return 0;
  return Math.round(diff / (1000 * 60 * 60 * 24));
}

export function calculateBookingPrice(pricePerNight, cleaningFee, nights) {
  const safeNights = Math.max(1, nights || 0);
  const accommodation = pricePerNight * safeNights;
  const serviceFee = Math.round(accommodation * 0.1);
  const total = accommodation + (cleaningFee || 0) + serviceFee;
  return {
    nights: safeNights,
    accommodation,
    cleaningFee: cleaningFee || 0,
    serviceFee,
    total,
  };
}

export function getDefaultDates() {
  const start = new Date();
  start.setDate(start.getDate() + 14);
  const end = new Date(start);
  end.setDate(end.getDate() + 4);
  const fmt = (d) => d.toISOString().split("T")[0];
  return { checkIn: fmt(start), checkOut: fmt(end) };
}
