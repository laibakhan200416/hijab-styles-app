export default function StarRating({ value = 0, onChange = () => {}, readOnly = false }) {
  const stars = [1, 2, 3, 4, 5]
  return (
    <div className="flex items-center gap-1">
      {stars.map((s) => (
        <span
          key={s}
          className={`star ${s <= value ? 'text-yellow-400' : 'text-gray-300'}`}
          onClick={() => !readOnly && onChange(s)}
          role={readOnly ? 'img' : 'button'}
          aria-label={`${s} star`}
        >
          ★
        </span>
      ))}
    </div>
  )
}
