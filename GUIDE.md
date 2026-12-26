# Evidence: a guide for builders

If you build websites, apps or phone services, this is for you, above all if the people using them are in Kenya or East Africa, on cheap phones and slow internet, or doing it for the first time. I'm Emmanuel, and I build them too. I wanted to know what is true for people here, and not only in America and Europe.

**No user has taken part in this work, and this guide is untested with users.** Claude, an AI, did the reading and helped me write it. There are 68 studies and reports behind it, 52 read in full and the rest in part. I've checked five numbers in three of the papers myself, and nobody has checked the rest by hand. Feedback from users will be [collected over time](PLAN.md#6-feedback-from-users).

Looking for rules about forms, buttons and error messages? They are in the [design rules](UI-GUIDE.md). This page holds the evidence on people and systems.

## How to read it

Each piece of advice links to the finding behind it and shows that finding's grade.

| Grade | Meaning |
| --- | --- |
| A | Several good studies agree, at least one tested the claim directly, and a person has checked the key figures. **Nothing here has reached A.** |
| B | Several good studies agree, but the other two conditions for A are not both met |
| C | One good study, or several weaker ones |
| D | The studies disagree |
| E | Our own judgement |

The grade is about how strong the evidence is. A separate label says where it comes from:

| Setting | Meaning |
| --- | --- |
| Local | The main studies were done in Africa |
| Mixed | They come from Africa and from elsewhere |
| Borrowed | They were done outside Africa, or tested phones and pages in many countries |

**The grade belongs to the finding, not to the advice.** Going from "this is what happened" to "so do this" is always a judgement, and few studies tested the advice itself.

Part 1 is marked Local or Mixed. Part 2 is borrowed from other places and may not hold here. You'll also see codes such as Q2.1, which means finding 1 under question 2. And two words that may be new: **USSD** is the menus you open by dialling a code such as `*123#`, which work on almost any phone, without internet. **Onboarding** is the first steps that show a new user how a system works.

## If you only do five things

None of these five has been properly tested as advice. Each one is a judgement about what to do, given the finding.

