interface Props {
  title: string
  subtitle: string
}

const POINTS = [
  'Compare test prices across hospitals near you',
  'Book a time slot in under 3 minutes',
  'Pay securely with Razorpay',
  'Read reviews from verified patients',
]

export default function AuthSidePanel({ title, subtitle }: Props) {
  return (
    <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white p-12">
      <div className="text-2xl font-bold tracking-tight">MedCompare</div>

      <div>
        <h2 className="text-4xl font-bold leading-tight mb-4">{title}</h2>
        <p className="text-blue-100 text-base mb-8 max-w-md leading-relaxed">
          {subtitle}
        </p>
        <ul className="space-y-4">
          {POINTS.map(point => (
            <li key={point} className="flex items-center gap-3 text-sm text-blue-50">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 6.5L5 9L9.5 3.5" stroke="white" strokeWidth="1.8"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-blue-200">
        Prices are listed by hospitals. This is not medical advice.
      </p>
    </div>
  )
}