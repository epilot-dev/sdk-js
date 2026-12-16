---
'@epilot/event-catalog-client': minor
---

Regenerate from the Event Catalog API spec (event-catalog-api `main`).

- Debounce: new `debounce` setting (`EventDebounce`: `quiet_period_seconds`, `max_wait_seconds`, `wait_for_automations`) on event configs and `UpdateEventPayload`. It gathers a burst of matching changes on one entity into a single event; send `null` to turn it off.
- Published events of a debounced trigger carry `_debounce` (`DebounceMetadata`: `changes`, `first_change_at`, `last_change_at`, `fired_by`).
- On-demand sync: new read-only `on_demand_sync` marker (`OnDemandSync`: `entity_schema`, `seed_node`) on event configs.
- `CommonEventMetadata` now declares its fields as typed properties; they were previously only an example.

0.10.0 is also the first release with `attribute_values` on `EntityOperationTrigger`, `warnings` on `PreviewEventResponse` and the `ValidationErrorResponse` body of rejected requests.
