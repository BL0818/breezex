import type { Meta, StoryObj } from '@storybook/react';
import { Dialog, DropdownMenu, IconShowcase, RegistrationForm } from '@breezex/ui';

const meta: Meta = {
  title: 'BreezeX/Showcase',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj;

export const UIBlocks: Story = {
  render: () => (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 p-6">
      <div className="flex items-center justify-end">
        <DropdownMenu />
      </div>
      <Dialog />
      <IconShowcase />
      <RegistrationForm />
    </div>
  ),
};
