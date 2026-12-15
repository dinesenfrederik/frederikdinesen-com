---
title: 'Eksport af stems til mix: tjeklisten til rock- og metalbands'
seoTitle: 'Eksport af stems til mix: tjekliste til bands'
description: >-
  Undgå de klassiske fejl ved eksport af stems til mix. Trin-for-trin tjekliste
  til Logic, Reaper, Cubase og Pro Tools – plus DI-spor, tempo map og
  navngivning.
date: "2026-12-03"
updated: "2026-12-14"
author: Frederik Dinesen
pillar: DIY Indspilning & Tracking
alternateSlug: export-stems-for-mixing
faq:
  - question: Skal jeg eksportere stems med eller uden effekter til mix?
    answer: >-
      Eksportér som udgangspunkt uden generiske mix-effekter som kompressor,
      korrigerende EQ og alt på master-bussen. Effekter, der er en bevidst del
      af lyden, fx en amp-sim, en tung flanger eller et lo-fi-filter, må gerne
      printes, så længe du også sender det rene signal eller DI-sporet med.
      Reverb og delay sendes bedst som separate, 100 % våde spor ved siden af
      det tørre spor.
  - question: Hvad er forskellen på stems og multitracks?
    answer: >-
      Multitracks er hvert enkelt instrument eller hver mikrofon som sin egen
      fil, fx Kick In, Snare Top og Bass DI. Stems er stereo-submixes, hvor
      flere spor er lagt sammen med processing, fx alle trommer eller alle
      guitarer på ét stereospor. En mix engineer har brug for multitracks, mens
      stems primært bruges til stem-mastering, live backing tracks og sync.
  - question: 'Skal jeg normalisere mine spor, før jeg sender dem til en mix engineer?'
    answer: >-
      Nej. Normalisering skal altid være slået fra ved eksport, fordi den hæver
      hvert spor individuelt, ødelægger den indbyrdes balance og løfter
      støjgulvet. I Logic Pro kan du højst vælge Overload Protection Only. Sigt
      i stedet efter peaks omkring -12 til -6 dBFS og aldrig over -3 dBFS.
  - question: Hvilken bit-dybde og samplerate skal jeg eksportere stems i?
    answer: >-
      Eksportér i sessionens egen bit-dybde, typisk 24-bit eller 32-bit float,
      og aldrig ned til 16-bit. Behold også sessionens samplerate, typisk 44,1
      eller 48 kHz, så du undgår artefakter fra samplerate-konvertering.
      Filformatet skal være ukomprimeret WAV eller AIFF, aldrig MP3 eller AAC.
  - question: 'Skal jeg sende guitar-DI, hvis jeg er glad for min amp-sim-lyd?'
    answer: >-
      Ja. Send amp-sim-printet som reference og det rene DI-spor ved siden af,
      navngivet som et par. DI-sporet gør det muligt at re-ampe, rette fase
      eller fjerne fizz i mixet, hvis den printede tone ikke sidder sammen med
      resten af produktionen.
---

Eksport af stems til mix lyder som det mindst rock'n'roll-agtige trin i hele produktionen. Sangene er skrevet, trommerne sidder, guitarerne er skarpt indspillet, og nu skal filerne bare ud af DAW'en (dit lydprogram) og over til mixeren. Alligevel er det præcis her, mange hurtigt springer over vigtige praktiske elementer.

Når bands sender mig multitracks til mix, bruger jeg sommetider ekstra tid på oprydning og tid på at finde ud af hvad der er hvad. Det kan være spor, der starter forskellige steder, en limiter, der stadig sidder på master, trommer bouncet til ét stereospor - bare for at komme med et par eksempler. Hver fejl koster tid og en ny runde mails, og i værste fald ender du med en sang, der ikke kan mixes ordentligt.

Kort sagt skal du eksportere multitracks: ét instrument eller én mikrofon pr. fil, som ukomprimerede WAV-filer i sessionens egen bit-dybde og samplerate (typisk 24-bit eller 32-bit float ved 44,1 eller 48 kHz). Alle filer skal starte fra takt 1, slag 1, normalisering skal være slået fra, og der må ikke ligge en limiter på master. Til rock og metal er det desuden en fordel at sende rene DI-spor til guitar og bas samt en MIDI-fil med projektets tempo map.

