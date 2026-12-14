---
"@epilot/customer-portal-client": minor
"@epilot/sdk": minor
"@epilot/cli": minor
---

Remove `upsertPortal` (`POST /v2/portal/portal`), which the Portal API removes, with its `UpsertPortalConfig` and `PortalConfigWriteResult` schemas. Create a portal with `createPortalConfig` and update it with `putPortalConfig` instead. `epilot customer-portal upsertPortal` is gone too.
