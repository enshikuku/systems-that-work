# Systems that work

<img src="assets/emmanuel-160.jpg" width="100" height="100" align="right" alt="Emmanuel Shikuku, smiling in a graduation cap and gown">I'm Emmanuel Shikuku. I build websites and systems in Eldoret, Kenya. Here I study how people move through them, and turn what I learn into practical rules for designing the next one.

- **[Answer the questionnaire](https://enshikuku.github.io/systems-that-work/survey/)** if you have used one of my systems. I don't ask for your name.
- **[Read the design rules](https://enshikuku.github.io/systems-that-work/UI-GUIDE.html)** if you are building a page, a form or an app. They are there to help people always know what to do next.
- **[Give the rules to your AI coding tool](AGENTS.md).** There are two lines to paste into your project.
- **[Read the evidence](https://enshikuku.github.io/systems-that-work/GUIDE.html)** if you want to know what the studies say, and how strong each finding is.

This is also the base for a first academic paper. The [plan](paper/PLAN.md) says what it still needs.

## A few things we found

Each finding has a grade for how strong the evidence is. **A** is the strongest and **E** is only our own judgement. Nothing here has reached A.

- **Each step before the first useful result loses people.** In one text message service in Kenya, only 181 of 424 young people had got past the first question after three weeks. *Grade B: several good studies agree.* [Read more](https://enshikuku.github.io/systems-that-work/findings/q2-getting-people-started.html)
- **Real messages are often taken for scams.** In the same service, 30 of the 136 people who had not used it, and who were reached, thought the first message was a scam or spam. *Grade C: one good study, or several weaker ones.* [Read more](https://enshikuku.github.io/systems-that-work/findings/q1-first-visit-trust.html)
- **Reminders often help, but usually only a little.** Sending more of them, or wording them cleverly, adds little. *Grade B: several good studies agree.* [Read more](https://enshikuku.github.io/systems-that-work/findings/q3-coming-back.html)
- **Many people use a system through a helper they trust,** such as a mobile money agent or cybercafe staff. *Grade B: several good studies agree.* [Read more](https://enshikuku.github.io/systems-that-work/findings/q5-cost-devices-and-slow-connections.html)
- **Systems close when the organisation behind them changes or stops paying.** *Grade B: several good studies agree.* [Read more](https://enshikuku.github.io/systems-that-work/findings/q6-why-systems-are-abandoned.html)

## How far to trust this

- **It was made with AI help.** Claude, an AI model, read the 68 studies and reports: 52 in full and the rest in part.
- **People have checked very little of it.** A person has checked 5 figures from 3 papers. The rest have not been checked by a person.
- **No users have taken part yet.** The design rules and the evidence guide are untested with users.
- **It was reviewed by AI, not by a person.** The research and the review used the same family of AI model, so they may share blind spots.

Found a mistake, or a study that disagrees? [Tell us here](https://github.com/enshikuku/systems-that-work/issues). You need a free GitHub account to write. Evidence against a finding is especially welcome.

---

# For researchers and developers

Version 1.1.0. The evidence review is the first edition. The design rules are new in this version, and no person has checked them line by line yet.

## The question

> What makes first-time users in mobile-first, low-bandwidth settings start, return to and finish using a digital system, and what makes them leave?

Much of the common advice on user experience comes from large companies in the United States and Europe. It often assumes fast internet, recent phones and users who already know how apps behave. Many systems in Kenya and East Africa are built for people with none of those. This research asks which advice still holds for them, which does not, and what is missing.

## Method

This is a structured evidence review, not a full systematic review. The search terms, grading rules and later changes are in [PLAN.md](PLAN.md). The first version was written before the main search began.

Emmanuel Shikuku leads this project and is responsible for what it says. Claude, an AI model made by Anthropic, helps with searching, reading, comparing and drafting. Every source used is recorded, along with how much of it was read, so that anyone can check the work. This is a personal project. It does not speak for any employer or institution.

The work was reviewed against the papers on 26 December 2026. The reviewer was a separate session of Claude. It was not a person, and it was not independent in the usual sense. [REVIEW.md](REVIEW.md) lists each point and what changed.

## Stages

| Stage | State |
| --- | --- |
| 1. Plan | Version 0.7, in use |
| 2. Find and screen sources | First search done for all six questions |
| 3. Read and grade | 68 sources recorded, 52 read in full by AI. A person has checked 5 figures from 3 papers. The rest have not been checked by a person. |
| 4. Write findings | Done for all six questions |
| 5. User feedback | Ongoing, through the questionnaire. Observed sessions are [designed](study/design.md) but left for later |
| 6. Guide | [First edition](GUIDE.md), untested with users |

## Living research

The first edition is finished, but the work goes on. From here, feedback from users is used to test the findings.

- **How feedback is collected.** People who have used a system answer the questionnaire online on their own phone, or in person on a device handed to them. Online answers go to a private sheet. The form does not ask for names, phone numbers or email addresses. The steps for running it are in [survey/SETUP.md](survey/SETUP.md).
- **What is published.** Only summaries, in `survey/results/`. Raw answers are never put in this repository. There are no results yet.
- **When findings change.** Only when the evidence calls for it. Each change is logged, with its reason, at the end of [PLAN.md](PLAN.md#changes-to-this-plan). Answers that go against a finding are reported too.
- **What it cannot do.** A questionnaire records what people say, not what they did. It cannot raise a finding to grade A by itself.

## Files

| Where | What it holds |
| --- | --- |
| [UI-GUIDE.md](UI-GUIDE.md) | The design rules, each with an example, a check and a source |
| [AGENTS.md](AGENTS.md) | How AI coding tools should use the rules |
| [GUIDE.md](GUIDE.md) | The evidence, turned into advice for builders |
| [paper/PLAN.md](paper/PLAN.md) | The plan for a first paper |
| [findings/](findings/) | One file per question: [Q1](findings/q1-first-visit-trust.md), [Q2](findings/q2-getting-people-started.md), [Q3](findings/q3-coming-back.md), [Q4](findings/q4-finishing-long-tasks.md), [Q5](findings/q5-cost-devices-and-slow-connections.md), [Q6](findings/q6-why-systems-are-abandoned.md) |
| [sources/sources.csv](sources/sources.csv) | One row per source |
| [sources/evidence.csv](sources/evidence.csv) | The page and a short quote behind each key figure |
| [sources/rejected.md](sources/rejected.md) | Popular claims to handle with care |
| [sources/search-log.md](sources/search-log.md) | Every search made |
| [PLAN.md](PLAN.md), [REVIEW.md](REVIEW.md), [CHANGELOG.md](CHANGELOG.md) | The method, the AI review, and what changed in each version |
| [survey/](survey/) | The questionnaire and [how to run it](survey/SETUP.md) |
| [study/](study/) | Design and consent form for observed sessions, for later |
| `index.html`, `404.html`, `_config.yml`, `_layouts/`, `_includes/`, `assets/` | The website |

## Licence and citation

This work is shared under the [Creative Commons Attribution 4.0 International licence (CC BY 4.0)](LICENSE). You may use and change it if you give credit. Short quotes from papers belong to their authors and publishers.

**My photo and the logo are not covered by CC BY 4.0.** This includes the icons and the sharing image in [assets/](assets/). Please ask before you use them.

To cite it, use [CITATION.cff](CITATION.cff).
