"use client";
import { useActionState } from "react";
import { saveAnchorAction } from "./actions";

export default function AnchorForm({ initial, max }: { initial: string; max: number }) {
  const [state, action, pending] = useActionState(saveAnchorAction, undefined);
  return (
    <form action={action} className="form">
      <label>
        Datum sidrene cijene / Anchor date
        <input name="anchor" defaultValue={initial} maxLength={max} placeholder="31.10.2026." />
      </label>
      <small>Prikazuje se u zaglavlju: „Cijena …” / „Price …”. Prazno = automatski datum. / Empty = automatic date.</small>
      {state?.error && <p className="error">{state.error}</p>}
      {state?.ok && <p role="status">Spremljeno / Saved</p>}
      <button disabled={pending}>Spremi / Save</button>
    </form>
  );
}
