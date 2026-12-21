/**
 * Editorial Vogue wedding magazine palettes for the Modern theme.
 * Deep warm espresso/obsidian canvas with restrained metallic & romantic accents.
 */
export const MODERN_PALETTES = {
  slate: { accent: 'text-[#C8D1DC]', border: 'border-[#C8D1DC]/40', rule: 'bg-[#C8D1DC]/40', btn: 'bg-[#F5F0E6] text-[#11100E] hover:bg-[#C8D1DC]', btnOutline: 'border-white/30 text-[#F5F0E6] hover:bg-[#F5F0E6] hover:text-[#11100E]' },
  indigo: { accent: 'text-[#B5C0F0]', border: 'border-[#B5C0F0]/40', rule: 'bg-[#B5C0F0]/40', btn: 'bg-[#F5F0E6] text-[#11100E] hover:bg-[#B5C0F0]', btnOutline: 'border-white/30 text-[#F5F0E6] hover:bg-[#F5F0E6] hover:text-[#11100E]' },
  rose: { accent: 'text-[#E5B5C0]', border: 'border-[#E5B5C0]/40', rule: 'bg-[#E5B5C0]/40', btn: 'bg-[#F5F0E6] text-[#11100E] hover:bg-[#E5B5C0]', btnOutline: 'border-white/30 text-[#F5F0E6] hover:bg-[#F5F0E6] hover:text-[#11100E]' },
  teal: { accent: 'text-[#A6D3CB]', border: 'border-[#A6D3CB]/40', rule: 'bg-[#A6D3CB]/40', btn: 'bg-[#F5F0E6] text-[#11100E] hover:bg-[#A6D3CB]', btnOutline: 'border-white/30 text-[#F5F0E6] hover:bg-[#F5F0E6] hover:text-[#11100E]' },
  amber: { accent: 'text-[#E2C289]', border: 'border-[#E2C289]/40', rule: 'bg-[#E2C289]/40', btn: 'bg-[#F5F0E6] text-[#11100E] hover:bg-[#E2C289]', btnOutline: 'border-white/30 text-[#F5F0E6] hover:bg-[#F5F0E6] hover:text-[#11100E]' },
};

export function getModernPalette(colorVariant) {
  return MODERN_PALETTES[colorVariant] || MODERN_PALETTES.amber;
}
