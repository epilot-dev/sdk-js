---
"@epilot/event-catalog-client": minor
"@epilot/sdk": minor
---

Regenerate the event catalog client from the Event Catalog API spec.

- `debounce` (`EventDebounce`) on `EventConfigBase` and `UpdateEventPayload`: an org setting that gathers a burst of matching changes on one entity into a single event. The event fires `quiet_period_seconds` after the last matching change, at the latest `max_wait_seconds` after the first one, and with `wait_for_automations` also waits for the automation executions that made the changes. Only automatic entity triggers are delayed. Send `null` to turn debounce off.
- `_debounce` (`DebounceMetadata`) on `Event` and `CommonEventMetadata`: on events published by a debounced trigger, how many changes the event merges (`changes`), when the first and last of them happened (`first_change_at`, `last_change_at`) and what released it (`fired_by`: `quiet_period`, `max_wait` or `automations_finished`).
- `CommonEventMetadata` now types its fields. The spec listed them as an example, so the type was empty: `_org_id`, `_event_time`, `_event_id`, `_event_name`, `_event_version` and `_event_source` (required), `_ack_id` and `_debounce`.
- `on_demand_sync` (`OnDemandSync`) on `EventConfigBase`: marks a built-in event as the on-demand sync request for one entity schema, with the `entity_schema` and the `seed_node` to trigger it with. Already in the published spec; not yet in the client.
