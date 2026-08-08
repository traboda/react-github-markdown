import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-links'],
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
