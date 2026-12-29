# ATLAS collection audit — expanded reference package

**Audit date:** 2026-12-29  
**Academic session:** CBSE Class X Social Science 2026–27  
**Scope:** collection and evidence audit only. This does not rebuild the website.

## Newly inspected local collection

The current runtime contains `ATLAS_2026-27_REFERENCE_WEBSITE.zip`, `ATLAS_2026-27_STANDALONE.html`, `ATLAS_CONTENT_AUDIT.md`, and `ATLAS_FINAL_TEST_REPORT.json`. The ZIP integrity and embedded data were inspected directly.

### Current packaged data counts

| Area | Count | What the count means |
|---|---:|---|
| Subjects | 4 | History, Geography, Political Science, Economics |
| Chapters | 22 | 5 History, 7 Geography, 5 Political Science, 5 Economics |
| Lesson text blocks | 3,552 | Page-tagged extracted text blocks, not 3,552 finished lessons |
| Lesson text characters | 744,548 | Extracted textbook text in the package |
| Heading records | 282 | Extracted heading candidates |
| Gallery records | 200 | 50 per subject; associations still need manual verification |
| Glossary records | 89 | Terms and definitions; verify each before publishing |
| Question-card records | 2,410 | Heuristic records assembled from the supplied 412-page merged question bank |
| Question records with transcribed answer text | 609 | Source answers, not independently verified official marking schemes |
| Question records with marks | 62 | Marks are present only on a small subset |
| Map-work tasks | 82 | Provisional list; official current-session scope still needs confirmation |
| Chapter topic seeds | 169 | Topic navigation seeds, not complete teaching units |
| Themes | 19 | Existing visual/theme groupings |

### Critical question-bank quality findings

The 2,410 records are valuable raw material, but they are not yet a clean, board-ready question bank:

- All 2,410 records currently have `chapterId = null`; all chapter links are heuristic suggestions.
- All 2,410 records have `verifiedChapter = false`.
- Suggested chapter distribution is uneven and must not be treated as verified coverage:
  - Geography: Agriculture 399; Minerals and Energy Resources 249; Manufacturing Industries 94; Water Resources 29; Forest and Wildlife Resources 25; Lifelines of National Economy 1.
  - Economics: Development 365; Money and Credit 125; Globalisation and the Indian Economy 120; Sectors of the Indian Economy 11.
  - Political Science: Political Parties 224; Gender, Religion and Caste 104; Outcomes of Democracy 104; Power-sharing 80; Federalism 23.
  - History: Print Culture and the Modern World 207; Rise of Nationalism in Europe 104; Nationalism in India 82; Making of a Global World 58; Age of Industrialisation 27.
- Question types include 1,067 “Written response”, 531 “Definition / short response”, 273 “Very Short Answer Type Questions”, 240 “Short Answer Type Questions”, 203 MCQs, 59 long-answer labels across two spellings, and 21 Assertion–Reason items.
- Only 62 records carry marks (26 one-mark, 10 three-mark, 26 five-mark); 2,348 have no mark value.
- 609 records include answer text copied/transcribed from the supplied source PDF. The package explicitly says these are not independently verified official marking schemes.
- Records preserve source PDF page and source number. Preserve these locators during cleaning and deduplication.
- Subject allocation by current metadata: Geography 797, Economics 621, Political Science 514, History 478. This is source tagging, not chapter verification.

**Required next pass:** review each question's wording and source page, split compound items, normalise question types, infer marks only when the source states them, identify duplicates while preserving occurrences, assign chapter/topic only after content review, compare any answer against NCERT and official marking schemes, and mark current-session syllabus status separately.

## Existing textbook and lesson material

- The package contains all 22 chapter source PDFs and page-tagged text blocks. Page count/text presence checks passed in the supplied audit.
- Extracted text can omit or distort figures, maps, tables, symbols, captions and multi-column layout.
- 169 topic seeds and 3,552 text blocks are not equivalent to fully authored lessons. Lessons need original explanations, learning outcomes, examples, worked answers, retrieval practice, and explicit textbook page references.
- The current package's image gallery has 200 embedded records. The audit itself warns that chapter assignment is balanced by source order rather than manually verified image-by-image. Do not treat every gallery image as correctly captioned or chapter-linked.
- The current map dataset has 82 tasks and is explicitly provisional. Do not publish it as the definitive 2026–27 map list without primary-source confirmation.
- The glossary has 89 entries. Validate factual accuracy, definitions, aliases, spelling and source references.

