---
title: "Mix af Rock- og Metalvokal: Sådan Skærer Vokalen Igennem Guitarvæggen"
seoTitle: "Mix af Rock Vokal: Få Vokalen Igennem Guitarvæggen"
description: "Få vokalen til at skære igennem guitarvæggen: mix af rock vokal med EQ, 1176 og LA-2A, saturation og sidechain dynamic EQ på de tunge guitarer."
date: "2026-12-14"
author: "Frederik Dinesen"
pillar: "Mixing & Audio-tips"
alternateSlug: "mix-rock-metal-vocals"
faq:
  - question: "Skal jeg bruge en 1176 eller en LA-2A på rockvokal?"
    answer: "Brug gerne begge i serie. En 1176-type FET-kompressor med hurtig attack og release på 7 (cirka 50 ms) tager 3–6 dB af de skarpe toppe og konsonanter. Bagefter jævner en LA-2A-type optisk kompressor vokalen ud med 2–5 dB kontinuerlig kompression, så den ligger stabilt uden at pumpe."
  - question: "Hvilke frekvenser skal jeg skære i tunge guitarer for at give plads til vokalen?"
    answer: "Pan rytmeguitarerne 90–100% til venstre og højre, og skær 1,5–3 dB omkring 500–800 Hz og 2 kHz på guitarbussen. Nogle engineers bruger i stedet en dynamisk EQ med vokalen på sidechain, så guitarerne kun dykker 1,5–2,5 dB omkring 1,5–3 kHz, mens der synges."
  - question: "Kan man bruge reverb på metal-skrig, eller skal man kun bruge delay?"
    answer: "Du kan godt bruge reverb, men ikke som et langt hall direkte på vokalen, for så mudrer mixet til og vokalen ryger bagud. Brug en stereo-slapback (0% feedback, 100 ms venstre og 200–220 ms højre) til bredde, og send eventuelt et mono-delay ind i en 100% våd plade-reverb, så den tørre vokal bliver liggende fremme."
  - question: "Hvor skal de-esseren sidde i en aggressiv vokalkæde?"
    answer: "De-esseren skal sidde efter kompression og saturation. Forvrængning og kompression forstærker de skarpe s-lyde omkring 5–8 kHz markant, så en de-esser tidligt i kæden når ikke at fange dem. Indstil den altid med hele mixet kørende og aldrig i solo, ellers kommer vokalen nemt til at lespe."
  - question: "Hvor meget kompression er for meget på screamet metalvokal?"
    answer: "Hvis én kompressor skal tage 12 dB eller mere, begynder den typisk at pumpe hørbart eller kvæle liv og konsonanter. Del arbejdet op: 3–6 dB på en hurtig FET-kompressor og 2–5 dB på en optisk kompressor. Har du brug for mere tæthed, så læg en parallel-kompressionsbus ind ved siden af i stedet for at presse hovedsporet hårdere."
---

Du har tracket en vokal, der lyder rå og aggressiv i solo. Men så snart guitarerne, bassen og trommerne kommer på, forsvinder ordene i en grød af forvrængning. Eller også skruer du faderen så højt op, at vokalen svæver ovenpå mixet som et karaokespor. Det er det klassiske problem i ethvert mix af rock vokal, og det bliver kun værre, jo mere high-gain der er i guitarerne.

Når bands sender mig multitracks til mix, er det sjældent selve vokalen, der er problemet. Problemet er forholdet mellem vokalen og guitarvæggen. Løsningen er derfor ikke ét magisk plugin på vokalsporet, men en arbejdsgang, hvor du først skaber plads i resten af mixet og derefter bygger vokalkæden, så den passer præcis ind i den plads.

**Kort svar:** En rock- eller metalvokal skærer igennem guitarvæggen, når du først rydder plads til den i guitarer og bas (1,5–3 dB omkring 500–800 Hz og 2 kHz) og derefter komprimerer den i to trin. Først tager en hurtig 1176-type 3–6 dB af toppene, og bagefter jævner en LA-2A-type 2–5 dB. Til sidst giver du vokalen harmonisk saturation i de øvre mellemtoner, laver rummet med korte slapback-delays i stedet for lange reverbs og balancerer vokalen mod lilletrommen, ikke mod guitarerne.

