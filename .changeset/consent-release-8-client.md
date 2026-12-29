---
"@epilot/consent-client": minor
---

Updates the client to the published spec, with Consent Management release 8.

- `publishConsentEvent` is deprecated. Where the contact's consent attribute has a `definition_id`, write the consent with the Entity API instead. For other attributes it stays the way to write.
- Its answer is now typed as what the endpoint returns: `PublishedConsentEvent` with `eventId`, `consent` and the new `contacts_found`. It was typed as `ConsentEvent` before.
- `ConsentChange` gains `copied_from` and `merge_activity_id`, for history that came from a merged contact.
- Creating, updating, publishing or unarchiving a definition answers 400 with `code: marketing_template_not_allowed_for_confirmation` and `invalid_fields` when a double opt-in email is a marketing template.
