---
title: "How to EQ a Kick Drum for Rock and Metal: 6 Key Frequency Areas"
seoTitle: "Kick Drum EQ for Rock and Metal: 6 Key Frequency Areas"
description: "Kick drum EQ for rock and metal: the two cuts and four boosts that push the kick through heavy guitars and down-tuned bass, and when to leave the top alone."
date: "2026-12-19"
updated: "2027-01-02"
author: "Frederik Dinesen"
pillar: "Mixing & Audio Tips"
alternateSlug: "stortromme-eq-rock-metal"
faq:
  - question: "Which frequencies should you cut and boost on a rock or metal kick drum?"
    answer: "Cut first: mud around 250 Hz and the hollow basketball tone around 900 Hz, usually 3–6 dB each. Then boost the low end with a bell around 60 Hz and the attack at either 2.5 kHz or 4.5 kHz. A high shelf from around 8 kHz adds click, but only if the kick was recorded with a dark mic."
  - question: "What frequency is the click on a kick drum?"
    answer: "Most of the click you hear in a metal mix sits between 2 and 5 kHz, where the beater hits the head. Around 2.5 kHz the attack sounds hard and raw, and around 4–4.5 kHz it sounds brighter and slappier. A boost at 8–10 kHz only makes sense on a dark mic; otherwise it sounds papery and disappears into the cymbals."
  - question: "Where should you high-pass a kick drum for metal?"
    answer: "Usually between 20 and 40 Hz, often around 25–35 Hz. It removes the rumble below the note, which eats headroom and makes compressors and limiters work too hard on fast double kick. Set it higher than about 50 Hz without listening and the kick loses its low end."
  - question: "Should you EQ the kick drum before or after the compressor?"
    answer: "A common order is gate, then the corrective cuts, then the compressor, and the tonal boosts last. With the mud at 250 and 900 Hz gone before the compressor, it reacts to the kick's low end and attack instead of the cardboard tone. Boosts after the compressor are easier to dose."
  - question: "Why does my kick sound huge in solo but disappear in the mix?"
    answer: "Because a kick EQ'd on its own usually ends up with too much low end and too little attack. When guitars, bass and cymbals come in, they fill the low end and the top, and the kick drowns. Always EQ it with the whole band playing, and check the low end on headphones and the attack on small speakers."
---

A kick drum in rock and metal has to punch through a wall of high-gain guitars, down-tuned bass, cymbals and sometimes double kick at 200 BPM. The raw recording often sounds like someone hitting a cardboard box: muddy, hollow and without attack. When bands send me multitracks, the kick is rarely badly recorded. It just needs the right cuts before anyone starts boosting.

This method comes from Jordan Valeriote of Hardcore Music Studio, whose online courses I’ve taken several of. It is built around six fixed frequency areas on the kick drum: two to cut and four you can boost. It is what I start with myself when I EQ a kick drum for rock and metal.

**In short:** Kick drum EQ for rock and metal comes down to six areas. First cut mud around 250 Hz and the hollow basketball tone around 900 Hz, usually 3–6 dB. Then boost the low end with a bell around 60 Hz and the attack at either 2.5 kHz or 4.5 kHz, and only use a high shelf from 8 kHz if the kick was recorded with a dark mic. Do all of it in the full mix.

---

## Before you touch a knob: cut first, and never EQ the kick in solo

Kick drum EQ for rock and metal starts with two rules: cut before you boost, and listen with the whole band playing.

**Cut first.** On most tracks I boost before I cut. On the kick I do it the other way around, because a raw kick almost always has too much mud and hollow midrange. Remove that first and the kick immediately sounds closer to a finished record, and you need far less boosting afterwards.

**Never EQ the kick in solo.** On its own, a kick with lots of low end and scooped mids sounds huge. When the guitars, bass and cymbals come in, they fill that low end and that top, and the kick disappears.

**Set a high-pass filter (HPF) low.** A filter between 20 and 40 Hz, often around 25–35 Hz, removes the rumble below the note that you can't hear, but which eats headroom (the space up to 0 dBFS) and makes compressors and limiters work too hard on fast double kick. If the kick is already thin, keep the filter right down around 18–20 Hz or skip it. Set it higher than about 50 Hz without listening and you cut away the low end itself.

---

## The 6 kick drum EQ frequency areas

The kick has two areas you cut and four you can boost. Here they are in the order I work in:

