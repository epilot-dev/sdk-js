---
"@epilot/consent-client": minor
---

Update the consent client to the latest published spec (Consent Management release 3).

- Consent definitions carry `attribute_status` (`none`, `setting_up`, `ready`, `conflict`), `published_at`, `legal_text_updated_at` and `legal_text_updated_by`, all read-only. `legal_text` is rich text (HTML); unsafe markup is refused. Double opt-in is offered for email definitions only.
- New `listContactConsentChanges` (`GET /v1/consent/contacts/{contact_id}/changes`) with `ConsentChange`, `ConsentChangeListResponse` and `ConsentChangeStatus`: the recorded changes of a contact's definition consents.