Her er hele workflowet trin for trin, med de værdier jeg selv starter fra. Indspilningen springer jeg over her, for den har jeg gennemgået i [guiden til vokalindspilning i hjemmestudiet](/blog/vokalindspilning-hjemmestudie).

---

## Hvorfor drukner vokalen i et tungt rock- og metalmix?

Vokalen drukner, fordi forvrængede guitarer og bas fylder de samme frekvenser som stemmen og ligger i den samme del af stereobilledet. Det kaldes frekvensmaskering. Multitrackede high-gain-guitarer er tætte fra omkring 100 Hz helt op til 12 kHz, og de fylder dermed hele det område, hvor vokalens krop, bid og konsonanter bor. Oveni ligger en forvrænget bas midt i center-kanalen, præcis der hvor leadvokalen også skal stå.

Det typiske refleks-fix er at skrue vokalfaderen 3–4 dB op. Så kan man godt høre ordene, men vokalen lyder pludselig løsrevet, som om den er indspillet i et andet rum end resten af bandet. **Den gyldne regel i tunge mixes er, at du fixer vokalen ved at skære plads i de instrumenter, der konkurrerer med den, ikke ved at skubbe den højere op.**

Den anden store fejl er at mixe vokalen i solo. Alene lyder de aggressive øvre mellemtoner omkring 2–5 kHz hårde, så man fristes til at skære dem væk. Men det er netop de frekvenser, der får vokalen igennem guitarerne. Lav så meget som muligt af vokalarbejdet med hele mixet kørende.

---

## 1. Ryd plads i guitarer og bas først

Før du rører vokalkæden, skal du give vokalen en lomme i midten af mixet. Det gør du ved at panorere guitarerne bredt og lave små, målrettede cuts i guitarbussen og bassen.

### Rytmeguitarerne

- **Panorering:** Pan rytmeguitarerne 90–100% til venstre og højre, så center-kanalen er så åben som muligt.
- **Mellemtone-cuts:** Skær 1,5–3 dB omkring 500–800 Hz og 1,5–3 dB omkring 2 kHz på guitarbussen.
- **Fløjt:** Fjern smalle, skarpe resonanser omkring 3–4 kHz med et smalt notch-filter.
- **Fizz i toppen:** Lav et low-pass filter på guitarbussen et sted mellem 10 og 12 kHz, så den skarpe fizz ikke konkurrerer med vokalens luft.

### Den forvrængede bas

En forvrænget bas er en af de mest oversete vokaldræbere, fordi den ligger helt i midten. Skær 2–3 dB omkring 400–500 Hz og 2–3 dB omkring 1,5–2,5 kHz, og lav et low-pass filter på bassens drive-kanal, så den ikke fylder over cirka 5 kHz. Den skal give tyngde og knurr, ikke stjæle vokalens klarhed. Hvis selve bunden også er et problem, har jeg skrevet en separat guide til [stram bund i et metalmix](/blog/fix-mudret-low-end-metal-mix).

### Sidechain dynamic EQ: lommen der kun åbner sig, når der synges

Et statisk cut på 2 kHz har en ulempe: guitarerne mister også bid i intro, riffs og breaks, hvor der ikke synges. En sidechain dynamic EQ (en EQ, hvor et band kun skærer, når et andet signal trigger det) løser det. Guitarerne dykker kun, mens vokalen er aktiv.

1. Sæt en dynamisk EQ som FabFilter Pro-Q 3, Waves F6 eller TDR Nova på guitarbussen. Har den Mid/Side-mode, så arbejd kun på Mid-kanalen.
2. Lav et bredt bell-band i området 1,5–3 kHz, typisk centreret omkring 2 kHz.
3. Send leadvokalen til EQ'ens eksterne sidechain-input, og sæt bandet til at lytte på sidechain-signalet.
4. Juster threshold, så bandet dykker maksimalt 1,5–2,5 dB, når der synges.
5. Lyt efter pumpning. Er releasen for hurtig, flimrer guitarerne mellem ordene. Er den for langsom, bliver de hængende i dykket ind i næste riff.

