/**
 * Єдине місце, де підключено GSAP і його плагіни (docs/motion.md, «Поява через GSAP»).
 * Імпортуй gsap, SplitText і useGSAP лише звідси й лише в клієнтських компонентах сайту, не в адмінці.
 */
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, SplitText);

export { gsap, SplitText, useGSAP };
