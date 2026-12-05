# THE CURVE — gallery polish

Reviewed 5 December 2026. Scope: the immersive `/work/` gallery. Existing project facts, homepage, case-study destinations and contact flow are retained.

## Changes

- **Preview actions:** the shared button style reserved right-hand space for an icon that these buttons do not contain. The secondary action used ordinary inline text alignment. Both controls now use symmetric padding, centered inline-flex content and a 50px minimum height. Mobile controls share a 288px maximum width and stack consistently. The selected project name and its invitation appear above the actions.
- **Exhibit order:** all 19 projects follow a strict left/right sequence, starting with Bridal House on the left. Project order and path stations are unchanged. No adjacent projects share a wall. Frame poses still derive from the corridor's local tangent and inward normal.
- **Floor inscriptions:** each project's actual name is centered on the corridor centerline in weight-800 Manrope. Bounded horizontal expansion, one or two balanced lines and greater physical depth counter perspective compression. A short individual invitation appears underneath. Distant inscriptions lose contrast progressively; no additional animation loop is introduced.
- **Wall illustrations:** the homepage's original rocket, paper plane, laptop and bulb are reused as four small shared textures. Nineteen placements sit between the exhibits. Sixteen-segment surfaces follow the actual wall curve, 24mm inside the surface, instead of floating as flat camera-facing cards.
- **End artwork:** an actual 1600 × 1000 capture of the existing HAMID hero replaces the abstract installation. A thin backing and picture light physically mount it to the end wall. The artwork's world transform is fixed through camera motion and viewport changes. The mobile print is narrower so the complete composition fits.
- **Accessibility:** nearby-frame and end-control collections now have an explicit group role. This resolves the accessibility violation exposed when the nearby-frame collection becomes empty at the end of the walk. The accessible HTML project list, keyboard controls, reduced-motion fallback and reverse transition remain in place.

## Files

| File                                          | Responsibility                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------------------------ |
| `components/curve/projects.ts`                | Alternating wall assignment and 19 factual invitation lines                          |
| `components/curve/CurveExperience.tsx`        | Visible preview identity, invitation and valid control-group semantics               |
| `app/curve.css`                               | Scoped preview typography, symmetric actions and mobile sizing                       |
| `components/curve/gallery-art.ts`             | Floor lettering and curvature-following decal geometry                               |
| `components/curve/architecture.ts`            | Inscriptions, shared illustration textures, mounted hero print and resource cleanup  |
| `components/curve/scene.ts`                   | Existing render-loop integration, distance fading and development inspection data    |
| `public/images/curve/hero-mark-*.webp`        | Four transparent exports of existing homepage artwork                                |
| `public/images/curve/hamid-gallery-hero.webp` | Real homepage capture, not generated imagery                                         |
| `public/images/curve/artwork-source.json`     | Asset provenance and capture dimensions                                              |
| `scripts/curve-art-assets.mjs`                | Reproducible browser capture and original SVG export                                 |
| `scripts/qa-curve-polish.mjs`                 | Preview alignment, long names, asset loading, responsive layouts and end-wall checks |
| `scripts/qa-curve-math.mjs`                   | Alternation and curved-wall attachment invariants, existing projection/state checks  |
| `scripts/qa-curve.mjs`                        | Gallery inventory-aware geometry assertions                                          |

The five new visual files total about 108 KiB. Textures and geometries are disposed on teardown, including artwork whose image request finishes after teardown. Existing Manrope and Instrument Serif are retained; no font, runtime dependency, scroll engine, stock photograph or generated portrait was added.

## Verification

The production export is built in `../curve-polish-release` so unrelated, previously uncommitted process-timeline work is excluded. Source files are compared with that release before publishing.

Validation results and screenshots are saved under `qa-output/curve-polish/`; the full gallery suite writes its own structured result files. Browser checks use actual Windows Chrome, including mobile touch emulation. They are not physical iPhone/Safari or field-performance measurements.

