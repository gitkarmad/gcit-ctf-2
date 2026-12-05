# GCIT CTF 2.2.8

## Flag delivery separation

- F01-F05 retain the existing JSON response behaviour.
- F06-F15 return a neutral HTML acknowledgement for ordinary browser form submissions. The acknowledgement does not contain a flag or disclose whether the challenge condition was met.
- For F06-F15, the successful flag-bearing JSON response is returned only when the request includes `Accept: application/json`. Students can inspect and change this header in Burp Repeater, then send the replayed request to retrieve the flag from the HTTP response.
- Challenge verification, HMAC flag generation, per-session progress, reset behaviour, and simulated-only lab logic are otherwise unchanged.

## Testing notes

The package should be syntax-checked and ZIP-integrity-checked before deployment. Live Vercel and Neon behaviour is not verified by this local package build.
