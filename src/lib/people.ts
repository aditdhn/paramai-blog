// The illustrated cast (drawn by src/components/Person.astro) and the block
// colours. Colours are light enough for dark ink text in both themes.
export const COLORS = {
  violet: '#B7A2FF',
  pink: '#FF9DB5',
  orange: '#FF9A52',
  green: '#5FD3A5',
  yellow: '#FFD04F',
  sky: '#7CCBFF',
} as const
export type Color = keyof typeof COLORS

export type Hair = 'short' | 'quiff' | 'long' | 'bun' | 'plaits' | 'curly' | 'turban' | 'hardhat' | 'sunhat' | 'hijab'
export type Extra = 'glasses' | 'headphones' | 'stethoscope' | 'tie' | 'blazer' | 'straps' | 'kurta' | 'beard' | 'dupatta' | 'vest'
export interface Look { skin: string; hair: Hair; hairColor: string; top: string; accent: string; extras?: Extra[] }

const K = '#2A1A22'
export const PEOPLE = {
  coder: { skin: '#C98A5E', hair: 'curly', hairColor: K, top: '#3B2A8C', accent: '#FFD04F', extras: ['glasses'] },
  doctor: { skin: '#A9683F', hair: 'bun', hairColor: K, top: '#FFFFFF', accent: '#0E7C66', extras: ['stethoscope'] },
  engineer: { skin: '#D79B6E', hair: 'hardhat', hairColor: K, top: '#2F4B8F', accent: '#FFD04F', extras: ['vest'] },
  farmer: { skin: '#9A5B36', hair: 'sunhat', hairColor: '#4A2C1E', top: '#F4F1E8', accent: '#C2410C', extras: ['kurta'] },
  founder: { skin: '#C98A5E', hair: 'turban', hairColor: K, top: '#23405E', accent: '#C2410C', extras: ['beard', 'blazer'] },
  artist: { skin: '#E0AD82', hair: 'long', hairColor: '#5A2A20', top: '#C2410C', accent: '#2A1A22', extras: ['headphones'] },
  junior: { skin: '#B97A4E', hair: 'plaits', hairColor: K, top: '#FFFFFF', accent: '#C2410C', extras: ['tie', 'straps'] },
  teen: { skin: '#D79B6E', hair: 'quiff', hairColor: K, top: '#3B2A8C', accent: '#FFD04F', extras: ['straps'] },
  senior: { skin: '#E0AD82', hair: 'hijab', hairColor: '#0E7C66', top: '#17594B', accent: '#FFD04F', extras: ['glasses'] },
  mother: { skin: '#A9683F', hair: 'long', hairColor: '#54424A', top: '#B4325A', accent: '#FFD04F', extras: ['dupatta'] },
  father: { skin: '#B97A4E', hair: 'short', hairColor: '#6B5E63', top: '#F4F1E8', accent: '#23405E', extras: ['kurta', 'glasses'] },
} satisfies Record<string, Look>
export type PersonId = keyof typeof PEOPLE
