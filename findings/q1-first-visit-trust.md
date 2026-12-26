# Q1: What makes people trust and try a system on their first visit?

**Status: read by AI.** Claude, an AI, read the papers and helped me write this page. It uses 16 sources, and 15 of them were read in full. Across the whole project I've checked five numbers in three papers myself, and nobody has checked the rest by hand. The rules for grades and settings are in [PLAN.md](../PLAN.md#5-reading-and-grading).

## Short answer

In these studies, the first question is often "who is this, and is it a scam?" To answer it, people look for signs they already know: the sender's number, a familiar company, someone they can ask.

A message out of nowhere brings in very few people. Trust often sits with a person or a company more than with the system itself. And some people use a system without trusting it at all. They share their data because they see no other choice.

No study turned up, in a setting like ours, that tested how a first screen looks and also measured trust.

## Findings

### 1. Real messages are often taken for scams

**Grade C** (lowered from B, see [REVIEW.md](../REVIEW.md)) · **Setting: Local**

In a text message trial in Kwale, Kenya, 30 of the 136 non-users who were reached had taken the first message for a scam or spam. The authors say that not knowing or trusting the sender was the largest single reason for not taking part (S03).

It isn't only Kwale. When 1,000 Kenyans were shown messages in an online experiment, they judged only 66% of the real ones correctly, and 74% of the scams. 96% said a scammer had contacted them before (S61). In Côte d'Ivoire, some family members and friends took a real text about free training as a sign of low quality or fraud (S68).

Some studies point the other way:

- In Tanzania, 97.6% of women and 98.9% of men trusted the health texts they got. They had joined a study first, so the texts were expected (S24).
- In Uganda, only 21 of 773 people gave spam as their reason for not finishing an automated call (S38).

Go easy on S61. It used only four real messages, and people judged pictures of them. They were paid to take part and told to look for scams, which may have made them more suspicious than usual. In S68 the reason comes from 12 interviews and 4 group talks held years later.

### 2. An unexpected text brings very few people, but people pass things on

**Grade C** · **Setting: Local**

The health department in Cape Town texted 2,500 of its own patients about a tuberculosis check. Of the texts that arrived, 1.3% led someone to start. With a small airtime reward it was 3.2% (S67).

Then something odd happened. In five days, 1,962 people used the reward code, and only 7 of them had been invited. The rest probably heard from someone they knew (S67). The airtime may explain that sharing better than trust does, and the study couldn't see why people ignored the text.

Passing it on doesn't always help, though. In Côte d'Ivoire, also texting a family member or friend did not help. When the text stressed "free", enrolment fell by 40.4% for men and 21.7% for women (S68).

### 3. A trusted name helps a little, and it does not rub off

**Grade C** · **Setting: Local**

Around Nairobi, 11,290 people were told that a new county service came from Safaricom, from the county, or from both. Naming Safaricom alone made 5 percentage points more people ask for more information than naming the county (S64).

You'd expect both names together to do well too. They did no better than the county alone, and they didn't raise trust in the county either (S64).

This is one study. It measured one click and what people said, so it can't tell us about real use. Over 90% of the people were under 35, and 70% were men.

### 4. People check small signs before they act

**Grade C** · **Setting: Local**

Mostly they check the number. Among 73 Kenyans who reported scams, 32 had looked at the sender's number, which made it the most common check (S65). Interviews with 17 people found the same habit, along with checking the balance and asking someone they trust (S66). In Tanzania, people found it easy to see that health texts came from an official number (S24). And when a Tanzanian business directory added the owners' names, trust went up, according to user tests (S28).

There are two problems with this. Signs can be copied, and scammers sometimes fake the official number (S65). Teaching people general tips on spotting scams also made them more careful with every message, real ones too. They did not judge better overall (S61).

### 5. Trust often belongs to a person, not to the system

**Grade C** (lowered from B, see [REVIEW.md](../REVIEW.md)) · **Setting: Local**

In Kenya and Tanzania, 58 of 72 mobile money users preferred certain agents. Trust was the top reason, named by 47 (S37). Some customers in Nairobi cybers follow security advice because they trust the manager (S25). And in rural Tanzania, some people carried their trust in a local agent over to a phone directory (S28), though that trial had 31 households, and the agents were paid.

A helper doesn't always win people over. One of them said: "people think that we are thieves" (S28). Sometimes the doubt is deserved: some agents sold SIM cards registered with other customers' details, without asking them (S63).

S37 and S25 are interviews with people who were paid to take part, and S25 gives no counts.

### 6. Using a system does not mean trusting it

**Grade C** · **Setting: Local**

- Of 20 loan app users in Kenya, half were uncomfortable with what the app asked to see, but would still agree in order to get the loan (S62).
- 45 of 72 mobile money users were willing to share their details with agents. Half of those 45 had said they were worried about it (S37).
- One person gave up phone loans after repeated calls from lenders, and went back to a savings group (S66).

Against that, none of the people interviewed about a Kenyan health chatbot were worried about its privacy. It did not ask for names (S50).

These are small groups, and S37 and S63 come from the same interviews.

### 7. Asking for agreement and personal details first may lose people

**Grade C** · **Setting: Local**

In Cape Town, 46% of the 28 people who started the check stopped at the opening questions: terms, privacy, consent and gender (S67). Only 2 of 17 Kenyan users in another study knew how to find a service's terms at all (S66).

28 people is a very small number. The authors name privacy, too many questions and poor network as possible reasons, and cannot tell them apart. Finding 1 in [Q2](q2-getting-people-started.md) has more on early steps.

## If you're building something

This part is judgement (grade E). It follows from the findings, but nobody has tested it.

Say who you are in the first line. Use a name people already know, but only if it is true. Better still, let people hear about it somewhere else before the first message: at the clinic, at school, from a local leader.

Use one official sender number or name and never change it. Tell people what you will never ask for, and give them a way to check: a number to call, or an office to visit. Keep real messages from looking like scams, which means no short links, spelling mistakes, urgent words or requests for a PIN. Be careful with the word "free", and say who pays and why.

When you need personal details, ask only for what the task needs, when it needs it, and say why. A high sign-up rate doesn't prove that people trust you.

The trust also has to be earned. A 2016 scan found serious security holes in 40 of 79 Tanzanian government websites (S32). Users could not have seen them.

## Advice that doesn't hold up here

- **"Show the logos of trusted partners."** In the one large Kenyan test, naming a trusted partner beside the county gave no clear gain (S64).
- **"Tell people it is free."** In one trial, stressing this put people off when family and friends saw it (S68). The service was a training course, not an app.
- **"People decide whether to trust a site in 50 milliseconds."** That study was about how attractive a page looks, not trust. See [rejected.md](../sources/rejected.md).
- **"Teach users to spot scams."** General tips also made people doubt real messages (S61).

## What is still missing

Nobody in East Africa seems to have tested how a first screen looks, and whether people trust and use the system after it. There's also no trial here that compares a known sender with an unknown one and measures real use.

Most of these studies reached young, educated phone users, so there is little on people over 35 or outside cities. And what happens to trust after a mistake, a lost payment or a data leak? That's open too.

Full records are in [sources.csv](../sources/sources.csv), and quotes with pages are in [evidence.csv](../sources/evidence.csv).
