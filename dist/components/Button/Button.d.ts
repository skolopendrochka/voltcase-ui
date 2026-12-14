import type { ButtonHTMLAttributes, ReactNode } from 'react';
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Текст или содержимое кнопки */
    children: ReactNode;
    /** Визуальный стиль */
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    /** Размер контрола */
    size?: 'sm' | 'md' | 'lg';
    /** Растянуть на ширину родителя */
    fullWidth?: boolean;
}
export declare function Button({ children, variant, size, fullWidth, className, type, ...rest }: ButtonProps): import("react").JSX.Element;
