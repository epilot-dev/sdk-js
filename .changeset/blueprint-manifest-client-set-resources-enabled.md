---
'@epilot/blueprint-manifest-client': minor
---

Regenerate from the Blueprint Manifest API spec (blueprint-manifest-api `main`, after !1099, live on prod).

- `setBlueprintResourcesEnabled` (`POST /v2/blueprint-manifest/blueprints/{blueprint_id}/resources:setEnabled`): turn up to 10 resources of a blueprint off or back on by id. Its `x-epilot-agent` marks it as a write the user may edit (`editable: [body]`) on the `blueprint.resource_changes` card.
- `suggestBlueprintResources` is annotated `x-epilot-agent: { effect: read }`: it persists nothing.
