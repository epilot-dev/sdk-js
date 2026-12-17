---
"@epilot/event-catalog-client": minor
"@epilot/sdk": minor
---

Regenerate the event catalog client from the current Event Catalog API spec.

- `DebounceMetadata.fired_by` gains `settings_changed`: the event's debounce setting was changed while the burst was waiting and published it at once, earlier than the previous setting would have.
- `patchEvent` documents `409` (a draft or deprecated custom event, also for `debounce: null`) and its `400` as `ValidationErrorResponse`; `EventDebounce` documents that a trigger with no entity schema or no operation is rejected and that `null` is accepted on every event.
- `SearchOptions.cursor` requires both `event_time` and `event_id` (the API rejects a cursor without `event_id`), and `ValidationErrorResponse.error` is a string.
