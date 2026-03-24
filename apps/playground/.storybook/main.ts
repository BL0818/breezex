import type { StorybookConfig } from '@storybook/react-vite';
import UnoCSS from 'unocss/vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-interactions'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  async viteFinal(baseConfig) {
    baseConfig.plugins = [
      ...(baseConfig.plugins || []),
      UnoCSS(),
    ];

    return baseConfig;
  },
};

export default config;
