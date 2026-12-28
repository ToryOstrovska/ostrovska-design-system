import Image, { getImageProps, type ImageProps } from "next/image";

export interface PhonePictureProps extends ImageProps {
  /** Окремий кадр до 768 px. Без нього — звичайний `next/image`. Розмір не потрібен, якщо картинка з `fill`. */
  phone?: { src: string; width?: number; height?: number; sizes?: string };
}

/**
 * Картинка з окремим кадром для телефона: до 768 px браузер бере лише його, ширше — лише основну.
 * Опис (`alt`) спільний, тож на обох кадрах має бути те саме.
 */
export function PhonePicture({ phone, ...image }: PhonePictureProps) {
  if (!phone) return <Image {...image} alt={image.alt} />;

  const { props } = getImageProps(image);
  const { src, width, height, sizes = "100vw" } = phone;
  const { props: crop } = getImageProps({ src, alt: "", sizes, ...(width && height ? { width, height } : { fill: true }) });

  return (
    <picture className="contents">
      {/* width і height: пропорція кадру відома ще до завантаження. У превʼю чернетки `srcSet` немає: беремо `src`. */}
      <source
        media="(width < 48rem)"
        srcSet={crop.srcSet ?? crop.src}
        sizes={crop.srcSet ? crop.sizes : undefined}
        width={crop.width}
        height={crop.height}
      />
      {/* getImageProps: ті самі адреси й розміри, що в next/image. */}
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...props} />
    </picture>
  );
}
