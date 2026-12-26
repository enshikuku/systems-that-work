# Research plan

Version 0.7, 26 December 2026.

Changes made after the search begins will be listed at the end of this file, with the reason for each.

## 1. Question

**Main question:** What makes first-time users in mobile-first, low-bandwidth settings start, return to and finish using a digital system, and what makes them leave?

| No. | Sub-question |
| --- | --- |
| Q1 | What makes people trust and try a system on their first visit? |
| Q2 | What helps a new user reach a first useful result? |
| Q3 | What brings people back, and which methods stop working or do harm? |
| Q4 | What helps people finish long tasks, such as courses, applications and plans? |
| Q5 | How do data cost, connection, device, language and digital experience change the answers to Q1 to Q4? |
| Q6 | Why have digital systems in Africa been abandoned, by users or by the people running them? |

## 2. Scope

**Included:** websites, web applications and mobile apps for information, learning, work and public or agricultural services.

**Not included:** games, social media feeds, gambling, and systems whose main aim is time spent on screen.

**Key terms**

| Term | Meaning here |
| --- | --- |
| Start | Completing a first useful task, not only registering |
| Return | Coming back by choice after the first session |
| Finish | Reaching the goal the person came with |
| Leave | Stopping before the goal is reached |

Someone who stops because they already have what they need has not failed, and neither has the system. Studies that ignore this difference will be marked.

## 3. Type of study

This is a structured evidence review. The first edition is the review only, and no user has taken part in it. User feedback is collected after it, through a questionnaire. A small study that watches people use a system is left for later.

It is not a full systematic review. Those normally use several independent reviewers and complete database access. This project has one lead and AI assistance, and it will not claim more than that allows.

## 4. Finding sources

### Where

- **Academic:** Google Scholar, Semantic Scholar, PubMed Central, arXiv, African Journals Online, ACM Digital Library, and open university repositories, including Kenyan ones
- **Field and policy:** World Bank, FAO, GSMA, ITU, Communications Authority of Kenya, Kenya National Bureau of Statistics
- **Practice:** Nielsen Norman Group, Baymard Institute, GOV.UK, HTTP Archive
- **Following references:** the reference lists of the strongest papers, and later papers that cite them

### Search terms

Terms from each column are combined.

| Setting | System | Outcome |
| --- | --- | --- |
| Kenya, East Africa, Sub-Saharan Africa | mobile app, web platform | adoption, first use |
| low bandwidth, data cost | e-learning, online course | retention, continued use |
| low digital literacy, first-time user | e-government, digital agriculture | completion, dropout |
| rural, low-income | website, portal | abandonment, non-use, failure |

Each search is logged with its date, place, exact words and number of results looked at.

### Keep or reject

**Keep** a source if it reports original data or is a review of such studies, explains its method, and helps answer Q1 to Q6.

**Reject** a source if:

- it gives figures with no traceable origin
- it mainly sells a product and shows no method
- its method cannot be found
- a fuller version of the same study is available

Studies from 2015 onwards are preferred. Older work is kept when it is the original source of an idea still in use.

Rejected sources that are widely quoted will be listed with the reason, because knowing which popular claims do not hold up is useful in itself.

### Balance

- Aim for 40 to 60 sources read, with at least one in three about Africa.
- For every main finding, search on purpose for evidence against it.
- Stop searching a sub-question when new sources no longer add new findings.

These are targets. The final numbers will be reported even if they fall short.

## 5. Reading and grading

Each source gets one record: reference, link, country, people studied, sample size, method, main result, limits, who paid for it, and which sub-question it answers.

**How much was read** is always stated:

| Level | Meaning |
| --- | --- |
| Full | The whole paper or report, read by a person |
| Full (AI) | The complete text was downloaded and read by an AI tool. Supports a finding up to grade B |
| Assisted | An AI tool read the text and returned a summary. Supports a provisional finding only, until a person checks the original |
| Part | Named sections only |
| Abstract | Summary only; cannot support a main finding alone |

**How strong each finding is.** The grade is about the strength of the evidence, and nothing else:

