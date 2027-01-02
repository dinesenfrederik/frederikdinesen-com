---
title: "How to EQ Rock and Metal Vocals: 4 Key Frequency Areas"
description: "How to EQ rock and metal vocals: the four frequency areas that push a vocal through heavy guitars, and when to cut the guitars instead of boosting the vocal."
date: "2026-12-16"
updated: "2027-01-02"
author: "Frederik Dinesen"
pillar: "Mixing & Audio Tips"
alternateSlug: "vokal-eq-rock-metal"
faq:
  - question: "What frequencies should you boost on a rock or metal vocal?"
    answer: "Start with a high shelf around 8 kHz for air, a boost around 4–4.5 kHz for clarity and a boost somewhere between 1 and 2.5 kHz for presence. Do it in the full mix, not in solo, and only cut 1–3 dB at 200 Hz afterwards if the vocal still sounds boomy."
  - question: "Where should the high-pass filter sit on a vocal?"
    answer: "On deep voices and growls, usually around 80–100 Hz, so the chest resonance stays. On brighter clean vocals and high screams you can go up to around 100–150 Hz. Listen in the mix: if the vocal loses power, the filter is set too high."
  - question: "Should EQ go before or after compression on vocals?"
    answer: "Professionals do both. EQ before the compressor shapes the tone the compressor reacts to and makes the vocal more consistent and aggressive. EQ after the compressor keeps more of the transients in the top end. The most important thing is to remove low-end rumble before the compressor has to work on it."
  - question: "Why does my vocal disappear when the guitars come in?"
    answer: "Because distorted guitars fill the same range as the vocal, especially around 1–3.5 kHz and 200–400 Hz. Cutting 1.5–3 dB on the guitar bus around 1.5–3 kHz is often cleaner than boosting the vocal even more, and it saves you from a harsh, fatiguing vocal."
---

In rock and metal, the vocal has to get through a wall of down-tuned guitars, bass and cymbals. When bands send me multitracks, the vocal has often been EQ'd in solo: warm and full on its own, but buried behind the guitars as soon as the rest of the band plays. The method below comes from Jordan Valeriote of Hardcore Music Studio, whose online courses I’ve taken several of, and it's what I start from when I mix rock and metal vocals.

**In short:** To EQ rock and metal vocals you usually only need four areas: a high shelf around 8 kHz for air, a boost around 4–4.5 kHz for clarity, a boost somewhere between 1 and 2.5 kHz for presence, and optionally a 1–3 dB low-shelf cut at 200 Hz if it still sounds boomy. Do it in the full mix, and if the vocal still drowns, cut 1.5–3 dB in the guitars around 1.5–3 kHz instead of boosting more.

---

## Before you EQ: high-pass and always in the full mix

How to EQ rock and metal vocals starts with two rules: EQ in the full mix, and remove the rumble below the voice with a high-pass filter.

**Never EQ the vocal in solo.** On its own, the vocal seems to need more low end and less top. In the mix it's almost always the other way round, because the guitars and drums already fill the lows and lower mids. You have to hear the vocal against the guitars to know what it's missing.

**Set a high-pass filter (HPF) that removes the rumble below the voice.** Mic stand noise, footsteps and traffic sit below what the singer is singing.

* **Deep voices and growls:** Around 80–100 Hz, so the chest resonance stays.
* **Bright clean vocals and high screams:** Around 100–150 Hz.

If the vocal loses power when you switch the filter on, it's set too high. Pull it down until you can no longer hear a difference in the mix.

> **Pro tip:** How much EQ a vocal can take is decided at the recording stage. A cheap, harsh condenser mic in an untreated room gives you a top end that turns hard quickly when you boost it. If you record yourself, read my guide to [home studio vocal tracking](/en/blog/home-studio-vocal-tracking) first.

---

## Which 4 EQ areas matter on a rock and metal vocal?

