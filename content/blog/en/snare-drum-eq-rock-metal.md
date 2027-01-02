---
title: "How to EQ a Snare Drum for Rock and Metal: 4 Key Frequency Areas"
seoTitle: "How to EQ a Snare Drum for Rock and Metal: 4 Key Areas"
description: "How to EQ a snare drum for rock and metal: the four frequency areas that give body, crack and bite through heavy guitars, and what to do when the hi-hat bleeds."
date: "2026-12-29"
updated: "2027-01-02"
author: "Frederik Dinesen"
pillar: "Mixing & Audio Tips"
alternateSlug: "lilletromme-eq-rock-metal"
faq:
  - question: "What frequencies should you boost and cut on a rock or metal snare?"
    answer: "Start with a high-pass filter around 80 Hz. Then boost around 8 kHz for wire sizzle and crack, around 200 Hz for body and a little around 2.5 kHz for bite through the guitars. If the snare still sounds boxy or honky, cut a few dB somewhere between 600 and 900 Hz. Do all of it in the full mix, not in solo."
  - question: "Where should the high-pass filter sit on a snare drum?"
    answer: "On the top mic, usually around 70–100 Hz. That removes rumble and kick bleed without touching the snare's fundamental, which sits around 180–220 Hz. Go above 120–150 Hz and the snare loses its body. The bottom mic can be filtered higher, around 150–250 Hz."
  - question: "How do you EQ a snare without boosting the hi-hat?"
    answer: "Hi-hat bleed sits in the same range as the snare's crack and wire sizzle, roughly 3–8 kHz. Boost the top end until you hear the hi-hat getting harsh, then back off a little. If the hi-hat limits you too early, use a gate with a filtered sidechain, a multiband expander, or blend in a clean snare sample for the top end."
  - question: "Should you EQ a snare before or after compression?"
    answer: "Both are used. With EQ before the compressor, the compressor reacts more to the areas you boosted and pulls more out of them. With a slow attack, the hit gets through before the compressor clamps down, and you get a harder smack. With EQ after the compressor, you change the tone without changing how hard the compressor works. Many engineers make the big moves before the compressor and clean up the low mids and top end afterwards."
  - question: "Why does my snare disappear when the guitars come in?"
    answer: "Because distorted rhythm guitars fill the same areas as the snare, especially 200–300 Hz and 2–3 kHz. It's often better to cut 2–4 dB on the guitars around 200–300 Hz and 1.5–3 dB around 2–3 kHz than to keep boosting the snare."
---

In rock and metal, the snare has to cut through a wall of downtuned guitars, bass and cymbals. It needs body, crack and bite, without sounding like a cardboard box or hurting your ears.

When bands send me multitracks, the snare has often been EQ'd in solo: fat and nice on its own, but gone the moment the rhythm guitars come in. The problem is rarely the level. It has simply been EQ'd to sound good alone. The method below comes from Jordan Valeriote of Hardcore Music Studio, whose online courses I’ve taken several of, and it's what I start from myself when I EQ a snare drum for rock and metal.

**In short:** A rock or metal snare usually only needs a high-pass filter around 80 Hz and four EQ areas: a boost around 8 kHz for wire sizzle and crack, a boost around 200 Hz for body, a smaller boost around 2.5 kHz for bite through the guitars, and possibly a cut between 600 and 900 Hz if it still sounds boxy. Do it in the full mix, and if the snare gets thin, add more at 200 Hz instead of pulling the top end back down.

---

## Before you EQ: polarity, snare bus and high-pass

Before you touch the EQ, the snare mics need to work together, and the rumble underneath has to go. Otherwise you end up EQing a phase problem.

**Check the polarity.** When the stick hits, the batter head moves away from the top mic, while the resonant head moves toward the bottom mic. So the two mics can work against each other.

1. Listen to the top mic together with the overheads, and pick the polarity that sounds fullest.
2. Unmute the bottom mic and try flipping its polarity (the Ø button). Pick the setting that gives the most body and punch.
3. Listen again with the whole kit.

No EQ can save a snare that sounds thin because its mics cancel each other out.

**Send top and bottom to a mono snare bus.** That way you EQ and compress the snare as one instrument, instead of the two mics pulling in different directions. The bottom mic usually sits 10–15 dB below the top and is only there for a bit of wire sizzle.

