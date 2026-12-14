import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '../../cx'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Текст или содержимое кнопки */
  children: ReactNode
  /** Визуальный стиль */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  /** Размер контрола */
  size?: 'sm' | 'md' | 'lg'
  /** Растянуть на ширину родителя */
  fullWidth?: boolean
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        'vc-button',
        `vc-button--${variant}`,
        `vc-button--${size}`,
        fullWidth && 'is-full',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
