# Invincible Knowledge Core — first connected-learning implementation

Decision already approved by the owner and the five-lens Council in conversation.
Contrarian: optional navigation, never interrupt the film. First Principles:
canonical entity IDs and relationships. Expansionist: reuse the same records and
view across subjects. Outsider: keep Back/Return to lesson and a searchable
directory. Executor: prove it with one chapter and one existing free lab.
Chairman: proceed incrementally without opening protected courses.

## What exists
- A dependency-free, source-backed public index in `learn/public/knowledge/core.mjs`.
  Entity IDs, aliases, types, summaries, sections and the evidence IDs travel
  together. Each directed relationship has a readable inverse and references.
  Missing sources, unknown endpoints, duplicate IDs and non-public/draft records
  fail closed. Search is local. This validation is not an authentication boundary;
  anything committed to the public repository can be read.
- Generic library and dialog in `learn/public/knowledge/view.mjs`, accepting a
  catalog and URL factory. Deep links support individual entities, browser Back
  and related concepts. A lesson dialog has its own breadcrumb/back stack.
- Public pilot: six mathematical concepts with OpenStax references. The Learn
  homepage links to Knowledge Library; four existing AptitudeLab topics open
  the same records in a dialog without navigating away or changing practice state.
  The pilot articles are English (the Hindi lesson button explicitly says English).
- History pilot (local/authorized legacy player only): nine original educational
  summaries with Britannica, Banglapedia, National Army Museum and Census of India
  references. Three chapter anchors link through stable scene IDs. The original
  saved Creator draft, media, audio, rendering and timing remain unchanged.
  During playback there is an Explore button; when paused, relevant entity chips
  appear in the frame. Opening pauses; closing leaves the original playhead
  paused so the viewer can choose to resume. Related records can be followed in
  the dialog without changing the playback location.

## Publication boundary
The official Learn home is https://invinciblelearn.web.app/. Publish the free
labs and Knowledge Library there. GitHub Pages only forwards the four old
Learn routes and still serves the independent astronomy players. Keep the
legacy route files under learn/forward/ free of lesson content. History and
Geography are reserved for secure access.
Do not stage the legacy history player or catalog, course audio, private drafts,
research notes, Council records, or account data. The legacy history pilot is
available in source for authorized/local review, not a deployed paid course.
The new public math library does not fetch Firebase or Creator media. A future
hosting/authorization design must be reviewed before publishing secured lessons.

## Further phases, not implemented by this change
1. Owner-only knowledge persistence: typed source, claim, concept, idea, decision,
   outcome and relationship records; verified Firebase paths and tested rules.
   Capture evidence and uncertainty separately from hypotheses. Public publishing
   should be an explicit review/approval operation, never automatic replication.
2. Research flow: retrieve relevant records first, investigate missing claims,
   store citations and contradictory evidence; do not treat AI generation as
   source verification. Markdown export/import with stable IDs.
3. Idea Lab: five independent proposals (Traditionalist, Theorist, Innovator,
   Pragmatist, Cross-domain), followed by the existing Council/Chairman. Save
   the user's chosen outcome, not an automatic decision. Reuse the existing
   ChatGPT Council; paid service/backend calls are not part of this pilot.
4. Creator annotation workflow: suggested entity links per actual narration beat
   using stable scene IDs and human approval, then publish approved references
   with the lesson. Current links are chapter-level, not precise artwork hitboxes.
5. Explore graph visualization, prerequisites, outcome feedback and additional
   subjects after a real learner uses the first pilot.

## Verification
`node --test tests/learn-knowledge.mjs tests/learn-pages.mjs` validates the
index, backlinks, aliases, chapter retiming, free-lab topic links and exact Pages
boundary. `node tests/learn-knowledge-browser.cjs` uses Playwright with an
isolated auth/media fixture to verify direct links, search, related exploration,
pause/return and a mobile viewport. It requires an installed Chromium.
The production account and media are deliberately not touched in that fixture.
