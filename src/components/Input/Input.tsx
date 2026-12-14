import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../cx'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Подпись над полем */
  label?: string
  /** Подсказка под полем */
  hint?: ReactNode
  /** Текст ошибки. Включает состояние ошибки */
  error?: string
}

export function Input({ label, hint, error, id, className, ...rest }: InputProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const messageId = `${fieldId}-message`

  return (
    <div className={cx('vc-field', error && 'vc-field--error', className)}>
      {label ? <label htmlFor={fieldId}>{label}</label> : null}
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? messageId : undefined}
        {...rest}
      />
      {error ? (
        <p id={messageId} className="vc-field__error">{error}</p>
      ) : hint ? (
        <p id={messageId} className="vc-field__hint">{hint}</p>
      ) : null}
    </div>
  )
}
