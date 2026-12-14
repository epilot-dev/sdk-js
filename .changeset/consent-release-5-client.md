---
"@epilot/consent-client": minor
---

Update the consent client to the latest published spec (Consent Management release 5: double opt-in for consent definitions).

- `ConsentChange.event` (`double_opt_in_requested`, `double_opt_in_not_sent`, `double_opt_in_reminder_sent`) and `ConsentChange.reason` (`no_address`, `invalid_address`, `definition_archived`, `template_missing`, `send_failed`): ledger entries that record a double opt-in email sent, not sent or a reminder, with the status unchanged. Both optional.
- `GET /v1/opt-in/{token}`: documented 404 (neutral page) and 503 (try again) answers, and the token format of a definition consent's request.
- The `shown_text` example is plain text, as the journey app submits it.
