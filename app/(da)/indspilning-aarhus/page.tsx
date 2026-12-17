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
const URL = `${BASE}/indspilning-aarhus`;
const MAPS = 'https://www.google.com/maps?cid=15858331334067921623';
const TITLE = 'Lydstudie i Aarhus – Indspilning af Rock & Metal';
const DESCRIPTION =
  'Indspil vokal, guitar, bas og synths i Aarhus C. Heldagssession til fast pris: 2.699 kr. pr. dag inkl. moms. Kombinér med mix af dine sange ét sted.';

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | FD Sound Labs` },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITLE} | FD Sound Labs`,
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    locale: 'da_DK',
    siteName: 'FD Sound Labs',
    images: [{ url: `${BASE}/assets/og-image.jpg`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

const RECORD = [
  ['Vokal', 'Clean vokal, screams og growls. Vi tager os tid til de rigtige takes.'],
  ['Guitar', 'High-gain rytme- og leadguitar. Jeg optager et rent DI-spor med, så tonen kan re-ampes i mixet.'],
  ['Bas', 'DI og/eller amp, så bunden kan formes præcist i mixet.'],
  ['Synths & keys', 'Lag, pads og leads, der skal sidde i et tungt mix.'],
];

const STEPS = [
  { title: 'Kontakt og plan', text: 'Fortæl, hvad I vil indspille, og send en demo. Vi aftaler, hvor mange dage I skal bruge, og hvad der skal nås hver dag.' },
  { title: 'Booking', text: 'Du får en opgavebekræftelse med datoer og pris. Når depositum på 50 % er betalt, er studietiden reserveret til jer.' },
  { title: 'Forberedelse', text: 'I sender tempo, demo, tekster og eventuelle guide-spor på forhånd, så sessionen er sat op, når I ankommer.' },
  { title: 'Studiedagen', text: 'En heldagssession i studiet i Aarhus C. Vi indspiller i et roligt tempo uden stopur, så der er tid til at gå efter det rigtige take.' },
  { title: 'Videre til mix', text: 'Sporene kan gå direkte videre til mix hos mig. Så kender jeg materialet fra første take, og I får hele produktionen ét sted.' },
];

const PREP = [
  'Øv sangene til klik i det tempo, I vil indspille i.',
  'Medbring nye strenge til guitar og bas. De skiftes på dagen lige før indspilningen, så stemningen og lyden er så frisk som muligt.',
  'Medbring jeres egne instrumenter, kabler og eventuelle pedaler.',
  'Hav tekster klar, så vokalisten ikke skal huske dem under takes.',
  'Send demo, tempo og eventuelle guide-spor eller programmerede trommer på forhånd.',
  'Vokalister: sov godt, drik vand, og spar på stemmen dagen før.',
];

const FAQ = [
  {
    q: 'Hvad koster det at indspille i et lydstudie i Aarhus?',
    a: 'Studio tracking hos FD Sound Labs koster 2.699 kr. pr. dag inkl. moms for en heldagssession. Mix af sangene afregnes separat: 2.499 kr. pr. sang for 1-2 sange eller 2.195 kr. pr. sang ved 3 eller flere. To dages indspilning og mix af 3 sange koster for eksempel 11.983 kr. i alt.',
  },
  {
    q: 'Hvad kan man indspille hos FD Sound Labs?',
    a: 'Studiet er indrettet til vokal (clean, screams og growls), high-gain guitar, bas og synths. Guitar og bas optages også som rene DI-spor, så tonen kan re-ampes i mixet.',
  },
  {
    q: 'Kan I indspille trommer?',
    a: 'Studiet er indrettet til vokal, guitar, bas og synths, ikke til trommer. Meget moderne rock og metal bruger programmerede trommer, og dem editerer og sample-blender jeg i mixet. Har I indspillet trommer i øvelokalet eller et andet studie, kan jeg også arbejde med dem. Mobil indspilning kan aftales ved særlige projekter.',
  },
  {
    q: 'Hvor lang er en studiedag?',
    a: 'En studiedag er en heldagssession. Vi aftaler tidspunkterne på forhånd, og hvor mange dage I skal bruge, afhænger af materialet og af, hvor godt forberedte I er.',
  },
  {
    q: 'Kan vi indspille i weekenden?',
    a: 'Ja. Indspilning foregår ofte i weekenden, så det passer med bandmedlemmer, der har job eller studie ved siden af. Vi finder datoer, der passer jer.',
  },
  {
    q: 'Hvad sker der, hvis vi bliver syge?',
    a: 'Mere end 7 dage før kan I flytte eller aflyse uden gebyr. Mellem 2 og 7 dage før kan sessionen flyttes mod et gebyr på 10 % af depositum. Ved sygdom under 48 timer før kan I flytte mod samme gebyr, ellers tilbageholdes 50 % af depositum. Bliver jeg selv syg, får I en ny dato uden ekstra omkostninger.',
  },
  {
    q: 'Skal vi også få sangene mixet hos dig?',
    a: 'Det er ikke et krav, men det er en fordel: Når jeg har indspillet sporene, kender jeg materialet, og I får hele produktionen ét sted til faste priser. Mix afregnes pr. sang.',
  },
  {
    q: 'Hvor ligger studiet?',
    a: 'Studiet ligger i Ceresbyen 10E, st., 8000 Aarhus C, centralt i byen. Du kan finde FD Sound Labs på Google Maps.',
  },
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
        inLanguage: 'da-DK',
        isPartOf: { '@id': `${BASE}/#website` },
        about: { '@id': `${URL}#service` },
        breadcrumb: { '@id': `${URL}#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${URL}#service`,
        name: 'Studio tracking / indspilning i Aarhus',
        serviceType: 'Audio recording',
        description: DESCRIPTION,
        url: URL,
        provider: { '@id': `${BASE}/#studio` },
        areaServed: [
          { '@type': 'City', name: 'Aarhus' },
          { '@type': 'AdministrativeArea', name: 'Region Midtjylland' },
          { '@type': 'Country', name: 'Denmark' },
        ],
        offers: {
          '@type': 'Offer',
          name: 'Heldagssession (studio tracking)',
          price: '2699',
          priceCurrency: 'DKK',
          url: `${URL}#priser`,
          priceSpecification: { '@type': 'UnitPriceSpecification', price: '2699', priceCurrency: 'DKK', valueAddedTaxIncluded: true, unitText: 'dag' },
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${URL}#process`,
        name: 'Sådan foregår en studiedag hos FD Sound Labs',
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
          { '@type': 'ListItem', position: 1, name: 'Forside', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Indspilning i Aarhus', item: URL },
        ],
      },
    ],
  };
}

const EXAMPLES = [
  ['Vokal til en single (1 dag)', '2.699 kr.', '–', '2.699 kr.'],
  ['Vokal + mix af 3 sange (2 dage)', '5.398 kr.', '6.585 kr.', '11.983 kr.'],
  ['Guitar, bas og vokal + mix af EP på 5 sange (3 dage)', '8.097 kr.', '10.975 kr.', '19.072 kr.'],
];

export default function IndspilningAarhusPage() {
  return (
    <TestMixModalProvider lang="da">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
      <BlogNavbar lang="da" blogActive={false} languageUrls={{ da: '/indspilning-aarhus', en: '/en' }} />

      <main className="page" id="main">
        <div className="wrap">
          <nav aria-label="Brødkrumme">
            <ol className="crumbs">
              <li><Link href="/">Forside</Link></li>
              <li aria-current="page">Indspilning i Aarhus</li>
            </ol>
          </nav>

          <header className="page-hero">
            <h1>Lydstudie i Aarhus til indspilning af rock og metal</h1>
            <p className="lead">
              Indspil vokal, guitar, bas og synths hos FD Sound Labs i Ceresbyen, Aarhus C. En heldagssession koster{' '}
              <strong>2.699 kr. pr. dag inkl. moms</strong>, og når sporene er i kassen, kan jeg mixe dem, så I får{' '}
              <strong>hele produktionen ét sted</strong>.
            </p>
            <div className="hero-actions">
              <OpenTestMixButton service="tracking">Book studietid</OpenTestMixButton>
              <a href="#priser" className="btn btn-line">Se priser</a>
            </div>
          </header>

          <section className="block" aria-labelledby="hoer">
            <h2 id="hoer">Hør et nummer indspillet i studiet</h2>
            <p>Vokaler og synths på Lost Track er indspillet i mit studie i Ceresbyen, og jeg har mixet nummeret. Tryk play, og skift undervejs mellem de rå spor og det færdige mix.</p>
            <AudioCompare
              data={{ title: 'Rise Upon – Lost Track', ...LOST_TRACK, caption: 'Fra The Dimming Effect (2024). Begge versioner spiller synkront.' }}
              lang="da"
              location="landing_tracking"
            />
            <p><Link href="/blog/case-the-dimming-effect">Læs hvordan albummet blev indspillet</Link></p>
          </section>

          <section className="block" aria-labelledby="hvad-h">
            <h2 id="hvad-h">Hvad kan du indspille?</h2>
            <p className="note intro">Studiet er indrettet til de instrumenter, der bærer et moderne rock- og metalnummer.</p>
            <ol className="proc">
              {RECORD.map(([t, d], i) => (
                <li key={t}>
                  <span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="note">
              <strong>Trommer:</strong> Studiet er ikke indrettet til trommer. Brug programmerede trommer, eller send
              trommer, I har indspillet i øvelokalet. Jeg editerer og sample-blender dem i mixet.
            </p>
          </section>

          <section className="block" aria-labelledby="studiet">
            <div className="split">
              <div className="copy">
                <h2 id="studiet">Et roligt studie centralt i Aarhus</h2>
                <p>
                  Studiet ligger i Ceresbyen i Aarhus C. Det er et mindre, hjemligt studie, hvor der ikke tikker et
                  stopur i baggrunden. Med en hel dag er der tid til at gå efter det rigtige take i stedet for det
                  første brugbare.
                </p>
                <p>
                  Jeg hedder Frederik Dinesen og har indspillet og mixet rock og metal i omkring 9 år. Som trommeslager
                  og sangskriver i Rise Upon har jeg selv stået på den anden side af glasset, og jeg producerede,
                  indspillede og mixede bandets album <em>The Dimming Effect</em> (2024).{' '}
                  <Link href="/#about">Læs mere om mig</Link>.
                </p>
              </div>
              <aside className="panel">
                <h3>Find studiet</h3>
                <address className="addr">
                  FD Sound Labs<br />
                  Ceresbyen 10E, st.<br />
                  8000 Aarhus C<br />
                  Tlf: <a href="tel:+4530138975">+45 30 13 89 75</a>
                </address>
                <a href={MAPS} target="_blank" rel="noopener">Se FD Sound Labs på Google Maps</a>
              </aside>
            </div>
          </section>

          <section className="block" aria-labelledby="processen">
            <h2 id="processen">Sådan foregår en studiedag</h2>
            <p className="note intro">Fra første besked til færdige spor.</p>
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

        <section id="priser" className="section prices sub-prices" aria-labelledby="priser-h">
          <div className="wrap">
            <h2 id="priser-h">Hvad koster det at indspille?</h2>
            <p className="intro">Fast dagspris inkl. moms. Mix afregnes separat pr. sang, så I kun betaler for det, I har brug for.</p>
            <div className="price-cards">
              <div>
                <h3>Studio tracking</h3>
                <div className="amount num">2.699 kr.</div>
                <small>pr. heldagssession</small>
              </div>
              <div>
                <h3>Mix af 1–2 sange</h3>
                <div className="amount num">2.499 kr.</div>
                <small>pr. sang</small>
              </div>
              <div>
                <h3>Mix af 3+ sange</h3>
                <div className="amount num">2.195 kr.</div>
                <small>pr. sang · <Link href="/remote-mixing">læs om mix</Link></small>
              </div>
            </div>
            <table className="data-table num">
              <caption>Eksempler på samlet pris</caption>
              <thead>
                <tr><th scope="col">Projekt</th><th scope="col">Indspilning</th><th scope="col">Mix</th><th scope="col">Samlet pris</th></tr>
              </thead>
              <tbody>
                {EXAMPLES.map((r) => (
                  <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="note">
              Antallet af dage afhænger af materialet og jeres forberedelse. Vi aftaler det på forhånd, så prisen er fast.
            </p>
          </div>
        </section>

        <div className="wrap">
          <section className="block block-first" aria-labelledby="forbered">
            <h2 id="forbered">Sådan forbereder I jer til studiet</h2>
            <p className="note intro">Jo bedre forberedte I er, jo mere når vi på en dag. Brug tjeklisten inden jeres session.</p>
            <ol className="checklist">
              {PREP.map((x) => <li key={x}>{x}</li>)}
            </ol>
            <p className="note">
              Vil I hellere indspille selv? Læs{' '}
              <Link href="/blog/vokalindspilning-hjemmestudie">Vokalindspilning i hjemmestudie: 7 trin</Link> og send
              sporene til <Link href="/remote-mixing">remote mixing</Link>.
            </p>
          </section>

          <section className="block" aria-labelledby="faq-h">
            <h2 id="faq-h">Ofte stillede spørgsmål om indspilning</h2>
            <div className="faq-list">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}<span className="pm" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <p className="note">
              Se de fulde vilkår for booking og afbud i <a href="/terms.html">handelsbetingelserne</a>.
            </p>
          </section>

          <section className="cta-band" aria-labelledby="cta-h">
            <div>
              <h2 id="cta-h">Klar til at indspille?</h2>
              <p>
                Fortæl kort om projektet, og send et link til jeres demo. Jeg vender tilbage inden for 24 timer med et
                forslag til plan og pris.
              </p>
            </div>
            <OpenTestMixButton service="tracking">Book studietid</OpenTestMixButton>
          </section>
        </div>
      </main>

      <BlogFooter lang="da" />
    </TestMixModalProvider>
  );
}
