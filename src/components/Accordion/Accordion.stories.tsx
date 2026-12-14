import preview from '../../../.storybook/preview'
import { Accordion } from './Accordion'

const items = [
  {
    id: 'real',
    title: 'Это настоящие предметы?',
    content: 'Нет. Лента и карточки показывают вымышленный дроп. Steam, оплата и инвентарь не подключены.',
  },
  {
    id: 'spin',
    title: 'Как останавливается лента?',
    content: 'Компонент получает индекс победителя и доезжает до него. В демо индекс выбирается случайно.',
  },
  {
    id: 'theme',
    title: 'Можно сменить цвета?',
    content: 'Да. Тёмная и светлая схемы и плотность контролов переключаются в панели Storybook.',
  },
]

const meta = preview.meta({
  title: 'Сложные/Accordion',
  component: Accordion,
  args: {
    items,
    allowMultiple: false,
    defaultOpenIds: ['real'],
  },
  parameters: {
    docs: {
      description: {
        component: 'Аккордеон. Открывает один пункт или несколько, если включён allowMultiple.',
      },
    },
  },
})

export const Playground = meta.story()

export const Multiple = meta.story({
  args: { allowMultiple: true, defaultOpenIds: ['real', 'spin'] },
})

export const Closed = meta.story({
  args: { defaultOpenIds: [] },
})