Herunder får du hele tjeklisten, fra oprydning i sessionen til de præcise eksportindstillinger i Logic, Reaper, Cubase, Pro Tools og FL Studio. Men principperne går igen i alle DAW-programmer. 

---

## 1. Stems eller multitracks: Hvad skal din mix engineer have?

En mix engineer skal have multitracks, ikke stems. De to ord bliver blandet sammen hele tiden, men de dækker over to helt forskellige ting:

* **Multitracks:** Hvert enkelt lydelement som sin egen fil, fx `Kick In`, `Kick Out`, `Snare Top`, `Lead Gtr L` og `Bass DI`. Det er råmaterialet til et mix.
* **Stems:** Stereo-submixes, hvor flere relaterede spor er lagt sammen med processing, fx "alle trommer", "alle guitarer" eller "alle vokaler". Stems bruges primært til stem-mastering, live backing tracks og sync til TV og film.

```figur
{
  "type": "matrix",
  "title": "Multitracks vs. stems",
  "columns": [
    "Multitracks",
    "Stems"
  ],
  "rows": [
    {
      "label": "Hvad er det?",
      "cells": [
        "Ét instrument eller én mikrofon pr. fil",
        "Flere spor summeret til stereo"
      ]
    },
    {
      "label": "Eksempel",
      "cells": [
        "Kick In, Snare Top, Bass DI",
        "Alle trommer på ét stereospor"
      ]
    },
    {
      "label": "Processing",
      "cells": [
        "Råmateriale uden mix-processing",
        "Lagt sammen med processing"
      ]
    },
    {
      "label": "Kan kicken EQ'es alene?",
      "cells": [
        "Ja",
        "Nej, snare og overheads rammes også"
      ]
    },
    {
      "label": "Bruges til",
      "cells": [
        "Mix",
        "Stem-mastering, backing tracks og sync"
      ]
    }
  ],
  "highlight": 0,
  "caption": "Til mix skal du sende multitracks: ét instrument eller én mikrofon pr. fil, fx Kick In, Snare Top og Bass DI. Stems er stereo-submixes med processing, og når alle trommer ligger på ét stereospor, kan kicken ikke EQ'es uden at ramme snare, overheads og rum. Stems hører til stem-mastering, live backing tracks og sync."
}
```

Problemet med stems til mix er enkelt. Hvis alle trommer er summeret til ét stereospor, kan jeg ikke EQ'e kicken uden også at ramme snaren, overheads og rummet. Jeg kan ikke stramme bunden i kicken, give snaren mere krop eller tæmme bækkenerne hver for sig, og det er netop de greb, der får en metalproduktion til at slå igennem.

I daglig tale bruger musikere ofte "stems" om begge dele, og det er helt fint. **Sørg bare for, at det, du sender til mix, er multitracks: ét instrument eller én mikrofon pr. fil.**

---

## 2. Klargøring af tracks til mixing: Ryd op før eksport

Klargøring af tracks til mixing starter med en kopi af projektet og slutter med kontrol af niveauerne. Gør det i denne rækkefølge:

1. **Gem en kopi af sessionen.** Brug "Save As", en ny version eller et Project Alternative i Logic. Nogle af de næste trin (konsolidering og sletning) er destruktive, og du skal altid kunne gå tilbage til originalen.
2. **Konsolidér edits, fades og clip gain.** Alle klip skal sidde, hvor de skal. Sæt korte fades (5–10 ms) på hvert eneste klip og hver klipning, så du undgår digitale klik og pops. I en metalsession med 40+ spor bliver ét glemt klik til fyrre.
3. **Ryd op i støj.** Fjern count-ins, host, snak mellem takes og uønsket bleed (lyd fra andre instrumenter, der siver ind) i vokalsporene. Brug gerne Strip Silence eller en lignende funktion, men lad vejrtrækninger og naturlige udklingninger blive. Har du comp'et vokalen efter metoden i [guiden til vokalindspilning i hjemmestudie](/blog/vokalindspilning-hjemmestudie), så tjek at alle crossfades mellem klippene er med i det konsoliderede spor.
4. **Tjek gain staging.** Mål peaks pre-fader. Sigt efter **-12 til -6 dBFS**, og lad ingen spor ramme over **-3 dBFS**. Er et spor for varmt, så sænk det med clip gain på selve lydklippet.
5. **Tjek mute og solo.** Slå solo fra overalt, og slet de spor, der er mutede, fordi de ikke skal bruges. Et muted spor bliver ofte eksporteret som en tom fil, som mixeren så skal gætte sig til.

