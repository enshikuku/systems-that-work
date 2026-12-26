# Q2: What helps people get started, and what stops them?

**Status: read by AI.** A person has checked 5 figures from 3 papers. The rest have not been checked by a person. Based on 13 sources, 10 of them read in full. No finding is above B. "Setting" says where the main studies were done. The rules for grades and settings are in [PLAN.md](../PLAN.md#5-reading-and-grading).

## Short answer

Every step before the first useful result loses people. Language questions, passwords, email accounts and long menus all do it. Some people stop because they do not understand what they are being asked to do.

Help from a person at the start gets more people in. That is not the same as keeping them. In several studies, use fell back soon after the help ended.

## Findings

### 1. Steps before the first useful result lose people

**Grade B** · **Setting: Local**

- **For:** in a text message trial in Kwale, Kenya, only 181 of 424 young people had chosen a language three weeks after the first message. The authors call the menu a design flaw (S03). The team later moved people on after a day without an answer. The service was free, so cost does not explain the loss.
- **For:** in Johannesburg, 751 people were invited to use a health web app that cost no data. 531 logged on, many with help, and 412 registered (S22).
- **For:** in Uganda, 44 of 49 health workers found registration in a reporting app too long. A complex password and the need for an email account were named (S41). After training, they found the rest of the app easy.
- **For:** in South Africa's national service for mothers, many sign-ups were lost because the USSD session was never finished. No number is given (S18).
- **For:** in Tanzania, 46.4% of people who tested a phone menu agreed that having many screens puts them off (S28). The tests had 56 people in all, picked for convenience. The paper does not say how many answered this question.
- **Against:** later steps lose people too. In Johannesburg, 295 got counselling and only 168 reported a result (S22).
- **Limit:** S41 and S28 report what people said, not what they did. We found no experiment that removed a sign-up step and measured the result in a setting like ours.

### 2. Help from a person gets more people in

**Grade C** (lowered from B, see [REVIEW.md](../REVIEW.md)) · **Setting: Mixed**

- **For:** in Bangladesh, 815 pairs of migrants and their families took part in a randomised experiment. A lesson of 30 to 45 minutes, with help to enrol, raised use of mobile money by 47.5 percentage points, from 21% (S42). People were also paid about US$3 once they had done practice transfers. The payment did not depend on using the service afterwards.
- **For:** in rural Tanzania, 33% of 31 households with a trained helper used a phone directory, against 12% of 371 without one (S28). The groups were unequal and not random. The agents were paid about US$4 each for the month, and households in both groups had been trained in person.
- **For:** in Switzerland, all 15 patients helped in person started using an app. By email it was 10 of 16, and with a video 13 of 17 (S40). The groups were not random.
- **For:** in Uganda, 1.9% of cold automated calls led to a finished survey. After a call from a person, 44.9% of those who agreed to try again finished (S38). Most of that gap may come from who agreed, not from the call. Everyone called was also offered airtime worth US$1.30 to finish.
- **Limit:** only S42 is a large random trial, and it is from Bangladesh. The lesson, the enrolment help and the payment came together, so we cannot say which one worked. S42 was read in part.

### 3. Help at the start does not clearly keep people

**Grade C** · **Setting: Mixed**

- **For:** in a Tanzanian parenting programme, 97.1% finished the first module, which was done with help in person. People got US$2 and 1 GB of data a month. Only 45.8% finished the second, and 7.9% finished all 12 (S44).
- **For:** in the same trial, extra smartphone lessons had no clear effect by themselves (S34). S34 and S44 are one study, not two.
- **For:** in the Swiss study, the three groups showed no clear difference in how long people kept using the app (S40). It was too small to rule one out.
- **For:** in Uganda, people who picked up were less likely to finish the survey after the human call than before it: 50.3% against 65.2% (S38).
- **Against:** the Bangladesh lesson raised use measured over a year. But the money men sent this way rose 11 times as much as the money women sent (S42).

### 4. A small first try with no conditions can beat a reward for later

**Grade C** · **Setting: Local**

- **For:** in Ethiopia, 1,675 people had signed up for mobile money but never used it. A small gift, placed in the account with no conditions, made 9.3 percentage points more people use it at least once. A reward for making three payments had no clear effect (S43).
- **Against:** the gift did not raise the number or value of payments, and the study lasted three weeks (S43).
- **Against:** in Zambia, airtime raised the share who finished a first survey, by a ratio of 1.35. It made no difference to the second survey, three months later (S39).

### 5. Some people stop because they do not understand what to do

**Grade B** · **Setting: Mixed**

- **For:** in Uganda, 196 of 773 people who did not finish an automated call (25.4%) said they did not understand the instructions (S38).
- **For:** across India, the Philippines, South Africa and Kenya, 56 of 90 people with little schooling could not at first use menus with levels (S23, published in 2011). Many also feared pressing the wrong key.
- **For:** in rural Tanzania, 53.8% of the households that used USSD said they need help with it at least sometimes (S28). Another 32% of the 1,014 households did not use USSD at all.
- **Limit:** the people in S38 had been offered airtime to finish, and those in S23 were paid for their time. Even so, many stopped or got stuck.
- **Limit:** none of these studies tested clearer instructions against the original ones.

### 6. People first ask "is this a scam?"

**Grade C** · **Setting: Local**

- **For:** in the Kwale trial, 30 of the 136 non-users who were reached had taken the first message for a scam (S03).
- **Against:** in Uganda, few people gave this reason for not finishing an automated call. Far more were busy or confused (S38).

[Q1](q1-first-visit-trust.md) looks at trust in more depth. It grades the claim that real messages are often taken for scams at C.

### 7. The moment of contact matters

**Grade C** · **Setting: Local**

- **For:** being busy was the top reason for not finishing an automated call in Uganda, given by 332 of 773 people (43.0%) (S38).
- **Limit:** "I was busy" is also a polite answer. The study did not test different times.

## What this suggests for builders

These are judgements drawn from the findings (grade E), not tested rules.

- Give one useful result before asking for an account.
- Count how many people are lost at each step before the first result. Fix the worst one first.
- Do not ask for an email address or a complex password unless the task truly needs one.
- Guess the language and let people change it, so that a question does not block the way.
- Plan for a helper at the start. Then plan separately for the second visit.
- Watch five people with little schooling try the first screen.
- Let a person who is busy stop and carry on later.

## Where common advice does not hold

- **"Good onboarding drives retention."** We found no study in a setting like ours that shows this. Findings 2 and 3 suggest that starting and staying are separate problems.
- **"Reward people for completing the first few actions."** In the one experiment we found, this had no clear effect (S43).

## What is still missing

- A test in East Africa of using a system with and without an account.
- A test of guided first use against no guidance, with use measured months later.
- Evidence on one-time codes, PINs and forgotten passwords among first-time users.
- Studies that watch people in their first minutes instead of asking them afterwards.

Full records are in [sources.csv](../sources/sources.csv), and quotes with pages are in [evidence.csv](../sources/evidence.csv).
