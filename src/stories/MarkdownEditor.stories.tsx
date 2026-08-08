import React, { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { useDarkMode } from 'storybook-dark-mode';

import { MarkdownEditor, MarkdownEditorProps } from '../index';

import { dummyMarkdown } from './content';

const meta: Meta<typeof MarkdownEditor> = {
  title: 'User Inputs/Markdown Editor',
  component: MarkdownEditor,
  parameters: {
    controls: { expanded: true },
  },
};

export default meta;

const Template: StoryFn<MarkdownEditorProps> = (args) => {
  const [value, onChange] = useState(args.value);
  const isDarkTheme = useDarkMode();

  return (
      <MarkdownEditor {...args} value={value} isDarkTheme={isDarkTheme} onChange={onChange} />
  );
};

export const Default = Template.bind({});
Default.args = {
  label: 'This is the label',
  value: dummyMarkdown,
};