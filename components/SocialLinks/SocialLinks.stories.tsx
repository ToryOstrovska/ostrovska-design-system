import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialLinks } from "./SocialLinks";

const meta = {
  title: "Components/SocialLinks",
  component: SocialLinks,
  argTypes: {
    variant: {
      control: "select",
      options: ["footer", "menu"],
      description: "footer — на темній смузі футера, menu — на фоні canvas у мобільному меню",
    },
    className: { control: false },
  },
  args: { variant: "footer" },
  // Фон під посиланнями — той, на якому вони стоять на сайті.
  decorators: [
    (Story, { args }) => (
      <div className={`p-8 ${args.variant === "menu" ? "bg-canvas text-ink" : "bg-ink text-canvas"}`}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
