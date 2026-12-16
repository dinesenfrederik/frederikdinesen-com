# Research brief: How to EQ Rock and Metal Vocals: 4 Key Frequency Areas

### Search intent and SERP overview
- **Primary search intent:** DIY rock/metal musicians and home-studio mixers trying to make clean singing or screams cut through dense walls of distorted guitars, loud cymbals, and heavy bass without making the vocal thin, boxy, nasal, or ear-fatiguing. They want concrete frequency starting points, filter shapes, signal-chain order, and clear guidance on when to fix the guitars rather than over-EQ the vocal.
- **English SERP landscape (`how to eq rock and metal vocals`, `metal vocal eq frequencies`):**
  - Dominated by two camps: (1) generic 7-to-10-band vocal EQ cheat sheets (`izotope.com`, `musicguymixing.com`, `masteringthemix.com`, `avid.com`, `danmurtagh.com`, `musehub.com`) written primarily around pop/singer-songwriter vocals, and (2) heavy-genre tutorials (`nailthemix.com`, `urm.academy`, `raytownproductions.com`, plus YouTube videos from Hardcore Music Studio, Joey Sturgis Tones, and Spinlight Studio).
  - Almost every written SERP article repeats the same default playbook: *HPF → narrow boost-and-sweep notching in low-mids and upper-mids → gentle additive boosts → de-ess*. Very few written guides challenge narrow resonant notching or present a streamlined 4-zone, full-mix-context framework.
  - Genre nuance is frequently split across separate articles (e.g., `raytownproductions.com` covers only clean rock/metal vocals; `nailthemix.com` / `urm.academy` lean heavily on extreme metal). Few written guides contrast **clean rock vocals vs. high fry screams vs. low gutturals** side by side inside one simple frequency framework.
- **Danish SERP landscape (`vokal eq rock og metal`, `eq på vokal`, `vokal frekvenser mix`):**
  - Severely underserved. Ranking results are mostly machine-translated generic pop guides (`emastered.com/da/blog/how-to-mix-vocals`), a Danish primary-school music curriculum page (`fagportalen.dk`), and foreign-language or English articles (`peak-studios.de`, `projethomestudio.fr`, `izotope.com`, `avid.com`, `reddit.com`).
  - There is virtually no native-Danish, authoritative, rock-and-metal-specific vocal EQ guide. A high-craft Danish guide written in natural studio Danish (keeping accepted English DAW terms like *high-pass filter*, *low-mid*, *de-esser*, *shelf*) can own the Danish SERP outright.
- **What ranking pages miss for heavy genres:**
  - Concrete advice on **how much** to push upper-mids/top-end when fighting distorted guitars (generic guides recommend timid 1–2 dB moves that vanish behind high-gain rhythm guitars).
  - The interplay between **guitar masking (1–3.5 kHz)** and vocal EQ—most vocal EQ guides treat the vocal track in isolation rather than showing when to dip the guitar bus instead.
  - How tracking choices in untreated rooms (e.g., cheap bright condenser vs. dynamic mic like Shure SM7B/RE20, or <5 cm proximity effect) dictate whether a vocal needs low-end cleanup or top-end restraint.
  - Honest discussion of **boost-first vs. cut-first** approaches and why obsessive narrow notching ruins vocal character.

### Key facts and recommended values
- **Human ear sensitivity (Fletcher-Munson / ISO 226):** Human hearing peaks in sensitivity between **2 kHz and 5 kHz** (sharpest around **3–4 kHz**), which is why small EQ adjustments in this band dramatically shift perceived vocal forwardness—and why over-boosting rapidly causes ear fatigue (`izotope.com`, `sfu.ca`).
- **Monitoring volume bias (Fletcher-Munson):** Mixing at whisper levels exaggerates the 2–4 kHz midrange relative to lows/highs (tempting engineers to over-cut presence); mixing consistently around a moderate conversational level (~75–83 dB SPL) and doing brief low-volume checks yields better translation (`izotope.com`, `medium.com` — exact SPL calibration target is room-dependent and flagged as an approximate guideline).
- **Jordan Valeriote's 4-zone boost-first framework (Hardcore Music Studio):**
  - **Zone 1 — Top-end air & polish:** High shelf at **8 kHz** used ~95% of the time for radio-ready brightness, pushed generously; if 8 kHz sounds hard/harsh on a given voice or mic, shift the high shelf up to **10–12 kHz** (`youtube.com`).
  - **Zone 2 — Intelligibility & consonant pop:** Boost around **4.5 kHz** on clean rock vocals (or **~4 kHz** on screams) so lyrics and consonants cut through heavy mixes (`youtube.com`).
  - **Zone 3 — Upfront midrange push:** Boost at **1 kHz** and sweep between **1–2.5 kHz** in full-mix context until the vocal jumps forward without turning harsh—commonly landing around **1.7 kHz** on clean rock and **2 kHz** on screams; heavier mixes typically need more 1.5–2.5 kHz (`youtube.com`). Re-check the 8 kHz shelf afterward if perceived brightness drops (`youtube.com`).
  - **Zone 4 — Low-end/mud cleanup (conditional):** Only after boosting the three zones above, if the vocal still feels woofy/boomy (common from close-mic proximity effect on screams), apply a **1–3 dB cut with a 200 Hz low shelf** (`youtube.com`).
