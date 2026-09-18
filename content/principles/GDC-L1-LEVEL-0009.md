---
id: GDC-L1-LEVEL-0009
title: Validate level blockouts in play, not only in plan views
layer: L1
domain: LEVEL
subdomain: blockout-and-validation
type: contextual
confidence: 3
status: canonical
tags: [level-design, blockout, graybox, greybox, playtesting]
related: [GDC-L1-PROTO-0003, GDC-L1-PLAYTEST-0003, GDC-L1-LEVEL-0010]
depends_on: []
conflicts_with: []
supersedes: []
sources: [S-ldb-blockout, S-ldb-layout, S-ldb-playtesting]
first_added: 2026-09-18
last_verified: 2026-09-18
---

## Statement
> Judge a level blockout through the playable camera and controls before committing to expensive detail. Treat its drawing as a hypothesis, not proof that the space works.

## Rationale
A plan communicates connections but cannot establish the experience of traversing them. Play reveals collision, timing, visibility, and scale problems that an editor flythrough can hide.

## Applies when
Building or substantially changing navigable levels, encounters, or traversal challenges.

## Does not apply / Exceptions
A blockout cannot settle questions whose essential cues are missing. Include representative lighting, sound, or interaction feedback when those are part of the test. A visual concept study answers a different question.

## Implementation (kept separate from the principle)
1. Name the experience and one observable uncertainty.
2. Build a short playable route with working collision and movement.
3. Traverse it under player constraints; record failures before decorating.
4. Ask an unfamiliar tester to try it. Distinguish usability failures from misunderstanding caused by placeholders.
5. Change the relevant geometry or cues and repeat.

## Disagreement
Early rough tests expose spatial problems cheaply; more representative presentation can be necessary for audience-facing tests. Choose fidelity to match the question, not a universal production order.

## Notes
Confidence 3: source-checked practitioner guidance, not controlled evidence that one workflow fits every genre. This is the spatial application of PROTO-0003, with a specific acceptance test.