* **Cut 1, around 250 Hz:** Mud and cardboard tone in the low mids. Sweep between 200 and 300 Hz, cut 3–6 dB.
* **Cut 2, around 900 Hz:** Hollow, nasal basketball tone. Cut 3–6 dB.
* **Boost, around 60 Hz:** The low-end thump you feel in your chest. A 2–4 dB bell, not a shelf.
* **Boost, around 2.5 kHz:** Hard, raw and slightly plasticky attack.
* **Boost, around 4.5 kHz:** Bright, slappy attack. My starting point in most heavy mixes.
* **Boost, high shelf from around 8 kHz:** Pointy click on top. Only on dark mics.

**2.5 kHz and 4.5 kHz are two different characters, and you usually only use one of them.** Which one fits depends as much on the beater, the head tuning and the guitar tone as on the genre.

```figure
{
  "type": "eq",
  "title": "The 6 kick drum areas: cuts first, then boosts",
  "source": "Example setting",
  "settings": [
    {
      "label": "Cuts only",
      "bands": [
        {
          "type": "highpass",
          "freq": 30,
          "q": 0.7
        },
        {
          "type": "peak",
          "freq": 250,
          "gain": -5,
          "q": 1.4
        },
        {
          "type": "peak",
          "freq": 900,
          "gain": -4,
          "q": 2
        }
      ]
    },
    {
      "label": "Cuts + boosts (4.5 kHz)",
      "bands": [
        {
          "type": "highpass",
          "freq": 30,
          "q": 0.7
        },
        {
          "type": "peak",
          "freq": 60,
          "gain": 3,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 250,
          "gain": -5,
          "q": 1.4
        },
        {
          "type": "peak",
          "freq": 900,
          "gain": -4,
          "q": 2
        },
        {
          "type": "peak",
          "freq": 4500,
          "gain": 3,
          "q": 1
        },
        {
          "type": "highshelf",
          "freq": 8000,
          "gain": 3
        }
      ]
    },
    {
      "label": "Cuts + boosts (2.5 kHz)",
      "bands": [
        {
          "type": "highpass",
          "freq": 30,
          "q": 0.7
        },
        {
          "type": "peak",
          "freq": 60,
          "gain": 3,
          "q": 1.2
        },
        {
          "type": "peak",
          "freq": 250,
          "gain": -5,
          "q": 1.4
        },
        {
          "type": "peak",
          "freq": 900,
          "gain": -4,
          "q": 2
        },
        {
          "type": "peak",
          "freq": 2500,
          "gain": 3,
          "q": 1
        }
      ]
    }
  ],
  "marks": [
    {
      "freq": 60,
      "label": "Thump"
    },
    {
      "freq": 250,
      "label": "Mud"
    },
    {
      "freq": 900,
      "label": "Basketball"
    },
    {
      "freq": 2500,
      "label": "Hard attack"
    },
    {
      "freq": 4500,
      "label": "Bright attack"
    },
    {
      "freq": 8000,
      "label": "Click"
    }
  ],
  "caption": "Start with the two cuts: 3–6 dB around 250 Hz and 3–6 dB around 900 Hz, with a high-pass filter set low, here at 30 Hz. Then boost 2–4 dB with a bell around 60 Hz and the attack at either 4.5 kHz or 2.5 kHz. The high shelf from 8 kHz only belongs on a dark mic, so it is only in one of the settings."
}
```

---

## The 2 cuts: 250 Hz and 900 Hz

The two cuts remove what makes a raw kick sound like a cardboard box and a basketball. They make the biggest difference, and they are the ones people are most timid with.

### Cut 1: mud and cardboard around 250 Hz

Around 250 Hz sits the low-mid range that makes the kick woolly, muddy and boxed-in. It is the same area where the bass and the heavy guitars also live, so anything the kick has there fights the rest of the mix.

1. Set a bell with a medium to narrow Q (how wide the band is).
2. Sweep between 200 and 300 Hz and find the spot where the cardboard tone is worst.
3. Cut 3–6 dB. On a very boxy live mic it can be more.

**Don't be shy.** Many raw kicks need a lot removed here, and a careful 1–2 dB cut rarely does enough.

### Cut 2: the hollow basketball tone around 900 Hz

Above the mud there is often a second resonance: a hollow, nasal tone, like a basketball bouncing on a gym floor. On a live kick it typically sits somewhere between 500 and 900 Hz, and I start by cutting around 900 Hz.

