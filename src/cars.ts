export type Car = {
  id: number
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  engine: string
  transmission: string
  color: string
  description: string
  badge?: string
}

export const cars: Car[] = [
  {
    id: 1,
    brand: 'Toyota',
    model: 'Camry',
    description:
      'Надёжный семейный седан: просторный салон, экономичный расход и мягкая подвеска для города и трассы.',
    year: 2023,
    price: 18900000,
    mileage: 12000,
    engine: '2.5 л, бензин',
    transmission: 'Автомат',
    color: '#c9ced6',
    badge: 'Хит',
  },
  {
    id: 2,
    brand: 'Hyundai',
    model: 'Tucson',
    description:
      'Городской кроссовер с высоким клиренсом, большим багажником и полным набором систем помощи водителю.',
    year: 2022,
    price: 15400000,
    mileage: 28000,
    engine: '2.0 л, бензин',
    transmission: 'Автомат',
    color: '#2f4f6f',
  },
  {
    id: 3,
    brand: 'BMW',
    model: '320i',
    description:
      'Спортивный седан с задним приводом, точным рулём и отделкой салона премиум-класса.',
    year: 2021,
    price: 21700000,
    mileage: 41000,
    engine: '2.0 л, бензин',
    transmission: 'Автомат',
    color: '#1d1f24',
    badge: 'Премиум',
  },
  {
    id: 4,
    brand: 'Kia',
    model: 'Rio',
    description:
      'Компактный и недорогой хэтчбек с механикой: лёгкий в управлении и дешёвый в обслуживании.',
    year: 2020,
    price: 7900000,
    mileage: 64000,
    engine: '1.6 л, бензин',
    transmission: 'Механика',
    color: '#b3342f',
  },
  {
    id: 5,
    brand: 'Tesla',
    model: 'Model 3',
    description:
      'Электроседан с запасом хода до 500 км, быстрой зарядкой и большим экраном вместо приборной панели.',
    year: 2023,
    price: 24500000,
    mileage: 9000,
    engine: 'Электро, 283 л.с.',
    transmission: 'Автомат',
    color: '#e8e8e8',
    badge: 'Электро',
  },
]
