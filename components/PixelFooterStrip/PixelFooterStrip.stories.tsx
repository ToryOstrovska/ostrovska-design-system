import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PixelFooterStrip } from "./PixelFooterStrip";

const meta = {
  title: "Components/PixelFooterStrip",
  component: PixelFooterStrip,
  parameters: { layout: "fullscreen" },
  argTypes: {
    variant: {
      control: "select",
      options: ["page", "compact"],
      description: "page — футер сторінки, compact — мобільне меню",
    },
    tail: { control: "boolean", description: "Піксельний «хвостик бульбашки» біля лисички" },
    className: { control: false },
    innerClassName: { control: false },
  },
  args: { variant: "page", tail: true },
  // Під краєм — смуга bg-ink, як у футері й меню: сам компонент її не малює.
  decorators: [
    (Story) => (
      <div className="bg-canvas pt-8">
        <Story />
        <p className="bg-ink p-6 text-small text-canvas">© 2026–2027 Вікторія Островська</p>
      </div>
    ),
  ],
} satisfies Meta<typeof PixelFooterStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
