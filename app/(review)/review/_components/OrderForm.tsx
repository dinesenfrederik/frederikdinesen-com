'use client';

import { useActionState } from 'react';
import { orderArticle } from '../actions';

export default function OrderForm() {
  const [state, action, pending] = useActionState(orderArticle, undefined);
  return (
    <form action={action} className="rv-form-row">
      <input type="text" name="topic" placeholder="Fx: Kompression og EQ til moderne rock-trommer" required minLength={5} maxLength={300} aria-label="Emne" />
      <button disabled={pending} className="btn btn-line">
        {pending ? 'Bestiller…' : 'Skriv artiklen'}
      </button>
      {state && <p className={`rv-msg ${state.ok ? 'ok' : 'err'}`}>{state.ok ? state.message : state.error}</p>}
    </form>
  );
}
