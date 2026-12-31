---
"@epilot/consent-client": minor
"@epilot/message-client": minor
"@epilot/journey-client": minor
"@epilot/template-variables-client": patch
---

Update the consent, message, journey and template variables clients to the latest published specs (Consent Management release 7: unsubscribe and preferences).

- Consent client: the opt-out link of a single consent (`v: 2` tokens) with its 404 and 503 answers, `unsubscribe` as a source in the consent ledger, and `all_published` as an alternative to `ids` in the consent definition resolver's request. Also `handleOptInWithTokenConfirmation` (`POST /v1/opt-in/{token}`), the button on the double opt-in page.
- Message client: `list_unsubscribe_url` and `campaign_id` on a send and on the sent message, and `campaign` as a `source`. A valid https `list_unsubscribe_url` adds the one-click `List-Unsubscribe` headers (RFC 8058).
- Journey client: `publishedConsentDefinitionIds`, the published consents for a Consents block that shows them all, and `double_opt_in` on a journey's consent texts.
- Template variables client: the example of the unsubscribe URL.
- The message and journey clients also pick up other changes published since their last update: WhatsApp replies, `recordThreadView` and the recently viewed folder in the message client; partial inputs and overrides and dry-run `rejections` in the journey client. The body of `sendMessage` is now a union of the email and the WhatsApp request.
