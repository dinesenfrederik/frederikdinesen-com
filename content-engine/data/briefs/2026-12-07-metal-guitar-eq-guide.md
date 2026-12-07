# Research brief: How to EQ Metal Guitars: Fix Harsh Fizz, Mud, and Palm-Mute Thump

### Search intent and SERP overview

#### Search Intent
DIY metal guitarists, bedroom producers, and home-studio audio engineers are searching for ways to get heavy rhythm guitars to sound polished, massive, and clear. Their immediate pain points are:
* Harsh, abrasive top-end fizz that clashes with cymbals.
* Narrow, whistling resonances (often introduced by cab IRs or dynamic mics).
* Flabby, uncontrolled low-end boom ("woof") during palm-muted chugs that drowns the kick and bass guitar.
* Cloudy boxiness in the low-mids.

They are looking for a reliable, repeatable EQ workflow and specific frequency starting points. However, they repeatedly encounter generic "cheat sheets" that tell them to apply static cuts, which inadvertently makes their guitars sound hollow, weak, and thin.

#### SERP Analysis (English)
* **Top-ranking articles** (*Nail The Mix*, *Music Guy Mixing*, *Chernobyl Audio*, *Spectre Sound Studios*):
  * **Strengths:** Identify broad problem areas (HPF at 80–100 Hz, LPF at 6–10 kHz, mud cuts at 300–500 Hz, bite at 2–3 kHz). They emphasize mixing guitars in the context of bass and drums rather than solo.
  * **Weaknesses/Gaps:** Most guides treat EQ as purely static. They recommend sweeping a narrow boost to hunt resonances—a practice that easily causes severe ear fatigue and leads DIYers to cut 8–10 notches, completely gutting the guitar's pick attack and natural acoustic character. Very few explain the difference between dynamic EQ and static EQ for palm-mute thump, or explain multi-stage low-pass filtering.

#### SERP Analysis (Danish)
* **Local query landscape** (`metal guitar eq`, `hvordan mixer man metal guitar`):
  * Danish-language search results for dedicated metal mixing are nearly non-existent. Most queries return generalist home-studio blogs or translated production guides discussing broad rock mixing concepts.
  * DIY Danish musicians consume almost all technical content in English, using English terminology (e.g., *high-pass filter*, *palm mutes*, *chugs*, *fizz*, *resonance*, *impulse responses / IRs*). A dedicated Danish guide framing these concepts in Danish while keeping standard English audio terms has zero serious local competition.

---

### Key facts and recommended values

#### 1. High-Pass (Low-Cut) Filtering
* **Standard tunings (E Standard to Drop D):** Set HPF between **80 Hz and 100 Hz** *(musicguymixing.com, nailthemix.com)*. Heavy distorted guitars have minimal musical fundamental below ~82 Hz (low E); frequencies below this sap amp headroom and muddy the kick drum.
* **Extended-range / Low tunings (Drop C down to Drop F):** Move the HPF down to **60 Hz – 75 Hz** to preserve the fundamental weight of 7- and 8-string guitars *(eugevalovirta.com / youtube.com, nailthemix.com)*. *(Note: Some engineers prefer an aggressive 100 Hz HPF even on low tunings, relying on the bass guitar to provide 100% of the sub-100 Hz sub-energy [chernobylaudio.com])*.
* **Filter Slopes:** Ranging from **12 dB/oct** (for a gentle, natural transition) to **24 dB/oct** or **48 dB/oct** (for steep, clinical isolation of the sub-bass) *(musicguymixing.com, chernobylaudio.com)*.