**Put a high-pass filter (HPF) on the top mic around 70–100 Hz.** It removes rumble and most of the kick from the snare track. The snare's fundamental sits higher, around 180–220 Hz, so you leave it alone. The bottom mic can be filtered higher, around 150–250 Hz.

Don't go above 120–150 Hz on the top mic. The snare loses its body, and all that's left is the attack.

---

## What are the 4 EQ areas on a rock and metal snare?

The four areas are wire sizzle and crack around 8 kHz, body around 200 Hz, bite around 2.5 kHz and the boxy midrange between 600 and 900 Hz. You boost the first three and only look at the midrange at the end. That's the opposite order of most cheat sheets, which have you hunting for ugly frequencies in solo. But once the top end and the body are in place, the midrange often sounds fine on its own.

Do all four in the full mix, with guitars, bass and cymbals playing.

```figure
{
  "type": "eq",
  "title": "The four EQ areas on a rock and metal snare",
  "source": "Example setting",
  "settings": [
    {
      "label": "Three boosts",
      "bands": [
        {
          "type": "highpass",
          "freq": 80,
          "q": 0.7
        },
        {
          "type": "peak",
          "freq": 200,
          "gain": 3,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 2500,
          "gain": 1.5,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 8000,
          "gain": 4,
          "q": 0.8
        }
      ]
    },
    {
      "label": "With a cut for honk",
      "bands": [
        {
          "type": "highpass",
          "freq": 80,
          "q": 0.7
        },
        {
          "type": "peak",
          "freq": 200,
          "gain": 3,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 750,
          "gain": -3,
          "q": 2.5
        },
        {
          "type": "peak",
          "freq": 2500,
          "gain": 1.5,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 8000,
          "gain": 4,
          "q": 0.8
        }
      ]
    }
  ],
  "marks": [
    {
      "freq": 200,
      "label": "Body"
    },
    {
      "freq": 750,
      "label": "Honk"
    },
    {
      "freq": 2500,
      "label": "Bite"
    },
    {
      "freq": 8000,
      "label": "Wires and crack"
    }
  ],
  "caption": "High-pass around 80 Hz, then boost around 8 kHz for wire sizzle and crack, around 200 Hz for body and a little less around 2.5 kHz for bite. The cut between 600 and 900 Hz only comes in if the snare still sounds honky. Notice that the 2.5 kHz boost is the smallest of the three."
}
```

### 1. Wire sizzle and crack: start with a boost around 8 kHz

Around 8 kHz you'll find the snare wires and the bright crack that makes the snare jump out. Start here, with a wide bell or a high shelf.

Don't be shy. In solo, a boost of a couple of dB quickly sounds bright because the hi-hat comes up too, but in the mix it's often nowhere near enough. Turn it up until it's clearly too much, then back off. **It's the hi-hat that sets the limit for how much you can boost**, not the snare. I'll come back to that.

### 2. Body: boost around 200 Hz

Around 200 Hz sits the snare's fundamental, and that's where the body and weight come from. On a standard 14" snare, the fundamental is usually between 180 and 220 Hz: tuned lower in classic rock and stoner, higher and tighter in metal and punk. Sweep a small boost between 180 and 220 Hz and stop where the snare sounds heaviest.

8 kHz and 200 Hz work as a pair. Once you've boosted the top, the snare can sound thin. **Then add more at 200 Hz instead of turning down 8 kHz.** With those two boosts you're usually most of the way to a finished snare.

> **Pro tip:** If your 200 Hz boost also drags up 300–400 Hz and the snare turns muddy, try a low shelf with a high Q (resonance) instead of a bell. Nolly Getgood uses this trick: the shelf creates a small bump right around the fundamental and a small dip just above it. You get the body without the mud.

### 3. Bite: a smaller boost around 2.5 kHz

Around 2.5 kHz is the midrange that makes the snare poke through distorted guitars, and that keeps it audible on phone speakers and cheap earbuds, where the low end and the extreme top disappear. Boost a little here, less than at 8 kHz and 200 Hz.

The ear is very sensitive in this range, so too much makes the snare harsh and fatiguing. If the snare is already bright, try 4–5 kHz instead. That gives you a sharper stick attack instead of the grittier bite at 2.5–3 kHz. Which works best depends on where your guitars sit.

