'use client';

import { useTransition } from 'react';
import { removeIdea } from '../actions';

export default function RemoveIdeaButton({ id }: { id: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      className="linkbtn"
      disabled={pending}
      onClick={() => start(async () => {
        const r = await removeIdea(id);
        if (!r.ok) alert(r.error);
      })}
    >
      {pending ? 'Fjerner…' : 'Fjern'}
    </button>
  );
}
