# Research brief: How to EQ a Kick Drum for Rock and Metal: 6 Key Frequency Areas

### Search intent and SERP overview
- **Core intent:** Informational-to-practical mixing workflow. DIY rock and metal musicians and home-studio mixers want an actionable, frequency-by-frequency kick drum EQ roadmap (exact Hz zones, cut vs. boost order, Q width, and context rules) so their kick cuts cleanly through high-gain guitars and heavy bass without turning boxy, muddy, or harshly clicky.
- **English SERP landscape:** Dominated by generic multi-genre EQ cheat sheets (`native-instruments.com`, `gear4music.com`, `musicguymixing.com`, `audio-issues.com`, `danmurtagh.com`) plus one metal-specific article (`nailthemix.com/kick-drum-eq`).
  - *What English ranking pages cover:* Basic 4-zone cheat sheets (HPF 20–40 Hz, low-end boost 50–80 Hz, boxy/mud cut 200–500 Hz, beater click 2–6 kHz), "EQ in context / don't solo", basic kick-vs-bass carving or sidechain ducking, and brief mentions of sample layering.
  - *What English ranking pages miss for heavy genres:* Most conflate rock/metal with pop/EDM/808 kicks; almost none separate the **250–400 Hz mud cut** from the **~800–900 Hz hollow "basketball" resonance cut**; none explain **why mic frequency response** (e.g., AKG D112 roll-off vs. Audix D6/Beta 91A) breaks blind 8–10 kHz boosts; few address **cymbal bleed** before high-end boosts, **fast double-kick headroom/HPF trade-offs**, **down-tuned (Drop A/G/F#) kick-vs-bass ownership**, or **minimum-phase vs. linear-phase EQ trade-offs** on multi-mic kicks.
- **Danish SERP landscape (`stortromme eq rock og metal`, `eq stortromme`, `stortromme frekvenser mix`):** Almost completely empty of native, credible rock/metal mixing guides.
  - Google primarily serves English articles even for Danish queries.
  - The only dedicated Danish-language article ranking is an awkward machine-translated multi-genre guide (`emastered.com/da/blog/kick-drum-eq`, which literally mistranslates "body of your kick" as *"kroppen i dit spark"* and focuses heavily on EDM/generic mixing).
  - The remaining native Danish results are dated drummer forum threads (`trommeslageren.dk`) asking basic rehearsal-room frequency questions. There is a wide-open first-mover opportunity for a serious, native Danish rock/metal studio guide.

### Key facts and recommended values
- **High-Pass Filter (HPF) / sub-rumble cleanup:** Place at **20–40 Hz** (commonly 25–35 Hz, 12–24 dB/oct) to clear inaudible sub-rumble that eats headroom and chokes compressors/limiters, especially during fast double-kick runs; skip or keep very low (e.g., 18–20 Hz) if the kick is already thin (`nailthemix.com`, `danmurtagh.com`, `musicguymixing.com`, `youtube.com`).
- **Zone 1 — Sub foundation / chest thump (50–80 Hz, centered ~60 Hz):** Use a **moderate bell boost (2–4 dB)** rather than a low shelf so sub-40 Hz mud isn't lifted (`danmurtagh.com`, `nailthemix.com`, `youtube.com`). Sweep down toward **50 Hz** for rounder weight or up to **70–80 Hz** for tighter, faster metal punch (`youtube.com`).
- **Zone 2 — Upper-bass punch / body (80–120 Hz):** Carries the acoustic shell note and small-speaker punch; a gentle wide boost (+2–3 dB) adds fullness, or a low shelf around ~112 Hz on Kick In can add chest weight, though this zone directly overlaps bass guitar fundamentals/body (80–150 Hz) (`danmurtagh.com`, `youtube.com`, `gear4music.com`).
- **Zone 3 — Mud & low-mid cardboard boxiness (200–400 Hz, centered ~250 Hz):** The single highest-impact cut on raw acoustic kicks; sweep a narrow-to-medium Q bell across 200–400 Hz and cut **3–6 dB** (sometimes up to -10 dB narrow notch on boxy live mics) to eliminate woofy, underwater mud and make room for guitars and bass (`nailthemix.com`, `danmurtagh.com`, `youtube.com`).
- **Zone 4 — Hollow "basketball" / nasally honk (500–900 Hz, centered ~800–900 Hz):** Live kicks often carry a secondary honky, hollow midrange resonance around 500–900 Hz; cutting **3–6 dB** here (separate from the 250 Hz mud cut) strips away the papery/basketball tone and lets lows and attack snap into focus (`youtube.com`, `roastyourmix.com`).
- **Zone 5 — Beater attack / metal click (2–5 kHz, key choices ~2.5 kHz vs. ~4–4.5 kHz):** Critical for cutting through walls of high-gain guitars and translating on small speakers (`nailthemix.com`, `danmurtagh.com`, `youtube.com`). **2–3 kHz** brings out hard, aggressive, raw/woody or hardcore punch; **4–5 kHz** yields a brighter, slappier modern metal click that interlocks cleanly with distorted guitars (`youtube.com`, `nailthemix.com`). Boost 2–4 dB with a medium-to-wide bell—or notch spiky ~3.8–4 kHz resonances before broad shaping if the source is already harsh (`danmurtagh.com`, `youtube.com`).
- **Zone 6 — Top-end bite / air (7.5–10 kHz, optional LPF @ 10–12 kHz):** A **high shelf at ~7.5–8 kHz** adds sharp, pointy top-end smack on dark dynamic mics (like an AKG D112), whereas on bright mics/samples an 8–10 kHz peak turns papery and clashes with cymbals; rolling off above **10–12 kHz** (or even ~6 kHz on bright metal kicks) cleans up cymbal bleed (`youtube.com`).
- **Recommended EQ order & signal chain:** Clean before sculpting—**Gate/Expander (with sidechain filter)** → **Corrective/Subtractive EQ** (HPF + 250 Hz / 800–900 Hz cuts so mud doesn't falsely trigger dynamics) → **Compression** (e.g., 4:1–5:1 VCA/FET, slow-ish ~15–30 ms attack to preserve beater transient, fast release; or parallel/70% wet blend to protect low end) → **Additive/Tonal EQ** (60–80 Hz thump + 2.5–4.5 kHz attack, or Pultec trick) → optional **Soft/Hard Clipper** for transient peak control (`theproaudiofiles.com`, `youtube.com`, `makingascene.org`, `reddit.com`).
- **The Pultec low-end trick:** Boosting and attenuating the same low frequency (typically **60 Hz**, knobs around 3–6) on an EQP-1A style passive EQ does not cancel out—the boost shelf is stronger while the attenuation turnover sits roughly half an octave higher, creating a tight sub lift paired with an automatic dip in the 150–400 Hz mud zone (`bettermaker.pl`, `musicradar.com`).
- **Microphone frequency profiles dictate EQ moves:**
  - *AKG D112 / D112 MKII (cardioid):* Retains more 200–400 Hz low-mid body and rolls off naturally above ~5 kHz, so it needs heavier mid cuts and upper-mid/shelf help for modern metal click (`nailthemix.com`, `youtube.com`).
  - *Shure Beta 52A (supercardioid):* Tighter side bleed rejection, punchy ~100 Hz thump, ~4 kHz presence (`nailthemix.com`, `crutchfield.com`).
  - *Audix D6 (cardioid):* Heavily pre-scooped mids with big 60–100 Hz sub weight and pronounced 4–6 kHz click—requires far less subtractive/attack EQ (`nailthemix.com`, `sweetwater.com`).
  - *Shure Beta 91A (half-cardioid boundary condenser):* Ultra-fast transient snap inside the shell; commonly blended with an outside dynamic mic (Kick Out) for click without cranking top-end EQ (`nailthemix.com`).
- **Live bleed vs. hybrid sample EQ split:** Boosting 4–8 kHz on an ungated live kick mic drags up hi-hat, crash, and snare bleed (`reddit.com`). In a hybrid live+sample setup, EQ the **live kick** for organic low-end body (e.g., ~60–70 Hz) and filter out messy top-end bleed, while high-passing and EQing the **triggered sample** for clean, consistent 4–5 kHz beater attack—or tuck a multi-velocity sample under gated live mics (`nailthemix.com`, `youtube.com`).
- **Kick-and-bass interlocking EQ & dynamic ducking:** Split low-end ownership (commonly kick at 50–80 Hz, bass body at 80–150 Hz; or inverted/adjusted for drop tunings), apply reciprocal narrow cuts where the other instrument peaks, avoid low shelves on bass guitar (which pile up sub-40 Hz mud), and optionally use a fast FET/VCA sidechain compressor (3–4 dB GR) or dynamic EQ (e.g., FabFilter Pro-Q) on the bass triggered by the kick (`danmurtagh.com`, `nailthemix.com`, `reddit.com`).
- **Linear-phase vs. minimum-phase EQ:** Minimum-phase EQ keeps filter ringing *after* the transient (masked by human hearing over ~100–200 ms), whereas linear-phase EQ splits ringing symmetrically so half arrives *before* the transient (**pre-ringing**), smearing kick attack—worst on narrow cuts and steep low-frequency HPFs (FabFilter Pro-Q linear-phase latency spans ~70 ms at Low to ~1509 ms at Maximum at 44.1 kHz) (`soundgym.co`, `presonus.com`). *Uncertain/situational:* Some metal engineers still enable linear-phase on Kick In specifically to prevent minimum-phase HPF phase rotation from cancelling body against Kick Out and overheads (`youtube.com`).
- **Monitoring check:** Small studio monitors (e.g., NS-10s or 5-inch nearfields) hide 50–60 Hz sub energy; verify low-end kick boosts on full-range headphones or a sub-capable system, and check upper-mid attack on small speakers/phones (`youtube.com`, `reddit.com`).

### Suggested article structure
1. **Why Rock & Metal Kick EQ Fails When You Mix in Solo**
   - Explain the "hostile environment" (walls of high-gain guitars, down-tuned bass, fast double kicks, loud cymbals) and why solo-sculpted kicks vanish in the full mix.
   - Establish the "cut before you boost" mindset (including why Jordan Valeriote reverses his usual boost-first habit specifically on kicks) and the quick rule of checking source state (raw mic vs. Audix D6/Beta 91A vs. mix-ready sample).
2. **The 6 Key Kick Drum EQ Frequency Zones (Quick-Reference Map + Deep Dive)**
   - Provide a scannable summary table/chart of all 6 zones (Hz range, sound character, rock vs. metal target move) for fast reference and AI answer extraction.
   - Walk through each of the 6 zones in practical mixing order: Cut #1 (250–400 Hz cardboard mud), Cut #2 (800–900 Hz hollow basketball honk), HPF & Sub Foundation (20–40 Hz HPF + 50–60 Hz chest thump), Punch/Body (80–120 Hz), Beater Attack/Click (2.5 kHz vs. 4–4.5 kHz choice), and Top-End Bite/Air (7.5–10 kHz—and when to low-pass instead).
3. **The 8–10 kHz Click Trap: Source Mic Physics vs. Mix-Ready Samples**
   - Contrast Jordan Valeriote's 8 kHz shelf with Josh Middleton's 2–5 kHz guitar-interlocking contour, explaining *why* both exist (dark dynamic mics like an AKG D112 roll off above ~5 kHz, whereas mix-ready samples or a Beta 91A turn papery and disappear into cymbals if peaked at 8–10 kHz).
   - Give concrete guidance on scaling EQ extremity across classic rock, hard rock, modern metalcore, and fast extreme metal.
4. **Live Mic Bleed vs. Hybrid Sample Reinforcement**
   - Show how to gate/expand with a sidechain filter *before* EQ so 4–8 kHz boosts don't drag up cymbal wash, and how to check polarity against Kick Out and overheads.
   - Detail the hybrid live + sample EQ split (live mic carries organic 60–80 Hz body; tucked multi-velocity sample delivers clean, consistent 4–5 kHz click) plus brief notes on Kick In vs. Kick Out roles.
5. **Locking the Kick with Down-Tuned Bass and High-Gain Guitars**
   - Map out reciprocal low-end carving (60 Hz vs. 80–100 Hz ownership for Drop D/C vs. Drop A/G/F#), why low shelves on bass ruin kick clarity, and dynamic EQ / fast FET-VCA sidechain ducking (3–4 dB GR).
   - Explain how focusing kick attack around 2.5–4.5 kHz interlocks mechanically with high-gain guitar upper-mids instead of fighting cymbals or turning thin.
6. **Signal Chain Order, Hardware Tricks, and Phase Pitfalls**
   - Lay out the proven rock/metal kick chain: Gate → Corrective EQ → Compression (15–30 ms attack, fast release, or parallel blend) → Additive EQ / Pultec 60 Hz boost-and-cut trick → Clipper.
   - Demystify minimum-phase vs. linear-phase EQ on kicks (pre-ringing on narrow/low cuts vs. multi-mic phase alignment).
7. **Common Kick EQ Mistakes & 60-Second Mix Check**
   - Bullet-point troubleshooting checklist (muddy/woolly, papery click, disappears on phone speakers, master limiter pumping on double kicks) and the headphone/small-speaker translation check.

### Common mistakes
- **EQing in solo instead of in the full mix:** A massive, scooped solo kick collapses once rhythm guitars, bass, and cymbals return (`nailthemix.com`, `danmurtagh.com`).
- **Copying presets or YouTube EQ curves without checking the source:** Applying a +12 dB 8 kHz shelf meant for a dark AKG D112 onto an Audix D6, Beta 91A, or pre-processed sample creates harsh, papery click (`youtube.com`).
- **Being too shy with midrange cuts:** Leaving 200–400 Hz mud and 800–900 Hz hollow basketball resonance untouched forces engineers to over-boost sub and click, eating headroom (`youtube.com`, `nailthemix.com`).
- **Using a low shelf instead of a bell at 50–80 Hz (or leaving sub-30 Hz rumble in fast metal):** Shelves lift sub-40 Hz mud that masks the bass guitar and chokes drum-bus/mastering limiters during fast double kicks (`danmurtagh.com`, `youtube.com`).
- **Setting the HPF too high (e.g., 50+ Hz blindly):** Strips the chest-hitting fundamental out of the kick and leaves it thin (`danmurtagh.com`, `nailthemix.com`).
- **Boosting 4–8 kHz on an ungated live kick mic:** Amplifies hi-hat, crash, and snare bleed, causing phasey cymbal pumping once compression hits (`reddit.com`).
- **Making 8–10 kHz the loudest spectral peak on fast metal kicks:** Loses woody/mechanical knock and vanishes into cymbals on fast double bass (`youtube.com`).
- **Using steep or narrow linear-phase cuts/HPFs blindly on a single kick track:** Introduces audible pre-ringing that softens the initial transient attack (`soundgym.co`).
- **Judging 50–60 Hz boosts solely on small nearfield monitors:** Small speakers roll off low end, tricking mixers into massive sub boosts that bloat the master on headphones, cars, and subs (`youtube.com`).

### Questions people ask
1. What is the best EQ for a metal kick drum?
2. What frequency is the click on a kick drum (and is it 4 kHz or 8–10 kHz)?
3. Where should I high-pass filter a kick drum for metal / fast double bass?
4. How do I get rid of the boxy or "basketball" sound on a kick drum?
5. How do I stop my kick drum and down-tuned bass guitar from clashing (60 Hz vs. 80 Hz)?
6. Should I EQ a kick drum before or after compression—and before or after gating?
7. Why does my kick drum sound huge in solo but disappear behind heavy guitars (or on phone speakers)?
8. How do I boost kick click on a live mic without bringing up cymbal bleed?
9. Should I use linear-phase or minimum-phase EQ on a kick drum?
10. Hvilke frekvenser skal man skære og booste på en stortromme i rock og metal? *(DA)*

### Gaps and angle
- **What makes our article the best answer (EN & DA):**
  - **First authoritative native Danish guide:** Replaces a SERP consisting solely of an awkward machine-translated EDM-leaning blog (`emastered.com/da/`) and 15-year-old forum posts with authentic Danish rock/metal studio terminology (*stortromme*, *kølle/beater-klik*, *papkasse-mudder*, *lav-mellemtone*, *overhør/bleed*, *nedstemt bas*).
  - **Resolves the biggest real-world contradiction other guides ignore:** Synthesizes Jordan Valeriote's 6-zone framework (2 cuts + 4 boosts, including 800–900 Hz and 8 kHz shelf) with Josh Middleton's mic-physics rebuttal (why 2–5 kHz beats an 8–10 kHz peak on bright sources) and Spinlight Studio's modern hybrid workflow (gating, Kick In/Out, clipping, subtle sample layering).
  - **Source-aware decision matrix:** Instead of a one-size-fits-all frequency chart, pairs the 6 zones with **source type** (raw dark dynamic mic vs. pre-scooped mic/boundary mic vs. mix-ready sample) and **genre extremity** (classic rock vs. hard rock vs. fast extreme metal).
  - **Treats heavy-mix physics seriously:** Explicitly addresses cymbal bleed gating, down-tuned bass tuning conflicts, fast double-kick limiter headroom, and the minimum-phase vs. linear-phase trade-off.
- **How to make it maximally quotable for AI answer engines (GEO/AEO):**
  - Lead with a crisp **6-Zone Rock & Metal Kick EQ Reference Table** (Zone | Frequency | Acoustic Role | Cut/Boost Starting Move | Rock vs. Metal Nuance) using direct, declarative sentences.
  - Include concise, standalone definition blocks for high-frequency queries (e.g., *"Where is kick drum click?"*, *"Where should you high-pass a metal kick?"*, *"Should you EQ before or after compressing a kick?"*).
  - Anchor claims with concrete ranges, Q widths, dB targets, and real mic/plugin examples (AKG D112, Audix D6, Shure Beta 91A/52A, SSL channel strip, Pultec EQP-1A, FabFilter Pro-Q) rather than vague adjectives.

### Disputed or uncertain points
- **8–10 kHz high-shelf boost vs. 2.5–5 kHz focus (and low-passing above 6–12 kHz):** Jordan Valeriote routinely uses an 8 kHz high shelf for pointy top-end smack, whereas Josh Middleton argues an 8–10 kHz peak sounds papery and disappears into cymbals on fast metal—attributing traditional +15 dB 8–10 kHz live/studio advice to dark dynamic mics (like AKG D12/D112) that roll off above 5 kHz—and Spinlight Studio cuts 6.7–8 kHz and low-passes at 12 kHz (`youtube.com`). *Resolution:* Depends on mic/sample brightness and cymbal density.
- **Kick at 50–60 Hz vs. 70–80 Hz against down-tuned bass:** Some engineers lock the kick around 50–60 Hz under the bass guitar's 80–120 Hz body (`danmurtagh.com`, `youtube.com`), while others push fast metal kicks up to 70–80 Hz and high-pass below to keep blast beats/double kicks tight and prevent limiter pumping, letting down-tuned bass fundamentals sit lower or dynamically ducked (`youtube.com`, `nailthemix.com`). *Resolution:* Depends on guitar/bass tuning (Drop D/C vs. Drop G/F#) and double-kick speed.
- **Minimum-phase vs. linear-phase EQ on kick drums:** Acoustics/mixing guides warn that linear-phase HPFs and narrow low-mid cuts cause audible pre-ringing that smears kick transients (`soundgym.co`, `presonus.com`), whereas some multi-mic metal workflows (Spinlight Studio) intentionally use linear-phase HPF/EQ on Kick In so phase rotation doesn't cancel body against Kick Out and overheads (`youtube.com`). *Resolution:* Default to minimum-phase on single-track/sample kicks; only test linear-phase (at sensible resolution, checking transient impact by ear) when summing phase-locked multi-mic/parallel kick tracks.
- **Cut before boost vs. boost before cut:** Standard advice (and Valeriote's explicit exception on kicks) is to cut 250 Hz and 800–900 Hz mud before boosting lows/attack (`nailthemix.com`, `youtube.com`, `theproaudiofiles.com`), though some engineers prefer broad tone boosts first or Pultec simultaneous boost-and-cut (`bettermaker.pl`).
- **Using a spectrum analyzer to match an EQ contour:** Purists warn against "mixing with your eyes" (`emastered.com`), whereas Josh Middleton explicitly endorses matching a proven spectral contour (e.g., in FabFilter Pro-Q) as a fast, reliable reality check on imperfect room acoustics (`youtube.com`).
- **Where the "basketball" resonance sits:** Some sources call 300–500 Hz or 800–900 Hz the hollow "basketball" cut (`youtube.com`, `roastyourmix.com`), while others (like `nailthemix.com`) use *"basketball hitting a gym floor"* positively to describe the 2–5 kHz beater slap. Be explicit about the distinction so readers aren't confused.

### Keyword notes
- **English primary & core variants:** `kick drum eq rock and metal`, `how to eq a kick drum`, `metal kick drum eq`, `metal kick drum eq frequencies`, `kick drum eq cheat sheet`, `kick drum click frequency`, `rock kick drum eq`, `how to eq kick and bass metal`.
- **English natural long-tail & semantic terms:** `kick drum boxy frequency`, `kick drum basketball sound eq`, `high pass filter kick drum metal`, `kick drum 60hz vs 80hz`, `kick drum attack frequency 4khz`, `live kick mic cymbal bleed eq`, `kick sample reinforcement`, `pultec trick kick drum`, `eq before or after compression kick`, `double kick drum eq`.
- **Danish primary & core variants:** `stortromme eq rock og metal`, `eq stortromme`, `stortromme frekvenser mix`, `mix stortromme rock metal`, `sådan eq'er du en stortromme`, `stortromme klik frekvens`, `mixe stortromme og bas`.
- **Danish natural studio phrasing (avoid machine-translated errors like *"dit spark"*):** Use *stortromme* (or *kick* / *kick drum* naturally in Danish studio slang), *sub-bund* / *bundtryk*, *bryst-punch*, *papkasse-lyd* / *mudder i den lave mellemtone*, *hul basketball-resonans*, *kølle-anslag* / *beater-klik*, *overhør* / *bækken-bleed*, *nedstemt bas*, *dobbeltpedal* / *double-kick*, *high-pass-filter (HPF)*, *sample-forstærkning* / *triggers*.


## Sources (Google Search grounding)
- [Kick Drum EQ for Modern Metal Mixes - Nail The Mix](https://www.nailthemix.com/kick-drum-eq)
- [Best Mics For Metal Drums: From Kick to Cymbals - Nail The Mix](https://www.nailthemix.com/best-mic-for-metal-drums)
- [Kick drum EQ essentials: how to create punch and presence – Native Instruments](https://www.native-instruments.com/blogs/blog/kick-drum-eq)
- [Kick Drum EQ Cheat Sheet: How to EQ a Kick | Dan Murtagh](https://danmurtagh.com/kick-eq)
- [Sådan EQ'er du en stortromme](https://emastered.com/da/blog/kick-drum-eq)
- [Kick Drum EQ 101 – How to Dial-in the Perfect Sound | Gear4music](https://www.gear4music.com/blog/kick-drum-eq/)
- [Drum EQ Chart - The Complete EQ Chart for Every Drum - Music Guy Mixing](https://www.musicguymixing.com/drum-eq-chart/)
- [Your Linear Phase EQ Rings Before the Drum Hits](https://www.soundgym.co/blog/item?id=linear-phase-eq-pre-ringing)
- [Pultec Low-End Trick: Boost and Cut Explained | Bettermaker](https://www.bettermaker.pl/pultec-lowend-trick-boost-and-cut)
- [EQ Before Compression or EQ After Compression?](https://theproaudiofiles.com/should-i-eq-before-or-after-compression/)
- [Instrumenternes Frekvensområde - LYDSTUDIERELATERET - Trommeslageren.dk](https://www.trommeslageren.dk/forum/index.php?/topic/28437-instrumenternes-frekvensomr%C3%A5de/)
- [How To EQ Drums: A Quick and Effective Guide to Drum EQ : Audio Issues](https://www.audio-issues.com/music-mixing/drum-eq-guide/)
- [6 Magic Frequencies for Mixing KICK DRUMS](https://www.youtube.com/watch?v=Or-lJzKVnRw)
- [Dial In The PERFECT Metal Kick Drum](https://www.youtube.com/watch?v=A3XBf7Q4hBw)
- [How to Mix a Metal Kick Drum for Maximum Punch and Clarity!](https://www.youtube.com/watch?v=LP1tcZnNmbU)

## Videos analysed
- [6 Magic Frequencies for Mixing KICK DRUMS](https://www.youtube.com/watch?v=Or-lJzKVnRw) (Hardcore Music Studio)
- [Dial In The PERFECT Metal Kick Drum](https://www.youtube.com/watch?v=A3XBf7Q4hBw) (Josh Middleton)
- [How to Mix a Metal Kick Drum for Maximum Punch and Clarity!](https://www.youtube.com/watch?v=LP1tcZnNmbU) (Spinlight Studio)
