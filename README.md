# Systems that work

## Start here

- **Used one of our systems?** [Answer the questionnaire](https://enshikuku.github.io/systems-that-work/survey/).
- **Building something?** Read the [guide](GUIDE.md).
- **Want the evidence?** See the [findings](#status), one file per question.
- **About to quote a popular claim?** Check the [claims to avoid](sources/rejected.md) first.

Version 1.0.0, the first edition. It is an evidence review only. **No user has taken part, and the guide is untested with users.** A person has checked 5 figures from 3 papers. The rest have not been checked by a person.

## About

A builder's research on why people start, return to and finish using digital systems, and why they leave.

A system works when the person it was built for finishes what they came to do, on the phone and connection they really have, and would choose to use it again. This project tests that idea against evidence and turns what holds up into guidance for people who build.

## Why this exists

Much of the common advice on user experience comes from large companies in the United States and Europe. It often assumes fast internet, recent phones and users who already know how apps behave.

Many systems in Kenya and East Africa are built for people with none of those. This research asks which advice still holds for them, which does not, and what is missing.

## The question

> What makes first-time users in mobile-first, low-bandwidth settings start, return to and finish using a digital system, and what makes them leave?

The method, search terms and grading rules are in [PLAN.md](PLAN.md). The first version was written before the main search began, and later changes are listed at its end.

## Status

| Stage | State |
| --- | --- |
| 1. Plan | Version 0.6, in use |
| 2. Find and screen sources | First search done for all six questions |
| 3. Read and grade | 68 sources recorded, 52 read in full by AI. A person has checked 5 figures from 3 papers. The rest have not been checked by a person. |
| 4. Write findings | [Q1](findings/q1-first-visit-trust.md), [Q6](findings/q6-why-systems-are-abandoned.md), [Q5](findings/q5-cost-devices-and-slow-connections.md), [Q2](findings/q2-getting-people-started.md), [Q3](findings/q3-coming-back.md), [Q4](findings/q4-finishing-long-tasks.md) |
| 5. User feedback | Ongoing, through a [questionnaire](https://enshikuku.github.io/systems-that-work/survey/). No one has answered yet. Observed sessions are [designed](study/design.md) but left for later |
| 6. Guide | [First edition](GUIDE.md), untested with users |

The work was reviewed against the papers on 26 December 2026. The reviewer was a separate session of Claude. It was not a person, and it was not independent in the usual sense. The research and the review used the same family of AI model, so they may share blind spots. [REVIEW.md](REVIEW.md) lists each point and what changed.

## Living research

The first edition is finished, but the work goes on. From here, feedback from users is used to test the findings.

- **How feedback is collected.** People who have used a system fill in a short [questionnaire](https://enshikuku.github.io/systems-that-work/survey/). They can do it online on their own phone, or in person on a device handed to them. Online answers go to a private sheet. The steps for running it are in [survey/SETUP.md](survey/SETUP.md). The form does not ask for names, phone numbers or email addresses.
- **What is published.** Only summaries, in `survey/results/`. Raw answers are never put in this repository. There are no results yet.
- **When findings change.** Only when the evidence calls for it. Each change is logged, with its reason, at the end of [PLAN.md](PLAN.md#changes-to-this-plan). Answers that go against a finding are reported too.
- **What it cannot do.** A questionnaire records what people say, not what they did. It cannot raise a finding to grade A by itself.

[CHANGELOG.md](CHANGELOG.md) lists what changed in each release.

## How it is made

Shikuku Emmanuel leads this project and is responsible for what it says. Claude, an AI model made by Anthropic, helps with searching, reading, comparing and drafting. Every source used is recorded, along with how much of it was read, so that anyone can check the work.

This is a personal project. It does not speak for any employer or institution.

## Licence and citation

This work is shared under the [Creative Commons Attribution 4.0 International licence (CC BY 4.0)](LICENSE). You may use and change it if you give credit. Short quotes from papers belong to their authors and publishers.

To cite it, use [CITATION.cff](CITATION.cff).

## Corrections

If you find an error, a missing study or a source that disagrees, please open an issue. Evidence against a finding is especially welcome.