**1. Give people something useful before you ask for an account.** Steps before the first useful result lose people. ([Q2.1](findings/q2-getting-people-started.md#1-steps-before-the-first-useful-result-lose-people), grade B, Local) No study turned up here that removed the account and measured what happened.

**2. Say who you are, through a channel people already know, before you message them.** Otherwise your real message may be taken for a scam, as often happens. ([Q1.1](findings/q1-first-visit-trust.md#1-real-messages-are-often-taken-for-scams), grade C, Local) There was no trial of a known sender against an unknown one that measured real use.

**3. Do not make a download the first step.** Some people resist downloading an app, even one they like once it is installed. ([Q5.1b](findings/q5-cost-devices-and-slow-connections.md#1b-some-people-resist-downloading-an-app-even-one-they-like), grade C, Local) That rests mainly on one study, where people chose for themselves.

**4. Design for the helper as well as the user.** Many people use a system through a helper they trust. ([Q5.4](findings/q5-cost-devices-and-slow-connections.md#4-many-people-use-a-system-through-a-helper-they-trust), grade B, Local) This one has had a small try, with 31 households and paid agents. Use was higher, but the trial was not built to prove it. A "helper mode" is untested.

**5. Agree who pays and who is in charge in year two.** Systems close when the organisation behind them changes or stops paying. ([Q6.1](findings/q6-why-systems-are-abandoned.md#1-systems-close-when-the-organisation-behind-them-changes-or-stops-paying), grade B, Local) No study compared systems with and without such an agreement.

## Part 1: at least partly from settings like ours

"Like ours" means Africa, and mostly Kenya, Tanzania and Uganda. Your own users may still be different.

### Before you launch

| Do this | Because | Finding | Grade | Setting |
| --- | --- | --- | --- | --- |
| Write down who pays and who takes over if the main supporter leaves | National and city systems closed when leaders changed or money ran out | [Q6.1](findings/q6-why-systems-are-abandoned.md#1-systems-close-when-the-organisation-behind-them-changes-or-stops-paying) | B | Local |
| Name the old task your system removes | Staff who keep paper and digital records name workload as a top barrier | [Q6.5](findings/q6-why-systems-are-abandoned.md#5-a-system-that-runs-beside-the-old-one-adds-work) | C | Local |
| Make sure the staff behind the system use it too | Where few lecturers used e-learning, few students did | [Q6.8](findings/q6-why-systems-are-abandoned.md#8-if-the-institution-doesnt-use-it-its-users-wont-either) | C, old | Local |

### The first contact

| Do this | Because | Finding | Grade | Setting |
| --- | --- | --- | --- | --- |
| Let people hear about you from a known place before the first message | Real messages are often taken for scams | [Q1.1](findings/q1-first-visit-trust.md#1-real-messages-are-often-taken-for-scams) | C | Local |
| Do not rely on cold texts | In Cape Town, 1 to 3 in 100 delivered texts led someone to start | [Q1.2](findings/q1-first-visit-trust.md#2-an-unexpected-text-brings-very-few-people-but-people-pass-things-on) | C | Local |
| Use one official sender, and tell people how to check it | Checking the sender is the most common test people use | [Q1.4](findings/q1-first-visit-trust.md#4-people-check-small-signs-before-they-act) | C | Local |
| Ask for little personal data, and say why you need it | People may agree while still being worried | [Q1.6](findings/q1-first-visit-trust.md#6-using-a-system-does-not-mean-trusting-it) | C | Local |

### The first use

| Do this | Because | Finding | Grade | Setting |
| --- | --- | --- | --- | --- |
| Move sign-up, passwords and email to after the first useful result | Each early step loses people | [Q2.1](findings/q2-getting-people-started.md#1-steps-before-the-first-useful-result-lose-people) | B | Local |
| Test every instruction with people who have little schooling | A quarter of people who left a phone survey did not understand it | [Q2.5](findings/q2-getting-people-started.md#5-some-people-stop-because-they-do-not-understand-what-to-do) | B | Mixed |
| Offer help from a person at the start | It gets more people in. The main trial was in Bangladesh and also paid people about US$3 | [Q2.2](findings/q2-getting-people-started.md#2-help-from-a-person-gets-more-people-in) | C | Mixed |
| Plan separately for the second visit | Early help does not clearly keep people | [Q2.3](findings/q2-getting-people-started.md#3-help-at-the-start-does-not-clearly-keep-people) | C | Mixed |
| Let people try once with no conditions | A small gift beat a reward for later use, though only for the first try | [Q2.4](findings/q2-getting-people-started.md#4-a-small-first-try-with-no-conditions-can-beat-a-reward-for-later) | C | Local |

### Phones, data and helpers

| Do this | Because | Finding | Grade | Setting |
| --- | --- | --- | --- | --- |
| Do not make a download the first step. Offer the app once people have used the service, and help them install it | In one study, smartphone owners were reluctant to download an app, but 76.9% preferred it when it was already installed | [Q5.1b](findings/q5-cost-devices-and-slow-connections.md#1b-some-people-resist-downloading-an-app-even-one-they-like) | C | Local |
| Build a safe way for a helper to assist without the password | M-Pesa agents and staff at the cyber already do the work, and see private details | [Q5.4](findings/q5-cost-devices-and-slow-connections.md#4-many-people-use-a-system-through-a-helper-they-trust) | B | Local |
| Keep important information where people can find it again | The phone may be shared, borrowed or flat when the message comes | [Q5.3](findings/q5-cost-devices-and-slow-connections.md#3-has-a-phone-does-not-mean-can-use-it-now) | C | Local |
| Let people change their number and get their account back | Numbers are sometimes shared, changed or wrongly recorded | [Q6.3](findings/q6-why-systems-are-abandoned.md#3-a-phone-number-is-not-a-steady-link-to-one-person) | C | Local |
| Test the words of each language with the people who will read them | Translated menus were often passed over | [Q5.6](findings/q5-cost-devices-and-slow-connections.md#6-offering-a-local-language-is-not-enough-to-get-it-used) | C | Local |
| If you must have an app, test it on old phones with little storage | Some people never got past the download | [Q5.7](findings/q5-cost-devices-and-slow-connections.md#7-an-app-can-fail-before-its-first-screen) | C | Local |

### Coming back

| Do this | Because | Finding | Grade | Setting |
| --- | --- | --- | --- | --- |
| Send a reminder only when there is something to do | Reminders help a little, and most when people did not know | [Q3.1](findings/q3-coming-back.md#1-reminders-often-help-but-the-lift-is-usually-small), [Q3.2](findings/q3-coming-back.md#2-reminders-help-most-when-there-is-something-to-do-that-people-do-not-know-about) | B, C | Local |
| Send fewer messages. Do not spend much on clever wording | In Kenya, weekly texts helped and daily ones did not | [Q3.3](findings/q3-coming-back.md#3-more-longer-or-cleverer-messages-add-little) | B | Local |
| Do not count on rewards to keep people | In two small studies they bought one action, not a return | [Q3.5](findings/q3-coming-back.md#5-rewards-can-buy-one-action-not-a-return) | C | Local |
| Tell people what happened because of what they did | It kept volunteers active in Kampala, but not new ones | [Q3.6](findings/q3-coming-back.md#6-showing-people-what-their-effort-led-to-can-keep-them) | C | Local |
| Decide how often people should need you, and measure against that | Many stop because they got what they came for | [Q3.8](findings/q3-coming-back.md#8-many-people-use-a-system-a-few-times-and-stop-and-that-can-be-fine) | C | Local |
| Count downtime beside usage | One national chatbot was down on 38% of days | [Q6.2](findings/q6-why-systems-are-abandoned.md#2-some-low-use-is-really-the-system-being-broken) | C | Local |

### Finishing long tasks

| Do this | Because | Finding | Grade | Setting |
| --- | --- | --- | --- | --- |
| Measure each step, and fix the first two first | Most losses come near the start | [Q4.1](findings/q4-finishing-long-tasks.md#1-most-people-who-leave-a-long-task-leave-near-the-start) | B | Mixed |
| Cut the task into short parts, and keep all parts open | Shorter courses, and those with open parts, had more finishers | [Q4.2](findings/q4-finishing-long-tasks.md#2-short-simple-parts-go-with-more-people-finishing), [Q3.7](findings/q3-coming-back.md#7-locking-content-to-a-schedule-may-push-people-away) | C, C | Mixed, Local |
| Save after every step | People blame lack of time and slow internet. Saving itself is untested | [Q4.7](findings/q4-finishing-long-tasks.md#7-people-blame-time-and-slow-internet) | C | Local |

## Part 2: borrowed from elsewhere

These rest mainly on studies outside Africa, or on old ones. Test them with your own users first.

| Do this | Because | Where it comes from | Finding | Grade | Setting |
| --- | --- | --- | --- | --- | --- |
| Remove code before pictures. Test on a phone with 1 GB of memory | Running code takes much of the loading time on cheap phones | Phone and page tests, and pupils in Pakistan | [Q5.2](findings/q5-cost-devices-and-slow-connections.md#2-popular-pages-are-too-heavy-for-cheap-phones) | B for loading only | Borrowed |
| Avoid menus with many levels | More than half of people with little schooling could not follow them at first | India, the Philippines, South Africa and Kenya. Published in 2011; 11 of the 90 people were in Kenya | [Q5.5](findings/q5-cost-devices-and-slow-connections.md#5-text-menus-stop-many-people-with-little-schooling-and-pictures-alone-do-not-fix-it) | C, old | Borrowed |
| Do not expect a progress bar to raise finishing. If you show one, make it honest | A steady bar made no clear difference, and a slow-starting one did harm | Web surveys in richer countries, mostly before 2011 | [Q4.4](findings/q4-finishing-long-tasks.md#4-a-plain-progress-bar-does-not-reliably-help) | C | Borrowed |

## Part 3: where common advice fails or is untested here

### It did not hold up

| Common advice | What we found | Finding | Grade | Setting |
| --- | --- | --- | --- | --- |
| "Build an app" | The download is the weak point, not the app. In one study many smartphone owners resisted downloading it, but most preferred it once installed. This does not show that people prefer USSD: it was free to them there, and it is not always free | [Q5.1b](findings/q5-cost-devices-and-slow-connections.md#1b-some-people-resist-downloading-an-app-even-one-they-like) | C | Local |
| "Show your partners' logos" | Naming a trusted partner beside the county gave no clear gain | [Q1.3](findings/q1-first-visit-trust.md#3-a-trusted-name-helps-a-little-and-it-does-not-rub-off) | C | Local |
| "Reward early use and people will stay" | Rewards bought one action, in two small studies | [Q3.5](findings/q3-coming-back.md#5-rewards-can-buy-one-action-not-a-return) | C | Local |
| "Good onboarding keeps people" | Help got people in. It did not clearly keep them | [Q2.3](findings/q2-getting-people-started.md#3-help-at-the-start-does-not-clearly-keep-people) | C | Mixed |
| "Translate it and local people will use it" | Many still chose English. Translate, but test the words | [Q5.6](findings/q5-cost-devices-and-slow-connections.md#6-offering-a-local-language-is-not-enough-to-get-it-used) | C | Local |

### The evidence disagrees

**"Ask people to make a plan."** It helped job seekers in South Africa, on paper and in person. It did not help people finish online courses. ([Q4.3](findings/q4-finishing-long-tasks.md#3-asking-people-to-write-a-plan-sometimes-helps), grade D)

**"Link the task to people's values."** It helped in some courses and did harm in others. ([Q4.6](findings/q4-finishing-long-tasks.md#6-linking-the-task-to-what-people-care-about-helps-in-some-places-and-harms-in-others), grade D)

**"Tell people it is free."** Data cost puts people off, so "this will not use your data" may help. But stressing "free" in one trial of a training course made family and friends suspicious. Say what is free, who pays and why. (A judgement, grade E, from [Q1.2](findings/q1-first-visit-trust.md#2-an-unexpected-text-brings-very-few-people-but-people-pass-things-on) and [Q5.1a](findings/q5-cost-devices-and-slow-connections.md#1a-data-cost-limits-how-much-people-use-the-internet))

### Nobody seems to have tested it here

These were searched for in East Africa, and nothing came up:

- how the look of a first screen affects trust and use
- the same system with and without an account
- saving a long form and coming back to it
- app notifications on cheap phones with data often switched off
- web apps built to work offline, with real users
- how many people leave when a page loads slowly

If someone tells you what works for one of these, ask for their data.

### Famous numbers to stop using

Several popular figures do not say what people think they say. Before you quote one, look at [claims to handle with care](sources/rejected.md).

## What this guide cannot tell you

Most of the evidence is about health, farming and money services. If you're building a shop, a jobs site or a government form, there were few studies to go on. Few studies follow the same people for a year or more, and fewer still ask those who left.

Studies also favour things that worked, because failures are often never written up. And most searches were in English, so work in Kiswahili or French may be missing.

The full findings are [listed on the home page](https://enshikuku.github.io/systems-that-work/#findings), every source is in [sources.csv](sources/sources.csv), and quotes with pages are in [evidence.csv](sources/evidence.csv).
