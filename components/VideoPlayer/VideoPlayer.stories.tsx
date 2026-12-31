import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { screenshot } from "@/stories/placeholder";
import { VideoPlayer } from "./VideoPlayer";

const meta = {
  title: "Components/VideoPlayer",
  component: VideoPlayer,
  argTypes: {
    file: { control: "text", description: "Файл mp4" },
    url: { control: "text", description: "Посилання Vimeo або Loom" },
    poster: { control: "text", description: "Заставка" },
    phonePoster: { control: "text", description: "Заставка до 768 px" },
    demo: { control: "boolean", description: "Кнопка «Дивитися демо» (Vimeo, Loom)" },
    note: { control: "text", description: "Підпис у віконці кнопки «i» (Vimeo, Loom)" },
    alt: { control: "text", description: "Що видно у відео" },
    width: { control: "number" },
    height: { control: "number" },
    sizes: { control: false },
  },
  args: {
    file: new URL("./sample.mp4", import.meta.url).href,
    poster: screenshot(1680, 1050).src,
    alt: "Жовте коло рухається синім тлом",
    width: 1680,
    height: 1050,
    sizes: "836px",
  },
  decorators: [
    (Story) => (
      <div className="rounded-field bg-tint-blue p-3 md:p-8">
        <Story />
      </div>
    ),
  ],
  // key: інше джерело — новий плеєр.
  render: (args) => <VideoPlayer key={`${args.file}${args.url}`} {...args} />,
} satisfies Meta<typeof VideoPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Свій mp4: грає без звуку, поки його видно. */
export const Playground: Story = {};

/** Vimeo: до натискання — лише заставка, запитів до Vimeo немає. Подробиці — за кнопкою «i». */
export const Vimeo: Story = {
  args: { file: undefined, url: "https://vimeo.com/76979871", note: "Озвучка згенерована AI, англійською, з субтитрами." },
};
