import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetWind4,
  transformerAttributifyJsx,
} from 'unocss';

export default defineConfig({
  presets: [
    presetWind4(),
    presetAttributify(),
    presetIcons({
      scale: 1.1,
      warn: true,
      extraProperties: {
        display: 'inline-block',
        'vertical-align': 'middle',
      },
    }),
  ],
  transformers: [transformerAttributifyJsx()],
  safelist: [
    'i-mdi-home',
    'i-mdi-account',
    'i-mdi-email',
    'i-mdi-lock',
    'i-mdi-checkbox-marked-circle-outline',
    'i-mdi-alert-circle-outline',
    'i-fa-solid-user',
  ],
  theme: {
    colors: {
      primary: '#5e6ad2',
      'bg-base': 'rgb(var(--color-bg-base))',
      'fg-base': 'rgb(var(--color-fg-base))',
      surface: 'rgb(var(--color-surface))',
      border: 'rgb(var(--color-border))',
      glass: 'rgb(var(--color-glass))',
      danger: '#e11d48',
    },
  },
});
