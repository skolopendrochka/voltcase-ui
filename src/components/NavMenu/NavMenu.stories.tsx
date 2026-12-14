import preview from '../../../.storybook/preview'
import { NavMenu } from './NavMenu'

const items = [
  { label: 'Крутить', href: '#spin', active: true },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Вопросы', href: '#faq' },
  { label: 'Доступ', href: '#access' },
]

const meta = preview.meta({
  title: 'Составные/NavMenu',
  component: NavMenu,
  args: {
    brand: 'VOLTCASE',
    items,
    actionLabel: 'Демо-доступ',
  },
  parameters: {
    docs: {
      description: {
        component: 'Меню: бренд, ссылки и кнопка действия. На узком экране ссылки прячутся за кнопкой.',
      },
    },
  },
})

export const Playground = meta.story()

export const WithoutAction = meta.story({
  args: { actionLabel: '' },
})

export const AnotherActive = meta.story({
  args: {
    items: items.map((item) => ({ ...item, active: item.href === '#cases' })),
  },
})
