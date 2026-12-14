---
"@epilot/customer-portal-client": minor
"@epilot/sdk": minor
"@epilot/cli": patch
---

Update the customer portal client to the latest published spec.

- `listPortalNotificationCategories` (`GET /v2/portal/notification-categories`): the organization's notification categories, for per-category notification preferences and the category chip on notifications.
- `categories` in the portal user's notification preferences (`PortalUserNotificationCategoryPreferences`).
- Portal page, block and config writes always store a revision and publish it; their descriptions no longer depend on versioning being enabled.
- The `origin` query parameter of one operation uses the shared `Origin` schema instead of an inline enum with the same values.
