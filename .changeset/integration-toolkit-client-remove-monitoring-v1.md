---
'@epilot/integration-toolkit-client': major
---

Regenerate from Integration Toolkit spec 1.67.0.

**Breaking:** the four retired v1 monitoring operations are removed, together with their request and response schemas. The API answers `410 Gone` on these paths and names the successor.

| Removed | Use instead |
| --- | --- |
| `queryInboundMonitoringEvents` | `queryMonitoringEventsV2` with `use_case_type: 'inbound'` |
| `queryOutboundMonitoringEvents` | `queryMonitoringEventsV2` with `use_case_type: 'outbound'`, and the Webhooks API for a delivery's payload and response |
| `getMonitoringStats` | `getMonitoringStatsV2` |
| `getMonitoringTimeSeries` | `getMonitoringTimeSeriesV2` |

Removed schemas: `QueryInboundMonitoringEventsRequest`, `QueryOutboundMonitoringEventsRequest`, `GetMonitoringStatsRequest`, `GetMonitoringTimeSeriesRequest`, `InboundMonitoringEvent`, `OutboundMonitoringEvent`, `MonitoringStats`, `TimeSeriesBucket`.

`queryAccessLogs` shares the v1 path prefix but is not affected.

2.0.0 is also the first release with the config push environments (`config_push.environments`, `config_push_environment`), which replace `config_push.webhook_url`.
