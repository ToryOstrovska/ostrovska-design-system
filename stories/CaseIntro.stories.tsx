import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/src/assets/about-page.jpg";
import { CaseIntro } from "@/src/components/sections/CaseIntro";
import { at, viewports } from "./viewports";

const folder = "/images/work/new-dawn/introVideo";
const frames = (name: "start" | "still") => ({
  day: { wide: `${folder}/laptopDay/${name}.webp`, phone: `${folder}/phoneDay/${name}.webp` },
  night: { wide: `${folder}/laptopNight/${name}.webp`, phone: `${folder}/phoneNight/${name}.webp` },
});

/**
 * Відео на початку кейсу: версія за шириною (768) і темою, грає один раз. Кадри й файли на сайті — з Keystatic,
 * тут — кейс New Dawn. Файли бере із сайту, тож у локальному Storybook (`npm run storybook`) їх не видно.
 */
const meta = {
  title: "Sections/CaseIntro",
  component: CaseIntro,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: {
    files: {
      day: { wide: `${folder}/laptopDay/file.mp4`, phone: `${folder}/phoneDay/file.mp4` },
      night: { wide: `${folder}/laptopNight/file.mp4`, phone: `${folder}/phoneNight/file.mp4` },
    },
    start: frames("start"),
    still: frames("still"),
    alt: "Приклад екрана",
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-4 text-ink md:p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CaseIntro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };

const missing = { wide: "/no-video.mp4", phone: "/no-video.mp4" };
const picture = { day: { wide: cover.src }, night: { wide: cover.src } };

/** Відео не завантажилось: лишається кадр з увімкненим екраном і кнопка. */
export const Failed: Story = {
  name: "Відео не завантажилось",
  args: { files: { day: missing, night: missing }, still: picture },
  globals: at("w1440", "light"),
};
