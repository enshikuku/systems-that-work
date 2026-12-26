# Q1: What makes people trust and try a system on their first visit?

**Status: read by AI.** A person has checked 5 figures from 3 papers. The rest have not been checked by a person. Based on 16 sources, 15 of them read in full. No finding is above B. "Setting" says where the main studies were done. The rules for grades and settings are in [PLAN.md](../PLAN.md#5-reading-and-grading).

## Short answer

In the places we studied, the first question is often "who is this, and is it a scam?" People look for signs they already know: the sender's number, a familiar company, a person they can ask.

An unexpected message alone brings in very few people. Trust often belongs to a person or company, not to the system. And people who use a system do not always trust it: some share their data because they see no other choice.

We found no study in a setting like ours that tested how a first screen looks and measured trust.

## Findings

### 1. Real messages are often taken for scams

**Grade C** (lowered from B, see [REVIEW.md](../REVIEW.md)) · **Setting: Local**

- **For:** in a text message trial in Kwale, Kenya, 30 of the 136 non-users who were reached took the first message for a scam or spam. The authors say that not knowing or trusting the sender was the largest single reason for not taking part (S03).
- **For:** in an online experiment with 1,000 Kenyans, people judged only 66% of real messages correctly, and 74% of scams. 96% said a scammer had contacted them before (S61).
- **For:** in Côte d'Ivoire, some family members and friends took a real text about free training as a sign of low quality or fraud (S68).
- **Against:** in Tanzania, 97.6% of women and 98.9% of men trusted the health texts they got. They had joined a study first, so the texts were expected (S24).
- **Against:** in Uganda, only 21 of 773 people gave spam as their reason for not finishing an automated call (S38).
- **Limit:** S61 used only four real messages, and people judged pictures of them. They were paid to take part and told to look for scams, which may have made them more suspicious than usual. In S68 the reason comes from 12 interviews and 4 group talks held years later.

### 2. An unexpected text brings very few people, but people pass things on

**Grade C** · **Setting: Local**

- **For:** in Cape Town, the health department texted 2,500 of its own patients about a tuberculosis check. Of the texts that arrived, 1.3% led someone to start. With a small airtime reward it was 3.2% (S67).
- **For:** in five days, 1,962 people used the reward code. Only 7 of them had been invited. The rest probably heard from someone they knew (S67).
- **Against:** in Côte d'Ivoire, also texting a family member or friend did not help. When the text stressed "free", enrolment fell by 40.4% for men and 21.7% for women (S68).
- **Limit:** S67 could not see why people ignored the text. The airtime may explain the sharing better than trust does.

### 3. A trusted name helps a little, and it does not rub off

**Grade C** · **Setting: Local**

- **For:** 11,290 people around Nairobi were told that a new county service came from Safaricom, from the county, or from both. Naming Safaricom alone made 5 percentage points more people ask for more information than naming the county (S64).
- **Against:** naming both did no better than naming the county alone. It did not raise trust in the county either (S64).
- **Limit:** this measured one click and what people said, not real use. Over 90% were under 35 and 70% were men. It is one study.

### 4. People check small signs before they act

**Grade C** · **Setting: Local**

- **For:** among 73 Kenyans who reported scams, the most common check was the sender's number, used by 32 (S65). Interviews with 17 people found the same habit, along with checking the balance and asking someone they trust (S66).
- **For:** in Tanzania, people found it easy to see that health texts came from an official number (S24).
- **For:** in a Tanzanian business directory, adding the owners' names raised trust, according to user tests (S28).
- **Against:** signs can be copied. Scammers sometimes fake the official number (S65).
- **Against:** general tips on spotting scams made people more careful with every message, real ones too. They did not judge better overall (S61).

### 5. Trust often belongs to a person, not to the system

**Grade C** (lowered from B, see [REVIEW.md](../REVIEW.md)) · **Setting: Local**

- **For:** in Kenya and Tanzania, 58 of 72 mobile money users preferred certain agents. Trust was the top reason, named by 47 (S37).
- **For:** in Nairobi, some cybercafe customers follow security advice because they trust the manager (S25).
- **For:** in rural Tanzania, some people carried their trust in a local agent over to a phone directory (S28). The trial had 31 households, and the agents were paid.
- **Against:** a helper does not always convert doubt. One said: "people think that we are thieves" (S28).
- **Limit:** S37 and S25 are interviews with people who were paid to take part. S25 gives no counts.
- **Against:** trust in a person can be misplaced. Some agents sold SIM cards registered with other customers' details, without asking them (S63).

### 6. Using a system does not mean trusting it

**Grade C** · **Setting: Local**

- **For:** of 20 loan app users in Kenya, half were uncomfortable with what the app asked to see, but would still agree in order to get the loan (S62).
- **For:** 45 of 72 mobile money users were willing to share their details with agents. Half of those 45 had said they were worried about it (S37).
- **For:** one person gave up phone loans after repeated calls from lenders, and went back to a savings group (S66).
- **Against:** none of the people interviewed about a Kenyan health chatbot were worried about its privacy. It did not ask for names (S50).
- **Limit:** these are small groups. S37 and S63 come from the same interviews.

### 7. Asking for agreement and personal details first may lose people

**Grade C** · **Setting: Local**

- **For:** in Cape Town, 46% of the 28 people who started the check stopped at the opening questions: terms, privacy, consent and gender (S67).
- **For:** only 2 of 17 Kenyan users knew how to find a service's terms at all (S66).
- **Limit:** 28 people is a very small number. The authors name privacy, too many questions and poor network as possible reasons, and cannot tell them apart. Finding 1 in [Q2](q2-getting-people-started.md) has more on early steps.

## What this suggests for builders

These are judgements drawn from the findings (grade E), not tested rules.

- Say who you are in the first line. Use a name people already know, but only if it is true.
- Before the first message, let people hear about it somewhere else: at the clinic, at school, from a local leader.
- Use one official sender number or name, and never change it. Tell people what you will never ask for.
- Do not send real messages that look like scams. Avoid short links, spelling mistakes, urgent words and requests for a PIN.
- Be careful with the word "free". Say who pays and why.
- Give people a way to check: a number to call, or an office to visit.
- Ask only for what the task needs, when it needs it, and say why.
- Do not read a high sign-up rate as proof of trust.
- Earn the trust you ask for. A 2016 scan found serious security holes in 40 of 79 Tanzanian government websites (S32). Users could not have seen them.

## Where common advice does not hold

- **"Show the logos of trusted partners."** In the one large Kenyan test, naming a trusted partner beside the county gave no clear gain (S64).
- **"Tell people it is free."** In one trial, stressing this put people off when family and friends saw it (S68). The service was a training course, not an app.
- **"People decide whether to trust a site in 50 milliseconds."** That study was about how attractive a page looks, not trust. See [rejected.md](../sources/rejected.md).
- **"Teach users to spot scams."** General tips also made people doubt real messages (S61).

## What is still missing

- Any test in East Africa of how a first screen looks, and whether people trust and use the system after it.
- A trial that compares a known sender with an unknown one and measures real use.
- Evidence on people over 35, and on people outside cities. Most studies here reached young, educated phone users.
- What happens to trust after a mistake, a lost payment or a data leak.

Full records are in [sources.csv](../sources/sources.csv), and quotes with pages are in [evidence.csv](../sources/evidence.csv).
