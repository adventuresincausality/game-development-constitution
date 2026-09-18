export type Guide = {
  slug: string; title: string; description: string; audience: string; outcome: string; caveat: string;
  steps: { id: string; title: string; action: string }[]; example: string; next: string;
};
// Human-authored companions. Review these against the complete linked principles when those sources change.
export const guides: Guide[] = [
  {
    slug: "level-blockout", title: "Level design: from layout to playable blockout",
    description: "Test a level layout with playable blockouts, movement metrics, and route choices before committing to detail.",
    audience: "You are building a first level or revising one that looks convincing but feels wrong to play.",
    outcome: "A short test route, a record of its assumptions, and a focused revision.",
    caveat: "Rough geometry cannot answer every visual or atmospheric question. Keep essential cues, and do not assume all levels need branching paths.",
    steps: [
      { id: "GDC-L1-LEVEL-0011", title: "Choose what the connections should do", action: "Write the decision a player should face. Draw only the spaces and passages needed to test it. Mark anything that changes after a gate opens." },
      { id: "GDC-L1-LEVEL-0010", title: "Check scale with a playable test", action: "Try the important passages and jumps with your controller and camera. Record the settings so future changes have a clear retest list." },
      { id: "GDC-L1-LEVEL-0009", title: "Observe the route under player constraints", action: "Build the short route. Record where play diverges from your expectation, then revise one suspected cause and test again." },
    ],
    example: "Suppose a balcony is meant to let players choose a cautious approach. Test whether they can see both options before entering combat. If the choice is invisible, adding more rooms does not solve that question.",
    next: "Write one expected behavior and one observation that would contradict it. Save both beside the next blockout revision.",
  },
  {
    slug: "prototype", title: "Turn an idea into a testable prototype",
    description: "Choose the question worth answering before you build the game around it.",
    audience: "You have a game or feature idea, but its central assumption is still unproven.",
    outcome: "A small experiment, an observable question, and a decision about what to try next.",
    caveat: "The goal need not be fun: it may be tension, mood, meaning, or technical feasibility. Use enough visual and audio fidelity to test that quality fairly.",
    steps: [
      { id: "GDC-L1-PROTO-0001", title: "Name the value you want to test", action: "Write one sentence describing what the player should experience. Separate that experience from a list of features." },
      { id: "GDC-L1-PROTO-0002", title: "Find the assumption that could break the idea", action: "List the important unknowns. Pick the one whose failure would most change your decision to continue. Combine risks only when they cannot be tested independently." },
      { id: "GDC-L1-PROTO-0003", title: "Build only enough to judge it", action: "Use placeholders for everything outside the question. If you are testing atmosphere or feel, add fidelity where it is necessary rather than judging an incomplete version of the experience." },
    ],
    example: "Suppose a puzzle idea relies on players understanding that moving one object changes another. Build one room and that interaction. Watch whether a player notices the relationship and uses it intentionally. A full level, inventory, or story sequence is not yet needed. If the relationship depends on sound, include that cue in the test.",
    next: "Write the question, what you will observe, and what result would make you change direction. Run the experiment, then update the question instead of automatically expanding the prototype.",
  },
  {
    slug: "scope", title: "Keep a project within reach",
    description: "Protect the experience by making deliberate choices about the work around it.",
    audience: "You are committing to production or deciding whether another feature belongs in the plan.",
    outcome: "A protected core, an explicit cut list, and a schedule that includes learning.",
    caveat: "Cutting is not the only lever: a justified change to budget or schedule may be appropriate. Exploration also needs room. Protect what makes the game worthwhile.",
    steps: [
      { id: "GDC-L1-PROD-0001", title: "Separate the core from the optional", action: "Rank features by their contribution to the intended experience. Decide which can be reduced or removed if time runs short." },
      { id: "GDC-L1-PROD-0002", title: "Count the work after implementation", action: "For each proposed addition, include integration, teaching, balancing, testing, polish, and maintenance. Say what it replaces or why its full cost is justified." },
      { id: "GDC-L1-PROD-0004", title: "Leave room for discovery", action: "Separate known production work from unresolved questions. Budget bounded experiments and rework for the unknowns, and revise the forecast when evidence changes." },
    ],
    example: "A second enemy type may require more than new behavior: new animation, sound, encounters, onboarding, and balancing also enter the plan. Compare that whole cost with deepening the existing enemy before committing.",
    next: "Choose one optional feature and write down its full cost and its contribution to the core. Keep it, cut it, or postpone it explicitly.",
  },
  {
    slug: "playtest", title: "Learn from a playtest",
    description: "Turn player behavior into a useful next experiment.",
    audience: "You have something playable and a question about how people experience it.",
    outcome: "Observations separated from interpretations, with a focused change to investigate.",
    caveat: "Observation shows what happened, but not always why. Ask about motivations and feelings as well. A small or friendly sample is useful, but does not establish how all players will respond.",
    steps: [
      { id: "GDC-L1-PLAYTEST-0006", title: "Choose people who fit the question", action: "Describe the intended audience and what your sample misses. Informal tests can expose obvious problems; calibrate your conclusions to the evidence." },
      { id: "GDC-L1-PLAYTEST-0003", title: "Let the game do the explaining", action: "For an onboarding or clarity test, avoid coaching through the part you are observing. If progress requires help, record the intervention and distinguish it from unassisted success." },
      { id: "GDC-L1-PLAYTEST-0001", title: "Record behavior before your verdict", action: "Note hesitation, attempts, confusion, and moments of understanding. Ask follow-up questions, then compare what was said with what you observed." },
    ],
    example: "A player says the objective was clear, but spends the first minute trying unrelated doors. Record both facts. Ask what they thought they were trying to do; investigate the discrepancy before deciding that the answer is a bigger objective marker.",
    next: "Choose one repeated or high-impact problem. Write a possible explanation and one change that could test it. Observe again before generalizing.",
  },
];
export const guideLinks = [{ title: "Start here", href: "/guide" }, ...guides.map(g => ({ title: g.title, href: "/guide/" + g.slug }))];
