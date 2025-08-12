/**
 * Ocean Blue Serenity Color Palette
 * Based on the provided color scheme
 */

export const COLORS = {
  // Primary Ocean Blue Palette
  deepNavy: '#03045E',
  mediumBlue: '#023E8A',
  oceanBlue: '#0077B6',
  brightBlue: '#0096C7',
  lightBlue: '#00B4D8',
  cyan: '#48CAE4',
  lightCyan: '#90E0EF',
  paleBlue: '#ADE8F4',
  veryLight: '#CAF0F8',
  
  // Gradient Combinations
  gradients: {
    primary: 'linear-gradient(135deg, #03045E 0%, #0077B6 100%)',
    card1: 'linear-gradient(135deg, #03045E 0%, #023E8A 100%)',
    card2: 'linear-gradient(135deg, #0077B6 0%, #0096C7 100%)',
    card3: 'linear-gradient(135deg, #00B4D8 0%, #48CAE4 100%)',
    card4: 'linear-gradient(135deg, #48CAE4 0%, #90E0EF 100%)',
    card5: 'linear-gradient(135deg, #90E0EF 0%, #ADE8F4 100%)',
    card6: 'linear-gradient(135deg, #ADE8F4 0%, #CAF0F8 100%)',
    background: 'linear-gradient(45deg, #03045E 0%, #023E8A 25%, #0077B6 50%, #0096C7 75%, #00B4D8 100%)',
    text: 'linear-gradient(135deg, #CAF0F8 0%, #90E0EF 100%)',
    admin: 'linear-gradient(135deg, #023E8A 0%, #0077B6 100%)',
    user: 'linear-gradient(135deg, #0096C7 0%, #00B4D8 100%)'
  },
  
  // Status Colors (using ocean palette)
  status: {
    completed: '#48CAE4',
    inProgress: '#90E0EF',
    pending: '#ADE8F4',
    error: '#0096C7'
  },
  
  // Utility Colors
  white: '#FFFFFF',
  transparentWhite: 'rgba(255, 255, 255, 0.15)',
  transparentWhiteLight: 'rgba(255, 255, 255, 0.1)',
  transparentWhiteBorder: 'rgba(255, 255, 255, 0.2)'
} as const;

export type ColorKey = keyof typeof COLORS;
export type GradientKey = keyof typeof COLORS.gradients;
export type StatusKey = keyof typeof COLORS.status;