The four areas are air, clarity, presence and the low end. The idea is to boost the first three with wide bands in the mix and only look at the low end last. That's the opposite of what many tutorials say, but once the top and upper mids come forward, the low end often sounds less muddy on its own.

### 1. Air: a high shelf around 8 kHz

A high shelf at 8 kHz gives the vocal the polished, modern top end you know from released rock and metal records. I use it on the vast majority of vocals, and it can take more than you'd think.

If 8 kHz sounds hard or harsh on the voice or mic you're working with, move the shelf up to 10–12 kHz. You get more air and less bite. Boosting the top also brings out the sibilance, so put a de-esser after the EQ.

### 2. Clarity: boost around 4–4.5 kHz

Around 4.5 kHz is where the consonants sit, the part that lets you hear the words. A boost here gets the lyrics through the guitars. On screams it's usually a little lower, around 4 kHz.

The ear is most sensitive between 2 and 5 kHz, so small changes here do a lot. It's also where the vocal becomes tiring to listen to if you boost too much. Err on the cautious side and listen through the whole chorus.

### 3. Presence: find your spot between 1 and 2.5 kHz

This is the area that pushes the vocal in front of the guitars. Set a boost at 1 kHz and sweep slowly up towards 2.5 kHz while the whole mix plays. Stop where the vocal steps forward without turning hard. On a clean rock vocal it often lands around 1.7 kHz, and on screams around 2 kHz. The heavier and more aggressive the band, the more the vocal usually needs here.

**The same area can also be the problem.** If the vocal sounds nasal, or like it's sung through a megaphone, it's usually somewhere between 1 and 2.5 kHz that you need to cut instead of boost.

Once you've lifted the presence, listen to the top end again. The vocal may sound darker now, and the 8 kHz shelf can take a little more.

### 4. The low end: low shelf at 200 Hz, only if it's boomy

Only when the other three areas are in place do you listen to the low end. If the vocal still sounds boomy, cut 1–3 dB with a low shelf at 200 Hz. This happens especially on screams recorded right up on the mic, where the proximity effect adds extra bass.

Don't do it out of habit. A dip at 200 Hz can sound cleaner in solo and make the vocal thin in the mix. On many clean vocals you won't need it at all.

```figure
{
  "type": "eq",
  "title": "The four areas on a clean vocal and a scream",
  "source": "Example settings",
  "settings": [
    {
      "label": "Clean vocal",
      "bands": [
        {
          "type": "highpass",
          "freq": 90,
          "q": 0.7
        },
        {
          "type": "peak",
          "freq": 1700,
          "gain": 2,
          "q": 1
        },
        {
          "type": "peak",
          "freq": 4500,
          "gain": 2,
          "q": 1.2
        },
        {
          "type": "highshelf",
          "freq": 8000,
          "gain": 3
        }
      ]
    },
    {
      "label": "Scream",
      "bands": [
        {
          "type": "highpass",
          "freq": 120,
          "q": 0.7
        },
        {
          "type": "lowshelf",
          "freq": 200,
          "gain": -2
        },
        {
          "type": "peak",
          "freq": 2000,
          "gain": 3,
          "q": 1
        },
        {
          "type": "peak",
          "freq": 4000,
          "gain": 2,
          "q": 1.2
        },
        {
          "type": "highshelf",
          "freq": 10000,
          "gain": 2
        }
      ]
    }
  ],
  "marks": [
    {
      "freq": 200,
      "label": "Low end"
    },
    {
      "freq": 1700,
      "label": "Presence"
    },
    {
      "freq": 4500,
      "label": "Clarity"
    },
    {
      "freq": 8000,
      "label": "Air"
    }
  ],
  "caption": "Four wide bands instead of many narrow ones. On the clean vocal: presence around 1.7 kHz, clarity around 4.5 kHz and a high shelf at 8 kHz. On the scream, presence sits around 2 kHz and clarity around 4 kHz, the shelf has moved up to 10 kHz, and the low end gets a low-shelf cut at 200 Hz because it's boomy."
}
```


---

