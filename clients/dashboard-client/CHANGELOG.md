# @epilot/dashboard-client

## 2.2.0

### Minor Changes

- Spec synced to the production Dashboard API (dashboard-api `main`, deployed to prod).
- Default `baseURL` is `https://dashboard.sls.epilot.io` again (2.1.2/2.1.3 were published from the dashboard-api repo without `servers`, so Node callers failed with "Invalid URL").
- Adds `getDashboardQuota`, `listFavoriteDashboardIds`, `favoriteDashboard`, `unfavoriteDashboard`.
- Drops `listInsightTemplates`, `getInsightTemplate`, `applyInsightTemplate`: 2.1.3 shipped them from an unmerged branch; they are not in the production API.

## 2.1.0

### Minor Changes

Brought over client to public sdk