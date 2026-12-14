import preview from '../../../.storybook/preview'
import { Button } from './Button'

const meta = preview.meta({
  title: 'Простые/Button',
  component: Button,
  args: {
    children: 'Крутить кейс',
    variant: 'primary',
    size: 'md',
    disabled: false,
    fullWidth: false,
  },
  argTypes: {
    children: { control: 'text' },
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  parameters: {
    docs: {
      description: {
        component: 'Кнопка. Вариант, размер и ширина приходят пропсами. Цвет и базовая высота берутся из темы.',
      },
    },
  },
})

export const Playground = meta.story()

export const Variants = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button variant="primary">Основная</Button>
      <Button variant="secondary">Вторичная</Button>
      <Button variant="ghost">Прозрачная</Button>
      <Button variant="danger">Опасная</Button>
    </div>
  ),
})

export const Sizes = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="sm">Малая</Button>
      <Button size="md">Средняя</Button>
      <Button size="lg">Крупная</Button>
    </div>
  ),
})

export const Disabled = meta.story({
  args: { disabled: true, children: 'Недоступно' },
})
