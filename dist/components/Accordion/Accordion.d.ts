export interface AccordionItem {
    id: string;
    title: string;
    content: string;
}
export interface AccordionProps {
    /** Пункты списка */
    items: AccordionItem[];
    /** Можно открыть несколько пунктов сразу */
    allowMultiple?: boolean;
    /** Какие пункты открыты при первом рендере */
    defaultOpenIds?: string[];
}
export declare function Accordion({ items, allowMultiple, defaultOpenIds }: AccordionProps): import("react").JSX.Element;
