import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  argTypes: {
    label: { control: "text", description: "Текст біля галочки" },
    note: { control: false, description: "Посилання чи примітка під текстом, над помилкою" },
    defaultChecked: { control: "boolean", description: "Увімкнена на початку" },
    error: { control: "boolean", description: "Стан помилки" },
    errorMessage: { control: "text", description: "Текст помилки" },
    disabled: { control: "boolean", description: "Вимкнена" },
  },
  args: {
    label: "Погоджуюсь, що на сайті опублікують мій відгук, ім’я, посаду, компанію і те, як ми працювали разом. Згоду можна відкликати будь-коли.",
    defaultChecked: false,
    error: false,
    errorMessage: "Підтвердьте згоду на публікацію відгуку",
    disabled: false,
  },
  render: (args) => <Checkbox key={String(args.defaultChecked)} {...args} />,
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const WithError: Story = { args: { error: true } };
/** Порядок: текст згоди, посилання, помилка. Клік по посиланню галочку не ставить. */
export const WithNote: Story = {
  args: {
    error: true,
    note: (
      <a
        href="#privacy"
        className="inline-flex min-h-6 items-center text-small underline underline-fade decoration-1 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Політика конфіденційності
      </a>
    ),
  },
};
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };
export const CheckedDark: Story = { ...Checked, globals: { theme: "dark" } };
export const WithErrorDark: Story = { ...WithError, globals: { theme: "dark" } };
