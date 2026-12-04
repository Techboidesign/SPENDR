import type { CSSProperties } from 'react';
import { APP_COLORS, type AppColorPalette } from '../../theme/appColors';
import { figureTextStyle } from '../../theme/typography';
import { themedFeatureCardGradient, themedFeatureCardSurface } from '../../theme/darkModeUi';

/** Shared visual tokens for Feature Cards (insights, budget highlights, expense insights). */
export function getFeatureCardTokens(c: AppColorPalette) {
  return {
    shadow: c.shadowCard,
    radius: 16,
    radiusLg: 20,
    padding: '10px 12px',
    paddingLg: '16px 16px 14px',
    icon: {
      outer: 36,
      inner: 18,
      radius: 10,
    },
    eyebrow: {
      fontSize: 10,
      fontWeight: 700,
      color: c.textFaint,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
    headline: {
      ...figureTextStyle,
      fontSize: 16,
      color: c.text,
      lineHeight: 1.2,
      letterSpacing: -0.5,
    },
    detail: {
      fontSize: 11,
      color: c.textMuted,
      lineHeight: 1.3,
    },
  } as const;
}

/** @deprecated Use getFeatureCardTokens(colors) inside components. */
export const FEATURE_CARD = getFeatureCardTokens(APP_COLORS.light);

export function featureCardGradient(
  accentBg: string,
  surfaceEnd: string,
  isDark = false,
): string {
  return themedFeatureCardGradient(accentBg, surfaceEnd, isDark);
}

export function featureCardSurface(
  accentBg: string,
  c: AppColorPalette,
  options?: { radius?: number; padding?: string; isDark?: boolean },
): CSSProperties {
  return themedFeatureCardSurface(accentBg, c, options?.isDark ?? false, options);
}
