'use client';

import { useActionState, useState } from 'react';
import { adjustArticle } from '../actions';

/** "Justér" on a published article: optional note, then opens an adjustment draft. */
export default function AdjustButton({ slug, suggested }: { slug: string; suggested: boolean }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(adjustArticle, undefined);
  if (!open) {
    return (
      <button type="button" className={`btn ${suggested ? 'btn-line rv-adj-hot' : 'btn-line'} rv-adj`} onClick={() => setOpen(true)}>
        Justér
      </button>
    );
  }
  return (
    <form action={action} className="rv-adj-form">
      <input type="hidden" name="slug" value={slug} />
      <textarea name="note" rows={3} maxLength={500} placeholder="Hvad skal justeres? (valgfrit, fx: tilføj en EQ-figur til afsnit 3)" autoFocus />
      <div className="row">
        <button type="button" className="linkbtn" onClick={() => setOpen(false)} disabled={pending}>Fortryd</button>
        <button className="btn btn-rec rv-adj" disabled={pending}>{pending ? 'Opretter kladde…' : 'Start justering'}</button>
      </div>
      {state && !state.ok && <p className="rv-msg err">{state.error}</p>}
    </form>
  );
}
