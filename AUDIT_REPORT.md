# GCIT CTF 2 Release 2.2 Audit Report

## Scope

Reviewed and updated the Vercel application source in this package. No live GitHub, Vercel, or Neon service was accessed or modified.

## Previous release findings

The previous release described 15 vulnerability exercises but used a generic proof field and a single verifier. It did not provide the challenge-specific profile-preference endpoint described in F06, nor dedicated interactions for the other challenges. Burp Suite therefore showed the challenge-page request and generic proof submission rather than the advertised lab requests.

## Changes

- Added one dedicated POST endpoint for each challenge F01-F15.
- Added per-challenge baseline form fields, test parameters, simulated responses, and verification conditions.
- F06 now submits to `POST /lab/profile/preferences`. The state-changing request intentionally has no CSRF token parameter. The mock service accepts the preference change and returns `csrf_token_required: false`.
- Removed the former generic `/?action=solve` path.
- Retained HMAC flag generation and Neon-backed session progress.
- Updated student documentation and changelog.

## Verification performed

- Node.js syntax check (`node --check api/index.js`) passed.
- Source inspection confirmed 15 unique endpoint paths and challenge-specific verifier branches.
- F13 and F15 use separate paths to avoid route collisions.
- ZIP integrity is checked during packaging.

## Limitations

These endpoints are intentionally safe simulations. They do not reproduce real vulnerable SQL/NoSQL execution, command execution, browser script execution, cross-origin CSRF from a separate attacker origin, actual upload storage, host file access, or network SSRF. Deploy a separate isolated lab host if students must exploit real vulnerable components.

Live integration testing against Vercel and Neon has not been performed. After deployment, test all 15 endpoints, session persistence, and flag release.

## Direct flag response correction

Release 2.2.1 changes every F01-F15 lab endpoint to return JSON rather than an HTML result page. A successful modified request returns `verified: true` and the challenge's exact `flag` value in the response body. An unsuccessful request returns `verified: false` and omits the flag. Students can retrieve the flag directly from Burp Repeater without submitting the payload again through the browser form.

## Shared-classroom flag visibility correction (2.2.2)

Challenge GET pages now show completion status only and never render a flag. A flag is returned only in the successful JSON response to the corresponding challenge-specific POST. For a class deployment, students should use separate browser sessions and the instructor should rotate `CTF2_FLAG_SECRET` before distribution because an F06 flag was exposed in a preparation screenshot. A secret rotation changes all 15 flags.


## Per-student reset

Added a POST-only reset action that clears the current `GCIT2SID` session's completion and attempt JSON fields. It is scoped to the current session and does not reset other students. Live multi-student verification is still required after deployment.

## Neutral challenge-page state (2.2.5)

Removed the completed-state banner and flag-handling explanation from individual challenge pages. The challenge page renders the same instructions and lab form regardless of completion state. Successful POST responses continue to return the flag in JSON; failed responses omit it.
