export const colors = {
  light: {
    background: '#f5f8f6',
    border: '#d7e0da',
    error: '#ba1a1a',
    icon: '#66706b',
    link: '#1f6f5b',
    primary: '#DAA464',
    onPrimary: '#ffffff',
    onSurface: '#18201d',
    onSurfaceMuted: '#66706b',
    routeGradeText: '#211a08',
    surface: '#F2DEC7',
    surfaceVariant: '#E6C195',
    tabIconDefault: '#66706b',
    tabIconSelected: '#DAA464',
    text: '#18201d',
    tint: '#DAA464',
  },
  dark: {
    background: '#111413',
    border: '#303936',
    error: '#ffb4ab',
    icon: '#a8b3af',
    link: '#8dcfb8',
    primary: '#8dcfb8',
    onPrimary: '#08382c',
    onSurface: '#f4f1ea',
    onSurfaceMuted: '#a8b3af',
    routeGradeText: '#211a08',
    surface: '#1a201e',
    surfaceVariant: '#26302c',
    tabIconDefault: '#a8b3af',
    tabIconSelected: '#8dcfb8',
    text: '#f4f1ea',
    tint: '#8dcfb8',
  },
} as const;

export type ThemeName = keyof typeof colors;
export type ThemeColors = (typeof colors)[ThemeName];
export type ThemeColorName = keyof ThemeColors;
