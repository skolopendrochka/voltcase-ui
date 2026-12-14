import { useState } from 'react'
import preview from '../../../.storybook/preview'
import { Switch } from './Switch'

const meta = preview.meta({
  title: 'Простые/Switch',
  component: Switch,
  args: {
    label: 'Светлая тема',
    checked: false,
    disabled: false,
    error: '',
  },
  parameters: {
    docs: {
      description: {
        component: 'Переключатель. Состояние контролируется снаружи через checked и onChange.',
      },
    },
  },
})

function Controlled(args: { label: string; checked: boolean; disabled?: boolean; error?: string }) {
  const [checked, setChecked] = useState(args.checked)
  return <Switch {...args} checked={checked} onChange={setChecked} />
}

export const Playground = meta.story({
  render: (args) => <Controlled {...args} />,
})

export const On = meta.story({
  args: { checked: true, label: 'Подтверждаю, что это учебное демо' },
  render: (args) => <Controlled {...args} />,
})

export const WithError = meta.story({
  args: { error: 'Без подтверждения форму не отправить' },
  render: (args) => <Controlled {...args} />,
})

export const Disabled = meta.story({
  args: { disabled: true, checked: true },
})
