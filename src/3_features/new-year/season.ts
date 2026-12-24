export function isNewYear(date: Date) {
  return date >= new Date(2026, 11, 15) && date < new Date(2027, 0, 15);
}