```figur
{
  "type": "levels",
  "title": "Peak-niveauer før eksport",
  "unit": "dBFS",
  "source": "Artiklens anbefaling",
  "scenarios": [
    {
      "label": "Peaks pre-fader",
      "items": [
        {
          "label": "Sigt efter: nederst",
          "value": -12,
          "tone": "acc"
        },
        {
          "label": "Sigt efter: øverst",
          "value": -6,
          "tone": "acc"
        },
        {
          "label": "Aldrig over",
          "value": -3,
          "tone": "rec"
        }
      ]
    }
  ],
  "caption": "Mål peaks pre-fader, og læg dem mellem -12 og -6 dBFS. Intet spor må ramme over -3 dBFS. Er et spor for varmt, sænker du det med clip gain på selve lydklippet, ikke med faderen, og normalisering bruges aldrig til at rette det."
}
```

Faders og panorering er et punkt, hvor engineers er uenige. Nogle vil have alle faders på 0 dB og alt centreret, så de kan bygge balancen fra bunden. Andre vil gerne have jeres kreative automation med, hvis I har brugt timer på en vokal, der bevæger sig, eller en synth, der panorerer rundt. En god mellemvej er at printe den kreative panorering og vokalautomation, men nulstille de faders, der kun var korrigerende i dit rough mix (dit grove arbejdsmix). Spørg din mix engineer, hvis du er i tvivl.

---

## 3. Plugins: Hvad skal printes, og hvad skal fjernes?

Plugins, der er en del af sangens identitet, skal printes, mens generisk mix-processing skal slås fra. Reglen er enkel, men det er her, flest bands er i tvivl.

**Print (behold):**

* Guitar- og bastoner fra amp-sims, altid sammen med DI-sporet (se næste afsnit)
* Lyddesign-effekter, der er en del af arrangementet: chorus, en tung flanger, filtrerede eller lo-fi-passager, en radiovokal i intro

**Fjern (bypass):**

* Generisk mix-kompression og korrigerende EQ på kanalerne
* Alt på master-bussen: limiters, clippers og maximizers
* Reverb og delay direkte på de tørre spor, medmindre det er en bevidst effekt

Brug to-sæt-reglen til vokaler og effekter. Eksportér det tørre spor som hovedfil, og eksportér den særlige reverb eller det delay-throw i slutningen af omkvædet som et separat, 100 % vådt spor fra aux-returen. Så kan jeg bruge jeres idé og stadig styre den i mixet.

Master-bussen er det sted, hvor flest eksporter går galt. **Limiters, clippers og maximizers på master skal altid være slået fra, når du eksporterer multitracks.** Har du mixet hele projektet gennem en diskret bus-kompressor eller en master-EQ, så slå den også fra ved eksporten af multitracks, og læg i stedet hele kæden på din rough mix-reference. Så kan jeg høre den balance, I har vænnet jer til, uden at kompressionen er bagt ind i hvert enkelt spor. Loudness hører til i masteringen, ikke i dine eksporterede filer, og [her kan du læse, hvorfor -14 LUFS ikke er det mål, man skal gå efter](/blog/mastering-loudness-spotify).

Vokal-tuning er også et valg. Nogle mixere vil have helt rå, utunede takes. Mange moderne metal-mixere foretrækker, at bandet committer pitch-korrektionen, hvis den er lavet omhyggeligt. Det sikreste er at sende to mapper: `Vox_Tuned` og `Vox_Dry_Untuned`.

> **Pro tip:** I Logic fjerner "Bypass Effect Plug-ins" i eksportdialogen alle plugins på én gang, også dine amp-sims. Slå hellere de generiske mix-plugins fra manuelt, kanal for kanal, så de toner, du vil beholde, kommer med.

---

## 4. Rock og metal: DI-spor, trommesamplere og tempo map