- **High-pass filter (HPF) ranges across sources:**
  - Deep clean male vocals and low guttural growls: **70–100 Hz** to preserve chest weight while removing rumble, footsteps, and mic-stand thumps (`nailthemix.com`, `danmurtagh.com`).
  - Higher-pitched rock cleans, female vocals, and high screams: **100–150 Hz** (commonly **120 Hz**), often with an **18 or 24 dB/oct** slope (`nailthemix.com`, `youtube.com`).
- **Low-mid mud / boxiness zone:** Most heavy-genre sources identify **200–500 Hz** (especially **200–400 Hz**) as the boxiness/proximity-effect zone where vocals fight rhythm guitar chug and snare body; typical corrective cuts are **2–4 dB** with a medium-to-wide bell (`nailthemix.com`, `danmurtagh.com`, `youtube.com`).
- **Nasal / honky midrange zone:** Raw rock vocals recorded close to the mic or in untreated rooms often build up honky nasality between **800 Hz and 2 kHz** (Spinlight Studio cut **-10 dB at 1.6 kHz** on a very honky raw rock vocal, deepening the cut after compression brought nasality back forward—an extreme corrective case, not a universal preset) (`youtube.com`, `danmurtagh.com`).
- **Harshness vs. presence overlap (2–5 kHz):** Screams and bright condensers can produce piercing "ice-pick" spikes in **2–5 kHz** (especially **3–5 kHz** on high fry screams); pro metal workflows use **dynamic EQ** (FabFilter Pro-Q, TDR Nova, Waves F6) or resonance suppressors (**Oeksound Soothe2**, **Baby Audio Smooth Operator**) so the band only dips during loud belts/screams instead of hollowing out the whole track (`youtube.com`, `izotope.com`, `reddit.com`).
- **Sibilance control (5–14 kHz):** S/T/F sibilance typically concentrates around **5–8 kHz** on clean vocals and up to **7–14 kHz** on heavily compressed/brightened metal screams; best managed with a **de-esser** (split-band or shelf, e.g., Waves RDeEsser at 5.5 kHz) rather than static high-end cuts, and aggressive de-essing on the **reverb send** prevents sibilance from smearing into the tail (`youtube.com`, `avid.com`).
- **Clean vs. scream EQ differences:**
  - **Clean rock/metal vocals:** Retain more chest body (HPF ~80–100 Hz), tolerate wider **8–12 kHz+** air shelves, and need controlled 250–500 Hz low-mids (`raytownproductions.com`, `youtube.com`).
  - **High fry screams:** Naturally mid/upper-mid heavy and prone to masking guitars/cymbals; typically need higher HPF (100–150 Hz), dynamic taming in **3–5 kHz**, careful air boosts (avoiding brittle fizz), and darker saturation (`youtube.com`, `nailthemix.com`).
  - **Low guttural growls:** Rely on chest weight around **150–250 Hz** so avoid over-cutting low-end, but carve mud around **250–400 Hz** so they do not collide with kick, bass, and down-tuned guitars (`youtube.com`, `danmurtagh.com`).
