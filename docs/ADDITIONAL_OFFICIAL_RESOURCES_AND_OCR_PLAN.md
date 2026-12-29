# ATLAS — Additional Official Resources and OCR Plan

**Research date:** 2026-12-29  
**Scope:** CBSE Class X Social Science, academic session 2026–27

## Official resources to add to the source register

| Resource | Official URL | Intended use | Authority / limitation |
|---|---|---|---|
| CBSE additional practice questions | https://cbseacademic.nic.in/additionalPQ.html | Locate additional subject practice sets and their marking schemes | Official CBSE practice resource; preserve the year/session label of every paper. |
| CBSE previous-year question papers | https://www.cbse.gov.in/cbsenew/question-paper.html | Verify historical board-paper provenance, year, subject and available sets | Official archive. A third-party guide's label is not proof that an item is an actual board question. |
| CBSE marking-scheme archive | https://www.cbse.gov.in/cbsenew/marking-scheme.html | Cross-check historical answer points and marking approaches | Official archive. Match the exact year, subject and paper where possible; do not transfer old schemes to the 2026–27 pattern without review. |
| CBSE competency-focused Social Science item bank (Grade 10) | https://cbseacademic.nic.in/web_material/Manuals/SocialScience_10Vol2.pdf | Study item-writing patterns: source-based, data interpretation, contextual and competency-focused questions | Official CBSE resource describing 350 questions, but explicitly aligned to 2022–23 curriculum. Use for assessment-design inspiration only; re-check every topic against the 2026–27 syllabus. |
| NCERT textbook portal | https://ncert.nic.in/textbook.php | Confirm current textbook availability, chapter files and official textbook source | Official NCERT portal. Record exact book/reprint and access date for every downloaded item. |
| CBSE 2026–27 curriculum index | https://cbseacademic.nic.in/curriculum_2027.html | Session-specific syllabus authority | Use the current-session curriculum and its linked subject PDF as the authority for examinability. |
| CBSE 2026–27 sample paper and marking scheme index | https://cbseacademic.nic.in/sqp_classx_2026-27.html | Current-session paper format and marking guidance | Sample paper is a model of the session's assessment, not an actual past board paper. |

## Additional learning-design observations

1. Use competency-focused examples to design original items requiring inference, evidence selection, interpretation of maps/tables/graphs, comparison and justification.
2. Keep historical question papers, sample papers, additional practice questions and original ATLAS questions as separate source types.
3. Store year, set/code, official source URL, original PDF page, question format, marks, chapter/topic match and verification status for each imported question.
4. Use historical marking schemes as comparison evidence, not as an automatic answer key for a new-session question.
5. Keep the 2026–27 CBSE curriculum and current-session sample paper/marking scheme as the controlling sources when a legacy guide or practice item conflicts.

## Scanned guide OCR — current state and required workflow

- Scanned source: `document_compress 3(1).pdf`
- Page count: 565
- File size in the working container: 59,624,990 bytes (approximately 59.6 MB)
- Existing review notes say the PDF has no searchable text layer; a low-resolution OCR sample for pages 1–36 exists, but the remaining pages and visual correction are outstanding.
- The original file has been located and copied to the working container. It has **not** yet been processed by Adobe OCR.

### Adobe OCR input constraint

The connected Adobe Acrobat OCR action accepts an Adobe asset URN or an HTTPS URL, not a local container path or raw chat attachment reference. The currently materialized file is local, so it cannot be passed directly to the Adobe OCR action.

### Safe next steps

1. Transfer the exact PDF to an approved, accessible HTTPS location or into Adobe Creative Cloud using a supported file-upload route.
2. Run Adobe Acrobat OCR with English (US) as the initial OCR locale unless the page sample shows another language is needed.
3. Poll the Acrobat operation until it returns a final result.
4. Convert the OCR-searchable PDF to structured Markdown with figures enabled where appropriate.
5. Process in page ranges/batches for review, preserving original PDF page numbers.
6. Sample-check OCR against page images, especially tables, maps, names, dates, answer options, symbols and multi-column layouts.
7. Keep raw OCR text separate from corrected text; record corrections and confidence/review status.
8. Never publish guidebook prose or answer keys verbatim. Use the guide privately as a reference and produce independently written, NCERT-grounded ATLAS material.

### Status

**Blocked at Adobe upload hand-off.** The source PDF is available locally, but the Adobe connector cannot ingest that local path. No OCR completion is claimed. Do not use a guessed URL or silently upload the PDF to another cloud service without an approved transfer route.