> **Pro tip:** Statisk eller dynamisk er en smagssag. Nogle engineers foretrækker et fast, bredt cut på 1–2 dB omkring 700 Hz eller 2 kHz, fordi det er gennemsigtigt og ikke kan pumpe. Den dynamiske løsning kræver mere finjustering, men bevarer guitarernes fulde tone, når vokalen holder pause.

```figur
{
  "type": "eq",
  "title": "Guitarbussen: statisk cut vs. sidechain dynamic EQ",
  "source": "Eksempel-indstilling",
  "settings": [
    {
      "label": "Statisk cut",
      "bands": [
        {
          "type": "peak",
          "freq": 700,
          "gain": -2,
          "q": 1
        },
        {
          "type": "peak",
          "freq": 2000,
          "gain": -2,
          "q": 1.2
        },
        {
          "type": "lowpass",
          "freq": 11000,
          "q": 0.7
        }
      ]
    },
    {
      "label": "Dynamisk: pause",
      "bands": [
        {
          "type": "lowpass",
          "freq": 11000,
          "q": 0.7
        }
      ]
    },
    {
      "label": "Dynamisk: der synges",
      "bands": [
        {
          "type": "peak",
          "freq": 2000,
          "gain": -2,
          "q": 0.8
        },
        {
          "type": "lowpass",
          "freq": 11000,
          "q": 0.7
        }
      ]
    }
  ],
  "marks": [
    {
      "freq": 700,
      "label": "Mellemtone-cut"
    },
    {
      "freq": 2000,
      "label": "Vokalens bid"
    }
  ],
  "caption": "Det statiske cut tager 2 dB omkring 700 Hz og 2 dB omkring 2 kHz hele tiden, også i intro og breaks, hvor der ikke synges. Low-pass ved 11 kHz fjerner fizz, der ellers konkurrerer med vokalens luft. Med sidechain dynamic EQ er guitarbussen urørt i pauserne. Først når vokalen kommer ind, dykker et bredt bånd omkring 2 kHz cirka 2 dB, inden for de 1,5–2,5 dB artiklen anbefaler. Læg mærke til, at lommen kun findes, når vokalen har brug for den."
}
```

---

## 2. Kompression i mix af rock vokal: 1176 ind i LA-2A

Serial compression (to eller flere kompressorer i træk, der hver tager en del af arbejdet) er standarden på aggressiv rock- og metalvokal. Én kompressor, der skal tage 12 dB eller mere, pumper typisk hørbart eller kvæler liv og konsonanter. Når du deler opgaven op, får du en vokal, der er tæt og stabil og stadig lyder levende.

### Trin 1: FET-kompressor fanger toppene

Første kompressor er en hurtig FET-type, for eksempel en 1176 eller en emulering som CLA-76. Den skal fange de skarpe transienter: skrigets første angreb og konsonanter som "P", "T" og "K".

- **Ratio:** 4:1 eller 8:1. Til ekstreme skrig bruger nogle "all buttons in" (alle ratio-knapper trykket ind samtidig) for ekstra bid.
- **Attack:** Hurtig på skrig og guttural vokal, så kompressoren lukker med det samme. Til dynamisk, ren rocksang vælger nogle engineers en langsommere attack omkring 2–3, så de første konsonanter slipper igennem og giver bid, før kompressoren tager fat.
- **Release:** 7, som er den hurtigste (cirka 50 ms), så kompressoren er klar igen inden næste stavelse.
- **Gain reduction:** 3–6 dB på toppene.

Husk at knapperne på en 1176 er "omvendte": 7 er hurtigst og 1 er langsomst, både på attack og release.

### Trin 2: Optisk kompressor jævner ud

Anden kompressor er en optisk eller rørbaseret type som LA-2A, Tube-Tech CL 1B eller Summit TLA-100A. Dens programafhængige release (releasen tilpasser sig selv signalet) blødgør den kant, FET-kompressoren skaber, og løfter de svage endestavelser uden hørbar pumpning.

- **Gain reduction:** 2–5 dB kontinuerlig udjævning.

