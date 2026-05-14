// Northwestern University Brand Color Tokens
// Sourced from visual/color-skill.md
// ✦ = officially specified  ◆ = derived by interpolation

export const PURPLE_SCALE = [
  { stop: 160, name: 'Purple 160', hex: '#1D0235', rgb: [29, 2, 53],    official: false, wcag: 'AAA' },
  { stop: 150, name: 'Purple 150', hex: '#260841', rgb: [38, 8, 65],    official: false, wcag: 'AAA' },
  { stop: 140, name: 'Purple 140', hex: '#30104E', rgb: [48, 16, 78],   official: false, wcag: 'AAA' },
  { stop: 130, name: 'Purple 130', hex: '#38175A', rgb: [56, 23, 90],   official: false, wcag: 'AAA' },
  { stop: 120, name: 'Purple 120', hex: '#401F68', rgb: [64, 31, 104],  official: true,  wcag: 'AAA' },
  { stop: 110, name: 'Purple 110', hex: '#482476', rgb: [72, 36, 118],  official: false, wcag: 'AAA' },
  { stop: 100, name: 'Northwestern Purple', hex: '#4E2A84', rgb: [78, 42, 132],  official: true,  wcag: 'AAA', primary: true },
  { stop: 90,  name: 'Purple 90',  hex: '#5B3B8D', rgb: [91, 59, 141],  official: false, wcag: 'AAA' },
  { stop: 80,  name: 'Purple 80',  hex: '#684C96', rgb: [104, 76, 150], official: false, wcag: 'AAA' },
  { stop: 70,  name: 'Purple 70',  hex: '#765DA0', rgb: [118, 93, 160], official: false, wcag: 'AA'  },
  { stop: 60,  name: 'Purple 60',  hex: '#836EAA', rgb: [131, 110, 170],official: true,  wcag: 'AA'  },
  { stop: 50,  name: 'Purple 50',  hex: '#9380B6', rgb: [147, 128, 182],official: false, wcag: 'large' },
  { stop: 40,  name: 'Purple 40',  hex: '#A495C3', rgb: [164, 149, 195],official: false, wcag: 'large' },
  { stop: 30,  name: 'Purple 30',  hex: '#B6ACD1', rgb: [182, 172, 209],official: true,  wcag: 'decorative' },
  { stop: 20,  name: 'Purple 20',  hex: '#CCC4DF', rgb: [204, 196, 223],official: false, wcag: 'decorative' },
  { stop: 10,  name: 'Purple 10',  hex: '#E4E0EE', rgb: [228, 224, 238],official: true,  wcag: 'decorative' },
]

export const RICH_BLACK_SCALE = [
  { stop: 100, name: 'Rich Black',     hex: '#000000', rgb: [0, 0, 0],       official: true,  wcag: 'AAA', note: 'Print only — CMYK 50,50,50,100. Do not use in digital UI.' },
  { stop: 90,  name: 'Rich Black 90%', hex: '#1A1817', rgb: [26, 24, 23],    official: false, wcag: 'AAA' },
  { stop: 80,  name: 'Rich Black 80%', hex: '#342F2E', rgb: [52, 47, 46],    official: true,  wcag: 'AAA', primary: true },
  { stop: 70,  name: 'Rich Black 70%', hex: '#484342', rgb: [72, 67, 66],    official: false, wcag: 'AAA' },
  { stop: 60,  name: 'Rich Black 60%', hex: '#5D5857', rgb: [93, 88, 87],    official: false, wcag: 'AAA' },
  { stop: 50,  name: 'Rich Black 50%', hex: '#716C6B', rgb: [113, 108, 107], official: true,  wcag: 'AA'  },
  { stop: 40,  name: 'Rich Black 40%', hex: '#8A8585', rgb: [138, 133, 133], official: false, wcag: 'large' },
  { stop: 30,  name: 'Rich Black 30%', hex: '#A29F9E', rgb: [162, 159, 158], official: false, wcag: 'decorative' },
  { stop: 20,  name: 'Rich Black 20%', hex: '#BBB8B8', rgb: [187, 184, 184], official: true,  wcag: 'decorative' },
  { stop: 10,  name: 'Rich Black 10%', hex: '#D8D6D6', rgb: [216, 214, 214], official: true,  wcag: 'decorative' },
]

export const WHITE   = { name: 'White',    hex: '#FFFFFF', rgb: [255, 255, 255], official: true }
export const OFFWHITE = { name: 'Offwhite (digital only)', hex: '#F0F0F0', rgb: [240, 240, 240], official: false, note: 'Digital only. Use sparingly for inset panels and cards on white backgrounds.' }

export const SECONDARY_BRIGHTS = [
  { name: 'Green',       pms: '360',  hex: '#58B947', rgb: [88, 185, 71],   cmyk: '68,0,100,0',  wcag: 'decorative' },
  { name: 'Aqua',        pms: '318',  hex: '#7FCECD', rgb: [127, 206, 205], cmyk: '48,0,22,0',   wcag: 'decorative' },
  { name: 'Blue',        pms: '279',  hex: '#5091CD', rgb: [80, 145, 205],  cmyk: '68,34,0,0',   wcag: 'large' },
  { name: 'Yellow-Green',pms: '394',  hex: '#EDE93B', rgb: [237, 233, 59],  cmyk: '10,0,89,0',   wcag: 'decorative' },
  { name: 'Yellow',      pms: '7548', hex: '#FFC520', rgb: [255, 197, 32],  cmyk: '0,23,95,0',   wcag: 'decorative' },
  { name: 'Red-Orange',  pms: '7625', hex: '#EF553F', rgb: [239, 85, 63],   cmyk: '1,82,80,0',   wcag: 'large' },
]

export const SECONDARY_DARKS = [
  { name: 'Dark Green',      pms: '7725', hex: '#008656', rgb: [0, 134, 86],   cmyk: '87,24,83,9',   wcag: 'AA'  },
  { name: 'Dark Aqua',       pms: '314',  hex: '#007FA4', rgb: [0, 127, 164],  cmyk: '86,39,23,1',   wcag: 'AA'  },
  { name: 'Dark Blue',       pms: '294',  hex: '#0D2D6C', rgb: [13, 45, 108],  cmyk: '100,85,5,36',  wcag: 'AAA' },
  { name: 'Dark Yellow',     pms: '611',  hex: '#D9C826', rgb: [217, 200, 38], cmyk: '18,14,100,0',  wcag: 'decorative' },
  { name: 'Dark Orange',     pms: '7571', hex: '#CA7C1B', rgb: [202, 124, 27], cmyk: '0,48,97,21',   wcag: 'large' },
  { name: 'Dark Red-Orange', pms: '1595', hex: '#D85820', rgb: [216, 88, 32],  cmyk: '2,77,100,9',   wcag: 'large' },
]
