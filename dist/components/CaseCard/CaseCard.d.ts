import { type Rarity } from '../../types';
export interface CaseCardProps {
    /** Название кейса */
    title: string;
    /** Короткое описание */
    subtitle?: string;
    /** Цена или стоимость в демо-кредитах */
    price: string;
    /** Редкость, от неё зависит цвет карточки */
    rarity?: Rarity;
    /** Маленькая плашка в углу */
    badge?: string;
    /** Текст кнопки. Если не передан, кнопка скрыта */
    actionLabel?: string;
    /** Нажатие на кнопку карточки */
    onAction?: () => void;
    /** Заблокировать кнопку */
    actionDisabled?: boolean;
    /** Выделить карточку как выбранную */
    highlighted?: boolean;
}
export declare function CaseCard({ title, subtitle, price, rarity, badge, actionLabel, onAction, actionDisabled, highlighted, }: CaseCardProps): import("react").JSX.Element;