#### 2. Palm-Mute Resonance Control (The Dynamic EQ / Multiband Approach)
* **The "Andy Sneap" multiband trick:** Distorted rhythm guitars should **not** receive a static low-end cut; doing so leaves unmuted chord transitions sounding thin and anaemic *(nailthemix.com, youtube.com/ChernobylAudio)*.
* **Target Band:** Locate the resonant "woof" created by palm mutes, typically concentrated between **100 Hz – 150 Hz** for standard/drop-D tunings, or **60 Hz – 120 Hz** for baritone/low-tuned guitars, and extending up to **200 Hz – 250 Hz** for upper cabinet resonance *(youtube.com/EugeValovirta, youtube.com/ChernobylAudio, reddit.com/r/audioengineering)*.
* **Dynamics Settings:**
  * Tool: Dynamic EQ band (e.g., FabFilter Pro-Q 3, TDR Nova) or a dedicated single band on a multiband compressor (e.g., Waves C4/C6) *(youtube.com/EugeValovirta, nailthemix.com)*.
  * Attack: **Fast (10–20 ms)** to immediately catch the percussive palm-strike transient *(nailthemix.com)*.
  * Release: **Fast (50–100 ms)** so the attenuation recovers immediately as soon as the mute rings out or an open chord is struck *(nailthemix.com)*.
  * Gain Reduction: Aim for **2 dB to 4 dB** of gain reduction during hard chugs. If you see >6 dB reduction, the source amp/cab has excessive bass dialed in *(youtube.com/EugeValovirta, youtube.com/ChernobylAudio)*.

#### 3. Low-Mid Cleanup ("Mud" & "Cardboard")
* **350 Hz – 500 Hz:** The primary build-up zone for boxiness, muddy build-up, and cabinet "cardboard." A wide, gentle bell cut of **-1.5 dB to -3.5 dB** at ~400 Hz clears space for the body and growl of the bass guitar *(chernobylaudio.com, youtube.com/EugeValovirta)*.
* **700 Hz – 900 Hz:** Often holds a hollow, honky, or nasal resonance. A moderate cut of **1 dB to 2 dB** here creates immediate separation between distorted rhythm guitars and the vocal track *(musicguymixing.com, chernobylaudio.com)*.

#### 4. Upper Mids, Whistle Notches, and Pick Attack
* **1.5 kHz – 3.0 kHz:** The critical zone for guitar cut, string bite, and articulation. Avoid broad cuts here; scooping this range pushes the guitar behind the drums and removes its aggressive edge *(nailthemix.com, chernobylaudio.com)*.
* **3.5 kHz – 4.5 kHz (The "Fizz / Whistle" Zone):** Spikes here are typical artifacts of Celestion Vintage 30 speakers, mic placement close to the speaker cap, or digital cab impulse responses (IRs) *(youtube.com/KohleAudioKult, youtube.com/EugeValovirta)*.
  * **Surgical Notch Rule:** Use a narrow Q (**Q > 8 to 12**) and cut by **-2 dB to -4 dB**.
  * **Strict limit:** Cut **no more than 1 to 3 frequencies max**. Notching 6+ narrow whistle spikes causes phase smearing and destroys pick transient bite *(youtube.com/ChernobylAudio, reddit.com/r/metalmusicians)*.
  * **Automated suppressors:** Tools like Oeksound Soothe2 (clamping 1–2 dB max in "Guitar Despike" modes) can dynamically smooth harsh resonances without static phase hollows *(youtube.com/EugeValovirta)*.

#### 5. High-Pass vs. Low-Pass Filtering (Fizz & Top-End)
* **Low-Pass Filter (LPF) Starting Points:**
  * **8 kHz – 10 kHz:** A clean, standard cutoff point using an **18 to 24 dB/oct** slope to wipe out hiss and digital modeler fuzz, leaving high headroom for drum cymbals and vocal "air" *(youtube.com/EugeValovirta, spectreacademy.com)*.
  * **6 kHz – 7.5 kHz:** A more aggressive cutoff used to darken brittle amps or restore mid-focus. Requires a gentler slope (**12 dB/oct**) to prevent an unnatural, muffled "blanket-over-the-speaker" sensation *(youtube.com/KohleAudioKult, musicguymixing.com, chernobylaudio.com)*.
