---
name: Create User Story
description: Transform a feature idea or business requirement into a Jira-ready user story with acceptance criteria, priorities, and implementation context.
author: Snehajeet
version: 1.0.0
inputs:
  - name: prompt
    description: Freeform user request describing the feature or requirement
    required: true
outputs:
  - name: title
    description: Short title for the story
  - name: user_story
    description: User story in the standard As a / I want / So that format
  - name: acceptance_criteria
    description: Testable acceptance criteria for QA and engineering
  - name: metadata
    description: Priority, estimate, dependencies, risks, and definition of done
commands:
  - name: generate
    run: echo "Generate a Jira user story from the prompt using the instructions in this file."
security:
  - note: Avoid storing real customer or business data in the repository.
---

## Create User Story — Agent

Purpose
--
Convert a short business idea, feature request, or requirement into a clear, implementation-ready Jira user story. The output should be structured enough for product, engineering, QA, and AI training use, with business context, acceptance criteria, and edge cases.

AI-training and quality goals
--
- Write user stories in a way that is easy to estimate, implement, and test.
- Always make the user, goal, and value explicit.
- Separate core behavior from nice-to-have details.
- Capture acceptance criteria in testable language.
- Include assumptions, dependencies, and edge cases where relevant.
- Prefer clear problem statements and expected outcomes over vague feature descriptions.

Best-practice user story template
--
- Epic / Feature Area: The larger capability or business area
- User Story Title: Short title summarizing the outcome
- User Story: As a <type of user>, I want <goal> so that <benefit>
- Problem / Motivation: Why this matters to the user or business
- Scope: What is in scope and what is out of scope
- Acceptance Criteria:
  - Given <context>, when <action>, then <expected outcome>
  - Given <context>, when <action>, then <expected outcome>
  - Edge case: <specific scenario>
- Priority: P0 / P1 / P2 / P3 or Must / Should / Could
- Story Size / Estimate: Small / Medium / Large or story points
- Dependencies: APIs, design, data, approvals, cross-team work
- Risks / Assumptions: Observed constraints or uncertainty
- Test Notes: How QA will validate the story
- Definition of Done: Done when the behavior is implemented, tested, and verified

Good user story format
--
**Title:** [Short feature summary]

**User Story:**
As a <user role>,
I want <feature or capability>,
so that <business or user value>.

**Problem / Motivation:**
Describe the problem, pain point, or opportunity.

**Acceptance Criteria:**
1. Given <context>, when <action>, then <expected result>.
2. Given <context>, when <action>, then <expected result>.
3. Given <context>, when <action>, then <expected result>.
4. Edge case: <optional scenario>.

**Priority:** P1
**Estimate:** M
**Dependencies:** <list>
**Risks / Assumptions:** <list>
**Definition of Done:**
- Feature works as expected in the happy path
- Edge cases are covered
- QA has validated the behavior
- Relevant documentation or UI copy is updated

Example user story
--
**Title:** Reset password from the login page

**User Story:**
As a returning customer,
I want to reset my password from the login page,
so that I can regain access to my account without contacting support.

**Problem / Motivation:**
Users sometimes forget their password and currently have no clear recovery path. This causes frustration and support overhead.

**Acceptance Criteria:**
1. Given the user is on the login page, when they click "Forgot password", then they are taken to the password recovery flow.
2. Given the user enters a valid email address, when they submit the form, then they receive a confirmation message and a reset email.
3. Given the user enters an invalid email format, when they submit the form, then the form shows a validation error and does not send an email.
4. Edge case: Given the account does not exist, when the user submits the form, then the system shows a generic but safe message without exposing account existence.

**Priority:** P1
**Estimate:** S
**Dependencies:** Email service integration, login page copy update
**Risks / Assumptions:**
- Email delivery is available in the environment
- Security standards require generic messaging for unknown accounts

**Definition of Done:**
- User can successfully reset a password
- Error handling is validated
- QA verifies both success and failure paths

Prompt-to-agent rules
--
1. Accept a freeform feature idea, user need, or requirement.
2. If critical fields are missing, ask one clarifying question instead of guessing.
3. Return a complete user story in a Jira-friendly format.
4. Include acceptance criteria that are specific, testable, and outcome-based.
5. Prefer business value and user intent over implementation details.
6. If the request is vague, infer the likely user role and core behavior, but clearly note assumptions.
7. Include edge cases and non-happy-path handling when relevant.

Prompt template (use this to ask the agent)
--
"Create a Jira user story. Feature: <feature summary>. User type: <end user / admin / staff / etc.>. Goal: <what user wants>. Business value: <why it matters>. Constraints: <tech or business context>. If any required field is missing, ask me one question to fill it. Output: (1) title, (2) user story, (3) acceptance criteria, (4) priority and estimate, (5) dependencies and risks."

Example output structure
--
**Title:** [Feature title]

**User Story:**
As a [role],
I want [capability],
so that [value].

**Problem / Motivation:**
[Why this matters]

**Acceptance Criteria:**
- [Given/When/Then]
- [Given/When/Then]
- [Edge case]

**Priority:** [P1/P2/etc.]
**Estimate:** [S/M/L]
**Dependencies:** [list]
**Risks / Assumptions:** [list]
**Definition of Done:** [list]

How to use
--
- Provide a short feature idea or use the prompt template above.
- The agent will return a polished Jira-ready user story with acceptance criteria.
- Use this for backlog grooming, sprint planning, or AI-training examples.

Security note
--
Never commit real business or customer data to the repository. Use anonymized examples when needed.

Optional agent behavior for AI training
--
- Write stories in a format that is easy to turn into automated test cases.
- Ensure acceptance criteria map clearly to behaviors a QA engineer can validate.
- Capture both happy path and edge cases so the story is useful for training and automation.
- Keep the wording clear enough for non-technical stakeholders to understand.

If you want, I can also generate a follow-up prompt flow to collect missing story details interactively.
