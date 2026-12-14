---
title: "How to Export Stems for Mixing: The Complete DAW Checklist for Bands"
seoTitle: "How to Export Stems for Mixing: DAW Checklist for Bands"
description: "Export stems for mixing without missing files, clipping or a limiter left on. Step-by-step checklist for Logic, Reaper, Cubase, Pro Tools and FL Studio."
date: "2026-12-03"
updated: "2026-12-14"
author: "Frederik Dinesen"
pillar: "DIY Recording & Tracking"
alternateSlug: "eksport-stems-til-mix"
faq:
  - question: "Should I export stems with or without effects for mixing?"
    answer: "Export without generic mix effects. That means no compression, no corrective EQ and nothing on the master bus. Effects that are a deliberate part of the sound, such as an amp sim, a heavy flanger or a lo-fi filter, can be printed as long as you also send the clean signal or DI track. Reverb and delay are best sent as separate, 100% wet tracks alongside the dry track."
  - question: "What is the difference between stems and multitracks?"
    answer: "Multitracks are every individual instrument or microphone as its own file, such as Kick In, Snare Top and Bass DI. Stems are stereo submixes where several tracks are summed together with processing, such as all drums or all guitars on one stereo track. A mix engineer needs multitracks. Stems are mainly used for stem mastering, live backing tracks and sync."
  - question: "Should I normalize my stems before sending them to a mix engineer?"
    answer: "No. Normalization should always be off when you export, because it raises every track individually, destroys the relative balance and lifts the noise floor. In Logic Pro, the furthest you should go is Overload Protection Only. Aim instead for peaks around -12 to -6 dBFS, and never above -3 dBFS."
  - question: "What bit depth and sample rate should I export stems at?"
    answer: "Export at the session's native bit depth, which is usually 24-bit or 32-bit float, and never drop down to 16-bit. Keep the session's native sample rate too, typically 44.1 or 48 kHz, so you avoid artifacts from sample-rate conversion. The file format should be uncompressed WAV or AIFF, never MP3 or AAC."
  - question: "Do I need to send guitar DI tracks if I already like my amp sim sound?"
    answer: "Yes. Send the amp sim print as your reference and the clean DI track alongside it, named as a pair. The DI lets the mix engineer re-amp, fix phase or remove fizz if the printed tone doesn't sit with the rest of the production."
---

Exporting stems for mixing feels like the least rock'n'roll part of making a record. The songs are written, the drums are locked in and the guitars are quad-tracked. Now the files just need to get out of your DAW and over to the mixer. Yet this is exactly where a lot of great recordings fall apart.

When bands send me multitracks for mixing, I spend the first hour far too often on technical triage instead of sound. I see tracks that start at different points, a limiter still sitting on the master, drums bounced to a single stereo file, and guitars with no DI. Every one of these mistakes costs time and another round of emails. In the worst case, you end up with a song that can't be mixed properly.

The short answer to how to export stems for mixing: export multitracks, meaning one instrument or one microphone per file. Use uncompressed WAV files at the session's native bit depth and sample rate (typically 24-bit or 32-bit float at 44.1 or 48 kHz). Every file must start at Bar 1, Beat 1. Normalization must be off, and there must be no limiter on the master bus. For rock and metal, always include clean guitar and bass DI tracks plus a MIDI file with the project's tempo map.

Below is the full checklist, from cleaning up your session to the exact export settings in Logic, Reaper, Cubase, Pro Tools and FL Studio.

---

## 1. Stems vs. Multitracks: What Does Your Mix Engineer Need?

A mix engineer needs multitracks, not stems. The two words get mixed up constantly, but they describe two very different things:

* **Multitracks:** Every individual audio element as its own file, such as `Kick In`, `Kick Out`, `Snare Top`, `Lead Gtr L` and `Bass DI`. This is the raw material for a mix.
* **Stems:** Stereo submixes where several related tracks are summed together with processing, such as "all drums", "all guitars" or "all vocals". Stems are mainly used for stem mastering, live backing tracks and sync for TV and film.

