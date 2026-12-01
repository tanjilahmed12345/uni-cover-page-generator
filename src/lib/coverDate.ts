/** The cover stores the date as a plain string in the browser's en-GB form (dd/mm/yyyy). */
export function formatCoverDate(date: Date): string {
  return date.toLocaleDateString('en-GB');
}

/** Reads dd/mm/yyyy back into a Date. Returns undefined for free text such as "Spring 2027". */
export function parseCoverDate(value: string): Date | undefined {
  const m = /^\s*(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})\s*$/.exec(value);
  if (!m) return undefined;
  const [day, month, year] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(year, month - 1, day);
  const valid = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return valid ? date : undefined;
}