| Grade | Meaning |
| --- | --- |
| A | Several good studies agree, at least one tested the claim directly, and a person has checked the key figures |
| B | Several good studies agree, but the other two conditions for A are not both met |
| C | One good study, or several weaker ones that agree |
| D | Mixed or disputed results |
| E | The author's judgement, with no direct evidence |

A person's check alone never raises a grade. It confirms that a figure was copied correctly. It does not make the evidence stronger.

A finding that rests on one good study, with others that are small, short or not random, is graded C.

**Where the evidence comes from** is a separate label:

| Setting | Meaning |
| --- | --- |
| Local | The main studies were done in Africa |
| Mixed | The main studies come from Africa and from elsewhere |
| Borrowed | The main studies were done outside Africa, or tested phones and pages in many countries |

"Local" does not mean proven for Kenya. The country of each study is in the findings and in sources.csv.

No finding is graded above C while its main sources are still at the Assisted or Abstract level.

Findings that rest on Full (AI) sources can reach grade B. Grade A also needs a direct test of the claim and a person's check of the key figures. A person has checked 5 figures from 3 papers. The rest have not been checked by a person.

Findings from other settings are never presented as proven for Kenya. They carry the label Borrowed or Mixed, whatever their grade.

**Decisions made while judging the evidence**

- A finding needs at least two sources at Full (AI) to reach B. A source read in part may hide a limit.
- Full (AI) is used only when all of the main text was read. Otherwise the level is Part, and names the parts. One source, S04, counts as Full (AI) although not all of its appendices were read.
- Page numbers in evidence.csv are the page of the PDF file, not the printed page. Web versions use the section heading.
- Every quote was matched by script against the paper's text. This stops misquotes. It does not prove that a claim is fair to its paper.
- For S34, raw averages are quoted, not adjusted ratios. Some of its adjusted ratios are far larger than its raw averages suggest.
- The Okonkwo thesis on why Africans stop using apps was set aside, because two of its tables show the same counts for different questions. See [claims to handle with care](sources/rejected.md).
- Q6.1 stays at B. Two studies read in full looked at why a system closed, and both point to the organisation.
- Q5.1 was split into Q5.1a and Q5.1b, both grade C. The other numbers stayed the same, so that older links still make sense.
- The guide shows the grade of the finding, not of the advice, because few studies tested the advice itself.
- Semantic Scholar refused our searches. OpenAlex, Europe PMC and Crossref were used instead.
- The search stopped at 68 sources, above the target of 40 to 60. Q1 came last and still needed direct trials.

## 6. Feedback from users

No user has taken part so far. This stage has two parts.

**Now and ongoing: the questionnaire.** People who have used a system answer the short questionnaire in [survey/](survey/SETUP.md). Raw answers stay out of this repository. Only summaries are published, in `survey/results/`. A finding changes only when the evidence calls for it, and each change is logged at the end of this file.

The answers show what people say, not what they did, and people who left are hard to reach. They cannot raise a finding to grade A by themselves.

**Later: observed sessions.** These wait until users are available. The full design is in [study/design.md](study/design.md). In short:

- Two rounds of about five people, with changes made between rounds
- A mix of experienced users and people new to online systems
- Their own phones and normal connections
- Realistic tasks, thinking aloud, with a short interview afterwards
- A follow-up about two weeks later to learn who returned and why

A study this small can show what goes wrong and why. It cannot show how common a problem is, and no percentages will be drawn from it.

**Before anyone takes part in the observed sessions**

- [ ] Ask a supervisor whether ethics approval is needed, and get it in writing if so
- [ ] Get permission from the owner of the system being tested
- [ ] Prepare a plain-language consent form, including the right to stop at any time
- [ ] Check duties under Kenya's Data Protection Act, 2019
- [ ] Decide how notes are stored and when they are deleted

