import Image from "next/image";
import "./DeviceFrame.css";

export interface DeviceScreen {
  /** Адреса картинки екрана. */
  src: string;
  alt: string;
}

export interface DeviceFrameProps extends DeviceScreen {
  device: "monitor" | "phone";
  /** `sizes` для `next/image`: яку ширину займає рамка. */
  sizes: string;
  /** Картинка першого екрана: завантажити одразу. */
  preload?: boolean;
}

/**
 * Рамка пристрою, намальована кодом: монітор із підставкою або телефон, без написів і лампочок.
 * Займає всю ширину батька. Зображення заповнює екран від верхнього краю: довгий скрін обрізається знизу.
 * Вигляд обох рамок — у DeviceFrame.css, більше ніде.
 */
export function DeviceFrame({ device, src, alt, sizes, preload }: DeviceFrameProps) {
  return (
    <div className={`device-frame device-${device}`}>
      <div className="device-body">
        <div className="device-screen">
          <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-top" />
        </div>
      </div>
      {device === "monitor" && (
        <>
          <div className="device-neck" />
          <div className="device-base" />
        </>
      )}
    </div>
  );
}

export interface DeviceMockupProps {
  desktop: DeviceScreen;
  /** Без телефона монітор стоїть сам. */
  phone?: DeviceScreen;
  sizes: { desktop: string; phone: string };
  preload?: boolean;
  /** Для картки, яка обрізає мокап знизу («Наступний кейс»): телефон стоїть вище. */
  cropped?: boolean;
}

/** Обкладинка кейсу: монітор, а поверх його правого нижнього кута — телефон. */
export function DeviceMockup({ desktop, phone, sizes, preload, cropped }: DeviceMockupProps) {
  const monitor = <DeviceFrame device="monitor" {...desktop} sizes={sizes.desktop} preload={preload} />;
  if (!phone) return monitor;

  return (
    <div className={`device-mockup ${cropped ? "device-mockup-cropped" : ""}`.trim()}>
      <div className="device-mockup-monitor">{monitor}</div>
      <div className="device-mockup-phone">
        <DeviceFrame device="phone" {...phone} sizes={sizes.phone} preload={preload} />
      </div>
    </div>
  );
}
