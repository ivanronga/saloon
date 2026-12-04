"use server";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/current";
import { getDb } from "@/lib/db";
import { setAnchorText } from "@/lib/queries";
import { ANCHOR_MAX, anchorSchema } from "@/lib/settings-schema";

export async function saveAnchorAction(_: { ok?: boolean; error?: string } | undefined, form: FormData) {
  await requireUser(); // authorization inside the action, not only in the layout
  const parsed = anchorSchema.safeParse(form.get("anchor") ?? "");
  if (!parsed.success) return { error: `Najviše ${ANCHOR_MAX} znakova / Max ${ANCHOR_MAX} characters` };
  await setAnchorText(await getDb(), parsed.data);
  revalidatePath("/hr");
  revalidatePath("/en");
  return { ok: true };
}
