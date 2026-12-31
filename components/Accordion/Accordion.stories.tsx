import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Accordion } from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  argTypes: {
    title: { control: "text", description: "Заголовок, він же кнопка" },
    defaultOpen: { control: "boolean", description: "Розгорнутий одразу" },
    open: { control: false, description: "Стан веде батьківський компонент, разом з `onOpenChange`" },
    onOpenChange: { control: false },
    headingLevel: { control: "select", options: [undefined, 2, 3, 4], description: "Рівень заголовка довкола кнопки" },
    variant: { control: "inline-radio", options: ["card", "row"], description: "Окремий блок чи рядок спільної картки" },
    children: { control: "text", description: "Згорнутий вміст" },
    className: { control: false },
  },
  args: {
    title: "Усі 10 блоків і питань",
    defaultOpen: false,
    headingLevel: 3,
    variant: "card",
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

/** Три пункти в спільній картці. */
export const Rows: Story = {
  name: "Рядки спільної картки",
  decorators: [
    (Story) => (
      <div className="bg-surface p-8">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="divide-y divide-line overflow-hidden rounded-card bg-canvas">
      {["Перший пункт", "Другий пункт", "Третій пункт"].map((title, index) => (
        <Accordion key={title} variant="row" title={title} headingLevel={3} defaultOpen={index === 0}>
          <p className="text-body text-ink-muted">Одне-два речення про цей пункт.</p>
        </Accordion>
      ))}
    </div>
  ),
};