## Source collection register and next collection targets

Use the branch's `data/sources/public-web-source-register-2026-12-29.csv` and `docs/PUBLIC_WEB_RESOURCE_CATALOGUE_2026-12-29.md` as the central discovery register. Keep the following categories distinct:

1. **Current official CBSE:** 2026–27 curriculum, SQP and marking scheme, current notices/circulars, assessment framework, practical/project instructions and official sample material.
2. **Official CBSE exam archive:** main, second-board, supplementary/compartment and other relevant Class X Social Science papers; collect every accessible set and its matching official marking scheme. Record exam/session, set/code, PDF filename, question number, page, marks and matching confidence.
3. **CBSE-linked DIKSHA:** inspect the four linked Class X practice collections (History, Geography, Political Science, Economics). Record content IDs, titles, chapter/topic, format, item count where exposed, solution/explanation presence, language, session alignment and usage/export terms. The CBSE landing page advertises 2,000+ teacher-curated practice questions; this is a platform-level claim, not yet a verified count of extracted ATLAS-ready items.
4. **NCERT/ePathshala:** official textbook editions, chapter exercises, exemplar/supplementary materials, teacher resources, maps, diagrams, videos and audio. Link official books rather than republishing them without permission.
5. **Other free public learning resources:** NIOS, government education portals, state-board open resources where useful, museum/archives, Census and government datasets, maps and public educational media. Record curriculum/session fit and rights.
6. **Free question practice and public indexes:** use sites such as CBSESetWise, Class10Papers, Prepterview, XamBaaz and free sample pages to discover missing question patterns or source PDFs. Treat their labels and answer keys as unverified until checked against the original official paper/marking scheme.
7. **User-provided reference books:** use guidebooks for comparison and topic discovery, not as a source to copy wholesale. Separate source-derived notes from original ATLAS explanations.
8. **Visual resources:** textbook diagrams, historical photographs, maps, timelines, charts, cartoons, primary sources and data visualisations. Track exact image source, caption, chapter/topic, page, date/context, accuracy review and reuse rights.
9. **Teaching and assessment resources:** lesson plans, project instructions, competency-based items, case studies, source-based questions, data interpretation, map practice, rubrics, revision strategies and teacher handbooks.
10. **Accessibility and language resources:** accessible formats, audio, captions, alt text, glossary pronunciation, plain-language explanations and permitted translations.

## Primary-source and rights rules

- Publicly accessible does not mean free to republish. Preserve source URLs and metadata; check reuse terms.
- Do not bypass login, paywall, CAPTCHA, rate limit or other access controls.
- Never label a question as an official CBSE PYQ without verifying the actual paper, year/session, set/code and question number.
- Never call a third-party answer an official marking scheme.
- Keep legacy or deleted syllabus content archived and visibly out of current board-prep pathways.
- Use original ATLAS-written teaching explanations and questions where redistribution rights are unclear.
- Record source, date accessed, page/item locator, academic session, rights status, extraction method and review status for every imported item.

## Work status at this audit

**Inspected locally:** the current standalone package, its embedded data, the packaged ZIP manifest, content audit and automated test report.  
**Already catalogued externally:** official CBSE curriculum/SQP/marking-scheme/archive routes; CBSE-linked DIKSHA collections; NCERT/ePathshala/DIKSHA; an older CBSE competency booklet; and third-party discovery indexes.  
**Not yet completed:** bulk extraction of DIKSHA collections, all individual official paper sets and matching marking schemes; question-level validation of all 2,410 records; manual visual verification of all 200 gallery entries; complete glossary validation; and OCR of the 565-page scanned guide.

## Immediate priority order

1. Turn the 2,410 raw question cards into a reviewable, deduplicated, source-page-preserving question inventory.
2. Collect and pair official CBSE papers with official marking schemes, starting with the current 2026–27 SQP/MS and recent archive sessions.
3. Inspect CBSE-linked DIKSHA collections and capture their actual resource metadata and accessible practice items.
4. Validate all 22 chapter scope labels against the current official curriculum; keep limited-scope/project/periodic/map-only distinctions intact.
5. Build a chapter-by-chapter gap matrix for questions, answers, marks, competency, visuals, maps and glossary terms.
6. Review all 200 visual records and the 82 map tasks against their source pages and official map list.
7. Write original ATLAS questions and explanations to fill verified gaps, clearly labelled as ATLAS-created.
