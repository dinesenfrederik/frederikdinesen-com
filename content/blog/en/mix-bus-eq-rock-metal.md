---
title: "Mix Bus EQ for Rock and Metal: Key Frequency Areas Without Ruining Your Mix"
seoTitle: "Mix Bus EQ for Rock and Metal: Whole-Mix Frequency Guide"
description: "Mix bus EQ for rock and metal: the frequency areas to boost and cut on the whole mix, how far to push them, and when the fix belongs on a track instead."
date: "2026-12-30"
updated: "2027-01-02"
author: "Frederik Dinesen"
pillar: "Mixing & Audio Tips"
alternateSlug: "mixbus-eq-rock-metal"
faq:
  - question: "How many dB should you boost or cut on the mix bus?"
    answer: "Stay between 0.5 and 1.5 dB per band most of the time, and treat 2 dB as your ceiling. Never go past 3 dB. If a problem needs more than 2–3 dB, it lives on a single track or a group, and that's where you should fix it, not on the whole mix."
  - question: "Should mix bus EQ go before or after the bus compressor?"
    answer: "Both are used. A good rule of thumb is to put corrective cuts before the compressor, so mud and rumble don't make it pump, and broad boosts of air and low end after it, so the compressor doesn't clamp them back down. Many bus compressors also have a sidechain filter that does the same job for the low end."
  - question: "Should you put a high-pass filter on the master bus?"
    answer: "It's optional. A gentle filter around 20–30 Hz can clear rumble you can't hear, but set it higher than 35–40 Hz and the kick and bass lose weight. A minimum-phase filter also shifts phase and can, in some cases, make peaks rise. If your individual tracks are filtered properly, you can often skip it."
  - question: "Should you leave mix bus EQ on when sending to mastering?"
    answer: "Yes, if you mixed through it. The balance of the mix was built with the EQ in place, so switching it off changes the mix. Do switch off the limiter or maximizer on the master bus, and make sure the file doesn't clip."
  - question: "What is the difference between mix bus EQ and mastering EQ?"
    answer: "Mix bus EQ is part of the mix: small, broad adjustments made while you can still change the individual tracks. Mastering EQ happens afterwards on the finished stereo file, often by another person in another room, and makes the mix sit with the rest of the record and work on every kind of playback system."
---

In rock and metal, the mix bus is where every distorted guitar, the drums, the bass and the vocals end up in the same channel. That makes EQ on the whole mix tempting, because one knob changes everything at once. It's also exactly why it's so easy to wreck a mix with it.

When bands send me multitracks, they often include a rough mix where the master bus has an EQ with big boosts in the lows and highs and a deep hole in the low mids. It sounds exciting for a few seconds. When I bypass that EQ, the guitars and vocals come back. The problem almost always sat on a single track or a group, not on the whole mix.

Here's the frequency map I use for mix bus EQ for rock and metal, plus the rules that keep you from turning the mix to pieces. It's built on the method of Jordan Valeriote of Hardcore Music Studio, whose online courses I’ve taken several of.

**In short:** Mix bus EQ for rock and metal should be small, broad moves of 0.5–2 dB, never more than 3 dB, with one EQ and no more than 4–5 bands. Typically you boost a little around 80 Hz, 1 kHz, 5 kHz or from 10–12 kHz up, and cut a little in the mud (100–400 Hz), boxiness (600–900 Hz) or harshness (3–4.5 kHz). If a problem needs more than a couple of dB, or a move helps one instrument and hurts another, the fix belongs on the track or the group.

---

## What can mix bus EQ do, and what can't it do?

Mix bus EQ can nudge the tonal balance of the whole mix slightly, but it can't fix problems on individual tracks. A bit more thump, a bit more air and a bit less mud are within reach. It can't rescue a bad balance, a phase problem in the drums or a guitar tone with too much fizz (the sharp, buzzing top end from distortion and amp sims).

