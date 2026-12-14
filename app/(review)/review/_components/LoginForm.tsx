'use client';

import { useActionState } from 'react';
import { login } from '../actions';

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="rv-box">
      <div className="rv-label"><span className="led on" style={{ marginRight: 8 }} />Privat</div>
      <h1>Redaktionen</h1>
      <p>Log ind for at gennemgå nye blogartikler, før de går live.</p>
      <input type="password" name="password" autoComplete="current-password" placeholder="Adgangskode" required autoFocus aria-label="Adgangskode" />
      {state?.error && <p className="form-error" style={{ marginBottom: 14 }}>{state.error}</p>}
      <button disabled={pending} className="btn btn-rec">
        {pending ? 'Logger ind…' : 'Log ind'}
      </button>
    </form>
  );
}
