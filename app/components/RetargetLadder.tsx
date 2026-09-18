import { assetPath } from "../lib/content";
export function RetargetLadder() {
  return <figure className="diagnostic-ladder">
    <figcaption><strong>Where does the pose first become wrong?</strong><br />Compare the stages in order. Fix the earliest failing stage before adding downstream corrections.</figcaption>
    <ol>
      <li><strong>Source animation</strong><span>Play the original on its intended mesh.</span></li>
      <li><a href={assetPath("/unreal/unreal-control-rig-ik/ik-retargeter-setup")}><strong>Retargeter preview</strong><span>Check the chain map and pose; add operations one at a time.</span></a></li>
      <li><strong>Exported sequence</strong><span>Play the export directly on the target.</span></li>
      <li><a href={assetPath("/unreal/unreal-control-rig-ik/runtime-retargeting")}><strong>Runtime transfer</strong><span>Test without target overlays.</span></a></li>
      <li><a href={assetPath("/unreal/unreal-animation-blending/troubleshooting")}><strong>Final animation graph</strong><span>Restore layers from the base pose outward.</span></a></li>
    </ol>
    <p className="quiet">Based on this reference’s isolation ladder. The numbered instructions below preserve the full sequence.</p>
  </figure>;
}
