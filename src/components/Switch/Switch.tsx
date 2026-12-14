import { useId } from 'react'
import { cx } from '../../cx'

export interface SwitchProps {
  /** Текст рядом с переключателем */
  label: string
  /** Включён ли переключатель */
  checked: boolean
  /** Сообщает новое значение */
  onChange?: (checked: boolean) => void
  disabled?: boolean
  /** Текст ошибки под переключателем */
  error?: string
}

export function Switch({ label, checked, onChange, disabled = false, error }: SwitchProps) {
  const id = useId()

  return (
    <div className={cx('vc-switch', disabled && 'is-disabled', error && 'has-error')}>
      <label htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          role="switch"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange?.(event.target.checked)}
        />
        <span className="vc-switch__track" aria-hidden="true">
          <span className="vc-switch__thumb" />
        </span>
        <span className="vc-switch__label">{label}</span>
      </label>
      {error ? <p className="vc-switch__error">{error}</p> : null}
    </div>
  )
}
