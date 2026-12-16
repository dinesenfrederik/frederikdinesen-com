'use client';

import { useActionState, useEffect, useRef } from 'react';
import { saveIdea } from '../actions';

/** Save an idea for the weekly article; optionally start writing it at once. */
export default function IdeaForm({ canStartNow }: { canStartNow: boolean }) {
  const [state, action, pending] = useActionState(saveIdea, undefined);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) form.current?.reset();
  }, [state]);
  return (
    <form ref={form} action={action} className="rv-idea-form">
      <input type="text" name="topic" placeholder="Fx: Kompression og EQ til moderne rock-trommer" required minLength={5} maxLength={300} aria-label="Emne" />
      <textarea name="note" rows={2} maxLength={1000} placeholder="Noter til vinklen (valgfrit), fx: fokus på programmerede trommer, nævn Superior Drummer" aria-label="Noter til vinklen" />
      <div className="row">
        {canStartNow ? (
          <label className="rv-check">
            <input type="checkbox" name="now" />
            <span>
              Skriv den med det samme
              <small>Kræver, at din Mac er tændt med T3 Code</small>
            </span>
          </label>
        ) : (
          <span className="rv-check-off">Skrives på mandag</span>
        )}
        <button disabled={pending} className="btn btn-line">
          {pending ? 'Gemmer…' : 'Gem idé'}
        </button>
      </div>
      {state && <p className={`rv-msg ${state.ok ? 'ok' : 'err'}`}>{state.ok ? state.message : state.error}</p>}
    </form>
  );
}
