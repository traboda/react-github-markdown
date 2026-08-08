import React, { useEffect } from 'react';

import { useGlobals } from 'storybook/preview-api';

const withTheme = () => {
  return (story: any, context: any) => {
    const [globals] = useGlobals();
    const isDarkMode = globals.theme === 'dark';

    useEffect(() => {
      document.body.style.backgroundColor = isDarkMode ? '#1a1a1a' : '#ffffff';
      document.body.style.color = isDarkMode ? '#f0f0f0' : '#1a1a1a';
    }, [isDarkMode]);

    return (
      <div style={{ padding: '1.5rem' }}>
        {story({ ...context, args: { ...context.args, isDarkTheme: isDarkMode } })}
      </div>
    );
  };
};

export const decorators = [withTheme()];