```figure
{
  "type": "matrix",
  "title": "Multitracks vs. stems",
  "columns": [
    "Multitracks",
    "Stems"
  ],
  "rows": [
    {
      "label": "What is it?",
      "cells": [
        "One instrument or mic per file",
        "Several tracks summed to stereo"
      ]
    },
    {
      "label": "Example",
      "cells": [
        "Kick In, Snare Top, Bass DI",
        "All drums on one stereo track"
      ]
    },
    {
      "label": "Processing",
      "cells": [
        "Raw material, no mix processing",
        "Summed with processing"
      ]
    },
    {
      "label": "Can the kick be EQ'd alone?",
      "cells": [
        "Yes",
        "No, snare and overheads get hit too"
      ]
    },
    {
      "label": "Used for",
      "cells": [
        "Mixing",
        "Stem mastering, backing tracks, sync"
      ]
    }
  ],
  "highlight": 0,
  "caption": "For a mix, send multitracks: one instrument or mic per file, such as Kick In, Snare Top and Bass DI. Stems are processed stereo submixes, and when all the drums sit on one stereo track, the kick can't be EQ'd without hitting the snare, overheads and room. Stems belong to stem mastering, live backing tracks and sync."
}
```

Stems are a problem for mixing for a simple reason. If every drum is summed to one stereo track, I can't EQ the kick without also hitting the snare, the overheads and the room. I can't tighten the kick's low end, give the snare more body or tame the cymbals separately. Those are exactly the moves that make a metal production hit hard.

Musicians often say "stems" for both, and that's fine in conversation. **Just make sure that what you actually send for mixing is multitracks: one instrument or one microphone per file.**

---

## 2. Prep Your Session Before You Export

Preparing tracks for mixing starts with a copy of your project and ends with a level check. Work through it in this order:

1. **Save a copy of the session.** Use "Save As", a new version, or a Project Alternative in Logic. Some of the next steps (consolidating and deleting) are destructive, and you always want to be able to go back to the original.
2. **Consolidate edits, fades and clip gain.** Every clip should sit exactly where it belongs. Put short fades (5–10 ms) on every clip and every edit point to avoid digital clicks and pops. In a metal session with 40+ tracks, one forgotten click quickly turns into forty.
3. **Clean up noise.** Remove count-ins, coughs, talking between takes and unwanted bleed (sound from other instruments leaking into the mic) on the vocal tracks. Strip Silence or a similar function is fine, but keep the breaths and natural decays. If you comped your vocals using the method in my [home studio vocal tracking guide](/en/blog/home-studio-vocal-tracking), check that every crossfade between clips made it into the consolidated track.
4. **Check your gain staging.** Meter the peaks pre-fader. Aim for **-12 to -6 dBFS**, and don't let any track go above **-3 dBFS**. If a track is too hot, lower it with clip gain on the audio clip itself.
5. **Check mute and solo.** Turn solo off everywhere, and delete tracks that are muted because they won't be used. A muted track often exports as an empty file, and the mixer is left guessing.

```figure
{
  "type": "levels",
  "title": "Peak levels before export",
  "unit": "dBFS",
  "source": "The article's recommendation",
  "scenarios": [
    {
      "label": "Peaks pre-fader",
      "items": [
        {
          "label": "Aim for: lowest",
          "value": -12,
          "tone": "acc"
        },
        {
          "label": "Aim for: highest",
          "value": -6,
          "tone": "acc"
        },
        {
          "label": "Never above",
          "value": -3,
          "tone": "rec"
        }
      ]
    }
  ],
  "caption": "Meter the peaks pre-fader and keep them between -12 and -6 dBFS. No track should go above -3 dBFS. If a track is too hot, lower it with clip gain on the clip itself, not with the fader, and never fix it with normalization."
}
```

Faders and panning are a point where engineers disagree. Some want every fader at 0 dB and everything centered so they can build the balance from scratch. Others want your creative automation, especially if you spent hours on a vocal that moves or a synth that sweeps across the stereo field. A good middle ground is to print the creative panning and vocal automation, and to reset any faders that were only corrective in your rough mix. If you're unsure, ask your mix engineer.

---

## 3. Should You Export Stems With or Without Effects?

Print the plugins that are part of the song's identity, and bypass generic mix processing. The rule is simple, but this is where most bands get stuck.

**Print (keep):**

* Guitar and bass tones from amp sims, always together with the DI track (see the next section)
* Sound-design effects that are part of the arrangement, such as chorus, a heavy flanger, filtered or lo-fi passages, or a radio vocal in the intro

**Strip (bypass):**

* Generic mix compression and corrective EQ on the channels
* Everything on the master bus: limiters, clippers and maximizers
* Reverb and delay inserted directly on the dry tracks, unless they are a deliberate effect

Use the two-set rule for vocals and effects. Export the dry track as the main file. Then export that special reverb or the delay throw at the end of the chorus as a separate, 100% wet track from the aux return. That way I can keep your idea and still control it in the mix.

The master bus is where most exports go wrong. **Limiters, clippers and maximizers on the master must always be off when you export multitracks.** If you mixed the whole project through a subtle bus compressor or a master EQ, turn that off for the multitrack export as well, and put the full chain on your rough mix reference instead. That way I can hear the balance you've gotten used to without the compression baked into every single track. Loudness belongs in mastering, not in your exported files. [Here's why -14 LUFS isn't the target you think it is](/en/blog/mastering-loudness-spotify-metal).

Vocal tuning is also a choice. Some mixers want completely raw, untuned takes. Many modern metal mixers prefer the band to commit the pitch correction if it was done carefully. The safest option is to send two folders: `Vox_Tuned` and `Vox_Dry_Untuned`.

> **Pro tip:** In Logic, the "Bypass Effect Plug-ins" option in the export dialog removes every plugin at once, including your amp sims. It's better to switch off the generic mix plugins manually, channel by channel, so the tones you want to keep get printed.

---

## 4. Rock and Metal: DI Tracks, Drum Samplers and Tempo Maps

Heavy productions have three requirements that most generic export guides skip: clean DI tracks, split-out virtual drums and a MIDI file with the tempo map.

### Guitar and bass DI tracks

Always send the DI track (the clean, unprocessed signal straight from the instrument), even if you love your amp sim tone. With the DI, I can re-amp (send the clean signal through a different amp or amp sim), fix phase problems between doubled guitars and remove fizz if the printed high-gain tone doesn't sit in the mix. Without the DI, I'm locked into whatever tone was printed.

**Amp and DI belong together as a pair, so name them in a way that makes the pairing obvious:**

* `12_Rhythm_Gtr_L_Amp.wav`
* `13_Rhythm_Gtr_L_DI.wav`

The same goes for bass. If you split the bass into several channels, such as a clean low end and a distorted top, send each channel plus the clean DI.

### Virtual drums (MIDI to multitrack)

Programmed drums from Superior Drummer, GetGood Drums (GGD) or EZdrummer must be exported as separate tracks, not as a single stereo track from the sampler's main output. Route the sampler to multi-out so each mic gets its own channel in your DAW:

* Kick In and Kick Out
* Snare Top and Snare Bottom
* Each tom separately
* Hi-hat
* Overheads and room (in stereo)
* Any bleed channels

Turn off the built-in mix effects in the sampler's mixer unless they are a deliberate part of the sound. Also send the drum MIDI file itself, as it was played or humanized, so I can replace or layer samples in the mix.

### Tempo map

Always export a MIDI file with the project's tempo map (the tempo and time signature changes throughout the song). This is essential for prog, djent and any song with meter changes or tempo variations, because I use it to align the grid in my session and to sync tempo-based delays. Create a MIDI file that starts at Bar 1 and runs to the end of the song. A standard MIDI file carries the project's tempo and time signature, so it can be imported directly. Name it `Tempo_Map.mid` and there's no doubt what it is.

---

## 5. The Export Settings That Always Apply

The same export settings apply no matter which DAW you use. Check them once and save them as a preset:

