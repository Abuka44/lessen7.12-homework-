export default function CarImage({ color }: { color: string }) {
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
