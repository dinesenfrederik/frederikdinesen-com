---
title: "Home Studio Vocal Tracking: 7 Steps to Raw Rock and Metal Vocals"
seoTitle: "Home Studio Vocal Tracking: 7 Steps for Rock & Metal"
description: "How to record rock and metal vocals at home: mic choice, treating the room with what you have, gain staging, monitoring and sending the tracks to mix."
date: "2026-11-10"
updated: "2026-12-17"
author: "Frederik Dinesen"
pillar: "DIY Recording & Tracking"
alternateSlug: "vokalindspilning-hjemmestudie"
faq:
  - question: "Which microphone is best for rock and metal vocals in an untreated room?"
    answer: "A dynamic mic such as the Shure SM7B, Electro-Voice RE20 or a regular Shure SM58. You can sing right up close without overloading them, and they lack the bright top end that makes the room stand out on cheap condensers. So you get more voice and less room."
  - question: "How loud should I record vocals?"
    answer: "Record in 24-bit and aim for peaks between -12 and -6 dBFS on the loudest screams. That leaves plenty of room below 0 dBFS, and the noise is still far down. There is nothing to gain from recording close to 0 dBFS."
  - question: "Is a reflection filter enough to treat the room?"
    answer: "It helps a little, but the most important place to treat is behind the singer. The mic is most sensitive from the front, and that is exactly where the sound bouncing off the wall behind the singer hits it. A couple of duvets or moving blankets behind the singer do more than a reflection filter behind the mic."
  - question: "Should I compress or EQ vocals while recording?"
    answer: "No, record the vocal clean. Compression and EQ can always be added later, but once they are printed into the track they cannot be removed. Use plugins on the headphone mix so the singer hears something that sounds good, but record the track itself without them."
---


In rock and metal, the vocal has to come through a wall of distorted guitars, bass and drums. It needs to be upfront and aggressive without sounding harsh, thin or muddy.

When bands send me tracks to mix, the vocal is usually what gives away that it was recorded at home. Rarely because the mic is too cheap. Almost always because you can hear the room, or because the level was set too hot. You can fix both without buying new gear.

Here are the 7 steps I would go through if I had to record a vocal in an ordinary room.

---

## 1. Choose a dynamic mic over a cheap condenser

In a room with bare walls, a wooden floor and windows, a cheap large-diaphragm condenser is rarely the best choice. Most have a bright top end that brings out the room's reflections, the computer fan and harsh s-sounds, and you usually sing further away from them.

With a dynamic mic you can sing right up close without overloading it, and the top end is softer. So you get more voice and less room. That is why they are used so much for rock and metal vocals:

* **Shure SM7B:** Focused midrange, takes in very little of the room and handles a lot of level. The catch is that it needs a lot of gain.
* **Electro-Voice RE20:** Barely changes tone when the singer moves back and forth. Good for a singer who doesn't stand still.
* **Shure SM58:** Cheap and almost impossible to break. With a good performance and the right distance it works fine for a rock vocal.

> **About gain:** An SM7B needs around +55 to +60 dB of gain for normal singing (less for screaming). If your interface starts to hiss when you turn it all the way up, put an inline booster such as a Cloudlifter CL-1 or sE Dynamite between the mic and the interface. Remember to switch on 48V phantom power on the interface, or it won't work.

```figure
{
  "type": "chain",
  "title": "SM7B with an inline booster",
  "source": "Example setup",
  "steps": [
    {
      "label": "Shure SM7B",
      "detail": "Dynamic, needs +55 to +60 dB of gain"
    },
    {
      "label": "Cloudlifter CL-1",
      "detail": "Or sE Dynamite: inline booster"
    },
    {
      "label": "Interface preamp",
      "detail": "No longer has to supply all the gain"
    },
    {
      "label": "DAW",
      "detail": "Record in 24-bit"
    }
  ],
  "caption": "An SM7B needs +55 to +60 dB of clean gain. If your interface hisses when the preamp is cranked, put a Cloudlifter CL-1 or sE Dynamite between the mic and the interface (it needs 48V phantom power). It adds gain before the preamp, so the preamp doesn't have to run at the top of its range."
}
```

---

## 2. Treat the room behind the singer, not behind the mic

Many people buy a reflection filter and put it behind the mic. It helps a little, but it is in the wrong place.

A standard cardioid mic picks up least from the back and most from the front. The front points at the singer, and behind the singer there is a wall. The voice hits that wall, bounces back and goes straight into the mic from the side where it is most sensitive.

Do this instead:

1. Put the singer some way out into the room, not right up against a wall and not in a corner.
2. Hang moving blankets or thick duvets **behind the singer**, for example over a couple of mic stands or a door.
3. Put a rug on the floor if it is hard.

It costs nothing, and you can hear the difference right away: the vocal gets drier and closer, and most of the hollow room sound disappears.

---

## 3. Mic technique and proximity effect

With directional mics, the closer the mouth is to the capsule, the more low end you get. This is called the proximity effect.

* **Too close (< 2 inches / 5 cm):** The vocal turns muddy in the low end and gets harsh p and b pops (plosives).
* **Too far (> 10 inches / 25 cm):** The vocal sounds thin and picks up too much of the room.
* **A good starting point:** 4 to 6 inches (10–15 cm) from the capsule, with a pop filter in between.

