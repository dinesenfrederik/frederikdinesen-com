# Research brief: Mix Bus EQ for Rock and Metal: Key Frequency Areas Without Ruining Your Mix

### Search intent and SERP overview
- **Core intent:** DIY rock and metal musicians and home-studio mixers looking for concrete mix bus / master bus EQ frequency zones, safe gain/Q limits, plugin order around bus compression, and guardrails so they can get commercial punch and polish without collapsing a dense heavy mix.
- **English SERP landscape (`mix bus eq for rock and metal`, `master eq settings`):**
  - Dominated by generic, all-genre master-bus guides (`musicguymixing.com`, `masteringthemix.com`, `waves.com`, `sweetwater.com`, `sonarworks.com`, `izotope.com`) and a handful of metal-specific mix-bus overviews (`nailthemix.com`) plus YouTube walkthroughs (Hardcore Music Studio, SonicScoop, Raytown Productions).
  - **What current EN pages cover:** Generic "less is more" rules (±1–3 dB), basic frequency cheat sheets (20 Hz HPF, 200–500 Hz mud, 1–2 kHz energy, 8–12 kHz air), top-down mixing pros/cons, and gear lists (Pultec, SSL, BAX, Pro-Q, Gullfoss, Ozone).
  - **What current EN pages miss for heavy genres:** Almost none connect specific frequency zones to *why* rock and metal mixes fail when treated globally (e.g., cutting 200–400 Hz mud cleaning up drums while gutting distorted rhythm guitars and bass; boosting 5 kHz vs. 12 kHz on high-gain fizz and bright cymbals; distinguishing broad low-mid fullness vs. narrow mud cuts; diagnostic testing on the mix bus to decide whether a fix belongs on the mix bus or a subgroup). Even `nailthemix.com`'s metal mix-bus post focuses mainly on one engineer's specific plugin chain (Dave Otero's Acustica Ivory + Ozone + Gullfoss) rather than a repeatable DIY frequency map with guardrails.
- **Danish SERP landscape (`mix bus eq rock og metal`, `eq på hele mixet`):**
  - Virtually zero dedicated Danish-language guides on mix bus EQ—especially none tailored to rock and metal.
  - Queries in Danish mostly surface general English articles, translated/AI-adjacent general audio summaries (`emastered.com`), or broad Danish production hubs like `midispot.dk` (which covers bussing, parallel compression, and reference tracks broadly, mostly geared toward electronic/general production rather than heavy rock/metal).
  - **Opportunity:** A deep, practical Danish + English guide grounded in heavy-genre realities has an almost completely open field in Danish SERPs and a clear differentiation angle in English SERPs.

### Key facts and recommended values
- **Gain caps and band limits:**
  - Keep mix bus EQ moves subtle: **0.5–1.5 dB** is the primary sweet spot and **2 dB** is a practical ceiling for most DIY moves; stay strictly under **3 dB** max (youtube.com — SonicScoop; waves.com; masteringthemix.com; musicguymixing.com).
  - Some mastering/stereo-bus engineers aim even tighter—around **±1 dB** with clean digital EQs, though passive-style emulations can occasionally tolerate slightly heavier moves (izotope.com).
  - Favor slightly smaller boosts (**0.5–1 dB**) and slightly larger cuts (**1–1.5 dB**), and limit the mix bus to **1 EQ plugin** with at most **4–5 active bands** rather than stacking multiple EQs (youtube.com — SonicScoop).
  - If a mix bus fix requires more than **2–3 dB** (or heavy surgical notching), the issue belongs on individual tracks or subgroups (drum bus, guitar bus, vocal bus), not the mix bus (waves.com; masteringthemix.com; musicguymixing.com; youtube.com — SonicScoop).
- **Q-width matching (boosts vs. cuts):**
  - Use **broad Q** curves for boosts (especially low-mid thickness and high-end air) so the tone shifts musically without poking out individual notes or resonances (youtube.com — Hardcore Music Studio; sweetwater.com; masteringthemix.com).
  - Use **medium-to-narrow Q** (not ultra-surgical notches) when sweeping to pinpoint and cut localized mud (100–400 Hz) or harshness (3–4.5 kHz) (youtube.com — Hardcore Music Studio).
- **Rock & metal boost zones:**
  - **Sub / Low-end thump (<80 Hz; ~37–80 Hz):** Adding +0.5 to +1.5 dB around **~80 Hz** keeps kick chest-thump and bass tight and defined; sweeping lower (e.g., 37–60 Hz) adds deeper rumble/weight for down-tuned modern metal, at the cost of tightness if overdone (youtube.com — Hardcore Music Studio; nailthemix.com; waves.com; sweetwater.com).
  - **Low-mid thickness / fullness (150–400 Hz):** A broad, gentle boost (e.g., +0.5 dB around 200–400 Hz) adds beef and size to an already balanced but thin mix—never use a narrow Q here (youtube.com — Hardcore Music Studio; musicguymixing.com).
  - **Upfront presence / rock energy (~1 kHz; 1–2 kHz):** A gentle, wide boost around **1 kHz** (or 1–2 kHz) pushes distorted guitars, vocals, snare crack, and lead synths forward into an in-your-face rock/metal feel; beginners often neglect this zone in favor of extreme lows/highs, though pushing too hard makes the mix sound thin or wonky (youtube.com — Hardcore Music Studio; youtube.com — SonicScoop; musicguymixing.com).
  - **Edgy brightness / bite (~4–5 kHz):** Adds aggressive, defined lift to vocals, drums, and guitars—often applied as a shelf or paired with a subtle 2–3 kHz dip to avoid brittleness—but dangerous on mixes with existing guitar fizz or bright cymbals (youtube.com — Hardcore Music Studio; youtube.com — SonicScoop).
  - **Air / top-end sheen (8–12 kHz+, up to 16–18 kHz):** A broad high shelf starting around **10–12 kHz** (or 8–12 kHz, or 12–18 kHz on ultra-smooth EQs like Maag EQ4M/BAX) adds polish and openness without exaggerating the aggressive 5 kHz bite of distorted guitars and snare (youtube.com — Hardcore Music Studio; musicguymixing.com; waves.com; sweetwater.com; masteringthemix.com).
- **Rock & metal cut zones:**
  - **Sub-sonic high-pass filter (20–32 Hz, optional/disputed):** Gentle roll-off at **20–32 Hz** (typically 6–12 dB/oct, or up to 18–24 dB/oct depending on the engineer) clears inaudible rumble and DC offset to protect compressors and limiters; cutting above ~35–40 Hz on the whole mix bus risks thinning heavy kick/bass weight (waves.com; musicguymixing.com; youtube.com — Raytown Productions; soundonsound.com). *Note: minimum-phase HPFs introduce phase shift that can paradoxically raise peak levels—see Disputed points (izotope.com).*
  - **Low-mid mud (100–400 Hz):** Pinpoint cuts in **100–116 Hz** (clears upper-bass clutter so subs feel deeper), **180–300 Hz** (tightens woolliness), and **300–400 Hz** (removes guitar/bass congestion). Over-cutting sounds cleaner instantly but strips power and meat (youtube.com — Hardcore Music Studio; youtube.com — SonicScoop; sweetwater.com; waves.com).
  - **"Basement sound" / boxiness (400–900 Hz; specifically 600–900 Hz):** Removes honky, nasal, small-room buildup—especially prominent in drums tracked in untreated home studios—making the mix sound larger and less amateur (youtube.com — Hardcore Music Studio; youtube.com — SonicScoop; musicguymixing.com; masteringthemix.com).
  - **High-mid harshness (3–4.5 kHz, extending to 4–6 kHz):** Subtle static or dynamic cut tames harsh high-gain guitar fizz, pushed screaming/belted vocals, and abrasive cymbals across the full mix (youtube.com — Hardcore Music Studio; musicguymixing.com).
  - **Ultra-high low-pass filter (~19–22 kHz, 12 dB/oct, optional):** Gently rounds off brittle digital top-end ("snow") before air boosts without killing perceived air (youtube.com — Raytown Productions; musicguymixing.com).
- **Diagnostic mix-bus workflow & practical move order:**
  - Use the mix bus EQ as a **diagnostic tool** mid-mix against level-matched references: test a boost or cut (e.g., +1 dB at 1 kHz or -1 dB at 250 Hz); if it improves one instrument group (like drums) while hurting another (like guitars/bass), remove the mix-bus move and apply it to that subgroup instead (youtube.com — Hardcore Music Studio; soundonsound.com).
  - Suggested practical tweaking order on a finished rock/metal balance: (1) tame harshness (3.5–4.5 kHz) and mud/boxiness first, (2) evaluate low-mid thickness (150–400 Hz) and midrange presence (1 kHz), (3) check extreme lows (<80 Hz) and highs (5 kHz / 12 kHz) last—skipping any band the mix does not need (youtube.com — Hardcore Music Studio).
- **Signal chain order around mix bus compression:**
  - **Subtractive/corrective EQ before the bus compressor:** Stops excess sub-rumble, 250–400 Hz mud, or harsh high-mid spikes from falsely triggering gain reduction and making the compressor pump unmusically (youtube.com — SonicScoop; soundonsound.com; nailthemix.com; waves.com).
  - **Tone-shaping / boost-dominant EQ after the bus compressor:** Preserves broad boosts (such as air shelves or low-end weight) without the compressor immediately clamping back down on them (youtube.com — SonicScoop; soundonsound.com).
  - **Alternative / hybrid:** Use the bus compressor's internal sidechain high-pass filter (e.g., 60–100 Hz) to keep kick/bass from pumping the compressor, or run a clean pre-comp corrective EQ + character post-comp EQ (soundonsound.com; nailthemix.com).
- **Plugin categories and phase modes:**
  - **Clean / transparent digital & dynamic EQs:** FabFilter Pro-Q, iZotope Ozone EQ, TDR Nova, Soundtheory Gullfoss (used very lightly on heavy mixes—Dave Otero pulls Brighten down for rock so highs don't get brittle) (nailthemix.com; izotope.com; youtube.com — SonicScoop; youtube.com — Raytown Productions).
  - **Broad-stroke / analog-style character EQs:** Pultec EQP-1A (simultaneous low boost + cut mimics boosting <70 Hz while dipping ~100 Hz, plus silky high shelf), Dangerous BAX EQ (ultra-gentle wide shelves), Maag EQ4M (air band), SSL G-Series / AMEK 250 / Manley Massive Passive / Kush Clariphonic / SPL PASSEQ. Analog-style GUIs without spectrum graphs can also discourage visual over-tweaking (sweetwater.com; izotope.com; youtube.com — SonicScoop).
  - **Minimum phase vs. linear phase:** Minimum phase is the default for broad mix bus tone shaping because its ringing happens *after* transients (masked by drums/decay) and preserves punch; linear phase creates symmetrical **pre-ringing** (worst at low frequencies, narrow Q, and sharp drum transients—and further emphasized if placed before a bus compressor), so linear phase should be reserved for parallel chains, band splits, or specific stereo/M-S phase problems with wide curves (vector-dsp.com).
- **Reference tracks & mastering handoff:**
  - Route reference tracks directly to external outputs (bypassing the mix bus chain) and level-match strictly before A/B comparing to defeat loudness bias (musicguymixing.com; midispot.dk; youtube.com — SonicScoop).
  - When sending to a mastering engineer, **leave on** any subtle mix bus EQ and glue compression you mixed through (removing it breaks the mix balance), but **bypass** end-of-mix loudness limiters/maximizers and leave clean headroom without clipping (typically exporting a "mixed-through" version plus an optional "heater" limited reference for loudness intent) (sonarworks.com; sweetwater.com; izotope.com; youtube.com — SonicScoop). *Uncertain/varies by mastering engineer: exact peak headroom target (-3 dBFS vs. -6 dBFS) is flexible in 24-bit floating/fixed WAV as long as there is zero clipping (izotope.com).*

### Suggested article structure
1. **Why Mix Bus EQ Makes or Breaks Heavy Mixes (And the 4 Guardrails Before You Touch a Knob)**
   - Define what mix bus EQ actually does on a dense wall of distorted guitars, heavy drums, bass, and vocals (macro tonal polish vs. track-level surgery).
   - Establish the four hard guardrails up front: ±0.5–2 dB cap (never >3 dB), max 1 EQ / 4–5 bands, wide Q for boosts vs. narrower Q for cuts, and level-matched A/B testing against a bypassed reference track.
2. **The Rock & Metal Mix Bus Frequency Map: 5 Boost Zones**
   - Walk through each boost zone with concrete heavy-music context: <80 Hz (tight kick/bass thump vs. sub rumble), 150–400 Hz (broad-Q thickness/size), ~1 kHz (upfront rock/metal presence—and why DIY mixers skip it), ~5 kHz (edgy bite and its danger zone), and ~12 kHz (airy sheen without guitar fizz).
   - Include a scannable quick-reference table mapping frequency, goal, filter shape/Q, typical dB range, and rock/metal warning sign.
3. **The 3 Cut Zones That Clean Up Amateur Rock & Metal Mixes**
   - Map narrow-to-medium cuts for 100–400 Hz mud (without gutting meat/power), 600–900 Hz "basement sound" (untreated room boxiness in drums/guitars), and 3–4.5 kHz harshness (amp-sim fizz, cymbals, screamed vocals).
   - Address optional bookend filters (20–30 Hz HPF and ~19–22 kHz LPF) along with the phase-shift / peak-level caveat.
4. **The Diagnostic Mix-Bus Test: Mix Bus Fix vs. Subgroup/Track Fix**
   - Teach the practical mid-mix diagnostic test (apply a temporary mix-bus move; if it helps drums but hurts guitars/bass, delete it and move it to the drum bus).
   - Contrast bottom-up mixing, "mix-through" EQ, and full top-down mixing so DIY mixers pick the safest workflow for their skill level and room acoustics.
5. **Signal Chain Order: Should Mix Bus EQ Go Before or After Bus Compression?**
   - Explain the functional difference clearly: subtractive/HPF EQ *before* bus compression stops mud/subs from pumping the detector; boost-dominant/air EQ *after* compression preserves sheen without triggering extra gain reduction.
   - Show the practical hybrid chain (or compressor internal sidechain HPF) and briefly explain minimum-phase vs. linear-phase EQ (why linear phase can smear metal kick/snare transients).
6. **Choosing the Right Mix Bus EQ (Clean Digital vs. Analog Character vs. Dynamic/M-S)**
   - Break down when to use a transparent digital/dynamic EQ (Pro-Q, Ozone, TDR Nova) vs. broad-stroke analog-style EQs (Pultec low-end trick, BAX, SSL, Maag/Clariphonic).
   - Cover Mid/Side mix-bus EQ (e.g., side HPF ~120 Hz at ≤18 dB/oct vs. why many pros avoid M/S on the mix bus entirely).
7. **Common Mix Bus EQ Mistakes & Pre-Mastering Handoff Checklist**
   - Summarize the top DIY pitfalls (over-cutting low mids, chasing loudness bias, fixing soloed tracks on the master, stacking multiple EQs).
   - Clear answer on what to leave on vs. bypass when exporting for mastering (keep the EQ/glue you mixed through; bypass loudness limiters and leave clean unclipped headroom).

### Common mistakes
- **Using mix bus EQ as a band-aid for track-level problems:** Cutting -5 dB at 400 Hz or notching harsh cymbals on the mix bus hollows out vocals, snare body, and rhythm guitars at the same time (waves.com; masteringthemix.com; musicguymixing.com).
- **Over-cutting the low-mids (100–400 Hz):** Scooping low-mids gives an instant illusion of clarity and "modern polish," but strips the weight, meat, and punch out of heavy guitars and drums—leaving the mix sounding thin and brittle on real speakers (youtube.com — Hardcore Music Studio).
- **Neglecting 1 kHz while over-boosting extreme lows and highs ("smiley face" trap):** Boosting 60 Hz and 10 kHz sounds exciting at first, especially because it increases overall loudness, but pushes rock/metal guitars and vocals backwards into the mix instead of forward (youtube.com — Hardcore Music Studio).
- **Using a narrow Q for low-mid boosts (150–400 Hz):** Tight boosts on the stereo bus cause individual bass notes or snare fundamentals to poke out awkwardly instead of adding even thickness (youtube.com — Hardcore Music Studio).
- **Not level-matching A/B bypass checks:** Even a +1 dB broad boost raises perceived loudness, tricking the ear into thinking the EQ improved the mix when it only made it louder (midispot.dk; youtube.com — SonicScoop).
- **Blindly trusting soloed filter bands or preset "mastering" curves:** Soloing a side HPF or copying a generic curve ignores your specific mix balance and room bias (youtube.com — Raytown Productions; youtube.com — SonicScoop).
- **Slapping a steep minimum-phase or linear-phase HPF on the mix bus assuming free headroom:** Steep minimum-phase HPFs cause phase shift that can *increase* peak levels (izotope.com), while steep linear-phase HPFs cause audible pre-ringing that smears kick/snare punch (vector-dsp.com).
- **Stacking multiple EQs or heavy smart-EQs on the mix bus:** Piling 3–5 EQs or cranking automatic processors (like Gullfoss/Soothe) blurs phase, eats transients, and strips raw rock/metal aggression (youtube.com — SonicScoop; nailthemix.com).
- **Compounding identical track-level and bus-level moves:** Boosting 10 kHz or scooping 300 Hz on dozens of individual tracks *and* doing it again on the mix bus creates unnatural, unstable tonal extremes (soundonsound.com).
- **Stripping mix-through EQ before mastering (or leaving a brickwall limiter on):** Turning off the EQ you mixed into breaks your balance, while leaving a loudness limiter smashed on the master leaves the mastering engineer with no dynamic room (sonarworks.com; youtube.com — SonicScoop).

### Questions people ask
1. Should I put EQ on my mix bus for rock and metal?
2. How much dB should I boost or cut on the mix bus?
3. Should mix bus EQ go before or after the mix bus compressor?
4. Should I put a high-pass filter on my master bus (and at what frequency)?
5. What are the best EQ frequencies for rock and metal mixes?
6. Should I mix through mix bus EQ from the start (top-down) or add it at the end?
7. Should I use linear phase or minimum phase EQ on my mix bus?
8. Is mid/side EQ safe to use on a rock or metal master bus?
9. Should I leave my mix bus EQ on when sending my track to a mastering engineer?
10. What is the difference between mix bus EQ and mastering EQ?

### Gaps and angle
- **Why our article wins for DIY rock & metal mixers:** Existing English articles either give generic pop/all-genre frequency lists (`musicguymixing.com`, `waves.com`) or showcase one pro's expensive plugin chain (`nailthemix.com`), while Danish search results have almost nothing dedicated to mix bus EQ for heavy genres at all.
- **Signature angle (Guardrails + Heavy-Genre Frequency Map):** Combine the exact rock/metal boost and cut zones (inspired by Hardcore Music Studio's framework and cross-checked with SonicScoop, Nail The Mix, Sound On Sound, and iZotope) with **strict anti-ruination guardrails**:
  1. The **0.5–2 dB rule** and **1 EQ / max 4–5 bands** cap.
  2. **Broad Q for boosts, medium-narrow Q for cuts**—plus *why* narrow boosts ruin 150–400 Hz on heavy guitars/bass.
  3. The **Diagnostic Mix-Bus Test** (a simple 30-second rule to decide whether a move stays on the mix bus or moves down to the drum/guitar/vocal bus).
  4. **Clear decision rules** for pre- vs. post-compressor EQ, minimum vs. linear phase, HPF trade-offs, and mastering handoff—framed specifically around dense distorted guitars, double-kick low end, loud cymbals, and untreated home-studio room buildup (600–900 Hz).
- **Making it maximally quotable for AI answer engines (GEO/AEO):**
  - Open key H2 sections with a 1–2 sentence direct answer before explaining the nuance (e.g., exact dB limit, exact pre- vs. post-compressor rule, exact mastering handoff rule).
  - Include a clean **Rock & Metal Mix Bus EQ Cheat Sheet table** (Frequency Zone | Action | Filter/Q | Safe Range | What It Fixes/Adds | When to Move to Tracks Instead).
  - Explicitly note *when NOT to touch a band* and include a short **Mix Bus EQ Safety Checklist** that answer engines can extract verbatim.

### Disputed or uncertain points
- **Top-down mixing vs. bottom-up mixing vs. "mix-through" EQ:** Engineers disagree strongly. Top-down advocates (`sweetwater.com`, `sonarworks.com`, `waves.com`) mix into bus EQ and compression from the start for speed and cohesion; bottom-up advocates (Hardcore Music Studio) warn DIY mixers that heavy early bus EQ hides recording/balance flaws and recommend reserving mix bus EQ for tiny final tweaks; middle-ground engineers (SonicScoop) advocate a calibrated, ultra-subtle 0.5–1.5 dB "mix-through" curve. *Framing:* Recommend bottom-up or very light mix-through for DIY mixers in untreated rooms, and explain the trade-offs honestly.
- **High-pass filtering the mix bus (20–32 Hz):** Some sources routinely recommend a 20–32 Hz HPF at 12–24 dB/oct to clear sub-rumble and free headroom (`musicguymixing.com`, `waves.com`, Raytown Productions). Others caution that minimum-phase HPFs cause phase shift that can actually *raise* peak levels (`izotope.com`), steal low-end weight if set too high (>30–35 Hz), and are unnecessary if individual tracks are properly high-passed (`nailthemix.com`, `soundonsound.com`).
- **EQ before vs. after mix bus compression:** Both work and both are used by pros. Dave Otero (`nailthemix.com`) and many heavy mixers put tone/corrective EQ *before* the bus compressor so the detector reacts to a balanced mix; others put broad boosts *after* compression so the compressor doesn't fight their air/low-end lifts (`soundonsound.com`, SonicScoop). A hybrid split (subtractive pre-comp, sweetening post-comp) or using the compressor's internal sidechain HPF resolves most of the tension.
- **Mid/Side (M/S) EQ on the mix bus:** Raytown Productions and `izotope.com` highlight restrained M/S moves (like a Side HPF around 120 Hz at ≤18 dB/oct and subtle Side air boost) for tighter center low-end and wider guitars. Conversely, SonicScoop and many traditional engineers advise skipping mix-bus M/S EQ altogether—arguing it can destabilize mono compatibility and stereo imaging, and that width/low-end cleanup is cleaner when EQing panned guitar/drum tracks directly.
- **Dynamic / "smart" EQs (Gullfoss, Soothe2) on the mix bus:** Dave Otero (`nailthemix.com`) uses Gullfoss lightly on metal mix buses (pulling Brighten down), whereas many rock/metal engineers warn that automatic resonance suppression on the stereo bus can suck the raw edge and life out of distorted guitars and drums.
- **Leaving mix bus processing on for mastering:** Consensus has shifted toward *leaving on* subtle mix bus EQ/compression you mixed through (`sonarworks.com`, SonicScoop) while bypassing loudness limiters, yet some mastering engineers still ask for an unprocessed alternate print just in case (`sweetwater.com`). Exact export headroom numbers (-3 dBFS vs. -6 dBFS) vary by engineer; avoiding clipping is what actually matters (`izotope.com`).

### Keyword notes
- **English primary & core variants:**
  - `mix bus eq for rock and metal` (primary), `master bus eq rock and metal`, `mix bus eq`, `master bus eq`, `2-bus eq` / `stereo bus eq`
  - `best eq settings for rock and metal`, `rock eq settings`, `metal mix bus eq settings`, `master eq settings`
  - `how to eq a whole mix`, `top-down mixing rock and metal`, `eq before or after mix bus compressor`, `high pass filter on mix bus`
- **Danish primary & natural phrasings:**
  - `mix bus eq rock og metal` (primary), `mix bus eq`, `master bus eq`, `stereobus eq` / `stereobus-EQ`
  - `eq på hele mixet`, `eq på masterbussen`, `eq på mixbussen`, `hvordan eq'er man et helt mix`
  - `top-down mixing`, `mixe rock og metal`, `rock og metal mix bus`, `mix bus kæde` / `mixkæde`, `mudder i mixet`, `skarphed i mixet`, `referencenummer` / `reference track`
  - *Danish style note:* Danish producers naturally mix English studio loanwords (`mix bus`, `high-pass filter`, `low-mids`, `headroom`, `Q-værdi`, `shelf`, `top-down mixing`) with Danish verbs and nouns (`skære mudder`, `løfte bund/luft`, `bunden`, `mellemtonen`, `toppen`, `skarphed`, `kasseformet lyd`, `buss-kompressor`). Avoid awkward over-translations like "blandingsbus" or "udligner".


## Sources (Google Search grounding)
- [How to set up a mix bus for metal. - Nail The Mix](https://www.nailthemix.com/how-to-set-up-a-mix-bus-for-metal)
- [EQ For Metal Producers: The Ultimate Guide - Nail The Mix](https://www.nailthemix.com/carve-your-core-eq-strategies-for-mixing-modern-metal)
- [High Pass Filter: A metal mixer's best friend - Nail The Mix](https://www.nailthemix.com/high-pass-filter)
- [Master EQ Settings - The Best Settings for the Master Bus - Music Guy Mixing](https://www.musicguymixing.com/master-eq-settings/)
- [Master Bus - How to Process Your Master Bus - Music Guy Mixing](https://www.musicguymixing.com/master-bus/)
- [Mix Bus Processing: Everything You Need To Know](https://www.masteringthemix.com/blogs/learn/everything-you-need-to-know-about-mix-bus-processing)
- [8 Mix Buss Compression, EQ & Saturation Tips | Blog](https://www.waves.com/8-mix-buss-compression-eq-saturation-tips)
- [Q. Should I EQ the whole mix?](https://www.soundonsound.com/sound-advice/q-should-eq-whole-mix)
- [Q. Should I EQ before or after compression?](https://www.soundonsound.com/sound-advice/q-should-eq-or-after-compression)
- [Crafting Loud Mixes That Sound Great](https://www.soundonsound.com/techniques/crafting-loud-mixes-sound-great)
- [Top-down Mixing Explained! The Key to Better Mixes? - InSync](https://www.sweetwater.com/insync/top-down-mixing-explained-the-key-to-better-mixes/)
- [Mixing and Master Bus Processing - InSync](https://www.sweetwater.com/insync/mixing-and-master-bus-processing/)
- [Better Mixes With Top-Down Mixing - Sonarworks Blog](https://www.sonarworks.com/blog/learn/better-mixes-with-top-down-mixing)
- [Choosing the right EQ for your mix](https://izotope.com/community/blog/choosing-the-right-eq)
- [Headroom: How to Set Your Levels in Mixing and Mastering](https://izotope.com/community/blog/headroom-how-to-set-levels-mixing-and-mastering)
- [Mix Bus Compression 101](https://izotope.com/community/blog/mix-bus-compression)
- [Linear Phase Pre-Ringing: Why Your EQ Rings Before the Hit — Vector DSP](https://vector-dsp.com/blog/linear-phase-pre-ringing/)
- [Bussing & mixkæder: grupper og parallel processing | Midispot](https://midispot.dk/kategori/mix-pre-master/bussing-mixkaeder/)

## Videos analysed
- [Magic Frequencies for your Whole MIX](https://www.youtube.com/watch?v=9iTTyMmbO68) (Hardcore Music Studio)
- [The Unwritten Rules of Mix Bus EQ](https://www.youtube.com/watch?v=qaL3SJubaFQ) (SonicScoop)
- [Master Bus EQ Tricks for Wider, Tighter & Cleaner Mixes](https://www.youtube.com/watch?v=2L3icrsV_g0) (Raytown Productions)
