# Q6: Why have digital systems in Africa been abandoned?

**Status: round 2, read by AI.** A person has checked 5 figures from 3 papers. The rest have not been checked by a person. Based on 17 sources, 13 of them read in full. No finding is above B. "Setting" says where the main studies were done. The rules for grades and settings are in [PLAN.md](../PLAN.md#5-reading-and-grading).

## Short answer

Most of the closures we could trace began with the organisation, not the users. Systems closed when money ran out, a manager changed, or nobody acted on what the system reported. We cannot say that well-used systems close: the one closed service with heavy recorded use, in Rwanda, was already losing users.

Users do leave too. They leave when a system gives too little for the effort, adds work, or is not working when they need it.

Two warnings:

- **No trustworthy failure rate was found.** The famous figures are estimates. See [claims to handle with care](../sources/rejected.md).
- **Low use does not always mean failure, and large numbers do not mean safety.** Both appear below.

## Findings

### 1. Systems close when the organisation behind them changes or stops paying

**Grade B** · **Setting: Local**

- **For:** SMS for Life tracked malaria medicine across Tanzania and closed in 2015, after four years at national scale. Insiders blamed cost, a focus on one disease, rival systems and the loss of its supporters in government (S14). This study is interviews and documents. It gives no usage figures, so it does not show that a well-used system closed. Health workers were given phone credit for replying.
- **For:** a city reporting service in Kampala was ended by a new manager who had no part in building it (S13). Low use played a part too: staff felt it cost too much for the few replies it got.
- **For:** Rwanda's babyl phone service recorded 3.9 million consultations and closed in September 2023. Use had already fallen from 1.39 million in 2021 to 0.81 million in 2022. The authors blame reliance on donor money, though they did not study the cause (S15).
- **For:** in Malawi, a health call centre linked to a national chatbot stopped for months because of unpaid bills (S16). In Ghana and Kenya, support for farmers faded when donor money ended (S01).
- **Against:** some systems last. MomConnect in South Africa registered over 1.7 million women, and its team credits government ownership (S18). DHIS2 has been used in 40 African countries (S11), but health ministries require it.
- **Limit:** only S14 and S13 studied why a system closed.
- **Limit:** S14 was paid for by a partner in the system, and S18 was written by its own team.

### 2. Some "low use" is really the system being broken

**Grade C** (lowered from B, see [REVIEW.md](../REVIEW.md)) · **Setting: Local**

- **For:** Malawi's chatbot was down on 407 of 1,070 days, 38% of the study period (S16).
- **For:** in a Kenyan tuberculosis trial, a coding error stopped some people from checking in for more than a year. That made some low use a fault, not a choice (S04).
- **Against:** fixing that error raised daily check-ins only from 9.8% to 10.6% on the platform alone (S04, Appendix F). So most of the low use there was not the fault.
- **For:** MomConnect lost sign-ups when phone menu sessions were never completed (S18). No number is given.
- **Limit:** only one study measured downtime, and few others report it. We cannot say how common this is.

### 3. A phone number is not a steady link to one person

**Grade C** (lowered from B, see [REVIEW.md](../REVIEW.md)) · **Setting: Local**

- **For:** in a Kenyan trial, 32 of the 136 silent participants reached by phone had a number that was not theirs, was shared, or a similar problem (S03).
- **For:** in Johannesburg, 74 of 751 people shared a phone (S22). In Kenya in 2009, 85% used a phone but only about 44% owned one (S21, old).
- **Weak support:** in a year-long Kenyan trial of 428 people, 69 lost their phone and 51 changed number (S20). But the study gave everyone the phone, so people may have treated it differently from their own. Most number changes were people going back to their own SIM card, which points towards steady numbers.
- **Against:** in the same Johannesburg study, 84% did not share. Sharing has probably fallen as phones got cheaper. Newer Kenyan figures are needed.

### 4. People give less when nothing comes back

**Grade C** · **Setting: Local**

- **For:** farmers and staff in Ghana and Kenya said advice that was generic, late or wrong was a main reason for disengaging (S01). Tanzanian health workers liked a claims tool, but payments were low or late (S02).
- **For:** in Kampala, telling volunteers how their reports were used made earlier volunteers 53% more likely to stay active (S17).
- **Limit:** all volunteers in S17 could also win airtime each week.
- **Against:** the same step had no clear effect on new recruits (S17). Even where volunteers were told their reports mattered, only about 10% of prompts were answered (S13).
- **Against:** farmers in Zimbabwe pointed to the cost of phones and data, weak networks and limited skills (S06). They had not started, so this is about joining, not leaving.

### 5. A system that runs beside the old one adds work

**Grade C** · **Setting: Local**

- **For:** Tanzanian staff kept paper forms as well as the digital tool. Workload was the barrier they named most (S02).
- **For:** Tanzania also ran two text-message stock systems at once, which confused staff and set the two against each other (S14).
- **Limit:** both studies are from Tanzania, and both are about staff, not the public.

### 6. The first message can lose people before they begin

**Grade C** · **Setting: Local**

Three weeks into a Kenyan text-message trial, only 181 of 424 people had got past the first question, which asked for a language. Of 136 silent participants reached by phone, 30 had taken the message for a scam or spam (S03). They had already met the team and agreed to take part.

### 7. Human support raises engagement, but not always results

**Grade C** · **Setting: Local**

- **For:** in the tuberculosis trial, people completed 9.5% of daily check-ins on the platform alone and 38.2% when staff followed up (S04). Both figures are affected by the coding error above, though fixing it changed them little.
- **Against:** treatment results improved about as much with the platform alone. Plain daily texts did about as well too, although that result just missed being statistically clear (S04).

### 8. If the institution doesn't use it, its users won't either

**Grade C, old data** · **Setting: Local**

In seven Kenyan public universities, over 90% of students knew about e-learning but only about 35% used it. About 32% of lecturers used it, and two of the seven had an approved policy (S05, data from 2012 to 2014).

## What this suggests for builders

These are judgements drawn from the findings (grade E), not tested rules.

1. Before launch, write down who pays in year two and who takes over if the main supporter leaves.
2. Count downtime beside usage. Otherwise you may blame users for a fault.
3. Ask for reports or data only if someone has the time and power to act on them.
4. Let people change their number and recover an account without the old phone.
5. Name the task the system will **remove** from someone's day.
6. Let people begin without a setup question, and say who is contacting them and why.
7. Measure the result people came for as well as how often they log in.
8. Plan the ending: tell users early and give them another route.

## Corrections to round 1

- **"Farmers left because…" was too strong.** S01 did not follow anyone over time or count reasons. It now says what people reported.
- **The 9.5% and 38.2% check-in rates needed a warning.** Round 1 missed the coding error reported in S04. A later check found that fixing the error raised check-ins only a little.
- **S06 was used as evidence against people leaving over value.** It is about people who never started. This is now stated.
- **Round 1 put most weight on users.** The new closure studies move the main cause towards organisations.
- **Reading levels were set again.** S06 to S12 are now marked Part, with the parts named.

## What is still missing

- Studies that follow the same users over time and ask those who left.
- Closed private apps and start-ups. All the closures above are public or donor systems, so finding 1 may not hold for businesses.
- Any count of how many systems close. Published cases are not a fair sample.
- Kenyan closures in particular. None with a studied cause was found.

Full records are in [sources.csv](../sources/sources.csv), and quotes with pages are in [evidence.csv](../sources/evidence.csv).
