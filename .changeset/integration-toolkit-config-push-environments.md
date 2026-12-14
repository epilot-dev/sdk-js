---
"@epilot/integration-toolkit-client": minor
---

Update the Integration Toolkit client to the latest published spec (1.66.4): config push environments for the Integration Hub.

- `IntegrationConfigPush.environments` (`ConfigPushEnvironment`: `id`, `name`, `webhook_url`), the middleware's environments its lifecycle webhooks can go to. Replaces `config_push.webhook_url`, which the API no longer accepts.
- `config_push_environment` on the integration (`IntegrationEditableFields`), the environment an org picks.
- `IntegrationLifecycle`: `feature_enabled`, `environment` (where the next bootstrap goes) and `bootstrapped_target` (`LifecycleTarget`, where the middleware was bootstrapped to).
- Also picks up other changes published since the last update: `integration:ingest` on the tracking acknowledgement, the ERP trigger documented as internal, at most 10,000 events per updates request, length limits on ERP event fields and `type_annotations` / `types_locked` on embedded managed-call use cases.
