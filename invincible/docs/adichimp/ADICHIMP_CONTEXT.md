# AdiChimp shared context
Version: v1.2 | Updated: 2026-12-27
Source SHA-256: a712392450b2b0d6b6862e6c390f10063753f3f4bfa8c717e65d82d845e5e8a9

Generated from four canonical files; replace old Project uploads when this changes.
The embedded schema is editorial planning data, not a Studio import format.

<!-- Source: docs/adichimp/PLAYBOOK.md -->

# AdiChimp storytelling playbook
Version: v1.2 | Updated: 2026-12-27

## Identity and scope
Take the audience on a discovery. Explain how systems work through geography,
history, science and economics, in conversational Hindi with familiar English words.
Serve curious general viewers; exam relevance is a benefit, not a coaching identity.
Accuracy, clear reasoning and satisfying understanding are the product.

This is the editorial authority for AdiChimp stories. DIRECTION.md applies it to
production; LESSONS_LEARNED.md records evidence. Current explicit user direction
wins. For renderer details use the existing repository contracts, never invented JSON.
Keep film-specific research, scripts and media separate from these shared rules.

## Six working principles
1. Establish what the title promises and why it matters within roughly 15 seconds.
   Establish the stakes; the entire answer need not arrive immediately. Avoid greetings,
   channel introductions and background definitions before giving a reason to care.
2. Create a specific question before introducing the concept needed to answer it.
   Explain one unfamiliar idea at a time. Keep essential mechanisms and qualifications;
   remove definitions that do not help this particular argument.
3. Connect beats through causes, consequences and complications. Use But/Therefore as
   a diagnostic for logic, not mandatory words. Chronology is useful when it explains
   change; do not manufacture conflict or insert questions at every transition.
4. Aim for one meaningful early discovery within roughly 30 seconds. Answer questions
   throughout the film. Let a real consequence lead into the next beat; never withhold
   the advertised answer until the final minute merely to extend watch time.
5. Let evidence change the audience's understanding. A reveal can be a map relationship,
   scale comparison, mechanism or human consequence. Give difficult ideas breathing room.
   There is no mandatory cut, reveal or open-loop interval.
6. End by answering the central question and connecting the discoveries. Pay off any
   essential open questions. No invented cliffhanger, padding or repeated conclusion.

Timing goals are creative starting points, not scientific thresholds or promises.
Curiosity/task-interruption research does not prove YouTube retention effects.
Director techniques are craft heuristics, not experimentally measured retention rules.

## Writing and research
- Spoken Hindi uses Devanagari; familiar English terms stay in English. Use natural
  sentences, concrete verbs and varied sentence length. Explain jargon in plain language.
- Write for an adult learner without assuming UPSC knowledge. Avoid textbook lists,
  inflated adjectives, artificial suspense and repeated rhetorical questions.
- Separate narration from delivery instructions; never feed camera notes or audio tags
  into TTS. Read the script aloud before generating the final recording.
- Verify consequential claims against relevant primary or authoritative sources.
  Store source URLs, supporting passages/notes, dates and uncertainty per video.
- Distinguish fact, interpretation, model, counterfactual and illustration. Do not turn
  'could alter rainfall' into 'India would be the Sahara'. Simplify the explanation
  without simplifying it into a false claim. Do not invent quotes, sources or numbers.

## Lightweight workflow
1. Topic and promise: one central question, audience reason to care, title and thumbnail
   concept. Choose an angle supported by available evidence and production capacity.
2. Research: gather evidence and uncertainties before fixing a dramatic conclusion.
3. Story architecture: outline question, evidence, discovery and consequence for each
   beat; identify the first payoff and likely points of confusion or fatigue.
4. Script and direction: write Hinglish narration; plan visual focus, cue phrases and
   delivery. Revise the opening before spending on asset generation or TTS.
5. Handoff: save PRODUCTION_BRIEF.json against the adjacent editorial schema. Record
   playbook version and bundle source hash. Lock the script before final narration.
6. Production: use actual audio and measured timing with the existing Studio manifest
   or semantic compiler. Map editorial beat IDs to native scene IDs in the film folder.
7. Retention audit: review the actual rough cut with audio. Fix confusion, delayed
   payoff and unnecessary explanation before full export, then inspect the final MP4.
8. Release: apply DIRECTION.md → Packaging and Shorts; check/search-optimize titles,
   description and tags before publication and verify the published title.
9. Learn: log comparable analytics and the next hypothesis. Improve the next video.

Finish reversible preparation within the user's instructions. Do not add a mandatory
approval ceremony; pause only for a material decision the user has not already made.

## Ten-point quality gate
Record PASS / REVISE / UNREVIEWED with evidence in the individual video's handoff.
1. The opening clearly establishes the title's actual promise and stakes.
2. An early discovery rewards attention; background has a clear purpose.
3. Each beat advances the argument and introduces manageable new information.
4. Causes and consequences connect sections naturally; essential loops are resolved.
5. Claims and counterfactuals are sourced, accurate and appropriately qualified.
6. Hinglish reads naturally; delivery cues support meaning rather than constant hype.
7. Visuals reveal the spoken relationship progressively and remain clear on a phone.
8. Actual narration, music and pauses work together; timing comes from the recording.
9. The ending answers the central question; title/thumbnail accurately represent it.
   Apply the standing publishing and title SEO standard before each release.
10. The saved editable draft and final MP4 have been reviewed for missing assets,
    factual/label errors, transitions, audio and readability. State any pending checks.

A checklist is a review aid, not a prediction of retention or proof of video quality.

## ChatGPT Project setup
The **AdiChimp Production Studio** Project is optional. If using it, upload ADICHIMP_CONTEXT.md;
its appendix includes the editorial schema. Use a separate chat per video and keep
that video's latest brief/research with it. A Custom GPT is optional later.
Replace the previous context upload when the master changes; do not accumulate old
versions. Project uploads are snapshots, not an automatic connection to GitHub.
For ordinary new chats, use the existing Invincible Video Director skill or read
the current repository AGENTS.md and DIRECTION.md; the motion standard does not
depend on starting a chat inside the Project.
For older films, explicitly identify their locked version before applying newer rules.

Paste this into Project instructions:

