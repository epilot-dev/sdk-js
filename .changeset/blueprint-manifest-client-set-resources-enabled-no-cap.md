---
'@epilot/blueprint-manifest-client': patch
---

`setBlueprintResourcesEnabled` takes up to 1000 items instead of 10 (blueprint-manifest-api !1102, !1103): `maxItems: 10` is gone, the cap is described and enforced by the API. Its description asks the caller to group changes into calls the user can review at once.