**Tilsammen giver de to trin 5–11 dB kompression fordelt på to kompressorer, der hver arbejder i deres komfortzone.** Det er langt mere naturligt end 11 dB på én.

> **Pro tip:** Mangler vokalen stadig tæthed og krop i de lave mellemtoner, så lav en parallel "crush"-bus. Send vokalen til en aux med en Pultec-style EQ, der løfter lidt i bunden og toppen, og derefter en VCA- eller rørkompressor (for eksempel DBX 160- eller Tube-Tech-typen) med hurtig attack og release, der presser omkring 10 dB. Bland bussen ind i området 10–25%. Så får du tyngde uden at gå på kompromis med forståeligheden på hovedsporet.

---

## 3. EQ og saturation: Giv vokalen bid og nærvær

EQ'en på vokalen gør to ting: den rydder op i det, der mudrer, og den fremhæver det, der skærer igennem. Oprydningen (high-pass og mudder-cut) sætter du før kompressorerne. Boosts lægger du efter, så kompressorerne ikke reagerer på dem.

### Oprydning før kompression

- **High-pass filter:** 80–100 Hz på ren vokal. På aggressive skrig kan du gå op til 120–150 Hz med en stejl hældning på 18–24 dB/oktav. Det fjerner rumlen og plosiver fra nærhedseffekten.
- **Mudder og boks-lyd:** Et smalt cut mellem 300 og 600 Hz, oftest omkring 350–450 Hz. Det adskiller vokalens krop fra palm-mutede guitar-chugs.

### Boosts efter kompression

- **Kerne-bid:** Et bredt boost mellem 1,5 og 2,5 kHz, centreret omkring 2 kHz. Det skubber vokalen igennem guitarernes øvre mellemtone-fizz.
- **Konsonanter:** Et boost i området 3–5 kHz gør konsonanterne skarpere og teksten tydeligere.
- **Luft:** En high-shelf fra 8–10 kHz kompenserer for det diskanttab, der opstår med afstand. Sangeren føles som om han står få centimeter fra lytterens øre.

**Undgå at scoope 1–3 kHz på skrig eller rockvokal for at få den til at lyde "glat" eller "moderne".** Det får vokalen til at forsvinde helt bag guitarvæggen.

### Saturation: syntetiske mellemtoner

Saturation (harmonisk forvrængning fra tape-, rør- eller konsolemulering) skaber overtoner i de øvre mellemtoner. Det gør, at også dybe skrig og rolige rene passager kan høres på små højttalere og telefoner. Plugins som Soundtoys Decapitator, FabFilter Saturn 2, Softube Overstayer og Black Salt Audio Escalator er gode værktøjer til det.

Til skrig kan du gå et skridt videre med parallel pedal-forvrængning. Send vokalen til en aux med en overdrive- eller distortion-emulering af RAT- eller Tube Screamer-typen, og bland den ind på 10–15%. Det giver grus og sustain.

Mixere er uenige om placeringen. Nogle sætter saturation direkte på vokalsporet før kompression for at farve hele signalet. Andre foretrækker en 100% våd parallel-aux, fordi de så kan high-passe forvrængningssporet omkring 500 Hz og undgå mudder i bunden. Begge dele virker. Prøv dig frem på din egen vokal.

---

## 4. Hvor skal de-esseren sidde i en metalvokal-kæde?

De-esseren skal sidde efter kompression og saturation. Forvrængning og hård kompression forstærker de skarpe s-lyde omkring 5–8 kHz markant, så en de-esser tidligt i kæden ender med at blive overhalet af det, der kommer efter.

Indstil altid de-esseren med hele mixet kørende. Hvis du trækker s-lydene ned, til de lyder bløde i solo, kommer vokalen til at lespe og miste forståelighed, så snart den maskeres af lyse hi-hats og bækkener. **Målet er ikke en vokal uden s-lyde, men s-lyde, der sidder i niveau med bækkenerne.**

Undgå også hård pitchkorrektion med hurtig retune-speed på skrig og aggressiv vokal. Den fjerner den naturlige variation og friktion, der er selve pointen med en metalvokal.

### Den samlede vokalkæde i rækkefølge

