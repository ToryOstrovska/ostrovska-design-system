import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { screens, screenshot } from "@/stories/placeholder";
import { DeviceFrame, DeviceMockup } from "./DeviceFrame";

const meta = {
  title: "Components/DeviceFrame",
  component: DeviceFrame,
  argTypes: {
    device: { control: "inline-radio", options: ["monitor", "phone"], description: "Пристрій" },
    src: { control: "text", description: "Картинка екрана" },
    alt: { control: "text", description: "Опис картинки" },
    sizes: { control: false },
    preload: { control: false },
  },
  args: { device: "monitor", src: screenshot().src, alt: "Приклад екрана", sizes: "600px" },
  render: (args) => (
    <div className="rounded-field bg-tint-blue p-8">
      <div className={`mx-auto ${args.device === "phone" ? "max-w-65" : "max-w-184"}`}>
        <DeviceFrame {...args} src={args.device === "phone" && args.src === screens.desktop.src ? screens.phone.src : args.src} />
      </div>
    </div>
  ),
} satisfies Meta<typeof DeviceFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Обкладинка кейсу: монітор і телефон разом (`DeviceMockup`). */
export const Mockup: Story = {
  render: (args) => (
    <div className="rounded-field bg-tint-green p-8">
      <DeviceMockup
        desktop={{ src: args.src, alt: args.alt }}
        phone={screens.phone}
        sizes={{ desktop: "800px", phone: "206px" }}
      />
    </div>
  ),
};
