/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#1b8f5f';
const tintColorDark = '#6fd6a3';

export const Colors = {
  light: {
    text: '#0f1d17',
    background: '#f7f9f5',
    tint: tintColorLight,
    icon: '#365345',
    tabIconDefault: '#7b9a8a',
    tabIconSelected: tintColorLight,
    surface: '#ffffff',
    card: '#eaf3ec',
    border: '#d7e5dc',
    muted: '#5c6f65',
    accent: '#dff3e8',
  },
  dark: {
    text: '#e8f3ec',
    background: '#0c1210',
    tint: tintColorDark,
    icon: '#93b5a3',
    tabIconDefault: '#5f766a',
    tabIconSelected: tintColorDark,
    surface: '#121c18',
    card: '#13241b',
    border: '#1f2d25',
    muted: '#a6c3b3',
    accent: '#1c2e26',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
