/**
 * Єдине місце, де підключено GSAP (docs/motion.md, «Поява при гортанні»).
 * Імпортуй gsap і useGSAP лише звідси й лише в клієнтських компонентах сайту, не в адмінці.
 */
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };
