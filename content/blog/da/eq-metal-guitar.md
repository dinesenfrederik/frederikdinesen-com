---
title: "Metal Guitar EQ: Tæm Fizz, Mudder og Palm Mutes i 7 Trin"
description: "Få tunge, klare guitarer uden fizz og mudder. Metal guitar EQ med præcise værdier til high-pass, dynamisk EQ på palm mutes og smalle notch-filtre."
date: "2026-12-07"
author: "Frederik Dinesen"
pillar: "Mixing & Audio-tips"
alternateSlug: "metal-guitar-eq-guide"
faq:
  - question: "Hvor skal jeg sætte high-pass filteret på metalguitar?"
    answer: "I E-standard til Drop D er 80–100 Hz et godt udgangspunkt. Ved Drop C og lavere, eller på 7- og 8-strengede guitarer, kan du gå ned på 60–75 Hz for at bevare tyngden. Nogle engineers cutter stejlt ved 100 Hz uanset stemning og lader bassen bære al bunden, så det er et valg, der afhænger af produktionen."
  - question: "Hvordan fjerner jeg fizz fra forvrængede metalguitarer?"
    answer: "Start ved kilden: Flyt mikrofonen væk fra midten af højttaleren, eller prøv en anden IR. Brug derefter et low-pass filter mellem 6 og 10 kHz og maks 1–3 smalle notches (Q 8–12, -2 til -4 dB) i området 3,5–4,5 kHz. Undgå at booste diskanten for at få klarhed, for det fremhæver bare fizzen."
  - question: "Skal jeg bruge dynamisk EQ eller multiband-kompressor til palm mutes?"
    answer: "Begge virker, fordi de kun dæmper bunden, når palm mutes faktisk buldrer, og lader åbne akkorder være fyldige. En dynamisk EQ som FabFilter Pro-Q 3 eller TDR Nova giver dig præcis kontrol over frekvens og Q, mens en multiband-kompressor som Waves C4 er det klassiske værktøj. Sigt efter 2–4 dB gain reduction på 100–150 Hz med hurtig attack og release."
  - question: "Hvor mange notches er for mange på forvrængede guitarer?"
    answer: "Hold dig til maks 1–3 smalle cuts. Hvis du notcher 6 eller flere frekvenser, begynder guitaren at lyde hul, plastisk og udvasket i fasen, og anslaget forsvinder. Har du brug for flere cuts end det, er problemet næsten altid mikrofonplaceringen eller IR'en."
  - question: "Skal jeg EQ'e hvert guitarspor for sig eller på en guitarbus?"
    answer: "Lav det meste af EQ'en på en stereobus, der samler alle rytmeguitarer. Så lyder dobbelt- eller quad-trackede guitarer som én samlet væg, og du skal kun træffe beslutningerne ét sted. Brug kun EQ på de enkelte spor, hvis ét spor har et problem, de andre ikke har."
---

Du har tracket fire lag rytmeguitar, og i solo lyder de enorme. Men så snart trommer og bas kommer med, falder det fra hinanden: Toppen fizzer og slås med bækkenerne, palm mutes buldrer hen over kicken, og mellemtonen lyder som pap. Her gør den rigtige metal guitar EQ hele forskellen. Det handler ikke om at dreje på flere knapper, men om at dreje på de rigtige.

Når bands sender mig multitracks til mix, ser jeg de samme to fejl igen og igen. Den ene er et statisk low-cut, der gør alle åbne akkorder tynde. Den anden er otte til ti smalle notches, der har pillet hele anslaget ud af guitaren. Generiske cheat sheets med "cut her, boost der" tager ikke højde for, at metalriffs skifter brutalt mellem ringende akkorder og stramme chugs.

**Kort svar:** God EQ til metalguitar bygger på fire greb. Det første er et high-pass filter på 80–100 Hz (60–75 Hz ved Drop C og lavere). Det andet er en dynamisk EQ, der kun dæmper palm-mute-buldren på 100–150 Hz med 2–4 dB, når der chugges. Det tredje er et bredt cut på 1,5–3,5 dB omkring 400 Hz mod mudder, og det fjerde er maks 1–3 smalle notches i 3,5–4,5 kHz mod fizz. Lad 1,5–3 kHz være i fred, for det er her guitarens bid og attack bor.

Her er de 7 trin, jeg går igennem, når tunge guitarer skal sidde rigtigt i et mix.

---

## 1. Tonen skabes ved kilden, ikke i EQ'en

