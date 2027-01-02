---
title: "Lilletromme EQ i rock og metal: 4 frekvensområder til en professionel lyd"
seoTitle: "Lilletromme EQ i rock og metal: de 4 vigtigste frekvenser"
description: "Lilletromme EQ til rock og metal: de fire frekvensområder, der giver krop, smæld og bid gennem tunge guitarer, og hvad du gør, når hi-hatten sætter grænsen."
date: "2026-12-29"
updated: "2027-01-02"
author: "Frederik Dinesen"
pillar: "Mixing & Audio-tips"
alternateSlug: "snare-drum-eq-rock-metal"
faq:
  - question: "Hvilke frekvenser skal man booste og skære på en lilletromme i rock og metal?"
    answer: "Start med et high-pass filter omkring 80 Hz. Boost derefter omkring 8 kHz til seiding og smæld, omkring 200 Hz til krop og lidt omkring 2,5 kHz til bid gennem guitarerne. Lyder lilletrommen stadig bokset eller næset, så skær et par dB et sted mellem 600 og 900 Hz. Lav det hele i det fulde mix, ikke i solo."
  - question: "Hvor skal high-pass filteret sidde på en lilletromme?"
    answer: "På topmikrofonen typisk omkring 70–100 Hz, så du fjerner rumlen og stortrommen uden at røre lilletrommens grundtone, som ligger omkring 180–220 Hz. Går du op over 120–150 Hz, mister lilletrommen sin krop. Bundmikrofonen kan godt filtreres højere, omkring 150–250 Hz."
  - question: "Hvordan EQ'er man en lilletromme uden at booste hi-hatten?"
    answer: "Hi-hat bleed ligger i det samme område som lilletrommens smæld og seiding, cirka 3–8 kHz. Boost toppen, til du hører hi-hatten blive skarp, og træk så lidt tilbage. Sætter hi-hatten grænsen for tidligt, så brug en gate med filtreret sidechain, en multiband-expander, eller bland en ren lilletromme-sample ind til toppen."
  - question: "Skal EQ ligge før eller efter kompressoren på lilletrommen?"
    answer: "Begge dele bruges. Ligger EQ'en før, reagerer kompressoren mere på de områder, du har boostet, og tager mere af dem. Med en langsom attack slipper anslaget igennem, før kompressoren griber fat, og så får du et hårdere smæk. Ligger EQ'en efter, ændrer du klangen uden at ændre, hvor meget kompressoren arbejder. Mange laver de store greb før kompressoren og pudser toppen og den nederste mellemtone af bagefter."
  - question: "Hvorfor forsvinder lilletrommen, når guitarerne kommer ind?"
    answer: "Fordi forvrængede rytmeguitarer fylder de samme områder som lilletrommen, især 200–300 Hz og 2–3 kHz. Det er ofte bedre at skære 2–4 dB i guitarerne omkring 200–300 Hz og 1,5–3 dB omkring 2–3 kHz end at booste lilletrommen endnu mere."
---

I rock og metal skal lilletrommen kunne høres gennem en væg af nedstemte guitarer, bas og bækkener. Den skal have krop, smæld og bid, uden at lyde som en papkasse eller skære i ørerne.

Når bands sender mig multitracks, er lilletrommen tit EQ'et i solo: fyldig og pæn alene, men væk, så snart rytmeguitarerne kommer ind. Problemet er sjældent niveauet. Den er bare EQ'et til at lyde godt alene. Metoden herunder bygger på Jordan Valeriote fra Hardcore Music Studio, hvis online kurser jeg har taget flere af, og det er den, jeg selv tager udgangspunkt i, når jeg laver lilletromme EQ i rock og metal.

**Kort sagt:** En rock- eller metal-lilletromme har som regel kun brug for et high-pass filter omkring 80 Hz og fire EQ-områder: boost omkring 8 kHz til seiding og smæld, boost omkring 200 Hz til krop, et mindre boost omkring 2,5 kHz til bid gennem guitarerne og eventuelt et skær mellem 600 og 900 Hz, hvis den stadig lyder bokset. Lav det i det fulde mix, og bliver lilletrommen tynd, så tilføj mere ved 200 Hz i stedet for at tage toppen ned igen.

