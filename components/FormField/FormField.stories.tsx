import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  argTypes: {
    label: { control: "text", description: "Підпис над полем" },
    multiline: { control: "boolean", description: "Багаторядкове поле (textarea)" },
    defaultValue: { control: "text", description: "Значення поля (порожнє — default, з текстом — заповнене)" },
    placeholder: { control: "text", description: "Підказка в порожньому полі" },
    hint: { control: "text", description: "Рядок-підказка під полем (поки немає помилки)" },
    error: { control: "boolean", description: "Стан помилки" },
    errorMessage: { control: "text", description: "Текст помилки під полем" },
    disabled: { control: "boolean", description: "Вимкнене поле" },
    autoComplete: { control: "text", description: "Автозаповнення: name, email, off" },
    id: { control: "text", description: "id поля (для label, aria-describedby і зведення помилок)" },
  },
  args: {
    label: "Ваша пошта",
    defaultValue: "",
    placeholder: "name@company.com",
    error: false,
    errorMessage: "Введіть пошту у форматі name@example.com",
    disabled: false,
    autoComplete: "email",
  },
  // key перемальовує поле, коли в Controls змінюється значення: так перемикається стан «заповнене».
  render: (args) => <FormField key={`${String(args.defaultValue)}-${String(args.multiline)}`} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Однорядкове поле: радіус `field` (12), як і в багаторядкового. */
export const Playground: Story = {};

/** Однорядкове поле з помилкою: межа danger, іконка й текст; читач екрана чує «Помилка: …». */
export const WithError: Story = {
  args: { error: true, defaultValue: "olena@" },
};

/** Багаторядкове поле (textarea) з підказкою «до 2000 символів». */
export const Multiline: Story = {
  args: {
    multiline: true,
    label: "Повідомлення",
    placeholder: "Що за продукт, що треба зробити, терміни…",
    hint: "до 2000 символів",
    autoComplete: "off",
  },
};

/** Лічильник символів праворуч: лишається й тоді, коли замість підказки стоїть помилка. */
export const WithCounter: Story = {
  args: { ...Multiline.args, hint: "Від 40 до 3500 символів", counter: { value: 120, max: 3500 } },
};

/** Багаторядкове поле з помилкою: підказки немає, замість неї — текст помилки. */
export const MultilineError: Story = {
  args: {
    ...Multiline.args,
    error: true,
    errorMessage: "Напишіть, з чим вам допомогти",
  },
};

/** Вимкнене багаторядкове поле. */
export const MultilineDisabled: Story = {
  args: { ...Multiline.args, disabled: true, defaultValue: "Привіт! У нас інтернет-магазин косметики." },
};

/** Ті самі стани в темній темі. */
export const WithErrorDark: Story = { ...WithError, globals: { theme: "dark" } };
export const MultilineDark: Story = { ...Multiline, globals: { theme: "dark" } };
export const MultilineErrorDark: Story = { ...MultilineError, globals: { theme: "dark" } };