* **Multi-Stage Low-Pass Approach (Kohle Audio Kult method):**
  * *Stage 1 (Inaudible Hiss/Sizzle):* Steep slope (30–36 dB/oct) set very high at 10–12 kHz *(youtube.com/KohleAudioKult)*.
  * *Stage 2 (Distortion vs. Tone Rebalance):* Gentle slope (12 dB/oct) swept around 5.5–6.5 kHz to bring forward pitch and string articulation *(youtube.com/KohleAudioKult)*.

#### 6. Coloration and Bus Processing
* **Rhythm Guitars on a Stereo Bus:** Perform the bulk of surgical and tone-shaping EQ on a stereo bus holding all doubled/quad-tracked rhythm guitars rather than processing each track individually *(youtube.com/EugeValovirta)*.
* **High-Shelf Polish:** A wide high-shelf boost of **+1 to +2 dB at 8 kHz – 10 kHz** (e.g., using an SSL or API style EQ) applied *after* surgical cleanup can add expensive "sheen" and cut without re-introducing lower-treble fizz *(youtube.com/EugeValovirta, youtube.com/ChernobylAudio)*.

---

### Suggested article structure

#### H2: 1. The Golden Rule of Heavy Guitar EQ: Tone Happens at the Source
* Emphasize that EQ is primarily a corrective and sculpting tool, not a tone generator; 70–80% of harshness and whistle issues stem from mic positioning (mic too close to the speaker center cap) or poor Impulse Response (IR) selection.
* Address why high-gain rhythm tracks should never receive generic broadband compression (distortion itself is aggressive clipping/compression).

#### H2: 2. Carving the Sub-Bass: High-Pass Filtering Without Losing Impact
* Provide exact HPF starting points based on tuning: 80–100 Hz for standard tunings; 60–75 Hz for drop tunings (Drop C down to Drop F).
* Explain filter slope selection (12 dB vs. 24 dB vs. 48 dB/oct) and caution against high-passing too high, which forces the bass guitar to artificially carry all low-end punch.

#### H2: 3. Taming Palm-Mute Thump: The Dynamic EQ Solution
* Break down why static low-end cuts ruin open riffs, making guitars sound hollow and thin.
* Detail the modern alternative to the "Andy Sneap C4 trick": Using a dynamic EQ band between 100 Hz – 150 Hz (or 150–250 Hz) with fast attack and release to clamp 2–4 dB of boom *only* when the player chugs.

#### H2: 4. De-Mudding the Low-Mids: Clearing Space for Bass and Vocals
* Explain the 350 Hz – 500 Hz "boxiness / cardboard" zone and how a broad 2–3 dB dip at 400 Hz instantly clarifies the mix.
* Address the 700 Hz – 1 kHz nasal build-up and how targeted cuts open a window for lead vocals and snare punch.

#### H2: 5. Surgical Surgery vs. Tone Murder: How to Notch Harsh Fizz Without Killing Pick Attack
* Explain where speaker fizz lives (3.5 kHz – 4.5 kHz) and why sweeping with high-gain narrow boosts leads to ear fatigue.
* Outline the rule of restraint: notch no more than 1 to 3 offending whistle peaks with a high Q, or utilize dynamic resonance tools (e.g., Soothe2) with light gain reduction (1–2 dB).

#### H2: 6. Mastering the Low-Pass Filter: The 3-Stage Top-End Roll-off
* Detail how high-cut filters create clarity: eliminating amp hiss above 10 kHz vs. taming distortion grain at 6–8 kHz.
* Compare steep slopes (24–36 dB/oct) for ultra-high sizzle against gentle slopes (6–12 dB/oct) for warm, natural roll-offs that don't sound muffled.

#### H2: 7. Bus Processing & Additive EQ: Adding Air, Bite, and Width
* Guide the reader through processing all rhythm guitars on a single stereo bus for acoustic cohesion.
* Explain when and how to apply broad additive EQ (e.g., an 8 kHz SSL high shelf or a 2 kHz API punch) *after* surgical cuts are made.

