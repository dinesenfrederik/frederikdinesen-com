---
title: "Metal Guitar EQ: How to Tame Fizz, Mud and Palm-Mute Thump in 7 Steps"
seoTitle: "Metal Guitar EQ: Fix Fizz, Mud and Palm Mutes in 7 Steps"
description: "Get heavy, clear guitars without fizz or mud. Metal guitar EQ with exact values for high-pass filters, dynamic EQ on palm mutes and narrow notch cuts."
date: "2026-12-07"
author: "Frederik Dinesen"
pillar: "Mixing & Audio Tips"
alternateSlug: "eq-metal-guitar"
faq:
  - question: "What frequency should I high-pass metal guitars at?"
    answer: "For E standard to Drop D, 80–100 Hz is a solid starting point. For Drop C and lower, or on 7- and 8-string guitars, move the filter down to 60–75 Hz to keep the weight. Some engineers cut steeply at 100 Hz regardless of tuning and let the bass carry all the low end, so it is a production choice."
  - question: "How do I stop my metal guitars from sounding fizzy?"
    answer: "Start at the source: move the mic away from the center of the speaker or try a different IR. Then use a low-pass filter between 6 and 10 kHz and no more than 1–3 narrow notches (Q 8–12, -2 to -4 dB) in the 3.5–4.5 kHz range. Don't boost the treble to get clarity, because that only brings the fizz forward."
  - question: "Should I use dynamic EQ or multiband compression for palm mutes?"
    answer: "Both work, because both only reduce the low end when palm mutes actually boom, and leave open chords full. A dynamic EQ like FabFilter Pro-Q 3 or TDR Nova gives you precise control over frequency and Q, while a multiband compressor like the Waves C4 is the classic tool. Aim for 2–4 dB of gain reduction at 100–150 Hz with fast attack and release."
  - question: "How many resonance notches are too many on distorted guitars?"
    answer: "Stick to a maximum of 1–3 narrow cuts. If you notch 6 or more frequencies, the guitar starts to sound hollow, plastic and phase-smeared, and the pick attack disappears. If you need more cuts than that, the problem is almost always the mic position or the IR."
  - question: "Should I EQ each guitar track individually or on a guitar bus?"
    answer: "Do most of the EQ on a stereo bus that holds all the rhythm guitars. That way double- or quad-tracked guitars sound like one cohesive wall, and you only make your decisions in one place. Only EQ individual tracks if one track has a problem the others don't."
---

You've tracked four layers of rhythm guitar, and in solo they sound massive. Then the drums and bass come in and everything falls apart: the top end fizzes and fights the cymbals, the palm mutes boom all over the kick, and the mids sound like cardboard. This is where the right metal guitar EQ makes all the difference. It's not about turning more knobs. It's about turning the right ones.

When bands send me multitracks for mixing, I see the same two mistakes again and again. The first is a static low cut that leaves every open chord thin. The second is eight to ten narrow notches that have stripped all the pick attack out of the guitar. Generic guitar EQ cheat sheets for metal ("cut here, boost there") ignore the fact that metal riffs switch brutally between ringing chords and tight chugs.

**Short answer:** Good metal guitar EQ comes down to four moves. First, a high-pass filter at 80–100 Hz (60–75 Hz for Drop C and lower). Second, a dynamic EQ that only pulls the palm-mute boom at 100–150 Hz down by 2–4 dB when the player chugs. Third, a wide 1.5–3.5 dB cut around 400 Hz to clear the mud. Fourth, a maximum of 1–3 narrow notches in the 3.5–4.5 kHz range to kill fizz. Leave 1.5–3 kHz alone, because that's where the guitar's bite and attack live.

Here are the 7 steps I work through when heavy guitars need to sit right in a mix.

---

## 1. Tone Happens at the Source, Not in the EQ

EQ is a tool for correcting and shaping sound. It can't create a good guitar tone. Most harsh top end and whistling resonances come from one of two places: a mic pointed straight at the center of the speaker (the dust cap), or a poorly chosen IR (impulse response, a digital cabinet simulation).

If you try to rescue a bad mic position with extreme EQ moves, you get unnatural phase problems on top of the harshness. **Swapping the IR or angling the mic a few centimeters off-center gets you far better results than any EQ curve.**

Two more things need to be in place before you touch the EQ:

* **No broadband compressor on high-gain rhythm guitars.** Distortion is already heavy clipping and compression. A standard compressor on top squashes the transients (the short attack at the start of each note) and pulls up noise and fizz between notes, without giving you any more control.
* **Never EQ guitars in solo.** In solo you'll dial in deep lows and bright highs because it sounds great on its own. In the full mix, that collides with the kick, bass and cymbals immediately.

> **Pro tip:** If you recorded DI tracks (the clean, undistorted guitar signal), try three or four different IRs on a loop of the chorus before you start EQing. Half your EQ problems often disappear once you've found the right one.

---

## 2. Where Should You High-Pass Metal Guitars?

