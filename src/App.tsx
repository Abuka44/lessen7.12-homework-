import { useState } from 'react'
import { BrandFilter } from './components/BrandFilter'
import { CarList } from './components/CarList'
import { CarModal } from './components/CarModal'
import { Header } from './components/Header'
import { Section } from './components/Section'
import { cars } from './data/cars'
import type { Car } from './types'

const brands = [...new Set(cars.map((car) => car.brand))]

const EXPENSIVE_FROM = 20_000_000

export default function App() {
  const [brand, setBrand] = useState<string | null>(null)
  const [selected, setSelected] = useState<Car | null>(null)

  const visibleCars = brand ? cars.filter((car) => car.brand === brand) : cars

  return (
    <>
      <Header />
      <main className="container">
        <h1 className="title">Автомобили в наличии</h1>
        <p className="subtitle">Найдено: {visibleCars.length} из {cars.length}</p>
        <BrandFilter brands={brands} value={brand} onChange={setBrand} />

        <Section title="Новинки">
          <CarList cars={visibleCars.filter((car) => car.isNew)} onDetails={setSelected} />
        </Section>
        <Section title="Все машины">
          <CarList cars={visibleCars} onDetails={setSelected} />
        </Section>
        <Section title={`Дороже ${EXPENSIVE_FROM / 1_000_000} млн`}>
          <CarList
            cars={visibleCars.filter((car) => car.price > EXPENSIVE_FROM)}
            onDetails={setSelected}
          />
        </Section>
      </main>
      {selected && <CarModal car={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
