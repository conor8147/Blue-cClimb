export const fontFamilies = {
  sans: 'system-ui',
  serif: 'ui-serif',
  rounded: 'ui-rounded',
  mono: 'ui-monospace',
} as const;

export const typography = {
  routeTitle: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 40,
  },
  routeGrade: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 26,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  bodyStrong: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 16,
  },
  meta: {
    fontSize: 14,
    lineHeight: 20,
  },
} as const;
