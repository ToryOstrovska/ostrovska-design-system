import Image from "next/image";
import type { CaseCardData } from "./CaseCover";
import { CoverScene } from "./CoverScene";
import "./ProjectCover.css";

export interface ProjectCoverProps extends Pick<CaseCardData, "scene" | "cover" | "alt" | "coverColor" | "automation"> {
  /** `sizes`: яку ширину займають екран компʼютера (76 % обкладинки), телефон (19,5 %) і сцена (уся обкладинка). */
  sizes: { desktop: string; phone: string; scene: string };
}

/**
 * Обкладинка кейсу без тексту: чисті екрани компʼютера й телефона на кольорі проєкту, однакова в обох темах.
 * Стоїть на головній (`FeaturedWork`) і в «Інших роботах» (`OtherWork`). Кадр 16:9, а якщо батько вищий, колір заповнює його весь.
 * Автоматизація екранів не має: там обкладинка-сцена кейсу, якщо вона є. Так само в дизайн-кейсі без екрана компʼютера. Картинки — lazy.
 */
export function ProjectCover({ scene, cover, alt, coverColor, automation, sizes }: ProjectCoverProps) {
  if (scene && (automation || !cover)) {
    return (
      <div className={`relative h-full ${coverColor}`}>
        <div className="project-cover-stage" />
        <CoverScene scene={{ day: { wide: scene.day.wide }, night: { wide: scene.night.wide } }} alt={alt} sizes={{ wide: sizes.scene }} />
      </div>
    );
  }

  if (!cover) return null;

  return (
    // data-theme="light": рамки екранів однакові в обох темах, як і сам колір.
    <div data-theme="light" className={`flex h-full items-center ${coverColor}`}>
      <div className="project-cover-stage">
        <div className="project-cover-desktop">
          <Image src={cover.desktop.src} alt={cover.desktop.alt} fill sizes={sizes.desktop} className="object-cover object-top" />
        </div>
        {cover.phone && (
          <div className="project-cover-phone">
            <Image src={cover.phone.src} alt={cover.phone.alt} fill sizes={sizes.phone} className="object-cover object-top" />
          </div>
        )}
      </div>
    </div>
  );
}
