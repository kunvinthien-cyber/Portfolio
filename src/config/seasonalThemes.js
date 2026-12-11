export const seasonalThemeOptions = [
  { id: 'default', icon: '💻', labelKey: 'themeDefault' },
  { id: 'christmas', icon: '🎄', labelKey: 'themeChristmas' },
  { id: 'newyear', icon: '🎆', labelKey: 'themeNewYear' },
  { id: 'valentines', icon: '❤️', labelKey: 'themeValentines' },
  { id: 'halloween', icon: '🎃', labelKey: 'themeHalloween' },
  { id: 'spring', icon: '🌸', labelKey: 'themeSpring' },
]

export const seasonalThemeIds = seasonalThemeOptions.map(({ id }) => id)
export const seasonalSelectionIds = ['auto', ...seasonalThemeIds]
export const performanceModes = ['full', 'reduced', 'off']

export function getAutomaticSeasonalTheme(date = new Date()) {
  const month = date.getMonth()
  const day = date.getDate()

  if ((month === 11 && day <= 25) || (month === 0 && day <= 2)) {
    return month === 11 ? 'christmas' : 'newyear'
  }
  if (month === 11 && day >= 26) return 'newyear'
  if (month === 1 && day <= 14) return 'valentines'
  if (month >= 2 && month <= 4) return 'spring'
  if (month === 9) return 'halloween'
  return 'default'
}