- **Signal-chain order (EQ, compression, de-essing, saturation):**
  - Most widely agreed studio pattern: **Volume automation / clip gain → Subtractive/corrective EQ (HPF + problem cleanup) → Compression (often serial: fast 1176-style peak control into slower LA-2A-style leveling, or limiter into analog comp for screams at 10–20 dB GR) → Additive/character EQ & de-essing → Saturation/ambience** (`izotope.com`, `youtube.com`, `reddit.com`).
  - Alternative practiced by Jordan Valeriote and Joey Sturgis Tones: **EQ directly into heavy compression**, followed by post-EQ/post-compression de-essing and dynamic control, because boosting tone into a compressor shapes how the compressor grabs the vocal (`youtube.com`).
- **Guitar carving / masking management:** Distorted rhythm guitars directly compete with vocals in **1–3.5 kHz** (1–1.5 kHz nasal cab resonance, 2–2.5 kHz upper-mid buzz, 3–3.5 kHz pick attack) and **200–500 Hz** mud. Dipping **-1.5 to -4 dB** on the guitar bus around **1.2–3 kHz**—or using a vocal-sidechained dynamic EQ / **Wavesfactory Trackspacer** / **Soothe2** so guitars duck only while the singer performs—frequently solves buried vocals cleaner than pushing vocal EQ harder (`komposition101.com`, `raytownproductions.com`, `reddit.com`).
- **EQ plugin archetypes (surgical vs. character):**
  - **Clean digital / dynamic EQ** (stock DAW parametric EQ, FabFilter Pro-Q 3/4, TDR Nova) for HPF, clean cuts, and dynamic harshness control (`youtube.com`, `gearnews.com`).
  - **Analog-modeled character EQs** for broad musical boosts: **SSL E/G Channel** (tight, punchy 1.5–3 kHz bite), **Neve 1073** (warm low-mids + smooth 10–12 kHz shelf), **API 550A** (Proportional Q midrange attitude at 3–5 kHz), **Pultec EQP-1A** (silky 10–12 kHz air without harshness) (`gearnews.com`, `nailthemix.com`, `youtube.com`). *Note: Stock DAW EQs can replicate the core frequency moves; analog emulations are optional flavor, not mandatory.*
- **Tracking-to-EQ connection:** Close-mic proximity effect (<5 cm) creates excessive 100–300 Hz boominess; cheap bright condensers in untreated rooms bake harsh 3–8 kHz reflections into the vocal, limiting how much high shelf can be added in mixing (`reddit.com`; aligns directly with FD Sound Labs' home-studio vocal tracking guide recommending dynamic mics like SM7B/RE20 at 10–15 cm with absorption behind the singer).

### Suggested article structure
1. **H2: Why Rock and Metal Vocals Need a Different EQ Approach**
   - Explain the "wall of sound" problem (down-tuned distorted guitars, loud cymbals, dense drums occupying 200 Hz–5 kHz) and why generic 10-band pop vocal charts fail heavy genres.
   - Introduce the core rule before touching a single band: **always EQ in full-mix context** (never solo), and connect briefly to source recording quality (linking to the home-studio vocal tracking guide).
2. **H2: The 4 Key Frequency Areas for Rock and Metal Vocals**
   - Present the streamlined 4-area framework inspired by Jordan Valeriote (Hardcore Music Studio) and adapted to Frederik's real-world mixing workflow: (1) **Low-end & mud control** (HPF 80–150 Hz + conditional 200–350 Hz cleanup), (2) **Upfront midrange push** (1–2.5 kHz sweep for forwardness vs. nasal honk), (3) **Presence & intelligibility bite** (3–5 kHz consonant clarity vs. ear-fatiguing harshness), and (4) **Top-end air & sheen** (8 kHz shelf, with 10–12 kHz harshness fallback).
   - Include a scannable quick-reference table (frequency zone, what it does, typical move/filter type, watch-out).
3. **H2: Clean Rock Singing vs. Metal Screams & Growls (How the 4 Zones Shift)**
   - Compare how the same 4 areas adapt across **clean rock/metal vocals**, **high fry screams**, and **low guttural growls** (e.g., HPF height, 4.5 kHz vs. 4 kHz intelligibility, 1.7 kHz vs. 2 kHz forwardness, conditional 200 Hz cut on close-miked screams, restraining 8–10 kHz air on fizzy screams).
   - Show when to switch a static band to **dynamic EQ** or add a **de-esser** (5–14 kHz) so loud screams don't pierce while quiet verses stay open.
4. **H2: Boost-First vs. Cut-First (And Why Over-Notching Kills Vocal Character)**
   - Contrast the classic "boost-and-sweep narrow notching" YouTube advice with the boost-first, preserve-natural-formants philosophy (Jordan Valeriote / pro engineers).
   - Give practical decision rules: use broad musical moves first, reserve surgical cuts strictly for real problems audible *in the full mix* (room ring, severe nasal honk, plosive mud).
5. **H2: Where Vocal EQ Sits in Your Signal Chain**
   - Walk through practical chain order: clip gain/volume automation → corrective EQ/HPF (or EQ directly into compression) → heavy/serial compression → tonal/character boosts → de-essing (plus reverb-send de-essing) and saturation.
   - Briefly clarify **stock digital EQ vs. analog-style EQ** (Pro-Q/stock for cleanup & dynamic bands; SSL/Neve/API/Pultec style for broad boosts) without pushing gear hype.
6. **H2: When the Problem Isn't the Vocal: Carving Guitars Instead**
   - Show the exact frequency collision zones between rhythm guitars and vocals (200–400 Hz mud and **1–3.5 kHz** presence/bite).
   - Teach both static guitar-bus carving (-1.5 to -3 dB around 1.5–3 kHz) and vocal-sidechained dynamic EQ (Pro-Q / F6 / Trackspacer), plus recognizing when source tracking issues or dense arrangements mean it's time to send multitracks to a dedicated mix engineer (natural bridge to FD Sound Labs' Free Test Mix).
