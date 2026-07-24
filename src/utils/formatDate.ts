export function formatDate(date: Date, locale = 'pt-BR'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatDateISO(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function getYear(date: Date): number {
  return date.getFullYear();
}
