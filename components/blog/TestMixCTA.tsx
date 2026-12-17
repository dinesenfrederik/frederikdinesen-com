'use client';

import React from 'react';
import { useTestMixModal } from './TestMixModalContext';

/** Closing call to action on blog pages: opens the contact form for a free test mix. */
export default function TestMixCTA({ lang = 'da' }: { lang?: 'da' | 'en' }) {
  const isDa = lang === 'da';
  const { openModal } = useTestMixModal();

  return (
    <section className="cta-band" aria-labelledby="cta-h">
      <div>
        <h2 id="cta-h">{isDa ? 'Hør jeres eget nummer mixet, gratis' : 'Hear your own song mixed, for free'}</h2>
        <p>
          {isDa
            ? 'Send et link til jeres spor eller en demo. Jeg mixer et udsnit, typisk vers og omkvæd, så I kan høre, om lyden passer, før I beslutter jer. Faste priser fra 2.195 kr. pr. sang, første udkast på 3–4 hverdage og 3 revisioner.'
            : 'Send a link to your tracks or a demo. I mix a section, usually a verse and chorus, so you can hear whether the sound is right before you decide. Fixed prices from €295 per song, first draft in 3–4 working days and 3 revisions.'}
        </p>
        <p className="micro">{isDa ? 'Ingen betaling, før I har hørt resultatet.' : 'No payment until you have heard the result.'}</p>
      </div>
      <button type="button" className="btn btn-rec" data-service="test" data-cta="article-cta" onClick={() => openModal('test')}>
        {isDa ? 'Få et gratis test-mix' : 'Get a free test mix'}
      </button>
    </section>
  );
}
