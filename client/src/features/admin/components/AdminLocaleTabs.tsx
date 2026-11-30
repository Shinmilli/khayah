export type AdminEditLocale = 'ko' | 'en'

const LOCALES: { id: AdminEditLocale; label: string }[] = [
  { id: 'ko', label: '국문' },
  { id: 'en', label: '영문' },
]

export function AdminLocaleTabs({
  value,
  onChange,
  className = 'admin-segmented',
}: {
  value: AdminEditLocale
  onChange: (next: AdminEditLocale) => void
  className?: string
}) {
  return (
    <div className={className} role="group" aria-label="편집 언어">
      {LOCALES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={`admin-segmented__btn${value === id ? ' admin-segmented__btn--active' : ''}`}
          onClick={() => onChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export function AdminLocaleEmptyNote({ locale }: { locale: AdminEditLocale }) {
  if (locale !== 'en') return null
  return (
    <p className="admin-panel__foot" role="status">
      영문 탭은 공개 영어 화면과 같은 문장을 보여 줍니다. 여기서 고치면 영어만 저장되고, 국문 원문은 그대로입니다.
    </p>
  )
}
