import { definePreview } from '@storybook/react-vite'
import '../src/styles.css'

export default definePreview({
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    options: {
      storySort: {
        order: ['Обзор', 'Простые', 'Сложные', 'Составные'],
      },
    },
  },
  initialGlobals: {
    theme: 'dark',
    density: 'regular',
  },
  globalTypes: {
    theme: {
      name: 'Тема',
      description: 'Цветовая схема',
      defaultValue: 'dark',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'dark', title: 'Тёмная' },
          { value: 'light', title: 'Светлая' },
        ],
        dynamicTitle: true,
      },
    },
    density: {
      name: 'Плотность',
      description: 'Размер контролов',
      defaultValue: 'regular',
      toolbar: {
        icon: 'component',
        items: [
          { value: 'compact', title: 'Компакт' },
          { value: 'regular', title: 'Обычная' },
          { value: 'comfortable', title: 'Крупная' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const light = context.globals.theme === 'light'
      const density = String(context.globals.density ?? 'regular')
      return (
        <div
          className={light ? 'vc-theme vc-theme-light' : 'vc-theme'}
          data-density={density}
          style={{ minHeight: '100vh', padding: 28, background: 'var(--vc-bg)', color: 'var(--vc-text)' }}
        >
          <Story />
        </div>
      )
    },
  ],
})