Cut 3–6 dB, separate from the cut at 250 Hz. Once the hollow tone is gone, the low end and the attack step forward on their own. If your EQ is out of bands, add a second EQ just for the two cuts, so you keep the bands free for boosting.

> **Pro tip:** Some people use the word basketball in a positive sense for the slap the beater gives higher up, around 2–5 kHz. Here I mean the hollow midrange around 900 Hz, which needs to go.

---

## The 4 boosts: 60 Hz, 2.5 kHz, 4.5 kHz and 8 kHz

Once the two cuts are done, the kick needs its low end and attack back. Boost with wide bands and small amounts, and keep listening in the mix.

### Boost: low-end thump around 60 Hz

A bell around 60 Hz gives the thump you feel in your chest. I use it on the vast majority of kicks.

* **Use a bell, not a low shelf.** A shelf also lifts everything below 40 Hz, which mostly adds mud and pressure on the limiter.
* **Start at 2–4 dB.** If the kick already has plenty of sub, skip the boost.
* **Sweep down towards 50 Hz** for a rounder, less defined low end.
* **Sweep up towards 70–80 Hz** for a tighter low end that holds up better on fast double kick.

Just above, around 80–120 Hz, sits the punch you hear on small speakers. The kick shares that area with the bass, so be careful boosting there.

**Judge the low end on headphones or a system with a sub.** Small studio monitors don't show 50–60 Hz properly, and you end up boosting far too much.

> **Pro tip:** On a Pultec-style EQ (EQP-1A) you can boost and cut at 60 Hz at the same time. They don't cancel each other out, because the two passive filters have different curves, and the cut sits slightly higher in frequency than the boost. So you get more sub and a small dip in the mud at once.

### Boost: hard, raw attack around 2.5 kHz

A boost around 2.5 kHz gives a harder, more plasticky and aggressive attack. It suits a raw sound, for example in hardcore, or when the kick should sound less polished. Boost 2–4 dB with a medium to wide bell.

### Boost: bright, slappy attack around 4.5 kHz

Around 4.5 kHz the attack gets brighter and slappier, but less pointy than at 8 kHz. It is my starting point in most heavy mixes. Producer Josh Middleton also places the kick's attack between 2 and 5 kHz, peaking around 4 kHz. There, the short attack cuts through the distorted guitars instead of competing with the cymbals. Boost 2–4 dB with a medium to wide bell.

If the attack is already harsh, start by notching a narrow peak around 3.8–4 kHz before you shape anything broadly.

### Boost: click with a high shelf from 8 kHz (and when to leave it alone)

A high shelf from around 8 kHz adds a pointy click on top of the kick. Use a shelf here, not a bell. But this is the boost that gets copied wrong most often.

**Whether 8 kHz works depends on the source:**

* **Dark dynamic mic like an AKG D112 or the old D12:** Not much comes out on top, so a shelf around 7.5–8 kHz adds the click the mic doesn't deliver by itself.
* **Bright or pre-shaped mic like an Audix D6, or a Shure Beta 91A inside the drum:** It already has the click. An extra boost here quickly turns harsh.
* **Processed, mix-ready samples:** They are often bright already. A peak at 8–10 kHz sounds papery and disappears into the cymbals.

Josh Middleton shows that when 8–10 kHz becomes the loudest part of the kick on fast double kick, it loses its knock and definition and drowns in the cymbals. On bright sources it can even be better to roll off the top with a low-pass filter around 10–12 kHz.

---

## Live kick, bleed and samples

Gate the live mic before you boost the top, or let a sample deliver the click. A live mic in the kick also picks up hi-hat, crash and snare, and if you boost 4–8 kHz on an ungated kick, you boost all that bleed too, and it starts pumping once the compressor kicks in.

* **Gate or expander before EQ:** The cymbals are gone between hits before you boost the top. A gate with a sidechain filter reacts to the kick's low end instead of the cymbals.
* **Check polarity:** If you have both Kick In and Kick Out, check their polarity against each other and against the overheads before you EQ. A polarity problem can't be EQ'd away.
* **Split the job with a sample:** Let the live mic handle the organic low end around 60–70 Hz, and roll off its top so the bleed goes. Tuck a multi-velocity sample underneath and let it deliver a clean, consistent attack around 4–5 kHz.

That way you keep the dynamics of the playing, but get a click that is the same from hit to hit.

---