## Clean vocals, screams and growls: how the areas shift

Screams usually sit a little higher than clean vocals, and growls have their power in the low end. The four areas are the same, but you land in different places.

* **Clean rock vocal:** HPF around 80–100 Hz. Clarity around 4.5 kHz, presence around 1.7 kHz. Can usually take a generous high shelf, and often doesn't need the 200 Hz cut.
* **High screams (fry):** HPF around 100–150 Hz. Clarity around 4 kHz, presence around 2 kHz. Go easy on the air if the scream is already harsh, because the top can quickly turn into fizz. High screams often get harsh somewhere between 3 and 5 kHz only when the singer goes all the way up. A dynamic EQ is better than a static cut here, because it only cuts when that happens.
* **Deep growls:** HPF around 80–100 Hz. The power sits around 150–250 Hz, so don't cut too much low end, but watch for mud around 250–400 Hz, where kick, bass and down-tuned guitars also live.

If you have both cleans and screams in the same song, put them on separate tracks with separate EQs. One compromise for both rarely sounds good.

```figure
{
  "type": "matrix",
  "title": "Cleans, screams and growls side by side",
  "columns": [
    "Clean rock vocal",
    "High screams",
    "Deep growls"
  ],
  "rows": [
    {
      "label": "High-pass",
      "cells": [
        "80–100 Hz",
        "100–150 Hz",
        "80–100 Hz"
      ]
    },
    {
      "label": "Clarity",
      "cells": [
        "Around 4.5 kHz",
        "Around 4 kHz",
        "Watch the mud"
      ]
    },
    {
      "label": "Presence",
      "cells": [
        "Around 1.7 kHz",
        "Around 2 kHz",
        "Power at 150–250 Hz"
      ]
    },
    {
      "label": "Watch out for",
      "cells": [
        "Rarely needs a 200 Hz cut",
        "Fizz up top, harshness at 3–5 kHz",
        "Mud at 250–400 Hz"
      ]
    }
  ],
  "caption": "Same four areas, different landing spots. Clean vocal: HPF at 80–100 Hz and presence around 1.7 kHz. High screams: HPF at 100–150 Hz, presence around 2 kHz and a dynamic EQ against harshness at 3–5 kHz. Growls: keep the power at 150–250 Hz and watch for mud at 250–400 Hz."
}
```

---

## Should you boost or cut first on a vocal?

On a well-recorded rock or metal vocal I boost first and cut afterwards: air, clarity and presence go on, and the low end only gets cut if it's still needed. The classic textbook method is the opposite, cutting the problems out first. Both can give great mixes.

What I advise against is hunting resonances with a narrow +12 dB boost that you sweep around. With a boost that big, every frequency sounds awful, and you end up with six or seven narrow cuts that take away the character of the voice. The vocal ends up hollow.

My rules of thumb:

* **Wide bands first.** A few wide adjustments sound more natural than many narrow ones.
* **Only cut problems you hear in the mix.** A ringing room tone or an obvious nasal sound is a problem. A frequency that sounds ugly in solo with +12 dB isn't necessarily a problem.
* **Use dynamic EQ for problems that only show up sometimes.** Harshness in the loudest screams shouldn't be cut out of the quiet verses.
* **Gain-match when you compare.** A boost makes the vocal louder, and louder always sounds better. Turn the output down so you compare at the same level.

---

## How do you make vocals cut through heavy guitars?

Cut 1.5–3 dB in the guitars around 1.5–3 kHz before you boost the vocal any more. Distorted rhythm guitars fill exactly the space where the vocal needs to be: mud around 200–400 Hz and bite around 1–3.5 kHz. If you try to win that fight by boosting the vocal +8 dB at 3–4 kHz, you get a harsh vocal that's tiring to listen to, without it actually coming forward.

**It's often cleaner to make room for the vocal in the guitars.** Put the cut on the guitar bus, where the vocal's presence sits. You can barely hear it on the guitars in the mix, but the vocal suddenly stands in front of them.

