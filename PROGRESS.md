# Progress

To continue in a new session, say "Continue from PROGRESS.md".

## Done

- Step 1: clean-up.
- Step 2: plan updated to version 0.3.
- Step 3, Q6: findings, sources S01 to S22, evidence, search log, corrections to round 1.
- Step 3, Q5: findings, sources S23 to S37.
- Step 3, Q2: findings, sources S38 to S44.
- Step 3, Q3: findings, sources S45 to S52.
- Step 3, Q4: findings, sources S53 to S60.
- Step 3, Q1: findings, sources S61 to S68.
- Step 4: draft guide, draft study design, draft consent form, final audit.
- AI review, 26 December 2026: all nine points worked through. The reviewer was a separate session of Claude. It was not a person, and it was not independent in the usual sense. The research and the review used the same family of AI model, so they may share blind spots. See [REVIEW.md](REVIEW.md).
- A person's checks, 26 December 2026: A person has checked 5 figures from 3 papers. The rest have not been checked by a person. They are marked in the column checked_by_person of evidence.csv.
- Release 0.1.0, marked as a pre-release: licence, citation file and evidence files merged.
- Release 1.0.0, "First edition: evidence review", 26 December 2026. No user has taken part, and the guide is untested with users. The questionnaire in survey/ was added, and GitHub Pages serves it.

## Next

- Before asking anyone to answer the questionnaire, finish the checklist in survey/README.md. It includes the owner's written agreement and a date for deleting raw answers, which is still blank.
- The online questionnaire was connected to the private Google Sheet on 26 December 2026. Delete the test row, whose system is "TEST - delete this row". It is not an answer from a user.
- After each review of the answers, write `survey/results/YYYY-MM.md` and log any change to a finding in PLAN.md.
- Read the Kenyan health information system paper (Karuri and others, 2014) in full, and decide whether it belongs in Q6.
- A person checks the remaining key figures in evidence.csv against the papers. Start with the grade B findings.
- Later, for the observed sessions: decide on ethics approval, a research permit and the system to test. See study/design.md.
- Have the consent form translated into Kiswahili and checked.
- Try the papers under "Wanted but not read" through a library.

## Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 25 December 2026 | Findings with good African studies are held at B, not A | The plan keeps A for figures a person has checked |
| 26 December 2026 | The grade now means strength of evidence only. Setting is a separate label | The plan and the findings used B in two different ways |
| 26 December 2026 | One good study plus small, short or non-random ones is grade C. Q1.1, Q1.5, Q2.2, Q3.5, Q6.2 and Q6.3 went from B to C | Most careful option |
| 26 December 2026 | Q5.1 was split into Q5.1a and Q5.1b, both grade C, and the other numbers kept | Links and notes to the other findings still make sense |
| 26 December 2026 | Q6.1 kept at B after rewording | Two studies read in full looked at why a system closed, and both point to the organisation. No reviewer point was found to be wrong |
| 26 December 2026 | Four rows in evidence.csv are marked as checked by a person, for five figures | One S20 row holds both 53% and 40% |
| 26 December 2026 | Grade A also needs a direct test of the claim. All grades stay as they were | A person's check alone never raises a grade |
| 26 December 2026 | No new sources were added | No correction needed one |
| 25 December 2026 | "Full (AI)" is used only when all of the main text was read. Otherwise the level is "Part" and names the parts | Most careful option |
| 25 December 2026 | A finding needs at least two "Full (AI)" sources to reach B | A "Part" source may hide a limit |
| 25 December 2026 | Page numbers in evidence.csv are the page of the PDF file, not the printed page. Web versions use the section heading | A reviewer can find them the same way |
| 25 December 2026 | Every quote is matched by script against the paper's text before it is saved | Stops misquotes. It does not prove the claim is fair |
| 25 December 2026 | Semantic Scholar refused our searches, and no account or key was created | OpenAlex, Europe PMC and Crossref were used instead |
| 25 December 2026 | S34: raw averages are quoted, not adjusted ratios | Some of the paper's adjusted ratios are far larger than its raw averages suggest |
| 25 December 2026 | The Okonkwo thesis on why Africans stop using apps was set aside | Two of its tables show identical counts for different questions. See rejected.md |
| 25 December 2026 | The guide gives the grade of the finding, not of the advice | Few studies tested the advice itself |
| 25 December 2026 | "Full (AI)" counts include S04, whose appendices were not read | All of its main text was read |
| 25 December 2026 | The search stopped at 68 sources, above the target of 40 to 60 | Q1 came last and still needed direct trials |

## Release audit, version 1.0.0, 26 December 2026

- Source IDs, grades in GUIDE.md against findings/, and links between files (survey/ included): all pass.
- All 244 quotes in evidence.csv were matched to their papers again by script, on the page or section given.
- Four rows are marked as checked by a person. They hold five figures. No new checks were added.
- 74 web links were tested by script and 68 opened, one of them on a second try. Six sites refused the script (code 403). A person should click these six.
- The questions in survey/ were not changed. No raw answers are in the repository.

## Release audit, version 0.1.0, 26 December 2026

- Source IDs, grades in GUIDE.md against findings/, and links between files: all pass.
- All 244 quotes in evidence.csv were matched to their papers again by script, on the page or section given.
- Four rows are marked as checked by a person. They hold five figures.
- 74 web links were tested by script and 68 opened, one of them on a second try. Six sites refused the script (code 403). A person should click these six.

## Audit after the review, 26 December 2026

- Source IDs, grades in GUIDE.md against findings/, and links between files: all pass.
- Every new quote was matched to its paper by script.
- Figures in findings/ were compared with evidence.csv. Most of those still flagged are rounded or worked out from figures in the rows. Two have no row of their own: 20% of phones in developed regions (S27) and 28 people (S67).
- The two new web links open. The other links were not tested again.

## Final audit, 25 December 2026

- Every source ID in findings/ and GUIDE.md is in sources.csv.
- Every grade in GUIDE.md matches its finding, and every link between files works.
- Figures in findings/ were compared with evidence.csv by script. Five missing rows were added. Some figures are rounded or summed from those rows.
- 74 web links were tested by script and 64 opened directly. Nine sites refused the script (code 403), including BMJ Open, ACM, eScholarship, ResearchGate and Microsoft. One timed out and opened on a second try. A person should click the nine.
- The header of Q6 claimed 22 sources, 14 read in full. It cites 16, 13 read in full. Corrected.
- S68 now links to the PDF that was opened.
- The script checks that quotes exist. It cannot check that a claim is fair to its paper.
