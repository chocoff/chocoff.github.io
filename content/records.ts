import type { L } from "./i18n";

/** Verified public mentions. Add newest at the top of the list; the UI sorts by date. */
export type Record = {
  date: string; // ISO yyyy-mm or yyyy-mm-dd
  /** Shown in the site's language; the published original is translated. */
  title: L;
  summary: L;
  source: string;
  href: string;
  /** Language of the linked source. */
  lang: "es" | "en";
  /** Preview picture from the source, saved locally (4:3). Leave out if there is none. */
  image?: string;
};

export const records: readonly Record[] = [
  {
    date: "2026-09",
    title: { en: "Wrapped up the IGS summer internship", es: "Culminé la pasantía de verano en IGS" },
    summary:
      { en: "Worked on game development systems, logic and performance optimization, and presented results on the arcade machines themselves.", es: "Trabajé en sistemas de desarrollo de juegos, lógica y optimización de rendimiento, y presenté los resultados en las propias máquinas de arcade." },
    source: "LinkedIn",
    href: "https://www.linkedin.com/posts/fernando-rojaschoco_ive-officially-wrapped-up-my-summer-internship-share-7493840536294838272-ZuAQ/",
    lang: "en",
    image: "/media/journal/igs-wrap-up.webp",
  },
  {
    date: "2026-06-17",
    title: { en: "Paraguayan talent at a leading Taiwanese game company", es: "Talento paraguayo en firma líder de videojuegos taiwanés" },
    summary: { en: "GEN covers the start of the professional internship at International Games System (IGS) in Taiwan.", es: "GEN cubre el inicio de la pasantía profesional en International Games System (IGS), en Taiwán." },
    source: "GEN (Instagram)",
    href: "https://www.instagram.com/reel/DZsm98-kSjW/",
    lang: "es",
    image: "/media/journal/gen-igs.webp",
  },
  {
    date: "2026-06-16",
    title: { en: "Paraguayan student joins a leading game company in Taiwan", es: "Estudiante paraguayo ingresa a firma líder de videojuegos en Taiwán" },
    summary: { en: "Diario HOY reports the IGS internship, part of the UPTP program with Taiwan Tech.", es: "Diario HOY informa sobre la pasantía en IGS, parte del programa de la UPTP con Taiwan Tech." },
    source: "Diario HOY",
    href: "https://www.hoy.com.py/nacionales/2026/06/16/estudiante-paraguayo-ingresa-a-firma-lider-de-videojuegos-en-taiwan",
    lang: "es",
    image: "/media/journal/hoy-igs.webp",
  },
  {
    date: "2025-12-24",
    title: { en: "Received the Best Popular Project and Excellent Work Awards at NTUST", es: "Premios Best Popular Project y Excellent Work en NTUST" },
    summary: { en: "GEN's #Antitesis features the awards for the BCI project, and the Paraguayan talent being noticed in Taiwan.", es: "#Antitesis de GEN destaca los premios al proyecto BCI y el talento paraguayo que llama la atención en Taiwán." },
    source: "GEN (Instagram)",
    href: "https://www.instagram.com/reel/DWm4lB1EXlC/",
    lang: "es",
    image: "/media/journal/gen-awards.webp",
  },
];
