import { useEffect, useRef } from 'react'
import type { Car } from '../cars'
import { formatMileage, formatPrice } from '../format'
import CarImage from './CarImage'

type CarModalProps = {
  car: Car
  onClose: () => void
}

// Нативный <dialog>: Esc, затемнение фона и фокус внутри окна работают из коробки
export default function CarModal({ car, onClose }: CarModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => {
        // клик по затемнённому фону (сам <dialog>) закрывает окно
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal__media">
        <CarImage color={car.color} />
        {car.badge && <span className="card__badge">{car.badge}</span>}
        <button type="button" className="modal__close" aria-label="Закрыть" onClick={onClose}>
          ✕
        </button>
      </div>
      <div className="modal__body">
        <h2 id="modal-title" className="card__title">
          {car.brand} {car.model}
        </h2>
        <p className="card__year">{car.year} год</p>
        <p className="modal__desc">{car.description}</p>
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
          <div>
            <dt>Год выпуска</dt>
            <dd>{car.year}</dd>
          </div>
        </dl>
        <div className="card__footer">
          <span className="price">{formatPrice(car.price)}</span>
          <button type="button" className="btn" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </dialog>
  )
}
