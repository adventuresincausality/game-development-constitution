import type { UnrealSkill } from "./unreal";
const ikOrder = ["system-selector", "ik-retargeter-setup", "poses-chains-and-operations", "root-pelvis-and-contact", "symptom-diagnostics", "runtime-retargeting", "runtime-foot-placement", "control-rig-and-fbik", "sequencer-and-baking", "sources"];
export function referenceRole(slug: string) {
  if (slug === "sources") return "Sources";
  if (/diagnos|troubleshoot|debug/.test(slug)) return "Troubleshoot";
  if (/selector|architecture$/.test(slug)) return "Choose an approach";
  return "Build and understand";
}
export function orderedReferences(skill: UnrealSkill) {
  const rank = (slug: string) => skill.slug === "unreal-control-rig-ik" ? ikOrder.indexOf(slug) : ["Choose an approach", "Build and understand", "Troubleshoot", "Sources"].indexOf(referenceRole(slug));
  return [...skill.references].sort((a, b) => rank(a.slug) - rank(b.slug));
}
export const unrealTasks = [
  { title: "Retarget an animation", copy: "Set up source and target rigs, chains, and a retarget pose.", href: "/unreal/unreal-control-rig-ik/ik-retargeter-setup", kind: "Build something" },
  { title: "Place objects along a spline", copy: "Choose a spline workflow for repeated or continuous geometry.", href: "/unreal/unreal-splines/use-cases", kind: "Build something" },
  { title: "Shape a lighting effect", copy: "Connect the intended look to controls and their tradeoffs.", href: "/unreal/unreal-lighting/recipes", kind: "Build something" },
  { title: "Retargeted animation looks wrong", copy: "Find the first stage where the pose breaks before tuning offsets.", href: "/unreal/unreal-control-rig-ik/symptom-diagnostics", kind: "Fix a problem" },
  { title: "Lighting is noisy or unstable", copy: "Separate lighting quality, reflections, and performance symptoms.", href: "/unreal/unreal-lighting/diagnostics", kind: "Fix a problem" },
  { title: "A build fails or behaves differently", copy: "Check cooking, packaging, and runtime evidence.", href: "/unreal/unreal-packaging-deployment/diagnostics-recipes", kind: "Fix a problem" },
  { title: "Performance is unclear", copy: "Capture evidence and locate the cost before changing settings.", href: "/unreal/unreal-insights-profiling/first-pass-triage", kind: "Fix a problem" },
];