* **Format:** Uncompressed WAV (or AIFF). Never MP3, AAC or any other lossy format.
* **Bit depth:** The session's native bit depth, meaning 24-bit or 32-bit float. 32-bit float prevents digital clipping in the file even if the signal goes above 0 dBFS internally. Never convert down to 16-bit.
* **Sample rate:** The session's native sample rate, typically 44.1 kHz or 48 kHz (88.2 or 96 kHz if that's what you recorded at). Don't convert up or down, because sample-rate conversion introduces artifacts.
* **Dither:** Off.
* **Normalization:** Off. In Logic, the most you should select is "Overload Protection Only".
* **Start and end:** Every track starts at Bar 1, Beat 1 (00:00:00:00) and runs until after the last reverb tail.
* **Mono:** Kick, snare, toms, bass DI, lead vocal and mono-miked guitar cabs.
* **Stereo (interleaved):** Overheads, room, stereo-miked sources, synth pads and stereo effect returns.
* **Master bus:** Limiter, clipper and maximizer switched off.

**Normalization is the sneakiest mistake on this list, because it raises every track individually.** A quiet shaker track gets pushed up to full level, the noise floor comes up with it, and the balance you built between tracks disappears.

Mono vs. stereo matters more than you'd think. If you export a mono kick as a stereo file, it takes up twice the space. It can also cause panning headaches in my DAW, where it suddenly behaves like a stereo source.

---

## 6. How to Export Tracks in Logic, Reaper, Cubase, Pro Tools and FL Studio

Every DAW names its export function differently, but the goal is the same: one file per track, all starting at Bar 1, using the settings from section 5.

```figure
{
  "type": "matrix",
  "title": "Exporting multitracks in five DAWs",
  "columns": [
    "Logic Pro",
    "Reaper",
    "Cubase Pro",
    "Pro Tools",
    "FL Studio"
  ],
  "rows": [
    {
      "label": "Export function",
      "cells": [
        "File > Export > All Tracks as Audio Files",
        "File > Render",
        "File > Export > Audio Mixdown",
        "Export Clips as Files",
        "File > Export > Wave file"
      ]
    },
    {
      "label": "One file per track",
      "cells": [
        "One File per Channel Strip",
        "Source: Selected tracks (stems)",
        "Multiple (Channel Batch Export)",
        "Consolidate Clip on all tracks",
        "Split mixer tracks"
      ]
    },
    {
      "label": "Include tails",
      "cells": [
        "Include Audio Tail",
        "Bounds past the last tail",
        "Right locator past the last tail",
        "Select past the last tail",
        "Leave remainder"
      ]
    },
    {
      "label": "Remember",
      "cells": [
        "Normalize: Off",
        "Mono media to mono files",
        "Bypass generic plugins first",
        "Track Commit before consolidating",
        "Disable the master limiter"
      ]
    }
  ],
  "caption": "The goal is the same in all five programs: one file per track, all starting at Bar 1 and running past the last tail. Watch the program-specific traps: Normalize must be Off in Logic, Reaper should render Selected tracks (stems) rather than through the master, Pro Tools needs Track Commit before Consolidate Clip because consolidating ignores plugins, and FL Studio templates often have a limiter on the master."
}
```

### Logic Pro

1. Go to **File > Export > All Tracks as Audio Files**.
2. Set the format to WAVE and the bit depth to the project's native setting.
3. Under **Multi-output Software Instruments**, choose **One File per Channel Strip** so your multi-out drums become separate files.
4. Enable **Include Audio Tail** so reverb and delay tails don't get cut off.
5. Set **Normalize** to **Off** (or Overload Protection Only at most).
6. Only use **Bypass Effect Plug-ins** if you have no amp sims or effects that need to be printed.

### Reaper

1. Go to **File > Render**.
2. Set **Source** to **Selected tracks (stems)**, not "via master", so the master bus isn't printed onto every track.
3. Set **Bounds** to **Entire project**, or to a **Time selection** running from Bar 1 to after the last tail.
4. Use wildcards in the file name, such as `$tracknumber_$track`, so the files are automatically numbered and named after the track.
5. Choose WAV, the project's bit depth (24 bit PCM or 32 bit FP) and the project's sample rate.
6. Enable **Tracks with only mono media to mono files**, and keep normalization and dither off.

### Cubase Pro

