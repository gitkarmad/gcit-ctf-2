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
