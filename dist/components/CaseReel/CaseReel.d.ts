import { type Rarity } from '../../types';
export interface ReelItem {
    id: string;
    title: string;
    rarity: Rarity;
}
export interface CaseReelProps {
    /** Предметы, которые едут по ленте */
    items: ReelItem[];
    /** Увеличьте значение, чтобы запустить прокрутку */
    spinKey?: number;
    /** Индекс предмета, на котором остановится лента */
    winnerIndex?: number;
    /** Длительность анимации в миллисекундах */
    duration?: number;
    /** Вызывается, когда лента остановилась */
    onRest?: (item: ReelItem) => void;
}
export declare function CaseReel({ items, spinKey, winnerIndex, duration, onRest, }: CaseReelProps): import("react").JSX.Element;
