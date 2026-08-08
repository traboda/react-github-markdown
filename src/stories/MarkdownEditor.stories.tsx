import React, { useState } from 'react';

import type { Meta, StoryFn } from '@storybook/react-vite';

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

  return <MarkdownEditor {...args} value={value} onChange={onChange} />;
};

export const Default = Template.bind({});
Default.args = {
  label: 'This is the label',
  value: dummyMarkdown,
};
