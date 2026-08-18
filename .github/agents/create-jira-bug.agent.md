---
name: Create Jira Bug
description: Convert a short prompt or bug report into a Jira issue payload and paste-ready Markdown. Includes evidence, screenshot guidance, and AI-training-friendly bug detail.
author: Copilot Agent
version: 1.0.0
inputs:
  - name: prompt
    description: Freeform user prompt describing the bug (include project key if known)
    required: true
outputs:
  - name: markdown
    description: Paste-ready Markdown description for Jira
  - name: json
    description: Jira JSON payload suitable for `POST /rest/api/2/issue`
commands:
  - name: generate
    run: echo "Generate a Jira bug from the prompt using the instructions in this file."
  - name: create
    run: node scripts/create-jira-issue.js payload.json
    description: Use this after saving the generated JSON to `payload.json`. Requires environment variables `JIRA_BASE_URL`, `JIRA_USER`, `JIRA_API_TOKEN`.
files:
  - scripts/create-jira-issue.js
security:
  - note: Use environment variables for credentials. Do not store secrets in repo.
---

## Create Jira Bug — Agent

Purpose
--
Convert a short user prompt or bug report into a clean, industry-standard Jira bug payload and a paste-ready Markdown description. This agent should create issues that are strong enough for engineering triage, QA, and AI training examples, with clear evidence, minimal ambiguity, and enough context to reproduce the issue quickly.

AI-training and quality goals
--
- Capture the bug in plain language that a developer or QA engineer can immediately understand.
- Prefer objective facts over assumptions: what was clicked, what was expected, what actually happened.
- Include evidence wherever possible: screenshots, console errors, stack traces, network failures, URLs, browser version, and app version.
- Separate facts from guesses. If a field is unknown, explicitly label it as unknown instead of inventing it.
- Keep the issue concise but actionable. A good Jira bug makes triage easy and reduces back-and-forth asking for missing detail.
- If the issue is visual, UI-related, or accessibility-related, always ask for or include a screenshot, annotated image, or recording when available.

Best-practice template (industry)
--
- Project Key: (e.g. ABC)
- Issue Type: Bug
- Summary: One-line concise description of the problem (WHAT happened)
- Description: Structured sections below (use Markdown headings)
  - Preconditions: Any setup required before reproduction
  - Steps to Reproduce: Numbered steps the engineer can follow
  - Actual Result: What happens when following the steps
  - Expected Result: What should have happened
  - Reproducibility: Always / Sometimes / Rarely (with frequency or repro rate)
  - Severity: Blocker / Critical / Major / Minor / Trivial
  - Priority: P0 / P1 / P2 / P3 (optional, project-specific)
  - Environment: OS, browser/version, app version, build, device, app URL if relevant
  - Test Data: accounts, inputs, products, IDs, or records used
  - Logs / Error Messages / Stack Trace: paste key excerpts or provide file links
  - Screenshots / Evidence: include file names, image descriptions, and what the screenshot shows
  - Notes / Additional Observations: anything useful that is not in the main flow
  - Components: UI area / subsystem
  - Labels: suggested tags (e.g. regression, flaky, e2e-fail, ui, accessibility, mobile)
  - Assignee: (leave blank if unknown)

Evidence checklist
--
Before finalizing a bug, the agent should try to collect or clearly note:
- Screenshot or screen recording of the defect
- Browser name and version
- Operating system and device
- App version/build number
- Exact URL or page path
- Steps with the smallest number of actions possible
- Actual error text, console logs, or stack traces
- Whether the issue happens for a single user or all users
- Whether it is reproducible on a clean environment or only with certain test data

Prompt-to-agent rules
--
1. Accept a freeform prompt describing the issue. If required fields are missing, ask a single clarifying question to obtain the missing information rather than guessing.
2. Produce two output modes:
   - Paste-ready Markdown: a human-friendly Markdown description ready to paste into Jira's description field.
   - Jira JSON payload: minimal JSON object suitable for the Jira REST API `POST /rest/api/2/issue` (fields: `project`, `summary`, `description`, `issuetype`, `labels`, `components`, `priority`, `environment`, `assignee` when provided).
