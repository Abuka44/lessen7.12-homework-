import type { Car } from '../types'
import { CarCard } from './CarCard'

type CarListProps = {
  cars: Car[]
  onDetails: (car: Car) => void
}

export function CarList({ cars, onDetails }: CarListProps) {
  if (cars.length === 0) {
    return <p className="empty">Подходящих машин нет</p>
  }

  return (
    <div className="grid">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onDetails={() => onDetails(car)} />
      ))}
    </div>
  )
}
