# How to run the questionnaire

**Here to answer it?** [Open the questionnaire](https://enshikuku.github.io/systems-that-work/survey/). This page is for the person who runs it.

A short questionnaire for people who have used a system. Its answers help test the findings in this repository over time.

- `index.html`: the questionnaire. It works on GitHub Pages and loads nothing from other sites.
- `google-sheet-script.gs`: saves online answers to a private Google Sheet.

**Raw answers never go in this repository.** It is public, and even answers without names can point to someone.

## Two ways to use it

| Way | Address | Where answers go |
| --- | --- | --- |
| Online: people answer on their own phone | `https://enshikuku.github.io/systems-that-work/survey/?system=NAME` | Your private Google Sheet |
| In person: you hand over your phone or laptop | The same address with `?collect=1&system=NAME` | That browser only, until you press "Download CSV" |

Replace `NAME` with the system's name. For a name with spaces, write `%20` for each space.

GitHub Pages can show pages but cannot store answers. That is why the online way needs the Sheet. Until it is connected, the online page says it is not open, so nobody's answers are lost. The in-person way works straight away.

## Turn on GitHub Pages

1. In the repository, open **Settings**, then **Pages**.
2. Under "Build and deployment", choose **Deploy from a branch**.
3. Choose **main** and **/ (root)**, then save.

## Connect the Google Sheet

1. Create a new Google Sheet. Do not share it.
2. Open **Extensions**, then **Apps Script**. Replace what is there with `google-sheet-script.gs`, and save.
3. Choose **Deploy**, then **New deployment**, then **Web app**.
4. Set "Execute as" to **Me** and "Who has access" to **Anyone**. Deploy, and allow access when asked.
5. Copy the web app address. In `index.html`, paste it between the quotes in `const ENDPOINT = "";`, then commit and push.
6. Send one test answer. Check that it appears in the Sheet, then delete that row.

To get the CSV, open the `answers` tab, then **File**, **Download**, **Comma-separated values**.

The web app address is visible to anyone who reads the page. It can only add answers, not read them, but someone could send false ones. Look for odd or repeated rows before you count anything.

## Before you share it

- [ ] The system's owner agrees, in writing
- [ ] You have asked whether ethics approval is needed, if you plan to publish the results as research
- [ ] You have checked your duties under Kenya's Data Protection Act, 2019
- [ ] You have decided when raw answers will be deleted, and written it here: [date or period]

## What each column means

| Column | Values |
| --- | --- |
| `response_id`, `survey_version`, `date`, `mode` | Random code; form version; day sent; `online` or `collected` |
| `system`, `came_for`, `change` | The person's own words |
| `last_use` | today, week, month, longer |
| `times` | 1, 2-5, 6+ |
| `finished` | yes, partly, no, ongoing |
| `stopped_where` | first_page, sign_in, middle, near_end, unsure |
| `stopped_why` | One or more, split by `;` |
| `ease` | 5 is very easy, 1 is very hard |
| `genuine` | yes, unsure, scam, forgot |
| `help` | no_need, yes, wanted |
| `again` | choice, must, done, no, unsure |
| `device`, `connection`, `experience` | As shown on the form |
| `knows_builder` | yes or no. Friends often answer more kindly |
| `filled_by` | self or helper |
| `quote_ok` | Quote someone's words only when this is `yes` |
| `consent` | Always yes. Without it nothing is sent |

An empty cell means that the question was skipped or did not apply.

## Which finding each question tests

| Question | Finding |
| --- | --- |
| Did you believe it was real? | [Q1](../findings/q1-first-visit-trust.md) |
| Where and why did you stop? | [Q2](../findings/q2-getting-people-started.md), [Q4](../findings/q4-finishing-long-tasks.md) |
| Will you use it again? | [Q3](../findings/q3-coming-back.md) |
| Phone, connection and help | [Q5](../findings/q5-cost-devices-and-slow-connections.md) |

## Each time you review the answers

1. Download the CSV and keep it outside this repository.
2. Remove test rows, repeats and anything that names a person.
3. Read every written answer before counting anything.
4. Look at one system at a time. With fewer than 30 answers, give numbers of people, not percentages.
5. Do not publish a group smaller than 5 people.
6. Look for answers that go **against** our findings, and report them too.
7. Write `survey/results/YYYY-MM.md`: how people were found, how many answered, what they said, what changed, and the limits.
8. Update a finding only when the evidence calls for it, and log the change in PLAN.md.

## What this cannot show

- **People who left are mostly missing.** Those who still use a system are easier to reach, so results will look better than the truth. Try to reach people who stopped.
- It records what people say, not what they did. Compare it with the system's own records where you can.
- People who chose to answer do not stand for all users. These answers cannot raise a finding to grade A by themselves.

If you change a question, change `VERSION` in `index.html`. If you add or rename one, change `COLUMNS` in the script as well, and start a new Sheet.
