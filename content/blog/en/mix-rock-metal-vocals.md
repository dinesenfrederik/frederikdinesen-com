---
title: "Rock Vocal Mixing: How to Cut Through Walls of Heavy Guitars"
description: "Make your vocals cut through heavy guitars: rock vocal mixing with EQ, 1176 into LA-2A compression, saturation and sidechain dynamic EQ on the guitar bus."
date: "2026-12-14"
author: "Frederik Dinesen"
pillar: "Mixing & Audio Tips"
alternateSlug: "mix-rock-metal-vokal"
faq:
  - question: "Should I use an 1176 or an LA-2A on rock vocals?"
    answer: "Use both, in series. An 1176-style FET compressor with a fast attack and the release on 7 (about 50 ms) takes 3–6 dB off the sharp peaks and consonants. An LA-2A-style optical compressor after it smooths the vocal with 2–5 dB of continuous gain reduction, so the vocal sits steadily without pumping."
  - question: "What frequencies should I cut in heavy guitars to make room for vocals?"
    answer: "Pan the rhythm guitars 90–100% left and right, and cut 1.5–3 dB around 500–800 Hz and 2 kHz on the guitar bus. Some engineers use a dynamic EQ with the lead vocal on its sidechain instead. The guitars then dip only 1.5–2.5 dB around 1.5–3 kHz while the vocal is active."
  - question: "Can you use reverb on metal screams, or should you only use delay?"
    answer: "You can use reverb, but not as a long hall inserted directly on the vocal, because that muddies the mix and pushes the singer back. Use a stereo slapback delay (0% feedback, 100 ms left, 200–220 ms right) for width. For more depth, send a mono delay into a 100% wet plate reverb so the dry vocal stays upfront."
  - question: "Where should the de-esser go in an aggressive vocal chain?"
    answer: "Put the de-esser after compression and saturation. Distortion and heavy compression make harsh sibilance around 5–8 kHz much louder, so a de-esser early in the chain can't catch it. Always set the de-esser with the full mix playing, never in solo, or the vocal will start to lisp."
  - question: "How much compression is too much on screamed metal vocals?"
    answer: "When a single compressor has to take 12 dB or more, it usually starts to pump audibly or choke the life and consonants out of the vocal. Split the work instead: 3–6 dB on a fast FET compressor and 2–5 dB on an optical compressor. If you need more density, add a parallel compression bus rather than hitting the main track harder."
---

You've tracked a vocal that sounds raw and aggressive in solo. Then the guitars, bass and drums come in, and the words vanish into a smear of distortion. Or you push the fader so high that the vocal floats on top of the mix like a karaoke track. This is the classic problem in rock vocal mixing, and it gets worse the more high-gain the guitars are.

When bands send me multitracks for mixing, the vocal itself is rarely the problem. The problem is the relationship between the vocal and the guitar wall. So the fix isn't one magic plugin on the vocal track. It's a workflow: clear space in the rest of the mix first, then build the vocal chain so it fits exactly into that space.

**Short answer:** A rock or metal vocal cuts through the guitar wall when you first clear room for it in the guitars and bass (1.5–3 dB around 500–800 Hz and 2 kHz) and then compress it in two stages. A fast 1176-style compressor takes 3–6 dB off the peaks, and an LA-2A-style compressor smooths another 2–5 dB. After that, add harmonic saturation in the upper mids, build space with short slapback delays instead of long reverbs, and balance the vocal against the snare, not the guitars.

Below is the full workflow for how to mix vocals in a rock song, step by step, with the values I start from. I'm skipping the recording side here because I've covered it in the [home studio vocal tracking guide](/en/blog/home-studio-vocal-tracking).

---

## Why do vocals get buried in a heavy rock or metal mix?

Vocals get buried because distorted guitars and bass occupy the same frequencies as the voice and the same part of the stereo image. This is called frequency masking. Multi-tracked high-gain guitars are dense from about 100 Hz all the way up to 12 kHz, so they fill the whole range where the vocal's body, bite and consonants live. On top of that, a distorted bass sits dead center, exactly where the lead vocal needs to be.

