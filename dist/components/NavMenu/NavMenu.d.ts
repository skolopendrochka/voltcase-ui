export interface NavItem {
    label: string;
    href: string;
    active?: boolean;
}
export interface NavMenuProps {
    /** Название бренда */
    brand: string;
    /** Ссылки меню */
    items: NavItem[];
    /** Куда ведёт клик по бренду */
    homeHref?: string;
    /** Текст кнопки справа */
    actionLabel?: string;
    /** Нажатие на кнопку справа */
    onAction?: () => void;
}
export declare function NavMenu({ brand, items, homeHref, actionLabel, onAction }: NavMenuProps): import("react").JSX.Element;
