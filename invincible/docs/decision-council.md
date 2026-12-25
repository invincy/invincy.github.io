# Invincible Decision Council
Version: 1.1 | 2026-12-22

## Purpose and scope

Challenge a proposed decision before committing time, money, code, creative assets, a final voiceover, or a publication. Apply to Invincible Learn, AdiChimp, Creator Studio, product design, business strategy, technical architecture, and any other consequential decision for the owner. Use a compact pass for routine reversible choices. Do not reopen already approved or unrelated work; review only material changes. This is an advisory workflow, not a replacement for the existing production standards, factual verification, security, user approval, or native project contracts.

## Master Instructor entry point

For material creative decisions use the task-based [Master Instructor](../creator/master-instructor.mjs) preflight to load applicable canonical standards, prior feedback and project context. It selects whether council review is required; only actual advisor responses count as independent review. Do not run a duplicate council.

## Inputs

Write a neutral brief: decision in one sentence; audience and desired outcome; proposal or draft; constraints (budget, time, assets, platform, approved narrative); relevant evidence, sources and uncertainties; what is already locked; options including doing nothing. Read current project data and the applicable production direction. Do not invent evidence, audience analytics, measurements, facts, or asset IDs. Consult current authoritative sources for high-stakes, scientific, changing or disputed claims as appropriate.

## Five independent advisors

Give every advisor the same brief and evidence, without showing them another advisor's first-pass conclusion. The owner has requested these five advisors for every meaningful decision and script finalization. Where subagents are available and permitted, delegate the five distinct read-only reviews, one role per agent, in batches if concurrency is limited; no need to ask again for ordinary read-only reviews. Otherwise use five clearly separated perspectives within the available model and honestly label the result a single-model council. No advisor publishes, spends money, changes files, generates final audio, or overrides the owner. Each should return 1–3 substantive observations, a concrete recommended change or reason to keep the proposal, the strongest evidence or assumption, and a verdict (proceed / revise / test / hold).

1. **The Contrarian — attack the idea.** Identify the strongest failure mode, missing requirement, hidden cost, factual error, weak logic, compliance risk or reason not to do it. Steelman the objection; don't manufacture objections for symmetry. Name the smallest mitigation.
2. **First Principles — rebuild from zero.** Identify the actual user problem or learning outcome, essential causal mechanism, non-negotiable facts and smallest valid solution or experiment. Remove unnecessary complexity; name what must remain true.
3. **The Expansionist — seek the bigger win.** Reuse existing assets, scope intelligently, identify compounding value, higher-leverage creative alternatives or an adjacent opportunity. Compare upside with extra effort and risk; don't recommend uncontrolled scope growth.
4. **The Outsider — fresh eyes.** Adopt the intended viewer/customer/student perspective without assuming expert context. Identify confusion, friction, unclear hook/benefit, credibility or accessibility issues. Distinguish a hypothesis about users from observed evidence.
5. **The Executor — make it real.** Propose the minimum feasible work sequence, dependencies, estimated effort/cost when supportable, measurable acceptance checks, blockers and next step. Do not promise capabilities or completion that have not been verified.

## Chairman (synthesis, not a sixth vote)

Compare points of agreement and material disagreements. Verify decision-critical factual claims independently; separate facts, estimates and hypotheses. Do not average opinions, vote by majority or agree simply because the owner likes the idea. Weigh evidence, downside, reversibility, user impact, cost and constraints. Choose one recommendation with the reason and trade-off; preserve worthwhile dissent. If evidence is missing, prefer a bounded test or a targeted question rather than false certainty. Respect explicit approvals and do not initiate irreversible, paid or out-of-scope actions merely because the council endorses them.

Return a concise decision brief:
- Decision and objective.
- Five advisor findings (one line each by default).
- Chairman's verdict: PROCEED / REVISE / TEST / HOLD.
- Concrete next action, acceptance condition, and any material unanswered question.
- Review mode: independent agents or single-model five-lens review; distinguish verified facts from hypotheses.

For major decisions add an optional comparison of alternatives, estimated effort and key risks; never pad routine work with repetitive analysis. The final recommendation is the assistant's synthesis, not a claim of five independent human experts.

## Automatic script finalization — in ChatGPT, before Creator Studio

Treat “finalize script,” “give me the final script,” “finalize voiceover,” “lock narration,” and equivalent requests as explicit triggers for the five-advisor review and Chairman synthesis. No additional magic phrase, manual plugin selection, second approval question for merely returning text, or separate paid Creator Studio AI review is needed.

