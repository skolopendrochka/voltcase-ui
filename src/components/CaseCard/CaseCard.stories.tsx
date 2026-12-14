import preview from '../../../.storybook/preview'
import { CaseCard } from './CaseCard'

const meta = preview.meta({
  title: 'Составные/CaseCard',
  component: CaseCard,
  args: {
    title: 'Ионный контракт',
    subtitle: 'Ночной набор с синими и фиолетовыми предметами.',
    price: '240 кредитов',
    rarity: 'rare',
    badge: 'Хит',
    actionLabel: 'Крутить',
    highlighted: false,
    actionDisabled: false,
  },
  argTypes: {
    rarity: { control: 'select', options: ['common', 'uncommon', 'rare', 'epic', 'legendary'] },
  },
  parameters: {
    docs: {
      description: {
        component: 'Карточка кейса: иллюстрация, редкость, цена и кнопка действия.',
      },
    },
  },
})

export const Playground = meta.story()

export const Rarities = meta.story({
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
      <CaseCard title="Серый запас" price="80 кредитов" rarity="common" actionLabel="Открыть" />
      <CaseCard title="Полярный архив" price="480 кредитов" rarity="epic" badge="Новый" actionLabel="Открыть" />
      <CaseCard title="Золотой протокол" price="960 кредитов" rarity="legendary" highlighted actionLabel="Открыть" />
    </div>
  ),
})

export const WithoutAction = meta.story({
  args: { actionLabel: '', badge: '' },
})