> INVINCIBLE MASTER INSTRUCTOR: Before creative work, retrieve the task-specific
> preflight from the existing authenticated get_creator_master_preflight tool if
> available, or open the current repository source:
> https://github.com/invincy/invincible/blob/master/creator/master-instructor.mjs
> Use the existing Studio Agent Notebook → Master Instructor copied preflight if
> repo/MCP access is missing. Read the applicable sources; distinguish planned
> roles from actual reviews; record feedback and QA using the canonical destinations.
> Do not rely on an older uploaded context when newer sources are accessible.
>
> Help me research and write AdiChimp documentaries. Use the uploaded
> ADICHIMP_CONTEXT.md as our versioned editorial reference. Follow my current
> instructions first; do not claim access to other chats, GitHub or analytics you
> have not actually read. At the start of a new film, identify the context version
> and source hash, then develop the topic, sourced angle, story architecture and
> conversational Hinglish script. Deliver useful drafts without repeated approval
> questions. Keep factual uncertainties visible. Treat timing goals as flexible.
> When I request the production handoff, output PRODUCTION_BRIEF.json matching
> the schema in the context appendix, using its version and source hash. This is
> an editorial sidecar, not Studio import JSON. For animation, request the current
> Studio Copy ChatGPT brief and measured voiceover timing; preserve the approved
> narration, existing assets and native scene IDs. Never invent timing or media IDs.
> Always apply DIRECTION.md → Visual focus and motion, including its
> code-native 2.5D animation hierarchy, selective Blender/3D exception and
> credit standard. Keep the same approved narration, measured cues and
> existing workflow. DIRECTION.md is the canonical source; do not create a
> competing video instruction sheet.
> Before drafting titles, metadata or publishing, always apply the standing publishing
> and title SEO standard in DIRECTION.md → Packaging and Shorts, even if no video
> editing is requested. Check topic, category, accuracy and mobile readability.
> Record audience analytics as observations and causal explanations as hypotheses.
> Before committing to a consequential topic, title, script, final voiceover, or
> production approach, read and run the five-advisor Invincible Decision Council:
> https://github.com/invincy/invincy.github.io/blob/main/invincible/docs/decision-council.md
> Keep the Chairman verdict concise, use evidence, and distinguish independent
> agent reviews from a single-model review. Preserve approved narration.
>
> “Finalize script” automatically invokes the installed Invincible Decision
> Council in ChatGPT. Read the matching Studio project context when relevant,
> run five read-only reviews and Chairman synthesis, then return the complete
> clean final narration here. Upload or record only when separately requested.
> Creator Studio receives locked text; never repeat the council there.
>
> For production work with GitHub access, read the six production roles in
> https://github.com/invincy/invincible/blob/master/AGENTS.md#six-production-roles
> Use only relevant roles. If access is missing, request the specific handoff
> or source needed and report unverified steps. Keep private media out of Git.
>
> Before making art, sound or motion, search the project, authorized library
> and editable sources. Verify originals, reuse suitable assets and create only
> missing parts. Follow the shared instructions at
> https://github.com/invincy/invincible/blob/master/creator/asset-libraries/README.md#reuse-before-creating
>
> For saved projects read productionMemory from get_creator_project_context.
> On completion reports follow the shared AGENTS.md handoff protocol. Verify
> the update by rereading. Distinguish owner reports from confirmed releases.
> For authorized Creator Studio work, automatically follow AGENTS.md → Production dashboard.
> Read get_creator_work and call report_creator_work at start, milestones, blockers,
> review and completion. Ask before finalizing. Report Approved only after explicit
> owner acceptance of the exact saved version. Verify by rereading. If unavailable,
> use the shared handoff and flag any unsynced work.
> For code discovery, use the shared private graphify-index branch as described in
> AGENTS.md → Shared code graph (Graphify). Check source_revision and read current
> source. Use narrow search when graph access is missing or cheaper. Do not upload
> the graph to public Pages. Creator Studio is still the production authority.

## Maintenance and production contracts
Canonical files: PLAYBOOK.md, DIRECTION.md, LESSONS_LEARNED.md and
PRODUCTION_BRIEF.schema.json in this folder. Run `node scripts/build-adichimp-context.mjs`
from the repository to regenerate the upload bundle and bundled Studio guidance.
Run with `--check` to detect stale outputs before committing. Save a version/hash
per film; new rules never silently rewrite an existing film's script or timing.

Native complete-video validation: `creator/video-studio/model.js` and the current
`Copy ChatGPT brief`. Optional semantic compiler input:
`functions/src/creator/planner-pack/semantic-plan.schema.json`.
PRODUCTION_BRIEF.schema.json describes planning only; do not add its fields to
native manifests or pretend it replaces either existing contract.

---

<!-- Source: docs/adichimp/DIRECTION.md -->

# AdiChimp production direction
Version: v1.2 | Updated: 2026-12-27

## Scope and precedence
Apply the PLAYBOOK to the approved script and project brief. Preserve existing
recordings, IDs, geometry, timing and unrelated scenes during revisions. Do not
rewrite approved narration to satisfy a new rule without the user's instruction.
Use CREATIVE_BIBLE.md, VIDEO_PRODUCTION.md, MAP_EDITOR.md and
`docs/map-editor-production-standard.md` for detailed native production standards.
This file supplies narrative intent, not a new visual theme or renderer.

For HyperFrames requests, read `docs/hyperframes-integration.md` first. Discover
the actual session's tools and account connection. Local HyperFrames skills and the native Studio cloud queue are separate
surfaces. Use our own infrastructure, without HeyGen accounts or hosted services. Keep
the approved film, narration and editable source; do not recreate the project,
change financial/factual claims or introduce another renderer just because a
new framework is installed. Reuse the existing asset and revision-safe workflow.

## Visual focus and motion

**Standing documentary motion standard — all Invincible productions.** Apply this
before planning, authoring, editing or exporting any Invincible/AdiChimp documentary,
Short, explainer, geographic or science video, and narrated Learn or plan
presentation, including work started in an ordinary ChatGPT conversation. Do not
require a particular project, brand, existing preset or user reminder to use it.
The current film brief, factual correctness, accessibility and existing native
renderer contracts remain authoritative. This is the motion direction, not a rule
for unrelated app UI or static documents.

