import preview from '../.storybook/preview'
import { Button } from './components/Button/Button'
import { CaseCard } from './components/CaseCard/CaseCard'

const meta = preview.meta({
  title: 'Обзор/Библиотека',
  parameters: {
    docs: {
      description: {
        component:
          'VOLTCASE UI — учебный набор компонентов для лендинга открытия кейсов. В панели инструментов переключаются цветовая схема и плотность.',
      },
    },
  },
})

export const Page = meta.story({
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 880 }}>
      <div>
        <p style={{ margin: 0, color: 'var(--vc-accent)', letterSpacing: '0.14em', fontSize: 13, fontWeight: 700 }}>
          VOLTCASE UI
        </p>
        <h1 style={{ fontFamily: 'var(--vc-display)', letterSpacing: '-0.04em', margin: '8px 0' }}>
          Компоненты для спина кейсов
        </h1>
        <p style={{ color: 'var(--vc-muted)', maxWidth: 620, lineHeight: 1.5 }}>
          Семь компонентов трёх типов: простые контролы, сложные блоки и составные карточки.
          Тема и размер задаются классами <code>.vc-theme</code> и атрибутом <code>data-density</code>.
        </p>
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Button>Крутить</Button>
        <Button variant="secondary">Каталог</Button>
        <Button variant="ghost">Как это работает</Button>
      </div>
      <CaseCard
        title="Ионный контракт"
        subtitle="Учебный кейс с вымышленными предметами."
        price="240 кредитов"
        rarity="rare"
        badge="Демо"
        actionLabel="Открыть"
      />
    </div>
  ),
})