For guitars in E standard, set a high-pass filter (a low-cut filter that removes everything below a given frequency) between **80 and 100 Hz**. The low E string sits at around 82 Hz, so distorted guitars in E standard have very little musical content below that. What's down there eats headroom (the space left before 0 dBFS) and muddies the kick. In Drop D the lowest string sits at around 73 Hz, so you can either keep the filter around 80–90 Hz and let the bass carry the fundamental, or move it down to 70–75 Hz.

For lower tunings, move the filter down:

* **E standard to Drop D:** 80–100 Hz
* **Drop C down to Drop F (including 7- and 8-strings):** 60–75 Hz, to keep the fundamental and the weight

Engineers disagree here. Some cut steeply at 100 Hz with 48 dB/oct regardless of tuning, and leave all the energy below 100 Hz to the bass. Others argue that cutting at or above 100 Hz strips the natural girth and cabinet weight from the guitars, especially from Drop C down, and use 60–80 Hz with a gentler slope instead.

The slope matters as much as the frequency:

* **12 dB/oct:** Gentle, natural transition. Good when you want to keep the cabinet's body.
* **24 dB/oct:** Tighter and more controlled. A solid default.
* **48 dB/oct:** Clinical and steep. Removes the sub-bass completely and leaves a clear pocket for the bass guitar.

**Don't cut too high.** If the filter sits too high, the bass suddenly has to carry all the punch and weight on its own, and the riffs lose their heft. If the low end is a general struggle in your mixes, I've written a full guide on how to [get a tight low end in your metal mix without losing weight](/en/blog/fix-muddy-low-end-metal-mix).

---

## 3. Booming Palm Mutes: Use Dynamic EQ

When palm mutes drown out the kick and bass, the fix is a dynamic EQ, not a static cut. A dynamic EQ (an EQ band that only cuts when the signal crosses a threshold) pulls down the "woof" the moment the player chugs, then lets go when the guitarist plays open chords.

The problem with a static cut is simple. A fixed 3–5 dB cut at 120–150 Hz removes the boom under your chugs, but it also leaves every open power chord, ringing note and riff thin and gutless. Metal switches between those two playing styles constantly, so the EQ has to switch too.

The classic solution is the so-called Andy Sneap trick: a single band on a multiband compressor like the Waves C4 or C6, compressing only the low end. Today a dynamic EQ like FabFilter Pro-Q 3 or TDR Nova does exactly the same job, with more precise control over frequency and Q (bandwidth).

My starting points for dynamic EQ on metal guitar:

* **Frequency:** 100–150 Hz in E standard and Drop D. 60–120 Hz for baritone and low tunings. Upper cabinet resonance can sit as high as 200–250 Hz.
* **Attack:** Fast, 10–20 ms, so the band catches the percussive hit of the palm mute instantly.
* **Release:** Fast, 50–100 ms, so the band lets go as soon as the mute rings out or an open chord is struck.
* **Gain reduction:** 2–4 dB on the hardest chugs.

Set the threshold while looping a chug-heavy riff. Then switch to a passage with open chords and check that the band barely reacts there. **If you see more than 6 dB of gain reduction, there's too much bass dialed in on the amp or in the IR**, and the problem needs fixing at the source.

---

## 4. Mud in the Low-Mids: 400 Hz and 800 Hz

The muddy, cardboard zone in distorted guitars usually sits between **350 and 500 Hz**. This is where boxiness (a closed-in, boxy sound) and the papery cabinet tone many engineers call "cardboard" build up.

A wide, gentle bell cut of **-1.5 to -3.5 dB around 400 Hz** cleans things up and makes room for the body and growl of the bass. Keep the Q wide. This is a shaping cut, not surgery.

A step further up sits the next problem area:

* **700–900 Hz:** This is often home to a hollow, nasal or honky resonance. A moderate cut of **1–2 dB** creates instant separation between the rhythm guitars and the lead vocal.

**Small, wide cuts in the low-mids do more for clarity than any boost in the top end.** Many DIY mixes sound cloudy because 400 Hz is crammed with guitars, bass and vocals all at once. It's rarely because there isn't enough treble.

---

## 5. How to Notch Fizz Without Killing Pick Attack

Whistling resonances and harsh fizz in distorted guitars typically live at **3.5–4.5 kHz**. They're classic artifacts of Celestion Vintage 30 speakers, mics placed close to the dust cap, and digital IRs. You remove them with a few narrow notches (very narrow EQ cuts), not with wide cuts.

The rules are simple:

* **Q:** Narrow, Q 8–12
* **Cut:** -2 to -4 dB
* **Number:** Maximum 1–3 frequencies

**Notch 6 or more frequencies and you smear the phase and strip the guitar's pick attack.** The result sounds hollow and plastic, and it's exactly what I hear in a lot of the multitracks I receive.