EQ er et værktøj til at rette og forme lyden. Den kan ikke skabe en god guitarlyd. Langt de fleste problemer med skarp diskant og fløjtende resonanser kommer fra to steder: en mikrofon, der peger direkte på midten af højttaleren (dust cap'en), eller en dårligt valgt IR (impulse response, en digital kabinet-simulering).

Hvis du forsøger at redde en dårlig mikrofonplacering med ekstreme EQ-indgreb, får du unaturlige faseproblemer oven i den skarpe lyd. **At skifte IR eller vinkle mikrofonen et par centimeter væk fra centrum giver et langt bedre resultat end nogen EQ-kurve.**

To andre ting skal på plads, før du rører EQ'en:

* **Ingen bredbåndskompressor på high-gain-rytmeguitarer.** Forvrængning er i sig selv kraftig clipping og kompression. En almindelig kompressor oven i det mosser transienterne (de korte anslag i starten af hver tone) og hiver støj og fizz op mellem tonerne, uden at du får mere kontrol.
* **EQ aldrig guitarer i solo.** I solo kommer du til at skrue op for dyb bund og lys top, fordi det lyder fedt alene. I det fulde mix kolliderer det med kick, bas og bækkener med det samme.

> **Pro tip:** Har du optaget DI-spor (det rene, uforvrængede guitarsignal), kan du prøve tre-fire forskellige IR'er på et loop af omkvædet, før du begynder at EQ'e. Ofte forsvinder halvdelen af dine EQ-problemer, når du har fundet den rigtige.

---

## 2. Hvor skal du sætte high-pass filteret på metalguitar?

Til guitarer i E-standard sætter du et high-pass filter (et lavcut-filter, der fjerner alt under en given frekvens) mellem **80 og 100 Hz**. Den dybe E-streng ligger på ca. 82 Hz, så forvrængede guitarer i E-standard har meget lidt musikalsk indhold derunder, og det, der ligger dernede, æder headroom (luften op til 0 dBFS) og mudrer kicken til. Ved Drop D ligger den dybe streng på ca. 73 Hz, så her kan du enten holde filteret omkring 80–90 Hz og lade bassen bære grundtonen, eller rykke det ned til 70–75 Hz.

Til lavere stemninger flytter du filteret ned:

* **E-standard til Drop D:** 80–100 Hz
* **Drop C ned til Drop F (inkl. 7- og 8-strengede):** 60–75 Hz, så grundtonen og tyngden bevares

Her er engineers uenige. Nogle cutter stejlt ved 100 Hz med 48 dB/oktav, uanset stemning, og lader bassen levere al energi under 100 Hz. Andre mener, at et cut ved eller over 100 Hz fjerner guitarernes naturlige tyngde og kabinet-vægt, især fra Drop C og nedefter, og bruger i stedet 60–80 Hz med en blødere hældning.

Hældningen (slope) betyder lige så meget som frekvensen:

* **12 dB/oktav:** Blød, naturlig overgang. God, når du vil bevare kabinettets fylde.
* **24 dB/oktav:** Strammere og mere kontrolleret. Et godt standardvalg.
* **48 dB/oktav:** Klinisk og stejl. Fjerner sub-bassen helt og efterlader et tydeligt hul til bassen.

**Pas på med at cutte for højt.** Sætter du filteret for højt, skal bassen pludselig bære al punch og tyngde alene, og riffene mister deres vægt. Kæmper du generelt med bunden i dine mix, har jeg skrevet en hel guide til, hvordan du [får en stram bund i dit metalmix uden at miste tyngde](/blog/fix-mudret-low-end-metal-mix).

---

## 3. Palm mutes der buldrer: Brug dynamisk EQ

Når palm mutes drukner kicken og bassen, er løsningen en dynamisk EQ og ikke et fast cut. En dynamisk EQ (et EQ-bånd, der kun skærer, når signalet overstiger en threshold) dæmper "woof'et" i det øjeblik, der chugges, og slipper igen, når guitaristen spiller åbne akkorder.

Problemet med et statisk cut er enkelt. Et fast cut på 3–5 dB ved 120–150 Hz fjerner buldren under dine chugs, men det gør samtidig alle åbne power chords, ringende toner og riffs tynde og kraftesløse. Metal skifter konstant mellem de to spillestile, så EQ'en skal også kunne skifte.

Det klassiske svar er det såkaldte Andy Sneap-trick: et enkelt bånd på en multiband-kompressor som Waves C4 eller C6, der kun komprimerer bunden. I dag gør en dynamisk EQ som FabFilter Pro-Q 3 eller TDR Nova præcis det samme, men med mere præcis kontrol over frekvens og Q (båndbredden).

Mine udgangspunkter for dynamisk EQ til metalguitar:

* **Frekvens:** 100–150 Hz i E-standard og Drop D. 60–120 Hz til baryton og lave stemninger. Øvre kabinetresonans kan sidde helt oppe på 200–250 Hz.
* **Attack:** Hurtig, 10–20 ms, så båndet fanger det perkussive anslag i palm mute'en med det samme.
* **Release:** Hurtig, 50–100 ms, så båndet slipper, så snart mute'en klinger ud, eller der slås en åben akkord an.
* **Gain reduction:** 2–4 dB på de hårdeste chugs.

Sæt threshold, mens du looper et chug-tungt riff. Skift derefter til en passage med åbne akkorder, og tjek, at båndet næsten ikke reagerer dér. **Ser du mere end 6 dB gain reduction, er der skruet for meget bas på forstærkeren eller i IR'en**, og så skal problemet løses ved kilden.

---

## 4. Mudder i low-mids: 400 Hz og 800 Hz

Det mudrede, papagtige område i forvrængede guitarer sidder typisk mellem **350 og 500 Hz**. Her ophober sig boxiness (en lukket, kasseagtig klang) og det, mange kalder "cardboard", altså den papagtige kabinetlyd.

Et bredt, blødt bell-cut på **-1,5 til -3,5 dB omkring 400 Hz** rydder op og giver plads til bassens krop og growl. Hold Q'en bred. Det her er et formgivende cut, ikke kirurgi.

Et trin længere oppe ligger det næste problemområde:

* **700–900 Hz:** Her sidder ofte en hul, nasal eller "honky" resonans. Et moderat cut på **1–2 dB** skaber med det samme adskillelse mellem rytmeguitarerne og leadvokalen.

**Små, brede cuts i low-mids gør mere for klarheden end noget boost i toppen.** Mange DIY-mix lyder uklare, fordi 400 Hz er proppet af guitarer, bas og vokal på én gang. Det skyldes sjældent, at der mangler diskant.

---

## 5. Sådan notcher du fizz uden at dræbe anslaget

Fløjtende resonanser og skarp fizz i forvrængede guitarer sidder typisk i **3,5–4,5 kHz**. De er klassiske artefakter fra Celestion Vintage 30-højttalere, fra mikrofoner placeret tæt på dust cap'en og fra digitale IR'er. Du fjerner dem med få, smalle notches (meget smalle EQ-cuts) og ikke med brede cuts.

Reglerne er enkle:

* **Q:** Smal, Q 8–12
* **Cut:** -2 til -4 dB
* **Antal:** Maks 1–3 frekvenser

**Notcher du 6 eller flere frekvenser, smører du fasen ud og fjerner guitarens anslag.** Resultatet lyder hult og plastisk, og det er præcis det, jeg hører i mange af de multitracks, jeg får tilsendt.

Fælden hedder "sweep and destroy". Den klassiske metode er at boost'e et smalt bånd med +12 dB og sweepe hen over spektret for at finde fløjtetonerne. Problemet er, at med så kraftigt et boost lyder *alle* frekvenser som et fløjt, og dine ører er trætte efter få minutter. Så ender du med ti notches.

Lad samtidig **1,5–3 kHz** være i fred. Det område rummer guitarens bid, strengeanslag og artikulation. Scooper du her, ryger guitarerne om bag trommerne og mister deres aggressive kant.

Et alternativ til faste notches er dynamiske resonansdæmpere som Oeksound Soothe2. Med maks 1–2 dB dæmpning i en guitar-preset kan de glatte skarpe resonanser ud, uden at der opstår faste huller i frekvensbilledet. Meningerne er delte: Purister mener, at smalle statiske notches er renere og giver færre hørbare artefakter. Andre peger på, at resonanser flytter sig op og ned ad gribebrættet, og at en fast notch derfor kun rammer nogle af tonerne.

> **Pro tip:** Find først fløjtet med ørerne i fuldt mix ved normal lytteniveau. Kun hvis du ikke kan lokalisere det, sweeper du med et moderat boost, og kun i kort tid. Lav dit cut, og A/B-tjek det med bypass i konteksten. Hører du ingen forskel i fuldt mix, skal cuttet ikke være der.

---

## 6. Low-pass filter: To trin mod skarp diskant

Hvis dine metalguitarer fizzer i toppen, er løsningen at cutte diskanten med et low-pass filter (et højcut-filter, der fjerner alt over en given frekvens), ikke at boost'e den. Forvrængede guitarer er fulde af højfrekvent støj, så et bredt diskantboost over 4–6 kHz fremhæver bare digital fizz og forstærkerbrum. **Ægte klarhed kommer fra at fjerne fizz i toppen og mudder i low-mids.**

To gængse udgangspunkter:

* **8–10 kHz med 18–24 dB/oktav:** Et rent standard-cut, der fjerner sus og digital modeller-fizz og giver luft til bækkener og vokalens "air".
* **6–7,5 kHz med 12 dB/oktav:** Et mere aggressivt cut til lyse, skarpe forstærkere, eller når du vil have mere fokus i mellemtonen. Brug den bløde hældning, ellers lyder det, som om der hænger et tæppe foran højttaleren.

Du kan også arbejde i to trin, som giver mere kontrol:

1. **Trin 1, uhørlig sizzle:** En stejl hældning på 30–36 dB/oktav placeret højt på 10–12 kHz. Den fjerner sus og sizzle, du knap kan høre, men som fylder i toppen af mixet.
2. **Trin 2, balancen mellem forvrængning og tone:** En blød hældning på 12 dB/oktav, som du sweeper omkring 5,5–6,5 kHz, indtil tonehøjde og strengeartikulation træder frem, og forvrængningens grums træder tilbage.

Hvor lavt du skal gå, afhænger af genren. Old-school rock og thrash bruger ofte low-pass helt nede på 6–7 kHz for at ramme den klassiske, mørkere kabinetlyd. I moderne djent og metalcore ligger filteret typisk højt på 10–12 kHz eller udelades helt, og en dynamisk resonansdæmper bruges i stedet for at bevare maksimal anslagsklarhed og strenge-"clank".

---

## 7. Guitarbus og additiv EQ til sidst

Det meste af din EQ til metalguitar hører hjemme på en stereobus, der samler alle rytmeguitarer. Når dobbelt- eller quad-trackede guitarer behandles samlet, lyder de som én sammenhængende væg, og du skal kun træffe beslutningerne ét sted. Brug kun EQ på de enkelte spor, hvis ét spor har et problem, som de andre ikke har, for eksempel en anden IR med sin egen fløjtetone.

Rækkefølgen er afgørende: **først rydder du op med cuts, derefter tilføjer du karakter med boosts.**

Når den kirurgiske oprydning er på plads, kan en farvende EQ i SSL- eller API-stil give det sidste:

* **High shelf +1 til +2 dB ved 8–10 kHz:** Giver glans og gennemslagskraft uden at genindføre fizzen i den lave diskant. Det fungerer bedst, når dit low-pass filter sidder højt, så shelf'en ikke bare skubber op mod filteret.
* **Et bredt, forsigtigt løft omkring 2 kHz:** Kun hvis guitarerne mangler bid i fuldt mix. Hold det diskret, for det er det samme område, som også let bliver skarpt.

Skal dine guitarer mixes af en anden, så send dem uden EQ og effekter på, og gerne med DI-spor ved siden af. Hele proceduren står i min [tjekliste til eksport af stems](/blog/eksport-stems-til-mix). Vil du høre, hvordan dine guitarer holder i et professionelt mix, kan du sende dine spor ind til et gratis og uforpligtende test-mix hos FD Sound Labs. Så hører du forskellen på dit eget materiale og kan se, hvordan [remote mixing](/remote-mixing) fungerer i praksis.

---

## Metal guitar EQ i en nøddeskal: De 5 vigtigste greb

Hvis du kun husker fem ting om, hvordan man mixer metalguitar med EQ, så husk disse:

1. **Ret kilden først.** Skift IR eller vinkl mikrofonen væk fra dust cap'en, før du griber til ekstrem EQ. EQ'en skal altid laves i fuldt mix, aldrig i solo.
2. **High-pass med omtanke.** 80–100 Hz i E-standard til Drop D og 60–75 Hz ved Drop C og lavere. Vælg hældningen efter, hvor meget tyngde guitarerne skal bære.
3. **Dynamisk EQ på palm mutes.** Et bånd på 100–150 Hz med 10–20 ms attack, 50–100 ms release og 2–4 dB gain reduction holder chugs stramme og åbne akkorder fyldige.
4. **Brede cuts i low-mids, smalle notches i toppen.** Cut -1,5 til -3,5 dB omkring 400 Hz og 1–2 dB omkring 700–900 Hz. Brug maks 1–3 notches med Q 8–12 i 3,5–4,5 kHz, og lad 1,5–3 kHz være i fred.
5. **Cut fizzen, boost den ikke væk.** Low-pass mellem 6 og 12 kHz afhængigt af genren, og gem additive boosts til guitarbussen, når oprydningen er færdig.
