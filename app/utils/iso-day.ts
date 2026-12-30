// Entry dates are UTC calendar days; compare and group them as `YYYY-MM-DD`.
export const isoDay = (value: string | Date): string => new Date(value).toISOString().slice(0, 10)
