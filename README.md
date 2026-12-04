# GCIT Web Security CTF 2

A separate Vercel-ready project for the second CYO201 CTF: Advanced Web Application Attacks. It is designed around the module descriptor's Units IV, V and VI and contains 15 student-facing challenge pages across five domains.

## Challenge domains

1. Injection attacks (F01-F03)
2. Client-side attacks (F04-F06)
3. Application logic attacks (F07-F09)
4. File and server-side attacks (F10-F12)
5. API security and misconfiguration (F13-F15)

## Important implementation status

This package is a functional **challenge-flow prototype**, not yet a production-grade intentionally vulnerable web application. It provides the dashboard, 15 challenge pages, instructions, session-based progress, a simple simulated proof verifier, and server-side flag release after a matching proof is entered. The dangerous behaviours are deliberately simulated: it does not execute operating-system commands, make SSRF network requests, include arbitrary host files, or execute submitted JavaScript. The current proof verifier checks representative input patterns and should be treated as a teaching prototype, not as evidence of a real exploit against a vulnerable component.

Before using it for formal assessment, the instructor/developer should expand each simulator into a complete isolated lab interaction with request/response evidence, then independently test all 15 challenge paths. Do not advertise the present verifier as a full penetration-testing target.

## Requirements

- Node.js 20 or later
- A separate Neon/PostgreSQL database for CTF 2
- Vercel account

## Database setup

1. Create a **new** Neon project/database for CTF 2. Do not reuse the CTF 1 database if you want the two assessments isolated.
2. Open the Neon SQL Editor.
3. Run `database/schema.sql`.
4. Copy the connection string.

## Local setup

```bash
npm install
# Linux/macOS
export DATABASE_URL='postgresql://USER:PASSWORD@HOST/DB?sslmode=require'
npm run dev
```

For local Vercel development, install the Vercel CLI and run:

```bash
vercel dev
```

## Vercel deployment

1. Create a new GitHub repository, for example `gcit-ctf-2`.
2. Upload the contents of this folder to the repository root.
3. In Vercel, create a new project and import that repository.
4. Add `DATABASE_URL` as an environment variable for Production and Preview.
5. Deploy.
6. Test all 15 challenge routes before providing the URL to students.

## Student assessment

The application does not collect official submissions. Students should submit flags, screenshots/request-response evidence and short technical explanations through the University VLE. The suggested CTF 2 marking basis in the CYO201 module descriptor is 20 marks, converted to 15% of the final grade.

## Safety and scope

- Use only this dedicated training application.
- Do not point test tools at the Vercel platform, Neon database, university infrastructure or third-party systems.
- Do not add real student records, credentials or personal data.
- Keep the instructor answer key private until the assessment is complete.
- Consider Vercel Deployment Protection or equivalent access controls during the assessment.
