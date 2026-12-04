# GCIT Web Security CTF 2: Interactive Simulation Release

This release adds a dedicated interactive lab request for each challenge F01-F15. It replaces the former generic `/?action=solve` proof field. Each challenge page submits to its own named lab endpoint, and the server evaluates the challenge-specific parameter before marking the challenge complete and revealing its HMAC-derived flag.

## Important scope statement

These are controlled, server-side simulations using synthetic data. They let students inspect and modify HTTP requests in Burp Suite or OWASP ZAP and compare simulated responses. They are **not** production-grade vulnerable services. They do not execute operating-system commands, run submitted JavaScript, make outbound SSRF requests, access host files, store uploaded files, or connect to a vulnerable SQL/NoSQL database. Do not describe the results as exploitation of a real vulnerable component.

## Challenge endpoints

| Challenge | Lab endpoint | Main learning activity |
|---|---|---|
| F01 | `POST /lab/catalogue/search` | Recognise a UNION/SELECT catalogue query pattern |
| F02 | `POST /lab/diagnostics/run` | Recognise command-separator syntax; no command executes |
| F03 | `POST /lab/auth/login` | Recognise a NoSQL operator-shaped username |
| F04 | `POST /lab/feedback` | Identify stored script-like input; output is escaped |
| F05 | `POST /lab/preview` | Identify a URL-fragment source and simulated DOM sink |
| F06 | `POST /lab/profile/preferences` | Observe a preference update accepted without a CSRF token field |
| F07 | `POST /lab/checkout` | Compare client-submitted price with reference price |
| F08 | `POST /lab/workflow/finalize` | Attempt finalisation before approval |
| F09 | `POST /lab/staff/decision` | Observe trust in a client-supplied role |
| F10 | `POST /lab/upload/validate` | Compare filename extension with declared MIME type; no file is stored |
| F11 | `POST /lab/documents/preview` | Request a synthetic restricted document using a traversal path |
| F12 | `POST /lab/url-preview` | Resolve a designated internal hostname to a mock response; no network request occurs |
| F13 | `POST /lab/api/profile` | Test a predictable lab-only development token |
| F14 | `POST /lab/api/records` | Request a synthetic record belonging to another test user |
| F15 | `POST /lab/api/profile/verbose` | Inspect unnecessary internal fields in a mock API response |

## Student workflow

1. Open a challenge page and note its lab endpoint.
2. Submit the baseline form once so the browser generates a request.
3. Intercept it in Burp Suite or OWASP ZAP.
4. Send it to Repeater (or an equivalent request editor).
5. Modify the challenge-specific parameter as required by the task.
6. Resend the request and inspect the simulated response.
7. Return to the challenge page and submit the tested value to record completion and reveal the flag.
8. Save request/response evidence and explain impact and mitigation.

Baseline values are not completed answers. Each challenge-specific verifier checks its own test condition.

## Environment variables

Configure these in Vercel for Preview and Production:

- `DATABASE_URL`: connection string for the dedicated CTF 2 Neon database.
- `CTF2_FLAG_SECRET`: random secret of at least 32 characters. Generate locally using `openssl rand -hex 32`.

Do not commit either value to GitHub or expose them to students. Flags are derived using HMAC-SHA256. Keep the same secret across deployments if existing flags must remain valid. Changing the secret changes all flags.

## Database setup

Run `database/schema.sql` in the dedicated Neon database for CTF 2. Do not run it against the CTF 1 database unless it has been separately backed up and intentionally selected.

## Deployment

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Confirm `DATABASE_URL` and `CTF2_FLAG_SECRET` are set in Vercel.
4. Push this project to the CTF 2 GitHub repository.
5. Redeploy the Vercel project.
6. Test all 15 challenge routes using a fresh browser session and Burp Suite HTTP history.

## Instructor verification checklist

- [ ] Dashboard loads and all 15 challenge cards appear.
- [ ] Each challenge page displays its own unique lab endpoint.
- [ ] Each lab form submits to the endpoint shown on the page.
- [ ] Baseline values do not complete the challenge.
- [ ] Challenge-specific test values produce the corresponding simulated response.
- [ ] Only successful challenge-specific verification reveals the corresponding flag.
- [ ] Progress persists in the Neon session record.
- [ ] No lab performs real command execution, script execution, outbound network access, host file access, or file storage.

## Rules of engagement

Only interact with the GCIT CTF 2 portal and its explicitly provided simulation endpoints. Do not target Vercel, Neon, university systems, or third-party hosts. Use dummy data only. Do not perform denial-of-service, destructive testing, or credential attacks against real accounts.


## Shared-classroom flag handling (v2.2.2)

- Challenge GET pages never display flag values, including after a session is marked complete.
- A flag is returned only in the JSON response to a successful challenge-specific POST request.
- Each student should use their own browser profile/session. Do not share session cookies.
- Because a flag was visible in a shared screenshot during preparation, rotate `CTF2_FLAG_SECRET` before distributing the assessment. Generate a new value with `openssl rand -hex 32`, update Vercel Production and Preview, and redeploy. This changes all 15 flags.


## Student progress reset (v2.2.3)

The dashboard includes **Reset my progress**. It clears the current browser session's completed challenge list and attempt counters, returning that student to 0/15. It does not reset other students. Students should use their own browser profile/session. The reset does not rotate flags; flag-secret rotation is an instructor deployment operation.
