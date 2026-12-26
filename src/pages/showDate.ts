const italianMonths = [
  'gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
  'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre',
];

export function parseShowDate(text: string): Date | null {
  const match = /^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/i.exec(text.trim());
  if (!match) return null;

  const day = Number(match[1]);
  const month = italianMonths.indexOf(match[2].toLowerCase());
  const year = Number(match[3]);
  if (month === -1 || year < 1000) return null;

  const date = new Date(year, month, day);
  return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day
    ? date
    : null;
}

export function isPastShow(date: Date | null, now: Date): boolean {
  return date !== null && date < new Date(now.getFullYear(), now.getMonth(), now.getDate());
}
