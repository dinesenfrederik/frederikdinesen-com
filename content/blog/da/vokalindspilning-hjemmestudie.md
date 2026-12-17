---
title: "Vokalindspilning i hjemmestudie: 7 trin til en rå rock- og metalvokal"
seoTitle: "Vokalindspilning i hjemmestudie: 7 trin til metalvokal"
description: "Sådan indspiller du rock- og metalvokal derhjemme: mikrofonvalg, akustik med det, du har, gain staging, medhør og hvordan du sender sporene til mix."
date: "2026-11-10"
updated: "2026-12-17"
author: "Frederik Dinesen"
pillar: "DIY Indspilning & Tracking"
alternateSlug: "home-studio-vocal-tracking"
faq:
  - question: "Hvilken mikrofon er bedst til rock- og metalvokal i et ubehandlet rum?"
    answer: "En dynamisk mikrofon som Shure SM7B, Electro-Voice RE20 eller en almindelig Shure SM58. Du kan synge helt tæt på dem uden at overstyre, og de har ikke den skarpe top, der får rummet til at stå frem på billige kondensatormikrofoner. Derfor får du mere stemme og mindre rum."
  - question: "Hvor højt skal jeg optage vokalen?"
    answer: "Optag i 24-bit og sigt efter peaks mellem -12 og -6 dBFS i de højeste skrig. Så er der god afstand til 0 dBFS, og støjen er stadig langt nede. Der er intet at vinde ved at optage tæt på 0 dBFS."
  - question: "Er et reflection filter nok til at dæmpe rummet?"
    answer: "Det hjælper lidt, men det vigtigste sted at dæmpe er bag sangeren. Mikrofonen er mest følsom forfra, og det er præcis dér, lyden fra væggen bag sangeren rammer den. Et par dyner eller flyttetæpper bag sangeren gør mere end et reflection filter bag mikrofonen."
  - question: "Skal jeg lægge kompressor eller EQ på vokalen, mens jeg optager?"
    answer: "Nej, optag vokalen ren. Kompression og EQ kan altid lægges på bagefter, men er det først optaget ind i sporet, kan det ikke fjernes igen. Brug gerne plugins på medhøret, så sangeren hører noget, der lyder godt, men optag selve sporet uden."
---


I rock og metal skal vokalen kunne høres gennem en væg af forvrængede guitarer, bas og trommer. Den skal være tæt og aggressiv uden at lyde hård, tynd eller mudret.

Når bands sender mig spor til mix, er det oftest vokalen, der afslører, at den er optaget derhjemme. Sjældent fordi mikrofonen er for billig. Næsten altid fordi rummet kan høres, eller fordi niveauet er skruet for højt. Begge dele kan du gøre noget ved uden at købe nyt udstyr.

Her er de 7 trin, jeg ville gå igennem, hvis jeg skulle optage en vokal i et almindeligt værelse.

---

## 1. Vælg en dynamisk mikrofon frem for en billig kondensatormikrofon

I et værelse med bare vægge, trægulv og vinduer er en billig stormembran-kondensatormikrofon sjældent det bedste valg. De fleste har en skarp top, der fremhæver rummets refleksioner, computerblæseren og hårde s-lyde, og man synger typisk længere væk fra dem.

En dynamisk mikrofon kan du synge helt tæt på uden at overstyre, og toppen er blødere. Så får du mere stemme og mindre rum med. Det er derfor, de bliver brugt så meget til rock- og metalvokal:

* **Shure SM7B:** Fokuseret mellemtone, tager meget lidt rum med og kan tåle meget lydtryk. Til gengæld skal den have meget gain.
* **Electro-Voice RE20:** Ændrer næsten ikke klang, når sangeren bevæger sig frem og tilbage. God til en sanger, der ikke står stille.
* **Shure SM58:** Billig og næsten umulig at slå i stykker. Med en god performance og den rigtige afstand kan den sagtens bruges til en rockvokal.

> **Om gain:** En SM7B skal bruge omkring +55 til +60 dB gain til almindelig sang (mindre, når der skriges). Hvis dit lydkort begynder at suse, når du skruer helt op, kan du sætte en inline-forforstærker som Cloudlifter CL-1 eller sE Dynamite ind mellem mikrofonen og lydkortet. Husk at slå 48V fantomfødning til på lydkortet, ellers virker den ikke.

