import React, { useEffect, useState } from 'react';

import { DocsContainer } from '@storybook/addon-docs/blocks';
import type { Preview } from '@storybook/react-vite';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { themes } from 'storybook/theming';

export { decorators } from './decorators';

const ThemedDocsContainer = ({ children, context, ...rest }: any) => {
  const [isDark, setIsDark] = useState(() => {
    try {
      return (
        context?.store?.globals?.globals?.theme === 'dark' ||
        context?.store?.userGlobals?.globals?.theme === 'dark' ||
        context?.globals?.theme === 'dark'
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const channel = context?.channel;
    if (!channel) return;

    const update = (event: any) => {
      setIsDark(event?.globals?.theme === 'dark');
    };

    channel.on(GLOBALS_UPDATED, update);
    return () => channel.off(GLOBALS_UPDATED, update);
  }, [context]);

  return (
    <DocsContainer {...rest} context={context} theme={isDark ? themes.dark : themes.light}>
      {children}
    </DocsContainer>
  );
};

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Global theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    backgrounds: { disabled: true },
    docs: {
      container: ThemedDocsContainer,
    },
  },
};

export default preview;