Completed checks:

- `npm run build`: Next production compile, TypeScript and 62 exported routes passed; postbuild prepared 56 canonical pages.
- `qa-curve-math.mjs`: path normals, state transitions, 3D-to-HTML projection, all 19 alternating assignments and decal vertex attachment at four path stations on both walls and both corridor widths passed.
- `qa-curve-polish.mjs`: 33 previews at 320, 360, 375, 390, 414, 430, 768, 844, 1024, 1440 and 1920px passed. Includes 320 × 568 and 844 × 390. Both types of secondary action and a long project name were measured. Maximum horizontal text-centering error was 0.008px; vertical optical offset was 0.297px. No document overflow or runtime errors. Three end-state WCAG A/AA scans passed. The final landscape focus-padding change was checked again; all five artwork files returned HTTP 200.
- Development inspection verified 19 floor inscriptions, 19 wall illustrations using four shared designs, loaded end artwork and an unchanged end-artwork world matrix from entrance to endpoint. Production deliberately does not expose this diagnostic API.
- `qa-curve.mjs`: all 19 open/story/close cycles passed with exact camera path progress restored. Four layout sizes, six scoped accessibility scans, hover, wheel isolation, history navigation, viewport rotation, touch walking/frame selection/horizontal story swiping, context-loss fallback, reduced motion and no-JavaScript gallery passed without runtime errors.
- `qa-curve-navigation.mjs`: all three groups passed, including end/replay behavior and switching back to the crawlable 19-project, 7-story list.
- `qa-curve-recovery.mjs`: all four groups passed: keyboard/focus recovery on a short phone, interrupted/repeated close, unavailable WebGL, delayed textures preserving the same cover, direct project links, runtime reduced motion and route cleanup.
- `qa-seo.mjs`: 56 pages and 118 referenced assets checked, zero failures.

Early verification exposed two outdated test assumptions (no invitation text and positional selection among only nearby frame controls); fixtures now assert the intended visible invitation and identify the requested project. A development-only hydration warning occurred while rebuilding alongside the hot-reload server. Final isolated production checks recorded no runtime errors. These preliminary attempts are not counted as successful runs.

## Visual review

The existing architectural direction was retained; no random direction draw or template import was appropriate for this targeted refinement. 21st references were reviewed for hierarchy and device-preview treatment; none of their components or dependencies were installed. Brand-specific numbering, thin gallery mounts, orange details and the supplied illustrations intentionally remain.

ROUND 3

Seen in one second: the next project's name on the floor, with its framed website on the adjacent wall.

Idea (one sentence): Hamid's actual work and familiar homepage sketches become the signage and wall art of his own gallery.

Live thing: walk, inspect a frame, open its horizontal story and reverse precisely to the same place.

Layout words by section: entrance=perspective gallery / preview=centered exhibit / end=mounted portfolio print.

Scores (internal visual judgment, not an external rating): design 7.5 · usability 8 · creativity 7 · content 8 → overall 7.6.

Caps applied: existing brand elements and gallery conventions are explicit exceptions to the skill's generic page preferences; no whole-site redesign was attempted.

Top three findings and resolutions:

1. `before/preview-1440.png`: unequal button padding and text baselines. Resolved with shared centered action geometry, verified with text-range measurements.
2. Initial desktop walk: equally bright floor inscriptions competed in the distance. Resolved with a proximity fade in the existing demand-driven render loop.
3. Initial mobile end view: the wide print cropped at the viewport edges. Resolved with a dedicated narrower mobile mount; the real portrait and complete hero remain visible.

Known limits: text printed onto a horizontal floor necessarily foreshortens and passes out of view as the visitor walks over it. The preview repeats the title and invitation as readable HTML. The end-wall artwork is an image of the real hero, not another interactive copy of the homepage; the actual contact and replay controls remain separate HTML controls. No client relationships, results or metrics were added.