---

### Common mistakes

1. **EQing Guitars in Solo:** Tweaking rhythm guitars in isolation makes engineers dial in deep low-end and bright highs. In the full mix, this causes immediate collision with the kick, bass, and cymbals *(youtube.com/EugeValovirta, nailthemix.com)*.
2. **Over-Notching Resonances (The "Whistle-Hunting" Trap):** Sweeping with a +12 dB narrow bell makes *every* frequency sound like an offensive whistle. Cutting 6 to 10 notches leaves the guitar sounding phase-smeared, hollow, and plastic, stripping pick transients *(youtube.com/ChernobylAudio, reddit.com/r/metalmusicians)*.
3. **Static Cuts on Palm-Mute Boom:** Applying a permanent 3–5 dB static cut at 120–150 Hz removes the boom during chugs, but leaves all open power chords, ringing notes, and riffs sounding weak and gutless *(nailthemix.com, youtube.com/ChernobylAudio)*.
4. **Boosting Treble to Create "Clarity":** Distorted guitars have immense high-frequency noise. Boosting broad highs (above 4–6 kHz) simply emphasizes digital fizz and amp buzz. True clarity comes from high-cutting fizz and scooping low-mid mud *(youtube.com/KohleAudioKult)*.
5. **Applying Static Broadband Compression:** Placing a standard compressor across high-gain rhythm guitars squashes transients and amplifies between-note noise/fizz without adding control *(youtube.com/KohleAudioKult, youtube.com/EugeValovirta)*.
6. **Trying to Fix a Bad Mic Position or IR with Extreme EQ:** Forcing an EQ to fix a microphone pointing dead-center at a speaker dust cap creates unnatural phase anomalies. Swapping the IR or adjusting mic angle yields 10x better results than extreme EQ moves *(youtube.com/KohleAudioKult, projet-home-studio.fr)*.

---

### Questions people ask

1. *How do I stop my metal guitars from sounding fizzy in the high end?*
2. *What frequency should I high-pass heavy metal guitars at?*
3. *Why do my palm mutes overpower the bass and kick drum?*
4. *Should I use dynamic EQ or multiband compression for guitar chugs?*
5. *How many resonance notches are too many on distorted guitars?*
6. *Should I EQ each guitar track individually or on a guitar bus?*
7. *Why do my guitars sound huge in solo but thin and lost in the mix?*
8. *Hvordan fjerner man mudder og uønsket rumlen i tunge guitarer?* (Danish: How do you remove mud and unwanted rumble in heavy guitars?)

---

### Gaps and angle

#### The Competitive Gap in Existing Content
* **Generic static cheat sheets:** Most guides provide static charts (e.g., "Cut at 400 Hz, boost at 2 kHz"). They ignore performance dynamics: heavy metal rhythm playing alternates violently between open ringing chords and tight, percussive palm mutes.
* **The "Sweep and Destroy" fallacy:** Typical tutorials teach users to boost a narrow Q and sweep the spectrum. This burns out the mixer's ears within minutes and leads to sterile guitar tones.
* **Lack of Multi-Stage Filtering:** Most articles only recommend slapping on a single 12 dB/oct LPF at 8 kHz, without explaining how different slopes impact upper-mid perceived punch and cymbal separation.

