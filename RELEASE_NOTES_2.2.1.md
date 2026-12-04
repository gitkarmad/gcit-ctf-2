# Release 2.2.1: Direct Repeater Flag Retrieval

All 15 lab endpoints now return structured JSON.

Successful response example:
```json
{
  "challenge": "F06",
  "verified": true,
  "simulated_result": {
    "preference": "updated",
    "csrf_token_required": false
  },
  "flag": "GCIT2{F06_<deployment-specific-hmac>}"
}
```

Unsuccessful requests return `verified: false` and do not include a flag.

For every challenge F01-F15, the flag is returned directly in the HTTP response after the challenge-specific condition is met. No second submission through the website form is required.
