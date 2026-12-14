import { useState } from 'react'
import preview from '../../../.storybook/preview'
import { Button } from '../Button/Button'
import { CaseReel, type CaseReelProps } from './CaseReel'

const items = [
  { id: 'dust', title: 'Пыльный контур', rarity: 'common' as const },
  { id: 'pulse', title: 'Синий импульс', rarity: 'uncommon' as const },
  { id: 'scar', title: 'Фиолетовый шрам', rarity: 'rare' as const },
  { id: 'neon', title: 'Розовый неон', rarity: 'epic' as const },
  { id: 'spark', title: 'Золотая искра', rarity: 'legendary' as const },
  { id: 'ash', title: 'Серый протокол', rarity: 'common' as const },
  { id: 'tide', title: 'Бирюзовый след', rarity: 'uncommon' as const },
  { id: 'flare', title: 'Алый контур', rarity: 'epic' as const },
]

const meta = preview.meta({
  title: 'Сложные/CaseReel',
  component: CaseReel,
  args: {
    items,
    duration: 4800,
    spinKey: 0,
    winnerIndex: 2,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Лента открытия кейса. Чтобы крутить, увеличьте spinKey. Лента остановится на winnerIndex.',
      },
    },
  },
})

function ReelDemo({ items: reelItems, duration }: CaseReelProps) {
  const [spinKey, setSpinKey] = useState(0)
  const [winnerIndex, setWinnerIndex] = useState(2)
  const [last, setLast] = useState('Лента ещё не крутилась')

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <CaseReel
        items={reelItems}
        duration={duration}
        spinKey={spinKey}
        winnerIndex={winnerIndex}
        onRest={(item) => setLast(`Дроп: ${item.title}`)}
      />
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <Button
          onClick={() => {
            setWinnerIndex(Math.floor(Math.random() * reelItems.length))
            setSpinKey((value) => value + 1)
          }}
        >
          Крутить
        </Button>
        <span>{last}</span>
      </div>
    </div>
  )
}

export const Playground = meta.story({
  render: (args) => <ReelDemo {...args} />,
})

export const Fast = meta.story({
  args: { duration: 1800 },
  render: (args) => <ReelDemo {...args} />,
})