The trap is called "sweep and destroy." The classic method is to boost a narrow band by +12 dB and sweep across the spectrum to hunt the whistles. The problem is that with a boost that big, *every* frequency sounds like a whistle, and your ears are fatigued within minutes. That's how you end up with ten notches.

At the same time, leave **1.5–3 kHz** alone. That range holds the guitar's bite, string attack and articulation. Scoop it and the guitars slide in behind the drums and lose their aggressive edge.

An alternative to static notches is a dynamic resonance suppressor like Oeksound Soothe2. With a maximum of 1–2 dB of reduction in a guitar-oriented mode, it can smooth out harsh resonances without leaving fixed holes in the frequency response. Opinions are split: purists argue that narrow static notches are cleaner and introduce fewer audible artifacts. Others point out that resonances move up and down the fretboard, so a fixed notch only catches some of the notes.

> **Pro tip:** Find the whistle by ear first, in the full mix at a normal listening level. Only if you can't locate it, sweep with a moderate boost, and only briefly. Make your cut and A/B it against bypass in context. If you can't hear a difference in the full mix, the cut shouldn't be there.

---

## 6. Low-Pass Filtering: Two Stages Against Harsh Top End

If your metal guitars fizz in the top end, the fix is to cut the treble with a low-pass filter (a high-cut filter that removes everything above a given frequency), not to boost it. Distorted guitars are full of high-frequency noise, so a broad treble boost above 4–6 kHz just brings out digital fizz and amp buzz. **Real clarity comes from removing fizz up top and mud in the low-mids.**

Two common starting points:

* **8–10 kHz at 18–24 dB/oct:** A clean, standard cut that removes hiss and digital modeler fizz and leaves room for cymbals and vocal "air."
* **6–7.5 kHz at 12 dB/oct:** A more aggressive cut for bright, brittle amps, or when you want more focus in the mids. Use the gentle slope, otherwise it sounds like someone hung a blanket over the speaker.

You can also work in two stages for more control:

1. **Stage 1, inaudible sizzle:** A steep 30–36 dB/oct slope set high at 10–12 kHz. It removes hiss and sizzle you can barely hear, but which still clutters the top of the mix.
2. **Stage 2, distortion vs. tone balance:** A gentle 12 dB/oct slope swept around 5.5–6.5 kHz until pitch and string articulation come forward and the distortion grit steps back.

How low you go depends on the genre. Old-school rock and thrash often low-pass as low as 6–7 kHz to hit that classic, darker cabinet sound. In modern djent and metalcore, the filter usually sits high at 10–12 kHz or gets skipped entirely, with a dynamic resonance suppressor used instead to keep maximum pick clarity and string "clank."

---

## 7. Guitar Bus and Additive EQ Last

Most of your EQ on metal guitars belongs on a stereo bus holding all the rhythm guitars. When double- or quad-tracked guitars are processed together, they sound like one cohesive wall, and you only have to make your decisions in one place. Only EQ individual tracks if one track has a problem the others don't, for example a different IR with its own whistle.

The order matters: **clean up with cuts first, then add character with boosts.**

Once the surgical cleanup is done, a coloring EQ in the SSL or API style can add the finishing touch:

* **High shelf +1 to +2 dB at 8–10 kHz:** Adds sheen and cut without bringing back the lower-treble fizz. It works best when your low-pass filter sits high, so the shelf isn't just pushing up against the filter.
* **A wide, careful lift around 2 kHz:** Only if the guitars lack bite in the full mix. Keep it subtle, because this is also the range that turns harsh easily.

If someone else is mixing your guitars, send them without EQ or effects, and ideally with the DI tracks alongside. The full procedure is in my [checklist for exporting stems](/en/blog/export-stems-for-mixing). And if you want to hear how your guitars hold up in a pro mix, you can send in your tracks for a free, no-obligation test mix at FD Sound Labs. You'll hear the difference on your own material and see how [remote mixing](/en/remote-mixing) works in practice.

---

## Metal Guitar EQ in a Nutshell: The 5 Key Moves

If you only remember five things about mixing metal guitars with EQ, remember these:

1. **Fix the source first.** Swap the IR or angle the mic away from the dust cap before reaching for extreme EQ. Always EQ in the full mix, never in solo.
2. **High-pass with intent.** 80–100 Hz for E standard to Drop D, and 60–75 Hz for Drop C and lower. Choose the slope based on how much weight the guitars need to carry.
3. **Dynamic EQ on palm mutes.** A band at 100–150 Hz with 10–20 ms attack, 50–100 ms release and 2–4 dB of gain reduction keeps chugs tight and open chords full.
4. **Wide cuts in the low-mids, narrow notches up top.** Cut -1.5 to -3.5 dB around 400 Hz and 1–2 dB around 700–900 Hz. Use a maximum of 1–3 notches at Q 8–12 in the 3.5–4.5 kHz range, and leave 1.5–3 kHz alone.
5. **Cut the fizz, don't boost it away.** Low-pass between 6 and 12 kHz depending on the genre, and save additive boosts for the guitar bus once the cleanup is done.