---

## Før du skruer: polaritet, snare-bus og high-pass

Før du rører EQ'en, skal lilletrommens mikrofoner arbejde sammen, og rumlen under den skal væk. Ellers kommer du til at EQ'e et faseproblem.

**Tjek polariteten.** Når stikken rammer, bevæger topskindet sig væk fra topmikrofonen, mens bundskindet bevæger sig hen mod bundmikrofonen. De to mikrofoner kan derfor arbejde mod hinanden.

1. Lyt til topmikrofonen sammen med overheads, og vælg den polaritet, der lyder fyldigst.
2. Slå bundmikrofonen til, og prøv at vende polariteten (Ø-knappen) på den. Vælg den indstilling, der giver mest krop og punch.
3. Lyt igen med hele trommesættet.

En lilletromme, der lyder tynd, fordi mikrofonerne udligner hinanden, kan ingen EQ redde.

**Send top og bund til en mono snare-bus.** Så EQ'er og komprimerer du lilletrommen som ét instrument, i stedet for at de to mikrofoner trækker i hver sin retning. Bundmikrofonen ligger typisk 10–15 dB under toppen og skal bare give lidt seiding.

**Sæt et high-pass filter (HPF) på topmikrofonen omkring 70–100 Hz.** Det fjerner rumlen og det meste af stortrommen fra lilletromme-sporet. Lilletrommens grundtone ligger højere, omkring 180–220 Hz, så den rører du ikke. Bundmikrofonen kan du filtrere højere, omkring 150–250 Hz.

Lad være med at gå op over 120–150 Hz på topmikrofonen. Så mister lilletrommen sin krop, og der er kun anslaget tilbage.

---

## Hvilke 4 EQ-områder bruger man på en rock- og metal-lilletromme?

De fire områder er seiding og smæld omkring 8 kHz, krop omkring 200 Hz, bid omkring 2,5 kHz og den boksede mellemtone mellem 600 og 900 Hz. Du booster de tre første og kigger først på mellemtonen til sidst. Det er den modsatte rækkefølge af de fleste snydeark, der får dig til at lede efter grimme frekvenser i solo. Men når toppen og kroppen er på plads, lyder mellemtonen ofte fin af sig selv.

Lav alle fire i det fulde mix, med guitarer, bas og bækkener tændt.

```figur
{
  "type": "eq",
  "title": "De fire EQ-områder på en rock- og metal-lilletromme",
  "source": "Eksempel-indstilling",
  "settings": [
    {
      "label": "Tre boost",
      "bands": [
        {
          "type": "highpass",
          "freq": 80,
          "q": 0.7
        },
        {
          "type": "peak",
          "freq": 200,
          "gain": 3,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 2500,
          "gain": 1.5,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 8000,
          "gain": 4,
          "q": 0.8
        }
      ]
    },
    {
      "label": "Med skær ved næset lyd",
      "bands": [
        {
          "type": "highpass",
          "freq": 80,
          "q": 0.7
        },
        {
          "type": "peak",
          "freq": 200,
          "gain": 3,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 750,
          "gain": -3,
          "q": 2.5
        },
        {
          "type": "peak",
          "freq": 2500,
          "gain": 1.5,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 8000,
          "gain": 4,
          "q": 0.8
        }
      ]
    }
  ],
  "marks": [
    {
      "freq": 200,
      "label": "Krop"
    },
    {
      "freq": 750,
      "label": "Næset"
    },
    {
      "freq": 2500,
      "label": "Bid"
    },
    {
      "freq": 8000,
      "label": "Seiding og smæld"
    }
  ],
  "caption": "High-pass omkring 80 Hz, så boost omkring 8 kHz til seiding og smæld, omkring 200 Hz til krop og lidt mindre omkring 2,5 kHz til bid. Skæret mellem 600 og 900 Hz kommer kun til, hvis lilletrommen stadig lyder næset. Læg mærke til, at boostet ved 2,5 kHz er det mindste af de tre."
}
```

### 1. Seiding og smæld: start med et boost omkring 8 kHz

Omkring 8 kHz sidder seidingen og det lyse smæld, der får lilletrommen til at stå frem. Start her, med en bred klokke eller en high shelf.

