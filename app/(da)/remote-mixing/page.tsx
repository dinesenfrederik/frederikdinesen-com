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
const URL = `${BASE}/remote-mixing`;
const TITLE = 'Remote Mixing af Rock & Metal – fra 2.195 kr.';
const DESCRIPTION =
  'Få dit rock- eller metalnummer mixet online. Fast pris fra 2.195 kr. pr. sang, første udkast på 3-4 hverdage, 3 revisioner og et gratis test-mix.';

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | FD Sound Labs` },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: { da: URL, en: `${BASE}/en/remote-mixing`, 'x-default': `${BASE}/en/remote-mixing` },
  },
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

const STEPS = [
  {
    title: 'Send dine spor eller et demolink',
    text: 'Fortæl kort om nummeret, og send et link til dine multitracks eller en demo sammen med et reference-track. Så mixer jeg et gratis test-mix af et udsnit (typisk vers og omkvæd), så du kan høre, om lyden rammer.',
  },
  {
    title: 'Vi aftaler pris og plan',
    text: 'Du får en fast projektpris på forhånd: 2.499 kr. pr. sang for 1-2 sange eller 2.195 kr. pr. sang ved 3 eller flere. Arbejdet afregnes 50/50 med depositum ved opstart.',
  },
  {
    title: 'Første mixudkast på 3-4 hverdage',
    text: 'Jeg redigerer, rydder op og mixer. Trommer, guitarer, bas og vokal får den tyngde og klarhed, nummeret skal have. Første udkast lander i din indbakke inden for 3-4 hverdage.',
  },
  {
    title: 'Op til 3 revisionsrunder',
    text: 'I samler jeres feedback fra hele bandet og sender den samlet. Hvert projekt har 3 konsoliderede revisionsrunder inden for en 14-dages svarfrist.',
  },
  {
    title: 'Godkendelse og levering',
    text: 'Når mixet er godkendt, betaler du resten og får det færdige mix som WAV, klar til jeres mastering engineer. Efter aftale kan jeg også levere et loud master til at lytte og teste med.',
  },
];

const INCLUDED = [
  'Fuldt mix af hele nummeret, skræddersyet til rock og metal',
  'Redigering og oprydning af vokaler, trommer og andre instrumenter',
  'Tromme-sample blending, også på programmerede trommer (Superior Drummer, GetGood Drums, MIDI)',
  'Re-amping af guitar og bas fra dine DI-spor ved behov',
  '3 konsoliderede revisionsrunder',
  'Gratis test-mix før du beslutter dig',
];

const NOT_INCLUDED = [
  'Indspilning. Har du brug for at indspille vokal, guitar, bas eller synths, kan du booke studio tracking i Aarhus til 2.699 kr. pr. dag',
];

const PREP = [
  'Eksportér alle spor som 24-bit WAV i 44.1 kHz eller højere.',
  'Lad alle spor starte på nøjagtigt samme tidspunkt (00:00:00), også dem med stilhed i starten.',
  'Send tempo (BPM) og eventuelle temposkift med.',
  'Medsend rene DI-spor af guitar og bas, så jeg kan re-ampe ved behov.',
  'Programmerede trommer: send gerne både multi-out lydspor og MIDI.',
  'Navngiv sporene tydeligt (fx "Kick In", "Gtr L DI", "Lead Vox"), og slå effekter fra, medmindre de er en del af lyden.',
  'Vedlæg 1-2 reference-tracks, der lyder som det, du drømmer om.',
];

const FAQ = [
  {
    q: 'Hvad koster det at få mixet en sang?',
    a: 'Et Full Production Mix koster 2.499 kr. pr. sang inkl. moms for 1-2 sange. Ved 3 eller flere sange koster det 2.195 kr. pr. sang, så en EP på 5 sange koster 10.975 kr., og et album på 10 sange koster 21.950 kr. Prisen er fast og inkluderer 3 revisionsrunder.',
  },
  {
    q: 'Hvad er remote mixing?',
    a: 'Remote mixing betyder, at du sender dine indspillede spor (multitracks) digitalt, og at mixet laves i mit studie uden at I behøver at møde op. Du får udkast tilsendt, giver feedback online og modtager det færdige mix som WAV-fil.',
  },
  {
    q: 'Hvor lang tid tager et mix?',
    a: 'Første mixudkast leveres inden for 3-4 hverdage, efter at jeg har modtaget alle spor. Den samlede tid afhænger af, hvor hurtigt I sender feedback i de 3 revisionsrunder.',
  },
  {
    q: 'Er mastering inkluderet?',
    a: 'Nej. Jeg er mix engineer og anbefaler, at den endelige master laves af en dedikeret mastering engineer, så jeres udgivelse får et ekstra sæt friske ører. Efter aftale kan jeg levere et loud master af mixet, som I kan bruge til at lytte, dele og teste sangene.',
  },
  {
    q: 'Kan du mixe programmerede trommer?',
    a: 'Ja. Meget moderne rock og metal produceres med programmerede trommer. Send multi-out lydspor eller MIDI fra fx Superior Drummer eller GetGood Drums, så behandler og blender jeg trommerne, så de får punch og tyngde.',
  },
  {
    q: 'Hvordan fungerer det gratis test-mix?',
    a: 'Du sender dine rå multitracks og et reference-track. Jeg mixer et repræsentativt udsnit af sangen, typisk vers og omkvæd, helt gratis, så du kan vurdere lyden og vores match, inden du beslutter dig.',
  },
  {
    q: 'Hvordan sender jeg mine filer?',
    a: 'Upload sporene som en samlet mappe til fx Google Drive, Dropbox eller WeTransfer, og send linket via formularen. Husk 24-bit WAV, samme startpunkt for alle spor og tempoet.',
  },
  {
    q: 'Mixer du kun for bands i Danmark?',
    a: 'Nej. Fordi alt foregår online, mixer jeg for bands i hele Danmark og resten af Europa. Priserne er de samme, og du kan se dem i euro på den engelske side.',
  },
];

const GENRES = ['Metalcore', 'Hardcore', 'Death metal', 'Alternative metal', 'Moderne rock', 'Hard rock'];

const CREDITS = [
  ['Rise Upon', 'produktion, indspilning & mix'],
  ['Valdemar Dvinge', 'produktion, indspilning & mix'],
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
        inLanguage: 'da-DK',
        isPartOf: { '@id': `${BASE}/#website` },
        about: { '@id': `${URL}#service` },
        breadcrumb: { '@id': `${URL}#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${URL}#service`,
        name: 'Remote mixing af rock og metal',
        serviceType: 'Music mixing',
        description: DESCRIPTION,
        url: URL,
        provider: { '@id': `${BASE}/#studio` },
        areaServed: [
          { '@type': 'Country', name: 'Denmark' },
          { '@type': 'Continent', name: 'Europe' },
        ],
        audience: { '@type': 'Audience', audienceType: 'Rock- og metalbands, artister og sangskrivere' },
        offers: [
          {
            '@type': 'Offer',
            name: 'Mix af 1-2 sange',
            price: '2499',
            priceCurrency: 'DKK',
            url: `${URL}#priser`,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: '2499', priceCurrency: 'DKK', valueAddedTaxIncluded: true, unitText: 'sang' },
          },
          {
            '@type': 'Offer',
            name: 'Mix af 3 eller flere sange (EP/album)',
            price: '2195',
            priceCurrency: 'DKK',
            url: `${URL}#priser`,
            priceSpecification: { '@type': 'UnitPriceSpecification', price: '2195', priceCurrency: 'DKK', valueAddedTaxIncluded: true, unitText: 'sang' },
          },
          {
            '@type': 'Offer',
            name: 'Gratis test-mix',
            price: '0',
            priceCurrency: 'DKK',
            url: `${URL}#test-mix`,
          },
        ],
      },
      {
        '@type': 'HowTo',
        '@id': `${URL}#process`,
        name: 'Sådan foregår remote mixing hos FD Sound Labs',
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
          { '@type': 'ListItem', position: 2, name: 'Remote mixing', item: URL },
        ],
      },
    ],
  };
}

