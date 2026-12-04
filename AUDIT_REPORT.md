# GCIT CTF 2 source audit

## Scope reviewed

The supplied archive's Vercel handler, challenge definitions, PostgreSQL schema, package metadata, deployment rewrite and student README were reviewed.

## Confirmed findings in the supplied version

1. The application contained 15 challenge definitions and session-based progress storage.
2. Every challenge used the same generic proof-entry form. The portal did not implement the real application endpoints described in the challenge narratives.
3. The original flags were deterministic constants constructed in source code and were therefore predictable to anyone who could inspect the repository.
4. Several challenge narratives described simulated behaviours, and the README did disclose that the application was a prototype. However, the student-facing challenge pages did not make the limitation sufficiently prominent.
5. The portal did not collect official assessment submissions. The README correctly directed students to submit evidence through the VLE.

## Changes made in this package

1. Replaced predictable fixed flags with per-challenge HMAC-SHA256-derived flags using the server-side `CTF2_FLAG_SECRET` environment variable.
2. Added a minimum secret-length check. The service will fail rather than issue flags if the secret is missing or shorter than 32 characters.
3. Added `Cache-Control: no-store` and a restrictive content security policy to HTML responses, along with a referrer policy.
4. Added explicit rejection of empty verifier submissions.
5. Rewrote the README to clearly distinguish the portal prototype from a full vulnerable web application and documented the required environment variables.

## Remaining work before formal assessment

This package is not yet a real 15-lab exploitation platform. The challenge pages still use a generic evidence verifier. Build and deploy isolated lab endpoints for each intended vulnerability, then revise the tasks, expected evidence and verifier to match those endpoints. Do not run intentionally vulnerable services on the same trust boundary as the production portal or Neon database.

## Validation

The JavaScript syntax check (`node --check api/index.js`) passed in the preparation environment. A live database-backed deployment test was not performed because no access to the user's Vercel or Neon services was provided. The final deployment must be tested after the required environment variables and database schema are configured.
