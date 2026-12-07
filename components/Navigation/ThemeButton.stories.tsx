import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent } from "storybook/test";
import { ThemeButton } from "./ThemeButton";

/**
 * Кнопка теми в шапці й мобільному меню (частина Navigation). Іконка показує тему, яку кнопка увімкне:
 * місяць — темну, сонце — світлу. Підпис «Темна тема» незмінний, стан — `aria-pressed` (true — темна). Hover дивись мишею.
 */
const meta = {
  title: "Components/Navigation/ThemeButton",
  component: ThemeButton,
  decorators: [
    (Story) => (
      <div className="flex bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ThemeButton>;

export default meta;
type Story = StoryObj<typeof meta>;

const focus: Story["play"] = () => userEvent.tab();

export const Light: Story = { name: "Світла", globals: { theme: "light" } };
export const Dark: Story = { name: "Темна", globals: { theme: "dark" } };
export const FocusLight: Story = { name: "Фокус · світла", globals: { theme: "light" }, play: focus };
export const FocusDark: Story = { name: "Фокус · темна", globals: { theme: "dark" }, play: focus };