That's because a rock or metal mix is dense. Rhythm guitars, bass, snare and vocals share the same frequencies, especially in the low mids and the upper mids. Cut 250 Hz to clean up the drums and you also take the meat out of the palm-muted guitars. Boost 5 kHz to bring the vocal forward and you also boost the fizz and the cymbals.

So I have four rules before I touch a knob:

* **Small moves:** 0.5–1.5 dB per band is the normal range. 2 dB is the ceiling, and I never go past 3 dB.
* **One EQ with no more than 4–5 bands:** Not three EQs in a row on the master bus.
* **Broad Q for boosts, narrower Q for cuts:** A broad boost changes the tone musically. A narrow boost makes individual bass notes or the snare's fundamental poke out. Cuts can be a bit narrower, but not surgical.
* **Level-matched A/B against a reference:** Even a broad 1 dB boost makes the mix slightly louder, and your ear assumes louder is better. Pull the level down so it's equally loud with and without the EQ, and listen to the tone. Send your reference track straight to the output, bypassing the mix bus chain.

**The mix should already sound good before the mix bus EQ comes into play.**

---

## 1. The diagnostic test: does the fix belong on the mix bus or the track?

A move belongs on the mix bus when it improves the whole mix, and on a group or a track when it only helps one instrument or needs more than 2–3 dB. So use the mix bus EQ as a diagnostic tool: try a small move and listen for what gets better and what gets worse.

Here's how I do it:

1. Make a temporary move on the mix bus, e.g. +1 dB at 1 kHz or -1 dB at 250 Hz.
2. Listen in the full mix, level-matched, against your reference track.
3. Ask yourself: do the drums get better but the guitars worse? Or does the vocal get clearer but the cymbals harsher?
4. If one instrument wins and another loses, delete the move on the mix bus and make it on the drum bus, guitar bus or vocal bus instead.
5. If it takes more than 2–3 dB to fix, the problem is on a track. Find the track.

It's faster than guessing, and it's why I have an EQ on the mix bus from the start, even though it sits at 0 dB most of the time.

### Top-down, bottom-up or mixing through?

Mix engineers disagree here. Top-down means EQ and compression on the mix bus from the start, so the mix gels faster. Bottom-up means waiting with the mix bus until the very end, because early EQ on the whole mix can hide flaws in the recording and the balance. A middle ground is a very light curve of 0.5–1.5 dB that you mix through.

If you mix in an untreated room, I'd recommend bottom-up or the very light curve. A small room fools you in the low end: some bass notes get boosted, others almost disappear. You easily end up boosting or cutting the low end of the whole mix to correct the room, not the song. More on that in the article on [muddy low end in a metal mix](/en/blog/fix-muddy-low-end-metal-mix).

---

## 2. Should mix bus EQ go before or after the bus compressor?

Both are used, but a good rule is: cut before the compressor, boost after. Cuts before the compressor stop mud, rumble and harsh peaks from making the compressor pump. Boosts after the compressor don't get clamped back down.

A typical mix bus chain in a rock or metal mix looks like this:

1. **Corrective EQ:** small cuts in mud, boxiness or harshness, plus an optional gentle high-pass filter (HPF).
2. **Bus compressor:** the glue that holds the mix together.
3. **Tone-shaping EQ:** broad boosts of thump, fullness or air.

If you only want to use one EQ, use the compressor's own sidechain filter instead. Many bus compressors have a high-pass filter on the sidechain, typically around 60–100 Hz, so the kick and bass don't drive the compressor. Then the EQ can sit after the compressor and handle both cuts and boosts.

