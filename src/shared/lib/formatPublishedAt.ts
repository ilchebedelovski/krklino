export function formatPublishedAt(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Непознат датум'

  return new Intl.DateTimeFormat('mk-MK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}
