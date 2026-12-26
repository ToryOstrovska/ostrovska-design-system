import { DeviceMockup, type DeviceScreen } from "@/components/DeviceFrame/DeviceFrame";
import { CoverScene, type Scene } from "./CoverScene";

/** Кейс для карток і списку робіт: усі тексти вже оброблені `typeset`. Збирає `workCard` у lib/work.ts. */
export interface CaseCardData {
  title: string;
  href: string;
  summary: string;
  /** Готовий мокап для обох тем. Без нього – `cover` у рамках пристроїв на підкладці `tint`. */
  scene?: Scene;
  cover: { desktop: DeviceScreen; phone?: DeviceScreen };
  /** Клас підкладки: `bg-tint-blue`. */
  tint: string;
  /** Клас кольору проєкту для обкладинки без тексту (`ProjectCover`): `bg-cover-blue`. */
  coverColor: string;
  /** Кейс автоматизації: замість екранів на такій обкладинці — сцена. */
  automation?: boolean;
}

export interface CaseCoverProps extends Pick<CaseCardData, "scene" | "cover" | "tint"> {
  /** `sizes` сцени й мокапа. */
  sizes: { scene: { wide: string; phone?: string }; desktop: string; phone: string };
  /** Головна картинка першого екрана: завантажити раніше за решту. Інакше – lazy. */
  first?: boolean;
}

/** Обкладинка кейсу за темою сайту: сцена або екрани в рамках пристроїв на підкладці. Заповнює батька (`relative`). */
export function CaseCover({ scene, cover, tint, sizes, first }: CaseCoverProps) {
  if (scene) return <CoverScene scene={scene} alt={cover.desktop.alt} sizes={sizes.scene} first={first} />;

  return (
    <div className={`flex size-full items-center justify-center ${tint}`}>
      <div className="w-3/5">
        <DeviceMockup {...cover} sizes={{ desktop: sizes.desktop, phone: sizes.phone }} />
      </div>
    </div>
  );
}