### 4. Boxy and honky: cut between 600 and 900 Hz, only if needed

Only once the three boosts are in place do you listen to the midrange. If the snare still sounds honky or ringy, cut a few dB somewhere between 600 and 900 Hz. Often you won't need it at all.

There are two different problems to listen for:
* **Cardboard boxiness:** Hollow and dull. It usually sits lower, around 300–500 Hz. Cut 2–5 dB.
* **Honk and ring:** It sits higher, from roughly 600 Hz up toward 1.2 kHz. Cut 2–4 dB with a narrow bell, or use a dynamic EQ if only certain hits ring.

Don't carve deep -10 dB notches in the midrange. It sounds clean in solo, but in the mix the snare turns thin and hollow, like plastic.

---

## Rock and metal snare EQ cheat sheet

Here's the whole method in one place. Use it as a starting point, and adjust to the snare and the mix.

* **HPF on the top mic, 70–100 Hz:** Removes rumble and kick bleed. Watch out: above 120–150 Hz you lose the body.
* **8 kHz, boost:** Wire sizzle and crack. Start here, and push until the hi-hat gets harsh. Watch out: hi-hat bleed.
* **180–220 Hz, boost:** Body and fundamental. Add more if 8 kHz makes the snare thin. Watch out: mud at 300–400 Hz.
* **2.5 kHz, smaller boost:** Bite through the guitars and on small speakers. Try 4–5 kHz on a bright snare. Watch out: too much sounds harsh.
* **600–900 Hz, cut a few dB (only if needed):** Honk and ring. Cardboard boxiness sits lower, at 300–500 Hz. Watch out: deep notches make it hollow.
* **HPF on the bottom mic, 150–250 Hz:** Keeps the bottom mic for the wires. Sit it 10–15 dB below the top.

---

## How do you EQ a snare with a lot of hi-hat bleed?