const PRICE_CARDS = [['Single (1-2 sange)', '2.499 kr.', 'pr. sang'], ['EP / album (3+ sange)', '2.195 kr.', 'pr. sang'], ['Test-mix', '0 kr.', 'udsnit af én sang']];
const EXAMPLES = [['Single, 1 sang', '2.499 kr.', '2.499 kr.'], ['Dobbelt-single, 2 sange', '2.499 kr.', '4.998 kr.'], ['EP, 5 sange', '2.195 kr.', '10.975 kr.'], ['Album, 10 sange', '2.195 kr.', '21.950 kr.']];

export default function RemoteMixingPage() {
  return (
    <TestMixModalProvider lang="da">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
      <BlogNavbar lang="da" blogActive={false} languageUrls={{ da: '/remote-mixing', en: '/en/remote-mixing' }} />

      <main className="page" id="main">
        <div className="wrap">
          <nav aria-label="Brødkrumme">
            <ol className="crumbs">
              <li><Link href="/">Forside</Link></li>
              <li aria-current="page">Remote mixing</li>
            </ol>
          </nav>

          <header className="page-hero">
            <h1>Remote mixing af rock og metal – få dit nummer mixet online</h1>
            <p className="lead">Du sender dine spor, og jeg mixer dem i mit studie i Aarhus til et slagkraftigt, albumklart mix. Fast pris fra{' '}<strong>2.195 kr. pr. sang</strong>, første udkast på <strong>3-4 hverdage</strong>, 3 revisionsrunder og et{' '}<strong>gratis test-mix</strong>, før du beslutter dig.</p>
            <div className="hero-actions">
              <OpenTestMixButton service="test">Få dit gratis test-mix</OpenTestMixButton>
              <a href="#priser" className="btn btn-line">Se priser</a>
            </div>
          </header>

          <section className="block" aria-labelledby="hoer">
            <h2 id="hoer">Hør forskellen: rå spor og færdigt mix</h2>
            <p>Tryk play, og skift undervejs mellem de rå spor og det færdige mix. Nummeret er fra <em>The Dimming Effect</em>, som jeg indspillede og mixede for mit band Rise Upon.</p>
            <AudioCompare
              data={{ title: 'Rise Upon – Lost Track', ...LOST_TRACK, caption: 'Begge versioner spiller synkront, så skiftet sker uden pause.' }}
              lang="da"
              location="landing_remote_mixing"
            />
            <p><Link href="/#portfolio">Hør flere før/efter-eksempler i porteføljen</Link></p>
          </section>

          <section className="block" aria-labelledby="hvad-er">
            <div className="split">
              <div className="copy">
                <h2 id="hvad-er">Hvad er remote mixing?</h2>
                <p>Remote mixing betyder, at dit band indspiller selv – i øvelokalet, i et hjemmestudie eller i et andet studie – og sender de rå spor (multitracks) digitalt til en mix engineer. Mixet laves, uden at I behøver at møde op, og al feedback foregår online.</p>
              </div>
              <aside className="panel">
                <h3>Hvem passer det til?</h3>
                <ul className="ticks">
                  <li>Bands og artister, der indspiller selv og vil have en udgivelsesklar lyd</li>
                  <li>DIY-producere med programmerede trommer og amp-sims</li>
                  <li>Bands, der vil udgive en single, EP eller et album på Spotify og andre tjenester</li>
                </ul>
                <ul className="tags">
                  {GENRES.map((g) => <li key={g}>{g}</li>)}
                </ul>
              </aside>
            </div>
          </section>

          <section className="block" aria-labelledby="processen">
            <h2 id="processen">Sådan foregår det – 5 trin</h2>
            <p className="note intro">Fra rå spor til færdigt mix. Ingen timepriser og ingen overraskelser.</p>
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
            <h2 id="priser-h">Hvad koster det at få mixet en sang?</h2>
            <p className="intro">Faste projektpriser inkl. moms. Du kender prisen, før vi går i gang. Vil du vide mere om, hvad der påvirker prisen? Læs{' '}<Link href="/blog/hvad-koster-et-mix">Hvad koster et mix?</Link></p>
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
              <caption>Eksempler på samlet pris</caption>
              <thead>
                <tr><th scope="col">Projekt</th><th scope="col">Pris pr. sang</th><th scope="col">Samlet pris</th></tr>
              </thead>
              <tbody>
                {EXAMPLES.map((r) => (
                  <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>
                ))}
              </tbody>
            </table>

            <div className="split sub-incl">
              <div>
                <h3 id="inkluderet">Det er inkluderet</h3>
                <ul className="ticks">
                  {INCLUDED.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
              <div>
                <h3>Det er ikke inkluderet</h3>
                <ul className="ticks minus">
                  {NOT_INCLUDED.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap">
          <section className="block block-first" aria-labelledby="klargoer">
            <h2 id="klargoer">Sådan klargør du dine spor til mix</h2>
            <p className="note intro">Godt forberedte spor giver et bedre mix og hurtigere levering. Brug tjeklisten, før du sender.</p>
            <ol className="checklist">
              {PREP.map((x) => <li key={x}>{x}</li>)}
            </ol>
            <p className="note">Skal du selv indspille vokalen? Læs guiden{' '}<Link href="/blog/vokalindspilning-hjemmestudie">Vokalindspilning i hjemmestudie: 7 trin</Link>. Kæmper du med bunden? Se{' '}<Link href="/blog/fix-mudret-low-end-metal-mix">Mudret bund i metal mix</Link>.</p>
          </section>

          <section className="block" aria-labelledby="hvorfor">
            <div className="split">
              <div className="copy">
                <h2 id="hvorfor">Hvorfor mixe med FD Sound Labs?</h2>
                <p>
                  Jeg hedder Frederik Dinesen og har indspillet og mixet rock og metal i omkring 9 år. Som trommeslager
                  og sangskriver i metalcore-bandet Rise Upon producerede, indspillede og mixede jeg albummet{' '}
                  <em>The Dimming Effect</em> (2024), der blev nomineret til GAFFA-Prisen i kategorien dansk hard
                  rock/metal.
                </p>
                <p>
                  Jeg er specialiseret i rock og metal, så du får en mix engineer, der kender lyden: stramme trommer,
                  tunge guitarer og vokaler, der skærer igennem. Priserne er faste og offentlige, og du hører resultatet
                  i et gratis test-mix, før du betaler noget.
                </p>
                <p>
                  <Link href="/#portfolio">Hør før/efter-eksempler i porteføljen</Link> eller{' '}
                  <Link href="/#about">læs mere om mig</Link>.
                </p>
              </div>
              <aside className="panel">
                <h3>Udvalgte credits</h3>
                <ul className="ticks">
                  {CREDITS.map(([b, r]) => (
                    <li key={b}><strong style={{ color: 'var(--ink)', fontWeight: 600 }}>{b}</strong> – {r}</li>
                  ))}
                </ul>
              </aside>
            </div>
          </section>

          <section className="block" aria-labelledby="faq-h">
            <h2 id="faq-h">Ofte stillede spørgsmål om remote mixing</h2>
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
              <h2 id="cta-h">Hør dit nummer mixet – gratis</h2>
              <p>Send et link til dine spor eller en demo. Jeg vender tilbage inden for 24 timer, og du får et gratis test-mix af et udsnit af sangen. Helt uforpligtende.</p>
            </div>
            <OpenTestMixButton service="test">Få dit gratis test-mix</OpenTestMixButton>
          </section>
        </div>
      </main>

      <BlogFooter lang="da" />
    </TestMixModalProvider>
  );
}
