# Plan for a first paper

This is a plan, not a paper. It compares three kinds of paper that could grow out of this project, and what each one still needs. Claude, an AI, drafted it. The choices are for the author to make, with a supervisor or an experienced co-author.

**What exists now cannot be sent to a journal as a review.** An AI chose and read the sources, only the first results of each search were looked at, and a person has checked 5 figures from 3 papers. It is a good pilot. It shows which questions, words and papers matter.

## Three options

| | A. Scoping review | B. Study with users | C. The design rules, tested |
| --- | --- | --- | --- |
| Question | What is known about why people in East Africa start, finish or leave digital systems, and what is missing? | Where do first-time users get stuck in one real system, and why? | Do these rules help people or AI tools find real problems on a screen? |
| Already here | Question, search words, 68 sources, a table of quotes, a list of gaps | A questionnaire, and a draft design for watched sessions | 101 rules with sources, and a checklist |
| Biggest gap | New full searches and a second person to screen | Ethics approval, permission and people | A fair test, with experts or users to compare against |
| People needed | At least two reviewers | A researcher, a supervisor and participants | Several experts in design, working without seeing each other's answers |
| Ethics approval | Usually not needed when only published papers are used. Ask your institution | Needed before anyone takes part | Needed if people take part, including experts. Ask first |
| Main risk | The number of papers grows too large | Too few people, or only happy ones | It shows that rules are followed, not that users do better |

## Suggested choice

Start with **A, the scoping review**, with a narrower question. It uses the most of what is here, and it does not depend on finding users first. B could follow it and test one of the gaps. C needs the rules to settle first.

A scoping review maps what has been studied. It is not made to say which design works best, so the paper should not promise that.

## A. What the scoping review needs

### 1. Narrow the question

Six questions are too many for one paper. One country group, one kind of system and one stage would be enough. For example: first use of public or farming services by phone, in Kenya, Tanzania and Uganda.

### 2. Write and register a protocol first

- Follow a current method guide. A [2021 commentary on scoping reviews](https://pmc.ncbi.nlm.nih.gov/articles/PMC8499488/) says that a protocol, clear rules for inclusion and a full search strategy should come first.
- Register it in public before the new searches, for example on OSF.
- Say openly that this project came first as a pilot, and that some papers are already known.

### 3. Search the databases directly

The searches here used general web search, OpenAlex, Europe PMC and Crossref, and looked only at the first results. That is not enough.

- [ ] Choose the databases with a librarian. Scopus or Web of Science, the ACM Digital Library, PubMed and African Journals Online are likely ones.
- [ ] Write the full search for each database, and have a second person check it.
- [ ] Export every result, remove duplicates, and keep the counts for the flow diagram.
- [ ] Search in Kiswahili and French, or state that as a limit.
- [ ] Report the searches with [PRISMA-S](https://www.prisma-statement.org/prisma-search), which has 16 items.

### 4. Find a second human screener

One well-known [guide to scoping studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC2954944/) says that at least two reviewers should independently review abstracts, and two should review full papers, with a third to settle disagreements. A second session of an AI does not count as that person.

- [ ] Agree the rules, and try them on the same small set first.
- [ ] Record how often the two agree.
- [ ] Give the second person credit as an author if they meet the rules in section 6.

### 5. Read these papers yourself

The author must be able to defend every claim. At the least:

- [ ] Read every paper that ends up in the review, in full.
- [ ] Start with the ones the present findings cite most often: S03, S04, S18, S20, S22, S23, S24, S25, S28, S34, S37, S38, S43, S54, S55 and S56. They are in [the list of sources](../sources/sources.csv).
- [ ] Check each number you use against the paper, and mark it in [evidence.csv](../sources/evidence.csv).
- [ ] Try again for the [papers wanted but not read](../sources/search-log.md#wanted-but-not-read), through a university library.

### 6. Report it properly

- Use [PRISMA-ScR](https://www.prisma-statement.org/scoping), the checklist for scoping reviews. It has 20 essential items and 2 optional ones. Check for a newer version before you start.
- Grades A to E are this project's own. A journal may not accept them. A scoping review does not have to rate the quality of each study, so they can be left out or explained.

## AI: what is allowed and what to say

**An AI cannot be an author.** The [ICMJE](https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html), whose rules many medical journals follow, says that chatbots should not be listed as authors because they cannot be responsible for the work. The people are responsible for all of it, including anything an AI wrote.

An author must meet four tests: a real part in the work, a part in the writing or in checking it closely, final approval, and taking responsibility for it.

Four review organisations, among them Cochrane and JBI, [published a shared position](https://pmc.ncbi.nlm.nih.gov/articles/PMC12594113/) in 2025. AI may be used, with human oversight, if the authors can show that it does not weaken the methods. Any use that makes or suggests a judgement must be reported. Cochrane's rapid review group [advises against](https://pmc.ncbi.nlm.nih.gov/articles/PMC12644243/) relying on AI to do any step entirely by itself.

- [ ] Keep a record of each tool, its version, the dates, the instructions given and what a person checked.
- [ ] Say in the methods what the AI searched, read, extracted or drafted, and in the cover letter if the journal asks.
- [ ] Do not hide that the pilot was made mostly by AI.
- [ ] Rewrite the paper in your own words. Do not paste from this repository.
- [ ] Do not put participants' answers into an AI tool unless the ethics approval and the consent form allow it.

## B. What a study with users needs

- [ ] **Ethics approval first.** NACOSTI's [guidelines](https://www.nacosti.go.ke/nacosti/Docs/QUICK%20DOWNLOADS/GUIDELINES_ON_RESEARCH_LICENSING_AND_INSTITUTIONAL_AFFILIATION_compressed.pdf) (2019) say that research with people needs approval from an accredited ethics committee before the licence application.
- [ ] **A research licence.** NACOSTI's [questions page](https://www.nacosti.go.ke/faqs/) says that everyone who intends to do research in Kenya needs one, students and independent researchers included, with no exemptions. Confirm this with your institution.
- [ ] Permission from the owner of the system, in writing.
- [ ] Advice on Kenya's Data Protection Act, 2019. Its text was not opened for this plan.
- [ ] A reporting guide that fits the method. For interviews, [COREQ](https://www.equator-network.org/reporting-guidelines/coreq/) has 32 items.

**Answers already collected may not be usable.** The present questionnaire was not set up under an ethics approval. Ask the committee before using any earlier answer in a paper. Approval is normally asked for before the study, not after.

## C. What a paper on the rules needs

- [ ] A person checks every rule against its source.
- [ ] A set of real screens, with their problems found separately by experts or by watching users.
- [ ] A comparison: people or AI tools reviewing the screens with the rules and without them.
- [ ] A count of false alarms as well as problems found.
- [ ] A plan written down before the test starts.

## Choosing a journal

No journal is named here, because none was checked. For each one you consider, open its own website and write down:

- [ ] its scope, and two recent papers like yours
- [ ] all fees, and whether authors in Kenya get a waiver
- [ ] its policy on AI use, and where it wants the statement
- [ ] whether it takes scoping reviews, and the word limit
- [ ] whether earlier public versions are allowed, since this project is already online
- [ ] signs that it is a real journal: named editors, clear peer review, and a listing you can confirm

## Order of work

1. Talk to a supervisor or an experienced co-author, and choose one option.
2. Narrow the question.
3. Find the second screener.
4. Write and register the protocol.
5. Search, screen and read.
6. Choose the journal before writing the full draft.
