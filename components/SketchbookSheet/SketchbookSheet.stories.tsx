import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SketchbookSheet } from "./SketchbookSheet";

const meta = {
  title: "Components/SketchbookSheet",
  component: SketchbookSheet,
  parameters: { layout: "fullscreen" },
  argTypes: {
    children: { control: "text", description: "Вміст аркуша" },
    className: { control: false },
  },
  args: {
    children: "Сторінка кейсу лежить на аркуші скетчбука.",
    className: "px-4 pt-12 pb-8 md:px-8",
  },
  decorators: [
    (Story) => (
      <div className="bg-grid px-2 py-8 md:px-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SketchbookSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