Tunge produktioner har tre krav, som de fleste generiske eksportguides springer over: rene DI-spor, opsplittede virtuelle trommer og en MIDI-fil med tempo map.

### Guitar- og bas-DI

DI-sporet (det rene, ubehandlede signal direkte fra instrumentet) skal altid med, også selvom du elsker din amp-sim-tone. Med DI'en kan jeg re-ampe (sende det rene signal gennem en ny forstærker eller amp-sim), rette faseproblemer mellem dobbelte guitarer og fjerne fizz, hvis den printede high-gain-tone ikke sidder i mixet. Uden DI er jeg låst til den tone, der blev printet.

**Amp og DI hører sammen som et par, og de skal navngives, så det er tydeligt:**

* `12_Rhythm_Gtr_L_Amp.wav`
* `13_Rhythm_Gtr_L_DI.wav`

Det samme gælder bassen. Har du splittet bassen op i flere kanaler, fx en ren bund og en forvrænget top, så send hver kanal plus den rene DI.

### Virtuelle trommer (MIDI til multitrack)

Programmerede trommer fra Superior Drummer, GetGood Drums (GGD) eller EZdrummer skal eksporteres som separate spor, ikke som ét stereospor fra samplerens output. Send sampleren til multi-out, så hver mikrofon får sin egen kanal i DAW'en:

* Kick In og Kick Out
* Snare Top og Snare Bottom
* Hver tom for sig
* Hi-hat
* Overheads og room (i stereo)
* Eventuelle bleed-kanaler

Slå de indbyggede mix-effekter i samplerens mixer fra, medmindre de er en bevidst del af lyden. Send også selve trommernes MIDI-fil, som den blev spillet eller humaniseret, så jeg kan udskifte eller supplere samples i mixet.

### Tempo map

Eksportér altid en MIDI-fil med projektets tempo map (tempo- og taktartsændringer gennem hele sangen). Det er afgørende for prog, djent og alle sange med taktskift eller tempovariationer, fordi jeg skal bruge det til at aligne gridet i min session og til tempo-synkroniserede delays. Lav en MIDI-fil, der starter på takt 1 og løber til slutningen af sangen. En standard-MIDI-fil indeholder projektets tempo og taktart, så den kan importeres direkte. Kalder du den `Tempo_Map.mid`, er der ingen tvivl om, hvad den er.

---

## 5. Eksport af stems til mix: Indstillingerne der altid gælder

Uanset DAW gælder de samme eksportindstillinger. Tjek dem én gang og gem dem som en preset:

* **Format:** Ukomprimeret WAV. Aldrig MP3, AAC eller andre komprimerede formater.
* **Bit-dybde:** Sessionens egen, dvs. 24-bit eller 32-bit float. 32-bit float forhindrer digital clipping i filen, selv hvis signalet internt går over 0 dBFS. Konvertér aldrig ned til 16-bit.
* **Samplerate:** Sessionens egen, typisk 44,1 kHz eller 48 kHz (88,2 eller 96 kHz, hvis det er indspillet sådan). Konvertér ikke op eller ned, fordi samplerate-konvertering introducerer artefakter.
* **Dither:** Slået fra.
* **Normalisering:** Slået fra. I Logic kan du højst vælge "Overload Protection Only".
* **Start og slut:** Alle spor starter på takt 1, slag 1 (00:00:00:00) og kører helt til efter den sidste reverb-hale.
* **Mono:** Kick, snare, toms, bas-DI, lead vokal og guitarlyde uden stereoeffekter.
* **Stereo (interleaved):** Overheads, room, stereo-mikrofonerede kilder og synth pads.
* **Master-bus:** Limiter, clipper og maximizer slået fra.

**Normalisering er den mest lumske fejl på listen, fordi den hæver hvert spor individuelt.** Et stille shaker-spor bliver pustet op til fuldt niveau, støjgulvet løftes, og hele den indbyrdes balance, du har bygget, forsvinder.

Mono og stereo betyder mere, end man skulle tro. Eksporterer du en mono-kick som et stereospor, fylder filen dobbelt så meget, og den kan give panoreringsproblemer i min DAW, hvor den pludselig opfører sig som en stereokilde.

---

## 6. DAW for DAW: Logic, Reaper, Cubase, Pro Tools og FL Studio

