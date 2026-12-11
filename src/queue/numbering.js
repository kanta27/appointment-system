// Appointment numbers: "A-" + 3-digit sequence that restarts every day (server local time).
// The next number is (highest sequence among today's rows) + 1, so deleting a row
// can never hand out a number that was already used.

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function nextNumber(rows, date = todayKey()) {
  const sequence = rows
    .filter((row) => row.date === date)
    .reduce((max, row) => Math.max(max, Number(row.sequence) || 0), 0) + 1;
  return { sequence, appointmentNo: formatNumber(sequence) };
}

export function formatNumber(sequence) {
  return `A-${String(sequence).padStart(3, "0")}`;
}
