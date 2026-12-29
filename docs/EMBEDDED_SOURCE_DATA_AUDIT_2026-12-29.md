# ATLAS source-data audit — embedded teaching package

Date inspected: 2026-12-29  
Input: the supplied `atlas .html` / `ATLAS_STANDALONE.html` source file (1,183,335 bytes).  
Method: parsed the embedded `window.ATLAS` data object and `window.LIB` table registry. This is a data inspection, not a website rebuild or a semantic validation of every lesson/question.

## Verified structural counts from the embedded data

| Measure | Count |
|---|---:|
| NCERT chapter records | 22 |
| Textbook PDF pages represented | 376 |
| Extracted page counts matching PDF page counts | 22 of 22 |
| Extracted text characters | 1,374,319 |
| Original learning-summary/topic seeds | 120 |
| Question-bank entries indexed in chapter records | 1,766 |
| Map-work candidate records | 82 |
| Key-term candidates | 140 |
| Unassigned chapter records | 0 |

These counts establish that records exist and that the recorded page counts agree. They do **not** establish that every extracted character is accurate, every topic summary is complete, every question is unique, every answer is correct, or every map location is in the current board syllabus.

## Chapter-by-chapter inventory

| ID | Chapter | PDF pages | Extracted pages | Text chars | Topic seeds | Q-bank entries | Map candidates | Key-term candidates |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| HIS-01 | The Rise of Nationalism in Europe | 28 | 28 | 99,983 | 7 | 47 | 0 | 7 |
| HIS-02 | Nationalism in India | 22 | 22 | 82,832 | 9 | 90 | 8 | 7 |
| HIS-03 | The Making of a Global World | 28 | 28 | 96,246 | 1 | 34 | 0 | 7 |
| HIS-04 | The Age of Industrialisation | 24 | 24 | 83,258 | 6 | 0 | 0 | 5 |
| HIS-05 | Print Culture and the Modern World | 26 | 26 | 98,207 | 6 | 48 | 0 | 6 |
| GEO-01 | Resources and Development | 12 | 12 | 39,602 | 7 | 0 | 1 | 9 |
| GEO-02 | Forest and Wildlife Resources | 6 | 6 | 17,911 | 6 | 22 | 0 | 7 |
| GEO-03 | Water Resources | 11 | 11 | 31,069 | 5 | 28 | 8 | 5 |
| GEO-04 | Agriculture | 12 | 12 | 32,921 | 6 | 259 | 8 | 7 |
| GEO-05 | Minerals and Energy Resources | 16 | 16 | 43,850 | 5 | 81 | 22 | 8 |
| GEO-06 | Manufacturing Industries | 13 | 13 | 35,238 | 5 | 86 | 19 | 5 |
| GEO-07 | Lifelines of National Economy | 13 | 13 | 37,539 | 2 | 1 | 16 | 6 |
| POL-01 | Power-sharing | 12 | 12 | 63,026 | 5 | 5 | 0 | 4 |
| POL-02 | Federalism | 16 | 16 | 72,777 | 7 | 48 | 0 | 7 |
| POL-03 | Gender, Religion and Caste | 17 | 17 | 85,574 | 6 | 41 | 0 | 5 |
| POL-04 | Political Parties | 17 | 17 | 87,951 | 7 | 220 | 0 | 6 |
| POL-05 | Outcomes of Democracy | 12 | 12 | 64,563 | 5 | 52 | 0 | 5 |
| ECO-01 | Development | 16 | 16 | 52,150 | 5 | 638 | 0 | 6 |
| ECO-02 | Sectors of the Indian Economy | 20 | 20 | 73,195 | 6 | 10 | 0 | 7 |
| ECO-03 | Money and Credit | 16 | 16 | 54,074 | 7 | 49 | 0 | 7 |
| ECO-04 | Globalisation and the Indian Economy | 20 | 20 | 63,190 | 3 | 7 | 0 | 7 |
| ECO-05 | Consumer Rights | 19 | 19 | 59,163 | 4 | 0 | 0 | 7 |

## Coverage gaps that need attention

1. **No indexed questions** appear for HIS-04, GEO-01 and ECO-05. GEO-07 has only one. This may mean missing source coverage, not that the chapters need no practice.
2. Question density is highly uneven: ECO-01 has 638 indexed entries and GEO-04 has 259, while several chapters have fewer than ten. These are index counts, not validated unique questions.
3. Map candidates are concentrated in Geography and HIS-02. Their presence does not prove current-session map-syllabus alignment.
4. Topic seeds are not full lessons. Chapters with only one to three seeds require a topic-level completeness review.
5. Key-term candidate lists are not yet a reviewed, student-ready glossary.
6. The 376-page text extraction may omit diagrams, maps, photographs, layout relationships and special symbols.

## Immediate data-work priorities

- Audit all 22 chapter source/page mappings and preserve the original text unchanged.
- Expand the low-seed chapters first: HIS-03, GEO-07 and ECO-04.
- Investigate zero/low question-bank chapters and distinguish genuine source gaps from extraction/indexing gaps.
- Validate question duplicates, source/year labels, answer keys, marks and chapter tags.
- Reconcile all 82 map candidates against the current-session official map-work requirements; retain pending status where the available list is old.
- Inspect original page images for every diagram/map/visual that ATLAS plans to use.
- Turn key-term candidates into original, reviewed definitions with NCERT page locators.

## Source and copyright controls

The supplied package says the commercial guide text is reference-only. Use it to cross-check concepts and improve original explanations, but do not publish guidebook chapters, distinctive prose or answer banks verbatim. Keep official CBSE questions distinct from third-party and ATLAS-created practice.