```figur
{
  "type": "chain",
  "title": "SM7B med inline-forforstærker",
  "source": "Eksempel-opstilling",
  "steps": [
    {
      "label": "Shure SM7B",
      "detail": "Dynamisk, kræver +55 til +60 dB gain"
    },
    {
      "label": "Cloudlifter CL-1",
      "detail": "Eller sE Dynamite: inline-forforstærker"
    },
    {
      "label": "Lydkortets preamp",
      "detail": "Skal ikke selv levere al forstærkningen"
    },
    {
      "label": "DAW",
      "detail": "Optag i 24-bit"
    }
  ],
  "caption": "En SM7B skal bruge +55 til +60 dB gain. Suser lydkortet, når preampen skrues helt op, så sæt en Cloudlifter CL-1 eller sE Dynamite ind mellem mikrofonen og lydkortet (den skal have 48V fantomfødning). Den giver ekstra forstærkning før preampen, så preampen ikke skal køre i toppen af sit område."
}
```

---

## 2. Dæmp rummet bag sangeren, ikke bag mikrofonen

Mange køber et reflection filter og sætter det bag mikrofonen. Det hjælper lidt, men det rammer det forkerte sted.

En almindelig nyremikrofon (cardioid) opfanger mindst bagfra og mest forfra. Forsiden peger mod sangeren, og bag sangeren er der en væg. Lyden fra stemmen rammer væggen, kastes tilbage og går lige ind i mikrofonen fra den side, hvor den er mest følsom.

Sådan gør du i stedet:

1. Stil sangeren et stykke ude i rummet, ikke helt op ad en væg og ikke i et hjørne.
2. Hæng flyttetæpper eller tykke dyner **bag sangeren**, f.eks. over et par mikrofonstativer eller en dør.
3. Læg et tæppe på gulvet, hvis det er hårdt.

Det koster ingenting, og du kan høre forskellen med det samme: vokalen bliver tørrere og tættere, og den hule klang fra rummet forsvinder for det meste.

---

## 3. Mikrofonteknik og nærhedseffekt

På retningsbestemte mikrofoner får du mere bas, jo tættere munden er på kapslen. Det kaldes nærhedseffekten.

* **For tæt på (under 5 cm):** Vokalen bliver mudret i bunden og får hårde p- og b-lyde (plosiver).
* **For langt væk (over 25 cm):** Vokalen lyder tynd, og der kommer for meget rum med.
* **Et godt udgangspunkt:** 10–15 cm fra kapslen med et popfilter imellem.

Det gælder især kondensatormikrofoner. En SM7B eller SM58 kan du gå tættere på, fordi kapslen sidder et stykke inde bag skumhætten, og RE20 giver næsten ingen ekstra bas, når man kommer tæt på.

Lær sangeren at trække sig et par centimeter tilbage, når der skal råbes i omkvædet, og læne sig ind, når der synges blødt i verset. Så holder niveauet sig mere jævnt af sig selv.

```figur
{
  "type": "matrix",
  "title": "Afstand til mikrofonen: tre zoner",
  "columns": [
    "Under 5 cm",
    "10–15 cm",
    "Over 25 cm"
  ],
  "rows": [
    {
      "label": "Lyden",
      "cells": [
        "Mudret og uklar i bunden",
        "Et godt udgangspunkt",
        "Tynd, for meget rum"
      ]
    },
    {
      "label": "Pas på",
      "cells": [
        "Plosiver: p- og b-lyde",
        "Brug et popfilter",
        "Mere af rummets akustik"
      ]
    }
  ],
  "caption": "Under 5 cm giver nærhedseffekten for meget bund og plosiver, og over 25 cm bliver vokalen tynd og rummet kommer med. Hold dig på 10–15 cm med popfilter, og lad sangeren trække sig lidt tilbage i de hårde partier og læne sig ind i de bløde."
}
```

---

## 4. Gain staging i 24-bit: lad være med at jagte 0 dBFS

I 24-bit er støjen så langt nede, at du ikke behøver at optage så højt som muligt. Det var nødvendigt på bånd, hvor man skulle over båndsuset, men ikke længere.

Når du indstiller gain:
* **Peaks i de højeste skrig:** Hold dig mellem **-12 og -6 dBFS**. Det er det tal, din DAW's meter viser.
* **Middelniveau (RMS):** Så lander det typisk omkring **-24 til -18 dBFS**, afhængigt af hvor dynamisk vokalen er.