```figure
{
  "type": "chain",
  "title": "The mix bus chain in rock and metal",
  "source": "The article's recommendations",
  "steps": [
    {
      "label": "Corrective EQ",
      "detail": "Small cuts in mud, boxiness, harshness"
    },
    {
      "label": "Bus compressor",
      "detail": "Sidechain HPF around 60–100 Hz"
    },
    {
      "label": "Tone-shaping EQ",
      "detail": "Broad boosts of thump, fullness or air"
    }
  ],
  "caption": "Cut before the compressor so mud, rumble and harsh peaks don't make it pump, and boost after it so the compressor doesn't clamp the boosts back down. If the compressor has a high-pass filter on its sidechain around 60–100 Hz, the kick and bass don't drive it, and one EQ after the compressor can handle both cuts and boosts."
}
```

### Minimum phase or linear phase?

Use minimum phase, which is the default in most EQs. A linear-phase EQ rings symmetrically, both before and after the transient, so a faint smear appears before the hit actually lands. That's called pre-ringing. It's worst in the low end, with narrow Q and on sharp transients like kick and snare, and it blurs exactly the punch metal lives on. With minimum phase, all the ringing comes after the transient, where the drums mask it.

---

## 3. The whole-mix frequency map: from bottom to top

Most mixes only need two or three of these moves, and many bands should simply stay at 0 dB. The areas are sorted from the bottom up.

```figure
{
  "type": "bands",
  "title": "Boosts and cuts on the whole mix",
  "source": "Typical areas in rock and metal",
  "rows": [
    {
      "label": "Boost (broad Q)",
      "ranges": [
        {
          "from": 40,
          "to": 80,
          "label": "Thump"
        },
        {
          "from": 150,
          "to": 400,
          "label": "Fullness"
        },
        {
          "from": 1000,
          "to": 2000,
          "label": "Presence"
        },
        {
          "from": 4000,
          "to": 5000,
          "label": "Bite"
        },
        {
          "from": 10000,
          "to": 18000,
          "label": "Air"
        }
      ]
    },
    {
      "label": "Cut (narrower Q)",
      "ranges": [
        {
          "from": 20,
          "to": 30,
          "label": "HPF (optional)",
          "tone": "ink"
        },
        {
          "from": 100,
          "to": 400,
          "label": "Mud",
          "tone": "rec"
        },
        {
          "from": 600,
          "to": 900,
          "label": "Boxiness",
          "tone": "rec"
        },
        {
          "from": 3000,
          "to": 4500,
          "label": "Harshness",
          "tone": "rec"
        }
      ]
    }
  ],
  "caption": "Boost with broad Q around 40–80 Hz (thump), 150–400 Hz (fullness), 1–2 kHz (presence), 4–5 kHz (bite) and from 10 kHz up (air). Cut with a slightly narrower Q in the mud (100–400 Hz), boxiness (600–900 Hz) and harshness (3–4.5 kHz). Notice that fullness and mud live in the same area: the difference is Q, and most mixes only need two or three moves."
}
```

### Below 30 Hz: a gentle high-pass filter (optional)

A gentle filter around 20–30 Hz at 6–12 dB per octave removes rumble you can't hear but that the compressor and limiter still react to. It's optional. Set it higher than 35–40 Hz and the kick and bass lose weight. A minimum-phase filter also shifts phase in the low end, and in some cases that can make peaks rise instead of fall. If your individual tracks are filtered properly, you can often skip it.

### Around 80 Hz: thump (boost)

A boost of 0.5–1.5 dB around 80 Hz gives the kick more chest thump and the bass more firmness. Go lower, around 40–60 Hz, and you get more deep rumble for down-tuned modern metal, but the mix gets less tight if you overdo it.

**The cost:** Too much here turns double kicks to mush.

### 100–400 Hz: mud (cut) and fullness (boost)

The same area can both lack something and have too much, which is why it's so tricky. The difference lies in the Q:

* **Mud: cut with a moderately narrow Q.** Sweep to find the exact spot. Around 100–116 Hz cleans up the upper bass so the deep low end feels deeper. Around 180–300 Hz tightens woolliness. Around 300–400 Hz clears space between guitars and bass. Cut 1–1.5 dB.
* **Fullness: boost with a very broad Q.** If the mix is balanced but a bit thin, a broad boost of around 0.5 dB somewhere in 150–400 Hz can give it more body and size. Never use a narrow Q here.

