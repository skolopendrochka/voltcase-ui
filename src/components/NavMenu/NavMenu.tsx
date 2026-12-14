import { useState } from 'react'
import { cx } from '../../cx'
import { Button } from '../Button/Button'

export interface NavItem {
  label: string
  href: string
  active?: boolean
}

export interface NavMenuProps {
  /** Название бренда */
  brand: string
  /** Ссылки меню */
  items: NavItem[]
  /** Куда ведёт клик по бренду */
  homeHref?: string
  /** Текст кнопки справа */
  actionLabel?: string
  /** Нажатие на кнопку справа */
  onAction?: () => void
}

export function NavMenu({ brand, items, homeHref = '#top', actionLabel, onAction }: NavMenuProps) {
  const [open, setOpen] = useState(false)

  return (
    <nav className={cx('vc-nav', open && 'is-open')} aria-label="Основная навигация">
      <a className="vc-nav__brand" href={homeHref} onClick={() => setOpen(false)}>
        <span className="vc-nav__mark" aria-hidden="true" />
        {brand}
      </a>
      <button
        type="button"
        className="vc-nav__toggle"
        aria-expanded={open}
        aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      <div className="vc-nav__links">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={cx(item.active && 'is-active')}
            aria-current={item.active ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
      {actionLabel ? (
        <Button size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </nav>
  )
}