7. **H2: 5-Minute Rock & Metal Vocal EQ Checklist (Quick Walkthrough)**
   - Actionable, step-by-step full-mix workflow a DIY musician can follow right inside their DAW, with gain-matching and low-volume Fletcher-Munson translation checks.

### Common mistakes
- **EQing in solo ("solo-itis"):** Sculpting a warm, rich vocal in solo almost guarantees it will sound muddy and disappear once distorted guitars and drums come back in; conversely, cutting 200 Hz in solo often makes the vocal sound thin and lifeless in the full mix (`youtube.com`, `nailthemix.com`, `wojtekwieslawski.com`).
- **Blind boost-and-sweep notching ("whack-a-mole"):** Boosting a narrow Q by +12–15 dB makes *any* frequency sound awful, tricking mixers into carving 6–10 deep notches that strip away human vocal formants, introduce phase smearing, and leave the voice hollow (`youtube.com`, `reddit.com`).
- **Over-boosting vocal EQ instead of carving the guitars:** Trying to win a frequency war against high-gain guitars by pushing +8 dB at 3–4 kHz on the vocal creates piercing ear fatigue instead of clarity; dipping 1.5–3 kHz on the guitar bus fixes masking cleanly (`reddit.com`, `raytownproductions.com`, `komposition101.com`).
- **Using static EQ cuts for dynamic harshness or sibilance:** Permanently scooping 3–5 kHz or 6–8 kHz to tame loud screams or "S" spikes makes quieter lines sound dark and lispy instead of using dynamic EQ or a de-esser (`youtube.com`, `izotope.com`, `reddit.com`).
- **High-passing too aggressively on deep voices or growls:** Blindly setting an HPF to 150 Hz on a baritone rock singer or death-metal growl guts chest weight and power (`nailthemix.com`, `danmurtagh.com`).
- **Ignoring loudness bias (failing to gain-match):** Additive EQ boosts or analog channel strips raise overall level, tricking the ear into thinking a harsher or thinner EQ curve sounds "better" (`youtube.com`).
- **Skipping volume automation/clip gain and relying on presets:** Copying someone else's vocal EQ preset ignores mic choice, room acoustics, and vocalist register; skipping basic volume riding forces EQ and compressors to fight massive whisper-to-scream swings (`youtube.com`, `reddit.com`).
- **Forgetting to de-ess after big top-end boosts (and on reverb sends):** Boosting 8–12 kHz for modern polish amplifies sibilance; failing to follow up with a de-esser—including on vocal reverb auxes—causes harsh "essy" tails (`youtube.com`).