## How do you stop the kick and down-tuned bass from turning to mud?

Give the kick 50–80 Hz and the bass body 80–150 Hz, and each has its own place in the low end. That split moves with the tuning.

[[figure:kick-bass]]

* **Drop D or Drop C:** The kick can typically sit around 50–60 Hz with the bass above.
* **Drop A, G or lower with fast double kick:** Many move the kick's low end up to around 70–80 Hz and filter below it to keep it tight, and let the bass fundamental sit lower.
* **Make reciprocal cuts:** Cut a narrow notch in the bass where the kick has its centre of weight, and vice versa.
* **Avoid a low shelf on the bass:** It piles up mud below 40 Hz that masks the kick.
* **Sidechain or dynamic EQ:** A fast compressor or dynamic EQ on the bass that pulls 3–4 dB when the kick hits gives the kick room without taking the low end away from the bass.

I go through how I split the low end between kick and bass in more detail in [the guide to a tight low end in a metal mix](/en/blog/fix-muddy-low-end-metal-mix).

---

## Should you EQ before or after the gate and compressor?

Put the gate and corrective cuts before the compressor, and save your boosts for afterwards. That order works on most rock and metal kicks.

```figure
{
  "type": "chain",
  "title": "The kick drum signal chain",
  "steps": [
    {
      "label": "Gate/expander",
      "detail": "Removes bleed between hits"
    },
    {
      "label": "Corrective EQ",
      "detail": "HPF 20–40 Hz, cuts at 250 and 900 Hz"
    },
    {
      "label": "Compressor",
      "detail": "VCA 4:1–5:1, attack 15–30 ms, approx. 70 % wet"
    },
    {
      "label": "Tonal EQ",
      "detail": "60 Hz, 2.5 or 4.5 kHz, optional 8 kHz shelf"
    },
    {
      "label": "Clipper",
      "detail": "Only if the peaks push the bus"
    }
  ],
  "caption": "Clean up before the compressor and shape afterwards. The gate and the cuts at 250 and 900 Hz come first, so the compressor at 4:1–5:1 with a 15–30 ms attack reacts to low end and attack instead of mud. The boosts at 60 Hz and 2.5 or 4.5 kHz come after, where they are easier to dose."
}
```

1. **Gate or expander:** Removes bleed between hits.
2. **Corrective EQ:** HPF at 20–40 Hz and cuts at 250 and 900 Hz, so the compressor doesn't react to the mud.
3. **Compressor:** For example a VCA compressor at 4:1–5:1 with a slightly slow 15–30 ms attack so the beater's attack gets through, and a fast release. Set the mix knob to around 70 percent wet so you don't lose the low end.
4. **Tonal EQ:** Boosts at 60 Hz and 2.5 or 4.5 kHz, and possibly the 8 kHz shelf.
5. **Clipper, if needed:** Shaves the highest peaks off the attack so the kick doesn't push the bus and the limiter.

---

## Rock or metal: same 6 areas, different dose

Metal doesn't need different frequencies from rock and pop. Use the same six areas, and turn up or down how much you cut and boost.

* **Classic rock and pop rock:** Still cut the mids well, but dial back the pointy click on top. Josh Middleton mentions that a wide boost around 1 kHz can work in classic rock.
* **Hard rock and modern metal:** Full cuts at 250 and 900 Hz, attack around 4.5 kHz and 60 Hz as needed.
* **Extreme and fast metal:** Cut and boost harder, move the low end up towards 70–80 Hz, and make sure 8–10 kHz doesn't become the loudest part of the kick.

---

## Checklist: kick drum EQ in order

1. **Listen in the full mix,** never in solo.
2. **HPF at 20–40 Hz,** lower if the kick is thin.
3. **Cut 3–6 dB around 250 Hz** and **3–6 dB around 900 Hz.** Don't be shy.
4. **Boost a bell around 60 Hz** by 2–4 dB, and check it on headphones.
5. **Pick your attack:** 2.5 kHz for hard and raw, 4.5 kHz for bright and slappy.
6. **Only use the 8 kHz shelf on a dark mic,** and gate the kick first.
7. **Give the kick and the bass each their own place** in the low end.

If you're unsure whether your kick is too muddy or too clicky once the rest of the band plays, I'm happy to do a free, no-obligation test mix of a section of one of your songs, so you can hear the difference. You can see the whole process on the page about [remote mixing](/en/remote-mixing).
