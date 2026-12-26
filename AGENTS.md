# For AI coding tools

Use this file when you build, change or review a screen. The rules are in [UI-GUIDE.md](UI-GUIDE.md). They suit cheap phones, slow internet and first-time users, and they work for other people too.

## Read what the task needs

| Task | Read these rules |
| --- | --- |
| Any screen | LAY, NAV, A11Y, and the checklist below |
| A form or sign-up | FORM, BTN, ERR, DONE |
| Payment, or deleting something | BTN-06 to BTN-08, ERR-08, DONE-01 to DONE-04, NET-06 |
| A list, search or dashboard | STATE, LAY-02 |
| Uploading, saving or sending data | STATE, NET, DONE-04 |
| A website people read | SITE, NAV |
| An app where people do a task | APP, FORM, STATE |
| Choosing between two common patterns | "Where experts disagree" |

## How to use the rules

1. **MUST** rules come from standards. Evidence graded A could also earn a MUST, but nothing here has reached A. Follow them. If you cannot, stop and tell the person.
2. **SHOULD** rules are defaults. Follow them unless the project gives a reason not to.
3. The project's own design system and the person's instructions come before a SHOULD. If they break a MUST, say so and let the person decide.
4. In a review, cite the rule ID, where the problem is, and the fix. For example: "FORM-03, `signup.html` line 40: the placeholder is the only label. Add a visible label."
5. If a rule does not fit, say which one, why, and what you did. Do not bend the screen to satisfy a rule that makes it worse.
6. Report only what you checked. If you did not open the page at 360px or try the keyboard, say so.
7. Do not present a SHOULD as proven. Each rule shows its strength, and the rules have not been tested with users in Kenya. The examples are made up, so do not copy their prices or names.

## Checklist before you finish

- [ ] The screen says what it is for and what to do next (LAY-03, NAV-01)
- [ ] It works at 320px wide, and main controls are at least 44px (LAY-02, LAY-07)
- [ ] Every field has a visible label. No placeholder does its job (FORM-01 to FORM-03)
- [ ] Nothing is asked twice, and every field has a reason (FORM-05, FORM-06)
- [ ] There is one main button, and its words say what it does (BTN-01, BTN-02)
- [ ] Errors say what is wrong and how to fix it, and typed work stays (ERR-01, ERR-02, ERR-04)
- [ ] Loading, empty, failed and no-internet states exist (STATE-01 to STATE-05)
- [ ] Pressing twice or retrying cannot pay or send twice (BTN-06, NET-06)
- [ ] The success message is true and says what happens next (DONE-01, DONE-04)
- [ ] It works by keyboard, focus shows, and contrast is enough (A11Y-01 to A11Y-03)
- [ ] The page is light, and works on a slow connection (NET-01, NET-02)

## Use it in another project

Paste these two lines into that project's `CLAUDE.md` or `AGENTS.md`:

```
Before you build, change or review a screen, read https://raw.githubusercontent.com/enshikuku/systems-that-work/main/UI-GUIDE.md and follow it.
MUST rules are required and SHOULD rules are defaults. Cite rule IDs such as FORM-03, and say when a rule does not fit.
```

The address gives the newest version. To stay on one version, replace `main` with a release, such as `v1.2.0`.

## If you are editing this repository

- Do not change a finding, grade, figure or warning unless a person asks for it. The rules are in [PLAN.md](PLAN.md#5-reading-and-grading).
- Cite only sources you have opened. Write "not found" when you cannot find something.
- Never reuse or renumber a rule ID. If a rule is dropped, keep its ID and say that it was dropped.
- Never commit raw questionnaire answers.