The questionnaire has its own checklist in [survey/SETUP.md](survey/SETUP.md#before-you-share-it).

No names, contacts, recordings, account screenshots, raw notes or raw answers will be placed in this repository.

## 7. What will be published

```
systems-that-work/
├── README.md
├── PLAN.md
├── sources/
│   ├── search-log.md      every search made
│   ├── sources.csv        one row per source
│   ├── evidence.csv       page and short quote for every key figure, and whether a person checked it
│   └── rejected.md        weak or rejected claims and why
├── findings/              one file per sub-question
├── index.html             home page of the website, with its layout and style files
├── survey/                questionnaire, and summaries of answers in results/
├── study/                 design and consent form for the observed sessions, for later
├── GUIDE.md               the final guide for builders
├── REVIEW.md              the AI review and what changed
├── CHANGELOG.md           what changed in each release
├── CITATION.cff           how to cite this work
└── LICENSE.md             what people may and may not do with this work
```

## 8. Stages

| Stage | Finished when |
| --- | --- |
| 1. Plan | The question, scope and grading rules are agreed |
| 2. Find and screen | Every sub-question has been searched and the log is complete |
| 3. Read and grade | Every kept source has a record |
| 4. Findings | Each sub-question has an answer, its grade, and the evidence against it |
| 5. User feedback | Ongoing, with no end date. Each review of the answers is published in survey/results/. The observed sessions come later |
| 6. Guide | Every recommendation links to a finding and its grade |

## 9. Known limits

- One person leads the review, so personal bias is possible. The log and grades are public so that others can check them.
- Some papers are behind paywalls. Those that cannot be reached will be listed.
- AI tools can misread a source. Figures behind main findings will be checked against the original by a person.
- Published studies favour successes. Q6 looks for failures to balance this.
- Searches are mainly in English, so work in Kiswahili and French may be missed.

## Changes to this plan

| Date | Change | Reason |
| --- | --- | --- |
| 25 December 2026 | Added the reading level "Assisted", and capped findings that rest on it at grade C | In round 1, papers were read through an AI tool that returns summaries. Calling that "Full" would overstate it |
| 25 December 2026 | Round 1 used general web search instead of the listed academic databases | Those databases still need to be searched directly before Q6 is complete |
| 25 December 2026 | Added the reading level "Full (AI)": the complete text was downloaded and read by an AI tool | Reading the actual paper is stronger than reading a summary of it ("Assisted"), but it is not the same as a person reading it ("Full") |
| 25 December 2026 | Findings resting on "Full (AI)" sources can reach grade B. Grade A needs a person to have checked the key figures | AI tools can misread a source, so the top grade is kept for figures a person has confirmed |
| 25 December 2026 | Added sources/evidence.csv, with the columns source_id, question, claim, figure, page_or_section, short_quote (under 25 words) and supports_or_opposes | A reviewer can go straight to the page behind each key figure |
| 26 December 2026 | The grade now means strength of evidence only. A new label, Local, Mixed or Borrowed, shows the setting | The plan said B meant "no study in a setting like ours", but the findings and the guide used B for African studies too. A review pointed this out. The reviewer was a separate session of Claude. It was not a person, and it was not independent in the usual sense. The research and the review used the same family of AI model, so they may share blind spots. |
| 26 December 2026 | Added the rule that one good study plus small, short or non-random ones is grade C | Six findings had been graded B on that kind of evidence. See [REVIEW.md](REVIEW.md) |
| 26 December 2026 | Grade A now needs three things: several good studies agree, at least one tested the claim directly, and a person has checked the key figures. A person's check alone never raises a grade. No grades changed | Checking that a figure was copied correctly does not make the evidence stronger |
| 26 December 2026 | Added the column checked_by_person to sources/evidence.csv. In sources.csv, "Partly" means a person has checked some figures from that paper | Readers can see exactly which figures a person has confirmed |
| 26 December 2026 | The first edition is an evidence review only. Stage 5 is now ongoing user feedback through [survey/](survey/SETUP.md). The observed sessions in [study/design.md](study/design.md) are left for later | No users are available yet |
| 26 December 2026 | Moved the decisions about judging evidence from PROGRESS.md, a file of working notes, into section 5, and deleted that file. No grades changed | Readers can find every rule in one place |
