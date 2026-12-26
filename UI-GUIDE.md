# Design rules

Rules for screens that people can finish, on cheap phones and slow internet as well as on a computer. People can read them, and so can AI coding tools. If you use one of those, point it at [AGENTS.md](AGENTS.md).

**These rules have not been tested with users here.** Claude, an AI, read the sources and drafted the rules, and no person has checked them line by line yet. Most of the expert advice comes from tests in richer countries, so try it with your own users.

## How to read a rule

Each rule has a fixed code, such as FORM-03. Codes are never reused, so you can quote them in a review.

| Word | Meaning |
| --- | --- |
| **MUST** | Follow it. It comes from a published standard. Evidence graded A could also earn a MUST, but no finding here has reached A. |
| **SHOULD** | A default. Follow it unless you have a good reason, and write the reason down. |

The strength says what stands behind the rule:

| Strength | Meaning |
| --- | --- |
| Standard | WCAG 2.2 for accessibility, NIST for passwords, or HTTP for requests. A SHOULD here means a stricter, optional level. |
| Research | A finding in this project. The grade and setting are shown, and explained in [Evidence](GUIDE.md#how-to-read-it). The grade belongs to the finding. Turning it into a rule is a judgement. |
| Expert guidance | GOV.UK, NN/g, Baymard, web.dev and others. Much of it comes from their own user tests, which are not always published in full. |
| Judgement | Our default. No source tested it. |

The NIST rules are written for United States government systems. We use them because they are clear and public. We did not check what Kenyan law requires.

The examples are made up, and so are the prices, names and numbers in them.

## Contents

- [Page layout and placement](#page-layout-and-placement): LAY
- [Navigation and what to do next](#navigation-and-what-to-do-next): NAV
- [Forms and inputs](#forms-and-inputs): FORM
- [Buttons](#buttons): BTN
- [Error messages](#error-messages): ERR
- [Success and confirmation](#success-and-confirmation): DONE
- [Loading, empty, offline and partly finished](#loading-empty-offline-and-partly-finished): STATE
- [Slow internet](#slow-internet): NET
- [Websites: finding the right information](#websites-finding-the-right-information): SITE
- [Applications: completing a task](#applications-completing-a-task): APP
- [Accessibility and plain language](#accessibility-and-plain-language): A11Y
- [Where experts disagree](#where-experts-disagree)
- [When a rule does not fit](#when-a-rule-does-not-fit)
- [Guidance pages used](#guidance-pages-used)

## Page layout and placement

### LAY-01: Start with one column for a small phone, then widen for a computer

**SHOULD** · Expert guidance

Most layout trouble on phones comes from a computer design squeezed down. One column gives a clear order on any screen.

- **Good:** On a phone: heading, short text, form, button, all in one line down the page.
- **Bad:** A three-column computer page shrunk until people must zoom.
- **Check:** Open the page at 360px and at 1280px wide. The reading order is the same on both.
- **Source:** [GOV.UK: Layout](https://design-system.service.gov.uk/styles/layout/)

### LAY-02: Make the page work at 320px wide with no sideways scrolling

**MUST** · Standard

**Data tables and maps are the exception.**

Reading that needs scrolling in two directions is slow, and people who zoom in meet the same problem.

- **Good:** A wide table scrolls inside its own box while the page stays still.
- **Bad:** The whole page slides left and right because one image is too wide.
- **Check:** Set the browser to 320px wide. Only tables and maps may scroll sideways.
- **Source:** [WCAG 1.4.10 Reflow](https://www.w3.org/TR/WCAG22/#reflow)

### LAY-03: Put what the page is for, and its main action, near the top

**SHOULD** · Expert guidance

Attention falls sharply below the first screen. In one eye-tracking study, 57% of viewing time was spent above the fold.

- **Good:** "Renew your permit", one line on cost and time, then the Start button.
- **Bad:** A large picture and a welcome message, with the button three screens down.
- **Check:** On a 360px phone, look at the first screen only. Can a new person say what to do here?
- **Source:** [NN/g: Scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/)

### LAY-04: Keep lines of text to about 75 characters or fewer on a computer

**SHOULD** · Expert guidance

Very long lines are hard to follow from one to the next.

- **Good:** Text sits in a column about two-thirds of the page wide.
- **Bad:** Paragraphs run the full width of a large monitor.
- **Check:** At 1280px, count the characters in one full line of body text.
- **Source:** [GOV.UK: Layout](https://design-system.service.gov.uk/styles/layout/)

### LAY-05: Show the structure with real headings that describe what follows

**MUST** · Standard

Many people scan headings before reading, and screen readers use them to move around.

- **Good:** An h2 that says "Documents you need".
- **Bad:** Bold text styled to look like a heading, saying "Info".
- **Check:** List only the headings. They should make sense as an outline.
- **Source:** [WCAG 2.4.6 Headings and Labels](https://www.w3.org/TR/WCAG22/#headings-and-labels); [WCAG 1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships); [NN/g: F-shaped reading](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)

### LAY-06: Make every tap target at least 24 by 24 CSS pixels, or leave enough space around it

**MUST** · Standard

Small targets cause missed taps and wrong taps.

- **Good:** Small icons spaced so that a 24px circle on each does not touch the next.
- **Bad:** Edit and Delete icons 16px wide, side by side.
- **Check:** Measure the smallest control in the browser's inspector. Links inside a sentence are exempt.
- **Source:** [WCAG 2.5.8 Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum)

### LAY-07: Make the main controls at least 44 by 44 CSS pixels

**SHOULD** · Standard

This is the stricter WCAG level (AAA). NN/g asks for about 1cm by 1cm on the real screen.

- **Good:** A full-width button 48px high on a phone.
- **Bad:** A 30px button for "Pay".
- **Check:** Measure buttons, menu links, checkboxes with their labels, and inputs.
- **Source:** [WCAG 2.5.5 Target Size (Enhanced)](https://www.w3.org/TR/WCAG22/#target-size-enhanced); [NN/g: Touch target size](https://www.nngroup.com/articles/touch-target-size/)

### LAY-08: Keep space for pictures, adverts and late content so that the page does not jump

**SHOULD** · Expert guidance

When things move, people lose their place or tap the wrong thing.

- **Good:** Every image has a width and height in the code.
- **Bad:** A banner loads late and pushes the Pay button down as someone taps.
- **Check:** Load the page on a slow connection and watch. Layout shift (CLS) should be 0.1 or less.
- **Source:** [web.dev: Web Vitals](https://web.dev/articles/vitals); [web.dev: Layout shift](https://web.dev/articles/optimize-cls)

## Navigation and what to do next

### NAV-01: End every screen with one clear next step

**SHOULD** · Judgement

A screen with no next step leaves people to guess, and some will leave. This rule is the purpose of this guide. The broad idea is well supported, but this exact rule has not been tested here.

- **Good:** After saving a profile: "Saved. Next: add your first product."
- **Bad:** "Profile updated." and nothing else.
- **Check:** For each screen, finish the sentence "Now the person should…". If the screen does not say it, add it.
- **Source:** [NN/g: 10 usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)

### NAV-02: Show the main menu links in view

**SHOULD** · Expert guidance

**On a phone, do this if there are four or fewer.**

In NN/g's test, hiding the menu cut how easily people found things by more than 20%.

- **Good:** Four short links under the site name on a phone.
- **Bad:** Three links hidden behind a menu icon on a wide computer screen.
- **Check:** Count the top links. With four or fewer, none should be hidden. With more, label the button "Menu".
- **Source:** [NN/g: Hamburger menus](https://www.nngroup.com/articles/hamburger-menus/)

### NAV-03: Show people where they are

**SHOULD** · Expert guidance

Many arrive from a search or a shared link and never saw the home page.

- **Good:** The current menu item is marked, and the page heading matches the link that led there.
- **Bad:** The menu looks the same on every page.
- **Check:** Open an inner page directly. Can you tell which section it belongs to?
- **Source:** [NN/g: Menu design](https://www.nngroup.com/articles/menu-design/)

### NAV-04: Keep menus and help in the same order on every page, and use the same name for the same thing

**MUST** · Standard

People learn the place once. Moving it makes them search again.

- **Good:** "Help" is always the last link in the header.
- **Bad:** "Help" on one page, "Support" in the footer on the next.
- **Check:** Compare the header and footer of five pages.
- **Source:** [WCAG 3.2.3 Consistent Navigation](https://www.w3.org/TR/WCAG22/#consistent-navigation); [WCAG 3.2.4 Consistent Identification](https://www.w3.org/TR/WCAG22/#consistent-identification); [WCAG 3.2.6 Consistent Help](https://www.w3.org/TR/WCAG22/#consistent-help)

### NAV-05: Write link words that say where the link goes

**MUST** · Standard

People choose links by their words. "Click here" says nothing when read alone.

- **Good:** "See the fees for 2027".
- **Bad:** "Learn more", three times on one page.
- **Check:** Read the links without the text around them.
- **Source:** [WCAG 2.4.4 Link Purpose (In Context)](https://www.w3.org/TR/WCAG22/#link-purpose-in-context); [NN/g: Better link labels](https://www.nngroup.com/articles/better-link-labels/)

### NAV-06: Give a Back link in tasks with several steps, and never break the browser's back button

**SHOULD** · Expert guidance

Some people do not trust the browser's button once they have typed something.

- **Good:** "Back" at the top returns to the last step with its answers still there.
- **Bad:** Pressing back empties the form or ends the session.
- **Check:** Fill in step 2, go on to step 3, then go back by both routes. The answers are still there.
- **Source:** [GOV.UK: Question pages](https://design-system.service.gov.uk/patterns/question-pages/); [GOV.UK: Back link](https://design-system.service.gov.uk/components/back-link/)

### NAV-07: Give every page a title that says what it is

**MUST** · Standard

The title is what people see in tabs, history, search results and shared links.

- **Good:** "Check your answers - Business permit - Uasin Gishu".
- **Bad:** "Home" on every page.
- **Check:** Open three pages in tabs. Can you tell them apart?
- **Source:** [WCAG 2.4.2 Page Titled](https://www.w3.org/TR/WCAG22/#page-titled)

### NAV-08: On a missing page, say so without blame and offer a way on

**SHOULD** · Expert guidance

Old and mistyped links are common, and a dead end loses people.

- **Good:** "That page isn't here. Go to the home page, or search."
- **Bad:** "Error 404".
- **Check:** Open an address that does not exist.
- **Source:** [GOV.UK: Page not found pages](https://design-system.service.gov.uk/patterns/page-not-found-pages/)

## Forms and inputs

### FORM-01: Give every field a label in words, joined to the field in the code

**MUST** · Standard

Without one, people guess, and screen readers have nothing to say.

- **Good:** `<label for="phone">Phone number</label>` with `<input id="phone">`.
- **Bad:** A box with only a small icon in it.
- **Check:** Tap the label. The cursor should jump into the field.
- **Source:** [WCAG 3.3.2 Labels or Instructions](https://www.w3.org/TR/WCAG22/#labels-or-instructions); [WCAG 4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value); [web.dev: Sign in form best practices](https://web.dev/articles/sign-in-form-best-practices)

### FORM-02: Put the label above the field, in view all the time

**SHOULD** · Expert guidance

On a phone, a label at the side leaves too little room to see what was typed.

- **Good:** "Phone number" on one line, the box on the next.
- **Bad:** A label squeezed to the left of a short box.
- **Check:** At 360px, can you read the whole label and a full email address in the box?
- **Source:** [Baymard: Label position](https://baymard.com/research-articles/mobile-form-usability-label-position); [GOV.UK: Text input](https://design-system.service.gov.uk/components/text-input/)

### FORM-03: Do not use placeholder text as the label, the hint or the example

**SHOULD** · Expert guidance

It vanishes when typing starts, so people cannot check what was asked. It is also often too pale to read.

- **Good:** The hint "For example, 0712 345 678" sits under the label.
- **Bad:** A grey "Enter phone" inside the box and nothing outside it.
- **Check:** Fill in the whole form. Can you still see what each field asked for?
- **Source:** [NN/g: Placeholders](https://www.nngroup.com/articles/form-design-placeholders/); [GOV.UK: Text input](https://design-system.service.gov.uk/components/text-input/)

### FORM-04: Mark required and optional fields in words, on each field

**SHOULD** · Expert guidance

In Baymard's checkout tests, 32% of people hit an error when only the optional fields were marked. Experts disagree here: see [required fields](#required-and-optional-fields).

- **Good:** "Phone number (required)" and "Middle name (optional)".
- **Bad:** One line at the top saying "All fields are required unless stated".
- **Check:** Cover the top of the form. Can you still tell which fields you may skip?
- **Source:** [Baymard: Required and optional fields](https://baymard.com/research-articles/required-optional-form-fields); [NN/g: Required fields](https://www.nngroup.com/articles/required-fields/)

### FORM-05: Ask only for what you need now

**SHOULD** · Expert guidance

**Know the reason for every question.**

Each field is more work. In Baymard's research, the number of fields mattered more than the number of steps.

- **Good:** A name and a phone number to book a visit.
- **Bad:** Date of birth, gender and postal address to join a mailing list.
- **Check:** For each field, write who uses the answer and for what. Delete any field with no reason.
- **Source:** [Baymard: Form fields](https://baymard.com/research-articles/checkout-flow-average-form-fields); [GOV.UK: Question pages](https://design-system.service.gov.uk/patterns/question-pages/)

### FORM-06: Do not ask for the same thing twice in one task

**MUST** · Standard

Typing again is tiring and leads to mistakes.

- **Good:** "Is your M-Pesa number the same as your phone number?" with Yes and No.
- **Bad:** Step 1 and step 4 both ask for the full name.
- **Check:** List every field in the whole task and look for repeats. Typing a password again is allowed by the standard, but see FORM-11.
- **Source:** [WCAG 3.3.7 Redundant Entry](https://www.w3.org/TR/WCAG22/#redundant-entry); [GOV.UK: Question pages](https://design-system.service.gov.uk/patterns/question-pages/)

### FORM-07: Do not make people type an email or phone number twice to confirm it

**SHOULD** · Expert guidance

It slows people down, and copying or autofill repeats the same mistake. Send a code instead.

- **Good:** One field, then "We sent a code to 0712 345 678. Wrong number? Change it."
- **Bad:** "Email" and "Confirm email".
- **Check:** Look for any field whose label starts with "Confirm" or "Re-enter".
- **Source:** [web.dev: Sign up form best practices](https://web.dev/articles/sign-up-form-best-practices)

### FORM-08: Accept what people type in any clear format, and tidy it yourself

**SHOULD** · Expert guidance

The computer can remove a space more easily than a person can find it.

- **Good:** 0712345678, 0712 345 678 and +254712345678 all work.
- **Bad:** "Do not use spaces."
- **Check:** Type a phone number in four ways, with a space at the end. All should pass.
- **Source:** [GOV.UK: Validation](https://design-system.service.gov.uk/patterns/validation/); [GOV.UK: Telephone numbers](https://design-system.service.gov.uk/patterns/phone-numbers/)

### FORM-09: Tell the browser what each personal field is, with the right `autocomplete` value

**MUST** · Standard

The phone can then fill in names, numbers and addresses.

- **Good:** `<input type="tel" autocomplete="tel">`.
- **Bad:** `autocomplete="off"` on every field.
- **Check:** Inspect the name, phone, email and address fields.
- **Source:** [WCAG 1.3.5 Identify Input Purpose](https://www.w3.org/TR/WCAG22/#identify-input-purpose); [GOV.UK: Names](https://design-system.service.gov.uk/patterns/names/)

### FORM-10: Bring up the right keyboard for each field

**SHOULD** · Expert guidance

Baymard saw many more typing mistakes on sites that used the ordinary keyboard for numbers.

- **Good:** `inputmode="numeric"` for an ID number, `type="tel"` for a phone number.
- **Bad:** `type="number"` for an ID, or a letters keyboard for a PIN.
- **Check:** Tap each field on a real phone.
- **Source:** [Baymard: Touch keyboards](https://baymard.com/research-articles/mobile-touch-keyboards); [web.dev: Payment and address form best practices](https://web.dev/articles/payment-and-address-form-best-practices); [MDN: inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode)

### FORM-11: Do not force mixes of capitals, numbers and symbols in passwords, and do not make people change them on a schedule

**MUST** · Standard

NIST forbids both. Length does more for safety. Let people paste a password and offer a way to show it.

- **Good:** "At least 15 characters. A few words together work well." with a Show button.
- **Bad:** "Must include a capital, a number and a symbol. Expires in 30 days."
- **Check:** Try a long password of plain words. Try pasting. Read [password length](#password-length) before choosing the minimum.
- **Source:** [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html)

### FORM-12: Use one box for a person's name, unless you truly need the parts

**SHOULD** · Expert guidance

Not every name splits into first and last. In Baymard's tests, 42% of people typed their full name into "First name" at least once.

- **Good:** "Full name, as on your ID".
- **Bad:** First, middle and last name, all required.
- **Check:** Enter a one-word name, and a name with four parts.
- **Source:** [Baymard: Form fields](https://baymard.com/research-articles/checkout-flow-average-form-fields); [GOV.UK: Names](https://design-system.service.gov.uk/patterns/names/)

### FORM-13: Show short lists of choices as radio buttons

**SHOULD** · Expert guidance

**Keep drop-downs as a last resort.**

Some people cannot close a drop-down, or do not know that it scrolls.

- **Good:** Four payment choices, all in view.
- **Bad:** A drop-down holding only Yes and No.
- **Check:** Count the options in each drop-down. If they fit on the screen, show them.
- **Source:** [GOV.UK: Select](https://design-system.service.gov.uk/components/select/); [NN/g: Website forms](https://www.nngroup.com/articles/web-form-design/)

### FORM-14: Keep forms in one column, with related fields together

**SHOULD** · Expert guidance

With several columns, people skip fields or fill in the wrong ones.

- **Good:** Address fields together under one heading, one below the other.
- **Bad:** Two columns where it is unclear whether to read across or down.
- **Check:** Follow the fields with a finger. There should be only one possible order.
- **Source:** [Baymard: Multicolumn forms](https://baymard.com/research-articles/avoid-multi-column-forms); [NN/g: Form design white space](https://www.nngroup.com/articles/form-design-white-space/)

### FORM-15: Put hints before the field, in one short sentence, and say why you ask for anything personal

**SHOULD** · Expert guidance

A rule shown only after a mistake feels like a trap.

- **Good:** "ID number. We use it to find your record."
- **Bad:** The format rules appear only in the error message.
- **Check:** Read each hint aloud. If it is longer than one sentence, move the detail into the page.
- **Source:** [GOV.UK: Text input](https://design-system.service.gov.uk/components/text-input/); [NN/g: Website forms](https://www.nngroup.com/articles/web-form-design/)

### FORM-16: Split a long form into short steps, and put the easy, needed questions first

**SHOULD** · Research

Most people who leave a long task leave near the start, and shorter parts go with more people finishing. These studies were mostly of courses, not forms.

- **Good:** Five short steps with headings, starting with "Can you use this service?"
- **Bad:** Sixty fields on one page.
- **Check:** Time the first step on a phone. Count how many people drop out at each step.
- **Source:** [Q4.1](findings/q4-finishing-long-tasks.md#1-most-people-who-leave-a-long-task-leave-near-the-start), grade B, Mixed; [Q4.2](findings/q4-finishing-long-tasks.md#2-short-simple-parts-go-with-more-people-finishing), grade C, Mixed; [GOV.UK: Structuring forms](https://www.gov.uk/service-manual/design/form-structure)

### FORM-17: Save a long form after every step, and let people come back to it

**SHOULD** · Judgement

Calls, flat batteries and lost signal interrupt people. They blame time and slow internet for not finishing, but saving itself has not been tested in this review.

- **Good:** "Saved at 14:05. You can close this and come back within 30 days."
- **Bad:** Closing the browser on step 6 means starting from step 1.
- **Check:** Fill in half the form, close the browser, and open it again.
- **Source:** [Q4.7](findings/q4-finishing-long-tasks.md#7-people-blame-time-and-slow-internet), grade C, Local; [GOV.UK: Task list](https://design-system.service.gov.uk/components/task-list/)

### FORM-18: Show all the answers for checking before the final send, with a Change link beside each

**SHOULD** · Expert guidance

People get a second chance to notice mistakes. For money, legal or data changes, see BTN-07.

- **Good:** "Check your answers", then "Send application".
- **Bad:** The last question's button sends everything without warning.
- **Check:** Change one answer from the check page. You should come straight back to it.
- **Source:** [GOV.UK: Check answers](https://design-system.service.gov.uk/patterns/check-answers/)

### FORM-19: Do not count on a progress bar to make people finish

**SHOULD** · Research

**If you show progress, make it true.**

In 32 experiments with web surveys, a steady bar did not cut the number who left, and one that started slowly made it worse. The studies are old and from elsewhere.

- **Good:** "Question 3 of 9", when there really are nine.
- **Bad:** A bar that jumps from 20% to 90%.
- **Check:** Walk through the longest and shortest routes. The count stays right on both.
- **Source:** [Q4.4](findings/q4-finishing-long-tasks.md#4-a-plain-progress-bar-does-not-reliably-help), grade C, Borrowed; [GOV.UK: Question pages](https://design-system.service.gov.uk/patterns/question-pages/)

### FORM-20: Say any limit before people reach it

**SHOULD** · Expert guidance

Finding out after typing or uploading wastes time and data. Test first whether you need the limit at all.

- **Good:** "Photo of your ID, up to 5 MB, JPG or PNG", and "You have 40 characters left".
- **Bad:** "File too large", after a five-minute upload.
- **Check:** Look at each field with a limit on length, size or type. Is the limit in view from the start?
- **Source:** [NN/g: Website forms](https://www.nngroup.com/articles/web-form-design/); [GOV.UK: Character count](https://design-system.service.gov.uk/components/character-count/)

## Buttons

### BTN-01: Use one main button on a screen

**SHOULD** · Expert guidance

Several strong buttons compete, and people cannot tell which one moves them on.

- **Good:** One filled "Save and continue", with "Save and come back later" as a plain button.
- **Bad:** Four buttons in the same bright colour.
- **Check:** Blur your eyes. Only one button should stand out.
- **Source:** [GOV.UK: Button](https://design-system.service.gov.uk/components/button/)

### BTN-02: Write on the button what it does

**SHOULD** · Expert guidance

"OK" and "Submit" make people look back to find out what they are agreeing to.

- **Good:** "Send application", "Pay KES 500".
- **Bad:** "OK", "Submit", "Yes".
- **Check:** Read only the button. Do you know what will happen?
- **Source:** [GOV.UK: Button](https://design-system.service.gov.uk/components/button/); [NN/g: OK-Cancel or Cancel-OK](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/)

### BTN-03: Put the main button straight after the last field, in line with the left edge of the form

**SHOULD** · Expert guidance

That is where people are looking when they finish. A button far to the right is easy to miss, above all when zoomed in.

- **Good:** On a computer, the button lines up with the fields. On a phone, it fills the width.
- **Bad:** The button is at the far right of a wide page.
- **Check:** Zoom to 200% on a computer. The button is still in view after the last field.
- **Source:** [GOV.UK: Button](https://design-system.service.gov.uk/components/button/)

### BTN-04: Put the main button first and the other one after it

**SHOULD** · Expert guidance

**Keep that order everywhere.**

Experts say either order can work, and keeping to one matters more. See [button order](#button-order).

- **Good:** "Save changes", then "Cancel", in every dialog.
- **Bad:** "Save, Cancel" on one screen and "Cancel, Save" on the next.
- **Check:** List the button pairs in the product. The order never changes.
- **Source:** [NN/g: OK-Cancel or Cancel-OK](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/); [GOV.UK: Button](https://design-system.service.gov.uk/components/button/)

### BTN-05: Do not grey out the button while a form is unfinished

**SHOULD** · Expert guidance

**Let people press it, then show what is missing.**

A grey button is hard to read and does not say what is wrong. See [disabled buttons](#disabled-buttons).

- **Good:** Pressing "Continue" shows "Enter your phone number".
- **Bad:** A grey "Continue" with no reason given.
- **Check:** Open the empty form and press the button. You should get help.
- **Source:** [GOV.UK: Button](https://design-system.service.gov.uk/components/button/)

### BTN-06: When a button is pressed, show at once that it is working, and ignore the second press

**SHOULD** · Expert guidance

On a slow connection people press again, and things get sent twice. The server must guard against this too: see NET-06.

- **Good:** The button changes to "Sending…" and cannot be pressed until there is an answer.
- **Bad:** Nothing changes for eight seconds.
- **Check:** Slow the connection in the browser and press twice quickly. Only one request does the work.
- **Source:** [GOV.UK: Button](https://design-system.service.gov.uk/components/button/); [web.dev: Payment and address form best practices](https://web.dev/articles/payment-and-address-form-best-practices); [NN/g: Button states communicate interaction](https://www.nngroup.com/articles/button-states-communicate-interaction/)

### BTN-07: Where people pay, sign something legal, or change or delete stored data, let them undo it, correct it, or check it first

**MUST** · Standard

These mistakes cost the most and are the hardest to put right.

- **Good:** "You are sending KES 5,000 to Jane W., 0712 345 678. Send / Change".
- **Bad:** One tap sends the money.
- **Check:** Make a wrong entry on purpose. Is there a way to stop or reverse it?
- **Source:** [WCAG 3.3.4 Error Prevention](https://www.w3.org/TR/WCAG22/#error-prevention-legal-financial-data)

### BTN-08: Keep dangerous actions away from everyday ones, and name exactly what will be lost

**SHOULD** · Expert guidance

A slip next to a common button destroys work. A vague "Are you sure?" gets an automatic yes. Offer undo where you can, and keep confirmation for serious cases.

- **Good:** "Delete 24 photos? You cannot get them back." with "Delete photos" and "Keep photos".
- **Bad:** "Delete" right beside "Edit", then "Are you sure? Yes / No".
- **Check:** Read the question without the page behind it. Do you know what will go?
- **Source:** [NN/g: Dangerous options](https://www.nngroup.com/articles/proximity-consequential-options/); [NN/g: Confirmation dialog](https://www.nngroup.com/articles/confirmation-dialog/); [GOV.UK: Button](https://design-system.service.gov.uk/components/button/)

### BTN-09: Do not add Reset or Clear buttons to forms

**SHOULD** · Expert guidance

They almost never help, and one wrong tap wipes everything.

- **Good:** Only "Send" and, where needed, "Save and come back later".
- **Bad:** "Clear form" beside "Send".
- **Check:** Search the code for `type="reset"`.
- **Source:** [NN/g: Reset and cancel buttons](https://www.nngroup.com/articles/reset-and-cancel-buttons/)

### BTN-10: If someone is not allowed to use an action, hide it or say why

**SHOULD** · Judgement

A silent grey button leaves them guessing.

- **Good:** "Only the group treasurer can approve payments."
- **Bad:** A grey "Approve" with no reason.
- **Check:** Sign in with each role and look at every button.
- **Source:** None. This is a judgement.

## Error messages

Where the message goes. This table is a quick guide, and the rules below give the sources.

| What happened | Where to say it |
| --- | --- |
| One field is wrong | Beside that field |
| Several fields are wrong | Beside each one, and in a list at the top |
| A button's action failed | Beside the button |
| The connection dropped | A strip on the page that stays until it is fixed |
| Work cannot go on without a choice | A dialog with a clear way forward |
| No access, missing page, or system down | A full page with a next step |

### ERR-01: Say in words which field has the problem and what the problem is

**MUST** · Standard

A red border alone does not tell people what is wrong, and some cannot see it.

- **Good:** "Enter a phone number with 10 digits, like 0712 345 678", under the phone field.
- **Bad:** The box turns red. Nothing else.
- **Check:** Turn the screen to greyscale. Can you still find and understand every error?
- **Source:** [WCAG 3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification); [WCAG 1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color)

### ERR-02: If you know how to fix it, say how

**MUST** · Standard

"Invalid" sends people guessing. In Baymard's tests, some gave up because the message was too vague.

- **Good:** "The date must be in the past."
- **Bad:** "Invalid input."
- **Check:** Trigger each error and follow only what the message says. Does that fix it?
- **Source:** [WCAG 3.3.3 Error Suggestion](https://www.w3.org/TR/WCAG22/#error-suggestion); [Baymard: Validation errors](https://baymard.com/research-articles/adaptive-validation-error-messages)

### ERR-03: Put the message beside its field

**SHOULD** · Expert guidance

**After a failed send, also list all the errors at the top, each linked to its field.**

The list shows how much is wrong, and the message beside the field shows where. Never use the list alone.

- **Good:** "There is a problem: Enter your phone number" at the top, and the same words at the field.
- **Bad:** A pop-up that must be closed before the form can be fixed.
- **Check:** Send the form with two mistakes. Focus moves to the list, and each line jumps to its field.
- **Source:** [GOV.UK: Error summary](https://design-system.service.gov.uk/components/error-summary/); [NN/g: Errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/)

### ERR-04: Never clear what people typed when there is an error

**SHOULD** · Expert guidance

They need to see the mistake to fix it. Losing correct answers too makes some people give up. Password boxes on a failed sign-in are the exception.

- **Good:** The form comes back with everything still in it.
- **Bad:** One wrong digit empties the page.
- **Check:** Make one mistake in a full form and send it. Everything else stays.
- **Source:** [GOV.UK: Error message](https://design-system.service.gov.uk/components/error-message/); [Baymard: Keeping card details](https://baymard.com/research-articles/preserve-card-details-on-error); [GOV.UK: Passwords](https://design-system.service.gov.uk/patterns/passwords/)

### ERR-05: Never show an error before the person has finished with the field

**SHOULD** · Expert guidance

It scolds people for something they are still doing. When to check is disputed: see [when to check a field](#when-to-check-a-field).

- **Good:** Nothing while typing. The message comes after leaving the field, or after pressing the button.
- **Bad:** "Invalid email" after the first letter.
- **Check:** Type slowly in each field. No red until you leave it, and none on a box you passed through empty.
- **Source:** [NN/g: Errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/); [NN/g: Error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/); [Baymard: Inline validation](https://baymard.com/research-articles/inline-form-validation); [GOV.UK: Validation](https://design-system.service.gov.uk/patterns/validation/)

### ERR-06: Take the error away as soon as it is fixed

**SHOULD** · Expert guidance

An old error on a corrected field makes people doubt a right answer.

- **Good:** The message goes when the tenth digit is typed.
- **Bad:** The red message stays until the form is sent again.
- **Check:** Cause an error, fix it, and watch the message.
- **Source:** [Baymard: Inline validation](https://baymard.com/research-articles/inline-form-validation)

### ERR-07: Use plain, calm words

**SHOULD** · Expert guidance

**No codes, no blame.**

Codes mean nothing to most people, and words such as "illegal" sound like an accusation.

- **Good:** "Enter your full name."
- **Bad:** "Error 0x643: you entered an illegal value."
- **Check:** Read the message aloud. Would you say it to someone's face?
- **Source:** [GOV.UK: Error message](https://design-system.service.gov.uk/components/error-message/); [NN/g: Error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/)

### ERR-08: When the fault is yours, say so, and say what happened to their work and what to do next

**SHOULD** · Expert guidance

People need to know whether to wait, try again or start over.

- **Good:** "Sorry, our system has a problem. Your answers are saved. Try again after 2pm, or call us."
- **Bad:** "Something went wrong."
- **Check:** Switch off the server and try to send. Does the message answer: is my work safe, and what now?
- **Source:** [GOV.UK: Problem with the service pages](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/); [GOV.UK: Service unavailable pages](https://design-system.service.gov.uk/patterns/service-unavailable-pages/)

### ERR-09: Do not use a field error for something the person cannot fix

**SHOULD** · Expert guidance

No typing will help someone who is not eligible, or when places are full.

- **Good:** A page that says "This loan is for registered groups. Here is how to register."
- **Bad:** "Invalid ID number", when the real reason is age.
- **Check:** List every error. Can each one be fixed in the form? If not, it needs its own page.
- **Source:** [GOV.UK: Error message](https://design-system.service.gov.uk/components/error-message/)

### ERR-10: Join each message to its field in the code

**SHOULD** · Standard

A screen reader can then read the message with the field. This is a technique from the W3C's guide to forms. WCAG does not demand this exact method.

- **Good:** `<input id="phone" aria-describedby="phone-error" aria-invalid="true">`, with the message in `id="phone-error"`.
- **Bad:** Red text near the field, with nothing joining them.
- **Check:** Move to the field with a screen reader on. You should hear the message.
- **Source:** [W3C: Form notifications](https://www.w3.org/WAI/tutorials/forms/notifications/); [WCAG 1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships)

### ERR-11: On a failed sign-in, do not say which part was wrong

**SHOULD** · Expert guidance

Saying "wrong password" confirms that the account exists, which helps a thief. This is the exception to ERR-02.

- **Good:** "The phone number or password is not right. Try again, or reset your password."
- **Bad:** "No account with this number."
- **Check:** Try a real number with a wrong password, then a made-up number. Both show the same words.
- **Source:** [GOV.UK: Passwords](https://design-system.service.gov.uk/patterns/passwords/)

## Success and confirmation

### DONE-01: After a task, show a page that says it is done, what happens next, and when

**SHOULD** · Expert guidance

Without it people wonder whether it worked, and may send again.

- **Good:** "Application sent. We will send you a text by Friday 8 January."
- **Bad:** The form goes blank.
- **Check:** Finish the task, then ask someone: did it work, and what happens now?
- **Source:** [GOV.UK: Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/)

### DONE-02: Give people a record they can keep and find again

**SHOULD** · Expert guidance

Some people bookmark the confirmation page as a receipt. A phone may also be shared, borrowed or flat when a message comes.

- **Good:** A reference number on the page and in a text message, with "Save this page".
- **Bad:** A reference number that is shown once and disappears.
- **Check:** Close the page. Can you still find the number tomorrow?
- **Source:** [GOV.UK: Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/); [Q5.3](findings/q5-cost-devices-and-slow-connections.md#3-has-a-phone-does-not-mean-can-use-it-now), grade C, Local

### DONE-03: Announce short messages such as "Saved" to screen readers, without moving the person

**MUST** · Standard

Someone who cannot see the message otherwise never learns that it worked.

- **Good:** `<p role="status">Saved</p>`, already in the page and then filled in.
- **Bad:** Green text that only appears on the screen.
- **Check:** Turn on the phone's screen reader and save something.
- **Source:** [WCAG 4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages)

### DONE-04: Say "done" only when it is really done

**SHOULD** · Judgement

If the phone has stored the answer but the server has not, "Sent" is false, and people will act on it.

- **Good:** "Saved on this phone. Not sent yet."
- **Bad:** "Success!" while the request is still waiting.
- **Check:** Go offline and send. The words must match what has really happened.
- **Source:** None. This is a judgement.

### DONE-05: Do not put anything important only in a message that disappears

**SHOULD** · Expert guidance

People look away, read slowly or are reading in a second language. GitHub's design system advises against these "toasts" altogether. NN/g accepts them for small things.

- **Good:** "Payment received" stays on the page and in the history.
- **Bad:** A two-second pop-up is the only sign that money moved.
- **Check:** Look away for ten seconds after the action. Can you still tell what happened?
- **Source:** [GitHub Primer: Notifications and messages](https://primer.style/accessibility/patterns/accessible-notifications-and-messages/); [NN/g: Error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/)

## Loading, empty, offline and partly finished

What to show while people wait:

| Wait | Show |
| --- | --- |
| Under 1 second | Nothing |
| 1 to 10 seconds | A spinner where the content will be, with words |
| Over 10 seconds, or a long upload | Real progress, and a way to cancel |

### STATE-01: Show that something is happening when a wait passes one second

**SHOULD** · Expert guidance

After about a second people lose their flow. In one study, people shown a moving bar waited about three times longer than those shown nothing.

- **Good:** "Loading your payments…" beside a spinner.
- **Bad:** A white screen.
- **Check:** Slow the connection and time how long the screen says nothing.
- **Source:** [NN/g: Response times](https://www.nngroup.com/articles/response-times-3-important-limits/); [NN/g: Progress indicators](https://www.nngroup.com/articles/progress-indicators/)

### STATE-02: If a wait may pass ten seconds, show real progress and a way out

**SHOULD** · Expert guidance

Ten seconds is about the limit of attention. An endless spinner looks the same as a crash.

- **Good:** "Uploading: 3 of 8 photos. Cancel".
- **Bad:** A spinner that turns for a minute.
- **Check:** Upload a large file on a slow connection.
- **Source:** [NN/g: Response times](https://www.nngroup.com/articles/response-times-3-important-limits/); [NN/g: Progress indicators](https://www.nngroup.com/articles/progress-indicators/)

### STATE-03: On an empty screen, say why it is empty and how to start

**SHOULD** · Expert guidance

A blank area looks like a fault.

- **Good:** "No sales yet. Record your first sale."
- **Bad:** An empty table with headings only.
- **Check:** Open every list with a new account, and search for something that does not exist.
- **Source:** [NN/g: Empty states](https://www.nngroup.com/articles/empty-state-interface-design/)

### STATE-04: Do not show "nothing found" while still loading

**SHOULD** · Expert guidance

People believe it and leave, or enter the same thing again.

- **Good:** "Looking for your records…", and only then "No records".
- **Bad:** "No records", replaced four seconds later by twenty records.
- **Check:** Slow the connection and open each list.
- **Source:** [NN/g: Empty states](https://www.nngroup.com/articles/empty-state-interface-design/)

### STATE-05: When the connection drops, say so, and say what still works

**SHOULD** · Expert guidance

People need to know whether to wait, move or carry on. Use plain words, because "offline" is often misunderstood.

- **Good:** "No internet. You can keep filling this in. We will send it when you are connected."
- **Bad:** The browser's own error page.
- **Check:** Switch on flight mode in the middle of a task.
- **Source:** [web.dev: Offline ux design guidelines](https://web.dev/articles/offline-ux-design-guidelines)

### STATE-06: Show unfinished work clearly, and open it where the person stopped

**SHOULD** · Expert guidance

People forget where they were, above all after days away.

- **Good:** "Your application: 3 of 5 parts completed. Continue with Documents."
- **Bad:** The home page looks the same whether or not a form is half done.
- **Check:** Leave a task half done and sign in again. How many taps does it take to carry on?
- **Source:** [GOV.UK: Complete multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/)

### STATE-07: If a session will time out, warn people and let them ask for more time

**MUST** · Standard

Slow readers, people on slow internet and people who are interrupted lose their work.

- **Good:** "You will be signed out in 2 minutes. Stay signed in".
- **Bad:** The form is sent and the answer is "Session expired".
- **Check:** Leave the page open past the limit. You get at least 20 seconds to extend it with one simple action.
- **Source:** [WCAG 2.2.1 Timing Adjustable](https://www.w3.org/TR/WCAG22/#timing-adjustable)

### STATE-08: Give every wait a limit, then show an error and a way to try again

**SHOULD** · Expert guidance

On a weak signal an answer may never come, and the spinner turns for ever.

- **Good:** After 30 seconds: "This is taking too long. Your answers are saved. Try again".
- **Bad:** "Loading…" for ten minutes.
- **Check:** Cut the connection while a page is loading. When does the screen admit it?
- **Source:** [AWS: Retries and backoff](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter)

## Slow internet

### NET-01: Set a weight limit for each page and test against it

**SHOULD** · Expert guidance

Data costs money and slow pages lose people's patience. The middle mobile home page weighed 2,362 KB in July 2025, so copying what is common is not enough.

- **Good:** "Under 170 KB, compressed, for what the first screen needs."
- **Bad:** A 3 MB home page with a video.
- **Check:** Load the page with an empty cache and read the total in the browser's Network tab.
- **Source:** [web.dev: Performance budgets](https://web.dev/articles/performance-budgets-101); [Web Almanac 2025: Page weight](https://almanac.httparchive.org/en/2025/page-weight); [Q5.1a](findings/q5-cost-devices-and-slow-connections.md#1a-data-cost-limits-how-much-people-use-the-internet), grade C, Mixed

### NET-02: Cut code before you cut pictures, and test on a cheap phone

**SHOULD** · Research

On cheap phones, nearly half of the loading time went on running JavaScript. The tests were done outside Kenya.

- **Good:** Plain HTML and CSS, with a few KB of script.
- **Bad:** A large framework to show one form.
- **Check:** Load the page on a phone with 1 GB of memory, or as close as you can find.
- **Source:** [Q5.2](findings/q5-cost-devices-and-slow-connections.md#2-popular-pages-are-too-heavy-for-cheap-phones), grade B for loading only, Borrowed

### NET-03: Send small pictures to small screens, and load the ones further down later

**SHOULD** · Expert guidance

Pictures made for a computer can use two to four times more data than a phone needs.

- **Good:** `srcset` with a 480px version, and `loading="lazy"` on pictures below the first screen.
- **Bad:** A 4000px photo shrunk with CSS, or lazy loading on the main picture at the top.
- **Check:** Look at the size of each picture in the Network tab at 360px.
- **Source:** [web.dev: Serve responsive images](https://web.dev/articles/serve-responsive-images); [web.dev: Lazy loading](https://web.dev/articles/browser-level-image-lazy-loading)

### NET-04: Make the main content and forms work before any script loads

**SHOULD** · Expert guidance

Scripts fail on weak connections and old browsers. Plain HTML still works.

- **Good:** A form that posts normally, which a script then improves.
- **Bad:** A blank page until 800 KB of script arrives.
- **Check:** Turn JavaScript off and try the main task.
- **Source:** [GOV.UK: Progressive enhancement](https://www.gov.uk/service-manual/technology/using-progressive-enhancement)

### NET-05: Save typed work on the device as people go, and say where it is saved

**SHOULD** · Judgement

A lost connection should not cost anyone their typing. On a shared or cyber computer, saved answers can be seen by the next person, so offer a way to clear them and do not store secrets.

- **Good:** "Saved on this phone. Clear my answers".
- **Bad:** Saving an ID number silently on a cyber computer.
- **Check:** Type, close the tab, and open it again. Then check that Clear really removes everything.
- **Source:** [MDN: localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage); [web.dev: Offline ux design guidelines](https://web.dev/articles/offline-ux-design-guidelines)

### NET-06: Do not automatically resend a request that could act twice, such as a payment, unless the server can tell it is a repeat

**MUST** · Standard

The first try may have worked even though the answer never came back. HTTP says that clients should not repeat such requests without a way to know it is safe.

- **Good:** Each payment carries its own unique key. A second copy returns the first result.
- **Bad:** The app retries "send money" three times on a weak signal.
- **Check:** Cut the connection just after sending, then retry. Only one payment is recorded.
- **Source:** [RFC 9110, HTTP](https://www.rfc-editor.org/rfc/rfc9110.txt); [IETF draft: Idempotency-Key](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/); [AWS: Retries and backoff](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter)

### NET-07: When retrying safe requests, wait longer each time, add a random delay, and stop after a few tries

**SHOULD** · Expert guidance

When many phones retry together, they can keep a struggling server down.

- **Good:** Tries after about 1, 2 and 4 seconds, then a "Try again" button.
- **Bad:** A retry every second, for ever.
- **Check:** Block the server and watch the requests. The gaps grow, and then they stop.
- **Source:** [AWS: Retries and backoff](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter)

### NET-08: Aim for the main content to show within 2.5 seconds for three visits in four

**SHOULD** · Expert guidance

This is Google's line for a good experience. It is a target, not proof that people stay.

- **Good:** Measured on real phones, 75% of visits are under 2.5 seconds.
- **Bad:** Tested once, on office Wi-Fi.
- **Check:** Measure Largest Contentful Paint for mobile visitors at the 75th percentile.
- **Source:** [web.dev: Web Vitals](https://web.dev/articles/vitals)

## Websites: finding the right information

### SITE-01: Answer the question in the first lines, then give the detail

**SHOULD** · Expert guidance

People scan. In one NN/g study, 79% always scanned a new page and only 16% read word by word.

- **Good:** "A permit costs KES 5,000 and takes 3 days." first, then the steps.
- **Bad:** A page that opens with the history of the department.
- **Check:** Read only the first two paragraphs. Is the main question answered?
- **Source:** [NN/g: How users read on the web](https://www.nngroup.com/articles/how-users-read-on-the-web/); [NN/g: F-shaped reading](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)

### SITE-02: Name sections by what visitors look for, not by your departments

**SHOULD** · Expert guidance

People follow words that match what they have in mind.

- **Good:** "Fees", "Apply", "Results".
- **Bad:** "Directorate of Corporate Services".
- **Check:** Ask five people outside your team where they would look for three things.
- **Source:** [NN/g: Menu design](https://www.nngroup.com/articles/menu-design/); [NN/g: Information scent](https://www.nngroup.com/articles/information-scent/)

### SITE-03: Give more than one way to reach a page, such as a menu and a search or a full list

**MUST** · Standard

If one way fails, there is another. Steps inside a task are exempt.

- **Good:** A menu, and a search box on every page.
- **Bad:** A page that can only be reached from last month's news.
- **Check:** Pick five pages. Reach each one in two ways.
- **Source:** [WCAG 2.4.5 Multiple Ways](https://www.w3.org/TR/WCAG22/#multiple-ways); [NN/g: Search visible and simple](https://www.nngroup.com/articles/search-visible-and-simple/)

### SITE-04: Show who runs the site and an official way to check it

**SHOULD** · Research

Many people first ask whether something is a scam, and they look at small signs, above all the number. Signs can be copied, so give people a second way to check.

- **Good:** The organisation's name, office, official number and "How to check a message is from us".
- **Bad:** A contact form with no name, number or place.
- **Check:** Can a stranger find out who runs this, and confirm it somewhere else, in one minute?
- **Source:** [Q1.1](findings/q1-first-visit-trust.md#1-real-messages-are-often-taken-for-scams), grade C, Local; [Q1.4](findings/q1-first-visit-trust.md#4-people-check-small-signs-before-they-act), grade C, Local

### SITE-05: Show the date on anything that can go out of date, such as fees, hours and deadlines

**SHOULD** · Judgement

An old fee can cost someone a wasted trip.

- **Good:** "Fees checked on 4 January 2027".
- **Bad:** "New!", on a notice from three years ago.
- **Check:** List the pages with prices or dates. Each shows when it was last checked, and by which office.
- **Source:** None. This is a judgement.

### SITE-06: Let people read before you ask them to register

**SHOULD** · Expert guidance

A login wall asks for work before showing any value.

- **Good:** Prices and rules are open to all. An account is needed only to apply.
- **Bad:** "Sign in to see our services".
- **Check:** Open the site as a stranger. What can you learn without an account?
- **Source:** [NN/g: Login walls](https://www.nngroup.com/articles/login-walls/)

## Applications: completing a task

### APP-01: Give a first useful result before asking for an account

**SHOULD** · Research

Every step before that result loses people. No study found here removed the account and measured the change.

- **Good:** Work out the loan cost first, then "Create an account to apply".
- **Bad:** Email, password, code and profile photo before the first screen.
- **Check:** Count the steps from opening the app to the first useful result.
- **Source:** [Q2.1](findings/q2-getting-people-started.md#1-steps-before-the-first-useful-result-lose-people), grade B, Local; [NN/g: Login walls](https://www.nngroup.com/articles/login-walls/)

### APP-02: Before a task starts, say what it needs, what it costs and how long it takes

**SHOULD** · Expert guidance

People can get the ID or the money ready, and not stop halfway.

- **Good:** "You need your ID and KRA PIN. It takes about 10 minutes and costs KES 200."
- **Bad:** The fee appears on the last step.
- **Check:** Compare the start page with every document and payment asked for later.
- **Source:** [GOV.UK: Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)

### APP-03: For a long job with parts in any order, show a task list with a status for each part

**SHOULD** · Expert guidance

People see what is done and what is left, and choose what they can do now. Do not use one for a short job or a fixed order.

- **Good:** "Business details: Completed. Documents: Not yet started."
- **Bad:** One long form that hides how much is left.
- **Check:** Finish one part and return. Its status has changed, and the next part is clear.
- **Source:** [GOV.UK: Task list](https://design-system.service.gov.uk/components/task-list/)

### APP-04: Always give a clear way out, and say whether the work is kept

**SHOULD** · Expert guidance

People press things by mistake. A bare X may mean "close" or "throw away".

- **Good:** "Save and close", and "Discard draft".
- **Bad:** An X that deletes a half-written message.
- **Check:** Start each task and leave it. Were you told what happens to your work?
- **Source:** [NN/g: Cancel vs close](https://www.nngroup.com/articles/cancel-vs-close/); [NN/g: 10 usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)

### APP-05: Plan for a helper: let someone assist without needing the password

**SHOULD** · Research

Many people use systems with an M-Pesa agent, a relative or staff at the cyber. A "helper mode" is untested.

- **Good:** The helper fills in the form, and the owner approves with a code on their own phone.
- **Bad:** A design where the only way to get help is to give away the PIN.
- **Check:** Do the task with one person typing for another. What private details had to be shared?
- **Source:** [Q5.4](findings/q5-cost-devices-and-slow-connections.md#4-many-people-use-a-system-through-a-helper-they-trust), grade B, Local

### APP-06: Let people change their phone number and recover the account without the old phone

**SHOULD** · Research

Numbers are shared, changed and sometimes recorded wrongly.

- **Good:** "Lost this number? Use your email or visit an office."
- **Bad:** The only way in is a code to a lost SIM card.
- **Check:** Try to get back in without the old number.
- **Source:** [Q6.3](findings/q6-why-systems-are-abandoned.md#3-a-phone-number-is-not-a-steady-link-to-one-person), grade C, Local

### APP-07: Do not make a download the first step

**SHOULD** · Research

Some people resist downloading an app, even one they like once it is installed. This rests mainly on one study.

- **Good:** A web page does the first task. The app is offered afterwards.
- **Bad:** "Download our app to continue".
- **Check:** Can a new person finish the main task in the browser?
- **Source:** [Q5.1b](findings/q5-cost-devices-and-slow-connections.md#1b-some-people-resist-downloading-an-app-even-one-they-like), grade C, Local

## Accessibility and plain language

### A11Y-01: Give text a contrast of at least 4.5 to 1, or 3 to 1 if it is large

**MUST** · Standard

Pale text is hard to read in sunlight, on cheap screens and with weak sight.

- **Good:** Dark grey (#20262b) on white.
- **Bad:** Light grey hints on white.
- **Check:** Test each pair of colours with a contrast checker, including hints and errors.
- **Source:** [WCAG 1.4.3 Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum)

### A11Y-02: Make the edges of inputs, icons and other controls stand out at 3 to 1

**MUST** · Standard

People must be able to see where to type or tap.

- **Good:** A mid-grey or dark border around each box.
- **Bad:** A very pale line around a white box on a white page.
- **Check:** Test the border colour against the background.
- **Source:** [WCAG 1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast)

### A11Y-03: Make everything work with a keyboard, and always show where the focus is

**MUST** · Standard

Some people cannot use a mouse or a touchscreen.

- **Good:** A thick outline moves through the page in reading order.
- **Bad:** `outline: none`, or a menu that opens only on hover.
- **Check:** Do the whole task with Tab, Enter, Space and the arrow keys. Sticky headers must not hide the focused item.
- **Source:** [WCAG 2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard); [WCAG 2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible); [WCAG 2.4.11 Focus Not Obscured](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum)

### A11Y-04: Describe useful pictures in words

**MUST** · Standard

**Mark decoration as empty.**

Screen readers read the description, and it also shows when a picture fails to load.

- **Good:** `alt="Map: the office is opposite the post office"`, and `alt=""` for a pattern.
- **Bad:** `alt="IMG_2031"`.
- **Check:** Turn pictures off. Is anything important missing?
- **Source:** [WCAG 1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content)

### A11Y-05: Let people make text twice as big without losing anything

**MUST** · Standard

Many people raise the text size on their phone.

- **Good:** Boxes grow with the text.
- **Bad:** Text is cut off, or zoom is blocked with `user-scalable=no`.
- **Check:** Set the browser's text to 200%.
- **Source:** [WCAG 1.4.4 Resize Text](https://www.w3.org/TR/WCAG22/#resize-text)

### A11Y-06: Set the page's language in the code, and mark parts in another language

**MUST** · Standard

Screen readers then pronounce the words properly.

- **Good:** `<html lang="sw">` on a Kiswahili page.
- **Bad:** `lang="en"` on every page, whatever its language.
- **Check:** View the source of one page in each language.
- **Source:** [WCAG 3.1.1 Language of Page](https://www.w3.org/TR/WCAG22/#language-of-page); [WCAG 3.1.2 Language of Parts](https://www.w3.org/TR/WCAG22/#language-of-parts)

### A11Y-07: Write short sentences in everyday words, and test instructions with people who have little schooling

**SHOULD** · Research

A quarter of the people who left one automated phone survey did not understand the instructions.

- **Good:** "Choose the crop you want to sell."
- **Bad:** "Kindly proceed to select the applicable commodity category."
- **Check:** Ask someone new to read the screen and tell you what to do, in their own words.
- **Source:** [Q2.5](findings/q2-getting-people-started.md#5-some-people-stop-because-they-do-not-understand-what-to-do), grade B, Mixed; [GOV.UK: Writing for user interfaces](https://www.gov.uk/service-manual/design/writing-for-user-interfaces)

### A11Y-08: If you translate, test the words with the people who will read them, and make the language easy to change

**SHOULD** · Research

Translated menus were often passed over, partly because the words were unfamiliar. A smaller group did choose them, so translation still matters.

- **Good:** "English | Kiswahili" at the top of every page.
- **Bad:** A machine translation nobody has read.
- **Check:** Ask readers of each language to do one task in it.
- **Source:** [Q5.6](findings/q5-cost-devices-and-slow-connections.md#6-offering-a-local-language-is-not-enough-to-get-it-used), grade C, Local

### A11Y-09: Put words beside icons, and avoid menus with many levels

**SHOULD** · Research

Many people with little schooling could not follow layered menus at first. Pictures helped, but not without support. The main study dates from 2011.

- **Good:** A house icon with "Home" beside it.
- **Bad:** Five icons with no words.
- **Check:** Cover the words. If you must guess any icon, the words are needed.
- **Source:** [Q5.5](findings/q5-cost-devices-and-slow-connections.md#5-text-menus-stop-many-people-with-little-schooling-and-pictures-alone-do-not-fix-it), grade C and old, Borrowed; [NN/g: Menu design](https://www.nngroup.com/articles/menu-design/)

### A11Y-10: Do not make signing in depend on memory or a puzzle alone

**MUST** · Standard

Remembering, copying codes and solving picture tests shut some people out.

- **Good:** Password managers and pasting work, or a link is sent to the phone.
- **Bad:** Pasting is blocked, and a puzzle must be solved.
- **Check:** Sign in using only paste or autofill.
- **Source:** [WCAG 3.3.8 Accessible Authentication](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum)

## Where experts disagree

### Required and optional fields

GOV.UK marks only the optional fields. NN/g says to mark every required field, and calls marking the optional ones too a nice extra. Baymard says to mark both, after watching people make errors when only one kind was marked. Baymard adds that short sign-up and contact forms suffer much less.

**Default:** mark both, in words (FORM-04). On a sign-in form with two boxes, you can leave the marks out.

Sources: [GOV.UK: Question pages](https://design-system.service.gov.uk/patterns/question-pages/), [NN/g: Required fields](https://www.nngroup.com/articles/required-fields/), [Baymard: Required and optional fields](https://baymard.com/research-articles/required-optional-form-fields)

### When to check a field

GOV.UK says not to check when people leave a field, and to wait until they press the button. NN/g and Baymard prefer a check as soon as the field is finished. In a 2009 test with 22 people, checking after each field was faster than checking while they typed. That is a small test. GOV.UK worries most about people who type slowly.

**Default:** always check when the button is pressed, and again on the server. Add a check on leaving a field only where the format is strict, such as an ID number. Never check while people are still typing, except for a character limit.

Sources: [GOV.UK: Validation](https://design-system.service.gov.uk/patterns/validation/), [NN/g: Errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/), [Baymard: Inline validation](https://baymard.com/research-articles/inline-form-validation), [A List Apart: Inline validation](https://alistapart.com/article/inline-validation-in-web-forms/)

### Disabled buttons

GOV.UK says to avoid them. NN/g describes a greyed-out Submit on an unfinished form as a normal button state. web.dev says to disable the button once it has been pressed, which is a different moment.

**Default:** never disable it before the press (BTN-05). Do so after the press, while the work is going on (BTN-06).

Sources: [GOV.UK: Button](https://design-system.service.gov.uk/components/button/), [NN/g: Button states](https://www.nngroup.com/articles/button-states-communicate-interaction/), [web.dev: Payment and address forms](https://web.dev/articles/payment-and-address-form-best-practices)

### Button order

NN/g says that both orders have good arguments, and that following the platform matters more. Windows puts OK first and Apple puts it last. GOV.UK puts the main button at the left edge of the form.

**Default:** main button first, on the web. In an Android or iPhone app, follow that platform (BTN-04).

Sources: [NN/g: OK-Cancel or Cancel-OK](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/), [GOV.UK: Button](https://design-system.service.gov.uk/components/button/)

### One question per page, or fewer pages

GOV.UK starts with one thing on each page. Baymard finds that the number of fields matters more than the number of steps. The two fit together.

**Default:** cut the fields first (FORM-05), then group what is left into short steps (FORM-16). On very slow internet, do not make every step a full page load.

Sources: [GOV.UK: Structuring forms](https://www.gov.uk/service-manual/design/form-structure), [Baymard: Form fields](https://baymard.com/research-articles/checkout-flow-average-form-fields)

### Password length

NIST asks for at least 15 characters when a password is the only check, and at least 8 when there is a second one. GOV.UK says at least 8.

**Default:** follow NIST. Where long passwords are too hard for your users, add a second check or send a sign-in link.

Sources: [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html), [GOV.UK: Passwords](https://design-system.service.gov.uk/patterns/passwords/)

### Spinners or grey outlines while a page loads

Grey outlines of the page, called skeleton screens, are often said to make a wait feel shorter, and NN/g recommends them for whole pages that load in under ten seconds. A small test with 136 people on phones found the opposite: the outline felt slower than a spinner or even a blank screen.

**Default:** a spinner with words (STATE-01). Use outlines only if they match the real page, and never for long waits.

Sources: [NN/g: Skeleton screens](https://www.nngroup.com/articles/skeleton-screens/), [Viget: Skeleton screens test](https://www.viget.com/articles/a-bone-to-pick-with-skeleton-screens)

### How big a tap target should be

WCAG asks for 24 pixels at level AA and 44 at level AAA. web.dev suggests about 48. NN/g asks for 1cm on the real screen.

**Default:** 24 is the floor (LAY-06), and 44 for anything that matters (LAY-07).

Sources: [WCAG 2.2](https://www.w3.org/TR/WCAG22/#target-size-minimum), [web.dev: Tap targets](https://web.dev/articles/accessible-tap-targets), [NN/g: Touch targets](https://www.nngroup.com/articles/touch-target-size/)

## When a rule does not fit

Rules can clash, and some screens are unusual. Say which rule you are leaving, why, and what you will watch to see if you were right. A MUST needs a very strong reason, because leaving it can shut someone out.

Found a rule that is wrong, or one that failed with your users? [Tell us here](https://github.com/enshikuku/systems-that-work/issues).

## Guidance pages used

All of these were opened on 26 December 2026. They are guidance and standards, so they are not in the [list of studies](sources/sources.csv).

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [A List Apart: Inline validation](https://alistapart.com/article/inline-validation-in-web-forms/)
- [AWS: Retries and backoff](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter)
- [Baymard: Form fields](https://baymard.com/research-articles/checkout-flow-average-form-fields)
- [Baymard: Inline validation](https://baymard.com/research-articles/inline-form-validation)
- [Baymard: Keeping card details](https://baymard.com/research-articles/preserve-card-details-on-error)
- [Baymard: Label position](https://baymard.com/research-articles/mobile-form-usability-label-position)
- [Baymard: Multicolumn forms](https://baymard.com/research-articles/avoid-multi-column-forms)
- [Baymard: Required and optional fields](https://baymard.com/research-articles/required-optional-form-fields)
- [Baymard: Touch keyboards](https://baymard.com/research-articles/mobile-touch-keyboards)
- [Baymard: Validation errors](https://baymard.com/research-articles/adaptive-validation-error-messages)
- [GitHub Primer: Notifications and messages](https://primer.style/accessibility/patterns/accessible-notifications-and-messages/)
- [GOV.UK: Back link](https://design-system.service.gov.uk/components/back-link/)
- [GOV.UK: Button](https://design-system.service.gov.uk/components/button/)
- [GOV.UK: Character count](https://design-system.service.gov.uk/components/character-count/)
- [GOV.UK: Check answers](https://design-system.service.gov.uk/patterns/check-answers/)
- [GOV.UK: Complete multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/)
- [GOV.UK: Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/)
- [GOV.UK: Error message](https://design-system.service.gov.uk/components/error-message/)
- [GOV.UK: Error summary](https://design-system.service.gov.uk/components/error-summary/)
- [GOV.UK: Layout](https://design-system.service.gov.uk/styles/layout/)
- [GOV.UK: Names](https://design-system.service.gov.uk/patterns/names/)
- [GOV.UK: Page not found pages](https://design-system.service.gov.uk/patterns/page-not-found-pages/)
- [GOV.UK: Passwords](https://design-system.service.gov.uk/patterns/passwords/)
- [GOV.UK: Problem with the service pages](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/)
- [GOV.UK: Progressive enhancement](https://www.gov.uk/service-manual/technology/using-progressive-enhancement)
- [GOV.UK: Question pages](https://design-system.service.gov.uk/patterns/question-pages/)
- [GOV.UK: Select](https://design-system.service.gov.uk/components/select/)
- [GOV.UK: Service unavailable pages](https://design-system.service.gov.uk/patterns/service-unavailable-pages/)
- [GOV.UK: Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/)
- [GOV.UK: Structuring forms](https://www.gov.uk/service-manual/design/form-structure)
- [GOV.UK: Task list](https://design-system.service.gov.uk/components/task-list/)
- [GOV.UK: Telephone numbers](https://design-system.service.gov.uk/patterns/phone-numbers/)
- [GOV.UK: Text input](https://design-system.service.gov.uk/components/text-input/)
- [GOV.UK: Validation](https://design-system.service.gov.uk/patterns/validation/)
- [GOV.UK: Writing for user interfaces](https://www.gov.uk/service-manual/design/writing-for-user-interfaces)
- [IETF draft: Idempotency-Key](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/)
- [MDN: inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode)
- [MDN: localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html)
- [NN/g: 10 usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [NN/g: Better link labels](https://www.nngroup.com/articles/better-link-labels/)
- [NN/g: Button states communicate interaction](https://www.nngroup.com/articles/button-states-communicate-interaction/)
- [NN/g: Cancel vs close](https://www.nngroup.com/articles/cancel-vs-close/)
- [NN/g: Confirmation dialog](https://www.nngroup.com/articles/confirmation-dialog/)
- [NN/g: Dangerous options](https://www.nngroup.com/articles/proximity-consequential-options/)
- [NN/g: Empty states](https://www.nngroup.com/articles/empty-state-interface-design/)
- [NN/g: Error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/)
- [NN/g: Errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/)
- [NN/g: F-shaped reading](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
- [NN/g: Form design white space](https://www.nngroup.com/articles/form-design-white-space/)
- [NN/g: Hamburger menus](https://www.nngroup.com/articles/hamburger-menus/)
- [NN/g: How users read on the web](https://www.nngroup.com/articles/how-users-read-on-the-web/)
- [NN/g: Information scent](https://www.nngroup.com/articles/information-scent/)
- [NN/g: Login walls](https://www.nngroup.com/articles/login-walls/)
- [NN/g: Menu design](https://www.nngroup.com/articles/menu-design/)
- [NN/g: OK-Cancel or Cancel-OK](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/)
- [NN/g: Placeholders](https://www.nngroup.com/articles/form-design-placeholders/)
- [NN/g: Progress indicators](https://www.nngroup.com/articles/progress-indicators/)
- [NN/g: Required fields](https://www.nngroup.com/articles/required-fields/)
- [NN/g: Reset and cancel buttons](https://www.nngroup.com/articles/reset-and-cancel-buttons/)
- [NN/g: Response times](https://www.nngroup.com/articles/response-times-3-important-limits/)
- [NN/g: Scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/)
- [NN/g: Search visible and simple](https://www.nngroup.com/articles/search-visible-and-simple/)
- [NN/g: Skeleton screens](https://www.nngroup.com/articles/skeleton-screens/)
- [NN/g: Touch target size](https://www.nngroup.com/articles/touch-target-size/)
- [NN/g: Website forms](https://www.nngroup.com/articles/web-form-design/)
- [RFC 9110, HTTP](https://www.rfc-editor.org/rfc/rfc9110.txt)
- [Viget: Skeleton screens test](https://www.viget.com/articles/a-bone-to-pick-with-skeleton-screens)
- [W3C: Form notifications](https://www.w3.org/WAI/tutorials/forms/notifications/)
- [Web Almanac 2025: Page weight](https://almanac.httparchive.org/en/2025/page-weight)
- [web.dev: Accessible tap targets](https://web.dev/articles/accessible-tap-targets)
- [web.dev: Layout shift](https://web.dev/articles/optimize-cls)
- [web.dev: Lazy loading](https://web.dev/articles/browser-level-image-lazy-loading)
- [web.dev: Offline ux design guidelines](https://web.dev/articles/offline-ux-design-guidelines)
- [web.dev: Payment and address form best practices](https://web.dev/articles/payment-and-address-form-best-practices)
- [web.dev: Performance budgets](https://web.dev/articles/performance-budgets-101)
- [web.dev: Serve responsive images](https://web.dev/articles/serve-responsive-images)
- [web.dev: Sign in form best practices](https://web.dev/articles/sign-in-form-best-practices)
- [web.dev: Sign up form best practices](https://web.dev/articles/sign-up-form-best-practices)
- [web.dev: Web Vitals](https://web.dev/articles/vitals)
