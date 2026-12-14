export interface SwitchProps {
    /** Текст рядом с переключателем */
    label: string;
    /** Включён ли переключатель */
    checked: boolean;
    /** Сообщает новое значение */
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    /** Текст ошибки под переключателем */
    error?: string;
}
export declare function Switch({ label, checked, onChange, disabled, error }: SwitchProps): import("react").JSX.Element;
