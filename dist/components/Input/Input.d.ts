import { type InputHTMLAttributes, type ReactNode } from 'react';
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    /** Подпись над полем */
    label?: string;
    /** Подсказка под полем */
    hint?: ReactNode;
    /** Текст ошибки. Включает состояние ошибки */
    error?: string;
}
export declare function Input({ label, hint, error, id, className, ...rest }: InputProps): import("react").JSX.Element;
