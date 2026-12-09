export const formatPrice = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' ₸'

export const formatMileage = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' км'