Vær ikke for forsigtig. I solo lyder et boost på et par dB hurtigt lyst, fordi hi-hatten også kommer frem, men i mixet er det ofte alt for lidt. Skru op, til det er tydeligt for meget, og træk så tilbage. **Det er hi-hatten, der sætter grænsen for, hvor meget du kan booste**, ikke lilletrommen. Det kommer jeg tilbage til.

### 2. Krop: boost omkring 200 Hz

Omkring 200 Hz sidder lilletrommens grundtone, og det er her, kroppen og tyngden kommer fra. På en almindelig 14" lilletromme ligger grundtonen typisk mellem 180 og 220 Hz: dybere stemt i klassisk rock og stoner, højere og strammere i metal og punk. Sweep et lille boost mellem 180 og 220 Hz, og stop dér, hvor lilletrommen lyder tungest.

8 kHz og 200 Hz hænger sammen. Når du har boostet toppen, kan lilletrommen lyde tynd. **Så skal du tilføje mere ved 200 Hz i stedet for at skrue ned for 8 kHz.** Med de to boost er du som regel det meste af vejen til en færdig lilletromme.

> **Pro tip:** Hvis dit boost ved 200 Hz også trækker 300–400 Hz med op, så lilletrommen bliver mudret, så prøv en low shelf med høj Q (resonans) i stedet for en klokke. Nolly Getgood bruger det trick: shelfen laver en lille top lige omkring grundtonen og et lille dyk lige over den. Så får du kroppen uden mudderet.

### 3. Bid: et mindre boost omkring 2,5 kHz

Omkring 2,5 kHz ligger den mellemtone, der får lilletrommen til at stikke igennem forvrængede guitarer, og som gør, at den stadig kan høres i telefonhøjttalere og billige earbuds, hvor bunden og den yderste top forsvinder. Boost lidt her, mindre end ved 8 kHz og 200 Hz.

Øret er meget følsomt i det her område, så for meget gør lilletrommen hård og trættende. Er lilletrommen allerede lys, så prøv 4–5 kHz i stedet. Der får du et skarpere stikanslag frem for det mere grove bid ved 2,5–3 kHz. Hvad der virker bedst, afhænger af, hvor dine guitarer ligger.

### 4. Bokset og næset: skær mellem 600 og 900 Hz, kun hvis det er nødvendigt

Først når de tre boost er på plads, lytter du efter mellemtonen. Lyder lilletrommen stadig næset, eller som om den ringer, så skær et par dB et sted mellem 600 og 900 Hz. Tit er det slet ikke nødvendigt.

Det er to forskellige problemer, du lytter efter:
* **Papkasselyd:** Hul og kedelig. Den sidder typisk lavere, omkring 300–500 Hz. Skær 2–5 dB.
* **Næset lyd og ringen:** Den sidder højere, cirka fra 600 Hz og op mod 1,2 kHz. Skær 2–4 dB med en smal klokke, eller brug en dynamisk EQ, hvis det kun er visse slag, der ringer.

Lad være med at skære dybe hak på -10 dB i mellemtonen. Det lyder rent i solo, men i mixet lyder lilletrommen tynd og hul, som plastik.

---

## Snydeark: lilletromme EQ i rock og metal

Her er hele metoden samlet. Brug den som udgangspunkt, og juster efter lilletrommen og mixet.

* **HPF på topmikrofonen, 70–100 Hz:** Fjerner rumlen og stortrommen. Pas på: over 120–150 Hz mister du kroppen.
* **8 kHz, boost:** Seiding og smæld. Start her, og skru op, til hi-hatten bliver skarp. Pas på: hi-hat bleed.
* **180–220 Hz, boost:** Krop og grundtone. Tilføj mere, hvis 8 kHz gør lilletrommen tynd. Pas på: mudder ved 300–400 Hz.
* **2,5 kHz, mindre boost:** Bid gennem guitarerne og små højttalere. Prøv 4–5 kHz på en lys lilletromme. Pas på: for meget lyder hårdt.
* **600–900 Hz, skær et par dB (kun hvis nødvendigt):** Næset lyd og ringen. Papkasselyd sidder lavere, ved 300–500 Hz. Pas på: dybe hak gør den hul.
* **HPF på bundmikrofonen, 150–250 Hz:** Holder bundmikrofonen til seidingen. Læg den 10–15 dB under toppen.

