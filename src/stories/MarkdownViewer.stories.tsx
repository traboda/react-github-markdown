import React from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { useDarkMode } from 'storybook-dark-mode';

import { MarkdownViewer, MarkdownViewerProps } from '../index';

import { dummyMarkdown } from './content';

const meta: Meta<typeof MarkdownViewer> = {
  title: 'User Inputs/Markdown Viewer',
  component: MarkdownViewer,
  parameters: {
    controls: { expanded: true },
  },
};

export default meta;

const Template: StoryFn<MarkdownViewerProps> = (args) => {
  return (
      <MarkdownViewer {...args} isDarkTheme={useDarkMode()} />
  );
};

export const Default = Template.bind({});
Default.args = {
  value: dummyMarkdown,
};