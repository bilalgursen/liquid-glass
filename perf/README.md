# perf

Measuring tools for the site and the kit. Nothing here is imported by the site, the kit or the
build; it needs Chrome (`CHROME=` to point elsewhere) and Node 20 or later, and no packages of its
own (the page in `bench/` is built with the repo's Vite).

## kit

Every page of the docs (the landing page, the docs index and each component's page), measured
the same way: a production build (`pnpm build` in a copy of the checkout, served with
`node perf/lib/serve.mjs <copy>/.output/public 5221`) in a headless Chrome over CDP. All hooks are
injected from outside (`Page.addScriptToEvaluateOnNewDocument`): nothing in `src/` knows it is
being measured.

Every script that opens a page takes its setting the same way (`settings.mjs`): `--profile phone`
(393 × 780, touch, the processor slowed six times: what you get when you say nothing) or `desktop`
(1440 × 900, a mouse, nothing slowed), `--theme light,dark`, `--dpr 1,2`, or `--device 9222` for a
real phone (see "A real phone" below). What else a script takes is written at its top.

**How fast is it?** These read a clock: one at a time, on a machine that does nothing else.

```bash
pnpm perf:env                                            # is this a real GPU? run it first
pnpm perf:measure --url <url> --runs 10 --out <folder>   # what does every page cost, from its load to its scroll?
pnpm perf:noise <folder>/base                            # how far apart are ten runs of one build? (`--label`: base)
pnpm perf:ab --a <old> --b <new> --rounds 12             # is the new build cheaper than the old one?
pnpm perf:measure --url <url> --trace --out <folder>     # Chrome's own trace of each page, kept whole …
pnpm perf:report <folder>/base/*.trace.json.gz           # … and where the time went in it
pnpm perf:cost --url <old> --vs <new>                    # how long is the GPU busy with a frame of the motion?
pnpm perf:gpu --url <url> --pages slide-to-confirm       # which WebGL call takes that time?
pnpm perf:draws --url <url> --out <draws>                # the draws of a page's glass, taken down whole …
pnpm perf:shader --draws <draws> --shaders old=<engine.ts>,new=<engine.ts>   # … does another shader draw the same, and faster?
pnpm perf:bench --kit <copy of the repo> --out <folder>  # a page of N glasses and nothing else, with that copy's kit …
pnpm perf:many --url <old> --vs <new>                    # … what do one, ten and thirty cost, and is it all given back?
```

**Does it look the same, and ask for no more?** These run on a clock that stands still between
frames (`frozen.mjs`), so what else the machine does hardly matters to them.

```bash
pnpm perf:record --url <new> --dir <folder> --against <reference>   # does every page look as it did, frame by frame?
pnpm perf:frames --url <url> --dir <folder> --pages button          # the same for a page or two, without comparing
pnpm perf:pixels <reference> <other> --also <reference again>       # two recordings, byte for byte
pnpm perf:budget --url <url> --counts                               # does a page ask for more than perf/budget.json allows? exit 1
```

What they share: `pages.mjs` has the pages and the one motion each is measured through (a press, a
drag, a list opened, a word typed), done with a finger or a mouse over CDP. `probe.js` counts, per
window of a run (`load`, `idle`, `motion`, `scroll`, `away`): every WebGL call that costs (uploads
with their texels, mip chains, draws with the pixels they shade, calls that wait for the GPU),
copies out of a WebGL canvas and which of them had the browser copy the whole of it, pictures of
the page (`drawDom`), layout reads, wake-ups (frames, timers, observers), contexts with the
attributes they asked for and got, the first glass, input to draw and to frame, and what the
canvases and textures hold. `stats.mjs` has the bar: median and MAD only (no means), and a
difference counts when it is more than three MADs and more than 5% of the median, and four pairs
in five moved the same way.

What each one is, and what fools it:

- `env.mjs`: three independent answers to which GPU draws. A Chrome that fell back to SwiftShader
  measures nothing.
- `measure.mjs`: a run is a browser of its own, one page, its windows in turn, as flat measures. A
  late frame is one that took more than one and a half of the screen's (25 ms at 60 a second).
  *Fooled by* anything else that runs; by shaders kept from the run before (the browser and macOS
  keep what they compiled: `--cold` for a first visit); by its own counts: a page that drops frames
  draws and copies less, so fewer of them is not a gain by itself (`perf:budget` counts on a clock
  that stands still). `idle` opens once what the engine puts off until the page is at rest is done;
  `--windows motion` starts the motion before that, as a visitor in a hurry would. A memory dump
  taken after `--lose` holds no WebGL memory: compare memory between runs made without it.
- `noise.mjs`, `ab.mjs`: the spread of one build, and two builds in turns (a, b, b, a …), never one
  after the other in blocks. *Fooled by* few pairs: a single one has no spread, so everything clears
  the bar, and eight of ten the same way still happens by chance one time in ten. Twelve or more
  for a claim, and for late frames, of which a page has only a few, more still.
- `report.mjs`: a trace read window by window: self time on the renderer's main thread and the
  GPU process's, the GPU's commands by name (this is where a canvas upload shows as
  `CopySubTextureCHROMIUM`, GPU to GPU, or as `TexSubImage2D`, through the processor), layout forced
  by script with the line that asked, collections, the compositor's frames, GPU memory by owner.
  *Fooled by* tracing itself, which slows the page: for reading, not for timing. And one command may
  have two reasons: `CopySharedImageINTERNAL` is the shared canvas copied out, but also a 2D canvas
  on the page that was drawn on without having been cleared whole.
- `cost.mjs`: every draw, upload and mip chain of the motion done again on a stopwatch and waited
  for, on the clock that stands still: the same frames for every build. *Fooled by* the copies out of
  the shared canvas, which cannot be waited for from a page (they are counted beside it), and with
  `--weak` (the processor in place of the GPU) by texture reads, which cost far more there against
  arithmetic than on any GPU.
- `gpu.mjs`: the GPU's own clock around each call at real speed. *Fooled by* small calls: on a Mac
  each timed call is a batch of its own, so small draws and clears are counted too high and the sum
  is more than the frame. Read the shares between large calls.
- `draws.mjs`, `shader.mjs`: the engine's shader by itself, on input taken from real pages: its time,
  and the pixels that come out other than the first shader's. *Fooled by* rounding: two shaders that
  differ in the last bits only may pass for equal on the pixels one happens to have (`--float`
  compares the bits); and by what was not taken down: a kind of glass no page showed is not proven.
- `bench/`, `many.mjs`: N glasses of one kind on a flat page, with the kit of any copy of the repo
  and everything else the same on both sides (each build served by `lib/serve.mjs`): the load, a
  second at rest, a frame of a press and of a scroll, memory with the glasses there and once they
  are gone. *Fooled by* its own number: thirty glasses are a long page, and only what is in sight is
  drawn (18 of the buttons on the phone, four of the cards). Two things that would fool it
  are seen to: UI SDK holds the control pressed last, and all it stood in, until something else is
  pressed (the empty page is tapped once), and a canvas the page has let go of is there until it is
  collected (it is, by force, before anything is read).
- `record.mjs`, `frames.mjs`, `pixels.mjs`: the look. A lossless screenshot and the hash of every
  glass canvas, per frame. The glass must match one of the references whole; a screenshot may differ
  from all of them only where they differ from each other. *Fooled by* the browser's own
  anti-aliasing of a sub-pixel edge (a few pixels a launch, and no canvas differs), by a photo from
  another server (up to three levels apart, by when it was decoded) and by a machine so loaded that
  a picture comes late: record the reference again where two of its recordings do not agree,
  and never beside a measurement. `--patch file::from::to` breaks a constant in what is served, to
  prove that the comparison sees one. Two races are shut out: the page's scripts wait until the web
  fonts are in (a page that is up before them sets its text twice, and its glass is drawn for both;
  `FONTS_LATE=1500` hands the fonts over late on purpose), and the clock starts at the same instant
  in every launch (an adaptive card reads its page every 200 ms, which is a whole number of frames).
- `--pages x-large-card,x-search,x-theme,x-scroll,x-resize`: states that no page's own motion comes
  through (glass large enough for a frost of its own, what is kept and let go while glass rests, a
  change of theme, of place, of the window). They are not in `all`: record them when the engine
  changes. x-large-card is on the page of `perf/bench`, so `--url` is a build of that.
- `budget.mjs`: what every page may ask for and hold (`perf/budget.json`; the names are at the top of
  the script): pictures, uploads, draws, whole copies, shaders and contexts up to the end of its
  motion, the MB it holds then, and the MB left after a link has led away from it. They come out the
  same every time, on a busy machine too. Late frames are held as well, and those are real time:
  `--counts` leaves them out. `--write` takes the limits from a build known to be good: do it when a
  change is meant to move them, and read what it changed in `perf/budget.json` before it is
  committed. It never says that a page costs too much, only that it costs more than it did.

Things the runs taught, so that they are not learnt twice:

- Low Power Mode slows the whole Mac (`pmset -g | grep lowpower` must say 0; on its battery a laptop
  may put itself into it): no times then, and never a run with it beside one without.
- Slowing the processor does not slow the GPU, and this Mac's GPU is not a phone's. GPU numbers here
  are counts (pixels shaded, texels uploaded, copies) and comparisons, never a phone's milliseconds.
- A headless Chrome on a Mac shows its frames to nobody: when one was shown is a guess, and a late one
  is the processor's doing, never the GPU's. Whether the GPU keeps up is for a real phone to say.
- `motion.dd` counts `document.createRange()`: one a picture in `drawDom`, and one a label in the
  lens's own painter, which paints its options itself (Tabs, Tab Bar). A lens asks each for its box
  (`dd.label`): the pictures are the one less the other, as `perf:many` and `perf:budget`
  count them.
- The first copy out of a WebGL canvas after a draw on it makes the browser copy the whole canvas,
  however little is taken (`motion.whole`, `motion.wholeMP`); the copies up to the next draw are out
  of that one.
- The site opens in the visitor's language, and the desktop profile's browser says its machine's:
  on a Mac set to Turkish every desktop run and recording is of the Turkish pages. Hold them only
  against others made on the same machine. (The phone profile asks for English; so does the budget.)
- On a phone a finger that goes sideways over the page is the browser's after a few moves, unless
  the element under it says otherwise (`touch-action`): a drag that ends early is no fault of the glass.
- Escape sent over CDP with nothing open stops the frames of a headless Chrome for good. Send the key
  from inside the page.
- A recording's sweep (the frames in which a view transition starts: Action Button's and Sweep's
  page turn) differs between two launches of one build, in a frame or two. Record it a few times
  before blaming a change for it.
- A style recalculation forced inside `lens()` is mostly the frame's one recalculation, done
  early; who made it due is in the trace's `ScheduleStyleRecalculation` events. On the Tabs page
  it is the demo's own number animation, not the kit.

## sweep

The landing page's slide pulled to the end with a finger, the page turned to the docs by
`sweepPage` (glass-sweep.ts), then back and the same again: the first trigger and a repeat,
counted apart. On a phone profile (393 × 780 at 2.75, touch, Android user agent, the processor
slowed six times, real clocks: `PHONE` in `lib/cdp.mjs`).

One command, old against new (two servers: the old code in a copy of the checkout, see below):

```bash
pnpm perf:sweep --old http://127.0.0.1:5194 --new http://127.0.0.1:5193
```

(`node perf/sweep/check.mjs` with the same arguments; `--prod` for two production builds.)

It runs the parts below in turn and writes everything to a folder (`--dir`, default a temporary one).

- `measure.mjs`: counters injected before the page (`probe.js`), per frame: pictures of the page
  (`drawDom`, timed on a dev server, and who asked), uploads (`texImage2D`/`texSubImage2D`, count and
  bytes), draws, canvas sizes, layout reads, long animation frames with their scripts, and the gap to
  the next frame. Windows: `pull` (the finger), `wait` (the lean while the docs load, and the blow),
  `burst` (the turn: the page's picture, the view transition, the new page, a quarter of a second of
  the wave), `run` (the rest of the wave), `end` (the frames around the end of the view transition,
  which comes while the wave still runs). A late frame is one more than 1.5 refresh intervals after
  the last (the interval is measured before the finger comes down). `--vs` alternates two servers,
  `--rounds`, `--trace` adds what Chrome did per window (style, layout, layerize, paint, GPU),
  `--profile` the main thread's time by function (in the burst, or in another window with
  `--profile-window pull`), `--invalidations` what made each long style pass
  (Chrome's invalidation tracking: it slows the page, so its timings mean nothing), `--scenario
  moving` something moving behind the lean, `--off <switch>` a suspect switched off for a bound
  (`switches.mjs`: rewrites of the served code, measuring only), `--prod` for a production build
  (served from `.output/public`), `--save-trace <prefix>` the renderer's trace of each trigger kept
  in a file (for `freeze.mjs`). Every trigger in `--out` also lists the late frames of the pull
  (`pullLate`: when, how late, and the pictures, uploads, shader compiles and order in each) and its
  long animation frames (`pullLoaf`), and every picture with the file and line that asked for it (`dd`).
- `frames.mjs`: the turn on a virtual clock (time stands still while a frame is worked out, so this
  is the look, not the speed): every frame at 60 fps as a lossless PNG, the glass canvases read
  back with `readPixels` as they were drawn, and the order of what happened in each frame. The
  slide is ended from the keyboard (End): a finger scripted frame by frame on a clock that stands
  still is not taken whole by the slide, and two versions compared must get the same input.
- `pixels.mjs`: two recordings compared frame by frame (pixels that differ, the largest channel
  difference, where), against the noise of more recordings of the same old code (a pixel of new is
  a change only outside what they all show there); and the order. Hairlines (borders, the Press
  tile's grid) can rasterize a little differently from one recording of the same code to the next:
  record old three or four times before calling such a difference a change. With new recorded
  more than once too, `--old <dir,dir,…> --new <dir,dir,…>` counts a pixel or a frame's order only
  where every recording of old agrees and every one of new agrees (what `check.mjs` runs, two of
  each); with recordings of one build on both sides it gives the floor of that test. On the landing
  page the slide's glass takes its pictures again after a turn on a frame that moves from one
  recording to the next, and the band ends exactly 2700 ms after it began, which the clock puts on
  frame 162 or 163 of it by rounding: take four a side there.
- `pairs.mjs`: two or more recordings of the old code and two or more of the new, every one against
  every other, frame by frame (`--box` for a part of the screen, `--from` / `--to` for some frames).
  A frame where the old ones agree, the new ones agree and the two differ is a change in the look;
  a frame where one recording stands apart from all the others is that recording's noise (real
  time, not the clock), named. Use it when `pixels.mjs` flags frames that its noise recordings
  do not explain: it says which recording a difference belongs to.
- `analyze.mjs`: what a run of the probe says, window by window: imported by the scripts here, not run.
- `pull.mjs`: the pull alone, from a `measure.mjs --out` file: its frames, the pictures by the line
  that asked for them, the uploads, and with `--late` every late frame and what it held.
- `summary.mjs`: measure.mjs outputs side by side, with the noise; `window ms` is a window's own
  length (for `wait`, from the slide's end to the turn: a turn that comes sooner or later shows there).
- `hold.mjs`: what the screen shows, not how fast (written for the docs made ahead while the page
  leans in, local branch `claude/sweep-turn-ahead-wip`): for the slide's turn the address, whether
  the history entry is masked, the
  title, the band and what `#content` holds, before, during and after the turn, then back and
  forward; and for an ordinary link between the landing page and the docs, slowed six times, every
  frame on which that changes. `--vs` runs a second server and says whether the two show the same
  (the hidden docs and the mask, which the screen does not show, left out); `--page /tr` for Turkish.
- `freeze.mjs`: the frame the screen stands still in (from the frame the view transition is asked
  for in to the first one after its pictures are up), broken down by who pays: the sweep's two
  pictures of the page and their uploads, `unname`, the style Chrome works out again for the whole
  page once a transition has been asked for, its two captures, the router and React (script, and
  the new page's style and layout they force), garbage collection. It reads the traces
  `measure.mjs --profile --save-trace <prefix>` keeps (`<prefix>-<side><round>-<trigger>.json`,
  the renderer's events around each trigger); the profiler slows the page, so read the shares:

```bash
node perf/sweep/measure.mjs --url http://127.0.0.1:5204 --prod --profile --rounds 3 --save-trace /tmp/t/old
```

```bash
node perf/sweep/freeze.mjs /tmp/t/old-a0-0.json /tmp/t/old-a1-0.json /tmp/t/old-a2-0.json
```

- `longest.mjs`: the longest animation frames of one window (`--window pull`, `wait`, `burst`…),
  from the same traces, each broken down by script file, by function and by Chrome's own work
  (style, layout, paint…): for a long frame that is not the frozen one, such as one in the lean.

```bash
node perf/sweep/longest.mjs --window pull /tmp/t/new-a0-1.json /tmp/t/old-a0-1.json
```

The old code: copy the checkout, put the old files in, and serve it on a second port (never
`git stash` in the checkout: other work is in it):

```bash
rsync -a --exclude node_modules --exclude video --exclude .output --exclude .git ./ /tmp/old/
ln -s "$PWD/node_modules" /tmp/old/node_modules
git show HEAD:src/components/liquid-glass/glass-sweep.ts > /tmp/old/src/components/liquid-glass/glass-sweep.ts
```

and in `/tmp/old/vite.config.ts`, `server.fs: { strict: false, allow: ['<checkout>', '.'] }`, then
`pnpm --dir /tmp/old dev --port 5194`.

A production build: build it (in a copy of the checkout, so that the running dev servers live on),
then serve its `.output/public` with `node perf/lib/serve.mjs <folder> <port>` and add `--prod`
(Python's `http.server` drops connections when a page asks for many modules at once).

A real phone, USB debugging on and Chrome open on it:

```bash
adb forward tcp:9222 localabstract:chrome_devtools_remote
```

```bash
adb reverse tcp:5193 tcp:5193
```

(the second once for each server port, so that the phone reaches this machine's servers at
`127.0.0.1`), then `--device 9222` instead of the headless Chrome: no emulation, no throttling, the
phone is the phone, and no frames (`frames.mjs` needs the headless one).

The measuring browser does not send the site's analytics (`openTab` blocks them).

## tiles

The docs index after the landing page's slide has turned the page to it: the tiles below the screen
put their demos up after the turn (`src/site/component-grid.tsx`), and these measure the 5 s from
the wave going out (the `wave-out` mark of `sweep/probe.js`). Phone profile, production builds.

```bash
pnpm perf:tiles --url http://127.0.0.1:5206 --vs http://127.0.0.1:5205 --rounds 5
```

- `after.mjs` (`pnpm perf:tiles`): late frames, long animation frames and their scripts, pictures
  of the page, uploads, the style sheets and properties added in the window, when each tile's demo
  came (and when it was held, for a grid that puts demos up held first), and the heights at the end. Scenarios: taps on the title at 0.3, 1, 2, 3
  and 4 s (input delay, and the time to the frame after it), `--scenario fling --at <ms>` (a fling
  up the page: the finger's delay, when the page is seen moving, the late frames while it runs),
  `--repeat` (the second turn of a page: what a demo puts up the first time is there by then).
  `--vs` alternates two servers, `--off <switch>` a suspect switched off for a bound (`switches.mjs`:
  the mounts after the wave, UI SDK's styles), `--trace`, `--profile`, `--invalidations`,
  `--save-trace <prefix>` as in `sweep/measure.mjs`.
- `rules.mjs`: every frame of the docs index checked against the tiles' rules (no tile on the
  screen without its demo, none before the tiles above it, the heights at the end the server
  page's); `--jump`, `--jump --mid` (a jump down as soon as the sweep is over), `--desktop`. Exits
  with 1 when a rule is broken.
- `look.mjs`: each tile captured once its demo is shown (opened by the slide, or `--server`), and
  `--compare <old>,<old again>,… <new>,<new again>,…` tile by tile against the noise between
  captures of the same code (take three a side; the wall clock is stilled for the demos that show it).

## The GPU's share

Slowing the processor does not slow the GPU, so a phone that drops frames because its GPU cannot
fill the screen in time shows nothing of it in the profiles above. These two look at what the GPU
is asked for.

- `glass/gpu.mjs`: the GPU's time in each WebGL call of a pull of the landing page's slide (timer
  queries), with the pixels each call is asked for. On this machine's GPU: read the shares between
  the calls and old against new, not a phone's milliseconds. One run differs from the next by a
  third or more: alternate old and new a few times before reading a difference.
- `glass/twin.mjs`: the proof that a draw cut short loses nothing. The engine cuts a draw to its
  glass and shadow (`shownOf` in engine.ts) and the lean to as far out as it can show
  (`shownWithin` in glass-gather.ts); on the landing page's pull and turn, on every docs page
  walked and pressed, on toasts and on the theme switch, every such draw is drawn once more in
  full and every pixel outside the cut must be empty, and every frame of the lean is drawn with
  the old shader too (`--ref`, `origin/main` by default) and must be the same pixels. `--bound`
  runs against the old build instead: wherever the bound says nothing shows, the old frame must
  be empty. A change to either cut, or to the lean's shader, is run through it before it ships
  (a lean shader whose ripple was put behind a condition differed by one in a value in two
  million: the compiler rounds the same lines another way).

```bash
node perf/glass/twin.mjs --url http://127.0.0.1:5213
```

## The theme switch

`--scenario theme` presses the header's theme button in place of the slide (`sweep/theme.mjs`):
`turnTheme` in src/site/theme.ts, which turns the theme behind glimm's band (`sweepPage` with
`look: 'band'` in its `tune`). `--page` is where (`/`, `/docs`, `/docs/button` …), `--desktop` a laptop in place of
the phone (1440 × 900 at 2, a mouse, nothing slowed: `DESKTOP` in `lib/cdp.mjs`). A finger taps the
button; a mouse comes onto it, rests 300 ms and clicks. The first press also fetches the kit (the
hand reaching for the button fetches it, as on the site), and is counted apart from the presses
after it (`--repeats`, 2 by default in `check.mjs`: back, and on again with the kit there). The
windows: `pull` is the press (from the hand reaching for the button to the lift), `wait` the lean,
`burst` the swap, `run` the band, `end` the end of the view transition and `after` the second after
the band has gone.

```bash
pnpm perf:sweep --old http://127.0.0.1:5208 --new http://127.0.0.1:5207 --prod --scenario theme --page /docs
```

Every page and profile it was measured on (`/`, `/docs`, `/docs/button`, on the phone and on the
laptop), one `check.mjs` each, in folders of their own (`--pages`, `--profiles`, `--no-frames`):

```bash
pnpm perf:theme --old http://127.0.0.1:5208 --new http://127.0.0.1:5207 --prod
```

`frames.mjs` records it the same way (`--scenario theme --page … [--desktop]`): the kit is fetched
before the clock stands still, and the button is clicked on frame 2. `probe.js` also notes which
canvas waited on its shader (`links`: a program the GPU had not finished compiling holds the page
until it has), and `switches.mjs` has the theme turn's suspects (`freeze`, `mark`, `fonts`).

## The picture of the page

`sweep/snapshot.mjs` checks that a change to `dom-snapshot.ts` leaves the picture every glass bends
the same, pixel for pixel, on pages in both languages: each page opened fresh, old and new in turn
(`--samples`, 2 each by default), the build's own `drawDom` painting the top 4000 CSS px of the page
at once and again once the fonts that first picture asked for have come, and the screen after
both. Old against new counts only where every recording of each build agrees with the others. It
also lists the font files the first picture asked for.

```bash
node perf/sweep/snapshot.mjs --old http://127.0.0.1:5208 --new http://127.0.0.1:5207 --samples 3
node perf/sweep/snapshot.mjs --old <url> --new <url> --desktop --pages /tr/docs/button,/tr/changelog
```