The reflex fix is to push the vocal fader up 3–4 dB. You can hear the words, but now the vocal sounds detached, as if it were recorded in a different room from the rest of the band. **The golden rule of heavy mixing: fix the vocal by carving space in the instruments that compete with it, not by pushing the vocal louder.** That is how to blend vocals into a heavy mix instead of pasting them on top.

The second big mistake is mixing the vocal in solo. On its own, the aggressive upper mids around 2–5 kHz sound harsh, so it's tempting to cut them. But those are exactly the frequencies that carry the vocal through the guitars. Do as much vocal work as possible with the full mix playing.

---

## 1. Clear space in the guitars and bass first

Before you touch the vocal chain, give the vocal a pocket in the middle of the mix. You do that by panning the guitars wide and making small, targeted cuts on the guitar bus and the bass.

### Rhythm guitars

- **Panning:** Pan the rhythm guitars 90–100% left and right to keep the center channel as open as possible.
- **Midrange cuts:** Cut 1.5–3 dB around 500–800 Hz and 1.5–3 dB around 2 kHz on the guitar bus.
- **Whistles:** Remove narrow, piercing resonances around 3–4 kHz with a narrow notch filter.
- **Top-end fizz:** Put a low-pass filter on the guitar bus somewhere between 10 and 12 kHz so the harsh fizz doesn't compete with the vocal's air.

### Distorted bass

A distorted bass is one of the most overlooked vocal killers because it sits right in the middle. Cut 2–3 dB around 400–500 Hz and 2–3 dB around 1.5–2.5 kHz, and put a low-pass filter on the bass drive channel so it doesn't fill anything above roughly 5 kHz. The bass should deliver weight and growl, not steal the vocal's clarity. If the low end itself is a problem too, I've written a separate guide on [fixing muddy low end in a metal mix](/en/blog/fix-muddy-low-end-metal-mix).

### Sidechain dynamic EQ: a pocket that only opens when the vocal is active

A static cut at 2 kHz has a downside: the guitars also lose bite in intros, riffs and breaks where nobody is singing. A sidechain dynamic EQ (an EQ where a band only cuts when another signal triggers it) solves that. The guitars dip only while the vocal is active.

1. Put a dynamic EQ such as FabFilter Pro-Q 3, Waves F6 or TDR Nova on the guitar bus. If it has a Mid/Side mode, work on the Mid channel only.
2. Create a broad bell band in the 1.5–3 kHz range, typically centered around 2 kHz.
3. Route the lead vocal to the EQ's external sidechain input, and set the band to listen to the sidechain signal.
4. Adjust the threshold so the band dips no more than 1.5–2.5 dB when the vocal is in.
5. Listen for pumping. If the release is too fast, the guitars flutter between words. If it's too slow, they stay ducked into the next riff.

> **Pro tip:** Static or dynamic is a matter of taste. Some engineers prefer a fixed, broad 1–2 dB cut around 700 Hz or 2 kHz because it's transparent and can't pump. The dynamic approach needs more fine-tuning, but it keeps the guitars' full tone whenever the vocal rests.

```figure
{
  "type": "eq",
  "title": "Guitar bus: static cut vs. sidechain dynamic EQ",
  "source": "Example setting",
  "settings": [
    {
      "label": "Static cut",
      "bands": [
        {
          "type": "peak",
          "freq": 700,
          "gain": -2,
          "q": 1
        },
        {
          "type": "peak",
          "freq": 2000,
          "gain": -2,
          "q": 1.2
        },
        {
          "type": "lowpass",
          "freq": 11000,
          "q": 0.7
        }
      ]
    },
    {
      "label": "Dynamic: vocal resting",
      "bands": [
        {
          "type": "lowpass",
          "freq": 11000,
          "q": 0.7
        }
      ]
    },
    {
      "label": "Dynamic: vocal active",
      "bands": [
        {
          "type": "peak",
          "freq": 2000,
          "gain": -2,
          "q": 0.8
        },
        {
          "type": "lowpass",
          "freq": 11000,
          "q": 0.7
        }
      ]
    }
  ],
  "marks": [
    {
      "freq": 700,
      "label": "Mid cut"
    },
    {
      "freq": 2000,
      "label": "Vocal bite"
    }
  ],
  "caption": "The static cut takes 2 dB around 700 Hz and 2 dB around 2 kHz all the time, including intros and breaks where nobody is singing. The low-pass at 11 kHz removes fizz that would otherwise compete with the vocal's air. With sidechain dynamic EQ, the guitar bus is untouched in the gaps. Only when the vocal comes in does a broad band around 2 kHz dip by about 2 dB, within the 1.5–2.5 dB the article recommends. The pocket only exists when the vocal needs it."
}
```

