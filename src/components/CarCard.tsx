import type { Car } from '../types'
import { formatMileage, formatPrice } from '../format'
import { CarImage } from './CarImage'

type CarCardProps = {
  car: Car
  onDetails: () => void
}

export function CarCard({ car, onDetails }: CarCardProps) {
  return (
    <article className="card">
      <div className="card__media">
        <CarImage color={car.color} />
        {car.badge && <span className="card__badge">{car.badge}</span>}
      </div>
      <div className="card__body">
        <h3 className="card__title">
          {car.brand} {car.model}
        </h3>
        <p className="card__year">{car.year} год</p>
        <dl className="card__specs">
          <div>
            <dt>Пробег</dt>
            <dd>{formatMileage(car.mileage)}</dd>
          </div>
          <div>
            <dt>Двигатель</dt>
            <dd>{car.engine}</dd>
          </div>
          <div>
            <dt>КПП</dt>
            <dd>{car.transmission}</dd>
          </div>
        </dl>
        <div className="card__footer">
          <span className="price">{formatPrice(car.price)}</span>
          <button type="button" className="btn" onClick={onDetails}>
            Подробнее
          </button>
        </div>
      </div>
    </article>
  )
}