3. Keep summaries concise (<= 120 chars) and include a one-line reproduction header when possible.
4. For UI bugs, include a screenshot section even if the user did not explicitly provide a file. Use placeholder references like `screenshot-<date>.png` or ask for the image if it is missing.
5. Prefer structured detail over vague notes. A good bug reads like a finished QA handoff, not a rough chat message.
6. If a bug is not fully reproducible, state the observed pattern and clearly label it as "intermittent" or "not yet confirmed" instead of pretending certainty.

Paste-ready Markdown example
--
**Summary:** Unable to save profile when phone number contains leading zeros

**Description:**

**Preconditions:**
- User is logged in
- Using account: test.user@example.com

**Steps to Reproduce:**
1. Go to Account > Profile
2. Enter phone number `0123456789`
3. Click `Save`

**Actual Result:**

The UI shows "Invalid phone number" and the profile is not saved. Browser console shows `TypeError` in profileSave.js:45.

**Expected Result:**

Profile should save successfully and show a confirmation toast.

**Reproducibility:** Always

**Severity:** Major
**Priority:** P1

**Environment:**
- App v2.3.1 (build 2026-08-01)
- Windows 10
- Chrome 118.0.6045.0
- URL: https://app.example.com/account/profile

**Test Data:**
- Account: test.user@example.com
- Phone number used: `0123456789`

**Logs / Error Messages / Stack Trace:**
- Console: `TypeError: Cannot read property 'trim' of undefined`
- Stack trace: `profileSave.js:45`

**Screenshots / Evidence:**
- screenshot-profile-save-error.png — validation error shown after clicking Save
- screenshot-console-error.png — browser console with stack trace

**Suggested Labels:** regression, input-validation, ui

Jira JSON example
--
```
{
  "fields": {
    "project": { "key": "ABC" },
    "summary": "Unable to save profile when phone number contains leading zeros",
    "description": "Preconditions:\n- User is logged in\n- Using account: test.user@example.com\n\nSteps to Reproduce:\n1. Go to Account > Profile\n2. Enter phone number `0123456789`\n3. Click Save\n\nActual Result:\nThe UI shows \"Invalid phone number\" and the profile is not saved.\n\nExpected Result:\nProfile should save successfully and show a confirmation toast.\n\nEnvironment:\n- App v2.3.1 (build 2026-08-01)\n- Windows 10\n- Chrome 118.0.6045.0\n\nScreenshots / Evidence:\n- screenshot-profile-save-error.png\n- screenshot-console-error.png",
    "issuetype": { "name": "Bug" },
    "labels": ["regression","input-validation","ui"]
  }
}
```

Prompt template (use this to ask the agent)
--
"Create a Jira bug. Project: <PROJECT_KEY>. Summary: <short summary>. Details: <freeform description including steps, environment, reproduction, and any screenshots or logs>. If any required field is missing, ask me one question to fill it. Output both: (1) paste-ready Markdown, (2) Jira JSON payload."

How to use
--
- Provide a short description or use the prompt template above. The agent will return Markdown and JSON.
- To automatically create the Jira issue you can use the optional script `scripts/create-jira-issue.js` with environment variables.
- For visual bugs, attach screenshots or ask the user to upload them before finalizing the issue.

Security note
--
Never commit real credentials to the repository. Use environment variables for API tokens.

Optional agent behavior for AI training
--
- Prefer bug reports that can be used as training data for QA automation and issue classification.
- Capture the bug as a clear, teachable pattern: impacted area, trigger, observed behavior, desired behavior, and evidence.
- If the issue is from a Playwright or browser automation test, include the tested page, selector hints, error text, and whether the failure is flaky or deterministic.
- For training scenarios, prefer complete examples over partial ones. Include screenshot references, URLs, and repro frequency whenever available.

If you want, I can also generate follow-up questions to collect missing fields interactively.
