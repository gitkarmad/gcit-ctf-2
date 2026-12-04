# Release 2.2.3: Per-student progress reset

A **Reset my progress** control is now available at the bottom of the dashboard.

- Resets the current student's completion status and attempt counters to 0/15.
- Does not affect other students.
- Uses POST rather than a state-changing GET request.
- Does not change the HMAC flag secret or the flags themselves.
- Each student must use an individual browser session.

This is a per-student reset, not an instructor-wide reset of all 25 students.
