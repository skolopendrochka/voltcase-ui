import { useId, useState } from 'react'
import { cx } from '../../cx'

export interface AccordionItem {
  id: string
  title: string
  content: string
}

export interface AccordionProps {
  /** Пункты списка */
  items: AccordionItem[]
  /** Можно открыть несколько пунктов сразу */
  allowMultiple?: boolean
  /** Какие пункты открыты при первом рендере */
  defaultOpenIds?: string[]
}

export function Accordion({ items, allowMultiple = false, defaultOpenIds = [] }: AccordionProps) {
  const [openIds, setOpenIds] = useState(defaultOpenIds)
  const baseId = useId()

  function toggle(id: string) {
    setOpenIds((current) => {
      const isOpen = current.includes(id)
      if (allowMultiple) {
        return isOpen ? current.filter((item) => item !== id) : [...current, id]
      }
      return isOpen ? [] : [id]
    })
  }

  return (
    <div className="vc-acc">
      {items.map((item) => {
        const open = openIds.includes(item.id)
        const panelId = `${baseId}-${item.id}-panel`
        const buttonId = `${baseId}-${item.id}-button`
        return (
          <div key={item.id} className={cx('vc-acc__item', open && 'is-open')}>
            <h3 className="vc-acc__heading">
              <button
                id={buttonId}
                type="button"
                className="vc-acc__trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <span className="vc-acc__chevron" aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="vc-acc__panel">
              <div className="vc-acc__panel-inner">
                <p>{item.content}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