1. Clip gain-automation af enkelte stavelser (før al processering)
2. High-pass filter og mudder-cut (300–600 Hz)
3. FET-kompressor (1176-type, 3–6 dB)
4. Optisk kompressor (LA-2A-type, 2–5 dB)
5. Saturation (på sporet eller som parallel-aux)
6. Boosts: 1,5–2,5 kHz, 3–5 kHz og high-shelf fra 8–10 kHz
7. De-esser
8. Sends: parallel crush-bus, slapback-delay og delverb

```figur
{
  "type": "chain",
  "title": "Den samlede vokalkæde til rock og metal",
  "steps": [
    {
      "label": "Clip gain",
      "detail": "Ret enkelte stavelser før al processering"
    },
    {
      "label": "High-pass + mudder-cut",
      "detail": "80–100 Hz (skrig 120–150 Hz), cut mellem 300 og 600 Hz"
    },
    {
      "label": "FET-kompressor",
      "detail": "1176-type, 3–6 dB af toppene"
    },
    {
      "label": "Optisk kompressor",
      "detail": "LA-2A-type, 2–5 dB kontinuerlig udjævning"
    },
    {
      "label": "Saturation",
      "detail": "På sporet eller som parallel-aux"
    },
    {
      "label": "Boosts",
      "detail": "1,5–2,5 kHz, 3–5 kHz og high-shelf fra 8–10 kHz"
    },
    {
      "label": "De-esser",
      "detail": "Efter kompression og saturation, s-lyde ved 5–8 kHz"
    },
    {
      "label": "Sends",
      "detail": "Crush-bus, slapback-delay og delverb"
    }
  ],
  "caption": "Oprydningen sidder før kompressorerne, så de ikke reagerer på rumlen og mudderet mellem 300 og 600 Hz. Boosts kommer efter, så de ikke skubber kompressorerne hårdere. FET-kompressoren tager 3–6 dB af toppene og den optiske 2–5 dB. De-esseren sidder bevidst sent, fordi saturation og kompression forstærker s-lydene omkring 5–8 kHz. En de-esser tidligt i kæden bliver overhalet af det, der kommer bagefter."
}
```

---

## 5. Rum uden mudder: Slapback, delverb og ducking

Rock- og metalvokal får dybde fra korte delays, ikke fra lange reverbs. Et stort hall- eller plade-reverb direkte på vokalen lægger et mudder-tæppe over guitarernes transienter og skubber sangeren langt tilbage i mixet, altså det modsatte af det, du vil.

### Asymmetrisk stereo-slapback

Lav et stereo-delay med 0% feedback, 100 ms på venstre side og 200–220 ms på højre. Læg returen lavt, omkring -18 til -22 dB. Du hører det knap som et ekko, men vokalen får bredde og tredimensionalitet uden at mudre midten til.

### Delverb: dybde bag guitarvæggen

Til rene ballade-passager eller episke skrig i omkvædet kan du lave et "delverb". Send vokalen til et mono-delay, og lad delayet føde en plade-reverb, der står 100% våd med en decay på 4–8 sekunder. Den tørre vokal bliver liggende tør og aggressiv i midten, mens halen lægger sig atmosfærisk bag guitarerne.

### Ducking af effekterne

Sæt en kompressor på delay- og reverb-returerne, og send den tørre vokal til dens sidechain. Så dykker effekterne 3–6 dB, mens der synges, og blomstrer op i pauserne. **Du får rummet, når der er plads til det, og en tør, fremtrædende vokal, når teksten skal frem.**

---

## 6. Niveau og automation: Balancer vokalen mod lilletrommen

Det sidste og vigtigste trin er at sætte vokalens niveau rigtigt, og her bruger jeg lilletrommen som anker. I moderne rock og metal er lilletrommen det dynamiske midtpunkt. Vokalen skal ligge en anelse foran lilletrommens smæld, mens guitarerne lægges ind under de to. Balancerer du i stedet vokalen mod en mur af guitarer, ender du næsten altid med en vokal, der enten drukner eller svæver.

Sådan gør jeg:

