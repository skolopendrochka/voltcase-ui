import preview from '../../../.storybook/preview'
import { Input } from './Input'

const meta = preview.meta({
  title: 'Простые/Input',
  component: Input,
  args: {
    label: 'Почта',
    placeholder: 'you@mail.com',
    hint: 'На неё не придёт настоящее письмо: это демо.',
    error: '',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        component: 'Поле ввода с подписью, подсказкой и состоянием ошибки.',
      },
    },
  },
})

export const Playground = meta.story()

export const WithError = meta.story({
  args: {
    error: 'Введите почту в формате name@mail.com',
    hint: '',
    defaultValue: 'не почта',
  },
})

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: 'demo@voltcase.local', hint: 'Поле заблокировано' },
})