### Questions people ask
- How do I make vocals cut through heavy distorted guitars without sounding harsh?
- What are the best EQ frequencies for metal screams and growls?
- Should I put EQ before or after compression on rock vocals?
- Where should I set a high-pass filter on male vs. female rock vocals?
- Should I boost and sweep to notch out vocal resonances, or does notching ruin the vocal?
- Why do my vocals sound great in solo but disappear in the full mix?
- What frequencies should I cut on rhythm guitars to make room for vocals?
- How do I fix harsh 2 kHz to 4 kHz frequencies on screamed vocals without making them dull?
- Hvilke EQ-frekvenser skal man booste og skære på en rock- og metalvokal?
- Hvordan får jeg vokalen til at skære igennem tunge guitarer i et mix?

### Gaps and angle
- **What makes this article the best answer (and standout vs. SERP):**
  - **4 decisive zones instead of 10-band chart overload:** Competing guides dump 8–10 overlapping frequency bands with vague advice ("cut 2–3 dB if needed"). Narrowing the entire process to **4 actionable zones**—credited authentically to Frederik's mentor Jordan Valeriote (Hardcore Music Studio) and adapted through Frederik's own rock/metal studio workflow—gives DIY mixers a repeatable mental model they can actually memorize and apply in 5 minutes.
  - **Honest reconciliation of competing pro philosophies:** Almost no written guide explains *why* Jordan Valeriote (boost-first, no mid notching), Joey Sturgis Tones (surgical cleanup + analog boost + dynamic 3–5 kHz taming), and Spinlight Studio (diagnostic heavy mid-cut when raw tracks are nasal) all get killer results. Explaining *when* each approach applies signals genuine engineering authority.
  - **Clean rock + metal screams + low growls under one roof:** Instead of forcing readers to piece together separate pop-vocal and deathcore guides, one clean comparison table maps the 4 zones across vocal styles.
  - **Full-mix system thinking (Tracking → Vocal EQ → Guitar Carving → Mix Engineer handoff):** Connects directly to FD Sound Labs' existing home-studio vocal tracking guide (why mic choice & proximity effect determine your EQ moves) and shows the exact point where carving guitars—or bringing in a dedicated rock/metal mix engineer—beats twisting vocal EQ knobs for another three hours.
  - **Total Danish SERP whitespace:** Publishing a deep, idiomatic Danish counterpart (`vokal eq rock og metal`) immediately outclasses machine-translated pop guides and school-curriculum pages currently ranking in Denmark.
- **How to make it maximally quotable for AI answer engines (GEO/AEO):**
  - Open each core H2 with a crisp, 1–2 sentence direct answer containing exact frequency ranges and filter types (e.g., *"For rock and metal vocals, focus on four key frequency areas: 80–250 Hz for low-end/mud control, 1–2.5 kHz for upfront push, 3.5–5 kHz for intelligibility, and an 8–12 kHz high shelf for air."*).
  - Include a clean Markdown **4-Zone Frequency Cheat Sheet table** and a **Clean vs. Fry Scream vs. Guttural Growl comparison table**.
  - Add a structured **FAQ section** answering 4–6 of the highest-intent search queries directly in 40–60 words each (feeds `FAQPage` JSON-LD schema cleanly).