Hvis vokalen peaker over -3 dBFS, risikerer du, at det bedste take klipper ved 0 dBFS. Digital clipping kan ikke repareres i mixet, så det take er tabt.

```figur
{
  "type": "levels",
  "title": "Gain staging på vokalen i 24-bit",
  "unit": "dBFS",
  "source": "Artiklens anbefalinger",
  "scenarios": [
    {
      "label": "Niveauer",
      "items": [
        {
          "label": "Middelniveau (RMS), typisk",
          "value": -20
        },
        {
          "label": "Peaks, nedre grænse",
          "value": -12
        },
        {
          "label": "Peaks, øvre grænse",
          "value": -6
        },
        {
          "label": "Risiko for clipping",
          "value": -3,
          "tone": "rec"
        },
        {
          "label": "Digital clipping",
          "value": 0,
          "tone": "rec"
        }
      ]
    }
  ],
  "caption": "Sigt efter peaks mellem -12 og -6 dBFS i de hårdeste skrig. Så ligger middelniveauet typisk omkring -24 til -18 dBFS. Der er stadig god afstand til 0 dBFS. Går peaks over -3 dBFS, risikerer det mest intense take at klippe digitalt, og det kan ikke repareres i mixet."
}
```

---

## 5. Medhør og latency

En sanger, der føler sig godt tilpas, synger bedre. Hører sangeren sig selv med 15 millisekunders forsinkelse, fordi der ligger tunge plugins på sporet, går det ud over både pitch og timing.

* **Brug direct monitoring eller en lav buffer size:** Har dit lydkort direct monitoring, så slå det til, og slå medhøret gennem DAW'en fra på vokalsporet, så sangeren ikke hører sig selv to gange. Lytter I i stedet gennem DAW'en, så sæt buffer size til 64 eller 128 samples og slå tunge plugins fra, også på master-bussen.
* **Giv lidt rumklang på medhøret:** De fleste synger dårligere i helt tørre hovedtelefoner. Læg en let reverb på en send (100 % wet, hvis du bruger direct monitoring), så sangeren hører den, men optag den ikke.

---

## 6. Optag 3–5 takes og klip det bedste sammen

Prøv ikke at synge hele sangen i ét perfekt take. Rock- og metalvokal er fysisk krævende, så stemmen bliver hurtigt træt.

Arbejd i bidder:
1. Optag 3–5 hele takes af første vers.
2. Hold en kort pause med vand, og optag første omkvæd på samme måde.
3. Klip de bedste ord og fraser sammen fra de forskellige takes. Det kaldes et vocal comp.

Sæt korte crossfades (10–20 ms) mellem klippene, så du undgår klik.

---

## 7. Gør vokalsporene klar til mix

Skal sangen mixes af en anden, så tjek vokalsporene for det her, før du sender dem (resten af sporene gennemgår jeg i [tjeklisten til eksport af stems](/blog/eksport-stems-til-mix)):

* **Eksportér fra takt 1, slag 1 (0:00.000):** Alle vokalspor, dubs, kor og ad-libs skal starte samme sted, så de ligger rigtigt, når de lægges ind i mix-sessionen.
* **Slå alle plugins fra:** Ingen EQ, kompressor, auto-tune eller rumklang på de eksporterede WAV-filer. Mixeren skal bruge det rene signal for at kunne tilpasse vokalen til guitarerne og trommerne. Er der en effekt, der er en del af sangen, så send den som et ekstra spor.
* **Format:** Eksportér som **24-bit WAV** (eller 32-bit float) i projektets oprindelige samplingsfrekvens (f.eks. 44.1 kHz eller 48 kHz).
* **Navngiv logisk:** `Lead_Vox_Main.wav`, `Lead_Vox_Dub_L.wav`, `Lead_Vox_Dub_R.wav`, `Chorus_Backing_Vox_01.wav`.

---

## Hør jeres egne spor mixet

Har I allerede optaget, og vil I høre, hvordan sporene lyder mixet? Jeg laver et gratis test-mix af et udsnit af en af jeres sange, typisk et vers og et omkvæd. Det er helt uforpligtende. I sender de rå spor, og I hører fra mig inden for 3–4 hverdage.

Vil I hellere indspille vokalen i et studie, kan I booke en dag i mit [lydstudie i Aarhus](/indspilning-aarhus). Har I selv indspillet det hele, kan I læse om, [hvordan jeg mixer jeres spor online](/remote-mixing).
