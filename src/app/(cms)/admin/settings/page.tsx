import { requireUser } from "@/lib/auth/current";
import { getDb } from "@/lib/db";
import { ANCHOR_MAX, getAnchorText } from "@/lib/queries";
import AnchorForm from "./form";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  await requireUser();
  return (
    <section>
      <h1>Postavke / Settings</h1>
      <AnchorForm initial={await getAnchorText(await getDb())} max={ANCHOR_MAX} />
    </section>
  );
}