**The cost:** Cut too much and the mix sounds cleaner instantly, but the guitars and drums lose their weight and sound thin on real speakers.

### 600–900 Hz: boxiness (cut)

A small cut between 600 and 900 Hz can remove the nasal, boxy tone that makes a mix sound like it was recorded in a basement. Jordan calls it "basement sound". It usually comes from close mics on the drums, bleed between mics and reflections in a small room. A 1 dB cut here can make the mix sound bigger.

**The cost:** Take too much and the snare's body and the guitars' midrange disappear.

### Around 1 kHz: presence (boost)

A broad, gentle boost around 1 kHz (or 1–2 kHz) pushes distorted guitars, vocals and the snare's crack towards the listener. It's the area most people forget because they're busy with the lows and highs. It's often where rock and metal gets its in-your-face feel.

**The cost:** Take too much and the mix sounds thin and a bit odd in the midrange.

### 3–4.5 kHz: harshness (cut)

A small cut between 3 and 4.5 kHz takes the edge off high-gain guitars, screamed vocals and harsh cymbals. It can be static or dynamic, so it only steps in when things get too much.

**The cost:** Cut too much and the mix loses bite and sounds limp.

### Around 5 kHz: bite (boost)

A boost around 4–5 kHz gives vocals, drums and guitars more edge and definition. It's also the most dangerous boost on a metal mix. If the guitars already have fizz, or the cymbals are bright, 5 kHz makes them worse. Some pair it with a small dip around 2–3 kHz so it doesn't turn shrill.

**The cost:** Fizz, harsh cymbals and ear fatigue.

### From 10–12 kHz up: air (boost)

A broad high shelf from around 10–12 kHz gives the mix sheen and openness without boosting the aggressive bite around 5 kHz. On very smooth EQs, some set the shelf even higher, around 12–18 kHz.

**The cost:** Take too much and the hi-hat and the vocal's s-sounds start to poke out.

---

## 4. In which order should you work?

Start by removing what bothers you, and only boost afterwards. That way you avoid boosting something you'll have to cut later anyway.

1. **Cut first:** harshness around 3.5–4.5 kHz, mud in 100–400 Hz and boxiness in 600–900 Hz, if the mix needs it.
2. **Then judge the middle:** fullness in 150–400 Hz and presence around 1 kHz.
3. **Finally the extremes:** thump below 80 Hz, bite around 5 kHz and air from 10–12 kHz.

Skip every band the mix doesn't need. If you run the test from section 1 on every move, you'll rarely end up with more than three or four active bands.

```figure
{
  "type": "eq",
  "title": "A light curve on the mix bus",
  "source": "Example setting",
  "settings": [
    {
      "label": "Cut only",
      "bands": [
        {
          "type": "peak",
          "freq": 250,
          "gain": -1,
          "q": 1.5
        }
      ]
    },
    {
      "label": "Cut and boost",
      "bands": [
        {
          "type": "peak",
          "freq": 250,
          "gain": -1,
          "q": 1.5
        },
        {
          "type": "peak",
          "freq": 1000,
          "gain": 1,
          "q": 0.7
        },
        {
          "type": "highshelf",
          "freq": 12000,
          "gain": 1
        }
      ]
    }
  ],
  "marks": [
    {
      "freq": 250,
      "label": "Mud"
    },
    {
      "freq": 1000,
      "label": "Presence"
    }
  ],
  "caption": "Cut first: -1 dB at 250 Hz with a slightly narrower Q. Then boost broadly: +1 dB at 1 kHz and a high shelf of +1 dB from 12 kHz. Three bands, none above 1.5 dB, and the whole curve stays well below the 2 dB ceiling."
}
```

---

## 5. Which EQ should you use on the mix bus?

