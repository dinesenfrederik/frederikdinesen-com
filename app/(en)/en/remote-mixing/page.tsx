import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import BlogNavbar from '@/components/blog/BlogNavbar';
import BlogFooter from '@/components/blog/BlogFooter';
import { TestMixModalProvider } from '@/components/blog/TestMixModalContext';
import OpenTestMixButton from '@/components/landing/OpenTestMixButton';
import AudioCompare from '@/components/blog/AudioCompare';
import { LOST_TRACK } from '@/lib/audioExamples';

const BASE = 'https://frederikdinesen.com';
const URL = `${BASE}/en/remote-mixing`;
const DA_URL = `${BASE}/remote-mixing`;
const TITLE = 'Remote Mixing for Rock & Metal Bands – from €295';
const DESCRIPTION =
  'Get your rock or metal song mixed online by a Danish mix engineer. From €295 per song, first draft in 3-4 working days, 3 revisions and a free test mix.';

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | FD Sound Labs` },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: { da: DA_URL, en: URL, 'x-default': URL },
  },
  openGraph: {
    title: `${TITLE} | FD Sound Labs`,
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    locale: 'en_GB',
    siteName: 'FD Sound Labs',
    images: [{ url: `${BASE}/assets/og-image-en.jpg`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

const STEPS = [
  {
    title: 'Send your tracks or a demo link',
    text: 'Tell me about the song and send a link to your multitracks or a demo, plus a reference track. I mix a free test mix of a section (usually verse and chorus), so you can hear whether the sound is right.',
  },
  {
    title: 'We agree on price and plan',
    text: 'You get a fixed project price up front: €335 per song for 1-2 songs or €295 per song for 3 or more. Payment is split 50/50, with a deposit at the start.',
  },
  {
    title: 'First mix draft in 3-4 working days',
    text: 'I edit, clean up and mix. Drums, guitars, bass and vocals get the weight and clarity the song needs. The first draft lands in your inbox within 3-4 working days.',
  },
  {
    title: 'Up to 3 revision rounds',
    text: 'Collect feedback from the whole band and send it in one go. Every project includes 3 consolidated revision rounds within a 14-day feedback window.',
  },
  {
    title: 'Approval and delivery',
    text: 'Once the mix is approved, you pay the rest and receive the final mix as WAV, ready for your mastering engineer. By agreement, I can also deliver a loud master for listening and testing.',
  },
];

const INCLUDED = [
  'A full mix of the whole song, tailored to rock and metal',
  'Editing and clean-up of vocals, drums and other instruments',
  'Drum sample blending, also for programmed drums (Superior Drummer, GetGood Drums, MIDI)',
  'Re-amping of guitar and bass from your DI tracks when needed',
  '3 consolidated revision rounds',
  'A free test mix before you decide',
];

const NOT_INCLUDED = [
  'Recording. If you need to track vocals, guitar, bass or synths in person, studio tracking is available in Aarhus, Denmark',
];

const PREP = [
  'Export every track as 24-bit WAV at 44.1 kHz or higher.',
  'Make all tracks start at exactly the same point (00:00:00), including those with silence at the start.',
  'Include the tempo (BPM) and any tempo changes.',
  'Include clean DI tracks of guitar and bass, so I can re-amp if needed.',
  'Programmed drums: send both the multi-out audio tracks and the MIDI if you can.',
  'Name the tracks clearly (e.g. "Kick In", "Gtr L DI", "Lead Vox") and bypass effects unless they are part of the sound.',
  'Add 1-2 reference tracks that sound like what you are aiming for.',
];

const FAQ = [
  {
    q: 'How much does it cost to get a song mixed?',
    a: 'A Full Production Mix costs €335 per song for 1-2 songs. For 3 or more songs it is €295 per song, so a 5-song EP costs €1,475 and a 10-song album costs €2,950. Prices are fixed, include 25% Danish VAT and include 3 revision rounds. VAT-registered businesses in the EU outside Denmark are invoiced without Danish VAT under the reverse-charge rules.',
  },
  {
    q: 'What is remote mixing?',
    a: 'Remote mixing means you send your recorded tracks (multitracks) digitally and the mix is done in my studio, without you having to be there. You receive drafts, give feedback online and get the final mix as a WAV file.',
  },
  {
    q: 'How long does a mix take?',
    a: 'The first mix draft is delivered within 3-4 working days after I have received all the tracks. The total time depends on how quickly you send feedback during the 3 revision rounds.',
  },
  {
    q: 'Is mastering included?',
    a: 'No. I’m a mix engineer and recommend having the final master done by a dedicated mastering engineer, so your release gets a fresh set of ears. By agreement, I can deliver a loud master of the mix for listening, sharing and testing the songs.',
  },
  {
    q: 'Can you mix programmed drums?',
    a: 'Yes. A lot of modern rock and metal is produced with programmed drums. Send multi-out audio tracks or MIDI from e.g. Superior Drummer or GetGood Drums, and I will process and blend the drums so they hit with punch and weight.',
  },
  {
    q: 'How does the free test mix work?',
    a: 'You send your raw multitracks and a reference track. I mix a representative section of the song, usually verse and chorus, completely free, so you can judge the sound and our fit before you decide.',
  },
  {
    q: 'How do I send my files?',
    a: 'Upload the tracks as one folder to e.g. Google Drive, Dropbox or WeTransfer, and send the link through the form. Remember 24-bit WAV, the same start point for every track and the tempo.',
  },
  {
    q: 'Do you work with bands outside Denmark?',
    a: 'Yes. Because everything happens online, I mix for bands across Denmark and the rest of Europe. Communication is in English or Danish.',
  },
];

const GENRES = ['Metalcore', 'Hardcore', 'Death metal', 'Alternative metal', 'Modern rock', 'Hard rock'];

const CREDITS = [
  ['Rise Upon', 'production, recording & mix'],
  ['Valdemar Dvinge', 'production, recording & mix'],
  ['Black Boned Lucy', 'mixing engineer'],
  ['Æteren', 'mixing engineer'],
];

function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${URL}#webpage`,
        url: URL,
        name: `${TITLE} | FD Sound Labs`,
        description: DESCRIPTION,
        inLanguage: 'en',
        isPartOf: { '@id': `${BASE}/#website` },
        about: { '@id': `${URL}#service` },
        breadcrumb: { '@id': `${URL}#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${URL}#service`,
        name: 'Remote mixing for rock and metal',
        serviceType: 'Music mixing',
        description: DESCRIPTION,
        url: URL,
        provider: { '@id': `${BASE}/#studio` },
        areaServed: [
          { '@type': 'Continent', name: 'Europe' },
          { '@type': 'Country', name: 'Denmark' },
        ],
        audience: { '@type': 'Audience', audienceType: 'Rock and metal bands, artists and songwriters' },
        offers: [
          {
            '@type': 'Offer',
            name: 'Mix of 1-2 songs',
            price: '335',
            priceCurrency: 'EUR',
            url: `${URL}#pricing`,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: '335', priceCurrency: 'EUR', valueAddedTaxIncluded: true, unitText: 'song' },
          },
          {
            '@type': 'Offer',
            name: 'Mix of 3 or more songs (EP/album)',
            price: '295',
            priceCurrency: 'EUR',
            url: `${URL}#pricing`,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: '295', priceCurrency: 'EUR', valueAddedTaxIncluded: true, unitText: 'song' },
          },
          { '@type': 'Offer', name: 'Free test mix', price: '0', priceCurrency: 'EUR', url: `${URL}#test-mix` },
        ],
      },
      {
        '@type': 'HowTo',
        '@id': `${URL}#process`,
        name: 'How remote mixing works at FD Sound Labs',
        step: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${URL}#faq`,
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/en` },
          { '@type': 'ListItem', position: 2, name: 'Remote mixing', item: URL },
        ],
      },
    ],
  };
}

const PRICE_CARDS = [['Single (1-2 songs)', '€335', 'per song'], ['EP / album (3+ songs)', '€295', 'per song'], ['Test mix', '€0', 'section of one song']];
const EXAMPLES = [['Single, 1 song', '€335', '€335'], ['Double single, 2 songs', '€335', '€670'], ['EP, 5 songs', '€295', '€1,475'], ['Album, 10 songs', '€295', '€2,950']];

export default function RemoteMixingEnPage() {
  return (
    <TestMixModalProvider lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
      <BlogNavbar lang="en" blogActive={false} languageUrls={{ da: '/remote-mixing', en: '/en/remote-mixing' }} />

      <main className="page" id="main">
        <div className="wrap">
          <nav aria-label="Breadcrumb">
            <ol className="crumbs">
              <li><Link href="/en">Home</Link></li>
              <li aria-current="page">Remote mixing</li>
            </ol>
          </nav>

          <header className="page-hero">
            <h1>Remote mixing for rock and metal bands – get your song mixed online</h1>
            <p className="lead">You send your tracks, and I mix them in my studio in Aarhus, Denmark, into a punchy, album-ready mix. Fixed price from <strong>€295 per song</strong>, first draft in <strong>3-4 working days</strong>, 3 revision rounds and a{' '}<strong>free test mix</strong> before you decide.</p>
            <div className="hero-actions">
              <OpenTestMixButton service="test">Get your free test mix</OpenTestMixButton>
              <a href="#pricing" className="btn btn-line">See pricing</a>
            </div>
          </header>

          <section className="block" aria-labelledby="listen">
            <h2 id="listen">Hear the difference: raw tracks vs. final mix</h2>
            <p>Press play and switch between the raw tracks and the final mix as it plays. The song is from <em>The Dimming Effect</em>, which I recorded and mixed for my band Rise Upon.</p>
            <AudioCompare
              data={{ title: 'Rise Upon – Lost Track', ...LOST_TRACK, caption: 'Both versions play in sync, so the switch happens without a gap.' }}
              lang="en"
              location="landing_remote_mixing"
            />
            <p><Link href="/en#portfolio">Hear more before/after examples in the portfolio</Link></p>
          </section>

          <section className="block" aria-labelledby="what-is">
            <div className="split">
              <div className="copy">
                <h2 id="what-is">What is remote mixing?</h2>
                <p>Remote mixing means your band records the songs – in the rehearsal room, a home studio or another studio – and sends the raw tracks (multitracks) digitally to a mix engineer. The mix is done without you having to be there, and all feedback happens online.</p>
              </div>
              <aside className="panel">
                <h3>Who is it for?</h3>
                <ul className="ticks">
                  <li>Bands and artists who record themselves and want a release-ready sound</li>
                  <li>DIY producers working with programmed drums and amp sims</li>
                  <li>Bands releasing a single, EP or album on Spotify and other platforms</li>
                </ul>
                <ul className="tags">
                  {GENRES.map((g) => <li key={g}>{g}</li>)}
                </ul>
              </aside>
            </div>
          </section>

          <section className="block" aria-labelledby="process">
            <h2 id="process">How it works – 5 steps</h2>
            <p className="note intro">From raw tracks to finished mix. No hourly rates and no surprises.</p>
            <ol className="proc">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section id="pricing" className="section prices sub-prices" aria-labelledby="pricing-h">
          <div className="wrap">
            <h2 id="pricing-h">How much does it cost to get a song mixed?</h2>
            <p className="intro">Fixed project prices including 25% Danish VAT. You know the price before we start. Want to know what drives the price? Read{' '}<Link href="/en/blog/how-much-does-mixing-cost">How much does mixing a song cost?</Link></p>
            <div className="price-cards">
              {PRICE_CARDS.map(([name, price, unit]) => (
                <div key={name}>
                  <h3>{name}</h3>
                  <div className="amount num">{price}</div>
                  <small>{unit}</small>
                </div>
              ))}
            </div>
            <table className="data-table num">
              <caption>Example totals</caption>
              <thead>
                <tr><th scope="col">Project</th><th scope="col">Price per song</th><th scope="col">Total</th></tr>
              </thead>
              <tbody>
                {EXAMPLES.map((r) => (
                  <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="note">
              EUR prices are guide prices based on the DKK prices. VAT-registered businesses in the EU outside Denmark
              are invoiced without Danish VAT (reverse charge).
            </p>
            <div className="split sub-incl">
              <div>
                <h3 id="included">What’s included</h3>
                <ul className="ticks">
                  {INCLUDED.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
              <div>
                <h3>What’s not included</h3>
                <ul className="ticks minus">
                  {NOT_INCLUDED.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap">
          <section className="block block-first" aria-labelledby="prep">
            <h2 id="prep">How to prepare your tracks for mixing</h2>
            <p className="note intro">Well-prepared tracks mean a better mix and faster delivery. Use this checklist before you send.</p>
            <ol className="checklist">
              {PREP.map((x) => <li key={x}>{x}</li>)}
            </ol>
            <p className="note">Recording vocals yourself? Read{' '}<Link href="/en/blog/home-studio-vocal-tracking">Home studio vocal tracking: 7 steps</Link>. Struggling with the low end? See{' '}<Link href="/en/blog/fix-muddy-low-end-metal-mix">Muddy low end in your metal mix</Link>.</p>
          </section>

          <section className="block" aria-labelledby="why">
            <div className="split">
              <div className="copy">
                <h2 id="why">Why mix with FD Sound Labs?</h2>
                <p>
                  I’m Frederik Dinesen, and I’ve been recording and mixing rock and metal for about 9 years. As drummer
                  and songwriter in the Danish metalcore band Rise Upon, I produced, recorded and mixed the album{' '}
                  <em>The Dimming Effect</em> (2024), which was nominated for a GAFFA Award in the Danish hard
                  rock/metal category.
                </p>
                <p>
                  I specialise in rock and metal, so you get a mix engineer who knows the sound: tight drums, heavy
                  guitars and vocals that cut through. Prices are fixed and public, and you hear the result in a free
                  test mix before you pay anything.
                </p>
                <p>
                  <Link href="/en#portfolio">Listen to before/after examples</Link> or{' '}
                  <Link href="/en#about">read more about me</Link>.
                </p>
              </div>
              <aside className="panel">
                <h3>Selected credits</h3>
                <ul className="ticks">
                  {CREDITS.map(([b, r]) => (
                    <li key={b}><strong style={{ color: 'var(--ink)', fontWeight: 600 }}>{b}</strong> – {r}</li>
                  ))}
                </ul>
              </aside>
            </div>
          </section>

          <section className="block" aria-labelledby="faq-h">
            <h2 id="faq-h">Remote mixing FAQ</h2>
            <div className="faq-list">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}<span className="pm" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="test-mix" className="cta-band" aria-labelledby="cta-h">
            <div>
              <h2 id="cta-h">Hear your song mixed – for free</h2>
              <p>Send a link to your tracks or a demo. I’ll get back to you within 24 hours, and you get a free test mix of a section of the song. No strings attached.</p>
            </div>
            <OpenTestMixButton service="test">Get your free test mix</OpenTestMixButton>
          </section>
        </div>
      </main>

      <BlogFooter lang="en" />
    </TestMixModalProvider>
  );
}
