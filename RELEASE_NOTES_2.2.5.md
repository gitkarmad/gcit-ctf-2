# Release 2.2.5: Neutral challenge-page state

The challenge page no longer displays a completion notice or mentions where flags are returned. Completed and incomplete challenge pages render the same instructions and lab form. This avoids revealing completion state or flag-handling details when students revisit a challenge.

Flags remain available only in the successful JSON response to the modified challenge request in Burp Repeater. The dashboard may continue to show aggregate progress, but individual challenge pages do not disclose completion state.
