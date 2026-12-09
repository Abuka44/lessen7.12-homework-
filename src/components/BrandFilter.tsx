type BrandFilterProps = {
  brands: string[]
  value: string | null
  onChange: (brand: string | null) => void
}

export default function BrandFilter({ brands, value, onChange }: BrandFilterProps) {
  return (
    <div className="filter" role="group" aria-label="Фильтр по марке">
      <button
        type="button"
        className={`chip${value === null ? ' chip--active' : ''}`}
        onClick={() => onChange(null)}
      >
        Все
      </button>
      {brands.map((brand) => (
        <button
          key={brand}
          type="button"
          className={`chip${value === brand ? ' chip--active' : ''}`}
          onClick={() => onChange(brand)}
        >
          {brand}
        </button>
      ))}
    </div>
  )
}
