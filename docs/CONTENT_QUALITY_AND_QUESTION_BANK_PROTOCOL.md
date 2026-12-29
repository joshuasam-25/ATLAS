# ATLAS content quality and question-bank review protocol

Session: CBSE Class X Social Science 2026–27  
Status: working protocol; it does not certify any individual record.

## 1. Source hierarchy

1. Current-session CBSE curriculum and official notices determine board scope.
2. Current-session CBSE sample paper and marking scheme determine the current published assessment example and marking expectations.
3. The supplied 2026–27-labelled NCERT textbooks are the primary teaching foundation.
4. Official CBSE previous-year papers and marking schemes are authentic exam-question sources, but must retain their actual year/session and question locator.
5. User-supplied question banks and commercial guidebooks are secondary reference material. They can suggest concepts, misconceptions, answer structures and practice patterns; they do not prove a question was asked by CBSE.
6. Additional explanatory material is ATLAS-authored or external research and must be labelled accordingly.

## 2. Required record fields

Every published question, lesson, visual, map item and glossary term must have a stable ID, subject, chapter, precise source locator, source relationship, syllabus-scope status, review status and copyright status. Use `data/schema/content-record.schema.json`.

Never infer a question's year, paper code, marks, answer key or official status from formatting or a filename. Missing information stays null or pending.

## 3. Question-bank ingestion pipeline

1. Preserve the original source file and page order.
2. Extract candidate question blocks with PDF page number and printed page/question number where visible.
3. Assign a stable ID; retain a raw transcription separately from the edited ATLAS version.
4. Classify subject, chapter, topic, question type, marks, difficulty and source category.
5. Deduplicate near-identical questions without deleting variants. Keep a duplicate-group ID and canonical-record pointer.
6. Tag board-syllabus relevance using the current-session crosswalk. A textbook chapter presence is not proof of board evaluation.
7. Draft answers only against cited sources. Mark answer as draft until factual checking and marking-rubric review are complete.
8. For competency questions, verify that the stimulus, data, source extract or case is complete and that the answer is supported by it.
9. Label official questions only when the exact official paper and question locator are confirmed.
10. Keep guidebook text internal as reference. Publish original explanations and questions, not copied answer banks or distinctive prose.

## 4. Answer quality checks

- Does the answer directly address the command word?
- Are all factual claims supported by NCERT or a cited authoritative source?
- Does the answer fit the stated marks and expected length?
- Are key points separated from optional elaboration?
- Are alternate valid answers and marking tolerances recorded where appropriate?
- Is any current-session syllabus limitation visible?
- For MCQs, are distractors plausible but unambiguously incorrect, and is the key verified?
- For case/source questions, can the answer be derived from the supplied stimulus plus legitimate subject knowledge?

## 5. Visual and map verification

A visual record must identify what is actually depicted, its original source and page, rights status, caption, and review status. A filename or nearby text is not enough to establish image identity.

- Never reuse a generic image as a historical event, person, map or diagram without direct verification.
- For textbook diagrams/maps, inspect the actual source page image; text extraction alone is insufficient.
- Record map location labels exactly as printed, and separately record whether each item is included in the 2026–27 official map-work list.
- Keep the current-session map list pending if the only list available is labelled 2025–26 or otherwise stale.
- Prefer original diagrams created by ATLAS when they can be drawn accurately from verified source facts; cite the source facts and label the graphic as an ATLAS reconstruction.

## 6. OCR and scanned sources

OCR output is a transcription candidate, not verified source text. Retain page number, OCR engine/locale, confidence where available, and a human-review flag. Pay special attention to names, dates, numerals, map labels, tables, superscripts, symbols and multi-column reading order.

Current blocker: the 565-page scanned PDF `document_compress 3(1).pdf` is staged in the working runtime, but the Adobe OCR connector accepts an Adobe asset URN or HTTPS URL, not a local path. No supported direct local-file upload action was exposed. Do not invent a URL or move the file to an unapproved public host. OCR is therefore not complete.

## 7. Release gates

A record is publishable only when:
- provenance is precise;
- syllabus status is verified or explicitly marked pending;
- text is original or permitted;
- factual review is complete;
- answer key/rubric is verified when applicable;
- visual accuracy is verified when applicable.

## 8. Known source limitations

- The 22 NCERT chapter PDFs are reported as extracted page-by-page, but extraction may omit or distort illustrations, maps, diagrams and special symbols.
- The merged question-bank index contains candidate prompts, not a fully verified question bank. Earlier audit reported 3,367 question-like lines and 104 duplicate occurrences across 95 repeated strings; these are regex-derived counts, not validated unique questions.
- The Full Marks guide material contains older assessment/project content and requires edition and syllabus cross-checking.
- A 565-page scanned reference PDF remains largely unreviewed pending a valid OCR route.