---

## 2. Compression in rock vocal mixing: 1176 into LA-2A

Serial compression (two or more compressors in a row, each doing part of the work) is the standard on aggressive rock and metal vocals. A single compressor that has to take 12 dB or more usually pumps audibly or chokes the life and consonants out of the performance. Split the job and you get a vocal that is dense and stable but still sounds alive.

### Stage 1: a FET compressor catches the peaks

The first compressor is a fast FET type, such as an 1176 or an emulation like the CLA-76. Its job is to catch the sharp transients: the initial attack of a scream and consonants like "P", "T" and "K".

- **Ratio:** 4:1 or 8:1. For extreme screams, some engineers use "all buttons in" (every ratio button pressed at once) for extra bite.
- **Attack:** Fast on screams and guttural vocals, so the compressor clamps down immediately. For dynamic, clean rock singing, some engineers choose a slower attack around 2–3, letting the first consonants through for bite before the compressor grabs.
- **Release:** 7, the fastest setting (about 50 ms), so the compressor has recovered before the next syllable.
- **Gain reduction:** 3–6 dB on the peaks.

Remember that the knobs on an 1176 run "backwards": 7 is fastest and 1 is slowest, on both attack and release.

### Stage 2: an optical compressor levels it out

The second compressor is an optical or tube-based type, such as an LA-2A, Tube-Tech CL 1B or Summit TLA-100A. Its program-dependent release (the release adapts to the signal itself) softens the edge the FET compressor creates and lifts quiet tail syllables without audible pumping.

- **Gain reduction:** 2–5 dB of continuous smoothing.

**Together, the two stages give you 5–11 dB of compression spread across two compressors, each working in its comfort zone.** That sounds far more natural than 11 dB on one unit.

> **Pro tip:** If the vocal still lacks density and low-mid body, set up a parallel "crush" bus. Send the vocal to an aux with a Pultec-style EQ that lifts the lows and highs slightly, followed by a VCA or tube compressor (DBX 160 or Tube-Tech style) with fast attack and release, squashing about 10 dB. Blend the bus in at 10–25%. You get weight without sacrificing intelligibility on the main track.

---

## 3. EQ and saturation: give the vocal bite and presence

Vocal EQ does two jobs: it cleans up what muddies the vocal and emphasizes what cuts through. The cleanup (high-pass and mud cut) goes before the compressors. The boosts go after, so the compressors don't react to them.

### Cleanup before compression

- **High-pass filter:** 80–100 Hz on clean vocals. On aggressive screams you can go up to 120–150 Hz with a steep 18–24 dB/octave slope. This removes rumble and proximity-effect plosives.
- **Mud and boxiness:** A narrow cut between 300 and 600 Hz, usually around 350–450 Hz. It separates the vocal's body from palm-muted guitar chugs.

### Boosts after compression

- **Core bite:** A broad boost between 1.5 and 2.5 kHz, centered around 2 kHz. It pushes the vocal through the upper-mid fizz of the guitars.
- **Consonants:** A boost in the 3–5 kHz range sharpens consonants and makes the lyrics clearer.
- **Air:** A high shelf from 8–10 kHz compensates for the treble loss that comes with distance. The singer sounds like they're right up against the listener's ear.

**Don't scoop 1–3 kHz on screams or rock vocals to make them sound "smooth" or "modern".** It makes the vocal disappear completely behind the guitar wall.

### Saturation: synthetic midrange

Saturation (harmonic distortion from tape, tube or console emulation) generates overtones in the upper mids. That's what lets low screams and quiet clean passages be heard on small speakers and phones. Plugins like Soundtoys Decapitator, FabFilter Saturn 2, Softube Overstayer and Black Salt Audio Escalator are good tools for the job.