#### How FD Sound Labs Can Dominate the Topic
* **The "Dynamic Control" Angle:** Position dynamic EQ (or Andy Sneap's C4 multiband trick) as the **only professional solution** for palm-mute thump—explaining the mechanics of dynamic thresholding so open chords stay thick while chugs stay tight.
* **The Rule of Maximum 3 Notches:** Provide an authoritative rule on whistle removal to protect DIYers from killing their tone's pick attack.
* **The 3-Stage Low-Pass Framework:** Demystify top-end roll-off using Kohle's graduated slope logic (steep brickwall for inaudible sizzle, gentle slope for tonal rebalancing).
* **Bilingual Terminology Bridge (Danish Context):** Give Danish DIY engineers an articulate, local authority guide that explains studio jargon (*dynamic EQ*, *high-pass filter*, *palm-mute resonance*, *IR/kabinet-simulering*) in clear Danish prose.

---

### Disputed or uncertain points

* **High-Pass Cutoff Frequency (80 Hz vs. 100 Hz+):**
  * *Disagreement:* Engineers like Chernobyl Audio advocate for aggressive 48 dB/oct cuts at 100 Hz, arguing guitars have zero musical value below 92 Hz and should leave all low-end weight to the bass. Conversely, producers like Josh Middleton (Sylosis) and Euge Valovirta argue that cutting at or above 100 Hz strips the natural girth and authentic cabinet weight from rhythm guitars, especially in Drop C or lower, advocating instead for 60–80 Hz with gentler slopes *(chernobylaudio.com, youtube.com/EugeValovirta, nailthemix.com)*.
* **Low-Pass Filter Range (6 kHz vs. 8–10 kHz vs. 12 kHz):**
  * *Disagreement:* Vintage and old-school rock/thrash mixers often apply low-pass filters down around 6 kHz to 7 kHz to emulate classic greenback/V30 roll-offs. Modern djent and modern metalcore mixers keep the LPF up at 10 kHz to 12 kHz (or avoid hard low-passing entirely), preferring dynamic resonance suppressors (like Soothe2) to maintain extreme pick clarity and string "clank" *(youtube.com/KohleAudioKult, nailthemix.com, youtube.com/EugeValovirta)*.
* **Static Notch vs. Dynamic Resonance Suppressors (Soothe2 / Smooth Operator):**
  * *Disagreement:* Purists argue that narrow static EQ notches are cleaner and introduce fewer audible phase modulation artifacts than dynamic plugins. Modern digital mixers argue that fixed notches only work on stationary notes; since guitar resonances shift across the fretboard, dynamic suppressors are far superior *(reddit.com/r/mixingmastering, youtube.com/EugeValovirta)*.

---

### Keyword notes

#### English Keywords
* **Primary:** `metal guitar eq`
* **Secondary / Long-Tail Variants:**
  * `eq settings metal guitar`
  * `mixing metal guitars eq`
  * `guitar eq cheat sheet metal`
  * `how to eq distorted guitars`
  * `tame metal guitar fizz`
  * `palm mute dynamic eq`
  * `andy sneap c4 trick`
  * `high pass filter heavy guitars`

#### Danish Keywords & Natural Phrasings
* **Primary / Direct Equivalents:**
  * `metal guitar eq`
  * `hvordan mixer man metal guitar`
* **Contextual Phrasings & Synonyms for Danish Articles:**
  * `eq til metal guitar` (EQ for metal guitar)
  * `mix af tunge guitarer` (mixing heavy guitars)
  * `fjern fizz og skarphed i forvrænget guitar` (remove fizz and harshness in distorted guitar)
  * `hvordan tæmmer man palm mutes` (how to tame palm mutes)
  * `dynamisk eq til metal guitar` (dynamic EQ for metal guitar)
  * `high pass filter indstillinger guitar` (high pass filter settings guitar)
  * `guide til guitarmix i rock og metal` (guide to guitar mixing in rock and metal)

## Sources (Google Search grounding)


## Videos analysed
- [EQ heavy GUITARS like NEVER BEFORE!](https://www.youtube.com/watch?v=kAAb4z7tjjY) (Kohle Audio Kult)
- [How To EQ & MIX HEAVY / METAL GUITARS \m/.](https://www.youtube.com/watch?v=seCrtMW1710) (Euge Valovirta)
- [How I Make Metal Guitars Sound Awesome With EQ in 4 Steps](https://www.youtube.com/watch?v=s4IGWJ1J3WM) (Chernobyl Audio)
