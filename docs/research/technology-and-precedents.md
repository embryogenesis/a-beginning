<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# A Beginning — technology and precedent survey

Research phase. No code, no architecture decision. This file lists options and
trade-offs and ends with candidate directions and the cheap experiments that
would decide between them.

Survey date: **2026-11-28**. Every web source below was accessed on that date
unless stated otherwise.

## Registers used in this document

Every claim about the current state of the world carries one of these marks.

| Mark | Meaning |
|---|---|
| **[P]** | Primary source fetched and read today (vendor page, spec, repository, paper landing page). |
| **[S]** | Secondary source only (blog, aggregator, forum, Wikipedia) found by web search today. Treat numbers as indicative. |
| **[M]** | From the author's memory (model knowledge up to mid-2026), not re-checked today. The URL is believed correct but was not opened. Verify before relying on it. |
| **[I]** | Inference or estimate made in this document. Not a sourced fact. |

Most web facts were obtained through a search tool that returns summaries of
the pages it found; only two pages were fetched in full (the gpuweb
implementation-status wiki and Apple's App Store Review Guidelines). Where a
[P] mark rests on a search summary of a primary page rather than a full read,
the entry says "via search".

---

## 1. WebGPU status, late 2026

### 1.1 Browser support

Source for the table: gpuweb Implementation Status wiki, last edited
2026-10-02 [P] <https://github.com/gpuweb/gpuweb/wiki/Implementation-Status>.

| Browser | Platform | Status | Since |
|---|---|---|---|
| Chrome / Edge (Chromium) | Windows x86/x64, macOS, ChromeOS | shipped | 113 (2023) |
| Chromium | Windows ARM64 | behind a flag | — |
| Chromium | Android 12+, ARM / Qualcomm / Intel GPUs | shipped | 121 |
| Chromium | Android 16+, Imagination GPUs | shipped | 139 |
| Chromium | Android, Samsung Xclipse and others | in progress | — |
| Chromium | Linux, Intel Gen12+ | shipped | 144 |
| Chromium | Linux, NVIDIA on Wayland, driver ≥ 535.183.01 | shipped | 147 |
| Chromium | Linux, other GPUs (incl. AMD) | behind a flag | — |
| Firefox | Windows | shipped | 141 |
| Firefox | macOS, Apple Silicon | shipped | 145 (macOS 26), 147 (all macOS) |
| Firefox | macOS Intel | Nightly only | — |
| Firefox | Linux | Nightly only | Mozilla "expects 2026" |
| Firefox | Android | behind a flag | — |
| Safari | macOS 26+, iOS 26+, iPadOS 26+, visionOS 26+ | enabled by default | Safari 26 (Sept 2025) |

Supplementary:

- Firefox on Linux and Android is still not default-on in release as of
  Firefox 159–161: MDN's experimental-features page still lists WebGPU as
  Nightly-only on Linux and Intel macOS [P via search]
  <https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Experimental_features>;
  the Firefox 159 developer notes contain no WebGPU change [P via search]
  <https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/159>.
  The 160 and 161 notes were seen only as aggregator summaries [S]
  <https://releasebot.io/updates/mozilla/firefox>.
- Safari 27 (iOS/iPadOS/macOS 27, September 2026) added only the WGSL
  `clip_distances` built-in and one limits fix on the WebGPU side
  [P via search] <https://webkit.org/blog/18325/webkit-features-for-safari-27-0/>.
- caniuse: 86.83 % full + 1.8 % partial global usage [P via search]
  <https://caniuse.com/webgpu>. web3dsurvey: a working adapter is returned in
  83.34 % of reports, 86.12 % on iOS [P via search]
  <https://web3dsurvey.com/webgpu>. The gap between "browser ships it" and
  "an adapter comes back" is roughly 3–5 points: blocklisted drivers and old
  hardware.
- W3C spec status: Candidate Recommendation, latest draft 2026-09-15 [S]
  <https://en.wikipedia.org/wiki/WebGPU>; spec at <https://www.w3.org/TR/webgpu/> [M].
- All browsers on iOS/iPadOS use WebKit, so Chrome and Firefox on an iPad
  have exactly Safari's WebGPU [M]; alternative engines are permitted in the
  EU by Apple's rules but none with WebGPU is known to ship [M].

### 1.2 Verdict for the target devices (iPads and laptops)

- **iPad**: WebGPU is on by default from **iPadOS 26**. An iPad that cannot
  be updated to iPadOS 26 has no WebGPU at all, in any browser. Which
  hardware generations receive iPadOS 26 was not checked today; from memory
  the cut-off is around the 2018 Pro / 2019 Air, mini and 8th-generation
  iPad [M] — verify against Apple's compatibility list before promising
  support to therapists with older devices.
- **Mac laptops**: Safari needs macOS 26+. Chrome works on older macOS.
  Firefox works on Apple Silicon; Intel Macs only in Nightly.
- **Windows laptops**: Chrome, Edge, Firefox all work on x86/x64. Windows on
  ARM (Snapdragon laptops) is still flagged in Chromium.
- **Linux laptops**: Chrome on recent Intel and on NVIDIA/Wayland; AMD and
  Firefox are not default-on.
- **Android tablets**: Chrome on Android 12+ with mainstream GPUs; Samsung
  Xclipse (some Exynos Galaxy Tabs) not yet.

[I] For a therapy practice the realistic statement is: "a current iPad or a
laptop with current Chrome/Edge/Safari works; a five-year-old Android tablet,
an old iPad, or Firefox on Linux may not". That is acceptable for a
supplementary tool only if the failure is graceful (section 1.5).

### 1.3 Feature level that is safe to assume

The WebGPU core spec guarantees default limits on every conforming
implementation [M] (<https://www.w3.org/TR/webgpu/#limits>):

- `maxTextureDimension2D` 8192, `maxTextureDimension3D` 2048,
  `maxTextureArrayLayers` 256
- `maxBufferSize` 256 MiB, `maxStorageBufferBindingSize` 128 MiB,
  `maxUniformBufferBindingSize` 64 KiB
- `maxBindGroups` 4, `maxSampledTexturesPerShaderStage` 16,
  `maxStorageBuffersPerShaderStage` 8, `maxColorAttachments` 8
- compute: workgroup size 256×256×64, 256 invocations per workgroup
- compute shaders, storage buffers, storage textures, 3D textures, indirect
  draw, timestamp-free baseline, `rgba16float` render targets, `r16float`
  filterable

Optional features that are **not** safe to assume — measured adoption from
web3dsurvey [P via search]
(<https://web3dsurvey.com/webgpu/features/float32-filterable>,
<https://web3dsurvey.com/webgpu/features/texture-compression-bc>,
<https://web3dsurvey.com/webgpu/features/texture-compression-astc>,
<https://web3dsurvey.com/webgpu/features/shader-f16>):

| Feature | iOS | macOS | Windows | Consequence |
|---|---|---|---|---|
| `float32-filterable` | 53.7 % | 88.1 % | high | Do not store SDF volumes as `r32float` and expect trilinear filtering. Use `r16float`, `r8snorm` or `r16snorm`-style encodings. |
| `texture-compression-bc` | 58.6 % | 89.0 % | ~100 % | BC only on Apple GPUs from A17 Pro / M-series [S] <https://github.com/mmotorny/volya-engine/issues/26>. |
| `texture-compression-astc` | 100 % | 94.6 % | ~0 % | Neither BC nor ASTC is universal → ship KTX2/Basis and transcode, or ship uncompressed. |
| `shader-f16` | 100 % | 99.6 % | most | Android/Qualcomm lags (71 %). Do not require. |

Compressed **3D** textures need separate features
(`texture-compression-bc-sliced-3d`, `-astc-sliced-3d`) [M]; assume absent.

Safari-specific quirks reported in 2026:

- Pipeline-overridable constants were missing in Safari at least in Safari
  26; one library bakes them into literals as a workaround [S]
  <https://github.com/oframe/ogpu>.
- On iOS a WebGPU app that exceeds memory is usually **killed silently**
  (tab reloads) rather than receiving a device-lost event; WebGPU buffers
  count against the WebContent process footprint [S]
  <https://github.com/o2alexanderfedin/o2.services/issues/50>,
  <https://github.com/musetric/musetric/issues/1052>. iPads are reported to
  have a far looser ceiling than iPhones (≈5 GiB measured on an 8 GB iPad)
  [S] <https://github.com/matiasfr/boogle/pull/264>. None of these numbers
  is authoritative; measure on the target device.
- Read `adapter.limits` at runtime; never hard-code.

[I] Practical budget for an iPad: a Retina iPad canvas is up to
2732×2048 ≈ 5.6 MP. Full-resolution raymarching at that size is the main
performance risk. A hand-drawn look tolerates rendering the 3D pass at half
resolution and compositing paper grain and line work at full resolution; the
style hides the upscale. Sustained load also heats the device and throttles;
a contemplative piece that runs for 50 minutes in a session must be measured
for 50 minutes, not 30 seconds.

### 1.4 Compatibility mode

- Chrome 146 (early 2026) shipped opt-in WebGPU **compatibility mode**
  (`featureLevel: "compatibility"` in `requestAdapter()`), running on OpenGL
  ES 3.1, Android first; ChromeOS/GLES and Windows/D3D11 were "being
  explored" [P via search] <https://developer.chrome.com/blog/new-in-webgpu-146>,
  <https://groups.google.com/a/chromium.org/g/blink-dev/c/N3RlLGCOTJ4>.
  One third-party post claims D3D11 already shipped; the Chrome blog
  contradicts it [S].
- Compat is a strict subset of core: an app written for compat runs on
  core-only browsers. Main restrictions: storage buffers in vertex shaders
  default to 0, one view dimension per texture, mipmap-generation code needs
  changes [P via search]
  <https://webgpufundamentals.org/webgpu/lessons/webgpu-compatibility-mode.html>,
  <https://www.khronos.org/assets/uploads/developers/presentations/3D_on_the_Web_2026_-_GDC_2026_WebGL%2BWebGPU_Update.pdf>.
- Not confirmed for Safari or Firefox [S].

[I] Relevance here: compat mode widens Android reach. It does nothing for
old iPads (no WebGPU in WebKit before 26, core or compat) and nothing for
Firefox/Linux. For an iPad-and-laptop audience it is a minor option, cheap to
keep open by not depending on vertex-stage storage buffers.

### 1.5 Fallback options

| Option | What the unsupported user gets | Cost | Notes |
|---|---|---|---|
| **A. No fallback, clear message** | A calm page naming the supported browsers | none | Both earlier prototypes do this. Honest; excludes ≈12–17 % of devices today, falling. |
| **B. Pre-rendered film fallback** | The guided journey as video with the same timeline, captions and register | one render pipeline (headless capture of the real renderer) | Also serves reduced-motion users, screen-recording for supervision, and low-power devices. Loses free camera. |
| **C. WebGL2 fallback through a framework** | Same app, degraded | high if hand-written; "free" with three.js TSL or Babylon | No compute shaders in WebGL2. Any technique built on compute (jump flood in compute, GPU particles, SDF baking at runtime) needs a second implementation. |
| **D. Still-image plates** | A page-through atlas of stills with the register | low | The therapeutic content (quotes, pacing) survives without 3D. |

[I] B and D are worth considering independently of browser support: they are
also the accessibility and "low intensity" modes of section 7.

---

## 2. Engines and frameworks

Licence compatibility: MIT, BSD, Apache-2.0 and zlib-licensed dependencies can
be combined into an AGPL-3.0 work (Apache-2.0 is compatible with GPLv3-family
licences in that direction) [M] <https://www.gnu.org/licenses/license-list.html>.
All candidates below pass.

| Option | Maturity (Nov 2026) | Licence | Size (gz, indicative) | Custom pipelines / NPR | Compute | Headless test |
|---|---|---|---|---|---|---|
| **Raw WebGPU + WGSL** (optionally `webgpu-utils`, `wgpu-matrix`) | API stable in all engines | n/a (helpers MIT) | ≈ 0–30 KB | Total control; everything is hand-built | native | Proven in this project via Deno; see 2.1 |
| **three.js `WebGPURenderer` + TSL** | r187, 2026-10-30. In use in production by many; manual still calls the renderer experimental [S] | MIT [P via search] <https://github.com/mrdoob/three.js/blob/dev/LICENSE> | ≈ 220 KB for a `three/webgpu`-only bundle (r186, third-party measurement) [S] <https://www.utsubo.com/blog/webgpu-threejs-migration-guide> | TSL node graphs; custom post chain via `RenderPipeline`/passes; raw WGSL possible through `wgslFn` [M]. `ShaderMaterial`/`onBeforeCompile` do not work on this renderer [S]. | yes (TSL compute; WebGPU backend only) | Possible but not a first-class path; needs a canvas shim over Dawn-node or a headless browser [I] |
| **Babylon.js 9** | 9.0 March 2026, 9.38 on 2026-11-26; WebGPU since 5.0 (2022), native WGSL shaders since 8.0 [S] <https://whatsnew.fyi/product/babylon-js>, <https://en.wikipedia.org/wiki/Babylon.js> | Apache-2.0 | larger; several hundred KB to >1 MB depending on tree-shaking [M, not measured] | Full engine; custom WGSL materials, frame graph, node material editor | yes | `NullEngine` for logic; real GPU needs browser [M] |
| **PlayCanvas engine 2.x** | 2.22 (Sept 2026); WebGPU described as "mature" by one source and "beta" by another [S] <https://www.utsubo.com/blog/threejs-vs-babylonjs-vs-playcanvas-comparison> | MIT (engine); editor is proprietary SaaS | ≈ 300–400 KB [M, not measured] | Shader chunks in WGSL/GLSL; strongest Gaussian-splat support | yes | browser only [M] |
| **Minimal layers**: OGPU (OGL's WebGPU successor), TypeGPU, gpu-curtains, luma.gl 9.4 | small projects; luma.gl's WebGPU backend still "experimental" [P via search] <https://github.com/oframe/ogpu>, <https://luma.gl/docs/whats-new> | MIT | small (tens of KB) except luma.gl | Thin by design; raw calls stay available | yes | inherits raw WebGPU's options |
| **Rust + wgpu → WASM** (hand-rolled) | wgpu 29 [S]; same code runs native and web | MIT/Apache-2.0 | ≈ 1–3 MB [M, not measured] | Total control, native headless tests with the same code | native | Excellent: native `cargo test` on lavapipe |
| **Bevy 0.19** (June 2026) | pre-1.0, breaking release every ~5 months | MIT/Apache-2.0 | **7–20 MB gz** in 2026 project measurements [S] <https://github.com/vizij-ai/vizij-rs/pull/135>, <https://github.com/nugamus/iwbtg-collection/pull/1487> | Custom render graph possible, steep | yes | native headless good |
| **Godot 4 web export** | WebGL2-based web export; no WebGPU backend known [M] | MIT | ≈ 10 MB+ [M] | — | no on web | — |

Not viable: Unity and Unreal (proprietary runtimes, incompatible with AGPL
distribution of the whole work, and heavy).

### 2.1 Headless verification — a new risk

The earlier prototypes verify WebGPU output headlessly with Deno and pixel
readback. Two findings today:

- **Deno is being wound down.** On 2026-10-09 the Deno team announced it is
  joining Cloudflare; the runtime gets twelve months of bug and security
  fixes, then Cloudflare's development stops (≈ October 2027). Deno 2.9.8
  shipped on 2026-10-21. Dahl is looking for a foundation home for the MIT
  code; none has taken it [S]
  <https://www.theregister.com/devops/2026/10/16/nodejs-creator-ditches-deno-to-work-on-open-source-cloudflare-workers/5303662>,
  <https://en.wikipedia.org/wiki/Deno_(software)>. The primary blog posts
  were not read today. The `denoland/webgpu-examples` repository was
  archived on 2026-07-30 [S] <https://github.com/denoland/webgpu-examples>.
- Alternatives that others use in CI in 2026 [S]:
  - **Node + `webgpu` npm package** (Google's Dawn bindings, official
    distribution of `dawn.node`), on lavapipe in a headless container
    <https://www.npmjs.com/package/webgpu>,
    <https://github.com/nexus-main/nexus/issues/323>. Tests Chrome's
    implementation (Dawn) rather than Firefox's (wgpu).
  - `jest-gpu` / `vitest-gpu` environments wrapping Dawn and ANGLE
    <https://github.com/bhouston/jest-gpu>.
  - Headless Chromium via Playwright — falls back to SwiftShader on GPU-less
    runners <https://github.com/yujieteo/neurons/pull/2>.
  - Deno + lavapipe still works today
    <https://github.com/drkameleon/GraphGPU/pull/41> (merged 2026-11-27).

[I] Deno keeps working for at least a year and the existing harness is not
wasted, but a new project should not make Deno its only headless path. The
harness is small; keeping it runtime-neutral (a function that takes a
`GPUDevice` and returns pixels) lets it run under Deno, Dawn-node and a
browser alike. None of the headless paths test WebKit's implementation;
Safari needs a real device or a macOS runner.

### 2.2 What a framework gains and loses relative to the raw-WebGPU prototypes

Gained with three.js (the most likely framework candidate):

- glTF loading with meshopt and KTX2 decoders, morph targets, skinning,
  cameras, controls, a scene graph — the plumbing that organ-scale mesh
  rendering needs and that raw WebGPU makes you write.
- An automatic WebGL2 backend for the same TSL shaders (fallback option C).
- A large pool of NPR examples written in TSL in 2025–2026 (section 3).
- Recruitability: contributors know three.js.

Lost:

- WGSL written by hand and verified pixel-exactly. TSL generates WGSL; the
  generated code changes between releases, so pixel-level golden tests
  become brittle [I].
- API stability. Releases every 7–11 weeks with migration notes each time
  [S] <https://www.utsubo.com/blog/threejs-2026-what-changed>.
- The simple headless story (2.1).
- Full control of the frame: a hand-drawn look is mostly a custom
  multi-pass composite (G-buffer → edges → pigment → paper). In a framework
  this is achievable but you work in its pass abstraction; in raw WebGPU it
  is the whole program and nothing else.
- Size: 220 KB is not a problem for this audience; it matters only for the
  offline/PWA budget, where assets dominate anyway.

[I] The decision hinges on how much of the piece is *meshes with materials*
(framework pays off) versus *full-screen fields and composites* (framework
is overhead). Section 3 suggests the early chapters are fields and the late
chapters are meshes, which is why a hybrid appears among the candidates in
section 9.

---

## 3. Hand-drawn / non-photorealistic real-time rendering

Columns used throughout: **Cell** = how it reads when the subject is a few
blobby cells; **Organ** = how it reads on complex nested anatomy; **Cost** =
GPU cost on an iPad; **Authoring** = human effort; **Morph** = whether the
look survives continuous change of shape over developmental time.

A general point first. "Hand-drawn" in motion has one central technical
problem: **temporal coherence**. Marks that are fixed to the screen make the
image look as if seen through textured glass (the *shower-door effect*);
marks that are re-randomised every frame flicker (*boiling*); marks fixed to
surfaces stretch and shrink with zoom. Every technique below is a different
compromise between flatness (marks look 2D), coherent motion (marks move with
the object) and temporal continuity (marks do not pop). Survey: Bénard,
Bousseau, Thollot, "State-of-the-Art Report on Temporal Coherence for
Stylized Animations", CGF 2011 [M]
<https://maverick.inria.fr/Publications/2011/BBT11/>. An evaluation in a
watercolour renderer: Morgan, "Evaluating Temporal Coherence using a
Watercolor Renderer" [P via search]
<https://diglib.eg.org/server/api/core/bitstreams/eaf4ea20-95dc-4d5a-a691-76250a3b5967/content>.

[I] This project has an unusual advantage: **the piece is slow**. Camera and
shape change gently, there is no fast action, and deliberate boil at a low
rate (redrawing lines 4–8 times per second, as in hand animation "on
threes") is a legitimate aesthetic that also reads as breath. Much of the
literature's difficulty comes from fast motion that this piece does not
have. The hard case here is the 7-decade zoom, which defeats any mark fixed
to a surface at one scale.

### 3.1 Outlines

| Technique | How | Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|---|---|
| **Inverted hull** | Draw back-faces of an inflated copy | Good silhouette, nothing inside | Silhouettes only, no creases | Very low | None | Works with morph targets; needs meshes |
| **Screen-space edges** (Sobel/Roberts on depth, normal, object-ID) | Post-process on a G-buffer | Good; ID edges separate cells cleanly | Good; ID buffer gives one line per labelled structure — matches label-volume data | Low | None | Indifferent to how geometry is produced (mesh or raymarched SDF) |
| **Jump-flood (JFA) distance field** | Flood seed pixels to get a screen-space distance to the nearest edge; gives wide, variable-width, soft or double lines | Excellent for thick brush-like contours and halos | Good for emphasis lines | Low–medium (log₂(width) passes; trivially a compute shader) | None | Indifferent to geometry |
| **SDF analytic edges** | In a raymarcher: silhouette where the ray grazes (min distance along ray), creases from curvature of the field | Excellent — line weight can follow curvature and blend radius | Limited by SDF resolution | Comes nearly free with raymarching | None | Excellent |
| **Suggestive contours / apparent ridges** | View-dependent curvature lines that an artist would draw beyond the silhouette | Little to add on a sphere | Strong on folded surfaces (brain, face, limb buds) | Medium; needs curvature (per-vertex precomputed or screen-space) | None | Needs curvature per frame if shape changes; screen-space variants cope |

Sources: Ben Golus, "The Quest for Very Wide Outlines" (JFA) [M]
<https://bgolus.medium.com/the-quest-for-very-wide-outlines-ba82ed442cd9>;
Rong & Tan, "Jump Flooding in GPU", I3D 2006 [M]; three.js JFA demos
(WebGL) [S] <https://github.com/gkjohnson/three-jumpflood-demo>,
<https://discourse.threejs.org/t/demo-realtime-sdf-effects-with-the-jump-flood-algorithm/88012>,
<https://github.com/bzztbomb/three_js_outline>; DeCarlo et al., "Suggestive
Contours for Conveying Shape", SIGGRAPH 2003 [M]
<https://gfx.cs.princeton.edu/proj/sugcon/>; Judd, Durand, Adelson,
"Apparent Ridges for Line Drawing", SIGGRAPH 2007 [M]
<https://people.csail.mit.edu/tjudd/apparentridges.html>; Bénard &
Hertzmann, "Line Drawings from 3D Models: A Tutorial", 2019 [M]
<https://arxiv.org/abs/1810.01175> — the best single text on the subject.

Making a computed line look drawn: perturb the lookup position with
low-frequency noise (wobble), vary width with a second noise and with
depth/curvature, break the line where a third noise falls below a threshold,
multiply by paper grain, and step the noise seed at a low rate (boil).
Current TSL examples that do exactly this: "Hatch & Outline Lab"
(inverted hull, depth/normal/ID edges and mesh contours with several boil
methods) [S] <https://blender-to-threejs-sketchy-shader.vercel.app/>; a
Moebius/Sable ligne-claire proof of concept [S]
<https://github.com/rnaud/moebius>; Maxime Heckel's Moebius post-processing
article [S] <https://blog.maximeheckel.com/posts/moebius-style-post-processing/>;
a graphite sketch shader (MIT) [S]
<https://www.akshaypachouri.com/lab/graphite-sketch-shader/>. Licences of
the first three were not checked.

### 3.2 Stroke-based rendering

Individual brush or pen strokes placed on or around 3D form.

- Meier, "Painterly Rendering for Animation", SIGGRAPH 1996 [M] — particles
  fixed to surfaces, each drawn as a screen-space brush stroke; the origin
  of the "strokes stick to the object" solution.
- Schmid et al., "OverCoat: an implicit canvas for 3D painting", SIGGRAPH
  2011 [M] — strokes authored in the space around a proxy surface.
- Tilt Brush / Open Brush — authored 3D strokes, open source (Apache-2.0)
  [M] <https://github.com/icosa-foundation/open-brush>.
- Media Molecule's *Dreams* — SDF-sculpted forms rendered as loose
  point/splat "flecks", giving a painted look with soft edges; Alex Evans,
  "Learning from Failure", SIGGRAPH 2015 Advances course [M]
  <https://advances.realtimerendering.com/s2015/>. The closest shipped
  precedent to "blobby SDF forms that look painted and morph freely".

| | Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|---|
| Procedural surface strokes (Meier-style) | Good: a few dozen strokes describe a cell | Thousands of strokes; risk of noise | Medium (instanced quads, sorting for alpha) | Low once tuned | Strokes need stable anchors on a changing surface — easy on an SDF (anchor in the field's own coordinates), hard across per-stage meshes without correspondence |
| Authored 3D strokes (Open Brush, Grease Pencil) | Excellent | Excellent, entirely the artist's hand | Low at runtime | **Very high**, per moment | No continuous morph; only cross-dissolve or stroke-by-stroke redraw between authored keys |

No 2025–2026 paper that solves real-time, temporally coherent 3D stroke
rendering in general turned up in today's search [S]; the field's recent
energy is in Gaussian splats (3.7).

### 3.3 Hatching

- Praun, Hoppe, Webb, Finkelstein, "Real-Time Hatching", SIGGRAPH 2001 —
  *tonal art maps*: mip-mapped stacks of stroke textures in which every
  darker or closer level contains all strokes of the lighter level, so
  strokes fade in rather than pop [P via search]
  <https://hhoppe.com/hatching.pdf>.
- Screen-space and triplanar hatching variants are in every current NPR
  shader collection; hatch direction can follow principal curvature or
  simply screen axes [M].

| Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|
| Reads as engraving; on translucent cells it fights the softness | Strong for form (Leonardo, Vesalius, Gray's); gives tone without colour | Low | A set of hand-drawn stroke textures — small, and *actually hand-drawn* | Object-space parametrisation is the problem. Triplanar projection in the object's rest frame works for gentle deformation; under large growth, strokes stretch. Tonal-art-map logic can be applied over *scale* to add strokes as the zoom deepens — a direct answer to the 7-decade zoom [I] |

### 3.4 Watercolour, ink and paper

- Curtis et al., "Computer-Generated Watercolor", SIGGRAPH 1997 [M] — the
  physical model (shallow-water layer, pigment deposition, capillary layer).
  Too slow as a full simulation; its vocabulary of effects is the checklist:
  edge darkening, backruns, granulation, flow patterns, dry brush, glazing.
- Bousseau, Kaplan, Thollot, Sillion, "Interactive watercolor rendering with
  temporal coherence and abstraction", NPAR 2006 [M]
  <https://maverick.inria.fr/Publications/2006/BKTS06/> — the practical
  recipe: abstract the 3D render (toon shading, morphological smoothing),
  then *modify pigment density* by paper height, turbulence noise and an
  edge-darkening term from the image gradient. Pure image processing, cheap.
- Bousseau, Neyret, Thollot, Salesin, "Video Watercolorization using
  Bidirectional Texture Advection", SIGGRAPH 2007 [M] — advect the paper/
  pigment texture along motion both forwards and backwards and blend, to
  avoid both shower-door and stretching.
- Bénard et al., "Dynamic Solid Textures for Real-Time Coherent
  Stylization", I3D 2009 [M] — 3D noise attached to objects with
  scale-adaptive octaves so the texture keeps a constant screen-space
  frequency under zoom ("infinite zoom" fractalisation). **Directly relevant
  to the scale zoom.**
- Montesdeoca et al., "MNPR: A Framework for Real-Time Expressive
  Non-Photorealistic Rendering of 3D Computer Graphics", Expressive 2018
  (DOI 10.1145/3229147.3229162). Watercolour, charcoal, oil in real time in
  Maya, with *art-directable* local control: the artist paints control
  parameters (bleeding, pigment density, edge darkening, granulation) onto
  vertices. Code **MIT** [P via search]
  <https://github.com/semontesdeoca/MNPR>. The maintained successor
  (MNPRX / Flair) is a commercial product; its licence was not established
  today [S] <https://artineering.io/software/maya-npr>. The MNPR shaders are
  HLSL/GLSL for Maya's Viewport 2.0; the algorithms port to WGSL, the code
  does not run as is.
- Web examples 2026: a "watercolour reveal" on procedural paper in three.js
  (single half-float channel ping-pong) [S]
  <https://github.com/franky-adl/watercolor-reveal-effect> (licence not
  checked); "Susurrus", a watercolour-like scene built on a single Kuwahara
  pass [S]
  <https://tympanus.net/codrops/2026/04/24/susurrus-crafting-a-cozy-watercolor-world-with-three-js-and-shaders/>.
  No full real-time watercolour pipeline (pigment dispersion + edge
  darkening + granulation) in WebGPU was found today [S]. This would be new
  work, at the scale of porting the MNPR/Bousseau recipe: 4–6 full-screen
  passes.

| Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|
| **Best fit of all families.** Translucent washes, soft bleeding edges and pigment pooling at boundaries describe membranes and fluid better than lines do. Goodsell's work is the proof. | Works if abstraction is strong (few flat washes per structure); detail turns muddy | Low–medium: a handful of full-screen passes at half or full resolution | Paper scans and pigment palettes (small, hand-made); MNPR-style painted control maps optional | Indifferent to geometry source; coherence depends on how the paper/turbulence noise is anchored — use object-anchored fractal noise (Bénard 2009) for pigment turbulence and a *fixed* screen paper grain, which is physically right: paper does not move |

Ink (sumi-e) variants: threshold and bleed a tone field into paper with
directional diffusion; dry-brush via noise-thresholded stroke alpha. Reads
well at both scales and needs no colour decisions, which helps colour-blind
accessibility.

### 3.5 Painterly filters

- Kuwahara and anisotropic Kuwahara (Kyprianidis, Kang, Döllner, "Image and
  Video Abstraction by Anisotropic Kuwahara Filtering", 2009 [M]) flatten an
  image into brush-like patches following local structure.
- Current TSL implementations: a `kuwahara()` node with structure tensor
  [S] <https://www.threejs-blocks.com/docs/kuwahara> (licence not checked);
  R3F "Painterly Cafe" (anisotropic Kuwahara + sketch outlines on WebGPU/TSL
  with `?webgl` fallback) [S] <https://github.com/akira-haga/r3f-painterly-cafe>.

| Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|
| Little to work with: the filter needs image detail to abstract | Good at turning a shaded anatomical render into gouache | Medium–high at large radii on a 5 MP canvas | None | Coherent under slow change; shimmers under fast motion |

[I] It is a filter over a conventional render, so it tends toward "3D render
with a painting filter" rather than "drawing". Useful as one layer, weak as
the whole look.

### 3.6 Pencil shaders

Sobel edges on colour and normals + noise-offset lookups + hatch textures
keyed to luminance + paper. Examples: graphite sketch shader (MIT) [S]
<https://www.akshaypachouri.com/lab/graphite-sketch-shader/>. *Mundaun*
(2021) took the opposite route: all textures are scans of real pencil
drawings on paper, mapped onto 3D models [S]
<https://gamerant.com/mundaun-creator-graphics-art-unique-pencil-drawn/> —
the lesson being that the cheapest way to look hand-drawn is to contain
actual drawings.

| Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|
| Sparse, quiet, intimate; Leonardo's register | Good | Low | Low (procedural) to high (scanned textures per model) | Procedural: fine. Scanned textures: tied to a mesh's UVs, so per-stage |

### 3.7 Signed-distance-field modelling with stylised shading

Forms defined as distance functions and composed with *smooth minimum*
operators; rendered by sphere tracing. References: Inigo Quilez, distance
functions and smooth minimum [M] <https://iquilezles.org/articles/distfunctions/>,
<https://iquilezles.org/articles/smin/>; a 2026 WebGPU SDF editor with
per-group smooth blends, compute-shader AO and TAA [P via search]
<https://reindernijhoff.net/2026/01/webgpu-sdf-editor-real-time-signed-distance-field-modeling/>;
collected resources [S] <https://github.com/CedricGuillemet/SDF>. The atlas
prototype in this workspace already draws its figures as signed-distance
proxies (`atlas/README.md`).

Why it suits this subject:

- Cells, morulae, blastocysts, vesicles, tubes and buds *are* smooth unions
  of blobs. Cleavage is a smooth-min radius going to zero. Compaction is the
  radius coming back. Cavitation is a smooth subtraction. Neural tube
  closure is two folds meeting under a smooth union.
- Interpolating between two SDFs is well defined everywhere, including
  across changes of topology (one cell → two; a pit → a closed vesicle).
  Meshes cannot do this without explicit correspondence.
- Outlines, curvature, thickness and ambient occlusion fall out of the
  field cheaply, which is the input every NPR composite needs.
- Zoom is resolution-free for analytic SDFs.

Limits:

- Cost is per pixel × steps. A full-screen march of an analytic scene with
  tens of primitives is fine on an M-series iPad at half resolution; a
  hundred primitives or a sampled 3D texture with many steps on an older
  A-series iPad is not guaranteed [I — to be measured, experiment E1].
- Organ-level anatomy is not a handful of blobs. From roughly Carnegie stage
  12 onward the shapes need either sampled SDF volumes (section 8.4) or
  meshes.
- Linear interpolation between two *sampled* SDFs of adjacent stages gives a
  plausible in-between only when the shapes overlap substantially; growth
  with displacement gives ghosting (one shape fades out while the other
  fades in). It needs registration first or it is a cross-fade in disguise
  [I].

| Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|
| Ideal | Possible via baked volumes; loses crispness below voxel size | Medium–high; the main iPad risk | Analytic scenes are *programmed*, not drawn — authoring is code or a small custom tool | Best of all families at cell scale |

### 3.8 Gaussian splats with stylisation

- 3D Gaussian splatting (Kerbl et al., SIGGRAPH 2023 [M]) renders scenes as
  sorted translucent ellipsoids. Web renderers are mature: PlayCanvas
  engine/SuperSplat (MIT) and Spark for three.js (MIT) [M]
  <https://github.com/playcanvas/supersplat>, <https://sparkjs.dev/>;
  Babylon 9 added splat shadows [S].
- Stylisation research: BrushGaussian (textures each sparsified Gaussian
  with a brush-stroke image; stroke count is an abstraction dial; open
  access, Applied Sciences 2025) [P via search]
  <https://www.mdpi.com/2076-3417/15/12/6881>; StylizedGS (TPAMI 2025)
  [P via search] <https://arxiv.org/abs/2404.05220>; flow-guided "Van Gogh"
  3DGS style transfer (2026) [S] <https://arxiv.org/abs/2601.10075>. No
  public web viewer or code for the brush-stroke variants was found [S].

| Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|
| A cell as a cloud of soft brush dabs reads well (cf. *Dreams*) | Good as "painted volume" | Medium; sorting per frame; hundreds of thousands of splats fine on iPad | Splats are normally *captured* from photographs. Here there is nothing to photograph; they would be generated from meshes/SDFs, i.e. this is Meier-style particles with a modern renderer | Splats are points: positions, sizes and colours interpolate trivially if correspondence exists; from an SDF they can be re-seeded or advected along the field's gradient as it changes |

[I] The useful idea to take is not captured radiance fields but **brush-dab
particles anchored to an SDF or label volume** — the *Dreams* model.

### 3.9 Particle / stroke "paint on surfaces"

Covered by 3.2 and 3.8. One extra note: GPU particles advected along a
vector field (compute shader) produce flowing ink lines for *process* —
ciliary flow in the tube, sperm tracks, blood islands joining, cell
migration streams. These read as drawn marks that are also true to the
motion. Low cost, no authoring, inherently animated, WebGPU-only (compute).

### 3.10 2.5D layered illustration with parallax

Hand-painted plates split into depth layers, with slight camera parallax,
light animation (breathing scale, drifting particles, shader wobble on the
plate) — the "multiplane camera" of Disney and of Yuri Norstein's cut-outs.

| Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|
| Excellent — it *is* a painting | Excellent | Negligible; runs anywhere including WebGL2 or plain CSS | **High**: an illustrator paints every plate; but this is conventional, well-understood illustration work with a known price | None between plates; dissolves, wipes, or a small number of in-betweens. Zoom is limited to the plate's resolution and to cuts between plates (Powers-of-Ten-style match dissolves) |

[I] This is the only option whose result is guaranteed to look hand-drawn,
because it is. It conflicts with "zoomable 3D view" unless combined with a
3D layer. It is also the cheapest to run and the easiest to make accessible.

### 3.11 Grease-Pencil-style authored 3D strokes exported from Blender

- Blender's Grease Pencil lets an artist draw strokes in 3D space, with
  layers, keyframes and interpolation between drawings. Blender is at 5.2
  LTS [P via search] <https://developer.blender.org/docs/release_notes/5.2/pipeline_io/>.
- **Export to the web is not solved.** glTF export of Grease Pencil is still
  an open feature request [P via search]
  <https://github.com/KhronosGroup/glTF-Blender-IO/issues/925>; the usual
  workaround is converting strokes to meshes or curves, losing thickness
  profiles and materials [S]
  <https://discourse.threejs.org/t/is-it-able-to-import-gltf-model-that-was-created-by-grease-pencil-of-blender/33150>.
  A custom exporter (a Blender Python script writing stroke points,
  pressure, layer, frame to a small binary) and a custom stroke renderer
  (instanced ribbons with a brush texture) would be needed. Both are small
  programs [I].
- Related: Penzil, a three.js 3D sketching app exporting toward Grease
  Pencil, paused [S] <https://github.com/jacopocolo/Penzil>.

| Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|
| Excellent | Excellent | Low | High, but the artist works in a real tool with onion-skinning and interpolation | Blender interpolates between keyed drawings when stroke counts match; exportable as keyframes. Not continuous over 38 weeks; continuous within an authored moment |

### 3.12 Frame-by-frame hand animation mixed with 3D

Short hand-animated loops (boiling line, 8–12 drawings) played as flipbook
textures on billboards or as overlays registered to 3D anchors; the 3D layer
supplies camera, depth and continuity. Used in *Spider-Verse*-style
productions and in games like *Dordogne* (watercolour plates in 3D scenes)
and *Chicory* [M].

| Cell | Organ | Cost | Authoring | Morph |
|---|---|---|---|---|
| A hand-animated sperm tail or a dividing cell is unbeatable for life | Good for highlighted moments | Low (texture atlases; watch memory) | Highest per second of screen time | Only what is drawn |

### 3.13 Summary table

| Family | Cell | Organ | iPad cost | Authoring | Continuous morph | Looks hand-made? |
|---|---|---|---|---|---|---|
| Screen-space / JFA lines with wobble | ++ | ++ | low | none | yes | plausible |
| Suggestive contours | + | ++ | medium | none | yes | plausible |
| Hatching (tonal art maps) | + | ++ | low | small | partial | good with real stroke scans |
| Watercolour composite (Bousseau/MNPR) | +++ | + | low–medium | small | yes | good with real paper scans |
| Kuwahara | − | + | medium | none | yes | "filtered render" |
| SDF raymarch + stylised shading | +++ | + | medium–high | code | best | depends on composite |
| Brush-dab particles on SDF/volume | ++ | ++ | medium | low | yes | good |
| Flow-field ink particles | ++ (processes) | + | low | none | inherent | good |
| 2.5D plates | +++ | +++ | negligible | high | no | yes, by construction |
| Authored 3D strokes | +++ | +++ | low | high | within a moment | yes |
| Hand animation overlays | +++ | ++ | low | highest | no | yes |

---

## 4. Visual precedents

| Precedent | Link | What it teaches |
|---|---|---|
| **David Goodsell**, watercolour "Molecular Landscapes" | <https://pdb101.rcsb.org/sci-art/goodsell-gallery> — CC-BY-4.0 with per-painting credit line [P via search] | The proof that flat washes, a restrained palette, firm outline and *no* cast shadows convey crowded cellular interiors better than rendering does. Colour encodes compartment, not material. Scientific accuracy and a hand-made look are compatible. Directly relevant at cell scale; his fertilisation-adjacent work (e.g. cell membranes, cytoskeleton) can be quoted in the register under CC-BY. |
| **Drew Berry / WEHI.TV** | <https://www.wehi.edu.au/wehi-tv/> [P via search]; licence not established | Motion carries meaning: Brownian jitter, stochastic binding, sound design. Also the counter-example for mood — Berry's films are dense and mechanistic; this piece wants the opposite tempo. |
| **Lennart Nilsson**, *A Child Is Born* (1965), *Life* "Drama of Life Before Birth" (1965), NOVA *The Miracle of Life* (1983) | <https://www.lennartnilsson.com/> [M] | Defined the public image of the fetus as a solitary astronaut in dark space, lit warm, mother absent. Two lessons: (1) the power of warm translucent light and darkness; (2) the criticism — many images were of dead embryos staged as living, and the mother's body is erased [M]. "Womb Surround" by its name puts the surround back; the precedent shows what to reverse. |
| **3D Atlas of Human Embryology** (de Bakker et al., *Science* 2016) | <https://www.3dembryoatlas.com/> — **CC BY-NC-ND 4.0** [P via search] | Label-per-structure colour coding across Carnegie stages 7–23; the canonical data. Also the look *not* to copy: saturated flat colours, hard specular, grey background. Licence consequences in section 8.6. |
| **Virtual Human Embryo** (Gasser / EHD) | <https://www.ehd.org/virtual-human-embryo/> — no open licence stated [P via search] | Histological sections of all 23 Carnegie stages; ground truth for what tissue actually looks like; a source for the register's citations rather than for assets. |
| **HDBR Atlas** (Newcastle) | <https://hdbratlas.org/> — non-commercial, share-alike; third party labels it CC BY-NC-SA 4.0 [P via search] <https://hdbratlas.org/copyright.html> | Embryonic and fetal models 8–21 pcw with painted regions; actively maintained (news to 2026-09). |
| **The Embryo Project Encyclopedia** (ASU) | <https://embryo.asu.edu/> [M] | The history-of-embryology register: who saw what, when, with what instrument. A model for citation apparatus beside images. |
| **Eleanor Lutz** (Tabletop Whale) | <https://eleanorlutz.com/> [M] | Poster-format infographics with a hand-inked look generated from data; animated GIF loops of developing organisms; disciplined pastel palettes and typographic annotation integrated into the image. Shows how labels can be part of the drawing. |
| **Ernst Haeckel**, *Kunstformen der Natur* (1899–1904), embryo plates | Wikimedia Commons, public domain [M] <https://commons.wikimedia.org/wiki/Kunstformen_der_Natur> | Symmetry, ornament and lithographic line turn organisms into objects of contemplation. And a warning with direct bearing on an embryo atlas: Haeckel's comparative embryo drawings were schematised to fit a theory and remain a textbook case of illustration overstating evidence. A stylised look must say where it departs from data. |
| **Leonardo**, fetus in the womb studies (c. 1511) | Royal Collection RCIN 919102 [M] <https://www.rct.uk/collection/919102>; coition hemisection RCIN 919097 [M] | Red chalk and pen, hatching that follows form, the womb drawn as an opened seed-case, handwritten notes around the figure — image and register on one sheet. The coition sheet is the historical precedent for depicting intercourse as a sagittal cross-section: explicit, unerotic, anatomical. |
| **Frank Netter** | <https://www.netterimages.com/> [M], proprietary | Gouache clarity, didactic staging, saturated tissue colours — the "typical anatomy atlas" look the brief excludes. Useful as the named anti-reference. |
| **East Asian ink traditions** | Edo-period obstetric illustration (Kagawa school, 18th c.) and Chinese medical woodcuts; Wellcome Collection holds digitised examples [M] <https://wellcomecollection.org/> | Body as landscape, not machine; empty paper as space; few strokes. Sumi-e economy suits "slow down and feel". Specific plates were not located today; treat as a lead. |
| **Bruce Blaus** (Blausen Medical gallery) | Wikimedia Commons, mostly CC BY [M] <https://commons.wikimedia.org/wiki/Category:Blausen_Medical> | Clean, openly licensed, glossy 3D medical illustration. A reusable reference for anatomy; stylistically the default the project wants to leave. |
| **Jan van IJken, *Becoming*** (2018) | <https://vimeo.com/316043706> [P via search]; no reuse licence | Six wordless minutes, one cell to hatching newt (about three weeks compressed). The single best pacing reference: real time-lapse, black ground, no narration, the first cleavages given disproportionate time. Demonstrates that the early hours can hold attention for minutes. |
| ***Powers of Ten*** (Eames, 1977) | <https://www.eamesoffice.com/the-work/powers-of-ten/> [M] | One continuous zoom, one power of ten per ten seconds, a steady scale readout, calm narration. Logarithmic pacing as a felt rhythm. Web descendants: "Cell Size and Scale" <https://learn.genetics.utah.edu/content/cells/scale/> [M]; "Scale of the Universe 2" <https://htwins.net/scale2/> [M]. |
| ***Dreams*** (Media Molecule, 2020) | <https://advances.realtimerendering.com/s2015/> [M] | SDF sculpting rendered as painterly flecks; soft, hand-made, morphable. Closest shipped technical precedent for direction A in section 9. |
| ***Sable*** (2021), Moebius-style line | <https://blog.maximeheckel.com/posts/moebius-style-post-processing/> [S]; <https://www.youtube.com/watch?v=jlKNOirh66E> [S] | Flat colour + ink outline + sparse hatching in real time; and deliberately low animation frame rates as style. |
| ***Mundaun*** (2021) | <https://gamerant.com/mundaun-creator-graphics-art-unique-pencil-drawn/> [S] | Scanned pencil drawings as textures on 3D: hand-made texture input beats procedural imitation. |
| ***Dordogne*** (2023), Ghibli-like looks | [M] | Real watercolour plates projected into 3D scenes; shows the 2.5D/3D mix at commercial quality. Ghibli backgrounds teach the same: gouache plates, minimal camera, long holds. |
| ***Everything*** (David OReilly, 2017) | <http://www.everything-game.com/> [M] | Scale travel as contemplation; autoplay mode in which the piece plays itself if left alone; Alan Watts narration as optional layer. Model for "guided unless you touch it". |
| ***Flower*** (thatgamecompany, 2009) | [M] | Interaction with almost no interface, no fail state, input that is gentle by design. |
| **NFB interactive documentaries** — *Bear 71* (2012), *Way to Go* (2015) | <https://www.nfb.ca/interactive/> [M] | Linear, timed, narrated pieces with limited agency; walking pace enforced by the piece. Also a caution: several were built on Flash/early WebGL and are now hard to run — longevity argues for few dependencies and a film fallback. |

---

## 5. Multi-scale time and space UI

### 5.1 The ranges

[I] Time: the sperm–egg events (binding, zona penetration, membrane fusion,
cortical reaction) happen over seconds to minutes; pronuclear stage over
hours; cleavage over days; birth at ≈ 38 weeks after fertilisation ≈
2.3 × 10⁷ s. Seven decades. Length: a sperm head is ≈ 5 µm, the oocyte with
zona ≈ 150 µm, a newborn ≈ 0.5 m, the mother ≈ 1.7 m; membrane-level events
≈ 0.1 µm. Five decades for the visible subjects, seven if the membrane and
the mother's body are both included.

### 5.2 Timeline options

| Option | Description | For | Against |
|---|---|---|---|
| **Linear in days** | Ordinary scrubber | Honest, familiar | Fertilisation to implantation (the cell-level chapters) is 2.5 % of the bar; unusable |
| **Logarithmic in time since fertilisation** | Equal bar length per decade | *Powers of Ten* rhythm; early events get room | The last trimester collapses into a sliver; log time is not intuitive to lay users; t = 0 is at minus infinity |
| **Piecewise-warped ("chapters")** | Hand-chosen segments, each linear inside, each given bar length by narrative weight; true dates printed at segment boundaries | Matches how embryology itself counts: Carnegie stages are an event-based, non-uniform clock (23 stages in 8 weeks). Full editorial control; supports "dwell" | The warp is invisible unless shown; needs a second, true-scale indicator to stay honest |
| **Focus + context (two bars)** | A true-scale overview strip with a moving window, plus a detail strip for the window — as in video editors and stack zooming | Honest about scale *and* usable; the tiny window at the start *shows* how brief the beginning is, which is itself a contemplative fact | More interface on screen; harder on small iPads |
| **Zoomable timeline** | Pinch the time axis (ChronoZoom) | Unlimited range (ChronoZoom spans a factor of ~5 × 10¹²) [P via search] <https://www.sociostudies.org/almanac/articles/from_concept_to_reality_developing_a_zoomable_timeline_for_big_history/> | Two zooms (space and time) on one touch screen compete for the same gesture; people get lost |
| **No bar: chapter list + in-chapter scrubber** | A table of contents of moments; scrub only within one | Simplest; best for screen readers; deep-linkable | Loses the sense of one continuous life |

Literature: "A Design Space for Multiscale Visualization" (classifies
*Here is Today*, *Cell Size and Scale*, *Scale of the Universe 2*)
[P via search] <https://arxiv.org/abs/2404.01485>; ScaleTrotter (multi-scale
travel through the genome with scale-dependent representations)
[P via search] <https://arxiv.org/abs/1907.12352>; EventLines (time
compression for event timelines) [P via search]
<https://arxiv.org/abs/2507.17320>; semantic zoom originates with Perlin &
Fox's Pad (1993) and Pad++ [S].

Playback rate is a separate axis from bar layout: "the early hours play
slowly over minutes" is a *rate function* (simulated seconds per real
second) that can be attached to any of the layouts. The rate should be
displayed ("one minute here is one hour there") — it is part of the content.

### 5.3 Semantic zoom in space

- **Continuous geometric zoom** (one camera, one scene, level-of-detail
  swaps): strongest sense of continuity; needs floating-origin or
  logarithmic depth handling and assets at every scale.
- **Semantic zoom** (Pad): the *representation* changes with scale — a dot
  becomes a cell becomes a membrane with receptors. Needs designed
  transitions; allows each scale its own drawing style and its own asset
  type (SDF at cell level, mesh at organ level, plate at body level).
- **Staged zoom with match-dissolves** (*Powers of Ten* on film; cuts hidden
  in the movement): cheapest; each stage is an independent scene; the zoom
  gesture advances between stages with an animated bridge.
- **Scale readout**: a scale bar in everyday comparisons (a grain of sand,
  a poppy seed, a lentil — pregnancy literature already uses these) is more
  felt than micrometres; both can sit in the register.

[I] Developmental time and spatial scale are strongly coupled in this story:
the beginning is microscopic and the end is body-sized. A default camera
that follows the subject's size ("the embryo always fills a third of the
view; the scale bar changes") removes most need for manual zoom, and manual
zoom becomes an excursion from which the camera gently returns.

### 5.4 Scrubbing, deep links, modes

- Deep link = time + camera + open register entry, in the URL fragment
  (`#t=…` follows the W3C Media Fragments convention [M]). Therapists can
  bookmark "the moment we stopped last session" without any account.
  Fragments are not sent to the server — consistent with the privacy goal.
- Scrubbing a simulation requires every frame to be a pure function of time
  (no accumulated state) or checkpoints. This favours parametric/SDF and
  keyframed approaches over forward-only simulation; GPU particle systems
  need a deterministic reseed on seek.
- Guided vs free: (a) guided by default with "touch to wander, release to
  return" (*Everything*'s autoplay); (b) separate modes; (c) therapist-led
  mode with a hidden control surface (second device or keyboard) and a
  clean client view. For session use (c) matters: the therapist paces, the
  client watches.
- Highlighted moments: markers on the bar that are also the chapter list,
  the deep-link targets and the screen-reader structure — one data
  structure, three uses.

### 5.5 Narration, captions, register

- Options: no voice (as *Becoming*); optional narration track; text only in
  the side register; therapist speaks. A wordless default with an optional
  register respects that the session's voice is the therapist's.
- If audio narration exists it needs synchronised captions (WebVTT [M]) and
  a transcript; captions should be user-pausable since the piece itself
  pauses.
- The register (quotes and citations) is ordinary HTML beside the canvas:
  selectable, zoomable text, readable by assistive technology, printable.

### 5.6 Pacing devices that slow people down

- **Breath pacing.** A simple visual pacer (a shape that grows and shrinks)
  at about 6 breaths per minute slows breathing as effectively as HRV
  biofeedback in one study; the effect lasts only while the pacer is
  visible; individual resonance rates vary between about 4.5 and 7 per
  minute; audio pacing is perceived as more calming, visual pacing shifts
  breathing more; slow pacing can cause mild over-breathing in some people
  [S — literature summary in a tool README, primary papers not read]
  <https://github.com/peterklingelhofer/exhale>. Easing in from ~8/min
  before dropping toward 6: ViBreathe [P via search]
  <https://www.tandfonline.com/doi/pdf/10.1080/10447318.2021.1898827>.
  Design consequence: the whole image can breathe (line boil rate, a slow
  swell of the wash, the surround's sound) instead of a separate widget —
  and it must be switchable off, since imposed breathing rhythm can be
  uncomfortable for people with respiratory or anxiety conditions [I].
- **Deliberate latency.** Slow ease-in/ease-out on every transition; a
  scrubber with inertia; chapter changes that take a few seconds and cannot
  be skipped faster than a floor. Risk: latency without feedback reads as a
  broken app; acknowledge input instantly and *then* move slowly. WCAG
  wants user control over timing [M], so the floor must be adjustable.
- **Dwell.** At highlighted moments the piece holds and waits; continuing is
  an explicit, unhurried act.
- **Scarcity of controls.** Few buttons, no counters, no progress
  percentages, no notifications.
- **Darkness and stillness as content.** *Becoming* and Nilsson both use a
  black field; a paper-white field is the hand-drawn alternative and is
  gentler in a lit therapy room. A choice to test, not assume.

### 5.7 Accessibility

- **Reduced motion.** `prefers-reduced-motion` does not reach a canvas
  render loop; it must be read with `matchMedia` and acted on in the
  renderer. WCAG treats colour, blur and opacity changes as outside
  "motion animation", so cross-fades between stills are an acceptable
  reduced-motion mode; parallax, large zooms and continuous drift are the
  vestibular triggers to remove [P via search]
  <https://www.w3.org/WAI/WCAG21/Techniques/css/C39>; [S]
  <https://www.intelligentgraphicandcode.com/development/threejs-interfaces/accessibility>.
  Relevant criteria: 2.2.2 Pause/Stop/Hide, 2.3.1 three flashes, 2.3.3
  Animation from Interactions (AAA) [S]. Line boil is flicker: keep
  contrast and rate low and tie it to the reduced-motion switch.
- **Screen readers.** A WebGPU canvas is opaque to assistive technology.
  The workable pattern is a parallel HTML structure: the chapter list as
  headings, each moment with a written description of what is seen, the
  register as real text, real `<button>` controls, a live region
  announcing chapter changes; the canvas marked as an image with a
  description that updates per chapter [S, same source]. The still-plate
  fallback (1.5 D) and this structure are the same artefact.
- **Keyboard and switch access.** Every action reachable without pointer;
  WCAG 2.2 adds 2.5.7 (alternatives to dragging — relevant to scrubbing
  and orbiting) and 2.5.8 (target size) [M].
- **Colour.** Do not encode structures by hue alone; a line-and-wash style
  with labels helps. Check palettes for the common colour-vision
  deficiencies; honour `prefers-contrast` and `forced-colors` for the HTML
  parts [S].
- **Photosensitivity and sound.** No flashes; audio never starts without a
  gesture and always has a visible mute.

---

## 6. Sound

### 6.1 What is known about the intrauterine sound environment

- Human hydrophone study during labour (8 women): Richards et al., "Sound
  levels in the human uterus", *Obstet Gynecol* 1992 [P via search]
  <https://pubmed.ncbi.nlm.nih.gov/1635729/>. Reported in the secondary
  literature: the mother's own voice arrives *enhanced* (about +5 dB),
  external voices slightly attenuated (about −2 to −3 dB); low frequencies
  pass, high frequencies are lost [S].
- Reviews: Gerhardt & Abrams, "Fetal exposures to sound and vibroacoustic
  stimulation", *J Perinatol* 2000 — under 5 dB loss below 500 Hz, 20–30 dB
  above; what survives of speech is mainly prosody and melody [S]
  <https://www.researchgate.net/publication/12139758_Fetal_Exposures_to_Sound_and_Vibroacoustic_Stimulation>.
  Classic intrauterine recordings: Querleu et al. 1988 [M].
- Sheep model with amniotic hydrophone across the audio range (2019)
  [P via search] <https://pubmed.ncbi.nlm.nih.gov/31152712/>.
- **Computational model with reusable data**: "Evaluation of fetal exposure
  to environmental noise using a computer-generated model", *Nature
  Communications* 2025, CC BY 4.0, loss below 1 kHz as low as ≈ 6 dB
  [P via search] <https://www.nature.com/articles/s41467-025-58983-0>.
  Source data on Zenodo, **CC BY 4.0**, including an **impulse-response
  file** (sample index, pressure re 1 Pa) [P via search]
  <https://zenodo.org/records/15052299>. Code:
  <https://github.com/optimuslib/optimus> (licence not checked). This is
  the closest thing found to a citable, openly licensed "womb filter".
  Caveat: the example soundscapes mix third-party audio whose licences are
  unclear; use the impulse response, not the demo files.
- [M] The background is dominated by maternal cardiovascular pulse,
  breathing, borborygmi (bowel sounds) and placental/umbilical flow. The
  cochlea becomes functional from roughly 20–24 weeks; responses to sound
  are documented from around 24–28 weeks. **Consequence for honesty:** for
  the first half of the timeline the embryo/fetus does not hear. Sound in
  the early chapters is the *listener's* atmosphere, not the embryo's
  experience, and the register should say so. Vibration and the mother's
  rhythm are a different, defensible framing ("the surround").

### 6.2 Sources and licences

| Source | Licence | Note |
|---|---|---|
| Zenodo 15052299 impulse response | CC BY 4.0 [P via search] | Convolve any dry recording (voice, room, music) to get an evidence-based intrauterine version |
| Wikimedia Commons, "Fetal doppler recording heartbeat and movement.ogg" | CC BY-SA 3.0 / GFDL [P via search] <https://commons.wikimedia.org/wiki/File:Fetal_doppler_recording_heartbeat_and_movement.ogg> | Share-alike asset inside an AGPL app: keep it as a separately licensed file with attribution. Doppler audio is a *synthetic* signal derived from ultrasound, not the sound in the womb — label it accordingly |
| Freesound | per-file CC0 / CC BY / CC BY-NC [S] <https://freesound.org/> | Filter by CC0 or CC BY; avoid NC. Specific files not vetted today |
| Pixabay sound effects (some mirrored from Freesound) | Pixabay licence, not an open licence [S] <https://pixabay.com/sound-effects/search/fetus/> | Not redistributable under free terms; avoid for an AGPL project |
| Own recordings | own | A stethoscope or contact microphone on a (consenting) abdomen or chest, heartbeat, breathing, a voice, bowel sounds; then the Zenodo filter. Cleanest licence position and the most personal result |
| Synthesis | own | Pulse = low-passed noise bursts with a double-beat envelope; flow = band-passed noise modulated by the pulse; all parametric, so heart rate can follow the timeline and the breath pacer |

### 6.3 WebAudio considerations

- **Autoplay**: all browsers require a user gesture before an
  `AudioContext` produces sound [M]. The "begin" gesture of the piece
  doubles as the audio unlock — which fits the trauma-informed rule that
  nothing starts by itself.
- **iOS**: the hardware silent switch has historically muted WebAudio;
  newer Safari versions expose `navigator.audioSession.type` to request
  playback behaviour [M — verify on iPadOS 26/27].
- **Filtering**: `ConvolverNode` with the impulse response for the
  evidence-based version; a `BiquadFilterNode` low-pass around 500 Hz–1 kHz
  as the cheap version [M]. An intensity control can cross-fade dry and
  filtered.
- **Low frequencies and devices**: the content is mostly below 200 Hz. iPad
  and laptop speakers reproduce little below ≈ 150–200 Hz [I]. Without
  headphones or a room speaker the "womb sound" will be thin or inaudible;
  design it with harmonics that survive small speakers, and recommend
  headphones or a speaker in the session notes. Test on the real devices.
- **Looping**: seamless loops need sample-accurate `loopStart`/`loopEnd` on
  an `AudioBufferSourceNode`; compressed formats add padding (decode to a
  buffer and loop the buffer, or use procedural synthesis) [M].
- **Sync to timeline**: schedule against `AudioContext.currentTime`, not
  animation frames; pausing the timeline should fade, not cut.
- **Loudness and safety**: sudden sounds are a trigger; ramp every gain
  change; cap output; persistent visible mute; remember the setting
  locally.
- **Size**: Opus in WebM/Ogg/CAF is the efficient format; Safari's Opus
  container support has been uneven [M] — AAC/MP4 or procedural synthesis
  avoids the question. For offline use, audio is small next to volumes.

---

## 7. Design for a therapeutic context

### 7.1 Trauma-informed principles

The reference framework is SAMHSA's six principles (2014, SMA14-4884):
safety; trustworthiness and transparency; peer support; collaboration and
mutuality; empowerment, voice and choice; cultural, historical and gender
issues [S]. A 2025 scoping review recommends adopting these (or the ITTIC
set) rather than inventing new ones: Eggleston et al., "A scoping review of
trauma-informed care principles applied in design and technology",
*Digital Health* 2025 [P via search]
<https://doi.org/10.1177/20552076251360925>. HCI adaptation: Chen et al.,
"Trauma-Informed Computing", CHI 2022 [M]. A pattern collection applying
the principles to interaction design [S]
<https://github.com/nenedesign/trauma-informed-design-patterns>. No official
SAMHSA guidance specific to digital products exists [S].

Translated to this piece [I]:

| Principle | Concrete design options |
|---|---|
| Safety | Nothing starts by itself (no autoplay of motion or sound). An always-present, one-touch "pause and soften" that stops motion, fades sound and brings up a neutral resting image. No sudden cuts, flashes or loud onsets. Predictable transitions. |
| Transparency | Before a chapter: what will be shown. Each image states its register — measured, reconstructed, imagined. The piece says what it does with data (nothing leaves the device). |
| Choice | Start point, intensity, sound, narration, speed are the user's. Skipping is never penalised. "Not today" is a first-class path. |
| Collaboration | Therapist-led mode; shared pacing; the piece yields to the conversation (dwell states, no timeouts). |
| Empowerment | The client can steer, stop and return; deep links let them come back to a moment on their own terms. |
| Culture, history, gender | Conception and birth are not one story. See content list below. Language in the register should not presume the client's relationship to their own birth, their parents, or their body. |

### 7.2 Content that needs warning or alternatives

[I] Pre- and perinatal therapy clients may carry exactly the events this
timeline shows. A linear "intercourse → fertilisation → … → birth" script
silently asserts one biography. Items to design for:

- **Conception**: the opening scene (intercourse) does not match clients
  conceived by IVF/ICSI or insemination, and is fraught for clients
  conceived through rape or for survivors of sexual violence. Options:
  selectable beginning (the egg; the meeting of cells; intercourse;
  a laboratory dish); intercourse as opt-in rather than default.
- **Loss**: miscarriage, stillbirth, termination, vanishing twin, failed
  implantation. Most fertilised eggs do not reach birth; the piece could
  say this gently or leave it to the therapist — a content decision to make
  with practitioners.
- **Twins and multiples**; **prematurity and NICU**; **caesarean, forceps,
  induction, anaesthesia** — the single "birth" ending needs branches or
  an abstract ending.
- **Maternal distress, attempted abortion, substance exposure** — themes
  that arise in this therapy modality; the piece should not depict them but
  should not present the womb as uniformly blissful either.
- **Images of embryos** can be distressing after pregnancy loss or
  abortion; a hand-drawn register is gentler than photographic realism —
  one of the stronger arguments for the look.
- **Sound**: heartbeat and muffled voices are powerful triggers in both
  directions.

Content notes should be specific, brief and placed before the content, with
a way round it; not a wall of disclaimers.

### 7.3 User control over intensity

Options, combinable:

- An **intensity dial** with three or four named levels mapping to concrete
  parameters: abstraction of drawing (symbolic → anatomical), camera
  distance, motion amount, sound level and content, explicitness of the
  opening scene.
- **Therapist presets** saved locally per session.
- **Per-chapter preview**: a still thumbnail and one sentence before
  entering.
- **Titration**: the ability to stay at the edge of a chapter — approach
  and retreat with the scrubber — rather than being carried through.

### 7.4 Privacy

- No analytics, no third-party requests (self-hosted fonts and scripts), no
  cookies, no accounts. A strict Content-Security-Policy makes this
  verifiable. AGPL section 13 obliges offering source to network users — a
  footer link suffices [M].
- Notes: local-only storage (IndexedDB/OPFS). Safari's tracking prevention
  deletes script-writable storage of sites not visited for seven days of
  browser use; **installed Home Screen web apps are exempt** according to
  WebKit's wording quoted in secondary sources; `navigator.storage.persist()`
  is granted heuristically without prompt; removing the icon or clearing
  website data still destroys everything [S]
  <https://synthetixis.com/writing/pwa-ios-2026>,
  <https://github.com/o2alexanderfedin/o2.services/issues/49>. One 2026
  source contradicts the exemption [S]
  <https://tappwa.com/blog/ios-pwa-limitations-2026>. Consequence: notes
  need **explicit export/import to a file**, and the interface must say that
  notes live on this device only.
- Session notes about a client's prenatal material are health-related
  personal data under GDPR Art. 9 when a therapist records them [M]. A tool
  that stores nothing off-device avoids becoming a processor; whether the
  tool should hold client notes at all, or leave that to the therapist's
  own records, is a design decision with legal weight.
- Offline/PWA: service worker + cache for the app and assets. iOS storage
  quota figures in circulation disagree (≈ 50 MB cache to ≈ 1 GB per
  origin) [S] <https://instantpwa.com/blog/pwa-storage-quota-limits>;
  measure. Asset budget for offline use is therefore a real constraint on
  volumetric data (section 8.4).
- Screen sharing in tele-therapy: the piece will be shown through video
  calls at low frame rate and heavy compression. Fine line work and paper
  grain suffer; boil can turn to mush. Test through an actual call.

### 7.5 Explicit sexual anatomy: stores, hosting, browsers, age

The opening scene as planned is a drawn penis in a vagina.

- **Apple App Store** (only relevant if wrapped as a native app). Guideline
  1.1.4 prohibits "Overtly sexual or pornographic material, defined as
  'explicit descriptions or displays of sexual organs or activities
  intended to stimulate erotic rather than aesthetic or emotional
  feelings.'" [P — fetched]
  <https://developer.apple.com/app-store/review/guidelines/>. The test is
  intent; there is no written educational exemption, so the outcome depends
  on reviewer judgment. Age-rating questionnaire: infrequent sexual
  content/nudity → 13+, frequent → 18+ [S]
  <https://newly.app/how-to/app-store-age-rating>.
- **Google Play**: nudity is allowed when the app's primary purpose is
  educational, documentary, scientific or artistic and the nudity is not
  gratuitous [P via search]
  <https://support.google.com/googleplay/android-developer/answer/9878810>.
- **Distribution as a website/PWA avoids both stores.** No store review, no
  store age rating. This is the low-risk path and matches the AGPL/web
  intent.
- **Hosting.** GitHub Pages: pornography and graphic depictions of sexual
  acts (including drawings) are prohibited; educational, artistic,
  historical or journalistic context can justify sexuality-related content,
  possibly behind an opt-in screen [P via search]
  <https://docs.github.com/en/site-policy/acceptable-use-policies/github-sexually-obscene-content>.
  Cloudflare Pages and Netlify are reported to allow any legal content
  [S — forum answers, not policy text]
  <https://community.cloudflare.com/t/is-non-explicit-adult-affiliate-editorial-content-allowed-on-pages-free/949031>,
  <https://answers.netlify.com/t/hosting-adult-18-content-on-netlify/2612>.
  Self-hosting on an ordinary European host removes the question.
- **Age-assurance law.** UK Online Safety Act s. 236 defines pornographic
  content as content "of such a nature that it is reasonable to assume that
  it was produced solely or principally for the purpose of sexual arousal";
  Ofcom assesses framing, not nudity as such, and its guidance lists
  examples of content not considered pornographic [P via search]
  <https://www.ofcom.org.uk/online-safety/protecting-children/age-checks-why-their-placement-matters-in-pornography>.
  An anatomical drawing in a therapeutic/educational piece is outside that
  definition on its face. EU member states' age-verification rules likewise
  target pornography platforms [S] <https://www.jumio.com/age-verification-laws/>.
  No explicit sex-education exemption text was found today; German
  youth-protection law (JMStV) was not researched. **Not legal advice — a
  short consultation is warranted before public launch.**
- **Other gatekeepers** [I]: search-engine SafeSearch classifiers, clinic
  and school network filters, link previews on social platforms and
  messaging apps (the first frame becomes the preview image), and screen
  recordings uploaded to video platforms. A site whose landing page shows
  the scene will be misclassified by automated systems regardless of
  intent.

Options for the scene itself:

| Option | Effect |
|---|---|
| Sagittal cross-section in line and wash, in Leonardo's tradition (RCIN 919097) | Anatomical, explicit, unerotic; the mode sex-education books use; well inside "educational" readings of every policy above |
| Abstracted / symbolic (two bodies as landscape or as embrace seen from outside; the interior shown only from the cervix inward) | Lowest policy and trigger risk; keeps "the surround" as the subject |
| Opt-in chapter, not on the landing page, with a one-line content note; default start at ovulation/the egg | Meets the trauma-informed points of 7.2 and the gatekeeper points above at once |
| Self-declared audience statement ("made for use in therapy sessions with adults"), no hard age gate | Proportionate for a non-pornographic work; a hard age-verification wall would collect exactly the personal data the project wants to avoid |

---

## 8. Asset pipeline: from label volumes and meshes to stylised models

Inputs available in this workspace (`models/`): de Bakker 2016 label volumes
(CS7–CS23), NIH 3D Carnegie embryo meshes, fetal body and heart atlases
(Uus 2022/2024), FetusLib, cardiac volumes, reference phantoms and others.
Their licences differ and were not audited in this survey (see 8.6).

### 8.1 Tools

- **Blender** 5.2 LTS (supported to July 2028); glTF exporter gained
  `EXT_meshopt_compression`/`KHR_meshopt_compression` in 5.2; Geometry Nodes
  gained OpenVDB/SDF grid workflows in 5.0 [P via search]
  <https://developer.blender.org/docs/release_notes/5.2/pipeline_io/>.
  Blender is GPL; **files made with Blender are the author's own and not
  GPL** — the licence covers the program and scripts that use its API, not
  output [M] <https://www.blender.org/about/license/>. Blender Python
  add-ons written for the pipeline *are* GPL-bound, which is compatible
  with this AGPL project.
- **3D Slicer** (BSD-style) [M] <https://www.slicer.org/> for label-volume
  inspection, resampling and surface extraction; **ITK-SNAP** (GPL) [M].
- **meshoptimizer / gltfpack** (MIT) [M] <https://meshoptimizer.org/> —
  simplification, vertex/index compression, quantisation.
- **glTF Transform** (MIT) [M] <https://gltf-transform.dev/> — scripted
  glTF processing in Node.
- **KTX2 / Basis Universal** (Apache-2.0) [M] — one texture file transcoded
  at load to ASTC (iPad) or BC (desktop), which section 1.3 shows is needed
  since neither is universal.
- **OpenVDB** (MPL-2.0 → Apache-2.0 relicensing; check current) [M] for
  mesh↔SDF conversion offline.

### 8.2 Volume → surface

- **Marching cubes** on each label gives blocky, stair-stepped meshes from
  anisotropic histology stacks; needs smoothing. Label-aware variants
  ("multi-material" extraction, SurfaceNets, dual contouring) keep adjacent
  organs watertight against each other without gaps or overlaps [M].
- **Smoothing** (Taubin, or smoothing the volume before extraction) decides
  how much of the specimen's individuality and the sectioning artefacts
  survive. For a drawn look, strong smoothing is acceptable and helps.
- **Simplification** to a few thousand triangles per structure is enough
  when outlines and washes carry the image; silhouettes matter more than
  surface detail. Budget per stage in the low hundreds of thousands of
  triangles is trivial for any target device [I].

### 8.3 Representing change over time

| Option | Description | For | Against |
|---|---|---|---|
| **Per-stage models, cross-fade** | One model set per Carnegie stage / fetal week; dissolve between them | Simple; faithful to each stage's data; any representation | Not growth — a slideshow. Acceptable if the *style* makes dissolves feel like a page being redrawn (wash blooming, lines re-inked) |
| **Morph targets** | One topology per structure, vertex positions per stage (glTF morph targets) | True continuous change on meshes; cheap at runtime; standard format | Needs consistent topology and correspondence across stages: manual retopology or non-rigid registration per structure. Structures appear, split, fuse and vanish; morph targets cannot change topology. Feasible for body surface, heart, gut tube, limb; painful for everything |
| **SDF interpolation** | Blend distance fields of adjacent stages | Handles topology change; no correspondence needed | Ghosting when shapes move (3.7); needs registration/advection to look like growth; volumes are heavy |
| **Procedural / parametric growth** | Hand-built parametric model (as the atlas prototype's "eight-parameter morph") whose parameters are *fitted to* measurements from the datasets | Fully continuous, scrubbable, tiny; morphs anywhere; the project's own authorship — cleanest licence position | A model of anatomy written by hand: high design effort; accuracy is whatever the fit achieves; must be labelled as a reconstruction |
| **Hybrid by epoch** | Parametric SDF for fertilisation → gastrulation (no usable volumetric data exists for the first two weeks anyway; de Bakker starts at CS7 ≈ day 15–17); per-stage meshes with a few morph-target hero structures for CS7–CS23; a small number of fetal models with scale + morph for weeks 9–38 (growth then is mostly scaling and proportion change) | Matches what data exists and what each representation is good at | Three pipelines; the seams between epochs need designed transitions |

### 8.4 SDF baking and storage

- Bake offline from mesh or label volume (OpenVDB, Blender, or a custom
  jump-flood/eikonal step) into a 3D texture, truncated to a narrow band
  around the surface.
- Formats that filter on every device: `r8snorm`/`r8unorm` (1 byte/voxel)
  or `r16float` (2 bytes); not `r32float` (1.3).
- Sizes [I]: 128³ × 1 byte = 2.1 MB; 256³ = 16.8 MB; 256³ `r16float` =
  33.6 MB. Twenty stages at 256³ 8-bit = 335 MB of GPU memory if all
  resident — too much for an iPad; two adjacent stages resident at a time
  = 34 MB — fine. 128³ is probably enough when a wobbling ink line is
  drawn on top; to be tested (E4).
- Transfer: a truncated SDF is mostly constant outside the band and
  compresses well with brotli/zstd; no GPU 3D texture compression can be
  assumed. A per-label ID volume (`r8uint`, nearest sampling) beside the
  SDF gives one outline per structure.
- Sparse brick atlases / octrees cut memory by 5–20× but need custom
  traversal in WGSL; a later optimisation, not a starting point.
- Multi-structure scenes: one SDF per structure composited analytically
  (crisper, costlier) versus one combined SDF + ID volume (cheaper,
  blurs internal boundaries).

### 8.5 Mesh delivery

glTF 2.0 binary + meshopt compression + KTX2 textures is the standard,
supported by three.js, Babylon and PlayCanvas loaders [M]. A raw-WebGPU app
needs its own loader or — simpler — a build step that converts glTF to a
trivial project-specific binary (positions, normals, IDs, morph deltas),
keeping the runtime free of parsing code. Hand-drawn stroke data (3.11) and
plates (3.10) are separate small formats.

### 8.6 What "informing our own modelling" could concretely mean

Ordered from loosest to tightest coupling to the source data:

1. **Reference only.** An illustrator or modeller looks at the datasets (as
   at an atlas) and draws/sculpts new forms. Result: original work. No
   licence coupling. Lowest fidelity, highest authorship.
2. **Measurements.** Extract numbers — lengths, volumes, centroids,
   principal axes, onset stage of each structure, growth curves — and drive
   a parametric model with them. Facts and measurements are not
   copyrightable in most jurisdictions [M — confirm]; cite the sources in
   the register. Good fit for the procedural option in 8.3.
3. **Tracing / retopology over the data.** Build new clean topology over a
   dataset mesh in Blender. Arguably a derivative work of the dataset.
4. **Processed derivatives.** Decimate, smooth, bake to SDF and ship.
   Clearly a derivative work.

Licence consequence, which decides how far down this list each dataset may
go:

- **de Bakker 2016 atlas: CC BY-NC-ND 4.0** per the official site
  [P via search] <https://www.3dembryoatlas.com/blank>. ND forbids
  distributing adaptations; NC forbids commercial use, and NC terms cannot
  be carried inside an AGPL work, whose licence guarantees commercial
  reuse. So levels 3–4 are **not available** for shipped assets without
  permission from the authors; levels 1–2 are. The local mirror's README is
  reported to contain a contradictory line permitting adaptation [S]
  <https://github.com/embryogenesis/debakker-2016-3d-atlas> — resolve this
  against the official terms before any use beyond reference. Asking the
  Amsterdam group for permission for a non-commercial, attributed,
  stylised derivative is a cheap step with large upside.
- **HDBR**: non-commercial share-alike [P via search]
  <https://hdbratlas.org/copyright.html> — same NC conflict for shipped
  assets.
- **Other datasets in `models/`**: each needs its licence read. The
  project's existing register discipline (every datum with source and
  epistemic status) extends naturally to "every shipped shape states which
  dataset informed it and at which of the four levels".

[I] The licence position and the artistic brief point the same way: a
hand-drawn look is by nature a re-drawing. Levels 1–2 are both what the
licences allow and what the look wants.

---

## 9. Candidate directions and deciding experiments

### 9.1 Look — four candidates

**L1. Ink line and watercolour wash over fields ("wet paper").**
Forms from SDFs (analytic early, baked later) or meshes rendered to a small
G-buffer (depth, normal, structure ID, curvature); then a paper-space
composite: wobbling, breaking contour lines from ID/depth/JFA edges; flat
washes per structure with Bousseau/MNPR-style pigment density, edge
darkening and granulation; real scanned paper; slow boil tied to a breath
rate. Strongest at cell scale; morphs freely; no per-moment authoring; the
hand-made inputs are small (paper scans, a palette, a few stroke textures).
Risk: looks like "a shader imitating watercolour" unless art-directed by
someone who paints. Raymarch cost on iPad.

**L2. Authored plates and strokes on a 3D scaffold ("the sketchbook").**
A painter makes plates and Grease Pencil strokes for the highlighted
moments; the 3D layer supplies only camera, parallax, scale continuity and
gentle procedural life (flow particles, breathing, wash bloom between
plates). Transitions are redraws, not morphs. Guaranteed hand-drawn;
cheapest runtime (would even run without WebGPU); highest illustration
budget; least "zoomable 3D atlas"; weakest continuity of time.

**L3. Brush-dab particles on forms ("painted volume").**
Forms (SDF or label volume) carry tens of thousands of anchored brush dabs
drawn as textured, sorted splats — the *Dreams* approach, with dabs from
scans of real brush marks. Soft, luminous, reads at both scales, morphs by
advecting dabs with the field. Mid authoring. Risk: mushy; less legible for
labelled anatomy; sorting and overdraw on large canvases.

**L4. Hybrid by epoch (probably where it lands).**
L1 for fertilisation to early embryo (blobs, membranes, fluid); L1's
composite over per-stage meshes for the organ-forming and fetal chapters,
with hatching for form; L2-style authored plates/strokes for the handful of
highlighted moments and for the opening scene, where a human hand and human
judgment matter most. One shared paper-and-line composite ties the epochs
together.

### 9.2 Stack — three candidates

**S1. Raw WebGPU + WGSL, as in the prototypes**, with two tiny helpers
(`webgpu-utils`, `wgpu-matrix`) and a build-time asset converter. Keeps
pixel-exact headless verification and total control of the composite,
which is where the look lives. Costs: write mesh/morph plumbing by hand; no
WebGL2 fallback (use film/plate fallback instead). Headless path should
become runtime-neutral because of Deno's wind-down.

**S2. three.js `WebGPURenderer` + TSL.** Gains loaders, morph targets,
scene graph, a WebGL2 fallback for non-compute paths, and a community NPR
vocabulary. Costs: an officially still-experimental renderer with frequent
breaking releases; generated shaders; weaker headless testing;
compute-based techniques have no fallback anyway.

**S3. Raw WebGPU core with borrowed, isolated pieces.** Own renderer and
composite (S1), but build-time use of glTF Transform/meshoptimizer and, if
needed, a standalone splat or glTF reader. The runtime stays small and
verifiable; the tooling is not reinvented.

Babylon.js is the fallback choice if a full engine is wanted and three.js's
churn is judged worse than Babylon's size. Rust/wgpu is technically
attractive for testing but changes the project's language and contributor
base; Bevy's 7–20 MB payload rules it out for a PWA.

### 9.3 Cheap experiments, in the order they remove uncertainty

| # | Experiment | Decides | Effort |
|---|---|---|---|
| **E0** | **Paper first.** One artist, three subjects (sperm at the zona; a CS13 embryo; a 30-week fetus in the womb), each drawn by hand in two or three manners (ink + wash; pencil + hatching; brush dabs). Show to two or three practitioners. No software. | The target look, before any shader is written; whether L2's illustration budget is realistic | days |
| **E1** | **iPad reality check.** One page: a full-screen raymarch of two smooth-blended blobs dividing, plus a three-pass paper composite, at native and half resolution. Run 30 minutes on the oldest iPad likely in use and on an M-series one. Record frame time, temperature behaviour, memory with 2 and with 6 resident 128³/256³ volumes, and what happens on tab kill. | Whether SDF raymarching (L1/L3) is viable on the real devices; the resolution budget | 2–3 days |
| **E2** | **Coherence clip.** A 30-second slow zoom-and-morph rendered three ways: screen-fixed paper + object-anchored fractal turbulence; everything object-anchored; everything screen-fixed. With boil at 0, 4, 8 changes per second. View full-screen and through a video call. | The temporal-coherence recipe; whether boil reads as breath or as noise; tele-therapy survivability | 2 days on top of E1 |
| **E3** | **One stage from data.** Take one Carnegie-stage dataset whose licence allows it (or use it privately as reference only): extract surfaces, smooth, simplify; bake a 128³ and a 256³ SDF + ID volume; measure compressed sizes; render with the E1 composite. Then blend with the adjacent stage by SDF interpolation and by cross-fade. | Mesh vs volume at organ scale; 128³ sufficiency; whether inter-stage SDF blending is growth or ghosting; offline size budget | 3–4 days |
| **E4** | **Headless parity.** The E1 composite as a pure function `(device, time) → pixels`, run under Deno, under Node + Dawn (`webgpu` package) and in Chrome; compare readbacks. | The post-Deno verification path; how implementation-dependent the look is | 1 day |
| **E5** | **TSL spike.** Rebuild the E1 composite in three.js TSL; load one glTF with morph targets; try the WebGL2 backend. Note everything that blocked or diverged. | S1 vs S2 with evidence instead of preference | 2 days |
| **E6** | **Timeline on paper.** Three paper/Figma timelines (piecewise chapters; focus + context; chapter list) with the real list of highlighted moments; walk five people through "go to implantation", "how long did that take?". | Timeline form; whether the warp is understood | 1–2 days |
| **E7** | **Opening scene and permissions.** Three treatments of the opening (sagittal line-and-wash; abstract; opt-in) reviewed with practitioners; in parallel an email to the de Bakker group about stylised derivatives, and a licence audit of `models/`. | Content default; which datasets may go beyond reference use | days of elapsed time, little work |

E0, E1 and E7 are independent and can start at once. E0 and E1 together
decide between L1/L3 and L2; E3 and E5 decide the stack.

---

## 10. Gaps in this survey

- iPadOS 26 hardware compatibility list not checked.
- Safari WebGPU limits on specific iPads not found in a primary source;
  memory figures are anecdotal.
- three.js r187 release notes and the manual's current wording on
  "experimental" not read directly. Babylon and PlayCanvas bundle sizes not
  measured.
- Deno/Cloudflare primary announcements not read; reported via The Register
  and others.
- Licences of several cited demo repositories not checked; marked inline.
- German youth-protection law and the Ofcom "not pornographic" example
  table not read.
- Classic papers and several precedent URLs are cited from memory ([M]).
- East Asian embryological illustration: no specific plates located.
- No recent (2025–2026) research paper on real-time temporally coherent
  stroke rendering was found; absence of evidence from one search.
- Dataset licences in `models/` not audited.
