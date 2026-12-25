import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Accordion } from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  argTypes: {
    title: { control: "text", description: "Заголовок, він же кнопка" },
    defaultOpen: { control: "boolean", description: "Розгорнутий одразу" },
    headingLevel: { control: "select", options: [undefined, 3, 4], description: "Рівень заголовка довкола кнопки" },
    children: { control: "text", description: "Згорнутий вміст" },
    className: { control: false },
  },
  args: {
    title: "Усі 10 блоків і питань",
    defaultOpen: false,
    headingLevel: 3,
    children: "Перелік блоків головної і питань, на які вони відповідають.",
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
  // key: defaultOpen читається лише під час появи, тож зі зміною в Controls картка створюється знову.
  render: (args) => <Accordion key={String(args.defaultOpen)} {...args} />,
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