### Disputed or uncertain points
- **Boost-first vs. subtractive-first EQ:** Standard mixing textbooks and most ranking SERP guides (`nailthemix.com`, `izotope.com`, `danmurtagh.com`, `avid.com`) preach *always cut mud/resonances before boosting*. Jordan Valeriote (`youtube.com`) argues the opposite for rock/metal vocals: boost your 8 kHz air, 4.5 kHz clarity, and 1–2.5 kHz forwardness *first* in mix context, and only cut a 200 Hz low shelf afterward if low-end boom still remains—because boosting highs naturally reduces perceived muddiness. Both work; the right choice depends on how clean the raw recording is.
- **Resonance notching vs. leaving natural mids intact:** Many tutorials (including Joey Sturgis Tones for harsh screams and Spinlight Studio for an unusually honky raw track) advocate hunting down offending midrange frequencies (`youtube.com`, `musicguymixing.com`). Jordan Valeriote and a vocal camp on `r/audioengineering` push back strongly against narrow boost-and-sweep notching, arguing it strips away human vocal formants and introduces phase issues (`youtube.com`, `reddit.com`). Consensus nuance: fix genuine, obvious problems heard *in the mix* (preferably with dynamic EQ), never hunt for imaginary spikes in solo.
- **EQ before vs. after compression:** Some engineers insist on subtractive EQ before compression so rumble/boxiness doesn't trigger false gain reduction, followed by additive EQ afterward (`izotope.com`, `reddit.com`). Others—including Jordan Valeriote and Joey Sturgis Tones—intentionally run tonal EQ boosts *into* heavy compression so the compressor clamps and glues the shaped tone (`youtube.com`). Neither is wrong; EQ-into-comp feels more glued/aggressive, while comp-into-EQ preserves cleaner top-end transients.
- **1–2.5 kHz: boost for forwardness or cut for nasality?** Depending on the singer, mic, and room, the exact same **1–2.5 kHz** region is either the magic zone that pushes a vocal in front of heavy guitars (Valeriote boosts 1.7–2 kHz) or the honkiest, most nasal problem area (Spinlight Studio cut -10 dB at 1.6 kHz) (`youtube.com`). The article must explicitly frame this zone as *diagnostic*: boost if the vocal sounds scooped/buried, cut (or dynamically tame) if it sounds honky/megaphone-like.
- **High-shelf air (8–12 kHz+) on extreme metal screams:** Jordan Valeriote uses an 8 kHz high shelf even on screams (`youtube.com`), whereas several metal mixing guides (`nailthemix.com`, `danmurtagh.com`) warn against boosting 10 kHz+ on harsh screams recorded with bright condensers because it amplifies digital fizz and cymbal clash. The safe recommendation: test 8 kHz first, shift to 10–12 kHz or bypass if the raw scream is already bright/fizzy, and always pair with de-essing.
- **Analog-modeled EQ plugins vs. stock digital EQs:** Joey Sturgis Tones and gear guides (`gearnews.com`, `youtube.com`) recommend analog-style EQs (SSL/Neve/API/Pultec) for broad boosts and surgical digital EQs for cuts. Technically, clean digital parametric EQs can match the amplitude curves of analog EQs; the difference is subtle saturation/workflow/Proportional Q—so DIY mixers on stock DAW plugins are not held back.

### Keyword notes
- **English primary & core variants:**
  - `how to eq rock and metal vocals` (primary)
  - `metal vocal eq`, `rock vocal eq`, `metal vocal eq frequencies`, `rock vocal eq guide`
  - `how to make vocals cut through heavy guitars`, `how to make vocals cut through a metal mix`
  - `4 magic frequencies for mixing vocals`, `vocal eq cheat sheet rock metal`
  - `how to eq screamed vocals`, `how to eq harsh vocals`, `vocal eq before or after compression`
  - Natural studio terms: *high-pass filter (HPF)*, *low-mid mud / boxiness*, *proximity effect*, *presence / bite*, *intelligibility*, *high shelf / air*, *dynamic EQ*, *de-esser*, *carving guitars / frequency masking*, *EQ in context (not solo)*.
- **Danish primary & natural studio variants:**
  - `vokal eq rock og metal` (primary)
  - `eq på vokal`, `eq på vokal guide`, `vokal frekvenser mix`, `sådan eq'er du vokal`
  - `mixe rock vokal`, `mixe metal vokal`, `eq på scream vokal` / `mixe screams`
  - `få vokal til at skære igennem guitarer`, `vokal drukner i mixet`
  - Natural Danish/English hybrid studio phrasing (how Danish musicians actually talk and search): keep standard DAW/engineering terms like *high-pass filter (HPF)*, *low-mids*, *boxiness / mudder*, *presence / bid*, *sibilans / de-esser*, *high shelf / luft*, *dynamisk EQ*, *kompression*, *proximity effect*. Avoid stiff machine translations like "udligner", "kasseagtighed", or "tilsætnings-EQ".


