# Physical direction for shared assets

Use these tests for every new or changed 3D asset, including the hook, cover, secondary props and custom scenes. Apply them at the closest intended view. A crowd member can share simplified geometry. A hero close-up earns an independent construction check. Keep each kit’s delivery rules.

## One line per shot

Write the evidence first. Record the asset ID, physical host, object or value that persists, initiating verb, constraint, contact frame, response, camera destination, sound and readable hold. Identify the difference between a real part, an illustrative cutaway and a data metaphor. The shot must explain one change muted. If a teaching analogy helps, first establish the actual object and carry its outline or landmark across the cut.

## Build the assembly

- Start with scale, silhouette, support and mating surfaces. Model holes, slots, keyed edges, connector depth, seams, actual pivots, fastener seats and clearance where they affect the view. Check the underside and a grazing angle. A painted gap between contacts cannot cut a slot in the board.
- Build the working object from the inside out. A tray needs a cavity, rails, stop and handle. Let a real lip occlude the entering part. A display belongs to a lid. A grip must wrap around the device and contact the control. Keep the room separate from the hand. Make the floor and surrounding objects establish weight and scale.
- Use distinct geometry for the main shape, functional joints and the few fine details visible at delivery size. Use instancing for repeated contacts and fasteners. Cull unseen detail and remove shimmer at phone size. Group screws around actual load points. Use printed identification on the material. Keep large usage meters, arrows and traffic lights off real chip surfaces unless the real part has them.
- Preserve the product reveal. Give each real layer its own footprint, thickness, connectors and example. Align it to its original mounting points. Keep the active layer centred in projected bounds. Show its state change before resolving back into the same assembled object.

## Materials, light and environment

Use the existing Three.js physically based materials, shadows and environment first. Separate solder mask, exposed gold, brushed metal, powder coat, rubber, glass, ink and paper by their actual finish. Use metalness close to one for bare metal and zero for dielectric coatings. Give the printed label a diffuse response. Keep emissive materials for real lights and active displays. Reflections must track the environment when the camera moves.

Use a broad directional highlight to show curvature, a darker side for shape, weak fill for detail and edge light only where outlines merge. Keep the strongest contrast at the decision. Ground the object in the set with a contact shadow. Check scale-dependent shadow bias, recessed darkness, bright metal and light continuity across cuts. Change the light with the location.

Use procedural roughness or fine normal detail only where it survives compression. Keep real edges in geometry. Use occlusion in fixed seams, never bake a moving shadow onto a sliding tray. Try indirect light or an HDR environment only if the room needs a reflection or visible bounce. Limit blur, bloom, fog and depth of field to specific cues that survive a readability check. Avoid stock particles and artificial wear. See the [Three.js material controls](https://threejs.org/docs/pages/MeshStandardMaterial.html).

## Camera, motion and timing

1. Establish the object in its host, locate the part, reveal its joint, then hold the result. Choose the angle that exposes depth. Use a side view for clearances, three quarters for construction and face-on for a value comparison. Choose field of view for perspective and distance for scale. Check near and far clipping, parallax, eye travel and portrait or landscape safe areas.
2. Follow one subject to one destination. A push reveals a joint, an orbit reveals the hidden face, and a crane move proves scale. Begin and end with zero velocity when stopping. Let the camera settle before the key motion. Remove perpetual sine drift, gratuitous reversals, repeated orbit presets and independent zooms during reading.
3. Animate the allowed axes. Align, engage, travel, stop and settle in mechanical order. Anchor hinges, constrain rails, and flex suspension without resizing solid housings. Respect gravity, inertia, occlusion and collision. Use anticipation or overshoot only where physically possible. A latch stops hard. A rubber surround flexes. Use stable seeds and absolute-time seeks.
4. At 30 fps, try a 12–18 frame eased move, then at least 12 stable frames for a simple result. Read a complex ID or comparison once in real time and extend as necessary. Back-time travel from the cue, match the contact sound to actual engagement and check contact ±1 frame. Reword, retime or extend a shot that lacks space. Keep the fixed object in the same screen area across a cut. Preserve the reading interval before the loop.
5. Distinguish mechanical travel from information flow. Follow one named record, keep before and after values aligned, update the actual recipient and retain failure evidence. Use a time axis and distinct positions for independent consumers. No equal glowing paths when only one path changes. A visualised data flow is an illustration.

## Reuse the lesson from each reference

| Example | Direction to transfer |
| --- | --- |
| Clustering | Follow one input into its group. Keep a rejected neighbour visible. |
| RAM capacity | Establish a manufactured part, then match its footprint to a bounded capacity analogy. |
| PCA | Keep landmarks, axes and the same sample through projection. |
| DRAM and HBM | Give stacked layers physical seams, a common base and countable connections. |
| Server | Expose the housing, perforations and cable. Move to the actual port for its state change. |
| Emulation | Keep a named input aligned to its translated operation and result. |
| Unified memory | Travel from the assembled host to the matching contact pattern. |
| Model projection | Isolate one contribution. Keep the baseline and change one dimension. |
| Factory | Preserve terrain, perimeter and horizon through the scale change. |
| Payments | Align two attempts, one stored outcome and reconcilable values. |
| Git hosting | Keep the lock on its resource, job beside its log and waiting work visible. |

## Proof before reuse and release

Keep one compact proof strip per new asset, then check the installed context of every use. Record only the changed cases on revisions.

- **Silhouette** · Compare with reference at the same angle and scale. Cover titles, logos and effects. Verify the object still reads.
- **Fit** · Check an assembled view, a second angle, the open interface, contact ±1 frame and settled pose. Reject detached supports, duplicated objects, interpenetration or drifting screens.
- **Light** · Inspect bright and dark sides and a moving reflection. Confirm material separation, contact, recesses and fine detail after compression.
- **Motion** · Seek out of order. Verify constrained motion, stable camera while reading, contact sound, continuity of the actual ID and a visible result. Check where the eye lands after the cut.
- **Delivery** · Verify at destination resolution and phone size, muted and with sound. Check gesture, error, wait, recovery, return and loop. Keep overlays, exact UI, voice, CTA and archive rules with the destination kit. Compare the encoded result against the approved shot. Fix and inspect again before release.