You can use two types: a clean digital EQ when you want to see exactly what you're doing, and a broad analog-style EQ when you want colour and wide curves. Both work as long as you stick to the rules from the start.

* **Clean digital EQ:** FabFilter Pro-Q, iZotope Ozone EQ or TDR Nova. Precise, transparent and good for corrective cuts. Nova and Pro-Q can also work dynamically, which is great for harshness that only shows up in the chorus.
* **Analog-style EQ:** Pultec EQP-1A emulations, Dangerous BAX EQ, SSL emulations or Maag EQ4M for air. Their broad curves are hard to make ugly. Many of them also have no spectrum display, and that's an advantage: you turn knobs by ear instead of by screen.

> **Pro tip:** The classic Pultec trick is to boost and cut the low end at the same time. The dip lands a little above the frequency you've selected, so you get more deep low end and less mud in one move. Listen for where the dip actually lands in your mix.

**Be careful with mid/side EQ on the mix bus.** Some use a high-pass filter on the sides only to gather the low end in the centre, but a regular minimum-phase filter shifts phase between mid and side, which can distort the stereo image and make the panned guitars thinner. If you want a narrower low end or wider guitars, it's safer to do it on the panned guitar and drum tracks.

The same goes for automatic "smart" EQs like Gullfoss or Soothe. Push them too hard on the whole mix and they suck the edge out of distorted guitars and drums. Use them very lightly.

---

## 6. Common mistakes with EQ on the whole mix

Most mix bus EQ mistakes come down to fixing track problems on the whole mix or getting fooled by loudness.

* **The smiley-face curve:** Boosts at 60 Hz and 10 kHz sound exciting at first because the mix gets louder. But the guitars and vocals fall back instead of coming forward, because the middle is missing.
* **Big cuts to rescue a track:** -5 dB at 400 Hz on the mix bus to fix a guitar also hollows out the vocal and the snare. The same goes for notching harsh cymbals on the whole mix.
* **The same EQ twice:** If you've boosted 10 kHz or cut 300 Hz on 20 tracks, don't do it again on the mix bus. It quickly gets extreme.
* **Presets and curves from the internet:** A "mastering curve" knows nothing about your mix or your room.

If you're unsure what belongs on the tracks and what belongs on the mix bus in your own mix, send me the tracks. I'll do a free, no-obligation test mix of a verse and a chorus so you can hear the difference. You can see the whole process on the page about [remote mixing](/en/remote-mixing).

---

## 7. Should you leave mix bus EQ on when sending to mastering?

Yes, keep the light EQ and bus compression on if you mixed through them, because the balance of the mix was built with them in place. Do switch off the limiter or maximizer at the end of the chain, so your mastering engineer has room to work.

How to get ready:

* **Keep:** the light EQ and the bus compression you mixed through.
* **Switch off:** any limiter, clipper or maximizer that's only there to make the mix loud.
* **No clipping:** How much headroom (space up to 0 dBFS) you should leave varies from one mastering engineer to the next, so ask. What matters most is that the file doesn't clip.
* **Feel free to send an extra version:** one with your limiter on, so the mastering engineer can hear how loud you imagine the song. Some also ask for a version with no mix bus processing at all, just in case.

Mastering EQ is a different thing from mix bus EQ. It happens on the finished stereo file, often by another person in another room, and makes the song fit the record and work on every system. For how loud the finished master should be, read the article on [mastering loudness for Spotify](/en/blog/mastering-loudness-spotify-metal).

---

## Summary

* Keep mix bus EQ at 0.5–2 dB per band, never more than 3 dB, with one EQ and no more than 4–5 bands.
* Use broad Q for boosts and slightly narrower Q for cuts, and always level-match when comparing.
* Run the diagnostic test: if a move only helps one group, move it to that group.
* Cut before the bus compressor, boost after, and use minimum phase.
* Cut first (harshness, mud, boxiness), then judge the middle (fullness and 1 kHz), and leave the extremes for last (80 Hz, 5 kHz and air).
