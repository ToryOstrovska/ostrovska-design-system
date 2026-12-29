import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProjectCover } from "@/src/components/sections/ProjectCover";
import { scene, screens } from "./placeholder";

/**
 * Обкладинка кейсу без тексту: екрани компʼютера й телефона на кольорі проєкту. Стоїть на головній і в «Інших роботах».
 * Колір (`bg-cover-blue`, `bg-cover-green`, `bg-cover-cream`) — за полем «Колір підкладки», однаковий в обох темах.
 * «Готова обкладинка» (`coverReady`) — картинка, яка вже має мокапи: стоїть сама на весь кадр, без рамок і телефона; тло — `cover-ready`.
 */
const meta = {
  title: "Sections/ProjectCover",
  component: ProjectCover,
  args: {
    cover: screens,
    alt: "Приклад обкладинки",
    tint: "bg-tint-blue",
    coverColor: "bg-cover-blue",
    coverReady: false,
    sizes: { desktop: "460px", phone: "120px", scene: "600px" },
  },
  argTypes: { coverReady: { control: "boolean" }, coverColor: { control: "inline-radio", options: ["bg-cover-blue", "bg-cover-green", "bg-cover-cream"] } },
  decorators: [
    (Story) => (
      <div className="max-w-status overflow-hidden rounded-field">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProjectCover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const NoPhone: Story = { name: "Без телефона", args: { cover: { desktop: screens.desktop }, coverColor: "bg-cover-cream" } };
export const Ready: Story = { name: "Готова обкладинка", args: { coverReady: true } };
export const Automation: Story = {
  name: "Автоматизація: обкладинка-сцена",
  args: { automation: true, scene, coverColor: "bg-cover-green", tint: "bg-tint-green" },
};
