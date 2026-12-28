import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import photo from "@/src/assets/about-page.jpg";
import { CaseCards, CaseContrast, CaseDecision, CaseHypotheses, CasePicture, CaseRows, CaseScreens, CaseSteps } from "@/src/components/sections/CaseBlocks";
import { CaseChat, CaseChecklist, CaseTools } from "@/src/components/sections/CaseAutomation";
import { CaseScheme } from "@/src/components/sections/CaseScheme";
import { at, viewports } from "./viewports";

const rows = [
  { label: "Чому", text: "Коротке пояснення, чому виникла ця проблема і кого вона стосується." },
  { label: "Що я зробила", text: "Одне-два речення про саме рішення." },
  { label: "Гіпотеза", text: "Що має змінитися для людини." },
];

/** Вставні блоки сторінки кейсу. Повзунок і відео — окремі компоненти: BeforeAfter, VideoPlayer. */
function Blocks({ tint }: { tint: string }) {
  const screen = { src: photo.src, width: 1200, height: 750 };
  const drawing = { src: photo.src, width: 160, height: 204 };
  const picture = { src: photo.src, alt: "Приклад екрана", width: 1200, height: 750, tint };
  return (
    <div className="flex flex-col gap-8 bg-canvas p-4 text-ink md:p-8">
      <CaseRows items={rows} />
      <CaseCards
        tint={tint}
        bigNumbers
        items={[
          { title: "14 → 10", text: "блоків на головній" },
          { title: "2", text: "аудиторії на одному сайті" },
          { title: "12 : 1", text: "контраст кнопки" },
        ]}
      />
      <CaseDecision number={1} title="Назва рішення" rows={rows}>
        <CasePicture {...picture} frame="monitor" caption="Підпис під картинкою." />
      </CaseDecision>
      <CasePicture {...picture} frame="monitor" phone={photo.src} phoneAlt="Приклад екрана телефона" />
      <CasePicture {...picture} frame="phone" />
      <CasePicture {...picture} frame="none" />
      <CasePicture
        {...picture}
        phoneCrop={{ src: photo.src, width: 600, height: 600 }}
        full={{ src: photo.src, width: 1200, height: 750 }}
        caption="На телефоні — свій кадр, на весь екран — повна картинка."
      />
      <CaseScreens
        title="Ті самі кроки на справжніх екранах"
        linkLabel="Відкрити сайт"
        linkUrl="https://example.com"
        items={[
          { image: screen, alt: "Приклад форми", title: "Форма на сайті", text: "Клієнт залишає контакти." },
          { image: screen, alt: "Приклад чату", title: "Telegram", text: "Команда бачить заявку за кілька секунд." },
          { image: { ...screen, height: 300 }, alt: "Приклад списків", title: "Klaviyo", text: "Три списки клієнтів.", wide: true },
        ]}
        caption="Натисніть на екран, щоб збільшити."
        phoneCaption="Тут видно частину кожного екрана."
      />
      <CaseScheme
        tint={tint}
        steps={[
          { title: "Перший крок", text: "Коротке пояснення кроку.", image: drawing },
          { title: "Другий крок", text: "Коротке пояснення кроку.", image: drawing },
          {
            title: "Крок із малюнками в ряд",
            rope: true,
            items: [
              { image: drawing, handLabel: "перше", note: "«Перша цитата»" },
              { image: drawing, handLabel: "друге", note: "«Друга цитата, трохи довша за першу»" },
              { image: drawing, handLabel: "третє", note: "«Третя цитата»" },
            ],
          },
          {
            title: "Крок із підписами",
            items: [
              { image: drawing, label: "Назва", note: "пояснення" },
              { image: drawing, label: "Назва", note: "пояснення" },
              { image: drawing, label: "Назва", phoneNote: "лише на телефоні" },
            ],
          },
        ]}
        panelTitle="Панель під кроками"
        panelItems={[
          { title: "Перша колонка", text: "короткий текст" },
          { title: "Друга колонка", text: "короткий текст" },
        ]}
        caption="Підпис під схемою."
      />
      <CasePicture
        {...picture}
        frame="monitor"
        phone={photo.src}
        phoneAlt="Приклад екрана телефона"
        frames={false}
        caption="Ті самі скріни в кейсі з обкладинкою-сценою: без рамок і підкладки."
      />
      <CaseChat
        tint={tint}
        messages={[
          { keyword: "insta", text: "короткий запит", image: { src: photo.src, width: 1024, height: 1536 }, alt: "Приклад картинки", format: "Instagram", size: "вертикальна" },
          { keyword: "fb", text: "інший короткий запит", image: { src: photo.src, width: 1536, height: 1024 }, alt: "Приклад картинки", format: "Facebook", size: "горизонтальна" },
        ]}
      />
      <CaseChat
        tint={tint}
        messages={[
          { from: "Людина питає", text: "Запитання звичайними словами", right: true },
          { from: "Агент відповідає", text: "Відповідь із числами." },
        ]}
        groups={[
          { images: [drawing, drawing, drawing], title: "3 перші", text: "пояснення" },
          { images: [drawing, drawing], title: "2 інші", text: "пояснення" },
        ]}
        full={screen}
        fullAlt="Приклад повного скріна"
        caption="На телефоні під блоком є кнопка з повним скріном."
      />
      <CaseTools
        tint={tint}
        main={{ icon: { ...drawing, width: 52, height: 52 }, name: "Головний інструмент", text: "Що він робить." }}
        items={["Перший", "Другий", "Третій"].map((name) => ({ icon: { ...drawing, width: 52, height: 52 }, name, text: "Що він робить." }))}
      />
      <CaseHypotheses title="Гіпотези на основі цього кейсу" intro="Це припущення: їх ще треба перевірити." items={rows} />
      <CaseChecklist
        tint={tint}
        groups={[
          { title: "Вже зроблено", state: "done", items: [{ title: "Перший пункт", text: "Коротке пояснення." }, { title: "Другий пункт" }] },
          { title: "Додати перед запуском", state: "todo", items: [{ title: "Третій пункт", text: "Коротке пояснення." }] },
        ]}
      />
      <CaseContrast
        sample="Текст на зеленій смузі"
        background="#9DB59A"
        before="#FFFFFF"
        beforeLabel="Було · 2,21 : 1"
        after="#6B1D2F"
        afterLabel="Стало · 5,16 : 1"
      />
      <CaseSteps
        tint={tint}
        caption="Підпис під кроками."
        pathName="Готовий букет"
        items={[
          { step: "Каталог", text: "вибрати за квітами" },
          { step: "Кошик", text: "перевірити вибране" },
          { step: "Оформлення", text: "контакти й оплата", main: true },
        ]}
      />
    </div>
  );
}

const meta = {
  title: "Sections/CaseBlocks",
  component: Blocks,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  argTypes: { tint: { control: "select", options: ["bg-tint-blue", "bg-tint-green", "bg-tint-cream"] } },
  args: { tint: "bg-tint-blue" },
} satisfies Meta<typeof Blocks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