---

## Hvordan EQ'er man en lilletromme med meget hi-hat bleed?

Boost toppen, til hi-hatten bliver skarp, træk lidt tilbage, og fjern så overhøret mellem slagene med en gate, en expander eller en sample. Hi-hat bleed (overhør fra hi-hatten i lilletrommens topmikrofon) ligger i det samme område som lilletrommens smæld og seiding, cirka 3–8 kHz, så når du booster 8 kHz, booster du også hi-hatten.

At skære toppen væk med et low-pass filter er den forkerte løsning. Så dør lilletrommen. Prøv i stedet, i den her rækkefølge:

1. **En gate med filtreret sidechain:** Sæt gaten på topmikrofonen, og filtrer det signal, gaten lytter på (sidechain), så det kun indeholder lilletrommens område: high-pass over ca. 100 Hz og low-pass under ca. 3–4 kHz. Så åbner hi-hatten ikke gaten, og hi-hatten mellem slagene forsvinder.
2. **En multiband-expander i 3–8 kHz:** Den dæmper toppen mellem slagene og åbner op igen, når lilletrommen rammer. En almindelig dynamisk EQ gør det modsatte: den dæmper, når signalet er højt, altså selve lilletromme-slaget. Kan din dynamiske EQ køre som expander, virker den også.
3. **Bland en sample ind til toppen:** Hvis overhøret stadig sætter grænsen, så læg én ren lilletromme-sample under, og lad den stå for det meste af toppen. Hold dig til én sample, der passer til lilletrommen. Flere samples oven i hinanden giver en mudret og kunstig lyd.

---

## Skal EQ ligge før eller efter kompressoren?

Begge dele bruges af professionelle: EQ før kompressoren ændrer, hvad kompressoren reagerer på, mens EQ efter kun ændrer klangen.

* **EQ før kompressoren:** Kompressoren reagerer mere på de områder, du har boostet, især 200 Hz og 8 kHz, og tager mere af dem. Med en langsom attack slipper det boostede anslag igennem, før kompressoren griber fat i resten af slaget, og så får du et hårdere og mere aggressivt smæk. Sådan gør Jordan Valeriote: gate, EQ i kanalstrip-stil og så kompressor.
* **EQ efter kompressoren:** Du ændrer klangen uden at ændre, hvor meget kompressoren arbejder.

Mange gør begge dele: de store greb før kompressoren, og en EQ bagefter, der rydder lidt op i den nederste mellemtone og pudser toppen af.

```figur
{
  "type": "chain",
  "title": "En typisk kæde til lilletrommen",
  "source": "Eksempel-opstilling",
  "steps": [
    {
      "label": "Gate",
      "detail": "Sidechain filtreret: high-pass 100 Hz, low-pass 3–4 kHz"
    },
    {
      "label": "EQ (de store greb)",
      "detail": "8 kHz, 200 Hz og 2,5 kHz"
    },
    {
      "label": "Kompressor",
      "detail": "Langsom attack, så anslaget slipper igennem"
    },
    {
      "label": "EQ (oprydning)",
      "detail": "Nederste mellemtone og toppen"
    },
    {
      "label": "Clipper",
      "detail": "Tager de skarpeste spidser"
    }
  ],
  "caption": "Gaten lytter kun på lilletrommens område (high-pass ved ca. 100 Hz og low-pass ved ca. 3–4 kHz), så hi-hatten ikke åbner den. De store EQ-greb ligger før kompressoren, og med en langsom attack slipper anslaget igennem. EQ'en efter pudser af, og clipperen tager de skarpeste spidser, så du ikke behøver at booste 10 kHz og opefter."
}
```

**Prøv saturation eller en clipper, før du booster mere top.** Hvis lilletrommen ikke kan komme højt nok op, uden at transienterne (de skarpe spidser i anslaget) æder dit headroom, så læg en clipper efter EQ og kompressor, der tager de skarpeste spidser. Så kan lilletrommen ligge højere mod de komprimerede guitarer, uden at du skal booste 10 kHz og opefter, til den bliver skarp.

