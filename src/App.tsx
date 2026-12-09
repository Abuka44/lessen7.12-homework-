import { useState } from 'react'
import BrandFilter from './components/BrandFilter'
import { cars, type Car } from './cars'

const formatPrice = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' ₸'

const formatMileage = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' км'

function CarImage({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 200 110" role="img" aria-hidden="true" className="card__img">
      <rect width="200" height="110" className="card__bg" />
      <path
        d="M22 74 L38 52 Q42 46 50 46 H122 Q130 46 136 52 L158 66 Q172 68 176 76 V82 H22 Z"
        fill={color}
        stroke="#000"
        strokeOpacity="0.15"
      />
      <path d="M50 52 H84 V66 H42 Z M92 52 H122 L140 66 H92 Z" fill="#fff" opacity="0.55" />
      <circle cx="54" cy="84" r="12" fill="#222" />
      <circle cx="54" cy="84" r="5" fill="#999" />
      <circle cx="146" cy="84" r="12" fill="#222" />
      <circle cx="146" cy="84" r="5" fill="#999" />
    </svg>
  )
}

function CarCard({ car }: { car: Car }) {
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
          <button type="button" className="btn">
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
            <CarCard key={car.id} car={car} />
          ))}
        </section>
      </main>
    </>
  )
}