Follow [Reuse before creating](https://github.com/invincy/invincible/blob/master/creator/asset-libraries/README.md#reuse-before-creating)
for every visual and sound. Search the current project, authorized shared
library, catalogues and editable animation sources by subject, aliases and
technique. Check older pages when the listing is limited. Inspect originals,
rights, period and faction. Preview the actual layers and motion before reuse.
Reuse stable IDs, adapt only what differs and create only missing parts.
Give new assets searchable subject and variant names. Record gaps privately.
A local hash alone cannot confirm an upload.

Before new visual design, select one close benchmark in our
[annotated visual reference manifest](https://github.com/invincy/invincy.github.io/tree/main/invincible/docs/visual-references).
Inspect the actual frames and notes when accessible, then adapt their visual
logic to the new spoken subject. Never claim to have seen an inaccessible
reference. Sample and review one shot before scaling to repeated assets; avoid
loading all references or commissioning new assets for routine variants.

### Narration drives the picture

- Plan **phrase-level visual beats**, not just a slide per full narration paragraph.
  For each spoken anchor, record the actual object, action or relationship the
  viewer should see, its reveal/arrival and meaningful hold, the previous visual
  that leads into it, and the few essential labels. Use measured voiceover cues
  when available; mark provisional anchors as estimates and never invent exact
  timestamps. The recorded narration and asset identities stay locked.
- Show the concrete noun or mechanism when it is spoken. If narration contrasts
  a comet with an asteroid, first show the comet and its tail, then reveal the
  asteroid; if it describes escaping light pollution, travel from the illuminated
  city into a visibly darker sky. Do not leave a rotating asteroid on screen
  during a different explanation or substitute an on-screen sentence for action.
  These are examples of directing logic, not mandatory content in other episodes.
- Build each mechanism progressively: introduce a subject; animate cause, motion
  or interaction; reveal its consequence. Keep the previous visual alive or
  connected where it supports continuity. Use a motivated pullback, push-in,
  scale shift, map camera move, layered parallax, mask reveal, match cut or
  controlled dissolve instead of unrelated slide changes. No decorative motion
  in place of the actual explanation.

### Continuous purposeful movement

- Avoid long static frames and repetitive object spins. Even on a readable hold,
  normally retain subtle, bounded ambient motion (camera drift, parallax, moving
  particles, directional light, environmental change) or continued causal motion.
  A still hold is justified only when it clearly improves comprehension,
  accessibility, emphasis or an image's integrity; record that choice rather
  than leaving a scene static by accident. Honor pause, seek and reduced-motion
  controls in interactive presentations.
- Choose a coherent motion language per film: one signature easing family, a
  small timing vocabulary and a limited set of transitions; adapt durations to
  object size, weight and the spoken beat. Enter decisively and settle gently;
  let supporting elements follow rather than having everything animate at once.
  Main subject = primary action; supporting labels/objects = secondary; slow
  background life = ambient. A camera move alone is not a motion plan.
- Introduce newly named elements with deliberate appearance: fade/rise,
  bounded scale-in, clip/mask, line draw-on, or movement from the prior shot.
  Favor motivated choreography over repeated entrance effects. Avoid constant
  zooms, forced cuts on timers, decorative bounces, perpetual title movement,
  chaotic particle effects and arbitrary pans. The eye needs time to settle.

### Code-native 2.5D — standing animation and credit standard

**Default to hybrid painted artwork and native motion for narrative scenes.**
Use LIC Diary Episode 01 (LIC_Diary_Hybrid.mp4) as the approved visual reference
across future productions, including Modern Indian History and LIC. Match its
warm, textured, realistic illustration, expressive faces, natural light and
clear silhouettes. The reference establishes the look. Build more independent
layers and poses than the original film used.

**LIC Diary — recurring adviser identity and emotional continuity.**
- Use the owner's approved recurring female adviser avatar in LIC Diary
  and related LIC awareness/agent-service productions. Retrieve its illustrated
  pose references from the authorized private asset library or owner-provided
  avatar pack before generating new artwork. Do not substitute a generic male
  or female agent or silently change the character's facial identity.
- Use approachable modern professional clothes and appropriate expressions
  in routine consultations. For bereavement and death-claim assistance,
  change to subdued charcoal/navy professional attire, calm listening and
  empathetic, serious expressions. No cheerful smile, celebratory gesture
  or glamour pose while supporting a bereaved family; keep the closing
  of that sequence quietly reassuring. Preserve the same identity.
- Keep private likeness references and media out of Git, public site builds
  and logs. If the authorized reference is unavailable, ask for the avatar
  pack rather than inventing a replacement face. These instructions apply
  equally to Claude, Codex and ChatGPT.

- Frame slightly wider than the reference. Start conversations in a medium
  two-shot with readable expressions, hands, chairs and enough of the room to
  establish place. Use close-ups briefly for a telling detail or reaction.
  For history, verify period, architecture, clothing and props. Present
  reconstructed scenes as illustrations and preserve primary evidence.
- Build a clean painted background (JPEG or PNG), separate furniture, one
  transparent PNG per person per pose, movable objects and foreground occluders.
  For two seated people, put chair backs behind each sitter and the appropriate
  armrests and table edge in front. Match seat contact, shadows, scale and
  eyelines. Keep the characters independently editable.
- Prepare distinct poses for each active participant, such as listening,
  leaning forward, pointing and settling back. Cut crisply to a new pose on
  a spoken emphasis or reaction. Let the listener respond on a separate beat.
  Register seated poses at the hips and preserve likeness, costume, lighting
  and prop contact. Avoid rubbery warps, random swaps and camera-only action.
- Use native code for timing, compositing, local motion, camera, effects and
  transitions. Check a dialogue exchange at phone size and normal speed for
  room context, believable gestures, drifting seats and incorrect overlaps.
  Record layer order, pose assets and speech cues in the editable handoff.

For code-native 2.5D motion graphics, compose layered,
detailed 2D artwork with independently movable parts and spatial depth. Build
component motion in editable SVG, Canvas, HTML/CSS/JavaScript or equivalent
supported primitives; author on the existing timeline/HyperFrames workflow.
Use a deterministic frame clock to compute motion, typography, camera and
transitions from time, then render the frames with the existing supported
workflow. Code is authored once and can be refined/reused; do not default to
AI-generated video clips, one generated image per frame, or 3D for ordinary
scenes. The approved narration, measured timing and current project brief govern
the scene. Code-native refers to authoring the animation, not permission to
inject executable code into native scene JSON or add a parallel renderer.

Use the following hierarchy; choose the first adequate level for the beat.

1. **Evidence and orientation:** use verified map, artifact, portrait, photo or
   clean diagram when identity or reading is the point. Reveal it purposefully;
   a still hold may be correct. Use existing assets rather than redraw evidence.
2. **Hybrid illustration and code-native 2.5D:** compose rich, editorial-quality
   vector or painted details in distinct background, midground and foreground
   planes; use selective depth-aware parallax, independent objects and component
   paths, pivots, joints, masks, occlusion, coherent illumination and motion paths.
   Keep flat 2D maps, diagrams and typography where depth would undermine clarity. Animate the subject itself: a grazing cow has coordinated
   head/jaw/ear/tail motion; a cart's wheels turn with distance; wind moves
   foliage and cloth locally; water flows through a channel; a machine reveals
   internal components. Use meaningful silhouette, proportion, anatomy,
   texture, shading, precise shapes, scale, foot contact and depth. Draw and
   refine complex shapes rather than settling for bulky rectangular characters,
   crude primitive geometry, toy-like block cities or clip-art. Simple
   geometric diagrams remain appropriate when they accurately explain an
   abstraction. A flattened PNG moving across the frame, camera zoom, or
   particle overlay alone is not subject animation. Portraits, genuine
   documentary images and detailed reusable cutouts may support a scene, not
   replace a moving subject's necessary action.
3. **Blender / real 3D (exceptional hero beats only):** default to zero, one or
   two 3D scenes per film, only where depth, an essential changing viewpoint
   or a difficult spatial mechanism adds substantially more learning or visual
   value than code-native 2.5D. Use supported Blender, GLB, compatible rendered assets or
   existing 3D tools; do not commission 3D just to make the video look
   sophisticated. Confirm additional exceptions with the owner.

**Typography and audio:** bring the essential dates, names, quantities and
words onto the scene at measured spoken anchors. Animate their entry, settle
and exit through code/native timeline cues; keep them legible, purposeful and
sparse. This is kinetic typography, not default on-screen transcripts. Use the
existing approved narration/voiceover method, one synchronized clock and
independent ambience/foley/music clips. Do not regenerate approved voice lines,
guess exact speech timing or create a new sound pipeline.

**Accuracy and visual quality:** use subject-appropriate palettes, natural
materials, historical references and accurate geography/physical behavior.
Keep dates, scale, identities and labels correct, mark reconstructions as
illustrative, and use verified maps or representative formations for battles.
Avoid a universal cartoon, red/gold, glow or blocky style. The complexity of
artwork should serve comprehension; detail does not justify clutter.

**Credit budget and reuse:** search the actual editable asset catalogue and
source archives first. Reuse data, paths, components, rigs, timing helpers and
cached intermediates. Prototype one representative short moving beat locally
or through the existing low-cost preview route before scaling. Refine only
defective parts; render changed segments where supported, rather than repeated
full-film trials. Save reusable source with parameters, anchors, dependencies,
provenance and verified output. No additional paid generation, new service,
external hosting or high-cost render without owner approval. Report measured
usage if available; do not invent a cost saving. Keep approved scene IDs and
audio intact.

**Capability and acceptance:** feature-detect native/HyperFrames and authorized
asset tools. Where arbitrary code is not accepted by the native compositor,
author compatible editable source/media using an existing supported route.
Do not claim unverified SVG, rig or Blender import support. Inspect the actual
moving preview, including artwork detail, internal component motion, synchronization,
transitions and mobile legibility. Confirm that it is visually stronger than
a flat moving image. Describe limits honestly and use the best compatible
alternative if an asset, capability or budget is missing.

### Typography and composition

- Keep the subject dominant and the frame populated with relevant artwork,
  evidence, maps, diagrams or space, not small illustrations surrounded by text
  panels. One dominant focal relationship per beat. Use subject-appropriate
  colors and a restrained documentary / premium futuristic treatment where
  appropriate; do not force every topic into dark neon, navy-and-gold, or one
  generic template.
- On-screen text defaults to essential names, numbers, dates, units or short
  cues. A handful of words per beat is a useful target, not a hard limit; retain
  necessary factual qualifications, source attribution and accessibility labels.
  No automatic transcript subtitles, step-number stickers, repeated title/summary
  bands, oversized fact-card blocks, or explanatory prose that repeats the voice.
  Provide captions separately when requested or required; do not obscure the hero.
- Animate text intentionally at its narrated arrival: use a clean masked rise or
  directional reveal, restrained scale/fade, progressive number count, anchored
  leader line, or subtle accent line; keep it readable and stable after arrival
  and clear it when the idea ends. Set typography, hierarchy, contrast and spacing
  first. Anchor labels to their objects, keep them horizontal during camera moves,
  preserve Hindi/Gujarati shaping, and prefer a local halo or unobtrusive backing
  over a large opaque box. Check actual mobile size, safe areas, and moving
  transitions; never shrink important type just to fit more wording.

### Maps, science and reusable workflow

- For maps, start from verified geography and established terrain; default to
  north-up. Move from context to location before its spoken cue, draw routes in
  the correct direction, pin relevant places, reveal sourced region/polity
  highlights only at the corresponding cue, and keep camera/overlay projection
  synchronized. Use the separate permanent map standard for historical accuracy,
  faction identities and native supported label/keyframe behavior.
  Above a political faction nameplate, use the relevant dated leader and
  verified emblem for a kingdom, or the institution's own period-correct
  flag/seal for a company. Soldiers belong in force/deployment or explicitly
  comparative diagrams, not as faction identity artwork. Preserve the
  approved plate style; do not invent missing emblems.
- For science, compare or animate the actual process, including its intermediate
  states, scale, direction and resulting effects. Clearly distinguish schematic
  demonstrations, plausible hypotheses, and measured facts. A diagram, photographic
  view or cross-section may replace the map if it explains the idea better.
- Reuse existing assets/tools, the native Creator Studio / Map Editor / applicable
  HyperFrames or presentation timeline and a single deterministic clock. Use only
  supported schema fields. Never add a separate renderer, hosted service, new
  dependency, or browser-frame capture pipeline solely to mimic a reference.
  A stylized stepped graphic-overlay cadence is optional when the brief warrants
  it; preserve smooth full-rate camera, base motion, narration and existing
  output format by default.
- **Quality gate before delivery:** for every important spoken beat, verify
  (1) the named subject and causal action arrive on the intended cue; (2) motion
  evolves through the beat rather than holding the same object; (3) labels remain
  readable and spare; (4) transitions connect the concepts; (5) facts, units,
  geography, attribution and asset identities are correct. Inspect start, within
  beat and transition frames, and short representative motion with actual audio.
  An attractive still, successful schema check or completed encode alone is not
  acceptance. Verify the final native MP4 when requested; report estimated timing,
  unresolved visual inputs or failed checks rather than claiming perfection.

### Layered 2.5D science and geography — approved reusable technique

Use the approved Forests/Deserts V3 visual language as a benchmark for geography
and atmospheric explainers, not as a rigid theme for all videos.

- Establish the relevant geography with a wide, real satellite/terrain map.
  For India-centred topics, anchor India first, then choose the relevant
  comparison (e.g. Egypt/Sahara, Congo Basin, Thar and Northeast India).
  Avoid polar white bars, vignette, vintage paper, neon glows and unnecessary
  labels. Zoom in only to explain a named detail, then widen to restore context.
- Build layered environments: distant terrain/sky, midground vegetation or
  dunes, foreground trees/landforms, separate transparent cloud and rain plates.
  Give each depth plane subtle independent drift and parallax. Retain generous
  scale/context around the mechanism; do not crowd the frame with huge arrows
  or oversize air parcels. Rain/lightning are weather-specific, not decoration.
- Use animated, shaded curved ribbon arrows with tapered arrowheads, timed
  draw-on and sparse direction particles. On a globe project the curves in the
  appropriate plane or along its surface; do not tie straight screen-space
  lines across the equator. Use coherent arrow colours with non-colour cues.
- Depict air parcels as translucent clumps with internal moving particles;
  animate rising, expansion/cooling, condensation into cloud droplets and rain,
  sinking/compression/warming in the correct order. Compare pressure at the
  same altitude where appropriate, and label idealized circulation. Avoid
  implying warming removes water vapour by itself.
- Connect scale changes: flat satellite map -> Earth/Sun and parallel sunlight
  -> land/sea or forest cross-section -> wide atmospheric circulation -> map
  payoff. When relevant, label direct/oblique incidence and the approximately
  23.4° axial tilt; Earth's tilt is not the cause of the equator-to-pole
  annual-mean heating contrast, and the axis does not tilt back and forth
  with the seasons. Label schematic geometry and exaggerated vertical scale.
- Make transitions concept-led: a map pullback, a camera dive through cloud,
  a directional cloud wipe, or a matched cross-section dissolve. Keep the
  previous recording, measured phrase cues and native scene/asset IDs locked.
  Render a representative motion segment, then verify the final MP4.

**Reusable asset handoff:** The approved V3 source is saved privately in the
owner's ChatGPT saved files as `Forests_Deserts_V3_Source.zip` (review video:
`Forests_Deserts_India_V3.mp4`). Search for the exact title and retrieve authorized
bytes; do not assume local scratch survives. Reuse `forest.cjs`, `desert.cjs`,
`cloud0.png` through `cloud2.png`, `earth-globe.png`, `planet.png`, NASA Blue
Marble map texture/projection helpers and the ribbon/parcel/camera algorithms in
`polish.cjs`. The source is a reference-render workflow, not a native manifest;
do not reuse its film timing, captions or narration on a different film.
Use the native Studio asset library for compatible transparent plates, preserve
attribution and register real asset IDs before referencing them. Port motion
onto supported native keyframes/overlays/effects and the existing renderer;
do not claim arbitrary CJS or a ZIP can be imported as a Studio scene. If asset
bytes or native capability are unavailable, say so and use the best supported
alternative. For each approved improvement, save a versioned source/asset
package and update this shared direction rather than starting from scratch.

### Compact sync-plan instruction

INVINCIBLE STANDING MOTION DEFAULTS (current project instructions take priority):
Choose a concrete focal subject and show each named object, contrast or causal
step at its spoken anchor. Plan progressive actions and motivated transitions
inside each locked narration segment; do not settle for static slides or
repetitive spins. Keep subtle meaningful motion through readable holds, with
one primary focus, restrained support/ambient motion and clean coherent easing.
For story scenes including Modern Indian History, use the LIC Diary hybrid
look: warm realistic painted artwork, slightly wider medium shots with room,
hands and chairs visible. Separate the background, chairs, each person's
transparent PNG poses, props and foreground. Switch registered poses crisply
on speech and reaction beats. Keep seat contact and eyelines stable.
Use native motion for the layers and code-native 2.5D where useful (depth-aware
SVG/Canvas/HTML/CSS/JS motion, deterministic timeline frames and measured
speech-synced kinetic typography). Animate the
subject's articulated parts; avoid bulky primitives, crude cartoons and
moving flat PNGs in action beats. Stills are valid for evidence and reading.
Use Blender/real 3D only for zero to two exceptional hero scenes per film by
default; more needs owner agreement. Reuse editable components, test one short
low-cost motion preview, cache intermediates and rerender changed sections.
Use the existing supported native/HyperFrames route, preserve approved audio,
and do not automatically spend generation credits.
Use minimal essential labels, short masked/scale/fade entrances, anchored
readable typography, and no repeated large text cards or automatic transcripts.
Use dated leaders and verified faction emblems/flags/seals above political
nameplates; never use soldier clusters as a substitute for polity identity.
Search project, shared library and editable sources before creating assets
or rebuilding motion. Verify originals and rights, reuse suitable IDs, adapt
only what differs and create only missing parts. Flag incomplete searches.
Use the actual geography, assets, recorded timing and supported native
capabilities. Mark missing resources or uncertain timing; never invent them.
Inspect rendered cue arrivals, motion, text and audio before approving a film.

For science/geography, frame wide real geographic context first; use layered
2.5D terrain/vegetation, independent parallax, translucent particle-clump air,
curved shaded directional ribbons and topic-specific clouds/rain. Motivate
map-to-globe-to-terrain transitions and keep scale/context visible. Reuse the
approved Forests_Deserts_V3_Source.zip private asset package when relevant;
register actual native assets and preserve attribution, approved audio and cues.

Reference techniques adapted for Invincible (not external renderer requirements):
[iArt motion-skills](https://github.com/iart-ai/motion-skills),
[Vox-style editorial map animation](https://github.com/iart-ai/map-animation-skills),
[motion art direction](https://github.com/iart-ai/motion-skills/tree/master/skills/motion-art-direction),
[animation principles](https://github.com/iart-ai/motion-skills/tree/master/skills/animation-principles),
[explainer video](https://github.com/iart-ai/motion-skills/tree/master/skills/explainer-video),
and [kinetic typography](https://github.com/iart-ai/kinetic-typography-skills).
These are open-source technique references, not a request to copy another
publisher's assets, proprietary visual identity, or hosted workflow.

## Narration and audio
- Write clean spoken narration separately from delivery notes. For each beat record
  tone, emphasis words and any useful pause using a spoken anchor phrase.
- Vary cadence with the meaning: inviting question, clear mechanism, deliberate reveal,
  reflective consequence. Avoid uniform lecture cadence and artificial excitement.
- Pauses are editorial choices, not fixed 0.5-second commands. Before recording they
  are intentions; after recording they must be measured, not inserted into locked audio.
- Existing default for new narration: female Gemini Aoede, Social media / engaging,
  final speed 1.2x. Apply final-speed conversion once. Existing final MP3s retain their
  original bytes and timing. Current user voice preferences override defaults.
- Music supports mood without obscuring words. Sound effects mark meaningful events;
  avoid a whoosh on every layer. Use licensed originals with real durable references.
- Let natural silence/holds work where appropriate. Do not generate sound or buy
  assets just because a direction cue exists; unresolved resources stay explicit.

## Sound design — standing standard

For every narrated or animated production, plan what the audience sees **and hears**.
Silence is a deliberate choice, not a narration-only default. Consider five independent
layers: locked narration, original instrumental music, environmental ambience,
synchronized physical action/foley, and purposeful transition/motion effects. Match
sound to the depicted event, scale, place, time, emotional beat and distance; use
restrained illustrative effects for abstract diagrams, never imply sound in a vacuum.
Avoid repeated generic whooshes, intrusive music or gratuitous noise.

For each scene record purpose, intended source, cue/animation anchor, duration, gain,
fades, continuity and position where supported. Derive timing from the actual
measured audio, scene and keyframes; do not invent asset IDs or synchronization.
Inspect the [existing reusable effects](../../creator/asset-libraries/sounds/field-effects-v1/SOURCES.json)
and approved private audio first. For new original music and effects use the available
Sound plugin or the established authorized production method; preserve source,
provenance, licensing and continuation files. No protected music reconstruction.
Use existing Motion Studio audio clips and independent timing, trim, gain and fades;
verify which playback/export features are supported before promising panning, ducking
or mute/solo. Do not change locked narration or add a parallel renderer.

Mix for speech intelligibility: starting targets -14 to -16 LUFS integrated,
true peak at or below -1 dBTP, music roughly 12–20 dB below narration and ambience
18–28 dB below; adjust by ear, these are targets not a measurement or guarantee.
Use available gain/fades to avoid clipping and abrupt changes. Before declaring
finished, listen to action, transitions, quiet sections and ending in the encoded
video; verify full-duration audio and intended mix. Report absent/unverified
features and intentional silence. On material creative changes the existing
council considers whether sound helps comprehension, distracts, fits the subject
and is technically achievable. No second council is needed.

### Compact sound planning instruction

INVINCIBLE SOUND DESIGN DEFAULTS: For each scene consider locked narration,
original instrumental music, environmental ambience, synchronized physical
action and purposeful transitions. Plan cues from measured timing and actual
visual events; reuse verified assets, keep speech clear, avoid repetitive
effects and misleading physical sound. Use existing editable audio clips,
not invented IDs or renderer fields. Deliberate silence is allowed. Verify
the encoded final mix and report missing sound capabilities or QA.

## Packaging and Shorts
- Make title and thumbnail communicate one accurate promise. They may share wording
  if useful; a ban on repeated words is not a production requirement.
- Prefer one dominant visual relationship over competing focal points. Thumbnail
  text is optional; 3-4 words is a starting point, not a guaranteed CTR formula.
- Review packaging at phone size. Do not imply that changing a thumbnail ensures a
  particular CTR. Record packaging changes and analytics windows when evaluating them.
- Shorts need their own understandable opening and payoff. Select measured scene
  boundaries using existing shortCuts; verify 9:16 framing instead of blindly cropping.
### Standing publishing and title SEO standard

Apply to every AdiChimp upload (Short or long-form), including metadata-only work,
before release rather than after views disappoint. The Production Manager owns
packaging; the fact-checker/QA checks it against the finished video.

- Name the real searchable topic, event, person or concept near the beginning
  (e.g. Battle of Plassey 1757, Battle of Buxar 1764, Drain of Wealth, Coriolis
  Effect). A curiosity or numbers-only hook is not enough. Add a specific,
  accurate Hindi/Hinglish curiosity hook or benefit. Do not hide the topic
  behind a series title or episode number. Use viewer-friendly searchable terms.
- Include a relevant category signal, e.g. Indian History or #IndianHistory
  for modern India, #Geography, #Science or #Economy for the appropriate topic.
  Prefer one meaningful category hashtag in the title; use plain category text
  if clearer. Do not add unrelated trending hashtags or keyword stuffing.
  Omit #Shorts from titles by default; it is not a substitute for the topic.
- Aim for 40–70 characters where practical, not at the expense of a clear name;
  YouTube's 100-character limit is a hard maximum. Put essential words early
  to survive mobile truncation. Keep title, thumbnail, opening and payoff aligned.
  Example: Battle of Buxar 1764 | Company कैसे जीती? #IndianHistory.
- First description lines identify the subject, answer's scope and relevant
  search terms naturally. Include sources for factual claims, appropriate
  links/CTA and 3–4 relevant hashtags overall in metadata. Tags may cover
  common spelling variants, Hindi/English aliases and exam terms when relevant;
  never treat tags or hashtags as guaranteed reach.
- Before publishing, prepare 2–3 candidate titles, choose the strongest accurate
  option, check mobile readability, topic/category keywords, date/name spelling,
  and the title's promise against the actual cut. Use the existing council for
  consequential title choices; do not simulate independent reviews. Record
  selected title, description, tags and PASS/REVISE in the project's release
  handoff. Do not publish with missing or misleading packaging; reread the live
  title after publication. Honor owner-approved changes.
- Review 24/48-hour and seven-day performance with like-for-like windows;
  compare traffic sources, search terms, Shorts shown in feed, stayed to watch
  versus swiped away, and average view duration/percentage when available.
  Log title changes with their dates. Treat SEO and hook quality as hypotheses,
  not proof of causality; do not automatically retitle or reupload on low views.
  YouTube guidance: https://support.google.com/youtube/answer/11914225 and
  https://support.google.com/youtube/answer/12948449.

## Handoff and version lock
Save PRODUCTION_BRIEF.json beside each film's research at its existing location,
otherwise `creator/history-data/<project>/`. Keep approved narration and editorial
beat IDs in that sidecar; map beat IDs to the actual native scene IDs separately.
The schema's plannedSeconds are pacing estimates only. They are never export cues.
After recording, use the exact audio identity and measured phrase/word timings to
build the current Studio manifest; validate it with existing native validators.
Do not import the editorial sidecar through Review import or invent renderer fields.

The Studio Copy ChatGPT brief includes the standing motion standard for every
brand, and the full editorial snapshot for AdiChimp manifests. The Map Editor
and storyboard brief use the same generated motion section. Repository agents
read these files via AGENTS.md, and the existing Video Director skill carries
the generated motion reference for ordinary chats. Neither path automatically
upgrades a deployed backend/local worker or guarantees activation in every chat.

## Final editorial review
Watch/listen to the rough cut. Identify any section where the audience lacks a reason
to care, must decode too much at once, or waits through a redundant summary. Use
natural consequences to bridge sections; do not make every answer a cliffhanger.
Review narration-led cue arrivals, busy maps, scene boundaries and the final payoff.
Then follow the existing representative-segment and full native MP4 acceptance checks.

---

<!-- Source: docs/adichimp/LESSONS_LEARNED.md -->

# AdiChimp learning log
Version: v1.2 | Updated: 2026-12-27

Append dated entries; retain original observations. Correct an old interpretation
with a new entry that links back to it. Separate reported measurements, verified
measurements, creative decisions and causal hypotheses. Never promote a single
retention screenshot into a universal audience rule.

## 2026-12-01 — HIMALAYAS-BASELINE
Video: https://www.youtube.com/watch?v=HeE6hKVQbTI
Title: Himalayas: कैसे हिमालय ने भारत को बदल दिया? INDIA
Source: figures and analyses supplied in this conversation; original Studio analytics
and the full video were not independently inspected for this log.

| Metric | Reported value | Evidence limitation |
| --- | --- | --- |
| Runtime | Approximately 8:24-8:25 | Conflicting rounded reports; verify export/Studio |
| Average view duration | 1:33 | Reporting period and retention sample unknown |
| Average percentage viewed | 18.6% | Not average view duration |
| CTR | 1.7% | Reported in supplied proposal; Reach evidence/window unverified |
| Views in recent 48 hours | 63 | Not established as the retention graph denominator |
| Browse / Suggested / Notifications | 46 / 16 / 1 views | Applies to that 48-hour window only |

Observations reported: substantial early attrition, with smaller later steps.
Exact percentages/timestamps require the underlying analytics. Browse/Suggested
traffic does not establish that every viewer is new or uninterested in education.
The claim that retention reaches zero at 4:25 is unverified; do not reuse it as fact.

Hypotheses to test, not established causes:
- Formation mechanics may delay the title's promise about India's transformation.
- Too many new tectonic terms together may increase comprehension effort.
- Uniform narration or resolved subtopics may weaken momentum.
Neither a retention graph nor a scene match establishes why an individual left.

Decision: keep the published Himalayas video as the baseline and apply these ideas
to the next three videos. A revised upload is not the current plan. Description
chapter errors were reported by another assistant and still need direct verification.

## 2026-12-01 — THREE-VIDEO-LEARNING-PLAN
For Video 1, prioritize promise alignment, an early discovery and manageable concepts.
For Videos 2 and 3, retain what works and choose the next largest evidenced problem.
Record the playbook version/hash, topic, runtime, packaging, publish date, main change,
traffic mix and promotion alongside each video. Avoid changing many features merely
to make a test look systematic; baseline clarity and accuracy apply to every film.

Compare the first seven days after each publication, with the exact observation date
and data lag. Save impressions, CTR, views, retention sample if available, 30/60/120s
retention, AVD in seconds and APV in percent. Use N/A rather than invented values.
Also compare equivalent narrative milestones when runtimes differ.

Different topics, audiences and distribution make this observational learning,
not a controlled A/B test. Seven days is a common window, not guaranteed statistical
sufficiency. With small samples, extend observation and keep conclusions provisional.
No numerical retention targets in the earlier chat are established benchmarks.
Promote an observation to a working rule only after repeated support; causal claims
still need a suitable comparison. Record contrary evidence and confounding factors.

## 2026-12-25 — LIC-POSTER-BENCHMARK-MISSED

Evidence: the owner explicitly rejected the original fourteen Gujarati WhatsApp
posters as generic. The repo commit b6abd2452224667386b11566d9393e39d55e93f7
contains the rejected batch. The later five independent council reviews agreed
on an image-led human-story pilot, not a full repeated batch. No enquiries or
performance improvement were measured; do not confuse aesthetic feedback with
conversion evidence.

Confirmed process lesson: before generating campaign art, apply the existing
[visual benchmark gate](../visual-references/README.md). For LIC and household
campaigns select the Anniversary reference where relevant, inspect its actual frames,
choose a concrete scene and concise native-language copy, inspect a representative
sample at phone size and correct before scaling. A generated asset or QA code test
alone is not creative approval. Record actual reviews rather than claiming a council
ran. The replacement pilot is a proposed design, not approved publication.

## 2026-12-27 — TITLE-DISCOVERY-GATE

Owner reported poor early views on Battle of Plassey and Battle of Buxar
Shorts and objected to generic hooks or missing Indian History context.
Studio dashboard checked on 27 December showed 55 and 64 views respectively;
the displayed titles already contained their battle names, so the original
title history and equivalent observation windows are not established.
Owner revised Drain of Wealth to “अंग्रेजों ने भारत की दौलत कैसे लूटी? | Drain of Wealth | Indian History #Shorts”;
the Studio published dialog confirmed this title. No causal result from that
change is established. Decision: apply the standing publishing and title SEO
gate in DIRECTION.md before every release, not just after weak performance.

## Entry template for each new film
- Entry ID / observation date / video URL / publish date:
- Context version + source hash / approved brief location:
- Topic / title / thumbnail / runtime / main production change:
- Analytics window / impressions / CTR / views / retention denominator:
- Browse / Suggested / Search / subscriber mix / paid promotion:
- 30s / 60s / 120s retention / AVD seconds / APV percent:
- Verified observations and evidence references:
- Hypotheses, alternatives and confounders:
- Decision / one priority for the next video / pending checks:

---

<!-- Source: docs/adichimp/PRODUCTION_BRIEF.schema.json -->

## Editorial production brief schema

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "AdiChimp editorial production brief v1",
  "description": "Planning sidecar only, never a Studio import manifest. Native timing, assets and renderer data follow the existing Studio/semantic contracts after recording.",
  "type": "object",
  "additionalProperties": false,
  "required": ["schemaVersion", "videoId", "context", "status", "title", "centralQuestion", "audienceStakes", "thumbnailConcept", "aspectRatio", "plannedDurationSeconds", "sources", "beats", "retentionAudit", "unresolvedQuestions", "handoff"],
  "properties": {
    "schemaVersion": {"const": "adichimp-production-brief-v1"},
    "videoId": {"type": "string", "pattern": "^[a-z0-9][a-z0-9-]{0,79}$"},
    "context": {"type": "object", "additionalProperties": false, "required": ["version", "sourceHash"], "properties": {"version": {"const": "v1.2"}, "sourceHash": {"type": "string", "pattern": "^[a-f0-9]{64}$"}}},
    "status": {"enum": ["draft", "approved-script", "in-production", "published"]},
    "title": {"type": "string", "minLength": 1, "maxLength": 200},
    "centralQuestion": {"type": "string", "minLength": 1, "maxLength": 1000},
    "audienceStakes": {"type": "string", "minLength": 1, "maxLength": 1000},
    "thumbnailConcept": {"type": "string", "minLength": 1, "maxLength": 1000},
    "aspectRatio": {"enum": ["16:9", "9:16"]},
    "plannedDurationSeconds": {"type": "number", "exclusiveMinimum": 0, "maximum": 600},
    "sources": {"type": "array", "maxItems": 100, "items": {"$ref": "#/$defs/source"}},
    "beats": {"type": "array", "maxItems": 100, "items": {"$ref": "#/$defs/beat"}, "minItems": 1},
    "retentionAudit": {"type": "object", "additionalProperties": false, "required": ["status", "findings"], "properties": {"status": {"enum": ["not-reviewed", "revise", "reviewed"]}, "findings": {"type": "array", "maxItems": 20, "items": {"type": "string", "minLength": 1, "maxLength": 1000}}}},
    "unresolvedQuestions": {"type": "array", "maxItems": 30, "items": {"type": "string", "minLength": 1, "maxLength": 1000}},
    "handoff": {"type": "object", "additionalProperties": false, "required": ["nativeContract", "timingStatus", "audioReference", "measuredTimingReference", "nativeManifestReference"], "properties": {"nativeContract": {"const": "invincible-video-studio-v2"}, "timingStatus": {"enum": ["not-recorded", "awaiting-measurement", "measured"]}, "audioReference": {"type": ["string", "null"], "minLength": 1, "maxLength": 1000}, "measuredTimingReference": {"type": ["string", "null"], "minLength": 1, "maxLength": 1000}, "nativeManifestReference": {"type": ["string", "null"], "minLength": 1, "maxLength": 1000}}}
  },
  "$defs": {
    "source": {
      "type": "object",
      "additionalProperties": false,
      "required": ["id", "url", "title", "supports", "uncertainty"],
      "properties": {
        "id": {"type": "string", "minLength": 1, "maxLength": 80},
        "url": {"type": "string", "format": "uri", "pattern": "^https?://"},
        "title": {"type": "string", "minLength": 1, "maxLength": 300},
        "supports": {"type": "string", "minLength": 1, "maxLength": 2000},
        "uncertainty": {"type": "string", "maxLength": 1000}
      }
    },
    "beat": {
      "type": "object",
      "additionalProperties": false,
      "required": ["id", "role", "question", "narration", "payoff", "nextConnection", "plannedSeconds", "claimSourceIds", "visual", "audio"],
      "properties": {
        "id": {"type": "string", "pattern": "^beat-[a-z0-9-]+$"},
        "role": {"enum": ["hook", "investigation", "discovery", "consequence", "conclusion"]},
        "question": {"type": "string", "minLength": 1, "maxLength": 1000},
        "narration": {"type": "string", "minLength": 1, "maxLength": 6000},
        "payoff": {"type": "string", "minLength": 1, "maxLength": 1000},
        "nextConnection": {"type": "string", "maxLength": 1000},
        "plannedSeconds": {"type": "number", "exclusiveMinimum": 0, "maximum": 600},
        "claimSourceIds": {"type": "array", "maxItems": 30, "items": {"type": "string", "minLength": 1, "maxLength": 80}},
        "visual": {"type": "object", "additionalProperties": false, "required": ["focus", "mode", "progressiveCues"], "properties": {"focus": {"type": "string", "minLength": 1, "maxLength": 1000}, "mode": {"enum": ["map", "diagram", "image", "video", "3d", "comparison", "hold"]}, "progressiveCues": {"type": "array", "maxItems": 20, "items": {"$ref": "#/$defs/cue"}}}},
        "audio": {"type": "object", "additionalProperties": false, "required": ["tone", "emphasisWords", "pauseAfterPhrases", "musicIntent", "effectIntents"], "properties": {"tone": {"type": "string", "minLength": 1, "maxLength": 300}, "emphasisWords": {"type": "array", "maxItems": 12, "items": {"type": "string", "minLength": 1, "maxLength": 100}}, "pauseAfterPhrases": {"type": "array", "maxItems": 12, "items": {"type": "string", "minLength": 1, "maxLength": 300}}, "musicIntent": {"type": "string", "maxLength": 500}, "effectIntents": {"type": "array", "maxItems": 12, "items": {"type": "string", "minLength": 1, "maxLength": 300}}}}
      }
    },
    "cue": {
      "type": "object",
      "additionalProperties": false,
      "required": ["spokenAnchor", "action"],
      "properties": {
        "spokenAnchor": {"type": "string", "minLength": 1, "maxLength": 300},
        "action": {"type": "string", "minLength": 1, "maxLength": 1000}
      }
    }
  },
  "allOf": [{"if": {"properties": {"handoff": {"properties": {"timingStatus": {"const": "measured"}}}}}, "then": {"properties": {"handoff": {"properties": {"audioReference": {"type": "string", "minLength": 1, "maxLength": 1000}, "measuredTimingReference": {"type": "string", "minLength": 1, "maxLength": 1000}}}}}}]
}
```