```figure
{
  "type": "bands",
  "title": "Where the vocal and guitars collide",
  "source": "Frequencies from the article",
  "rows": [
    {
      "label": "Vocal",
      "ranges": [
        {
          "from": 150,
          "to": 250,
          "label": "Low end"
        },
        {
          "from": 1000,
          "to": 2500,
          "label": "Presence",
          "tone": "ink"
        },
        {
          "from": 4000,
          "to": 4500,
          "label": "Clarity"
        },
        {
          "from": 8000,
          "to": 12000,
          "label": "Air"
        }
      ]
    },
    {
      "label": "Guitars",
      "ranges": [
        {
          "from": 200,
          "to": 400,
          "label": "Mud",
          "tone": "rec"
        },
        {
          "from": 1000,
          "to": 3500,
          "label": "Bite",
          "tone": "rec"
        }
      ]
    },
    {
      "label": "Guitar bus cut",
      "ranges": [
        {
          "from": 1500,
          "to": 3000,
          "label": "-1.5 to -3 dB"
        }
      ]
    }
  ],
  "caption": "Distorted guitars fill 200–400 Hz and 1–3.5 kHz, and the latter overlaps the vocal's presence at 1–2.5 kHz. A 1.5–3 dB cut on the guitar bus around 1.5–3 kHz makes room for the vocal without you having to boost it into harshness."
}
```

To go a step further, use a dynamic EQ on the guitar bus with the vocal as the sidechain (the same trick works when you [EQ a snare drum for rock and metal](/en/blog/snare-drum-eq-rock-metal)). The guitars then only dip in that range while there's singing, and keep their bite in the gaps.

If the low end is a problem in the whole mix, not just on the vocal, I've written a guide to fixing [muddy low end in a metal mix](/en/blog/fix-muddy-low-end-metal-mix).

If you've spent a whole evening moving the same bands around without the vocal coming forward, a fresh pair of ears helps you work out whether the problem is in the recording, the arrangement or the mix. You can send a song to a [mix engineer](/en/remote-mixing) as a free, no-obligation test mix.

---

## Should EQ go before or after compression on vocals?

EQ before the compressor gives a more consistent, aggressive vocal, because you're shaping the tone the compressor reacts to. EQ after the compressor keeps more of the transients in the top end. On heavy vocals I usually run the EQ straight into hard compression.

Keep in mind that the four areas are meant to work together with compression. A heavy metal vocal is often compressed 10–20 dB in the loudest parts, and that's part of why it can take those boosts. Without compression, be more careful.

A chain that works for most rock and metal vocals:

1. **Clip gain or volume automation**, so the biggest differences between verse and chorus are evened out.
2. **EQ:** HPF and the four areas.
3. **Compression.**
4. **De-esser**, because the top-end boost also brings out the sibilance.
5. **Saturation and effects.** Put a de-esser on the reverb send too, so the sibilance doesn't smear across the reverb.


---

## Checklist: vocal EQ in order

Here's the whole method in the order I use it, with the full mix playing:

1. **Turn solo off.** Everything happens while the guitars and drums play.
2. **Listen at low volume as you go.** If you can still hear the lyrics with the volume turned right down, the vocal is sitting right.
3. **Set the HPF** around 80–100 Hz on deep voices, 100–150 Hz on bright ones.
4. **Boost the air** with a high shelf at 8 kHz. Move it to 10–12 kHz if it gets hard.
5. **Boost the clarity** around 4–4.5 kHz.
6. **Sweep the presence** between 1 and 2.5 kHz until the vocal stands in front of the guitars. Cut instead if it sounds nasal.
7. **Check the low end** last: a 1–3 dB low-shelf cut at 200 Hz, only if it's boomy.
8. **Cut 1.5–3 dB in the guitars** around 1.5–3 kHz if the vocal still drowns.

A few wide bands in the full mix keep the character of the voice and put the vocal in front of the guitars instead of fighting them.