On screams you can go a step further with parallel pedal distortion. Send the vocal to an aux with an overdrive or distortion emulation of the RAT or Tube Screamer type, and blend it in at 10–15%. It adds grit and sustain.

Mixers disagree on placement. Some put saturation directly on the vocal track before compression to color the whole signal. Others prefer a 100% wet parallel aux, because they can high-pass the distortion track around 500 Hz and avoid mud in the low end. Both work. Try both on your own vocal.

---

## 4. Where does the de-esser go in a metal vocal chain?

The de-esser goes after compression and saturation. Distortion and heavy compression make harsh sibilance around 5–8 kHz much louder, so a de-esser early in the chain gets overtaken by everything that comes after it.

Always set the de-esser with the full mix playing. If you pull the sibilance down until it sounds smooth in solo, the vocal will lisp and lose intelligibility as soon as bright hi-hats and cymbals mask it. **The goal isn't a vocal without sibilance, but sibilance that sits level with the cymbals.**

Also avoid hard pitch correction with a fast retune speed on screams and aggressive vocals. It strips out the natural pitch variance and friction that are the whole point of a metal vocal.

### The complete metal vocal mixing chain, in order

1. Clip gain automation on individual syllables (before any processing)
2. High-pass filter and mud cut (300–600 Hz)
3. FET compressor (1176 type, 3–6 dB)
4. Optical compressor (LA-2A type, 2–5 dB)
5. Saturation (on the track or as a parallel aux)
6. Boosts: 1.5–2.5 kHz, 3–5 kHz and a high shelf from 8–10 kHz
7. De-esser
8. Sends: parallel crush bus, slapback delay and delverb

```figure
{
  "type": "chain",
  "title": "The complete rock and metal vocal chain",
  "steps": [
    {
      "label": "Clip gain",
      "detail": "Fix individual syllables before any processing"
    },
    {
      "label": "High-pass + mud cut",
      "detail": "80–100 Hz (screams 120–150 Hz), cut between 300 and 600 Hz"
    },
    {
      "label": "FET compressor",
      "detail": "1176 type, 3–6 dB off the peaks"
    },
    {
      "label": "Optical compressor",
      "detail": "LA-2A type, 2–5 dB of continuous smoothing"
    },
    {
      "label": "Saturation",
      "detail": "On the track or as a parallel aux"
    },
    {
      "label": "Boosts",
      "detail": "1.5–2.5 kHz, 3–5 kHz and a high shelf from 8–10 kHz"
    },
    {
      "label": "De-esser",
      "detail": "After compression and saturation, sibilance at 5–8 kHz"
    },
    {
      "label": "Sends",
      "detail": "Crush bus, slapback delay and delverb"
    }
  ],
  "caption": "The cleanup sits before the compressors so they don't react to rumble and the mud between 300 and 600 Hz. The boosts come after so they don't push the compressors harder. The FET compressor takes 3–6 dB off the peaks and the optical one 2–5 dB. The de-esser sits deliberately late, because saturation and compression amplify sibilance around 5–8 kHz. A de-esser early in the chain gets overtaken by what comes after it."
}
```

---

## 5. Space without mud: slapback, delverb and ducking

Rock and metal vocals get their depth from short delays, not long reverbs. A big hall or plate reverb directly on the vocal lays a blanket of mud over the guitar transients and pushes the singer far back in the mix, which is the opposite of what you want.

### Asymmetric stereo slapback

Set up a stereo delay with 0% feedback, 100 ms on the left side and 200–220 ms on the right. Keep the return low, around -18 to -22 dB. You barely hear it as an echo, but the vocal gains width and dimension without cluttering the center.

### Delverb: depth behind the guitar wall

For clean ballad passages or epic chorus screams, you can build a "delverb". Send the vocal to a mono delay, and let the delay feed a plate reverb set 100% wet with a 4–8 second decay. The dry vocal stays dry and aggressive in the center, while the tail settles atmospherically behind the guitars.

### Ducking the effects

Put a compressor on the delay and reverb returns, and send the dry vocal to its sidechain. The effects then dip 3–6 dB while the vocal is active and bloom in the gaps. **You get the space when there's room for it, and a dry, upfront vocal when the lyrics need to land.**

