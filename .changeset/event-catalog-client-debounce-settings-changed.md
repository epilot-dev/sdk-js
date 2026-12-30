---
'@epilot/event-catalog-client': minor
---

Regenerate from the Event Catalog API spec (event-catalog-api `main`). No operations added or removed.

- Debounce: `DebounceMetadata.fired_by` gains `settings_changed`, for a burst published because the event's debounce setting was changed or turned off. `EventDebounce` documents how value filters are re-checked when a burst fires, which triggers can be debounced, how a changed setting applies to waiting bursts and the 30 second settle minimum of `wait_for_automations`.
- Rejected requests: `createCustomEvent`, `patchEvent`, `searchEventHistory` and `searchEventHistoryV2` declare a 400 `InvalidRequest` response with the `ValidationErrorResponse` body. `patchEvent` also declares 409, for changing the settings of a custom event that is not published.
- `ValidationErrorResponse.error` is now always a string; request schema mismatches are listed in `issues` like every other problem.
- `SearchOptions.cursor` requires `event_time` and `event_id`, as the API rejects a cursor without `event_id`. `next_cursor` in the responses still types both as optional, so TypeScript code that passes it on unchanged needs a cast or a check.
