# Q3: What brings people back, and what does not?

**Status: read by AI.** Claude, an AI, read the papers and helped me write this page. It rests on 15 sources, 11 of them read in full. Across the whole project I've checked five numbers in three papers myself, and nobody has checked the rest by hand. The rules for grades and settings are in [PLAN.md](../PLAN.md#5-reading-and-grading).

## Short answer

Reminders often help, but only a little. They work best when a person has something real to do and does not know it is due. When people are already doing well, they do less.

Sending more messages, longer messages or cleverly worded ones adds little. A cash or airtime reward can buy one action, and two small studies found no sign that it buys a habit. One field study suggests something stronger: people keep taking part when they can see what their effort led to.

And sometimes people don't come back because they are done.

One thing to watch for as you read. Most of these studies measure whether people *did the thing the message asked for*, such as attending a clinic. Few measure whether they came back to a system. Only S45 and S22 in finding 1 do that.

## Findings

### 1. Reminders often help, but the lift is usually small

**Grade B** · **Setting: Local**

The largest evidence is six experiments with over 128,000 farmers in Kenya and Rwanda. Text messages raised the odds of following farming advice by a ratio of 1.22 (1.16 to 1.29). In plain numbers that is about 2 more people in every 100 (S46). The outcome was real purchases. In several of the experiments both groups got coupons for 15% to 50% off, so this shows buying at a lower price than normal.

Other studies that found a lift:

- In Kampala, 65.4% of girls whose parents got reminders were vaccinated, against 35.5% without (S49). The trial had only 154 families, from the city and mostly able to read. They had agreed to a messaging study, and the messages were free.
- In Kenya, 53% of patients who got weekly texts took their medicine well, against 40% who got none (S20). Everyone in both groups was given a phone, and money to charge it.
- A free message service for mothers in Kenya raised the share with the advised number of visits after birth by 7.4 points (S48). Visits were self-reported. The clinics with messages also got a training programme for nurses, so the gain may not come from messages alone. The authors think this effect was small.
- In a workplace app, a notification made use in the next 24 hours 3.9% more likely (S45). This counts only people who had notifications on.

Others found nothing clear. A trial in Kenya with 824 pregnant women living with HIV sent messages until two years after birth, and they made no clear difference to clinic attendance (S47). In Chile, monthly texts did not raise savings (S52). In South Africa, reminders on day 1 and day 7 did not visibly help people report a test result (S22).

### 2. Reminders help most when there is something to do that people do not know about

**Grade C** · **Setting: Local**

Compare two of those trials. In the vaccination one, with the large effect, only 41.6% of parents knew a dose was due (S49). In the one with no effect, 88.5% of visits were already on time (S47).

That is a reading across two studies. Neither one tested it.

### 3. More, longer or cleverer messages add little

**Grade B** · **Setting: Local**

In Kenya, weekly messages helped but daily ones did not: 41% against 40% with no messages (S20). In the farming experiments, two copies of a message did better than one, and more than two added nothing clear. Different wordings worked equally well (S46). And in Tanzania, 30.1% of men and 13.7% of women wanted fewer or less frequent messages (S24).

On the other side, a second season of messages to farmers did not wear them out (S46). "Too many" also depends on the setting. The mothers' service in S48 sends 10 to 40 messages a month in pregnancy and still had good effects.

S20 compared each group with no messages. It did not compare daily with weekly directly, and its people had been given phones and charging money.

### 4. The effect fades when the messages stop

**Grade C** · **Setting: Local**

One season after farming messages ended, the effect was smaller and no longer clear. Farmers who got messages again kept the gain (S46). The study could not rule out that the effect stayed the same.

Among Kenyan patients who got no messages, the share taking medicine well fell from 60% to 46% in under a year (S20).

### 5. Rewards can buy one action, not a return

**Grade C** (lowered from B, see [REVIEW.md](../REVIEW.md)) · **Setting: Local**

In Zambia, airtime raised answers to a first survey but not to the second, three months later (S39). In Ethiopia, a small gift got more people to try mobile money once. It did not raise the number of payments (S43).

Both rewards were under US$1, and S43 lasted three weeks. In S39, people were picked for convenience and rewards were given in turn, not at random. The "return" there was a second survey, not a system people chose to use.

### 6. Showing people what their effort led to can keep them

**Grade C** · **Setting: Local**

Volunteers in Kampala reported waste problems by text, and some were told how the city used their reports. Among earlier volunteers, activity rose by 9.2 points from 17.5%, and they sent 79% more reports. It had no clear effect on people who had just joined (S17).

This is one study, read in part. All volunteers, in every group, could also win airtime worth about US$10 each week.

### 7. Locking content to a schedule may push people away

**Grade C** · **Setting: Local**

People using a Tanzanian parenting app finished more modules when all were open from the start: 3.99 on average, against 2.91 when one opened each week (S34).

The open version also had different pictures and shorter tasks, so the schedule may not be the whole story. There were few groups, and S34 was read in part. Everyone got 1 GB of data a month.

### 8. Many people use a system a few times and stop, and that can be fine

**Grade C** · **Setting: Local**

In South Africa, 39 of 41 people who were asked why they stopped said they had finished what the app was for (S22). Only a small, willing part of the users answered.

With a Kenyan health chatbot, 20% of those who answered a later survey had used it more than three times (S50). People valued quick answers when they wanted them. Only 38% answered that survey.

## If you're building something

What follows is judgement (grade E), not tested rules.

Before sending a reminder, ask what the person would do next. If there is nothing, do not send it. Start with about one message a week, and send more only if a test shows that it helps. Offer voice calls as well as texts: in S49, 38% of parents picked calls when given the choice.

Tell people what happened because of what they did. Do not count on rewards to keep them.

It also helps to decide how often a person *should* need the system. Measure against that, not against daily use.

## Advice that doesn't hold up here

- **"It takes 21 days to form a habit."** A review of 20 studies rejects this. The middle value was 59 to 66 days, and single people ranged from 4 to 335 (S51). These were health habits such as flossing. None were about using a digital system in Africa.
- **"Push notifications bring people back."** The one careful trial in this review shows a lift of 3.9%. In that app, 62% of users had notifications off and could not be reached at all (S45).
- **"The average app loses 77% of its users in three days."** See [claims to handle with care](../sources/rejected.md).

## What is still missing

There is no trial from East Africa here that measures return to an app or website over months, and no test of app notifications on cheap phones with data often switched off. Opt-out rates were searched for, and none were reported. It would also be good to see the Kampala result repeated with another kind of system.

Full records are in [sources.csv](../sources/sources.csv), and quotes with pages are in [evidence.csv](../sources/evidence.csv).
