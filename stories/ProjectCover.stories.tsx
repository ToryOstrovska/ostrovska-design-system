import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/src/assets/about-page.jpg";
import { ProjectCover } from "@/src/components/sections/ProjectCover";

const screens = {
  desktop: { src: cover.src, alt: "Приклад екрана компʼютера" },
  phone: { src: cover.src, alt: "Приклад екрана телефона" },
};

/**
 * Обкладинка кейсу без тексту: екрани компʼютера й телефона на кольорі проєкту. Стоїть на головній і в «Інших роботах».
 * Колір (`bg-cover-blue`, `bg-cover-green`, `bg-cover-cream`) — за полем «Колір підкладки», однаковий в обох темах.
 */
const meta = {
  title: "Sections/ProjectCover",
  component: ProjectCover,
  args: {
    cover: screens,
    alt: "Приклад обкладинки",
    tint: "bg-tint-blue",
    coverColor: "bg-cover-blue",
    sizes: { desktop: "460px", phone: "120px", scene: "600px" },
  },
  argTypes: { coverColor: { control: "inline-radio", options: ["bg-cover-blue", "bg-cover-green", "bg-cover-cream"] } },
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
export const Automation: Story = {
  name: "Автоматизація: обкладинка-сцена",
  args: { automation: true, scene: { day: { wide: cover.src }, night: { wide: cover.src } }, coverColor: "bg-cover-green", tint: "bg-tint-green" },
};
