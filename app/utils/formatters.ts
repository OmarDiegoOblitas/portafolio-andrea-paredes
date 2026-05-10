export const formatYearMonth = (isoDate: string) => {
  const date = new Date(isoDate)
  return new Intl.DateTimeFormat('es-PE', {
    year: 'numeric',
    month: 'short',
  }).format(date)
}
