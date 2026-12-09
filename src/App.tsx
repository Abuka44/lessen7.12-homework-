import { useState } from 'react'
import BrandFilter from './components/BrandFilter'
import CarImage from './components/CarImage'
import CarModal from './components/CarModal'
import { cars, type Car } from './cars'
import { formatMileage, formatPrice } from './format'

function CarCard({ car, onDetails }: { car: Car; onDetails: () => void }) {
  return (
    <article className="card">
      <div className="card__media">
        <CarImage color={car.color} />
        {car.badge && <span className="card__badge">{car.badge}</span>}
      </div>
      <div className="card__body">
        <h2 className="card__title">
          {car.brand} {car.model}
        </h2>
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

const brands = [...new Set(cars.map((car) => car.brand))]

type Theme = 'light' | 'dark'

// Начальную тему выставляет скрипт в index.html (до отрисовки, без мерцания)
const getInitialTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'

export default function App() {
  const [brand, setBrand] = useState<string | null>(null)
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [selected, setSelected] = useState<Car | null>(null)

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // localStorage может быть недоступен (приватный режим) — тема просто не сохранится
    }
  }

  const visibleCars = brand ? cars.filter((car) => car.brand === brand) : cars

  return (
    <>
      <header className="header">
        <span className="logo">АвтоСалон</span>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>
      <main className="container">
        <h1 className="title">Автомобили в наличии</h1>
        <p className="subtitle">Найдено: {visibleCars.length} из {cars.length}</p>
        <BrandFilter brands={brands} value={brand} onChange={setBrand} />
        <section className="grid">
          {visibleCars.map((car) => (
            <CarCard key={car.id} car={car} onDetails={() => setSelected(car)} />
          ))}
        </section>
      </main>
      {selected && <CarModal car={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
