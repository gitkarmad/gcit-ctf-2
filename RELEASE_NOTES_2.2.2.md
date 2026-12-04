# Release 2.2.2: Hide flags from challenge pages

The website no longer prints a flag on the challenge page after completion. Completed pages display only a completion notice. The exact flag is returned only in the successful JSON response to the challenge-specific POST request, which students can inspect in Burp Repeater.

## Required before sharing with 25 students

The F06 flag was visible in a preparation screenshot. Rotate `CTF2_FLAG_SECRET` before the assessment:

1. Generate a new secret locally with `openssl rand -hex 32`.
2. Replace `CTF2_FLAG_SECRET` in Vercel Production (and Preview if used).
3. Redeploy.
4. Keep the new secret private and do not include it in GitHub.

Rotating the secret changes all 15 flags. Each student should use their own browser profile/session and must not share session cookies.