---

## 6. Level and automation: balance the vocal against the snare

The last and most important step is setting the vocal level, and here I use the snare as the anchor. In modern rock and metal, the snare is the dynamic center point. The vocal should sit just in front of the snare crack, with the guitars tucked underneath both. If you balance the vocal against a wall of guitars instead, you almost always end up with a vocal that either drowns or floats.

Here's how I do it:

1. Pull the vocal fader all the way down and play the full instrumental mix.
2. Slowly bring the vocal up until the words become intelligible.
3. Compare with the snare: the vocal should sit just in front of the crack.
4. Check the balance in mono, and compare with commercial reference tracks in the genre, so the center channel doesn't collapse.

### Doubles and backing vocals

- **Doubles:** Sit vocal doubles about 6 dB below the lead vocal.
- **Chorus harmonies:** Pan the lowest voices 100% left and right, and the higher voices a little narrower, around 70–85%. That builds a wide stereo wall without filling the center, where the lead vocal lives.

```figure
{
  "type": "pan",
  "title": "Room in the center: verse vs. chorus with harmonies",
  "source": "Example setting",
  "settings": [
    {
      "label": "Verse",
      "sources": [
        {
          "label": "Rhythm guitar L",
          "pan": -95,
          "width": 10
        },
        {
          "label": "Rhythm guitar R",
          "pan": 95,
          "width": 10
        },
        {
          "label": "Distorted bass",
          "pan": 0,
          "width": 10
        },
        {
          "label": "Lead vocal",
          "pan": 0,
          "tone": "ink"
        }
      ]
    },
    {
      "label": "Chorus with harmonies",
      "sources": [
        {
          "label": "Rhythm guitar L",
          "pan": -95,
          "width": 10
        },
        {
          "label": "Rhythm guitar R",
          "pan": 95,
          "width": 10
        },
        {
          "label": "Distorted bass",
          "pan": 0,
          "width": 10
        },
        {
          "label": "Low harmonies L",
          "pan": -100,
          "tone": "acc"
        },
        {
          "label": "Low harmonies R",
          "pan": 100,
          "tone": "acc"
        },
        {
          "label": "High harmonies L",
          "pan": -80,
          "tone": "acc"
        },
        {
          "label": "High harmonies R",
          "pan": 80,
          "tone": "acc"
        },
        {
          "label": "Lead vocal",
          "pan": 0,
          "tone": "ink"
        }
      ]
    }
  ],
  "caption": "The rhythm guitars sit 90–100% out to the sides, leaving the center free for the bass and the lead vocal. In the chorus, pan the lowest harmony voices 100% out and the higher voices narrower, around 70–85%. The wall gets wider, but the center still belongs to the lead vocal. Switch to mono and check that the vocal still stands in front when everything folds into the middle."
}
```

### Automation in two layers

Fix individual syllables with clip gain before the signal hits the compressors, so they don't have to work harder on a single shout. Do fader automation last, with the full mix playing, so the vocal follows the song's dynamics from verse to chorus.

If you want to hear how your own tracks hold up in a professional mix before you take all of this on yourself, I offer a free, no-obligation test mix of one song.

---

## Summary: the 5 most important moves for rock vocals

1. **Clear space first:** Pan the guitars 90–100% and cut 1.5–3 dB around 500–800 Hz and 2 kHz on the guitar bus. Cut 2–3 dB around 400–500 Hz and 1.5–2.5 kHz in the distorted bass too, or use sidechain dynamic EQ.
2. **Compress in two stages:** An 1176-style compressor taking 3–6 dB off the peaks, followed by an LA-2A-style compressor with 2–5 dB of smoothing.
3. **Add bite, don't scoop:** Boost around 2 kHz and 3–5 kHz, add saturation, and keep the midrange intact.
4. **De-ess last and in context:** The de-esser goes after compression and saturation and should never be set in solo.
5. **Build space with delays, and balance against the snare:** Use a 100/200–220 ms slapback, a delverb and ducked effects, and place the vocal just in front of the snare crack.

This kind of integration work between the vocal and the instruments is exactly what I do when bands send me their tracks for [remote mixing](/en/remote-mixing).
