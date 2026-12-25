import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LinkCard } from "./LinkCard";

const meta = {
  title: "Components/LinkCard",
  component: LinkCard,
  argTypes: {
    title: { control: "text", description: "Що відкриється" },
    note: { control: "text", description: "Де це і що там" },
    href: { control: "text", description: "Адреса іншого сайту" },
    variant: { control: "inline-radio", options: ["primary", "secondary"], description: "Темна чи світла" },
  },
  args: {
    title: "Відкрити прототип",
    note: "Figma · можна поклацати",
    href: "https://www.figma.com/",
    variant: "primary",
  },
  decorators: [
    (Story) => (
      <div className="max-w-form">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LinkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
