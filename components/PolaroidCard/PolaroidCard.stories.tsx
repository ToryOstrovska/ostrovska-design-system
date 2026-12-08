import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent } from "storybook/test";
import foxSticker from "@/src/assets/fox-sticker-hi.png";
import heroPhoto from "@/src/assets/hero.jpg";
import { PolaroidCard } from "./PolaroidCard";

const meta = {
  title: "Components/PolaroidCard",
  component: PolaroidCard,
  argTypes: {
    photo: { control: false, description: "Фото на лицьовому боці (імпорт з src/assets/)" },
    photoAlt: { control: "text", description: "Опис фото для скрінрідера" },
    caption: { control: "text", description: "Рукописний підпис під фото; з нього починається назва кнопки" },
    sticker: { control: false, description: "Стікер на зворотному боці (PNG з прозорим фоном)" },
    stickerAlt: { control: "text", description: "Опис стікера для скрінрідера" },
    backCaption: { control: "text", description: "Підпис на зворотному боці (необовʼязковий); коли його видно, назва кнопки починається з нього" },
    defaultFlipped: { control: "boolean", description: "Почати зі зворотного боку (стікер)" },
    sizes: { control: false },
    preload: { control: false },
    className: { control: false },
  },
  args: {
    photo: heroPhoto,
    photoAlt: "Вікторія Островська",
    caption: "це я :)",
    sticker: foxSticker,
    stickerAlt: "Лисичка — мій маскот, малюнок Тоші",
    defaultFlipped: false,
    sizes: "236px",
    className: "w-67",
  },
  // Картка стоїть на фоні з крапками, як у першому екрані головної.
  decorators: [
    (Story) => (
      <div className="flex justify-center bg-dots p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PolaroidCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Лицьовий бік — фото, зворотний — стікер-лисичка Тоші. Бік перемикає клік по всій картці або `defaultFlipped` у Controls
 * (`key` перемальовує картку, бо `defaultFlipped` діє лише на старті).
 * Назва кнопки для скрінрідера й голосового керування — «це я :) — перевернути фото».
 */
export const Playground: Story = {
  render: (args) => <PolaroidCard key={String(args.defaultFlipped)} {...args} />,
};

export const Front: Story = { name: "Звичайний" };
export const Flipped: Story = { name: "Перевернутий", args: { defaultFlipped: true } };
export const Focus: Story = { name: "Фокус", play: () => userEvent.tab() };
