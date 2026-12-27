import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { RadioChips } from "./RadioChips";

const meta = {
  title: "Components/RadioChips",
  component: RadioChips,
  argTypes: {
    legend: { control: "text", description: "Питання над чипами" },
    value: { control: "text", description: "Вибране значення; порожнє – нічого не вибрано" },
    error: { control: "boolean", description: "Стан помилки" },
    errorMessage: { control: "text", description: "Текст помилки під чипами" },
    disabled: { control: "boolean", description: "Вимкнена група" },
    onChange: { control: false },
  },
  args: {
    legend: "Ми працювали разом як",
    name: "relation",
    options: [
      { value: "client", label: "Клієнт" },
      { value: "colleague", label: "Колега" },
      { value: "mentor", label: "Ментор" },
      { value: "lecturer", label: "Лектор" },
      { value: "other", label: "Інше" },
    ],
    value: "",
    onChange: () => {},
    error: false,
    errorMessage: "Виберіть, як ми працювали разом",
    disabled: false,
  },
  // key: нове значення в Controls починає з нього.
  render: (args) => <Controlled key={args.value} {...args} />,
} satisfies Meta<typeof RadioChips>;

function Controlled(props: React.ComponentProps<typeof RadioChips>) {
  const [value, setValue] = useState(props.value);
  return <RadioChips {...props} value={value} onChange={setValue} />;
}

export default meta;
type Story = StoryObj<typeof meta>;

/** Нічого не вибрано наперед. */
export const Playground: Story = {};
export const Selected: Story = { args: { value: "client" } };
export const WithError: Story = { args: { error: true } };
export const Disabled: Story = { args: { disabled: true, value: "client" } };
export const SelectedDark: Story = { ...Selected, globals: { theme: "dark" } };
export const WithErrorDark: Story = { ...WithError, globals: { theme: "dark" } };
