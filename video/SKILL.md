---
name: video
description: Make motion-graphics videos in code with a synthesized, cue-locked score (Remotion): vertical shorts for TikTok, Reels, Shorts and X, launch and promo films, data stories, and episodic series cut from live data. Use when asked to make, storyboard, cut, review or iterate a video, an animated explainer, a social clip, a series of episodes, or a style variant of an existing film.
---

# Video

A film is one idea, told with tension and release, at a pace a human can
read, with a score that hits when the picture hits. Code makes the iteration
cheap; it does not supply the idea, the timing or the taste. Those are the
job.

[`template/`](template/) is a working package (a 12 s example film, its
score, and review scripts). Copy it to start; never start from a blank
Remotion project.

## The idea comes first

- **It must work in its crudest form.** Before any polish, say the film in
  one sentence, then sketch it as boxes and text. If the crude version doesn't
  land, no graphics pass will save it. "Make a cool video" is not an idea.
- **Brainstorm, then judo.** Generate many premises and keep the one with a
  real mechanism behind it. When a suggestion is a nonsensical joke, ask what
  true thing it is pointing at and turn it into that.
- **Write the premise as a shape:** the *pattern* (what repeats and sets the
  expectation), the *break* (what violates it), the *payoff* (what the break
  reveals), and the *question* the hook asks that the payoff answers.
- **Once the core holds, iterate without limit.** Accentuate, exaggerate, and
  position every beat for maximum effect. Variants are cheap; make several.

## Workflow

1. **Find the story and the truth.** Read the source: the product, its data,
   its UI, its docs. List each claim the film will make with its source.
   Fetch data into a committed data file (see
   [references/truth.md](references/truth.md)), and audit that data before
   you film it.
2. **Find the core idea** (above). Pick a register:
   - **Scored showreel:** a world, a camera, music driving it.
   - **Cinematic UI:** hero close-ups of real UI, with foley only.
   - **Story or metaphor:** e.g. a phalanx for a supply chain.

   Grow the visual concept from what the subject *is*, and map its mechanism
   onto one familiar analogy.
3. **Write the beat sheet on a music timeline.** List every beat with its
   time, picture, sound, and the one moment in it worth putting on a reel.
   Check every hold against the timing table in
   [references/craft.md](references/craft.md).
4. **Scaffold from the template.** Put every event time in `src/cues.ts`,
   which both the scenes and `audio/score.ts` read. Story numbers are
   computed in `src/story.ts` from the data file. Each scene is a pure
   function of song time.
5. **Build the picture.** Show, don't tell: rebuild UI as parts that move,
   never screenshot it. Make type part of the design: few-word hits, never
   captions or paragraphs. Give each section one orienting header.
6. **Score it from the cues.** Every on-screen event gets its sound at its
   cue. The silence before the break is a hard gate. Master to −12 LUFS /
   −1 dBTP. See [references/audio.md](references/audio.md).
7. **Review as a director, every cut:**
   - key-frame stills (`npm run stills`)
   - contact sheets of a draft (`npm run sheet`)
   - audio measurement (`npm run measure`)
   - a **fresh-eyes critique** from a subagent that has not seen your plan

   Fix, re-render, repeat until a cut passes. See
   [references/review.md](references/review.md).
8. **Ship:**
   - Render the master: 60 fps, H.264 CRF 16, 320k AAC, yuv420p.
   - Save the cover still and reveal the file.
   - Commit the package with renders and generated audio ignored. Its README
     covers the commands, the timing principle, and the claims with their
     sources.
   - In the handoff, say the audio was verified by measurement, not by ear.
   - Never post anything without approval.

## Rules every film keeps

- **Human timing.** AI has a broken sense of time; budget it with numbers:

  | On screen | Minimum hold once complete |
  |---|---|
  | A few words | ≥ 0.6 s |
  | A sentence | ≥ 1.2–1.5 s |
  | A card or a number to read | ≥ 1.5 s |

  - The outgoing text is gone before the incoming text appears.
  - A static shot over ~2 s needs a reason to be static.
- **Tension and release.** Establish a vector first: a pattern on the beat,
  calm, consistency. Then break it sharply. Silence before the break makes it
  land. Graph the film's tension the way you'd graph a film you love: mostly
  linear stretches, a few sharp discontinuities.
- **Hook and answer.**
  - The first 2 s carry the subject signal (what this is about, for whom) and
    a reason to stay.
  - The hook's question gets answered on screen before the mark.
  - The hook is complete at frame 0: the pre-roll *is* the thumbnail.
- **Legibility floor (vertical 1080×1920):**
  - Text is ≥ 30 px, most text ≥ 44 px, and hits are 90–200 px.
  - Show fewer, larger cards rather than many small ones.
  - Phone mockups must still read; zoom in if they don't.
- **Safe zones** for shorts: nothing important in the bottom 380 px, the right
  120 px or the top 250 px. See [references/short-form.md](references/short-form.md).
- **Truth:**
  - Every number on screen is computed from the data file.
  - Every hit is true *of the frame it lands on*.
  - If a claim needs narrowing, narrow the headline; never rescue it with fine
    print.
  - No picks or predictions. A single disclaimer, if needed, goes on the end
    card, never as an overlay.
- **Marketing, not a white paper.** Methodology, caveats and sources go in the
  package README, not on screen.
- **Original work.** Draw on history and genres freely. Never recreate a
  specific film, show or game: no lookalike style, no famous quotes, no
  characters.
- **Variants are isolated.** A style variant gets its own entry point, cue
  sheet and score (`src/<variant>/`), so parallel agents never break each
  other's renders. A series picks its subject with `REMOTION_STORY` from one
  story registry.

## The showreel question

Would a motion designer put this shot on their reel? A shot has slid into an
explainer or demo when it is:

- **An animated slide deck:** elements slide in and hold.
- **Reading, not watching:** paragraphs, subtitles under headlines.
- **One trick:** every element springs the same way.
- **Flat:** no depth, scale contrast or light.
- **Deaf:** motion that ignores the music.

Redesign the shot rather than rewording its text.

## References

- [references/craft.md](references/craft.md): beat-sheet template, timing,
  tension patterns, registers, type, transitions.
- [references/short-form.md](references/short-form.md): vertical specs, safe
  zones, hooks, covers, captions, testing what works.
- [references/review.md](references/review.md): the review loop, the critic
  prompt, the receipts rule, what critics catch.
- [references/audio.md](references/audio.md): the voice library, arranging
  against cues, gates, mastering, measurement.
- [references/truth.md](references/truth.md): data files, claims, auditing the
  data before filming it.

## Provenance

Adapted from [`dzhng/skills`](https://github.com/dzhng/skills) at `c363ed3`
(MIT, see [`LICENSE`](LICENSE)):

- the `launch-video` skill: the one-timing-source method, show-don't-tell, the
  showreel question, measure-don't-listen, the pre-roll thumbnail;
- `cinematic-shot`: the cinematic-UI register;
- `screenshot-critique`: the unprimed critic and the receipts rule;
- the `video` package: motion primitives, synth voices, reverb and mastering;
- the creator's advice on making videos with AI: idea first, judo, human
  timing, tension and release.

Changes here:

- a short-form vertical focus (safe zones, legibility floors, hook and answer);
- a data-driven truth discipline;
- series and isolated variants;
- a reusable voice library with buses, gates and sidechain;
- automated measurement (per-section loudness, gate silence, an onset per
  cue);
- bundle-once key-frame stills;
- a critic prompt tuned for shorts;
- lessons from producing seven films with it.
