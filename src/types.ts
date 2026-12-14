export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

export const rarityLabel: Record<Rarity, string> = {
  common: 'Обычный',
  uncommon: 'Необычный',
  rare: 'Редкий',
  epic: 'Эпический',
  legendary: 'Легендарный',
}