Eksportfunktionen hedder noget forskelligt i hvert program, men målet er det samme: én fil pr. spor, alle fra takt 1, med indstillingerne fra afsnit 5.

```figur
{
  "type": "matrix",
  "title": "Eksport af multitracks i fem DAW'er",
  "columns": [
    "Logic Pro",
    "Reaper",
    "Cubase Pro",
    "Pro Tools",
    "FL Studio"
  ],
  "rows": [
    {
      "label": "Eksportfunktion",
      "cells": [
        "File > Export > All Tracks as Audio Files",
        "File > Render",
        "File > Export > Audio Mixdown",
        "Export Clips as Files",
        "File > Export > Wave file"
      ]
    },
    {
      "label": "Én fil pr. spor",
      "cells": [
        "One File per Channel Strip",
        "Source: Selected tracks (stems)",
        "Multiple (Channel Batch Export)",
        "Consolidate Clip på alle spor",
        "Split mixer tracks"
      ]
    },
    {
      "label": "Haler med",
      "cells": [
        "Include Audio Tail",
        "Bounds til efter sidste hale",
        "Højre locator efter sidste hale",
        "Markér til efter sidste hale",
        "Leave remainder"
      ]
    },
    {
      "label": "Særligt at huske",
      "cells": [
        "Normalize: Off",
        "Mono media til mono-filer",
        "Bypass generiske plugins først",
        "Track Commit før konsolidering",
        "Slå limiter på master fra"
      ]
    }
  ],
  "caption": "Målet er det samme i alle fem programmer: én fil pr. spor, alle fra takt 1 og helt til efter den sidste hale. Læg mærke til de programspecifikke fælder: Normalize skal stå på Off i Logic, Reaper skal rendere Selected tracks (stems) og ikke via master, Pro Tools kræver Track Commit før Consolidate Clip, fordi konsolidering ignorerer plugins, og FL Studio-skabeloner har ofte en limiter på master."
}
```

### Logic Pro

1. Vælg **File > Export > All Tracks as Audio Files**.
2. Sæt formatet til WAVE og bit-dybden til projektets egen.
3. Ved **Multi-output Software Instruments** vælger du **One File per Channel Strip**, så dine multi-out-trommer bliver til separate filer.
4. Slå **Include Audio Tail** til, så reverb- og delay-haler ikke bliver klippet af.
5. Sæt **Normalize** til **Off** (eller højst Overload Protection Only).
6. Brug kun **Bypass Effect Plug-ins**, hvis du ikke har amp-sims eller effekter, der skal printes.

### Reaper

1. Vælg **File > Render**.
2. Sæt **Source** til **Selected tracks (stems)**, ikke "via master", så master-bussen ikke kommer med i hvert spor.
3. Sæt **Bounds** til **Entire project** eller en **Time selection** fra takt 1 til efter den sidste hale.
4. Brug wildcards i filnavnet, fx `$tracknumber_$track`, så filerne automatisk får nummer og spornavn.
5. Vælg WAV, projektets bit-dybde (24 bit PCM eller 32 bit FP) og projektets samplerate.
6. Slå **Tracks with only mono media to mono files** til, og hold normalisering og dither slået fra.

### Cubase Pro

1. Sæt venstre locator på takt 1 og højre locator efter den sidste reverb-hale.
2. Vælg **File > Export > Audio Mixdown**.
3. Vælg flere kanaler på én gang med **Multiple** (Channel Batch Export i ældre versioner).
4. Vælg, om inserts og channel strip skal med. Bypass de generiske mix-plugins på kanalerne først, så kun amp-sims og bevidste effekter bliver printet.
5. Vælg Wave, projektets bit-dybde og projektets samplerate.

### Pro Tools

1. Har du amp-sims eller effekter, der skal printes, så brug **Track Commit** på de spor først.
2. Vælg alle spor fra sessionens start (00:00:00:00) til efter den sidste hale.
3. Vælg **Edit > Consolidate Clip**, så hvert spor bliver til én sammenhængende fil fra samme startpunkt.
4. Markér de konsoliderede klip i Clip List, og vælg **Export Clips as Files** (Shift+Cmd+K).
5. Vælg WAV, sessionens bit-dybde og samplerate, og vælg mono til mono-spor og interleaved til stereospor.

