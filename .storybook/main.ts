import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-links',
    'storybook-dark-mode',
  ],
  framework: '@storybook/react-vite',
  viteFinal: (config) => {
    config.build = {
      ...config.build,
      chunkSizeWarningLimit: 2000,
    };
    return config;
  },
};

export default config;
