# GCIT Web Security CTF 2

A Vercel-ready student portal for the second CYO201 CTF, Advanced Web Application Attacks. It contains 15 student-facing challenge pages, grouped into five domains, with per-browser progress stored in PostgreSQL/Neon.

## Important implementation status

This release is a **controlled simulation and challenge-flow prototype**, not a full intentionally vulnerable web application. The student portal does not currently provide a real catalogue, login, profile preferences, checkout, upload, document preview, URL preview, or REST API lab service. The challenge descriptions ask students to analyse representative behaviours, but the current verifier accepts a matching evidence string entered into the portal. It does not prove that a student exploited a real vulnerable endpoint.

The portal deliberately does not execute operating-system commands, execute submitted JavaScript, make SSRF requests, or access host files. Do not describe this version as a complete Burp Suite exploitation environment. If the assessment requires students to discover and exploit actual vulnerabilities, deploy separate, isolated lab services and update each challenge to point to those services before assessment.

## Challenge domains

1. Injection attacks (F01-F03)
2. Client-side attacks (F04-F06)
3. Application logic attacks (F07-F09)
4. File and server-side attacks (F10-F12)
5. API security and misconfiguration (F13-F15)

## Requirements

- Node.js 20 or later
- A dedicated Neon/PostgreSQL database for CTF 2
- A Vercel account
- A private, random flag-signing secret of at least 32 characters

## Environment variables

Configure these in Vercel for both Preview and Production:

- `DATABASE_URL`: connection string for the dedicated CTF 2 Neon database.
- `CTF2_FLAG_SECRET`: a random secret of at least 32 characters. Generate one locally using `openssl rand -hex 32`.

Do not commit either value to GitHub, put them in client-side code, or share them with students. The application derives each of the 15 flags using HMAC-SHA256 and `CTF2_FLAG_SECRET`; flags are not fixed, predictable strings in the source code. Keep the same secret across deployments if you want previously issued flags to remain valid. Changing it changes all flags.

## Database setup

1. Create a **new** Neon project/database for CTF 2. Do not reuse the CTF 1 database.
2. Open the Neon SQL Editor.
3. Run `database/schema.sql`.
4. Copy the connection string and add it to Vercel as `DATABASE_URL`.

## Local setup

```bash
npm install
# Git Bash: set the environment variables for this terminal session
export DATABASE_URL='postgresql://USER:PASSWORD@HOST/DB?sslmode=require'
export CTF2_FLAG_SECRET="$(openssl rand -hex 32)"
npx vercel dev
```

For repeated local runs, retain the same `CTF2_FLAG_SECRET`. Do not place production secrets in a committed `.env` file.

## Deployment

1. Push the contents of this folder to the CTF 2 GitHub repository.
2. Import that repository into the Vercel project.
3. Add `DATABASE_URL` and `CTF2_FLAG_SECRET` to the Vercel project environment settings for Preview and Production.
4. Redeploy after setting the environment variables.
5. Test the dashboard and each challenge page using a fresh browser session.
6. Confirm that flags are not displayed before completion and are displayed only after the portal accepts a verifier input.

## Student assessment

The application does not collect official submissions. Students should submit flags, screenshots/request-response evidence and short technical explanations through the University VLE. The portal's completion state is stored per browser session. The instructor should independently verify student evidence rather than treating portal completion as proof of a successful exploit.

## Rules of engagement

- Only interact with the dedicated CTF 2 portal and any explicitly authorised lab service.
- Do not target Vercel, Neon, university systems or third-party hosts with security testing tools.
- Do not perform denial-of-service, destructive testing or credential attacks against real accounts.
- Use dummy data only. Do not submit personal or confidential information.
- Keep instructor solutions and any signing secret private until the assessment closes.
