import { about } from "./about";
import { common } from "./common";
import { contact } from "./contact";
import { feedback } from "./feedback";
import { home } from "./home";
import { play } from "./play";
import { work } from "./work";
import type { Translation } from "../types";

/** Тексти німецькою. Порожній розділ — сторінки цією мовою немає. */
export const de: Translation = { common, home, about, contact, feedback, play, work };
