---
"@epilot/consent-client": minor
"@epilot/customer-portal-client": minor
"@epilot/journey-client": minor
---

Update the consent, customer portal and journey clients to the latest published specs (Consent Management release 4: journeys collect consent).

- Consent client: `ConsentChange.shown_text`, the consent text a customer saw in a journey, kept as plain text with the ledger entry.
- Customer portal client: `GET /v2/portal/contact` returns `consents` (`PortalContactConsent`: `definition_id` and `status`), the signed-in customer's own consent states.
- Journey client: `Journey.consentDefinitions` (`JourneyConsentDefinitionsContext`), the current texts of the consent definitions a journey uses.
- The customer portal and journey clients also pick up other changes published since their last update (generated blocks, partial rollouts, v4 journey configs and more). All additive.