Boost the top end until the hi-hat gets harsh, back off a little, and then remove the bleed between hits with a gate, an expander or a sample. Hi-hat bleed (the hi-hat picked up by the snare's top mic) sits in the same range as the snare's crack and wire sizzle, roughly 3–8 kHz, so when you boost 8 kHz, you boost the hi-hat too.

Cutting the top with a low-pass filter is the wrong fix. It kills the snare. Try these instead, in this order:

1. **A gate with a filtered sidechain:** Put the gate on the top mic and filter the signal the gate listens to (the sidechain) so it only contains the snare's range: high-pass above about 100 Hz and low-pass below about 3–4 kHz. That way the hi-hat doesn't open the gate, and the hi-hat between hits disappears.
2. **A multiband expander on 3–8 kHz:** It turns the top end down between hits and opens up again when the snare hits. A regular dynamic EQ does the opposite: it turns down when the signal is loud, which is the snare hit itself. If your dynamic EQ can run as an expander, that works too.
3. **Blend in a sample for the top end:** If the bleed still sets the limit, put one clean snare sample underneath and let it carry most of the top end. Stick to one sample that matches the snare. Stacking several samples sounds muddy and fake.

---

## Should you EQ a snare before or after compression?

Both are used by professionals: EQ before the compressor changes what the compressor reacts to, while EQ after only changes the tone.

* **EQ before the compressor:** The compressor reacts more to the areas you boosted, especially 200 Hz and 8 kHz, and pulls more out of them. With a slow attack, the boosted hit gets through before the compressor clamps down on the rest of the hit, and you get a harder, more aggressive smack. That's how Jordan Valeriote does it: gate, channel-strip-style EQ, then compressor.
* **EQ after the compressor:** You change the tone without changing how hard the compressor works.

Many do both: the big moves before the compressor, and an EQ afterwards that cleans up the low mids a bit and polishes the top end.

```figure
{
  "type": "chain",
  "title": "A typical snare chain",
  "source": "Example setup",
  "steps": [
    {
      "label": "Gate",
      "detail": "Filtered sidechain: high-pass 100 Hz, low-pass 3–4 kHz"
    },
    {
      "label": "EQ (the big moves)",
      "detail": "8 kHz, 200 Hz and 2.5 kHz"
    },
    {
      "label": "Compressor",
      "detail": "Slow attack, so the hit gets through"
    },
    {
      "label": "EQ (clean-up)",
      "detail": "Low mids and top end"
    },
    {
      "label": "Clipper",
      "detail": "Shaves off the sharpest peaks"
    }
  ],
  "caption": "The gate only listens to the snare's range (high-pass at about 100 Hz and low-pass at about 3–4 kHz), so the hi-hat doesn't open it. The big EQ moves go before the compressor, and with a slow attack the hit gets through. The EQ afterwards polishes, and the clipper shaves off the sharpest peaks, so you don't need to boost 10 kHz and up."
}
```

**Try saturation or a clipper before you boost more top end.** If the snare can't get loud enough without the transients (the sharp peaks of the hit) eating your headroom, put a clipper after the EQ and compressor to shave off the sharpest peaks. That lets the snare sit louder against the compressed guitars without boosting 10 kHz and up until it gets harsh.

---

## Why does the snare disappear when the guitars come in?

Because distorted rhythm guitars fill the same frequencies as the snare. The guitars build up around 200–300 Hz, where the snare's body sits, and their bite sits around 2–3 kHz, the same place as the snare's bite.

```figure
{
  "type": "bands",
  "title": "Where the snare collides with guitars and hi-hat",
  "source": "Typical ranges from the article",
  "rows": [
    {
      "label": "Snare",
      "ranges": [
        {
          "from": 180,
          "to": 220,
          "label": "Body"
        },
        {
          "from": 2000,
          "to": 3000,
          "label": "Bite"
        },
        {
          "from": 3000,
          "to": 8000,
          "label": "Crack and wires"
        }
      ]
    },
    {
      "label": "Rhythm guitars",
      "ranges": [
        {
          "from": 200,
          "to": 300,
          "label": "Build-up",
          "tone": "rec"
        },
        {
          "from": 2000,
          "to": 3000,
          "label": "Bite",
          "tone": "rec"
        }
      ]
    },
    {
      "label": "Hi-hat bleed",
      "ranges": [
        {
          "from": 3000,
          "to": 8000,
          "label": "Bleed",
          "tone": "rec"
        }
      ]
    }
  ],
  "caption": "The snare's body sits around 180–220 Hz, right where the rhythm guitars build up at 200–300 Hz, and the guitars' bite at 2–3 kHz sits in the same place as the snare's. Hi-hat bleed fills 3–8 kHz on top of the crack and wires. Cut 2–4 dB on the guitars at 200–300 Hz and 1.5–3 dB at 2–3 kHz before you boost the snare more."
}
```

If you just keep boosting the snare, it ends up harsh and still doesn't really come forward. Make room in the guitars instead:

* **Cut 2–4 dB around 200–300 Hz on the rhythm guitars.** The snare's body gets room, and the guitars often get less muddy too. If you're fighting the low end in general, read my guide to [fixing a muddy low end in a metal mix](/en/blog/fix-muddy-low-end-metal-mix).
* **Cut 1.5–3 dB around 2–3 kHz on the guitar bus**, either statically or with a dynamic EQ triggered by the snare (sidechain) that only dips when the snare hits. That gives the snare room to cut through.

The same goes for the vocal, which fights for the same range. I cover that in [how to EQ rock and metal vocals](/en/blog/rock-metal-vocal-eq).

**Sometimes the problem isn't EQ at all.** A badly tuned snare, uneven rimshots where every hit sounds different, or mics out of phase can't be fixed with EQ. Then it's about the recording. If you're not sure whether it's the recording or the mix holding your snare back, you can send your tracks for a free, no-obligation test mix. Then you'll hear what's actually in your raw tracks. Read more about [how I mix your songs online](/en/remote-mixing).

---

## The key moves

1. Check polarity, send top and bottom to a snare bus, and put an HPF around 80 Hz on the top mic.
2. EQ the snare in the full mix, never in solo.
3. Boost 8 kHz first, as far as the hi-hat allows, then 200 Hz. If the snare gets thin, add body instead of removing top end.
4. Add a little bite at 2.5 kHz, and only cut at 600–900 Hz if the snare still sounds honky.
5. If the snare is still buried, make room in the guitars at 200–300 Hz and 2–3 kHz before you boost more.