1. Set the left locator at Bar 1 and the right locator after the last reverb tail.
2. Go to **File > Export > Audio Mixdown**.
3. Select several channels at once with **Multiple** (called Channel Batch Export in older versions).
4. Choose whether inserts and the channel strip are included. Bypass the generic mix plugins on the channels first, so only amp sims and deliberate effects get printed.
5. Choose Wave, the project's bit depth and the project's sample rate.

### Pro Tools

1. If you have amp sims or effects that need to be printed, use **Track Commit** on those tracks first.
2. Select all tracks from the session start (00:00:00:00) to after the last tail.
3. Go to **Edit > Consolidate Clip** so each track becomes one continuous file from the same start point.
4. Select the consolidated clips in the Clip List and choose **Export Clips as Files** (Shift+Cmd+K).
5. Choose WAV, the session's bit depth and sample rate, and select mono for mono tracks and interleaved for stereo tracks.

Note that consolidating only includes the raw audio and ignores plugins. That's why the Track Commit step matters.

### FL Studio

1. Route every instrument and audio track to its own mixer insert.
2. Check the master channel. Many templates have a limiter sitting there, and it needs to be switched off.
3. Go to **File > Export > Wave file** and set the mode to the full song.
4. Enable **Split mixer tracks** so every insert is exported as its own file.
5. Choose 24-bit or 32-bit float, and keep the tail (Leave remainder) so decays don't get cut off.

---

## 7. Naming, Packaging and the Empty-Session Import Test

The final part of the checklist makes sure your mix engineer can open the package and start working right away. Do it in three steps.

### Name the folder and files

Name the folder `[Band Name] - [Song Title] - [BPM] - [Key]`, for example `Band Name - Song Title - 140 BPM - D minor`. Give each track a number prefix so they load in a logical order:

* `01_Kick_In.wav`
* `02_Kick_Out.wav`
* `03_Snare_Top.wav`
* `04_Snare_Bottom.wav`
* `12_Rhythm_Gtr_L_Amp.wav`
* `13_Rhythm_Gtr_L_DI.wav`
* `20_Bass_DI.wav`
* `30_Lead_Vox.wav`
* `31_Lead_Vox_Delay_Wet.wav`
* `Tempo_Map.mid`
* `Drums_MIDI.mid`

Names like `Audio_01`, `Track 22` or `Guitar DI (Duplicated) 3` force the mixer to solo every track just to figure out what it is.

### Include a rough mix and zip it all

Include your rough mix as a WAV or 320 kbps MP3, ideally with your master chain switched on. It's my reference for how you hear the song. Then compress the whole folder into a single `.zip` file and upload it to Google Drive, Dropbox or WeTransfer.

### Run the import test

Before you send stems to your mix engineer, run the import test. It catches almost every export mistake before it costs you time or money:

1. Open a new, empty project in your DAW.
2. Drag in all the exported files so they start at Bar 1.
3. Play the song from start to finish. Listen for tracks that are out of sync, missing sections, cut-off tails, clicks and phase problems.
4. Check that mono tracks are mono and stereo tracks are stereo.
5. Import `Tempo_Map.mid` and check that the grid follows the music.

**If the empty project sounds like your rough mix without the mix processing, the package is ready.** This is exactly the package I work from when I do [remote mixing for bands](/en/remote-mixing). If you want to hear how your tracks hold up in a professional mix before you commit, you can send them in for a free, no-obligation test mix.

---

## Summary: 5 Things to Check Before You Send

If you only remember five things from this checklist, make it these:

1. **Send multitracks, not stems.** One instrument or one microphone per file, and never drums summed to a single stereo track.
2. **Every file starts at Bar 1.** Consolidate from the very start of the session to after the last tail, and put 5–10 ms fades on every clip.
3. **Switch off the master bus and normalization.** No limiter, no clipper, no normalization, and peaks at -12 to -6 dBFS.
4. **Keep the session format.** WAV at 24-bit or 32-bit float and the session's native sample rate, with no conversion and no dither.
5. **Include DI tracks, drum MIDI and the tempo map.** Send amp and DI as pairs, virtual drums split out via multi-out plus their MIDI, and a `.mid` file with the tempo map.

Follow this list and your mix engineer spends the time on punch, low end and vocals that cut through a wall of guitars, not on cleaning up your files.