This applies mostly to condensers. On an SM7B or SM58 you can get closer, because the capsule sits some way behind the foam, and the RE20 adds almost no extra low end when you get close.

Teach the singer to pull back a little when screaming in the chorus and lean in for the soft verses. That keeps the level more even on its own.

```figure
{
  "type": "matrix",
  "title": "Distance to the mic: three zones",
  "columns": [
    "Under 5 cm",
    "10–15 cm",
    "Over 25 cm"
  ],
  "rows": [
    {
      "label": "Sound",
      "cells": [
        "Muddy, boomy low end",
        "A good starting point",
        "Thin, too much room"
      ]
    },
    {
      "label": "Watch out for",
      "cells": [
        "Plosives: p and b sounds",
        "Use a pop filter",
        "More of the room's acoustics"
      ]
    }
  ],
  "caption": "Under 5 cm the proximity effect adds too much low end and plosives, and beyond 25 cm the vocal turns thin and the room creeps in. Stay at 10–15 cm with a pop filter, and have the singer pull back on the loud parts and lean in on the soft ones."
}
```

---

## 4. Gain staging in 24-bit: stop chasing 0 dBFS

In 24-bit, the noise is so far down that you don't need to record as hot as possible. That was necessary on tape, where you had to get above the hiss, but not anymore.

When setting your gain:
* **Peaks on the loudest screams:** Keep them between **-12 and -6 dBFS**. That is the number your DAW's meter shows.
* **Average level (RMS):** It will then typically land around **-24 to -18 dBFS**, depending on how dynamic the vocal is.

If the vocal peaks above -3 dBFS, you risk the best take clipping at 0 dBFS. Digital clipping can't be repaired in the mix, so that take is lost.

```figure
{
  "type": "levels",
  "title": "Vocal gain staging in 24-bit",
  "unit": "dBFS",
  "source": "The article's recommendations",
  "scenarios": [
    {
      "label": "Levels",
      "items": [
        {
          "label": "Average level (RMS), typical",
          "value": -20
        },
        {
          "label": "Peaks, lower limit",
          "value": -12
        },
        {
          "label": "Peaks, upper limit",
          "value": -6
        },
        {
          "label": "Clipping risk",
          "value": -3,
          "tone": "rec"
        },
        {
          "label": "Digital clipping",
          "value": 0,
          "tone": "rec"
        }
      ]
    }
  ],
  "caption": "Aim for peaks between -12 and -6 dBFS on the hardest screams. The average level then typically sits around -24 to -18 dBFS. That still leaves plenty of room below 0 dBFS. Once peaks go above -3 dBFS, the most intense take risks clipping digitally, and that can't be repaired in the mix."
}
```

---

## 5. Headphone mix and latency

A singer who feels comfortable sings better. If the singer hears their own voice 15 milliseconds late because of heavy plugins on the track, both pitch and timing suffer.

* **Use direct monitoring or a low buffer size:** If your interface has direct monitoring, turn it on, and turn off monitoring through the DAW on the vocal track so the singer doesn't hear themselves twice. If you monitor through the DAW instead, set the buffer size to 64 or 128 samples and switch off heavy plugins, including on the master bus.
* **Add a little reverb to the headphones:** Most people sing worse in completely dry headphones. Put a light reverb on a send (100% wet if you use direct monitoring) so the singer hears it, but don't record it.

---

## 6. Record 3–5 takes and comp the best parts

Don't try to sing the whole song in one perfect take. Rock and metal vocals are physically demanding, and the voice tires quickly.

Work in sections:
1. Record 3–5 full takes of the first verse.
2. Take a short break with some water, then do the first chorus the same way.
3. Edit the best words and phrases together from the different takes. This is called a vocal comp.

Put short crossfades (10–20 ms) between the edits to avoid clicks.

---

## 7. Get the vocal tracks ready for mixing

If someone else is mixing the song, check the vocal tracks for this before you send them (for the rest of the session, see how to [export stems for mixing](/en/blog/export-stems-for-mixing)):

* **Export from bar 1, beat 1 (0:00.000):** Every vocal track, double, harmony and ad-lib must start at the same point so they line up when they go into the mix session.
* **Turn off all plugins:** No EQ, compression, auto-tune or reverb on the exported WAV files. The mix engineer needs the clean signal to fit the vocal to the guitars and drums. If an effect is part of the song, send it as an extra track.
* **File format:** Export as **24-bit WAV** (or 32-bit float) at your project's native sample rate (44.1 kHz or 48 kHz).
* **Clear names:** `Lead_Vox_Main.wav`, `Lead_Vox_Dub_L.wav`, `Lead_Vox_Dub_R.wav`, `Chorus_Backing_Vox_01.wav`.

---

## Hear your own tracks mixed

Already recorded and want to hear how the tracks sound mixed? I'll do a free test mix of a section of one of your songs, usually a verse and a chorus. No strings attached. Send the raw tracks and you'll hear from me within 3–4 business days.

If you've recorded everything yourselves, read more about [how I mix your tracks online](/en/remote-mixing).
