# Changelog

## Interactive Simulation Release 2.2

- Replaced the generic challenge proof form with 15 dedicated lab endpoints.
- Added challenge-specific request parameters, simulated responses, and verification conditions.
- Added F06 profile-preference interaction at `POST /lab/profile/preferences`, with no CSRF token field in the request.
- Added individual verification conditions for F01-F15.
- Removed the generic `/?action=solve` verification route.
- Kept lab behaviours safe: no OS command execution, script execution, outbound network access, host filesystem access, or real file uploads.
- Updated student and instructor documentation to distinguish simulated findings from real exploitation.

- Changed all 15 lab endpoints to return structured JSON directly to Burp Repeater.
- Successful responses include `verified: true` and the exact HMAC-derived `flag` field; no second browser-form submission is required.
- Unsuccessful responses include `verified: false` and no flag.

## Release 2.2.2

- Removed flag values from challenge pages, including completed challenge pages.
- Flags are exposed only in successful JSON responses from the corresponding lab POST endpoint.
- Added shared-classroom guidance. Rotate `CTF2_FLAG_SECRET` before assessment distribution because a flag was exposed in a preparation screenshot.

## Release 2.2.3

- Added a dashboard reset control for each student's own session.
- Reset uses POST and clears only that session's completed challenges and attempt counters.
- Reset does not affect other students' sessions or change the deployment's flag secret.

## Release 2.2.4

- Reworked the website visual design into a dark cyber-operations / hacking-lab theme.
- Added terminal-style typography, dark panels, green accent colours, grid background, and higher-contrast request/response blocks.
- Preserved all challenge routes, flag-hiding behaviour, direct Repeater flag responses, and per-student reset functionality.

## Release 2.2.5

- Removed the explicit completed-challenge message from individual challenge pages.
- Completed and incomplete challenge pages now render the same lab form and instructions.
- Flags remain available only in successful JSON responses from challenge-specific POST requests.

## Release 2.2.6

- Applied a full-page cyber-range background across the dashboard and challenge pages.
- Added layered dark gradients, subtle technical grid, scanline texture, radial glow, glass-like panels and terminal status details.
- Preserved the existing challenge logic, flag response handling, hidden challenge-page completion state and per-student reset.

## v2.2.7
- Removed student-facing hints, suggested tools, evidence prompts, step-by-step guidance, endpoint helper text, and prefilled input examples.
- Unsuccessful lab responses no longer include hint text.
- Preserved challenge objectives, submission requirements, safe-simulation notice, lab endpoints, verification, flags, and per-student reset.

## 2.2.8
- F06-F15 no longer return flags in ordinary browser form responses.
- F06-F15 require JSON content negotiation (`Accept: application/json`) to return the flag-bearing JSON response, enabling retrieval through Burp Repeater.
- F01-F05 retain their existing JSON response behaviour.
