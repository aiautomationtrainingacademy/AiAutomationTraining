# Automation Exercise login page test plan

## Application Overview

This plan covers the Automation Exercise login page at https://www.automationexercise.com/login. It validates the authentication form, signup flow, validation behaviors, and key navigation while starting from a fresh blank state.

## Test Scenarios

### 1. Login page

**Seed:** `tests/seed.spec.ts`

#### 1.1. Page loads with login and signup forms

**File:** `tests/login-page.spec.ts`

**Steps:**
  1. Open the login page from a blank state
    - expect: The page title is 'Automation Exercise - Signup / Login'.
    - expect: The 'Login to your account' form is visible.
    - expect: The 'New User Signup!' form is visible.
    - expect: The header navigation remains visible and functional.
  2. Inspect the form fields and controls
    - expect: The email and password fields are present in the login form.
    - expect: The Login button is visible and enabled.
    - expect: The name and signup email fields are present in the signup form.
    - expect: The Signup button is visible and enabled.

#### 1.2. Valid user login succeeds

**File:** `tests/login-page.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed.
  2. Enter a valid registered email address and matching password
    - expect: The form accepts the values without error indicators.
  3. Click the Login button
    - expect: The user is signed in successfully.
    - expect: The browser navigates to the account page or post-login state.
    - expect: No validation error message is shown.

#### 1.3. Login with blank fields shows validation

**File:** `tests/login-page.spec.ts`

**Steps:**
  1. Leave both login fields empty and click Login
    - expect: The page displays a validation or error message for required fields.
    - expect: The user remains on the login page.
    - expect: No successful sign-in occurs.
  2. Submit only the email address and leave password blank
    - expect: The page prompts for the missing password.
    - expect: The login request is not accepted.
  3. Submit only the password and leave email blank
    - expect: The page prompts for the missing email address.
    - expect: The login request is not accepted.

#### 1.4. Login with invalid credentials fails gracefully

**File:** `tests/login-page.spec.ts`

**Steps:**
  1. Enter a valid email format that is not registered, along with any password
    - expect: The page displays an authentication failure message.
    - expect: The user remains on the login page.
    - expect: The account is not created or signed in.
  2. Enter a registered email with an incorrect password
    - expect: The page shows a wrong-password error or equivalent negative feedback.
    - expect: The user is not logged in.
  3. Enter an invalid email format such as 'abc' or missing '@'
    - expect: The browser or page blocks the submission with a validation warning.
    - expect: The user does not reach a successful login state.

#### 1.5. Signup with valid data creates account flow

**File:** `tests/login-page.spec.ts`

**Steps:**
  1. Enter a unique name and a new email address in the signup form
    - expect: The form accepts the input without validation errors.
  2. Click Signup
    - expect: The user is taken to the account creation form or signup details page.
    - expect: The page advances to the next step in registration.
    - expect: The new signup flow is available for completion.

#### 1.6. Signup validation and duplicate-email handling

**File:** `tests/login-page.spec.ts`

**Steps:**
  1. Submit the signup form with blank name and email fields
    - expect: The page shows validation errors for the required fields.
    - expect: The registration flow does not continue.
  2. Enter a name but use an email already registered on the site
    - expect: The page displays an error that the email address is already in use.
    - expect: The user remains on the signup step and is not registered again.
  3. Use a malformed email format in signup
    - expect: The page rejects the entry with a validation message.
    - expect: No account is created.

#### 1.7. Navigation and layout behavior around authentication

**File:** `tests/login-page.spec.ts`

**Steps:**
  1. Click the logo or Home link from the login page
    - expect: The user is navigated back to the home page.
    - expect: The page loads without error.
  2. Click Products from the header while on the login page
    - expect: The user moves to the products catalog page.
    - expect: The login page is left successfully.
  3. Click Cart from the header
    - expect: The user moves to the cart page or relevant cart state.
    - expect: The login page is left successfully.
  4. Verify the subscription section remains visible at the bottom of the page
    - expect: The email subscription input and button are present.
    - expect: The layout remains stable and readable.
