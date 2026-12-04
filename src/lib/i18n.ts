import { anchorLabel, type Lang } from "./anchor";

export const LANGS: Lang[] = ["hr", "en"];
export const isLang = (s: string): s is Lang => (LANGS as string[]).includes(s);

/** `anchorText` is the admin-entered anchor date; empty/undefined falls back to the auto date. */
export function t(lang: Lang, anchorText?: string, today?: Date) {
  const date = anchorText?.trim() || anchorLabel(lang, today).date;
  return lang === "hr"
    ? { title: "Cjenik", skip: "Preskoči na sadržaj", groups: "Skoči na grupu", item: "Artikl", qty: "Količina", current: "Aktualna cijena", anchor: `Cijena ${date}`, anchorNote: "Sidrena cijena" }
    : { title: "Price list", skip: "Skip to content", groups: "Jump to group", item: "Item", qty: "Quantity", current: "Current price", anchor: `Price ${date}`, anchorNote: "Anchored price" };
}