1. Træk vokalfaderen helt ned, og kør hele instrumentalmixet.
2. Skub langsomt vokalen op, indtil ordene bliver forståelige.
3. Sammenlign med lilletrommen: vokalen skal sidde lige foran smældet.
4. Tjek balancen i mono, og sammenlign med kommercielle referencenumre i genren, så center-kanalen ikke kollapser.

### Dubs og kor

- **Dubs:** Læg vokal-doubles cirka 6 dB under leadvokalen.
- **Korharmonier i omkvædet:** Pan de dybeste stemmer 100% til venstre og højre, og læg de lysere stemmer lidt smallere, omkring 70–85%. Det bygger en bred stereomur uden at fylde midten, hvor leadvokalen står.

```figur
{
  "type": "pan",
  "title": "Plads i midten: vers vs. omkvæd med kor",
  "source": "Eksempel-indstilling",
  "settings": [
    {
      "label": "Vers",
      "sources": [
        {
          "label": "Rytmeguitar V",
          "pan": -95,
          "width": 10
        },
        {
          "label": "Rytmeguitar H",
          "pan": 95,
          "width": 10
        },
        {
          "label": "Forvrænget bas",
          "pan": 0,
          "width": 10
        },
        {
          "label": "Leadvokal",
          "pan": 0,
          "tone": "ink"
        }
      ]
    },
    {
      "label": "Omkvæd med kor",
      "sources": [
        {
          "label": "Rytmeguitar V",
          "pan": -95,
          "width": 10
        },
        {
          "label": "Rytmeguitar H",
          "pan": 95,
          "width": 10
        },
        {
          "label": "Forvrænget bas",
          "pan": 0,
          "width": 10
        },
        {
          "label": "Dybe kor V",
          "pan": -100,
          "tone": "acc"
        },
        {
          "label": "Dybe kor H",
          "pan": 100,
          "tone": "acc"
        },
        {
          "label": "Lyse kor V",
          "pan": -80,
          "tone": "acc"
        },
        {
          "label": "Lyse kor H",
          "pan": 80,
          "tone": "acc"
        },
        {
          "label": "Leadvokal",
          "pan": 0,
          "tone": "ink"
        }
      ]
    }
  ],
  "caption": "Rytmeguitarerne ligger 90–100 % ude til siderne, så midten er fri til bassen og leadvokalen. I omkvædet panner du de dybeste korstemmer 100 % ud og de lysere stemmer smallere, omkring 70–85 %. Muren bliver bredere, men centeret tilhører stadig leadvokalen. Slå mono-tjekket til og hør, om vokalen stadig står foran, når alt lægges sammen i midten."
}
```

### Automation i to lag

Ret enkelte stavelser med clip gain, før signalet rammer kompressorerne, så de ikke skal arbejde hårdere på et enkelt råb. Faderautomation laver du til sidst, med hele mixet kørende, så vokalen følger sangens dynamik fra vers til omkvæd.

Vil du høre, hvordan jeres egne spor holder i et professionelt mix, før I selv kaster jer ud i det hele, så tilbyder jeg et gratis og uforpligtende test-mix af én sang.

---

## Opsummering: De 5 vigtigste greb til rockvokalen

1. **Ryd plads først:** Pan guitarerne 90–100% og skær 1,5–3 dB omkring 500–800 Hz og 2 kHz på guitarbussen. Skær også 2–3 dB omkring 400–500 Hz og 1,5–2,5 kHz i den forvrængede bas, eller brug sidechain dynamic EQ.
2. **Komprimer i to trin:** Først en 1176-type med 3–6 dB på toppene og derefter en LA-2A-type med 2–5 dB udjævning.
3. **Giv bid, scoop ikke:** Boost omkring 2 kHz og 3–5 kHz, tilføj saturation, og hold mellemtonen intakt.
4. **De-ess til sidst og i kontekst:** De-esseren skal sidde efter kompression og saturation og aldrig indstilles i solo.
5. **Lav rummet med delays, og balancer mod lilletrommen:** Brug en slapback på 100/200–220 ms, delverb og duckede effekter, og læg vokalen lige foran lilletrommens smæld.

Det er præcis den slags integrationsarbejde mellem vokal og instrumenter, jeg laver, når bands sender mig deres spor til [remote mixing](/remote-mixing).
