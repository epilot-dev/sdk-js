---
"@epilot/targeting-client": minor
---

Update the targeting client to the latest spec (Consent Management release 6: marketing campaigns filtered by consent).

- `Campaign.marketing` and `Campaign.consent_definition_id`: a marketing campaign collects only the contacts whose consent of that definition is `active`. Both optional.
- `changeCampaignStatus`: the 409 codes `MARKETING_CAMPAIGN_WITHOUT_CONSENT`, `MARKETING_CAMPAIGN_TARGET_NOT_CONTACT` and `CONSENT_DEFINITION_NOT_PUBLISHED` for launching a marketing campaign without a usable consent or contact target.