Bemærk, at konsolidering kun tager det rå lydmateriale med og ignorerer plugins. Derfor er Track Commit-trinnet vigtigt.

### FL Studio

1. Rut hvert instrument og hvert lydspor til sin egen mixer-insert.
2. Tjek master-kanalen. Mange skabeloner har en limiter liggende der, og den skal slås fra.
3. Vælg **File > Export > Wave file**, og sæt mode til hele sangen.
4. Slå **Split mixer tracks** til, så hver insert bliver eksporteret som sin egen fil.
5. Vælg 24-bit eller 32-bit float, og lad halen være med (Leave remainder), så udklingninger ikke klippes af.

---

## 7. Navngivning, pakning og importtesten

Den sidste del af tjeklisten sørger for, at din mix engineer kan åbne pakken og gå i gang med det samme. Gør det i tre trin.

### Navngiv mappe og filer

Kald mappen `[Bandnavn] - [Sangtitel] - [BPM] - [Toneart]`, fx `Bandnavn - Sangtitel - 140 BPM - Dmol`. Navngiv sporene med et nummer foran, så de ligger i en logisk rækkefølge:

* `01_Kick_In.wav`
* `02_Kick_Out.wav`
* `03_Snare_Top.wav`
* `04_Snare_Bottom.wav`
* `12_Rhythm_Gtr_L_Amp.wav`
* `13_Rhythm_Gtr_L_DI.wav`
* `20_Bass_DI.wav`
* `30_Lead_Vox.wav`
* `31_Lead_Vox_Delay_Wet.wav`
* `Tempo_Map.mid`
* `Drums_MIDI.mid`

Navne som `Audio_01`, `Track 22` eller `Guitar DI (Duplicated) 3` tvinger mixeren til at lytte hvert spor igennem for at finde ud af, hvad det er.

### Læg et rough mix med, og pak det hele

Læg dit rough mix med som WAV eller 320 kbps MP3, gerne med din master-kæde slået til. Det er min reference for, hvordan I hører sangen. Pak derefter hele mappen i én `.zip`-fil, og upload den til Google Drive, Dropbox eller WeTransfer.

### Lav importtesten

Før du sender stems til din mix engineer, så lav importtesten. Den fanger stort set alle eksportfejl, før de koster dig tid eller penge:

1. Åbn et nyt, tomt projekt i din DAW.
2. Træk alle eksporterede filer ind, så de starter på takt 1.
3. Afspil sangen fra start til slut, og lyt efter spor, der er forskudt, manglende passager, afklippede haler, klik og faseproblemer.
4. Tjek, at mono-spor er mono, og at stereospor er stereo.
5. Importér `Tempo_Map.mid`, og tjek, at gridet følger musikken.

**Lyder det tomme projekt som dit rough mix uden mix-processing, så er pakken klar.** Det er præcis den pakke, jeg arbejder ud fra, når jeg laver [remote mixing for bands](/remote-mixing). Vil du høre, hvordan jeres spor holder i et professionelt mix, før I beslutter jer, kan I sende dem til et gratis og uforpligtende test-mix.

---

## Opsummering: De 5 vigtigste ting før du sender

Hvis du kun husker fem ting fra denne tjekliste, så husk disse:

1. **Send multitracks, ikke stems.** Ét instrument eller én mikrofon pr. fil, og aldrig trommerne summeret til ét stereospor.
2. **Alle filer starter på takt 1.** Konsolidér helt fra sessionens start til efter den sidste hale, og sæt 5–10 ms fades på alle klip.
3. **Slå master-bussen og normaliseringen fra.** Ingen limiter, ingen clipper, ingen normalisering, og peaks på -12 til -6 dBFS.
4. **Behold sessionens format.** WAV i 24-bit eller 32-bit float og sessionens egen samplerate, uden konvertering og uden dither.
5. **Send DI-spor, trommespor og tempo map med.** Amp og DI som par, virtuelle trommer splittet op i multi-out plus MIDI, og en `.mid`-fil med tempo map.

Følger du listen, bruger din mix engineer tiden på punch, low-end og vokaler, der skærer igennem en mur af guitarer, i stedet for på at rydde op i filer.