1. **Prepare the current draft:** Use the exact latest draft and user corrections in this chat. Identify the topic, target viewer, intended duration and language, approved facts, sources, and locked choices. Default to conversational Hinglish for Invincible narration unless the user specifies another language; keep technical English terms natural. Never assume missing analytics.
2. **Read the Studio context only when relevant:** If a specific existing Creator Studio project is named or linked, use the Invincible Creator Connection / Video Director toolkit to read the authorized project context, script, instructions, existing asset catalogue and workflow status. Resolve only the matching project; read the profile when required by the toolkit. If it cannot be accessed, use the current chat's supplied context and disclose that limitation; ask only if missing facts block a sound script. For a new script with no saved project, do not create one or query unrelated projects just to review it. Use the applicable editorial and motion standards. The shared workflow guide and public reference are https://invincy.github.io/invincible/creator/video-workflow.html and https://github.com/invincy/invincy.github.io/blob/main/invincible/docs/decision-council.md.
3. **Review in ChatGPT:** Send the identical draft and brief to the five advisor roles independently. Ask each for specific phrases to preserve/correct, why, and the minimum meaningful changes. Where agents are available, do this through ChatGPT's read-only agent capability rather than a new external API or Firebase function; otherwise explicitly label a single-model five-lens review. Verify material factual claims with authoritative sources when needed. Never let reviewers write to Creator Studio.
4. **Chairman finalization:** Integrate justified changes, resolve conflicting suggestions, check factual accuracy, spoken flow, natural language, redundancy, hook, ending and the feasibility of explaining the concept visually. Return the complete clean final narration (not merely notes or an outline), followed by a brief five-advisor summary and Chairman verdict plus consequential changes or caveats. Keep citations, production notes and timing estimates outside the narration. If the user asks for only the script, run the review internally and deliver the clean script, keeping any essential factual caveat. If a critical fact is unresolved, flag HOLD and do not present that claim as final.
5. **Handoff:** ChatGPT owns drafting, evaluation and finalization. Creator Studio is the production workspace, not a second council. “Finalize script” authorizes delivering the final text here, not automatic upload, paid TTS, or publishing. When the owner asks to put it in Creator Studio, transfer the exact final text using the supported project workflow. Treat submitted wording as locked and never silently rewrite it. Reuse final audio when unchanged. Do not repeat council review for the exact already-reviewed script or a visual-only adjustment; review again only if a material wording or factual change is requested. No Firebase changes, new API keys, or extra paid council calls are needed for this workflow.

Follow AGENTS.md and the existing storyboard, documentary motion and native rendering standards.

- **Topic/outline:** challenge the central promise, audience fit, hook, factual basis and what can actually be demonstrated.
- **Draft voiceover:** review each beat before recording. Contrarian: challenge incorrect claims, contradictions, overclaims and unnecessary lines. First Principles: confirm causal order and prerequisites; retain key distinctions. Expansionist: choose the stronger analogy, reveal or reusable chapter only if it improves the lesson. Outsider: listen as a beginner, check natural Hinglish where requested, clarity, pacing and jargon. Executor: validate pronunciation, duration estimate versus target, voice/settings, visual feasibility and phrase-level cues. Estimates are not measured audio timings.
- **Chairman:** revise only justified changes, return the complete proposed final narration plus the concise council verdict and material caveats; treat “finalize script” as authorization to return the finished text, not to record. Never silently rewrite locked narration. Once recording is separately requested, generate the final MP3 once from accepted text; reuse original recordings on visual-only revisions. Preserve the project's actual selected voice and speed; do not double-speed or retime approved audio.
- **Before animation/export:** check that scenes teach the spoken concepts, transition purpose, truthful geography/physics, visual variety, typography, mobile safe zones, and native renderer/asset feasibility. Use measured voiceover timing when available, not guessed timecodes. Inspect representative motion and transitions with sound and verify the final rendered output when requested.
- **After publication:** distinguish actual analytics from hypotheses. Record only useful lessons and test one material change at a time.

## Example decision brief (illustrative, not a verified audience result)

Decision: replace a geographic cyclone opener with a globe animation.
- Contrarian: the globe delays identification of India and Australia.
- First Principles: the viewer needs opposite cyclone directions and the causal effect of rotation.
- Expansionist: use a flat map opener and reuse the globe only for the rotation explanation.
- Outsider: the geographic locations should be legible immediately.
- Executor: preview the map-to-globe transition at the existing spoken anchor; preserve audio.
- Chairman: REVISE — keep the geography opener and use the globe for the physical mechanism. Acceptance: both locations recognizable, correct hemisphere rotation, smooth motivated transition and unchanged approved audio.

## Reuse

In a fresh chat, say simply “Finalize script” after drafting. The skill should trigger automatically when available. Explicitly invoke @invincible-decision-council if automatic matching does not occur. The shared repository instructions mirror this process for agents working in Invincible. Creator Studio receives approved narration; do not implement a separate council backend there. The public repository holds only instructions, not private project materials or personal decision history.
