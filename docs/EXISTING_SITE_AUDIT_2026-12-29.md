# Existing ATLAS implementation — first-pass code audit
Date: 2026-12-29
Scope: user-uploaded ATLAS HTML retrieved from the Library and the current GitHub repository tree. Static source inspection only; not a completed browser/device test.

## Keep
- Current build has four-subject navigation, chapter checklists, global search, teacher view, flashcards, question-bank index, map-work table, official links, local theme/progress preferences and keyboard-driven presentation mode.
- Library HTML embeds structured ATLAS data and source notes. Preserve it as a migration/reference snapshot.
- Current repository has a separate 2026–27 folder with merged roadmap/glossary enhancements and a READ_ME_FIRST file. Preserve unique material while consolidating.

## Defects / risks observed
1. Visual gallery data integrity: the atlasGallery array has obvious label/image mismatches. “Mazzini and Young Italy” points to a Gandhi Salt March image; “German unification” points to Parliament of India; “Italian unification” points to Banaue rice terraces; multiple unrelated topics reuse a small set of images. Replace with a reviewed asset manifest; never use unrelated fallbacks.
2. Live Wikipedia dependency: flashcard answers call a Wikipedia summary endpoint at reveal time. Definitions may be unavailable offline, inconsistent with NCERT framing or inappropriate for the target level. Replace with reviewed ATLAS glossary definitions and relevant book-page citations.
3. Question bank is a prompt index, not yet a validated practice engine: the UI lists prompts and can create a timed list, but the inspected code does not establish validated answer keys, worked explanations, marking rubrics or mastery feedback for every prompt. Keep prompt-index status separate from fully usable question status.
4. Practice filtering is narrow: current UI filters chapter and prompt text; robust question-type, marks, difficulty, syllabus-status, competency and provenance filters are not evident.
5. Map work lacks an interactive map: current view renders a table and says map images are not included. Do not describe this as complete map practice. Current-session map list needs verification because the curriculum PDF labels its map-work pages 2025–26.
6. Progress is local-only: convenient and privacy-friendly, but users can lose progress when clearing browser data or changing devices. Explain this, support export/import, keep cloud sync optional.
7. Presentation content can be placeholder-like: prior audit notes report generic slide prose in places. A slide route is not evidence of a complete, fact-checked lesson.
8. No full browser QA evidence: existing audit states syntax checks passed but interactive browser, mobile, accessibility, network-failure and acceptance testing were not completed.
9. Content/source extraction limits: extracted text preserves page boundaries but can lose diagram/map layout and symbols. Visual-dependent content requires checking the actual PDF page.
10. Potential accessibility gaps: source-level check is insufficient for modal focus, keyboard navigation, screen-reader announcements, touch selection, contrast, zoom/reflow and reduced-motion behaviour. Test before release.

## Rebuild approach
- Keep old HTML and merged folder as immutable migration inputs until a content/data diff proves all unique records have moved.
- Build a normalized content manifest with stable IDs and explicit source/scope/review metadata.
- Replace live Wikipedia lookup with a reviewed offline glossary.
- Replace raw URL arrays with a visual asset registry: asset ID, exact topic ID, caption, alt text, source, licence, review status and fallback behaviour.
- Promote questions through a pipeline: indexed prompt → source-matched → syllabus-labelled → answer drafted → independently checked → published.
- Implement map drills only after confirming the current 2026–27 map list.
- Add export/import and optional sync for progress.
- Run browser/device/accessibility tests on every release candidate.