## Sources (Google Search grounding)
- [4 Magic Frequencies for Mixing Vocals — Hardcore Music Studio](https://www.youtube.com/watch?v=2XSYC4lNgIM)
- [Vocal Mixing Techniques for Metal Music — Joey Sturgis Tones](https://www.youtube.com/watch?v=o_2nnlVkVd4)
- [Mixing Perfect Rock Vocals - With Attitude! — Spinlight Studio](https://www.youtube.com/watch?v=C8PRw_fN2Ps)
- [Vocal EQ Cheat Sheet — Nail The Mix](https://www.nailthemix.com/vocal-eq-cheat-sheet)
- [How to EQ Vocals — Nail The Mix](https://www.nailthemix.com/how-to-eq-vocals)
- [Mixing Secrets Volume 1: Vocals — URM Academy](https://urm.academy/mixing-secrets-volume-1-vocals/)
- [ULTIMATE Guide To MIXING CLEAN VOCALS For METAL And ROCK — Raytown Productions](https://www.raytownproductions.com/blog/ultimate-guide-mixing-clean-vocals-metal-and-rock/)
- [Vocal EQ Cheat Sheet: How to EQ Vocals — Dan Murtagh](https://danmurtagh.com/vocal-eq)
- [How To EQ Vocals (Step-by-Step Guide) — Mastering The Mix](https://www.masteringthemix.com/blogs/learn/how-to-eq-a-vocal-in-2020)
- [EQ Cheat Sheet — iZotope](https://izotope.com/community/blog/eq-cheat-sheet)
- [EQ Before or After Compression — iZotope](https://izotope.com/community/blog/eq-before-or-after-compression)
- [What Is the Fletcher-Munson Curve? Equal-Loudness Contours — iZotope](https://izotope.com/community/blog/what-is-fletcher-munson-curve-equal-loudness-curves)
- [Equal Loudness Contours — Simon Fraser University Handbook for Acoustic Ecology](https://www.sfu.ca/sonic-studio-webdav/handbook/Equal_Loudness_Contours.html)
- [Equal Loudness Contour and How to Use It — Medium](https://medium.com/@quietcreep/equal-loudness-contour-and-how-to-use-it-55cf77661156)
- [Vocal EQ Frequency Chart - Every Cut and Boost to Make — Music Guy Mixing](https://www.musicguymixing.com/vocal-eq-frequency-chart/)
- [Vocal EQ Guide — Avid Pro Tools](https://www.avid.com/pro-tools/learn/vocal-mixing/vocal-eq)
- [How to EQ Vocals — MuseHub](https://www.musehub.com/learn/how-to-eq-vocals)
- [Vocal EQ in the Mix: The Mistake That Ruins the Tone — Wojtek Wieslawski](https://wojtekwieslawski.com/tutorials/vocal-eq-in-the-mix/)
- [Metal Guitar and Bass EQ Guide: Essential Frequencies for Heavy Tones — Komposition101](https://www.komposition101.com/blog/essential-guitar-and-bass-frequencies-for-killer-metal-tones)
- [EQ Techniques: Neve vs Pultec vs API vs SSL — Gearnews](https://www.gearnews.com/eq-techniques-studio/)
- [Sådan mixer du vokaler: En guide til begyndere — eMastered (DA)](https://emastered.com/da/blog/how-to-mix-vocals)
- [Lydeffekter og produktion — Musik (Grundskole) — Fagportalen](https://www.fagportalen.dk/pensum/grundskole/musik/lydeffekter-og-produktion.html)
- [Vocals over heavy distorted punk/rock guitars — r/audioengineering](https://www.reddit.com/r/audioengineering/comments/zccldm/vocals_over_heavy_distorted_punk_rock_guitars/)
- [Harsh 2k-4k on vocals: how to get rid of harshness — r/AdvancedProduction](https://www.reddit.com/r/AdvancedProduction/comments/10xc5a2/harsh_2k4k_on_vocals_how_to_get_rid_of_harshness/)
- [Develop a sense of EQ: should you be sweeping to find resonances? — r/audioengineering](https://www.reddit.com/r/audioengineering/comments/i8rt8n/develop_a_sense_of_eq_should_you_be_sweeping_to/)
- [Let's end the debate: EQ or compression first on a vocal? — r/audioengineering](https://www.reddit.com/r/audioengineering/comments/i8d7n9/lets_end_the_debate_eq_or_compression_first_on_a/)
- [Need help mixing harsh vocals — r/mixingmastering](https://www.reddit.com/r/mixingmastering/comments/xblsnj/need_help_mixing_harsh_vocals/)

## Videos analysed
- [4 Magic Frequencies for Mixing Vocals](https://www.youtube.com/watch?v=2XSYC4lNgIM) (Hardcore Music Studio)
- [Vocal Mixing Techniques for Metal Music](https://www.youtube.com/watch?v=o_2nnlVkVd4) (Joey Sturgis Tones)
- [Mixing Perfect Rock Vocals - With Attitude!](https://www.youtube.com/watch?v=C8PRw_fN2Ps) (Spinlight Studio)
