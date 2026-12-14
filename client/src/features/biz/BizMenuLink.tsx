import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'
import { isExternalHref, normalizeHref } from '../../utils/hrefs'

type BizMenuLinkProps = {
  to: string
  className?: string
  onClick?: () => void
  onFocus?: () => void
  role?: string
  children: ReactNode
  'aria-current'?: 'page'
  'aria-expanded'?: boolean
  'aria-haspopup'?: 'menu'
}

export function BizMenuLink({ to, className, onClick, onFocus, role, children, ...aria }: BizMenuLinkProps) {
  const { localize } = useLocale()
  if (isExternalHref(to)) {
    return (
      <a
        href={normalizeHref(to)}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        role={role}
        onClick={onClick}
        onFocus={onFocus}
        aria-current={aria['aria-current']}
        aria-expanded={aria['aria-expanded']}
        aria-haspopup={aria['aria-haspopup']}
      >
        {children}
      </a>
    )
  }
  return (
    <Link
      to={localize(to)}
      className={className}
      role={role}
      onClick={onClick}
      onFocus={onFocus}
      aria-current={aria['aria-current']}
      aria-expanded={aria['aria-expanded']}
      aria-haspopup={aria['aria-haspopup']}
    >
      {children}
    </Link>
  )
}
