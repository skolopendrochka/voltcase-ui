import { useId } from 'react'
import { cx } from '../../cx'
import { rarityLabel, type Rarity } from '../../types'
import { Button } from '../Button/Button'

export interface CaseCardProps {
  /** Название кейса */
  title: string
  /** Короткое описание */
  subtitle?: string
  /** Цена или стоимость в демо-кредитах */
  price: string
  /** Редкость, от неё зависит цвет карточки */
  rarity?: Rarity
  /** Маленькая плашка в углу */
  badge?: string
  /** Текст кнопки. Если не передан, кнопка скрыта */
  actionLabel?: string
  /** Нажатие на кнопку карточки */
  onAction?: () => void
  /** Заблокировать кнопку */
  actionDisabled?: boolean
  /** Выделить карточку как выбранную */
  highlighted?: boolean
}

export function CaseCard({
  title,
  subtitle,
  price,
  rarity = 'rare',
  badge,
  actionLabel,
  onAction,
  actionDisabled = false,
  highlighted = false,
}: CaseCardProps) {
  const gradientId = `vc-case-${useId().replace(/:/g, '')}`

  return (
    <article className={cx('vc-card', `vc-rarity-${rarity}`, highlighted && 'is-highlighted')}>
      <div className="vc-card__art">
        <svg viewBox="0 0 320 180" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--rarity)" />
              <stop offset="1" stopColor="var(--vc-bg)" />
            </linearGradient>
          </defs>
          <rect x="36" y="34" width="248" height="118" rx="18" fill={`url(#${gradientId})`} />
          <rect x="36" y="78" width="248" height="16" fill="rgba(0,0,0,0.28)" />
          <rect x="142" y="68" width="36" height="36" rx="8" fill="#140f0a" />
          <circle cx="160" cy="86" r="5" fill="#ffc857" />
          <path d="M70 52h48M70 64h28" stroke="rgba(255,255,255,0.55)" strokeWidth="4" strokeLinecap="round" />
        </svg>
        {badge ? <span className="vc-card__badge">{badge}</span> : null}
      </div>
      <div className="vc-card__body">
        <p className="vc-card__rarity">{rarityLabel[rarity]}</p>
        <h3>{title}</h3>
        {subtitle ? <p className="vc-card__subtitle">{subtitle}</p> : null}
        <div className="vc-card__foot">
          <strong>{price}</strong>
          {actionLabel ? (
            <Button size="sm" onClick={onAction} disabled={actionDisabled}>
              {actionLabel}
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  )
}