---

## Hvorfor forsvinder lilletrommen, når guitarerne kommer ind?

Fordi forvrængede rytmeguitarer fylder de samme frekvenser som lilletrommen. Guitarerne bygger op omkring 200–300 Hz, hvor lilletrommens krop sidder, og deres bid ligger omkring 2–3 kHz, samme sted som lilletrommens bid.

```figur
{
  "type": "bands",
  "title": "Hvor lilletrommen støder ind i guitarer og hi-hat",
  "source": "Typiske områder fra artiklen",
  "rows": [
    {
      "label": "Lilletromme",
      "ranges": [
        {
          "from": 180,
          "to": 220,
          "label": "Krop"
        },
        {
          "from": 2000,
          "to": 3000,
          "label": "Bid"
        },
        {
          "from": 3000,
          "to": 8000,
          "label": "Smæld og seiding"
        }
      ]
    },
    {
      "label": "Rytmeguitarer",
      "ranges": [
        {
          "from": 200,
          "to": 300,
          "label": "Opbygning",
          "tone": "rec"
        },
        {
          "from": 2000,
          "to": 3000,
          "label": "Bid",
          "tone": "rec"
        }
      ]
    },
    {
      "label": "Hi-hat bleed",
      "ranges": [
        {
          "from": 3000,
          "to": 8000,
          "label": "Overhør",
          "tone": "rec"
        }
      ]
    }
  ],
  "caption": "Lilletrommens krop ligger omkring 180–220 Hz, lige der hvor rytmeguitarerne bygger op ved 200–300 Hz, og guitarernes bid ved 2–3 kHz ligger samme sted som lilletrommens. Hi-hat bleed fylder 3–8 kHz oven i smæld og seiding. Skær 2–4 dB i guitarerne ved 200–300 Hz og 1,5–3 dB ved 2–3 kHz, før du booster lilletrommen mere."
}
```

Booster du bare lilletrommen mere, ender den med at lyde hård, og den kommer stadig ikke rigtigt frem. Lav i stedet plads i guitarerne:

* **Skær 2–4 dB omkring 200–300 Hz på rytmeguitarerne.** Så får lilletrommens krop plads, og guitarerne bliver ofte mindre mudrede af det. Har du generelt problemer med bunden, så læs min guide til at [fikse en mudret bund i et metalmix](/blog/fix-mudret-low-end-metal-mix).
* **Skær 1,5–3 dB omkring 2–3 kHz på guitarbussen**, enten statisk eller med en dynamisk EQ, der styres af lilletrommen (sidechain) og kun dykker, når lilletrommen rammer. Så får lilletrommen plads til at skære igennem.

Det samme gælder vokalen, der kæmper om det samme område. Det gennemgår jeg i [vokal EQ i rock og metal](/blog/vokal-eq-rock-metal).

**Nogle gange er problemet slet ikke EQ.** En dårligt stemt lilletromme, ujævne rimshots, hvor hvert slag lyder forskelligt, eller mikrofoner i modfase kan ingen EQ redde. Så handler det om optagelsen. Er du i tvivl, om det er optagelsen eller mixet, der holder lilletrommen tilbage, kan du sende sporene til et gratis og uforpligtende test-mix. Så hører du, hvad der ligger i jeres råspor. Læs mere om, [hvordan jeg mixer jeres sange online](/remote-mixing).

---

## De vigtigste greb

1. Tjek polariteten, send top og bund til en snare-bus, og sæt HPF omkring 80 Hz på topmikrofonen.
2. EQ lilletrommen i det fulde mix, aldrig i solo.
3. Boost 8 kHz først, så meget hi-hatten tillader, og 200 Hz bagefter. Bliver lilletrommen tynd, så tilføj krop i stedet for at fjerne top.
4. Giv lidt bid ved 2,5 kHz, og skær kun i 600–900 Hz, hvis lilletrommen stadig lyder næset.
5. Drukner lilletrommen stadig, så lav plads i guitarerne ved 200–300 Hz og 2–3 kHz, før du booster mere.
