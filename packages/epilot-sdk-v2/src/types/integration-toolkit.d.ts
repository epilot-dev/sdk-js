/* Auto-copied from integration-toolkit-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Responses {
        export type BadRequest = Schemas.ErrorResponseBase;
        export type Conflict = Schemas.ErrorResponseBase;
        export type CorrelationWaitRejected = Schemas.ErrorResponseBase;
        export interface ERPUpdatesResponse {
            /**
             * Only on the refusal of a whole request that would produce too many updates.
             *
             */
            code?: "REQUEST_TOO_WIDE";
            /**
             * Only with `code`: the refusal in words, naming the cap of the request and the cap of an event.
             *
             */
            message?: string;
            /**
             * The request's correlation id, echoed, or the one generated for it when the caller omitted it. This is the id to pass to `GET /v3/erp/updates/events?correlation_id=...` to wait for these events. v3 and v2 generate one when the request has none, so they always return it, except that v2 omits it for an empty `correlation_id`. v1 never generates one: it echoes a non-empty `meta.correlation_id` and otherwise omits the field.
             *
             */
            correlation_id?: string;
            correlation_close?: /**
             * What became of the request's `correlation_complete`. Present exactly when the
             * request carried `correlation_complete: true`; absent otherwise.
             *
             */
            Schemas.CorrelationCloseResult;
            results?: {
                /**
                 * ID of the processed event
                 */
                event_id: string;
                /**
                 * Processing status for the event (skipped indicates duplicate deduplication_id, ignored indicates unconfigured event)
                 */
                status: "success" | "error" | "skipped" | "ignored";
                /**
                 * Whether the event was PROCESSED as interactive - its processing record exists and the correlation wait works on it. Present only when interactive processing was requested or the use case is configured `always`. `true` with a `lane` other than `interactive` means the organization was over its rate and the event was carried on its normal lane; the wait still works, it is just slower. `false` means the event was processed on its normal lane and cannot be waited on, and `message` says why: the use case does not allow interactive processing; the event's correlation id is not 1-255 letters, digits, hyphens and underscores (only on an `always` use case - a request that asks for interactive with such an id is a 400); the correlation is at its event limit or belongs to another integration; or interactive processing is unavailable.
                 *
                 */
                interactive?: boolean;
                /**
                 * Which processing lane carried the event. Present only alongside `interactive`.
                 *
                 */
                lane?: "interactive" | "priority" | "default" | "deferred" | "sandbox";
                message?: string;
                /**
                 * A stable code, present only on the results of events that were refused for one reason a caller can act on, and only with `status` `error`. `EVENT_TOO_WIDE`: the event would produce more updates than one event may (5,000 by default; the `message` names the cap and the count). `EVENT_EVALUATION_LIMIT`: the mapping of the event ran longer than 25 seconds, or built a generated sequence of more than 4 million items, and was stopped before its updates could be counted; it says nothing about the width of the event, which may be accepted in a smaller request. Nothing of the event was queued: send its data in several smaller events. The other events of the request are processed and have a result of their own; the response status is 422.
                 *
                 */
                code?: "EVENT_TOO_WIDE" | "EVENT_EVALUATION_LIMIT";
            }[];
        }
        export interface ERPUpdatesRetryableResponse {
            /**
             * The request's correlation id, echoed, or the one generated for it when the caller omitted it. This is the id to pass to `GET /v3/erp/updates/events?correlation_id=...` to wait for these events. v3 and v2 generate one when the request has none, so they always return it, except that v2 omits it for an empty `correlation_id`. v1 never generates one: it echoes a non-empty `meta.correlation_id` and otherwise omits the field.
             *
             */
            correlation_id?: string;
            correlation_close?: /**
             * What became of the request's `correlation_complete`. Present exactly when the
             * request carried `correlation_complete: true`; absent otherwise.
             *
             */
            Schemas.CorrelationCloseResult;
            results?: {
                /**
                 * ID of the processed event
                 */
                event_id: string;
                /**
                 * Processing status for the event (skipped indicates duplicate deduplication_id, ignored indicates unconfigured event)
                 */
                status: "success" | "error" | "skipped" | "ignored";
                /**
                 * Whether the event was PROCESSED as interactive - its processing record exists and the correlation wait works on it. Present only when interactive processing was requested or the use case is configured `always`. `true` with a `lane` other than `interactive` means the organization was over its rate and the event was carried on its normal lane; the wait still works, it is just slower. `false` means the event was processed on its normal lane and cannot be waited on, and `message` says why: the use case does not allow interactive processing; the event's correlation id is not 1-255 letters, digits, hyphens and underscores (only on an `always` use case - a request that asks for interactive with such an id is a 400); the correlation is at its event limit or belongs to another integration; or interactive processing is unavailable.
                 *
                 */
                interactive?: boolean;
                /**
                 * Which processing lane carried the event. Present only alongside `interactive`.
                 *
                 */
                lane?: "interactive" | "priority" | "default" | "deferred" | "sandbox";
                message?: string;
            }[];
        }
        export type Forbidden = Schemas.ErrorResponseBase;
        export interface GetAssociatedMonitoringEventsResponse {
            /**
             * All monitoring events sharing this event_id, ordered by created_at ASC
             */
            monitoring_events?: Schemas.MonitoringEventV2[];
            /**
             * The original inbound event payload from erp_incoming_events, if available
             */
            inbound_event?: {
                [name: string]: any;
            } | null;
        }
        export type GetMonitoringStatsResponse = Schemas.MonitoringStats;
        export type GetMonitoringStatsV2Response = Schemas.MonitoringStatsV2;
        export interface GetMonitoringTimeSeriesResponse {
            /**
             * The time bucket interval used for aggregation
             */
            interval: "5m" | "10m" | "30m" | "1h" | "3h" | "1d";
            /**
             * Start date of the time series
             */
            from_date: string; // date-time
            /**
             * End date of the time series
             */
            to_date: string; // date-time
            /**
             * List of time-series buckets with event counts
             */
            buckets: Schemas.TimeSeriesBucket[];
        }
        export interface GetMonitoringTimeSeriesV2Response {
            /**
             * The bucket interval
             */
            interval?: "5m" | "10m" | "30m" | "1h" | "3h" | "1d";
            from_date?: string; // date-time
            to_date?: string; // date-time
            buckets?: Schemas.TimeSeriesBucketV2[];
        }
        export interface IngestRetryLater {
            /**
             * Computer-readable error code
             */
            code: "BULK_CAPACITY_EXHAUSTED" | "INGEST_THROTTLED";
            /**
             * Error message
             */
            message: string;
            /**
             * The request's correlation id, echoed, or the one generated for it when the caller omitted it. Present when some events of the request were accepted, together with `results`.
             *
             */
            correlation_id?: string;
            correlation_close?: /**
             * What became of the request's `correlation_complete`. Present exactly when the
             * request carried `correlation_complete: true`; absent otherwise.
             *
             */
            Schemas.CorrelationCloseResult;
            /**
             * Present when some events of the request were accepted.
             */
            results?: {
                event_id: string;
                status: "success" | "error" | "skipped" | "ignored";
                message?: string;
            }[];
        }
        export type InternalServerError = Schemas.ErrorResponseBase;
        export interface InvalidLifecycleSettings {
            /**
             * Computer-readable error code
             */
            code?: string;
            /**
             * Error message
             */
            message?: string;
            problems?: string[];
        }
        export type NotFound = Schemas.ErrorResponseBase;
        export interface QueryAccessLogsResponse {
            /**
             * List of access log entries
             */
            data?: Schemas.AccessLogEntry[];
            /**
             * Cursor to fetch the next page. Null if no more results.
             */
            next_cursor?: {
                timestamp?: string; // date-time
                request_id?: string;
            } | null;
            /**
             * Indicates if more results are available
             */
            has_more?: boolean;
        }
        export interface QueryEventsResponse {
            /**
             * List of erp events
             */
            data?: Schemas.ErpEvent[];
            /**
             * Cursor to fetch the next page. Null if no more results.
             */
            next_cursor?: {
                /**
                 * example:
                 * 2025-10-31T12:34:56Z
                 */
                event_time?: string; // date-time
                /**
                 * example:
                 * evt_1234567890abcdef
                 */
                event_id?: string;
            } | null;
            /**
             * Indicates if more results are available
             * example:
             * true
             */
            has_more?: boolean;
        }
        export interface QueryInboundMonitoringEventsResponse {
            /**
             * List of inbound monitoring events
             */
            data?: Schemas.InboundMonitoringEvent[];
            /**
             * Cursor to fetch the next page. Null if no more results.
             */
            next_cursor?: {
                completed_at?: string; // date-time
                event_id?: string;
            } | null;
            /**
             * Indicates if more results are available
             */
            has_more?: boolean;
        }
        export interface QueryMonitoringEventsV2Response {
            /**
             * List of monitoring events
             */
            data?: Schemas.MonitoringEventV2[];
            /**
             * Cursor to fetch the next page. Null if no more results.
             */
            next_cursor?: {
                created_at?: string; // date-time
                id?: string; // uuid
            } | null;
            /**
             * Indicates if more results are available
             */
            has_more?: boolean;
        }
        export interface QueryOutboundMonitoringEventsResponse {
            /**
             * List of outbound monitoring events
             */
            data?: Schemas.OutboundMonitoringEvent[];
            /**
             * Cursor to fetch the next page. Null if no more results.
             */
            next_cursor?: {
                created_at?: string; // date-time
                event_id?: string;
            } | null;
            /**
             * Indicates if more results are available
             */
            has_more?: boolean;
        }
        export interface ReplayEventsResponse {
            /**
             * Number of events actually queued for re-processing.
             * example:
             * 2
             */
            replayed: number;
            /**
             * One entry per requested event id, in request order.
             */
            results: {
                /**
                 * The requested (source) event ID.
                 */
                event_id: string;
                /**
                 * Outcome for this event. `success`/`queued` means it was enqueued for re-processing. `not_found` means no inbound event with that ID exists for the organization. `skipped` means it was deduplicated, `ignored` means no enabled use case matched it, and `error` means it could not be queued (see `message`).
                 *
                 */
                status: "success" | "queued" | "skipped" | "ignored" | "not_found" | "error";
                /**
                 * The new event ID assigned to the replayed event. Use it to follow the replay in monitoring.
                 *
                 */
                replay_event_id?: string;
                /**
                 * Human-readable detail for this outcome.
                 */
                message?: string;
            }[];
            /**
             * List of event IDs for which replay was requested
             */
            event_ids?: string[];
        }
        export type TriggerWebhookResponse = Schemas.TriggerWebhookResp;
        export type Unauthorized = Schemas.ErrorResponseBase;
    }
    namespace Schemas {
        export interface AccessLogEntry {
            /**
             * When the request was made
             */
            timestamp?: string; // date-time
            /**
             * Environment (e.g., 'dev', 'prod')
             */
            environment?: string;
            /**
             * Service name (e.g., 'entity', 'metering')
             */
            service?: string;
            /**
             * Unique request identifier
             */
            request_id?: string;
            /**
             * HTTP method
             */
            method?: string;
            /**
             * Request path
             */
            path?: string;
            /**
             * HTTP status code
             */
            status?: number;
            /**
             * Response latency in milliseconds
             */
            response_latency_ms?: number;
            /**
             * Response body length in bytes
             */
            response_length?: number;
            /**
             * Access token identifier
             */
            token_id?: string;
            /**
             * Organization ID
             */
            org_id?: string;
            /**
             * Request origin header
             */
            origin?: string;
            /**
             * Client IP address
             */
            source_ip?: string;
        }
        export interface AckOutboundMessagesRequest {
            acks: [
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                },
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?,
                {
                    /**
                     * The message id (msg_…) to acknowledge
                     */
                    id: string;
                    /**
                     * The lease token (lt_…) returned by the poll that leased this message
                     */
                    lease_token: string;
                }?
            ];
        }
        export interface AckOutboundMessagesResponse {
            /**
             * Per-id acknowledgement outcome
             */
            results: AckResult[];
        }
        export interface AckResult {
            /**
             * The acknowledged message id
             */
            id: string;
            status: "accepted" | "rejected";
            /**
             * Rejection reason — present only when status is rejected
             */
            reason?: "stale_lease" | "out_of_order" | "not_found";
        }
        /**
         * Auto-refresh settings for keeping integration data fresh
         */
        export interface AutoRefreshSettings {
            /**
             * Whether auto-refresh is enabled
             */
            enabled?: boolean;
            /**
             * Maximum age (in minutes) of data before it is considered stale and eligible for refresh
             */
            freshnessThresholdMinutes?: number;
        }
        export interface BulkImportLane {
            /**
             * `shared`: the organisation's updates run on the shared lane (no window
             * in effect and no large import going on). `preparing`: the organisation
             * has its own lane and the platform is making sure older updates are done
             * first. `dedicated`: the updates run on the organisation's own lane.
             * `finishing`: the own lane is being given back and still works off what
             * is on it.
             *
             */
            status: "shared" | "preparing" | "dedicated" | "finishing";
            /**
             * When the organisation got its own lane
             */
            since?: string; // date-time
            /**
             * Updates waiting on the organisation's own lane, as the platform last
             * counted them (about once a minute). Absent on the shared lane, on a lane
             * shared with other organisations, and when it could not be counted.
             *
             */
            backlog?: number;
            /**
             * When the waiting updates will be done. `empty`: nothing waits.
             * `finishes`: see `estimated_finish_at`. `growing`: more arrive than are
             * done. `not_draining`: updates wait and none were done recently.
             * `unknown`: it cannot be said, which is also the answer on the shared lane.
             *
             */
            estimate: "empty" | "finishes" | "growing" | "not_draining" | "unknown";
            /**
             * Only with `estimate` `finishes`
             */
            estimated_finish_at?: string; // date-time
        }
        export interface BulkImportWindow {
            starts_at: string; // date-time
            ends_at: string; // date-time
            note: string;
            created_at: string; // date-time
            /**
             * The id of the user who booked the window
             */
            created_by: string;
            /**
             * `scheduled`: not started yet, can still be replaced. `active`: open now.
             * `ended`: over, and removed by the platform shortly.
             *
             */
            status: "scheduled" | "active" | "ended";
            /**
             * When the platform first saw the window open
             */
            started_at?: string; // date-time
        }
        export interface BulkImportWindowLimits {
            /**
             * example:
             * 24
             */
            max_duration_hours: number;
            /**
             * example:
             * 30
             */
            max_lead_days: number;
            /**
             * example:
             * 500
             */
            note_max_length: number;
        }
        export interface BulkImportWindowRefusal {
            error_code: "bulk-imports-unavailable" | "window-active" | "too-many-windows" | "window-too-long" | "starts-in-the-past" | "ends-before-start" | "starts-too-far-ahead";
            /**
             * One plain English sentence
             */
            message: string;
        }
        export interface BulkImportWindowRequest {
            /**
             * When the window opens (ISO 8601, UTC)
             * example:
             * 2026-11-24T06:00:00Z
             */
            starts_at: string; // date-time
            /**
             * When the window closes (ISO 8601, UTC); at most 24 hours after `starts_at`
             * example:
             * 2026-11-24T18:00:00Z
             */
            ends_at: string; // date-time
            /**
             * What the import is, for whoever looks at the window later
             * example:
             * Migration of all contracts from SAP
             */
            note: string;
        }
        export interface BulkImportWindowStatus {
            /**
             * Whether bulk import windows exist on this stage. When false a window
             * cannot be booked (409 `bulk-imports-unavailable`); the lane is still
             * reported.
             *
             */
            enabled: boolean;
            window: {
                starts_at: string; // date-time
                ends_at: string; // date-time
                note: string;
                created_at: string; // date-time
                /**
                 * The id of the user who booked the window
                 */
                created_by: string;
                /**
                 * `scheduled`: not started yet, can still be replaced. `active`: open now.
                 * `ended`: over, and removed by the platform shortly.
                 *
                 */
                status: "scheduled" | "active" | "ended";
                /**
                 * When the platform first saw the window open
                 */
                started_at?: string; // date-time
            } | null;
            lane: BulkImportLane;
            limits: BulkImportWindowLimits;
        }
        export interface CommitTypesRequest {
            /**
             * npm package name
             * example:
             * @epilot/hems-cleverpv
             */
            package_name: string;
            /**
             * Package version
             * example:
             * 1.0.0
             */
            version: string;
            /**
             * Type annotations per use case slug
             */
            annotations?: {
                [name: string]: /* Developer-provided type annotations for a use case's request and response fields */ TypeAnnotations;
            };
        }
        export interface CommitTypesResponse {
            committed: boolean;
            warnings?: string[];
        }
        /**
         * One environment of the integration's middleware and where its lifecycle webhooks go.
         */
        export interface ConfigPushEnvironment {
            /**
             * Stable key, e.g. `preprod` or `prod`; sent with `CREATE`.
             */
            id: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * Display name, e.g. "TAP PreProd".
             */
            name: string;
            /**
             * Where lifecycle webhooks go; https, a public address.
             */
            webhook_url: string; // uri
        }
        /**
         * Shared configuration for connector-type integrations
         */
        export interface ConnectorConfig {
            /**
             * Base URL for the partner API
             */
            base_url?: string;
            auth?: /* Authentication configuration for managed call requests */ ManagedCallAuth;
            /**
             * History of generated type package versions
             */
            types_versions?: {
                version: string;
                package_name: string;
                generated_at: string; // date-time
                generated_by: string;
                status: "active" | "deprecated";
            }[];
            /**
             * Latest active types package version
             */
            latest_types_version?: string;
            /**
             * Latest active types package name
             */
            latest_types_package_name?: string;
        }
        /**
         * What became of the request's `correlation_complete`. Present exactly when the
         * request carried `correlation_complete: true`; absent otherwise.
         *
         */
        export interface CorrelationCloseResult {
            /**
             * - `applied` - the correlation is closed: by this request, before it (closing
             *   twice is a no-op), or created closed and empty by a request without events.
             * - `rate_limited` - a request without events found no correlation and the
             *   organization was over its interactive rate (or the rate could not be
             *   checked), so the correlation was not created. Send the close again a few
             *   seconds later; until then a waiter on it is not told that nothing is
             *   coming.
             * - `ignored` - the close was not applied; `reasons` says why and what to do.
             *   Each such close also raises a `CORRELATION_CLOSE_IGNORED` monitoring
             *   warning with the same reasons.
             *
             */
            outcome: "applied" | "rate_limited" | "ignored";
            /**
             * Why the close was not applied, each cause once. Absent when `applied`.
             *
             * - `retry_requested` - the response is a 422, 429 or 503; the retry carries
             *   `correlation_complete` again and closes then.
             * - `queue_refused` - the queue refused an event of the request; send the
             *   close again once every event is accepted.
             * - `rate_limited`, `rate_limit_unavailable` - see `outcome: rate_limited`.
             * - `other_integration` - the correlation belongs to another integration.
             * - `events_under_own_correlation_ids`, `events_duplicate`,
             *   `events_not_configured`, `events_not_interactive`, `events_unrecorded` -
             *   the correlation does not exist and this request, which carries events,
             *   recorded none under it, so there was nothing to close.
             * - `close_failed` - the close could not be written; send it again.
             * - `interactive_unavailable` - interactive processing is not available, so
             *   there is no correlation to close.
             *
             */
            reasons?: ("retry_requested" | "queue_refused" | "events_under_own_correlation_ids" | "events_duplicate" | "events_not_configured" | "events_not_interactive" | "events_unrecorded" | "rate_limited" | "rate_limit_unavailable" | "other_integration" | "close_failed" | "interactive_unavailable")[];
            /**
             * The reasons as text. Absent when `applied`.
             */
            message?: string;
        }
        /**
         * One correlation's summary.
         */
        export interface CorrelationStatus {
            correlation_id: string;
            integration_id?: string;
            /**
             * The partner sent `correlation_complete`.
             */
            closed: boolean;
            closed_at?: string; // date-time
            /**
             * The correlation is complete — closed, and every event it received before
             * completing has finished (or it was closed having received none). FINAL once
             * `true`: the field to read for "is it done", on the listing as on a wait.
             * Do not derive it from `events_done >= events_received`: a late event
             * raises `events_received` after completion without reopening anything.
             *
             */
            complete: boolean;
            /**
             * When the correlation became complete. Present exactly when `complete` is
             * `true` (except on correlations completed before 2026-10-14); the
             * correlation's `use_cases`, `entities` and `completion` are frozen at this
             * instant.
             *
             */
            completed_at?: string; // date-time
            events_received: number;
            /**
             * Events that reached a terminal status, failed ones included.
             */
            events_done: number;
            /**
             * Events that arrived after the correlation was closed. Those that arrived
             * after it completed are counted here and in `events_received` /
             * `events_done`, but not in `use_cases` or `entities`.
             *
             */
            late_events: number;
            /**
             * When the first event of the correlation was accepted. Absent while none
             * was — a correlation created by a zero-event close.
             *
             */
            first_ingested_at?: string; // date-time
            last_done_at?: string; // date-time
            /**
             * Per use case counts, frozen at `completed_at`.
             */
            use_cases: /* How many of a correlation's events belong to one use case, and how they ended. */ CorrelationUseCaseCounts[];
            /**
             * Every entity the correlation's events wrote before it completed, one entry
             * per entity with its writes merged (see `operation` and `unique_ids`).
             * A correlation lists at most 200 entity writes; see `entities_omitted`.
             *
             */
            entities: /* An entity an interactive event wrote. */ ErpUpdateProcessedEntity[];
            /**
             * Entity writes of the correlation's events that are not in `entities`,
             * because the list was full (at most 200), or because an event's record could
             * not be written and the event ended `error` with `PROCESSING_STATE_LIMIT`.
             * The entities may well have been written; they are only missing from the
             * list, so a `wait_for_entities` requirement cannot be met by them — one that
             * no listed entity satisfies is undecided instead (see
             * `undecided_entity_requirements`). Present only when there are any.
             *
             */
            entities_omitted?: number;
            /**
             * The correlation's first 50 failures, whatever `completion` says.
             * `errors_total` counts them all.
             *
             */
            errors: /* A failure nothing will retry. */ ErpUpdateProcessingError[];
            /**
             * Every failure in the correlation, including those not listed in `errors` (the first 50 are) and those of events that arrived after completion (`after_completion`), which do not change the answer.
             */
            errors_total: number;
        }
        export interface CorrelationStatusList {
            results: /* One correlation's summary. */ CorrelationStatus[];
            /**
             * Cursor for the next page; null when there are no more rows. Only null
             * ends the listing: a short or even empty page can still carry a cursor.
             *
             */
            next_cursor: string | null;
            /**
             * How many days back the listing reaches — the lifetime of a correlation
             * record. Nothing older is ever returned.
             *
             * example:
             * 7
             */
            horizon_days: number;
        }
        /**
         * How many of a correlation's events belong to one use case, and how they ended.
         */
        export interface CorrelationUseCaseCounts {
            /**
             * The use case's slug, or its id for a use case that has no slug — such a
             * use case is counted but cannot be named in `wait_for_use_cases`.
             *
             */
            use_case_slug: string;
            received: number;
            done: number;
            /**
             * Events of this use case that ended `error` or `partial`.
             */
            error: number;
        }
        export interface CorrelationWaitBadRequest {
            message: string;
            /**
             * The entity slug of a requirement that can never match.
             */
            slug?: string;
            /**
             * The selector key that is not a unique id of `slug`.
             */
            rejected_key?: string;
            /**
             * The refused `wait_for_use_cases` entry, as passed: one that is not a use
             * case slug, or a slug no inbound use case of the organization (or of the
             * correlation's integration) has.
             *
             */
            use_case_slug?: string;
            /**
             * Every unique id of `slug` across the organization's inbound use cases —
             * the keys a selector on `slug` may name. Empty when no use case writes it.
             *
             */
            allowed_keys?: string[];
        }
        /**
         * One correlation's summary.
         */
        export interface CorrelationWaitResult {
            correlation_id: string;
            integration_id?: string;
            /**
             * The partner sent `correlation_complete`.
             */
            closed: boolean;
            closed_at?: string; // date-time
            /**
             * The correlation is complete — closed, and every event it received before
             * completing has finished (or it was closed having received none). FINAL once
             * `true`: the field to read for "is it done", on the listing as on a wait.
             * Do not derive it from `events_done >= events_received`: a late event
             * raises `events_received` after completion without reopening anything.
             *
             */
            complete: boolean;
            /**
             * When the correlation became complete. Present exactly when `complete` is
             * `true` (except on correlations completed before 2026-10-14); the
             * correlation's `use_cases`, `entities` and `completion` are frozen at this
             * instant.
             *
             */
            completed_at?: string; // date-time
            events_received: number;
            /**
             * Events that reached a terminal status, failed ones included.
             */
            events_done: number;
            /**
             * Events that arrived after the correlation was closed. Those that arrived
             * after it completed are counted here and in `events_received` /
             * `events_done`, but not in `use_cases` or `entities`.
             *
             */
            late_events: number;
            /**
             * When the first event of the correlation was accepted. Absent while none
             * was — a correlation created by a zero-event close.
             *
             */
            first_ingested_at?: string; // date-time
            last_done_at?: string; // date-time
            /**
             * Per use case counts, frozen at `completed_at`.
             */
            use_cases: /* How many of a correlation's events belong to one use case, and how they ended. */ CorrelationUseCaseCounts[];
            /**
             * Every entity the correlation's events wrote before it completed, one entry
             * per entity with its writes merged (see `operation` and `unique_ids`).
             * A correlation lists at most 200 entity writes; see `entities_omitted`.
             *
             */
            entities: /* An entity an interactive event wrote. */ ErpUpdateProcessedEntity[];
            /**
             * Entity writes of the correlation's events that are not in `entities`,
             * because the list was full (at most 200), or because an event's record could
             * not be written and the event ended `error` with `PROCESSING_STATE_LIMIT`.
             * The entities may well have been written; they are only missing from the
             * list, so a `wait_for_entities` requirement cannot be met by them — one that
             * no listed entity satisfies is undecided instead (see
             * `undecided_entity_requirements`). Present only when there are any.
             *
             */
            entities_omitted?: number;
            /**
             * The correlation's first 50 failures, whatever `completion` says.
             * `errors_total` counts them all.
             *
             */
            errors: /* A failure nothing will retry. */ ErpUpdateProcessingError[];
            /**
             * Every failure in the correlation, including those not listed in `errors` (the first 50 are) and those of events that arrived after completion (`after_completion`), which do not change the answer.
             */
            errors_total: number;
            /**
             * Why the wait ended. See the operation description.
             */
            completion: "requirements_met" | "complete" | "timeout" | "error";
            /**
             * The `wait_for_entities` requirements this record cannot decide, each
             * exactly as you passed it. Present only when the correlation omitted
             * entities (`entities_omitted`) and a requirement is satisfied by none of
             * the listed ones: the list holds at most 200 entity writes, so the entity
             * may well have been written, and an omitted one is never listed later.
             * Such a requirement is neither met nor missing — it never makes
             * `completion` `error`, and the wait still ends `complete` once the
             * correlation completes. Look the entity up yourself, e.g. by its unique
             * id through the entity API.
             *
             * example:
             * [
             *   "contract[billing_account_number=4711]"
             * ]
             */
            undecided_entity_requirements?: string[];
        }
        /**
         * Register an already-uploaded file as an import. The use case is chosen later, via `:validate` — upload and interpretation are separate decisions.
         */
        export interface CreateErpImportRequest {
            s3_reference: S3Reference;
            /**
             * Return a sample of the file's first rows in `preview`. Only controls whether the sample comes BACK — the head is read either way, because that read is how an unreadable file gets refused.
             */
            include_preview?: boolean;
            /**
             * Repoint an EXISTING import at this file instead of registering a new one — same row, same id, so iterating on which file to import leaves one entry in the history rather than one per attempt.
             * Repointing is allowed exactly while the import has written nothing: from PENDING and READY, and from FAILED when `error.code` is one of `VALIDATION_BLOCKED`, `VALIDATE_TIMEOUT` or `FILE_FORMAT_UNSUPPORTED`. Anything else returns 409 with code `IMPORT_NOT_REPLACEABLE`. The repoint clears any verdict the import had.
             * An id that names nothing returns 404. It never falls back to registering a new import: a stale id must fail loudly rather than quietly produce a second one.
             */
            import_id?: string;
        }
        export interface CreateErpImportResponse {
            job: ErpImportJob;
            preview?: /* Sample of the file's first rows, using the same parser as `:validate`. Registration refuses a file it cannot read, so a created job always includes this. */ ErpImportFilePreview;
        }
        export interface CreateFileProxyUseCaseRequest {
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Required for explicit creates so every use case has a portable cross-environment identifier. Must be unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Use case type
             */
            type: "file_proxy";
            configuration?: /**
             * Configuration for file_proxy use cases. Defines how to authenticate and move files
             * between epilot and an external document system, in either direction (see `direction`).
             *
             * **Download** (`direction: download`, the default) fetches a file from the external system
             * and serves it to a browser. The download URL always requires `orgId`, `integrationId`, and
             * either `useCaseSlug` (recommended) or `useCaseId` (legacy UUID) as query parameters.
             * The `orgId` is included in the signed URL to establish organization context without
             * requiring authentication. Additional use-case-specific parameters are declared in the
             * `params` array. `response` is REQUIRED for download use cases.
             *
             * **Upload** (`direction: upload`) pushes epilot files to the external system. It is not
             * reachable over the download endpoint; an outbound use case points at it via a `file_proxy`
             * delivery, and this configuration owns everything about what gets sent: `fan_out` decides
             * how many deliveries one event produces, and every step builds its own request body with
             * `body_jsonata` — or leaves it empty to send the delivery's files unchanged.
             * `upload` is REQUIRED and `response` MUST be omitted.
             *
             * Two expression languages, split by what they produce. **Handlebars composes strings**:
             * `url` and `headers` on upload, plus a form-encoded, XML or plain-text `body` on
             * download. **JSONata produces data**: `body_jsonata` and the per-step `enabled`.
             * JSONata omits keys whose value is undefined, so an optional field needs no conditional
             * guard — it is simply absent from the serialized body.
             *
             * Handlebars templates are rendered EXACTLY ONCE, against a single context holding `env`,
             * `file_data`, `steps` and `auth_token`. Writing
             * `{{ env.some_var }}` resolves it. The legacy `\{{ env.some_var }}` escape belongs to the
             * two-pass renderer and is NOT rewritten here — it renders as the literal text
             * `{{ env.some_var }}`, which is rejected (see below) rather than shipped.
             *
             * Two guards run on every rendered upload template, because single-pass rendering fails
             * quietly by default. Both are terminal, and each names what to fix:
             *
             * - **residual `{{` after rendering** — a configuration still carrying the `\{{` escape.
             *   Rewrite it without the backslash.
             * - **a referenced `env` key absent from the environment** — checked BEFORE the URL is
             *   parsed, because an empty value in host position turns
             *   `https://{{env.host}}/document/import` into `https:///document/import`, whose host
             *   then parses as `document`. Provision the environment variable. A key that exists and
             *   is legitimately empty is fine; only absence fails.
             *
             * OpenAPI 3.0 cannot express this conditional requiredness, so it is enforced by the
             * server-side validator, which returns an explicit message naming the offending field.
             *
             */
            FileProxyUseCaseConfiguration;
        }
        /**
         * Register an already-uploaded file as an import. The import template is chosen later, via `:validate` — upload and interpretation are separate decisions.
         */
        export interface CreateImportRequest {
            s3_reference: S3Reference;
            /**
             * Return a sample of the file's first rows in `preview`. Only controls whether the sample comes BACK — the head is read either way, because that read is how an unreadable file gets refused.
             */
            include_preview?: boolean;
            /**
             * Repoint an EXISTING import at this file instead of registering a new one — same row, same id, so iterating on which file to import leaves one entry in the history rather than one per attempt.
             * Repointing is allowed exactly while the import has written nothing: from PENDING and READY, and from FAILED when `error.code` is one of `VALIDATION_BLOCKED`, `VALIDATE_TIMEOUT` or `FILE_FORMAT_UNSUPPORTED`. Anything else returns 409 with code `IMPORT_NOT_REPLACEABLE`. The repoint clears any verdict the import had.
             * An id that names nothing returns 404. It never falls back to registering a new import: a stale id must fail loudly rather than quietly produce a second one.
             */
            import_id?: string;
            suggestion?: /* A proposal for how to read the file, made for the client that finishes the import: e.g. an AI assistant's choice of entities, columns and identifiers, which Datastudio opens prefilled for the user to check. Set on `createImport` (with `import_id`, a given suggestion replaces the import's own; without one, it stays). Kept exactly as given and returned on the job; the toolkit never reads it, and validation and execution do not depend on it. At most 32 KB as JSON. */ ImportSuggestion;
        }
        export interface CreateImportResponse {
            job: ImportJob;
            preview?: /* Sample of the file's first rows, using the same parser as `:validate`. Registration refuses a file it cannot read, so a created job always includes this. */ ErpImportFilePreview;
        }
        export interface CreateInboundUseCaseRequest {
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Required for explicit creates so every use case has a portable cross-environment identifier. Must be unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Use case type
             */
            type: "inbound";
            configuration?: /* Configuration for inbound use cases (ERP to epilot) */ InboundIntegrationEventConfiguration;
        }
        export interface CreateIntegrationRequest {
            /**
             * Integration name
             */
            name: string;
            /**
             * Optional description of the integration
             */
            description?: string;
            /**
             * List of access token IDs associated with this integration
             */
            access_token_ids?: string[];
            /**
             * List of app IDs associated with this integration
             */
            app_ids?: string[];
            /**
             * Configuration defining environment variables needed by this integration. Values are stored in the Environments API.
             */
            environment_config?: EnvironmentFieldConfig[];
            /**
             * Re-usable key/value maps (e.g. salutation codes) declared by this integration (max 50). Each map is synced to the Environments API as a non-secret variable of type `JSON` and is available in JSONata mappings as `$env.<key>`, together with the `$mapValue(map, key, default)` and `$mapKey(map, value, default)` helpers.
             *
             */
            maps?: /**
             * A flat key/value map stored as an Environments API variable of type `JSON`. Values must be strings, numbers, booleans or null; the serialised map must not exceed 32 KB.
             *
             */
            IntegrationMap[];
            settings?: /* Settings for the integration */ IntegrationSettings;
            /**
             * Type of integration. "erp" is the ERP integration with inbound/outbound use cases. "connector" is for complex proxy integrations with external APIs. "file_import" backs an import template (see /v2/import-templates). These are managed through that API and left out of the integration lists.
             *
             */
            integration_type?: "erp" | "connector" | "file_import";
            connector_config?: /* Shared configuration for connector-type integrations */ ConnectorConfig;
            /**
             * If true, integration is displayed in read-only mode in the UI to discourage changes
             */
            protected?: boolean;
            config_push?: /**
             * Config push: whether the integration's middleware takes lifecycle webhooks (`CREATE` with apiKey and signing secret, signed `UPDATE` and `DELETE`; see `bootstrapIntegrationLifecycle`), and the environments they can go to. Part of the integration's definition, the same in every org; each org picks an environment with `config_push_environment`. Absent or disabled: the Integration Hub offers no bootstrap for the integration.
             *
             */
            IntegrationConfigPush;
            /**
             * Slug of the org role the middleware's apiKey gets when the integration is bootstrapped (see `config_push`). Keep it narrow: it is what a leaked key can do.
             *
             */
            api_key_role?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The `config_push.environments` id this org's lifecycle webhooks go to (e.g. the external system's test or production instance). Org-specific: config sync between orgs keeps the target org's choice. Optional when only one environment is declared.
             *
             */
            config_push_environment?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The manifest IDs associated with this integration
             */
            _manifest?: string[];
        }
        export interface CreateManagedCallUseCaseRequest {
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Required for explicit creates so every use case has a portable cross-environment identifier. Must be unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Use case type for managed API calls
             */
            type: "managed_call";
            configuration?: /* Configuration for managed_call use cases. Defines a single API operation with JSONata mapping. */ ManagedCallOperationConfig;
        }
        export interface CreateOutboundUseCaseRequest {
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Required for explicit creates so every use case has a portable cross-environment identifier. Must be unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Use case type
             */
            type: "outbound";
            configuration?: /* Configuration for outbound use cases. Defines the event that triggers the flow and the webhook mappings. */ OutboundIntegrationEventConfiguration;
        }
        export interface CreateSecureProxyUseCaseRequest {
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Required for explicit creates so every use case has a portable cross-environment identifier. Must be unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Use case type
             */
            type: "secure_proxy";
            configuration?: /**
             * Configuration for secure_proxy use cases. Defines how to route requests through a secure VPC.
             *
             */
            SecureProxyUseCaseConfiguration;
        }
        export type CreateUseCaseRequest = CreateInboundUseCaseRequest | CreateOutboundUseCaseRequest | CreateFileProxyUseCaseRequest | CreateManagedCallUseCaseRequest | CreateSecureProxyUseCaseRequest;
        export interface CreateUseCaseRequestBase {
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Required for explicit creates so every use case has a portable cross-environment identifier. Must be unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
        }
        export interface DeleteIntegrationAppMappingRequest {
            /**
             * UUID of the integration app instance
             */
            app_id: string; // uuid
            /**
             * UUID of the integration app component instance
             */
            component_id: string; // uuid
        }
        /**
         * Configuration for how the event should be delivered. webhook = push delivery via svc-webhooks (JSONata-transformed payload); poll = pull-based queue delivery where the consumer fetches items via the poll API (raw event payload, or its JSONata transformation when the mapping carries a jsonata_expression); file_proxy = one push per event attachment to an external document system, through a file_proxy use case (JSONata-transformed payload carrying the file bytes)
         */
        export type DeliveryConfig = /* Configuration for how the event should be delivered. webhook = push delivery via svc-webhooks (JSONata-transformed payload); poll = pull-based queue delivery where the consumer fetches items via the poll API (raw event payload, or its JSONata transformation when the mapping carries a jsonata_expression); file_proxy = one push per event attachment to an external document system, through a file_proxy use case (JSONata-transformed payload carrying the file bytes) */ /* Push delivery of the transformed event to a webhook via svc-webhooks */ WebhookDeliveryConfig | /* Pull-based queue delivery. Consumers fetch and acknowledge items via the poll API. When the mapping carries a `jsonata_expression`, it is evaluated once at enqueue time against the standardized event-catalog event (with `$env`/`$mapValue`/`$mapKey` bindings) and its output — a JSON object — is the delivered payload; without one, items carry the raw standardized event-catalog payload. An item whose expression fails at enqueue is never delivered: when it reaches the head of the stream the poison_policy applies to it at once, without waiting for max_delivery_attempts. */ PollDeliveryConfig | /**
         * Push delivery to an external document system through a `file_proxy` use case.
         *
         * A pure pointer, deliberately. The outbound use case decides WHEN to deliver — its event
         * name plus `event_filter` — and the referenced `file_proxy` use case decides WHAT and HOW:
         * which items to fan out over (`fan_out`), what values to build (each
         * step's `body_jsonata`), and the steps that send them. Keeping every file concern on the
         * file_proxy side is what lets one upload recipe be shared by several event subscriptions
         * without duplicating any of it.
         *
         * `jsonata_expression` on the mapping is NOT used for this delivery type and is rejected.
         *
         * The slug is resolved at delivery time, not at save time, so use cases can be saved in any
         * order; a dangling reference surfaces as a `USE_CASE_NOT_FOUND` monitoring event naming
         * the referencing mapping.
         *
         */
        FileProxyDeliveryConfig;
        /**
         * A single pre-mapped entity operation: upserts, soft-deletes, or purges one entity,
         * identified by its unique ids. Produces the same internal update as a mapped-mode entity
         * configuration, so create-vs-update resolution, relation resolution, ordering, and
         * monitoring behave identically.
         *
         */
        export interface DirectEntityOperation {
            /**
             * Operation discriminator. Optional - an operation without `type` is an entity operation.
             */
            type?: "entity";
            /**
             * Target entity schema slug (e.g. `contact`, `contract`).
             * example:
             * contract
             */
            entity_slug: string;
            /**
             * Attribute values that uniquely identify this entity, as `{ attribute: value }`.
             * Values may be strings or numbers (numbers are coerced to strings); values that are
             * empty after trimming are rejected. Use `_id` as the sole key to reference an entity
             * directly by its epilot id.
             *
             * Unlike mapped mode, the unique-id ATTRIBUTE NAMES are given directly - there is no
             * field-to-attribute mapping step.
             *
             * example:
             * {
             *   "contract_number": "CTR-001"
             * }
             */
            unique_ids: {
                [name: string]: string | number;
            };
            /**
             * Optional per-field type hints for repeatable unique-id fields (`email` / `phone`),
             * needed so lookups search the repeatable storage format correctly. When omitted, the
             * server derives the types from the entity schema; explicit values always win over
             * derivation.
             *
             */
            unique_id_types?: {
                [name: string]: "email" | "phone";
            };
            /**
             * Operation mode: `upsert` creates or updates the entity (default), `delete` soft
             * deletes it, `purge` removes it permanently. For `delete` / `purge`, `attributes`
             * may be omitted - only `unique_ids` are used to locate the entity.
             *
             */
            mode?: "upsert" | "delete" | "purge";
            /**
             * Attribute values to write, keyed by attribute name. Required when `mode` is `upsert`
             * (an empty object is allowed); optional for `delete` / `purge`.
             *
             * Values are written verbatim - the server does not validate them against the entity
             * schema (attributes not defined in the schema are stored but not indexed; the
             * simulation endpoint surfaces warnings for unique-id fields missing from the schema).
             * Two envelope forms receive special treatment: `$relation` values
             * (`DirectRelationValue`) and `$relation_ref` values (`DirectRelationRefValue`) are
             * validated and resolved to entity relations.
             *
             */
            attributes?: {
                [name: string]: /**
                 * An entity attribute value that establishes relations to other entities. Written on any
                 * attribute inside a direct entity operation's `attributes`.
                 *
                 * Two forms are accepted: a bare array of items (shorthand for `_set`, i.e. replace), or
                 * an object with EXACTLY ONE of the operations `_set` (replace), `_append` (merge,
                 * deduplicated by entity id), `_append_all` (merge without deduplication). No other
                 * operation keys are accepted.
                 *
                 */
                DirectRelationValue | /**
                 * An entity attribute value that references an ITEM INSIDE a repeatable attribute of
                 * another entity - for example one address out of a contact's `address` list. The target
                 * entity is looked up by unique ids, then the item at `path` matching `value` is
                 * referenced (creating it when missing).
                 *
                 * The same operation envelope as `$relation` applies: a bare array is shorthand for
                 * `_set`, otherwise exactly one of `_set`, `_append`, `_append_all`.
                 *
                 */
                DirectRelationRefValue | any;
            };
        }
        /**
         * A single pre-mapped meter reading operation: upserts or deletes one reading on a meter
         * (and optionally a specific counter), identified by their unique ids. Produces the same
         * internal update as a mapped-mode meter reading configuration.
         *
         */
        export interface DirectMeterReadingOperation {
            /**
             * Operation discriminator. Required for meter reading operations.
             */
            type: "meter_reading";
            /**
             * Reference to the meter this reading belongs to.
             */
            meter: {
                /**
                 * Attribute values that uniquely identify the meter, as `{ attribute: value }`.
                 * example:
                 * {
                 *   "meter_number": "M-001"
                 * }
                 */
                unique_ids: {
                    [name: string]: string | number;
                };
            };
            /**
             * Optional reference to the meter counter (register) the reading belongs to. Required
             * when `reading_matching` is `strict-date`.
             *
             */
            counter?: {
                /**
                 * Attribute values that uniquely identify the counter, as `{ attribute: value }`.
                 * example:
                 * {
                 *   "obis_number": "1-0:1.8.0"
                 * }
                 */
                unique_ids: {
                    [name: string]: string | number;
                };
            };
            /**
             * Operation mode: `upsert` creates or updates the reading (default), `delete` removes it.
             */
            mode?: "upsert" | "delete";
            /**
             * Strategy for matching this reading against existing readings. `external_id` (the
             * default) matches by the reading's `external_id`; `strict-date` matches by meter +
             * counter + direction + date and REQUIRES `counter`. Useful when readings originate in
             * the portal and are echoed back by the ERP with truncated timestamps.
             *
             */
            reading_matching?: "external_id" | "strict-date";
            /**
             * The reading data. Additional keys (e.g. `direction`, `reason`, `read_by`, `status`,
             * `metadata`) pass through to the metering service verbatim.
             *
             */
            attributes: {
                /**
                 * External identifier of the reading (numbers are coerced to strings).
                 */
                external_id: /* External identifier of the reading (numbers are coerced to strings). */ string | number;
                /**
                 * When the reading was taken. ISO 8601 - either `YYYY-MM-DD` or
                 * `YYYY-MM-DDTHH:mm:ss` (optional fractional seconds and `Z` / `±HH:mm` offset).
                 * Other formats (e.g. `DD.MM.YYYY`, epoch numbers) are rejected.
                 *
                 * example:
                 * 2026-08-24T06:00:00Z
                 */
                timestamp: string;
                /**
                 * Origin system of the reading.
                 */
                source: "ECP" | "ERP" | "360" | "journey-submission";
                /**
                 * The reading value - a number, or a numeric string (coerced to a number).
                 */
                value: /* The reading value - a number, or a numeric string (coerced to a number). */ number | string;
            };
        }
        /**
         * The payload of an ERP event routed to a `direct: true` use case: a versioned envelope of
         * pre-mapped operations that skip the mapping engine. Sent as the `payload` of an
         * `ErpEventV3` - either as a JSON object or as a JSON string (`format` must be `json`;
         * XML is rejected for direct use cases).
         *
         * The schema is strict: unknown keys on the envelope or on any operation are rejected with
         * an error naming the offending path. Attribute values, by contrast, pass through to the
         * entity verbatim (except `$relation` / `$relation_ref` envelopes, which are validated and
         * resolved).
         *
         * One event lands as one queue message, so the whole serialized event (including this
         * payload and its internal envelope) must stay within the 1 MiB message budget. Identical
         * consecutive payloads within 5 minutes can be deduplicated by the queue - use the event's
         * `deduplication_id` deliberately when re-sending identical data.
         *
         */
        export interface DirectPayload {
            /**
             * Version of the direct payload contract. Currently only `"1"` is supported; an
             * unsupported version is rejected with `DIRECT_VERSION_UNSUPPORTED`. Deliberately not
             * an enum: the constraint is enforced by the handler so the dry-run endpoint returns
             * a structured `valid: false` verdict instead of a schema-level 400.
             *
             */
            version: string;
            /**
             * The operations to apply, in order. At most 100 operations per event (enforced by
             * the handler, with a structured error naming the limit). Each item is either an
             * entity operation (`type` omitted or `"entity"`) or a meter reading operation
             * (`type: "meter_reading"`).
             *
             */
            operations: (/**
             * A single pre-mapped entity operation: upserts, soft-deletes, or purges one entity,
             * identified by its unique ids. Produces the same internal update as a mapped-mode entity
             * configuration, so create-vs-update resolution, relation resolution, ordering, and
             * monitoring behave identically.
             *
             */
            DirectEntityOperation | /**
             * A single pre-mapped meter reading operation: upserts or deletes one reading on a meter
             * (and optionally a specific counter), identified by their unique ids. Produces the same
             * internal update as a mapped-mode meter reading configuration.
             *
             */
            DirectMeterReadingOperation)[];
        }
        /**
         * One relation target: either an already-resolved reference (`entity_id`), or a lookup by
         * unique ids (`schema` + `unique_ids`, resolved by the pipeline like any other unique-id
         * lookup, including stub creation and retry when the target does not exist yet). The two
         * forms are mutually exclusive. Use `_id` as the sole `unique_ids` key for a direct-id
         * lookup.
         *
         */
        export interface DirectRelationItem {
            /**
             * Epilot entity id of the relation target. Must not be combined with `schema` / `unique_ids`.
             */
            entity_id?: string;
            /**
             * Entity schema slug of the relation target. Required when `entity_id` is not given.
             * example:
             * contact
             */
            schema?: string;
            /**
             * Attribute values that uniquely identify the target. Required when `entity_id` is not given.
             * example:
             * {
             *   "customer_number": "CUST-12345"
             * }
             */
            unique_ids?: {
                [name: string]: string | number;
            };
            /**
             * Optional per-field type hints for repeatable unique-id fields, as on the entity operation.
             */
            unique_id_types?: {
                [name: string]: "email" | "phone";
            };
            /**
             * Optional relation tags (e.g. `primary`, `billing`).
             */
            tags?: string[];
        }
        /**
         * One relation-ref target - the entity to look up, and the repeatable item to reference on it.
         */
        export interface DirectRelationRefItem {
            /**
             * Entity schema slug of the target entity.
             * example:
             * contact
             */
            schema: string;
            /**
             * Attribute values that uniquely identify the target entity.
             */
            unique_ids: {
                [name: string]: string | number;
            };
            /**
             * Optional per-field type hints for repeatable unique-id fields.
             */
            unique_id_types?: {
                [name: string]: "email" | "phone";
            };
            /**
             * The attribute on the TARGET entity that holds the repeatable array (e.g. `address`).
             */
            path: string;
            /**
             * The item to match (or create) at `path` - e.g. an address object.
             * example:
             * {
             *   "street": "Main Street",
             *   "city": "Berlin"
             * }
             */
            value: any;
        }
        /**
         * An entity attribute value that references an ITEM INSIDE a repeatable attribute of
         * another entity - for example one address out of a contact's `address` list. The target
         * entity is looked up by unique ids, then the item at `path` matching `value` is
         * referenced (creating it when missing).
         *
         * The same operation envelope as `$relation` applies: a bare array is shorthand for
         * `_set`, otherwise exactly one of `_set`, `_append`, `_append_all`.
         *
         */
        export interface DirectRelationRefValue {
            $relation_ref: /* One relation-ref target - the entity to look up, and the repeatable item to reference on it. */ DirectRelationRefItem[] | {
                _set?: /* One relation-ref target - the entity to look up, and the repeatable item to reference on it. */ DirectRelationRefItem[];
                _append?: /* One relation-ref target - the entity to look up, and the repeatable item to reference on it. */ DirectRelationRefItem[];
                _append_all?: /* One relation-ref target - the entity to look up, and the repeatable item to reference on it. */ DirectRelationRefItem[];
            };
        }
        /**
         * An entity attribute value that establishes relations to other entities. Written on any
         * attribute inside a direct entity operation's `attributes`.
         *
         * Two forms are accepted: a bare array of items (shorthand for `_set`, i.e. replace), or
         * an object with EXACTLY ONE of the operations `_set` (replace), `_append` (merge,
         * deduplicated by entity id), `_append_all` (merge without deduplication). No other
         * operation keys are accepted.
         *
         */
        export interface DirectRelationValue {
            $relation: /**
             * One relation target: either an already-resolved reference (`entity_id`), or a lookup by
             * unique ids (`schema` + `unique_ids`, resolved by the pipeline like any other unique-id
             * lookup, including stub creation and retry when the target does not exist yet). The two
             * forms are mutually exclusive. Use `_id` as the sole `unique_ids` key for a direct-id
             * lookup.
             *
             */
            DirectRelationItem[] | {
                _set?: /**
                 * One relation target: either an already-resolved reference (`entity_id`), or a lookup by
                 * unique ids (`schema` + `unique_ids`, resolved by the pipeline like any other unique-id
                 * lookup, including stub creation and retry when the target does not exist yet). The two
                 * forms are mutually exclusive. Use `_id` as the sole `unique_ids` key for a direct-id
                 * lookup.
                 *
                 */
                DirectRelationItem[];
                _append?: /**
                 * One relation target: either an already-resolved reference (`entity_id`), or a lookup by
                 * unique ids (`schema` + `unique_ids`, resolved by the pipeline like any other unique-id
                 * lookup, including stub creation and retry when the target does not exist yet). The two
                 * forms are mutually exclusive. Use `_id` as the sole `unique_ids` key for a direct-id
                 * lookup.
                 *
                 */
                DirectRelationItem[];
                _append_all?: /**
                 * One relation target: either an already-resolved reference (`entity_id`), or a lookup by
                 * unique ids (`schema` + `unique_ids`, resolved by the pipeline like any other unique-id
                 * lookup, including stub creation and retry when the target does not exist yet). The two
                 * forms are mutually exclusive. Use `_id` as the sole `unique_ids` key for a direct-id
                 * lookup.
                 *
                 */
                DirectRelationItem[];
            };
        }
        /**
         * One validation error found during a direct-mode dry run.
         */
        export interface DirectSimulationError {
            /**
             * Error class, matching the monitoring codes the ingest pipeline emits:
             * `DIRECT_PAYLOAD_INVALID` (schema violation, JSON parse failure, or XML format),
             * `DIRECT_VERSION_UNSUPPORTED` (unknown payload `version`),
             * `DIRECT_ENTITY_NOT_ALLOWED` (entity or unique-id keys not permitted by the use
             * case's allowlist).
             *
             */
            code: "DIRECT_PAYLOAD_INVALID" | "DIRECT_VERSION_UNSUPPORTED" | "DIRECT_ENTITY_NOT_ALLOWED";
            /**
             * Human-readable description, including the path of the offending element.
             */
            message: string;
            /**
             * Zero-based index of the operation the error refers to, when attributable to one.
             */
            operation_index?: number;
        }
        /**
         * Request for a direct-mode dry run: the `direct: true` use case configuration to test
         * against, and the payload to validate and translate.
         *
         */
        export interface DirectSimulationRequest {
            /**
             * The direct use case configuration to simulate against. `direct` must be `true`;
             * `entities` acts as the optional allowlist exactly as at runtime. This is the same
             * configuration format stored on the inbound use case resource, so a configuration can
             * be tested before saving it.
             *
             */
            event_configuration: {
                /**
                 * Enables direct mode for this use case. When `true`, every event routed to this use
                 * case must carry a `DirectPayload` - pre-mapped entity and meter reading operations -
                 * instead of raw ERP data, and the mapping engine is skipped entirely. Everything else
                 * in the inbound pipeline (deduplication, ordering, create-vs-update resolution,
                 * relation resolution, monitoring) behaves exactly as in mapped mode.
                 *
                 * In direct mode, `entities` doubles as an optional allowlist: when non-empty, each
                 * operation's `entity_slug` must match an entry's `entity_schema`, and when that entry
                 * declares `unique_ids`, the operation's unique-id keys must be exactly that set (or
                 * just `_id`). Entries need only `entity_schema` and `unique_ids` - `fields` is not
                 * required and is ignored. `meter_readings` is ignored in direct mode.
                 *
                 * Flag changes take up to 5 minutes to propagate (configuration cache).
                 *
                 */
                direct?: boolean;
                /**
                 * Whether events of this use case may be processed on the interactive lane -
                 * a dedicated low-latency lane whose events are recorded, so a caller can wait
                 * for their result with `GET /v3/erp/updates/events?correlation_id=...`.
                 *
                 * - `on_request`: the ingest request's own `interactive: true` selects the
                 *   lane. The normal setting for a mapping that serves both the nightly batch
                 *   and a registration push.
                 * - `always`: every event of this use case is interactive, and the caller does
                 *   not have to ask. For use cases that exist only to serve a person waiting.
                 * - `disabled`: requests asking for interactive processing are processed
                 *   normally and told so in the result.
                 *
                 * THE FIELD IS OPTIONAL AND ABSENT MEANS `disabled`. It is resolved when the
                 * configuration is read and is never written into a stored configuration: a
                 * `disabled` materialised on save would give a configuration a key its source
                 * does not have, which configuration-synchronisation tooling reports as drift
                 * on every comparison. Send it only when you mean `on_request` or `always`,
                 * and remove it rather than setting it to `disabled`.
                 *
                 * The per-organization interactive rate limit still applies to `always`.
                 *
                 * example:
                 * on_request
                 */
                interactive?: "disabled" | "on_request" | "always";
                /**
                 * What the root (`$`) of this use case's mappings is: the unique identifiers,
                 * the entity-level and field expressions and the meter readings all read it.
                 *
                 * - `1.0`: the event's payload as it came. For an event pushed to the inbound
                 *   API that is its parsed JSON. For a managed call's response routed here by
                 *   `inbound_use_case_slug` it is the external API's JSON object or array as it
                 *   came back, and anything else (XML, text, an empty body, a JSON number)
                 *   wrapped as `{ "raw": <value> }`, so the shape depends on what the API
                 *   answered on each call.
                 * - `2.0`: always one object with the same four keys, whatever produced the
                 *   event:
                 *
                 *   ```json
                 *   {
                 *     "kind": "object",
                 *     "body": { "customerNumber": "C-1" },
                 *     "raw": null,
                 *     "original_request": null
                 *   }
                 *   ```
                 *
                 *   - `kind`: what the payload is. `object` (a JSON object, in `body`),
                 *     `array` (a JSON array, in `body`), `scalar` (a JSON number, boolean or
                 *     null, in `body`), `raw` (text that is not JSON, or a JSON string, in
                 *     `raw`) or `empty` (no payload, or only whitespace).
                 *   - `body`: the JSON value for `object`, `array` and `scalar`, otherwise
                 *     `null`.
                 *   - `raw`: the text for `raw`, otherwise `null`. An event sent with format
                 *     `xml` is `raw`.
                 *   - `original_request`: for the response of a managed call, the payload the
                 *     managed call was executed with (before its `request_mapping`), the same
                 *     value its `response_mapping` sees as `original_request`. `null` for
                 *     every other event.
                 *
                 *   Typical use: match the entity the managed call was made for by its id,
                 *   `"unique_ids": ["_id"]` with `_id` mapped from
                 *   `original_request.<the id field>`, instead of by a value the external
                 *   API may not echo back.
                 *
                 * Text sent with format `json` that does not parse is accepted as `raw`
                 * under `2.0` (`1.0` refuses it), so a mapping should check `kind`.
                 *
                 * The event is not changed: monitoring and replay show the payload as it
                 * arrived. Ignored in direct mode, which has no mapping. A use case with
                 * `2.0` cannot drive a file import (import templates refuse it): an import
                 * maps its file rows as they are.
                 *
                 * A managed call puts its request on the queued event only when the use
                 * case it routes to is `2.0`. An event it queued while the use case was
                 * still `1.0` and that is processed after the switch has no request: it is
                 * read like a pushed event (its `{ "raw": ... }` payload is then `kind`
                 * `object`).
                 *
                 * THE FIELD IS OPTIONAL AND ABSENT MEANS `1.0`. It is resolved when the
                 * configuration is read and is never written into a stored configuration;
                 * an explicit `"1.0"` is stored as sent. Changes take up to 5 minutes to
                 * propagate (configuration cache).
                 *
                 * example:
                 * 2.0
                 */
                payload_format?: "1.0" | "2.0";
                /**
                 * Array of entity configurations for this event
                 */
                entities?: IntegrationEntity[];
                /**
                 * Array of meter reading configurations for this event
                 */
                meter_readings?: IntegrationMeterReading[];
            };
            /**
             * The direct payload to validate - a `DirectPayload` object, or its JSON string form.
             */
            payload: /* The direct payload to validate - a `DirectPayload` object, or its JSON string form. */ string | /**
             * The payload of an ERP event routed to a `direct: true` use case: a versioned envelope of
             * pre-mapped operations that skip the mapping engine. Sent as the `payload` of an
             * `ErpEventV3` - either as a JSON object or as a JSON string (`format` must be `json`;
             * XML is rejected for direct use cases).
             *
             * The schema is strict: unknown keys on the envelope or on any operation are rejected with
             * an error naming the offending path. Attribute values, by contrast, pass through to the
             * entity verbatim (except `$relation` / `$relation_ref` envelopes, which are validated and
             * resolved).
             *
             * One event lands as one queue message, so the whole serialized event (including this
             * payload and its internal envelope) must stay within the 1 MiB message budget. Identical
             * consecutive payloads within 5 minutes can be deduplicated by the queue - use the event's
             * `deduplication_id` deliberately when re-sending identical data.
             *
             */
            DirectPayload;
        }
        /**
         * Result of a direct-mode dry run. `valid: false` responses list EVERY violation found
         * across all operations in `errors`. `valid: true` responses preview the internal updates
         * the pipeline would apply, plus non-blocking `warnings`.
         *
         */
        export interface DirectSimulationResponse {
            /**
             * Whether the payload would be accepted by the ingest endpoint.
             */
            valid: boolean;
            /**
             * All validation errors found. Empty when `valid` is `true`.
             */
            errors: /* One validation error found during a direct-mode dry run. */ DirectSimulationError[];
            /**
             * Non-blocking findings - e.g. unique-id fields not defined in the target entity
             * schema (lookups would never match), or a failed server-side unique-id type
             * derivation.
             *
             */
            warnings?: MappingSimulationWarning[];
            /**
             * The translated internal entity updates, exactly as the pipeline would process them.
             * Only present when `valid` is `true`.
             *
             */
            entity_updates?: {
                /**
                 * The entity type slug
                 */
                entity_slug: string;
                /**
                 * Unique identifier mappings for this entity
                 */
                unique_identifiers: {
                    [name: string]: any;
                };
                /**
                 * Mapped attribute values
                 */
                attributes: {
                    [name: string]: any;
                };
                /**
                 * Present when the entity mapping has a `pricing` block. Echoes the pricing configuration and the data extracted for it, so mapping authors can see what would be sent to the pricing service.
                 */
                pricing?: {
                    /**
                     * The pricing configuration from the entity mapping
                     */
                    config: {
                        [name: string]: any;
                    };
                    /**
                     * The pricing input data extracted from the payload
                     */
                    data: {
                        [name: string]: any;
                    }[];
                };
                /**
                 * Present when the entity mapping has a `sharing` block: each partner with its `enabled` evaluated against the payload, and each partner lookup with its unique ids evaluated (`lookups`). Lookups are resolved to partner orgs at runtime, not here.
                 */
                sharing?: {
                    [name: string]: any;
                };
                /**
                 * Effective operation mode applied to this entity at runtime. `upsert-prune-scope-purge` / `upsert-prune-scope-delete` configurations report `upsert` here, because the individual entities in the payload are upserted — the destructive part of those modes is reported separately in `prune_scope_updates`. For `delete` / `purge`, `attributes` are still mapped and returned but ignored at runtime: only `unique_identifiers` are used to locate the entity to remove.
                 */
                mode: "upsert" | "delete" | "purge";
                /**
                 * Per-field metadata for repeatable unique-id fields - explicit
                 * `unique_id_types` merged with server-side schema derivation. Absent when
                 * no field resolved to a repeatable type.
                 *
                 */
                unique_identifiers_metadata?: {
                    [name: string]: {
                        fieldType?: "email" | "phone";
                        index?: number;
                    };
                };
            }[];
            /**
             * The translated internal meter reading updates. Only present when `valid` is `true`.
             *
             */
            meter_reading_updates?: {
                meter: {
                    /**
                     * Unique identifiers for the meter
                     */
                    $entity_unique_ids: {
                        [name: string]: any;
                    };
                };
                meter_counter?: {
                    /**
                     * Unique identifiers for the meter counter
                     */
                    $entity_unique_ids?: {
                        [name: string]: any;
                    };
                };
                /**
                 * Meter reading attributes. Required: external_id, timestamp, source, value. `timestamp` must be ISO 8601 — either `YYYY-MM-DD` or `YYYY-MM-DDTHH:mm:ss` (with optional fractional seconds and optional `Z` / `±HH:mm` timezone offset); non-ISO formats (e.g. `DD.MM.YYYY` or epoch numbers) are rejected and must be converted upstream via a `jsonataExpression` (e.g. `$fromMillis(...)`). Date-only values are normalized to midnight UTC and offset-less date-times are anchored to UTC before being forwarded to the metering API. `source` must be one of: ECP, ERP, 360, journey-submission. `reason` (optional) must be one of: regular, irregular, last, first, meter_change, contract_change, meter_adjustment (or empty/null).
                 */
                attributes: {
                    [name: string]: any;
                };
                /**
                 * Effective operation mode applied to this reading at runtime. `upsert-prune-scope` configurations report `upsert` here — their destructive part is reported separately in `meter_readings_prune_scope_updates`.
                 */
                mode: "upsert" | "delete";
                /**
                 * Per-reading pipeline configuration carried by the operation.
                 */
                _config?: {
                    reading_matching?: "external_id" | "strict-date";
                };
            }[];
        }
        /**
         * A markdown documentation page of an integration
         */
        export interface DocumentationPage {
            /**
             * 'general' for the integration-wide page, otherwise the use case ID
             * example:
             * general
             */
            id: string;
            integration_id: string; // uuid
            /**
             * Whether the page documents the whole integration or a single use case
             */
            scope: "integration" | "use_case";
            /**
             * The linked use case. Only set when scope is use_case.
             */
            use_case_id?: string; // uuid
            title: string;
            created_at: string; // date-time
            /**
             * User ID that created the page
             */
            created_by?: string | null;
            updated_at: string; // date-time
            /**
             * User ID of the last edit
             */
            updated_by?: string | null;
            /**
             * Markdown source of the page
             */
            content: string;
        }
        /**
         * Documentation page metadata without the markdown content
         */
        export interface DocumentationPageSummary {
            /**
             * 'general' for the integration-wide page, otherwise the use case ID
             * example:
             * general
             */
            id: string;
            integration_id: string; // uuid
            /**
             * Whether the page documents the whole integration or a single use case
             */
            scope: "integration" | "use_case";
            /**
             * The linked use case. Only set when scope is use_case.
             */
            use_case_id?: string; // uuid
            title: string;
            created_at: string; // date-time
            /**
             * User ID that created the page
             */
            created_by?: string | null;
            updated_at: string; // date-time
            /**
             * User ID of the last edit
             */
            updated_by?: string | null;
        }
        export interface EmbeddedFileProxyUseCaseRequest {
            /**
             * Optional use case ID for update matching.
             * - If provided and matches an existing use case, that use case is updated
             * - If provided but no match, a new use case with this ID is created
             * - If omitted, a new use case with auto-generated ID is created
             *
             */
            id?: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Optional on this upsert/sync endpoint — when omitted, the server derives one from the name and ensures uniqueness within the integration. Immutable after creation.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type
             */
            type: "file_proxy";
            configuration?: /**
             * Configuration for file_proxy use cases. Defines how to authenticate and move files
             * between epilot and an external document system, in either direction (see `direction`).
             *
             * **Download** (`direction: download`, the default) fetches a file from the external system
             * and serves it to a browser. The download URL always requires `orgId`, `integrationId`, and
             * either `useCaseSlug` (recommended) or `useCaseId` (legacy UUID) as query parameters.
             * The `orgId` is included in the signed URL to establish organization context without
             * requiring authentication. Additional use-case-specific parameters are declared in the
             * `params` array. `response` is REQUIRED for download use cases.
             *
             * **Upload** (`direction: upload`) pushes epilot files to the external system. It is not
             * reachable over the download endpoint; an outbound use case points at it via a `file_proxy`
             * delivery, and this configuration owns everything about what gets sent: `fan_out` decides
             * how many deliveries one event produces, and every step builds its own request body with
             * `body_jsonata` — or leaves it empty to send the delivery's files unchanged.
             * `upload` is REQUIRED and `response` MUST be omitted.
             *
             * Two expression languages, split by what they produce. **Handlebars composes strings**:
             * `url` and `headers` on upload, plus a form-encoded, XML or plain-text `body` on
             * download. **JSONata produces data**: `body_jsonata` and the per-step `enabled`.
             * JSONata omits keys whose value is undefined, so an optional field needs no conditional
             * guard — it is simply absent from the serialized body.
             *
             * Handlebars templates are rendered EXACTLY ONCE, against a single context holding `env`,
             * `file_data`, `steps` and `auth_token`. Writing
             * `{{ env.some_var }}` resolves it. The legacy `\{{ env.some_var }}` escape belongs to the
             * two-pass renderer and is NOT rewritten here — it renders as the literal text
             * `{{ env.some_var }}`, which is rejected (see below) rather than shipped.
             *
             * Two guards run on every rendered upload template, because single-pass rendering fails
             * quietly by default. Both are terminal, and each names what to fix:
             *
             * - **residual `{{` after rendering** — a configuration still carrying the `\{{` escape.
             *   Rewrite it without the backslash.
             * - **a referenced `env` key absent from the environment** — checked BEFORE the URL is
             *   parsed, because an empty value in host position turns
             *   `https://{{env.host}}/document/import` into `https:///document/import`, whose host
             *   then parses as `document`. Provision the environment variable. A key that exists and
             *   is legitimately empty is fine; only absence fails.
             *
             * OpenAPI 3.0 cannot express this conditional requiredness, so it is enforced by the
             * server-side validator, which returns an explicit message naming the offending field.
             *
             */
            FileProxyUseCaseConfiguration;
        }
        export interface EmbeddedInboundUseCaseRequest {
            /**
             * Optional use case ID for update matching.
             * - If provided and matches an existing use case, that use case is updated
             * - If provided but no match, a new use case with this ID is created
             * - If omitted, a new use case with auto-generated ID is created
             *
             */
            id?: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Optional on this upsert/sync endpoint — when omitted, the server derives one from the name and ensures uniqueness within the integration. Immutable after creation.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type
             */
            type: "inbound";
            configuration?: /* Configuration for inbound use cases (ERP to epilot) */ InboundIntegrationEventConfiguration;
        }
        export interface EmbeddedManagedCallUseCaseRequest {
            /**
             * Optional use case ID for update matching.
             * - If provided and matches an existing use case, that use case is updated
             * - If provided but no match, a new use case with this ID is created
             * - If omitted, a new use case with auto-generated ID is created
             *
             */
            id?: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Optional on this upsert/sync endpoint — when omitted, the server derives one from the name and ensures uniqueness within the integration. Immutable after creation.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type for managed API calls
             */
            type: "managed_call";
            configuration?: /* Configuration for managed_call use cases. Defines a single API operation with JSONata mapping. */ ManagedCallOperationConfig;
            type_annotations?: /* Developer-provided type annotations for a use case's request and response fields */ TypeAnnotations;
            /**
             * Whether types have been generated for this use case. Send type_annotations and types_locked as returned by GET to copy an integration (GET, then upsert) with its generated types. Either one omitted on an update keeps the stored value.
             *
             */
            types_locked?: boolean;
        }
        export interface EmbeddedOutboundUseCaseRequest {
            /**
             * Optional use case ID for update matching.
             * - If provided and matches an existing use case, that use case is updated
             * - If provided but no match, a new use case with this ID is created
             * - If omitted, a new use case with auto-generated ID is created
             *
             */
            id?: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Optional on this upsert/sync endpoint — when omitted, the server derives one from the name and ensures uniqueness within the integration. Immutable after creation.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type
             */
            type: "outbound";
            configuration?: /* Configuration for outbound use cases. Defines the event that triggers the flow and the webhook mappings. */ OutboundIntegrationEventConfiguration;
        }
        export interface EmbeddedSecureProxyUseCaseRequest {
            /**
             * Optional use case ID for update matching.
             * - If provided and matches an existing use case, that use case is updated
             * - If provided but no match, a new use case with this ID is created
             * - If omitted, a new use case with auto-generated ID is created
             *
             */
            id?: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Optional on this upsert/sync endpoint — when omitted, the server derives one from the name and ensures uniqueness within the integration. Immutable after creation.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type
             */
            type: "secure_proxy";
            configuration?: /**
             * Configuration for secure_proxy use cases. Defines how to route requests through a secure VPC.
             *
             */
            SecureProxyUseCaseConfiguration;
        }
        export type EmbeddedUseCaseRequest = EmbeddedInboundUseCaseRequest | EmbeddedOutboundUseCaseRequest | EmbeddedFileProxyUseCaseRequest | EmbeddedManagedCallUseCaseRequest | EmbeddedSecureProxyUseCaseRequest;
        export interface EmbeddedUseCaseRequestBase {
            /**
             * Optional use case ID for update matching.
             * - If provided and matches an existing use case, that use case is updated
             * - If provided but no match, a new use case with this ID is created
             * - If omitted, a new use case with auto-generated ID is created
             *
             */
            id?: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Optional on this upsert/sync endpoint — when omitted, the server derives one from the name and ensures uniqueness within the integration. Immutable after creation.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
        }
        /**
         * A resolved entity prune scope. At runtime, entities of `entity_slug` found within `scope` whose unique identifiers are not listed in `keep_unique_ids` are removed using `deletion_mode`.
         */
        export interface EntityPruneScopeUpdate {
            /**
             * The entity type that would be pruned
             */
            entity_slug: string;
            /**
             * The scope configuration resolved against the payload
             */
            scope: {
                /**
                 * How the entities in scope are found
                 */
                scope_mode: "relations" | "query";
                /**
                 * Schema of the related entity defining the scope (`relations` scope_mode only)
                 */
                schema?: string;
                /**
                 * Resolved unique identifiers of the related scope entity (`relations` scope_mode only)
                 */
                unique_ids?: {
                    [name: string]: any;
                };
                /**
                 * Resolved query parameters used to find entities in scope (`query` scope_mode only)
                 */
                query?: {
                    [name: string]: any;
                };
            };
            /**
             * Unique identifiers of the entities upserted by this payload. Everything else found in scope would be deleted.
             */
            keep_unique_ids: {
                [name: string]: any;
            }[];
            /**
             * `delete` soft deletes the pruned entities, `purge` removes them permanently
             */
            deletion_mode: "delete" | "purge";
        }
        /**
         * Inbound sync state of one entity for one integration. Carries two
         * independent groups: the entity-level fields (`last_synced_at`, …) and,
         * on meter/meter_counter entities, the readings-level fields
         * (`readings_last_synced_at`, …). Either group can be present alone — a
         * meter whose readings sync via the ERP but whose entity was never
         * itself inbound-mapped carries only the readings group.
         *
         */
        export interface EntitySyncState {
            /**
             * The entity ID
             */
            entity_id: string; // uuid
            /**
             * The integration that synchronized the entity
             */
            integration_id: string; // uuid
            /**
             * The entity schema slug
             * example:
             * contract
             */
            entity_slug: string;
            /**
             * The inbound use case that last processed the entity
             */
            use_case_id?: string;
            /**
             * Last time an inbound ERP event for this entity was processed —
             * including no-op checks that changed nothing on the entity.
             *
             */
            last_synced_at?: string; // date-time
            /**
             * Last time an inbound ERP event actually changed the entity (create/patch/delete)
             */
            last_changed_at?: string; // date-time
            /**
             * Outcome of the most recent inbound sync check
             */
            last_operation?: "create" | "patch" | "delete" | "no-op";
            /**
             * The event ID of the most recent inbound sync check
             */
            last_event_id?: string;
            /**
             * Last time meter readings for this meter/meter_counter entity were
             * received and processed from the ERP. Only present on meter and
             * meter_counter entities. The metering path cannot detect no-ops,
             * so there is no separate readings changed-at.
             *
             */
            readings_last_synced_at?: string; // date-time
            /**
             * Outcome of the most recent inbound readings sync
             */
            readings_last_operation?: "upsert" | "delete";
            /**
             * The event ID of the most recent inbound readings sync
             */
            readings_last_event_id?: string;
        }
        export interface EntitySyncStatusResponse {
            /**
             * The entity the sync states belong to
             */
            entity_id: string; // uuid
            /**
             * One entry per integration that has processed an inbound event for the entity
             */
            sync_states: /**
             * Inbound sync state of one entity for one integration. Carries two
             * independent groups: the entity-level fields (`last_synced_at`, …) and,
             * on meter/meter_counter entities, the readings-level fields
             * (`readings_last_synced_at`, …). Either group can be present alone — a
             * meter whose readings sync via the ERP but whose entity was never
             * itself inbound-mapped carries only the readings group.
             *
             */
            EntitySyncState[];
        }
        export interface EntityUpdate {
            /**
             * The entity type slug
             */
            entity_slug: string;
            /**
             * Unique identifier mappings for this entity
             */
            unique_identifiers: {
                [name: string]: any;
            };
            /**
             * Mapped attribute values
             */
            attributes: {
                [name: string]: any;
            };
            /**
             * Present when the entity mapping has a `pricing` block. Echoes the pricing configuration and the data extracted for it, so mapping authors can see what would be sent to the pricing service.
             */
            pricing?: {
                /**
                 * The pricing configuration from the entity mapping
                 */
                config: {
                    [name: string]: any;
                };
                /**
                 * The pricing input data extracted from the payload
                 */
                data: {
                    [name: string]: any;
                }[];
            };
            /**
             * Present when the entity mapping has a `sharing` block: each partner with its `enabled` evaluated against the payload, and each partner lookup with its unique ids evaluated (`lookups`). Lookups are resolved to partner orgs at runtime, not here.
             */
            sharing?: {
                [name: string]: any;
            };
            /**
             * Effective operation mode applied to this entity at runtime. `upsert-prune-scope-purge` / `upsert-prune-scope-delete` configurations report `upsert` here, because the individual entities in the payload are upserted — the destructive part of those modes is reported separately in `prune_scope_updates`. For `delete` / `purge`, `attributes` are still mapped and returned but ignored at runtime: only `unique_identifiers` are used to locate the entity to remove.
             */
            mode: "upsert" | "delete" | "purge";
        }
        /**
         * Resolves to an org-scoped environment variable from the epilot environments-api service at runtime, replacing hard-coded environment-specific values (URLs, prefixes, identifiers) in inbound mappings. Secrets (`SecretString` values) are never exposed; the runtime treats both "missing key" and "secret-typed key" as identical `undefined` outcomes (no info disclosure via error code). For secret-resolving contexts (e.g. authorization headers in managed-call or file-proxy step configurations), use the templated `{{ env.<key> }}` syntax instead — that mechanism does decrypt secrets.
         *
         */
        export type EnvVarRefConfig = /**
         * Resolves to an org-scoped environment variable from the epilot environments-api service at runtime, replacing hard-coded environment-specific values (URLs, prefixes, identifiers) in inbound mappings. Secrets (`SecretString` values) are never exposed; the runtime treats both "missing key" and "secret-typed key" as identical `undefined` outcomes (no info disclosure via error code). For secret-resolving contexts (e.g. authorization headers in managed-call or file-proxy step configurations), use the templated `{{ env.<key> }}` syntax instead — that mechanism does decrypt secrets.
         *
         */
        {
            /**
             * Environment variable key. Must match the environments-api key contract (lowercase, digits, `_`, `.`, `-`; max 128 chars; starts with a lowercase letter or digit). Supports dot-namespaced keys like `erp_api.base_url`.
             *
             */
            key: string; // ^[a-z0-9][a-z0-9_.-]{0,127}$
            /**
             * Literal string returned when the key is missing (or is a secret). When provided, the `ENV_VAR_REF_NOT_FOUND` warning is suppressed because the author signalled the absence is expected.
             *
             */
            default?: string;
            /**
             * `value` returns the resolved env-var string as-is.
             *
             */
            return?: "value";
        } | {
            key: string; // ^[a-z0-9][a-z0-9_.-]{0,127}$
            default?: string;
            /**
             * Evaluate the sibling `jsonataExpression` against the resolved env-var value (the input `$` is the string value).
             *
             */
            return: "jsonata";
            /**
             * JSONata expression evaluated against the resolved env-var value.
             */
            jsonataExpression: string;
        };
        export interface EnvironmentFieldConfig {
            /**
             * Environment variable key, used to look up the value in the Environments API.
             */
            key: string; // ^[a-z0-9][a-z0-9_.\-]{0,127}$
            /**
             * Display label for the field in the UI
             */
            label: string;
            /**
             * Whether the value is a plain string or an encrypted secret
             */
            type: "String" | "SecretString";
            /**
             * Help text shown below the field
             */
            description?: string;
            /**
             * Whether this field must be filled before the integration can be used
             */
            required?: boolean;
            /**
             * Sort order for display and drag-to-reorder
             */
            order?: number;
        }
        export interface ErpEvent {
            /**
             * Type of event (create, update, delete)
             */
            event_type: "CREATE" | "UPDATE" | "DELETE";
            /**
             * Type of the object being updated (business_partner, contract_account, etc.). Corresponds to "Event Name" from the integration UI.
             */
            object_type: string;
            /**
             * Timestamp when the event occurred
             */
            timestamp: string; // date-time
            /**
             * Format of the payload data
             */
            format: "json" | "xml";
            /**
             * The object data payload - can be either a serialized string or a direct JSON object
             */
            payload: /* The object data payload - can be either a serialized string or a direct JSON object */ string | {
                [name: string]: any;
            };
            /**
             * Optional unique identifier for idempotency - prevents duplicate processing of the same event within 24 hours in context of the same integration. Must contain only alphanumeric characters, hyphens, and underscores.
             *
             * example:
             * evt-2025-05-01-12345-create-bp
             */
            deduplication_id?: string; // ^[a-zA-Z0-9_-]+$
            /**
             * Optional per-event trace id for cross-system tracing (unique per business operation). Overrides the request-level meta.correlation_id for THIS event. When absent, the event inherits the request-level correlation_id; when both are absent, epilot mints its own event_id and the trace is epilot-only. Orthogonal to deduplication_id (idempotency).
             *
             * example:
             * bp-8f3a2c-7d4e-4b1a-9c2f-1e6d5a4b3c21
             */
            correlation_id?: string;
            /**
             * Resolved use case ID for the inbound event. Null when no use case matched or for events ingested before this field was introduced. Server-populated only — ignored if supplied on inbound requests.
             *
             */
            use_case_id?: string | null;
        }
        export type ErpEventV3 = {
            /**
             * Event name from integration mapping (e.g., business_partner, contract_account). Required when use_case_slug is not provided.
             *
             * example:
             * business_partner
             */
            event_name: string;
            /**
             * Timestamp when the event occurred
             * example:
             * 2025-05-01T08:30:00Z
             */
            timestamp: string; // date-time
            /**
             * Format of the payload data
             * example:
             * json
             */
            format: "json" | "xml";
            /**
             * The object data payload - can be either a serialized string or a direct JSON object.
             *
             * For events routed to a mapped (default) use case this is the raw ERP object; the use
             * case's mapping configuration transforms it into entity updates.
             *
             * For events routed to a use case whose configuration has `direct: true`, the payload
             * MUST be a `DirectPayload` (as an object, or a JSON string): a versioned envelope of
             * pre-mapped entity and meter reading operations that skip the mapping engine entirely.
             * Direct use cases accept JSON only - `format: "xml"` events are rejected.
             *
             * example:
             * {"id":"BP10001","name":"Acme Corporation","type":"organization","tax_id":"DE123456789","status":"active"}
             */
            payload: /**
             * The object data payload - can be either a serialized string or a direct JSON object.
             *
             * For events routed to a mapped (default) use case this is the raw ERP object; the use
             * case's mapping configuration transforms it into entity updates.
             *
             * For events routed to a use case whose configuration has `direct: true`, the payload
             * MUST be a `DirectPayload` (as an object, or a JSON string): a versioned envelope of
             * pre-mapped entity and meter reading operations that skip the mapping engine entirely.
             * Direct use cases accept JSON only - `format: "xml"` events are rejected.
             *
             * example:
             * {"id":"BP10001","name":"Acme Corporation","type":"organization","tax_id":"DE123456789","status":"active"}
             */
            string | {
                [name: string]: any;
            };
            /**
             * Recommended. Use case slug for routing this event to the correct use case configuration. If provided, takes precedence over event_name for use case lookup. Preferred over event_name-based routing as slugs are portable across environments.
             *
             * example:
             * business_partner
             */
            use_case_slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Optional unique identifier for idempotency - prevents duplicate processing of the same event within 24 hours in context of the same integration. Must contain only alphanumeric characters, hyphens, and underscores.
             *
             * example:
             * evt-2025-05-01-12345-bp
             */
            deduplication_id?: string; // ^[a-zA-Z0-9_-]+$
            /**
             * Optional per-event ordering group. Overrides the request-level `group_id` for THIS event; when absent, the event inherits the request-level `group_id` (or the default strict per-integration ordering). Use it when a single batch carries events for unrelated business objects that may be processed in parallel. See the request-level `group_id` for semantics.
             *
             * example:
             * customer-42
             */
            group_id?: string; // ^[!-~]+$
            /**
             * Optional per-event trace id. Overrides the request-level `correlation_id` for THIS event, so a batch carrying several distinct business operations keeps its traces segregated in monitoring instead of merged under one request-level id. When absent, the event inherits the request-level `correlation_id`.
             *
             * example:
             * customer-42-sync-2026-08-26
             */
            correlation_id?: string;
            /**
             * Optional per-event interactive opt-in. Overrides the request-level `interactive` for THIS event, so one batch can carry both the registration somebody is waiting on and the routine updates that came along with it. When absent, the event inherits the request-level `interactive`.
             *
             * example:
             * true
             */
            interactive?: boolean;
        } | {
            /**
             * Event name from integration mapping (e.g., business_partner, contract_account). Required when use_case_slug is not provided.
             *
             * example:
             * business_partner
             */
            event_name?: string;
            /**
             * Timestamp when the event occurred
             * example:
             * 2025-05-01T08:30:00Z
             */
            timestamp: string; // date-time
            /**
             * Format of the payload data
             * example:
             * json
             */
            format: "json" | "xml";
            /**
             * The object data payload - can be either a serialized string or a direct JSON object.
             *
             * For events routed to a mapped (default) use case this is the raw ERP object; the use
             * case's mapping configuration transforms it into entity updates.
             *
             * For events routed to a use case whose configuration has `direct: true`, the payload
             * MUST be a `DirectPayload` (as an object, or a JSON string): a versioned envelope of
             * pre-mapped entity and meter reading operations that skip the mapping engine entirely.
             * Direct use cases accept JSON only - `format: "xml"` events are rejected.
             *
             * example:
             * {"id":"BP10001","name":"Acme Corporation","type":"organization","tax_id":"DE123456789","status":"active"}
             */
            payload: /**
             * The object data payload - can be either a serialized string or a direct JSON object.
             *
             * For events routed to a mapped (default) use case this is the raw ERP object; the use
             * case's mapping configuration transforms it into entity updates.
             *
             * For events routed to a use case whose configuration has `direct: true`, the payload
             * MUST be a `DirectPayload` (as an object, or a JSON string): a versioned envelope of
             * pre-mapped entity and meter reading operations that skip the mapping engine entirely.
             * Direct use cases accept JSON only - `format: "xml"` events are rejected.
             *
             * example:
             * {"id":"BP10001","name":"Acme Corporation","type":"organization","tax_id":"DE123456789","status":"active"}
             */
            string | {
                [name: string]: any;
            };
            /**
             * Recommended. Use case slug for routing this event to the correct use case configuration. If provided, takes precedence over event_name for use case lookup. Preferred over event_name-based routing as slugs are portable across environments.
             *
             * example:
             * business_partner
             */
            use_case_slug: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Optional unique identifier for idempotency - prevents duplicate processing of the same event within 24 hours in context of the same integration. Must contain only alphanumeric characters, hyphens, and underscores.
             *
             * example:
             * evt-2025-05-01-12345-bp
             */
            deduplication_id?: string; // ^[a-zA-Z0-9_-]+$
            /**
             * Optional per-event ordering group. Overrides the request-level `group_id` for THIS event; when absent, the event inherits the request-level `group_id` (or the default strict per-integration ordering). Use it when a single batch carries events for unrelated business objects that may be processed in parallel. See the request-level `group_id` for semantics.
             *
             * example:
             * customer-42
             */
            group_id?: string; // ^[!-~]+$
            /**
             * Optional per-event trace id. Overrides the request-level `correlation_id` for THIS event, so a batch carrying several distinct business operations keeps its traces segregated in monitoring instead of merged under one request-level id. When absent, the event inherits the request-level `correlation_id`.
             *
             * example:
             * customer-42-sync-2026-08-26
             */
            correlation_id?: string;
            /**
             * Optional per-event interactive opt-in. Overrides the request-level `interactive` for THIS event, so one batch can carry both the registration somebody is waiting on and the routine updates that came along with it. When absent, the event inherits the request-level `interactive`.
             *
             * example:
             * true
             */
            interactive?: boolean;
        };
        export interface ErpImportDownload {
            /**
             * Presigned URL serving the file as an attachment. Valid until `expires_at`.
             */
            download_url: string; // uri
            /**
             * The filename the file was uploaded with.
             */
            filename: string;
            expires_at: string; // date-time
        }
        /**
         * One entity instance the import will write, attributed to the mapping target that produces it.
         */
        export interface ErpImportEntityDetail {
            /**
             * Which `config.entities[]` target produced this entity — the join key back to the mapping.
             */
            mapping_index: number;
            entity_schema: string;
            /**
             * The entity's identity: its `unique_ids` as the mapping resolved them, keyed by attribute name in the order the target declares them. Values are strings, as they arrive from CSV.
             */
            business_key: {
                [name: string]: string;
            };
            /**
             * Distinct condition tuples. Absent when the entity is not conditional.
             */
            variants?: number;
            /**
             * Version writes — one per variant per effective date. Absent when the entity is not conditional. A total across variants that need not have the same number of dates each, so it says nothing about any one variant; use `version_attribute` to tell dated variants from ones effective now.
             */
            versions?: number;
            /**
             * The schema conditions this entity's variants are split by — those the mapping reads from the file, in schema order. A condition left unmapped matches any value and one mapped as a constant pins every variant alike, so neither is listed. Absent when the entity is not conditional.
             * example:
             * [
             *   "grid_area"
             * ]
             */
            condition_attributes?: string[];
            /**
             * The attribute versions are dated by (`valid_from`) when the mapping sets it. Absent when the entity is not conditional, or when every variant is effective now.
             * example:
             * valid_from
             */
            version_attribute?: string;
        }
        /**
         * Why the import failed — present if and only if status = FAILED. `code` is the translation key; for VALIDATION_BLOCKED the specifics are in `validation`.
         * `BULK_CAPACITY_EXHAUSTED` is retryable: the capacity for large data loads stayed in use for the whole waiting time. The import does not fail at once: while it waits it keeps the status PROCESSING and tries again every minute, and the job's `progress.waiting_for_capacity` says that it is waiting and until when. Only after 6 hours of waiting does it fail with this code. Rows sent before that stay sent. Send the import again later with `:validate` followed by `:execute`; the rows already sent update the same entities again.
         */
        export interface ErpImportError {
            /**
             * Enum of possible error codes.
             *
             */
            code: "VALIDATION_BLOCKED" | "FILE_FORMAT_UNSUPPORTED" | "FILE_UNAVAILABLE" | "VALIDATE_TIMEOUT" | "IMPORT_TIMEOUT" | "USE_CASE_NOT_USABLE" | "IMPORT_NO_PROGRESS" | "TIER_ROWS_NOT_GROUPED" | "CHUNK_TOO_LARGE" | "BULK_CAPACITY_EXHAUSTED" | "INTERNAL_ERROR";
            /**
             * One English sentence, derived from `code` so the two always agree. A fallback for a client that has no translation for this code — prefer translating `code`, and never parse this. It deliberately does NOT restate `validation.issues`.
             */
            message: string;
        }
        /**
         * Sample of the file's first rows, using the same parser as `:validate`. Registration refuses a file it cannot read, so a created job always includes this.
         */
        export interface ErpImportFilePreview {
            /**
             * Effective column names (trimmed, duplicates collapsed).
             */
            columns: string[];
            /**
             * Up to the first 3 data rows, aligned to `columns`.
             */
            rows: string[][];
        }
        /**
         * A problem found during validation, scoped to the file as a whole rather than to
         * individual rows.
         *
         * `code` is the translation key and the other fields are its parameters — there is
         * deliberately no message to display. Each code appears at most once (once per
         * `expected` for `VALUE_FORMAT_INVALID`), with everything it has to say aggregated
         * into that one entry.
         *
         * `VALUE_FORMAT_INVALID` — the mapping produces values in a format the entity schema
         * does not store; `expected` says which format, and `columns` names every column
         * (or, for a value built by an expression, the attribute) that holds one.
         *
         * `MAPPING_EXPRESSION_FAILED` (a warning) — a mapping expression failed for some rows,
         * including `$number()` on a value it cannot convert such as `12,50` or on a blank cell,
         * so importing anyway leaves those values out; `attributes` names the attribute it fills.
         *
         * `FROM_ROWS_EXPRESSION_FAILED` — an expression in a `conditional.from_rows` item failed
         * for some rows. Blocking, unlike a field: the import would skip every entry of that
         * target built in the same chunk, not one value; `attributes` names the list attribute.
         *
         * `ENTITY_REF_INVALID` — a `resolve_refs` field produced a `<name>_ref` without unique id
         * values for some rows, typically from a blank cell. Blocking: the import would fail the
         * whole entity of such a row, not one value; `attributes` names the attribute.
         *
         * `lines` points at up to five file lines an issue was seen on, as examples.
         *
         * The conditional codes describe a file that cannot be written as variants:
         *
         * - `TIER_ROWS_NOT_GROUPED` — rows of one variant are spread through the file;
         *   `columns` names what to group by.
         * - `TIER_BANDS_CONFLICT` — two rows of one variant claim the same band.
         * - `CONDITION_VALUE_MISSING` — a condition column is blank in every row.
         * - `VARIANT_VALUE_CONFLICT` — rows of one variant disagree on a value outside
         *   `from_rows`; the first row's value is what would be written.
         * - `ATTRIBUTE_NOT_OVERRIDABLE` — the schema does not let a variant override this
         *   attribute, so the mapped value would be discarded.
         * - `ATTRIBUTE_NOT_IN_SCHEMA` — the schema does not have the attribute at all.
         * - `VALID_FROM_NOT_MAPPED` — a conditional target maps no `valid_from`, so the variants
         *   the file writes take effect immediately. One entry for the whole mapping:
         *   `attributes` holds `valid_from` once per `entity` type.
         *
         * `UNIQUE_ID_NOT_IN_SCHEMA` (a blocker) — the mapping looks entities up by an attribute
         * their schema does not have: a target's own `unique_ids`, or those of a relation or
         * relation ref it sets. One entry for the whole mapping: `attributes` names every missing
         * attribute, each with the `entity` type it belongs to.
         * Such a lookup never finds anything, so every re-import would create the entities
         * again, and the engine refuses the relations; the file is not read. A looked-up schema
         * that does not exist is reported as `SCHEMA_NOT_FOUND`; one that cannot be read, or is
         * not the org's own, is left unchecked.
         *
         * The rest reject the mapping against the entity schemas, before the file is read, and
         * name the thing at fault in `subject`: `IS_CONDITIONAL_NOT_CONSTANT`,
         * `SCHEMA_NOT_CONDITIONABLE`, `SCHEMA_NOT_FOUND`, `SCHEMA_DECLARES_NO_CONDITIONS`,
         * `GROUPING_KEY_NOT_A_COLUMN`, `GROUPING_KEY_IS_SORT_COLUMN`,
         * `CONDITIONAL_TARGET_MODE_UNSUPPORTED` (a conditional target with any `mode` other
         * than `upsert` — a row of such a target addresses one variant-version, while every
         * other mode acts on whole entities; removing variants through an import is not
         * supported yet, and to remove a whole entity, map it as a non-conditional target).
         */
        export interface ErpImportIssue {
            /**
             * Enum of possible issue codes.
             *
             */
            code: "UNIQUE_ID_COLUMN_MISSING" | "MAPPED_COLUMN_MISSING" | "MALFORMED_ROW" | "INVALID_ENCODING" | "EMPTY_FILE" | "TOO_MANY_ROWS" | "BLANK_ROWS_SKIPPED" | "TIER_ROWS_NOT_GROUPED" | "TIER_BANDS_CONFLICT" | "CONDITION_VALUE_MISSING" | "VARIANT_VALUE_CONFLICT" | "ATTRIBUTE_NOT_OVERRIDABLE" | "ATTRIBUTE_NOT_IN_SCHEMA" | "IS_CONDITIONAL_NOT_CONSTANT" | "SCHEMA_NOT_CONDITIONABLE" | "SCHEMA_NOT_FOUND" | "SCHEMA_DECLARES_NO_CONDITIONS" | "GROUPING_KEY_NOT_A_COLUMN" | "GROUPING_KEY_IS_SORT_COLUMN" | "CONDITIONAL_TARGET_MODE_UNSUPPORTED" | "UNIQUE_ID_NOT_IN_SCHEMA" | "VALUE_FORMAT_INVALID" | "MAPPING_EXPRESSION_FAILED" | "FROM_ROWS_EXPRESSION_FAILED" | "ENTITY_REF_INVALID" | "VALID_FROM_NOT_MAPPED";
            severity: "warning" | "blocking";
            /**
             * The columns this issue is about, at most one entry per column per entity.
             * On UNIQUE_ID_COLUMN_MISSING the file has NONE of these. Do NOT tell the user that adding one of them is enough: a unique id may read several columns through a JSONata expression, and whether it combines them (`A & B`, both needed) or falls back between them (`A ? A : B`, either will do) is not knowable here.
             */
            columns?: {
                /**
                 * The column name, spelled as the mapping reads it.
                 */
                name: string;
                /**
                 * Slug of the entity this column helps identify. UNIQUE_ID_COLUMN_MISSING only.
                 */
                entity?: string;
            }[];
            /**
             * The mapping fields this issue is about, where the value is not a file column as it is: an expression builds it, or the expression fails. VALUE_FORMAT_INVALID (beside `columns`, which holds the values taken from a column as they are), MAPPING_EXPRESSION_FAILED, FROM_ROWS_EXPRESSION_FAILED and ENTITY_REF_INVALID; on UNIQUE_ID_NOT_IN_SCHEMA, the unique identifiers that are not attributes of their entity type; on ATTRIBUTE_NOT_OVERRIDABLE and ATTRIBUTE_NOT_IN_SCHEMA, the attributes whose values `columns` holds; on VALID_FROM_NOT_MAPPED, `valid_from` for each conditional entity type that does not map it.
             */
            attributes?: {
                /**
                 * The attribute the mapping writes, like `unit_amount_decimal`.
                 */
                name: string;
                /**
                 * The entity type the attribute belongs to, where the issue spans several (UNIQUE_ID_NOT_IN_SCHEMA, VALID_FROM_NOT_MAPPED, ATTRIBUTE_NOT_OVERRIDABLE, ATTRIBUTE_NOT_IN_SCHEMA).
                 */
                entity?: string;
            }[];
            /**
             * Up to five lines of the file this issue was seen on, as examples rather than the full list. The header is line 1. BLANK_ROWS_SKIPPED, VALUE_FORMAT_INVALID, MAPPING_EXPRESSION_FAILED, FROM_ROWS_EXPRESSION_FAILED, ENTITY_REF_INVALID, TIER_ROWS_NOT_GROUPED (where a variant's rows start again), TIER_BANDS_CONFLICT and VARIANT_VALUE_CONFLICT (the row at odds with the first).
             */
            lines?: number[];
            /**
             * What the issue is about — an attribute, an entity type slug, or an "attribute reads column" pair — to substitute into the client's copy for the code. Independent of `columns`; a code can carry both.
             */
            subject?: string;
            /**
             * The offending row's line in the file, the header being line 1 — the number a spreadsheet or text editor shows, and the same numbering as `lines`. MALFORMED_ROW only.
             */
            row?: number;
            /**
             * The format the values should have had. VALUE_FORMAT_INVALID only.
             * - `number` — a JSON number; the mapping produces text (wrap the column in `$number()`). - `text` — text; the mapping produces a number. - `decimal` — a plain number with a dot as text, like `12.50`. - `date` — a calendar date like `2026-01-01`, with no time of day.
             */
            expected?: "number" | "text" | "decimal" | "date";
        }
        export interface ErpImportJob {
            /**
             * `imp_{ULID}` — time-ordered, also used as the job's correlation_id.
             */
            import_id: string;
            org_id: string;
            created_by?: string;
            /**
             * The integration owning the chosen use case. Absent until the first `:validate`.
             */
            integration_id?: string;
            /**
             * The inbound use case whose mapping drives both phases. Absent until the first `:validate`, and MUTABLE — re-validating with a different use case replaces it.
             */
            use_case_slug?: string;
            /**
             * The import template's name when the job was validated with one (`/v2/imports`), so a listed job can show it without a read per row.
             */
            template_name?: string;
            format: "csv" | "xlsx";
            /**
             * PENDING → VALIDATING → READY → PROCESSING → IMPORTED, with FAILED reachable from any working status, and CANCELLING → CANCELLED reachable from VALIDATING or PROCESSING via :abort. Only IMPORTED and CANCELLED are terminal. READY and FAILED both accept a further `:validate`, which is how a wrong use case is corrected without re-uploading the file.
             * IMPORTED means every row was handed to the platform, not that the platform finished — per-row outcomes live in monitoring, filtered by correlation_id. A file that fails validation is FAILED with error.code = VALIDATION_BLOCKED.
             * READY is legitimately idle for as long as the user takes to confirm, so it carries no running work and never goes stale.
             * CANCELLING is transient and cooperative: the abort has been recorded but the worker only notices at its next batch boundary. Rows already published stay published — a stop is not a rollback.
             */
            status: "PENDING" | "VALIDATING" | "READY" | "PROCESSING" | "IMPORTED" | "FAILED" | "CANCELLING" | "CANCELLED";
            s3_input_ref: S3Reference;
            /**
             * Size of the uploaded file, recorded at registration. Present on every job registered from version 1.17.0 onwards; absent on older rows, which were written before it was captured.
             */
            size_bytes?: number; // int64
            /**
             * How many effective columns the file's header yielded — the length of the `preview.columns` returned at registration, kept so a job loaded later can still describe its file. The preview ROWS are deliberately not stored: they are a sample for the person about to choose a mapping, not job state. Present on every job registered from version 1.17.0 onwards.
             */
            column_count?: number;
            validation?: /* Validate-phase summary: what the file will create, and whether it may be confirmed. Absent until the validate phase completes. No per-row detail is kept — a rejected file is corrected and imported again. */ ErpImportValidation;
            progress?: /**
             * How far the currently running phase has got. Written at every batch boundary, so it advances during long runs rather than only at the end.
             * `total_rows` is ABSENT during the validate phase until the file has been read to the end — there is deliberately no counting pass, since that would be a second unbounded read of the whole file. Render an indeterminate indicator while it is missing: dividing by a missing total yields a determinate bar pinned at 0%, which reads as a hung import.
             */
            ErpImportProgress;
            error?: /**
             * Why the import failed — present if and only if status = FAILED. `code` is the translation key; for VALIDATION_BLOCKED the specifics are in `validation`.
             * `BULK_CAPACITY_EXHAUSTED` is retryable: the capacity for large data loads stayed in use for the whole waiting time. The import does not fail at once: while it waits it keeps the status PROCESSING and tries again every minute, and the job's `progress.waiting_for_capacity` says that it is waiting and until when. Only after 6 hours of waiting does it fail with this code. Rows sent before that stay sent. Send the import again later with `:validate` followed by `:execute`; the rows already sent update the same entities again.
             */
            ErpImportError;
            writing?: /* How far the platform got writing the rows an import handed over. IMPORTED (or CANCELLED) only means the rows were handed over; they are written afterwards, possibly for a while, with retries. Present once rows were handed over. */ ImportWriting;
            /**
             * Whether the person who started the import is notified once it is written, as asked on `:execute`.
             */
            notify?: boolean;
            suggestion?: /* A proposal for how to read the file, made for the client that finishes the import: e.g. an AI assistant's choice of entities, columns and identifiers, which Datastudio opens prefilled for the user to check. Set on `createImport` (with `import_id`, a given suggestion replaces the import's own; without one, it stays). Kept exactly as given and returned on the job; the toolkit never reads it, and validation and execution do not depend on it. At most 32 KB as JSON. */ ImportSuggestion;
            /**
             * Scopes this run in monitoring. Always equal to `import_id`.
             */
            correlation_id?: string;
            activity_id?: string;
            created_at: string; // date-time
            updated_at: string; // date-time
        }
        export interface ErpImportList {
            results: ErpImportJob[];
            /**
             * Cursor for the next page, or null when there are no more rows.
             */
            next_cursor?: string | null;
        }
        /**
         * How far the currently running phase has got. Written at every batch boundary, so it advances during long runs rather than only at the end.
         * `total_rows` is ABSENT during the validate phase until the file has been read to the end — there is deliberately no counting pass, since that would be a second unbounded read of the whole file. Render an indeterminate indicator while it is missing: dividing by a missing total yields a determinate bar pinned at 0%, which reads as a hung import.
         */
        export interface ErpImportProgress {
            /**
             * Rows fully processed. An exact "the first N rows are done" watermark, not an estimate — it only advances once a batch has been completely handled.
             */
            processed_rows: number;
            /**
             * Rows in the file. Known only once a phase has read to EOF; the execute phase has it from the start, because validate recorded it first.
             */
            total_rows?: number;
            /**
             * Events handed to the platform so far — the denominator for "has everything this run dispatched finished processing?", answered per event by `getMonitoringRunCompletionV2` under the job's `correlation_id`. Equals `processed_rows` on the flat path; smaller on the grouped path, where rows sharing a variant-version collapse into one event. Execute phase only, and absent on jobs written before this field existed.
             */
            events_published?: number;
            /**
             * Present only while the import is waiting for room to continue. The import is waiting because the large-load capacity of your organization is in use at the moment. It continues by itself as soon as capacity is free, and nothing needs to be done. The status stays `PROCESSING`, and rows that were already sent stay sent. If capacity does not become free before `gives_up_at`, the import fails with the error code `BULK_CAPACITY_EXHAUSTED`, and you can send it again later.
             * The field appears with the first refused attempt and is gone as soon as an attempt is accepted, when the import is aborted, and when it ends (imported, failed or cancelled). It is absent on an import that never had to wait. A later, separate wait reports a new `since`.
             */
            waiting_for_capacity?: {
                /**
                 * When this wait began, the time of the first refused attempt. It does not change while the same wait continues.
                 */
                since: string; // date-time
                /**
                 * When the next attempt is made, if known. The import tries again about every minute.
                 */
                retry_at?: string; // date-time
                /**
                 * The time after which the import fails with `BULK_CAPACITY_EXHAUSTED` if capacity is still not free. It is the end of the 6 hours the import waits in total, counted across all of its waits, so the import can fail a little later than shown here, never earlier.
                 */
                gives_up_at?: string; // date-time
            };
        }
        export interface ErpImportUseCaseSuggestion {
            integration_id: string;
            integration_name: string;
            use_case_slug: string;
            use_case_name: string;
            /**
             * How many distinct entity schemas this mapping uses.
             */
            entity_types: number;
            /**
             * How many of the FILE's columns this use case reads, by exact trimmed name.
             */
            matched_columns: number;
        }
        /**
         * Validate-phase summary: what the file will create, and whether it may be confirmed. Absent until the validate phase completes. No per-row detail is kept — a rejected file is corrected and imported again.
         */
        export interface ErpImportValidation {
            /**
             * Data rows the import will act on. Rows with no value in any column are dropped before they are counted, and reported as BLANK_ROWS_SKIPPED — so this can be lower than the line count of the file.
             * ABSENT when the verdict was reached without reading the file, as a mapping refused against the entity schemas alone is. Do not default it to zero.
             */
            total_rows?: number;
            /**
             * Blocking problems found, counting per-row ones that are not listed in `issues`.
             */
            blocking: number;
            warnings: number;
            /**
             * Distinct entities the file expresses, keyed by entity slug.
             */
            entities: {
                [name: string]: number;
            };
            /**
             * What this import will write, one entry per entity instance, capped at 6 per mapping target in first-appearance order, so no target crowds another out. `entities` stays exact regardless: `entities[slug]` minus the entries listed for that slug is how many are not shown.
             */
            entity_details?: /* One entity instance the import will write, attributed to the mapping target that produces it. */ ErpImportEntityDetail[];
            /**
             * The meter readings the file writes. Present only when the mapping has `meter_readings`; readings are not entities, so `entities` never counts them. A reading the write path would refuse (missing or non-ISO timestamp, non-numeric value, unknown source or reason) is a blocking `INVALID_METER_READING` and not counted here.
             */
            meter_readings?: {
                /**
                 * Readings written, one per reading a row yields.
                 */
                readings: number;
                /**
                 * Distinct meters the readings are for, by their unique ids.
                 */
                meters: number;
            };
            /**
             * Whole-file issues, at most one per `code`. Do not expect the length to match blocking + warnings: those also count per-row problems, which are recorded for support but never listed here. Warnings here are what `ack_warnings` on `:execute` acknowledges.
             */
            issues?: /**
             * A problem found during validation, scoped to the file as a whole rather than to
             * individual rows.
             *
             * `code` is the translation key and the other fields are its parameters — there is
             * deliberately no message to display. Each code appears at most once (once per
             * `expected` for `VALUE_FORMAT_INVALID`), with everything it has to say aggregated
             * into that one entry.
             *
             * `VALUE_FORMAT_INVALID` — the mapping produces values in a format the entity schema
             * does not store; `expected` says which format, and `columns` names every column
             * (or, for a value built by an expression, the attribute) that holds one.
             *
             * `MAPPING_EXPRESSION_FAILED` (a warning) — a mapping expression failed for some rows,
             * including `$number()` on a value it cannot convert such as `12,50` or on a blank cell,
             * so importing anyway leaves those values out; `attributes` names the attribute it fills.
             *
             * `FROM_ROWS_EXPRESSION_FAILED` — an expression in a `conditional.from_rows` item failed
             * for some rows. Blocking, unlike a field: the import would skip every entry of that
             * target built in the same chunk, not one value; `attributes` names the list attribute.
             *
             * `ENTITY_REF_INVALID` — a `resolve_refs` field produced a `<name>_ref` without unique id
             * values for some rows, typically from a blank cell. Blocking: the import would fail the
             * whole entity of such a row, not one value; `attributes` names the attribute.
             *
             * `lines` points at up to five file lines an issue was seen on, as examples.
             *
             * The conditional codes describe a file that cannot be written as variants:
             *
             * - `TIER_ROWS_NOT_GROUPED` — rows of one variant are spread through the file;
             *   `columns` names what to group by.
             * - `TIER_BANDS_CONFLICT` — two rows of one variant claim the same band.
             * - `CONDITION_VALUE_MISSING` — a condition column is blank in every row.
             * - `VARIANT_VALUE_CONFLICT` — rows of one variant disagree on a value outside
             *   `from_rows`; the first row's value is what would be written.
             * - `ATTRIBUTE_NOT_OVERRIDABLE` — the schema does not let a variant override this
             *   attribute, so the mapped value would be discarded.
             * - `ATTRIBUTE_NOT_IN_SCHEMA` — the schema does not have the attribute at all.
             * - `VALID_FROM_NOT_MAPPED` — a conditional target maps no `valid_from`, so the variants
             *   the file writes take effect immediately. One entry for the whole mapping:
             *   `attributes` holds `valid_from` once per `entity` type.
             *
             * `UNIQUE_ID_NOT_IN_SCHEMA` (a blocker) — the mapping looks entities up by an attribute
             * their schema does not have: a target's own `unique_ids`, or those of a relation or
             * relation ref it sets. One entry for the whole mapping: `attributes` names every missing
             * attribute, each with the `entity` type it belongs to.
             * Such a lookup never finds anything, so every re-import would create the entities
             * again, and the engine refuses the relations; the file is not read. A looked-up schema
             * that does not exist is reported as `SCHEMA_NOT_FOUND`; one that cannot be read, or is
             * not the org's own, is left unchecked.
             *
             * The rest reject the mapping against the entity schemas, before the file is read, and
             * name the thing at fault in `subject`: `IS_CONDITIONAL_NOT_CONSTANT`,
             * `SCHEMA_NOT_CONDITIONABLE`, `SCHEMA_NOT_FOUND`, `SCHEMA_DECLARES_NO_CONDITIONS`,
             * `GROUPING_KEY_NOT_A_COLUMN`, `GROUPING_KEY_IS_SORT_COLUMN`,
             * `CONDITIONAL_TARGET_MODE_UNSUPPORTED` (a conditional target with any `mode` other
             * than `upsert` — a row of such a target addresses one variant-version, while every
             * other mode acts on whole entities; removing variants through an import is not
             * supported yet, and to remove a whole entity, map it as a non-conditional target).
             */
            ErpImportIssue[];
        }
        /**
         * One interactive event's processing record.
         */
        export interface ErpUpdateEventStatus {
            event_id: string;
            correlation_id?: string;
            integration_id?: string;
            /**
             * `accepted` until the mapping ran, `processing` while its writes run, then
             * one of the terminal states: `done`, `partial` (something was written but
             * a write or part of the mapping failed) or `error` (nothing was written).
             *
             */
            status: "accepted" | "processing" | "done" | "partial" | "error";
            /**
             * Which processing lane carried the event.
             */
            lane: "interactive" | "priority" | "default" | "deferred" | "sandbox";
            use_case_id?: string;
            use_case_slug?: string;
            /**
             * The partner's own name for the event, as pushed.
             */
            event_name?: string;
            ingested_at: string; // date-time
            /**
             * When the event's mapping finished.
             */
            mapped_at?: string; // date-time
            /**
             * When the event reached a terminal status.
             */
            done_at?: string; // date-time
            /**
             * The entity writes the event fanned out into so far.
             */
            writes_total: number;
            /**
             * The entity writes that have finished.
             */
            writes_done: number;
            /**
             * The entities the event wrote. An entity written without one of its
             * relations, because the payload lacked the related entity's unique
             * identifiers, is not listed; the event ends `partial` and `errors` names
             * the relation.
             *
             */
            entities: /* An entity an interactive event wrote. */ ErpUpdateProcessedEntity[];
            /**
             * Entity writes of the event that are not in `entities`: an event lists at
             * most 200. The entities were written all the same; they are only missing
             * from the list. Present only when there are any.
             *
             */
            entities_omitted?: number;
            /**
             * The event's first 10 failures. A failure repeated within one item of the
             * partner's data is listed once. `errors_total` counts them all.
             *
             */
            errors: /* A failure nothing will retry. */ ErpUpdateProcessingError[];
            /**
             * Every failure the event had, including those not listed in `errors`.
             */
            errors_total: number;
        }
        /**
         * An entity an interactive event wrote.
         */
        export interface ErpUpdateProcessedEntity {
            /**
             * Entity schema slug, e.g. `contact`.
             * example:
             * contact
             */
            slug: string;
            /**
             * The entity id.
             */
            _id: string;
            /**
             * What the writes did, merged over every write of the entity — by the event,
             * or on a correlation by all its events: `deleted` wins, then `created`,
             * `updated`, `unchanged`. So an entity the event (or the correlation) created
             * reads `created` however often it was written again, and one it deleted
             * reads `deleted`. `unchanged` means the entity already matched; it still
             * counts as written.
             *
             */
            operation: "created" | "updated" | "deleted" | "unchanged";
            /**
             * The unique ids the entity was looked up by — the use case's configured
             * `unique_ids` for that entity and nothing else, as far as they could be
             * recorded. A value longer than 256 UTF-16 code units, not counting
             * surrounding whitespace, is not recorded, and one write records its unique
             * ids, in key order, within 1,024 bytes: an id that would not fit is left
             * out. A selector cannot name an id that is not recorded. These and `_id`
             * are what a caller can tell several entities of one slug apart by, and the
             * only attributes a `wait_for_entities` selector can match. On a correlation
             * they are the union over its events: two use cases that wrote one contact by
             * different unique ids both match. A unique id two events wrote with
             * different values shows one of them here, and a selector matches either.
             *
             * example:
             * {
             *   "reenumber": "4711"
             * }
             */
            unique_ids: {
                [name: string]: string;
            };
        }
        /**
         * A failure nothing will retry.
         */
        export interface ErpUpdateProcessingError {
            /**
             * The v2 monitoring code of the failure.
             */
            code: string;
            message: string;
            /**
             * Which event of the correlation failed. Present on the correlation's
             * errors only; on an event's own errors it would repeat the event's id.
             *
             */
            event_id?: string;
            occurred_at: string; // date-time
            /**
             * `true` on a correlation's error of an event that arrived after the
             * correlation completed. Listed for the record — while the list has room,
             * and counted in `errors_total` either way; it is not part of the
             * correlation's answer, which was final at `completed_at`. Absent otherwise.
             *
             */
            after_completion?: boolean;
        }
        export interface ErpUpdatesEventsV2Request {
            /**
             * UUID that identifies the integration configuration to use
             */
            integration_id: string; // uuid
            /**
             * Optional ID that identifies the specific request for debugging purposes
             */
            correlation_id?: string;
            /**
             * List of ERP events to process. At most 10,000 per request (400 above that).
             */
            events: ErpEvent[];
        }
        export interface ErpUpdatesEventsV3Request {
            /**
             * UUID that identifies the integration configuration to use
             */
            integration_id: string; // uuid
            /**
             * Optional ID that identifies the specific request. Generated when omitted
             * or empty, and returned in the response either way.
             *
             * Where it can be waited on - the request closes it with
             * `correlation_complete`, or an event that asks for `interactive` inherits
             * it - it must be 1-255 characters of letters, digits, hyphens and
             * underscores, or the request is a 400. The same rule applies to an
             * event's own `correlation_id` when that event asks for `interactive`.
             * Ids nobody can wait on are not checked.
             *
             */
            correlation_id?: string;
            /**
             * Controls ordering and parallelism for this request's events.
             *
             * By default, all events for a given `integration_id` are processed
             * **strictly in order, one at a time**. For high-volume integrations this
             * can become a throughput bottleneck.
             *
             * Set `group_id` to opt into **parallel processing**:
             * - Events sharing the same `group_id` are processed in the order received.
             * - Events with different `group_id` values are processed in parallel.
             *
             * Typical usage is to derive `group_id` from a logical partition key in
             * your payload — for example the customer ID, contract ID, or meter ID —
             * so updates to the same business object remain ordered while unrelated
             * objects are processed concurrently.
             *
             * Notes:
             * - Individual events may set their own `group_id`, which overrides this
             *   request-level value for that event only.
             * - Up to 20 groups per integration are processed concurrently. Using
             *   more distinct values than that yields no additional parallelism.
             * - Omit this field if strict per-integration ordering is required.
             * - Groups are scoped to your organization: the same `group_id` sent by
             *   another organization never shares ordering with yours.
             * - 1 to 128 printable ASCII characters without spaces: letters, digits and
             *   punctuation (`!` to `~`). Anything else is a 400.
             *
             * example:
             * customer-42
             */
            group_id?: string; // ^[!-~]+$
            /**
             * Request interactive processing for this request's events.
             *
             * Interactive events are carried on a dedicated, low-latency lane and
             * recorded, so a caller can wait for their result with
             * `GET /v3/erp/updates/events?correlation_id=...`. Use it for the pushes a
             * person is waiting on — a registration, a self-service lookup — not for
             * batch loads.
             *
             * The use case has to allow it: its `interactive` setting must be
             * `on_request` (this flag then selects the lane) or `always` (every event of
             * that use case is interactive and this flag is unnecessary). On a use case
             * that does not allow it the events are processed normally and the result
             * says `interactive: false`.
             *
             * An organization that asks for interactive processing faster than its agreed
             * rate has the excess carried on its normal lane instead. Nothing is rejected
             * and nothing is lost: those results still say `interactive: true`, with
             * `lane` naming the queue that actually carried them, and the correlation can
             * still be waited on - it will simply take as long as a bulk event does.
             * Only events admitted as interactive count against that rate: an event
             * refused at ingest (422), skipped as a duplicate, or past its correlation's
             * event limit costs nothing. A request is admitted or spilled as a whole.
             *
             * Individual events may set their own `interactive`, which overrides this
             * request-level value for that event only.
             *
             * example:
             * true
             */
            interactive?: boolean;
            /**
             * Declares that no further events will follow for this request's
             * `correlation_id`. A caller waiting on that correlation is answered as soon
             * as the events already sent have finished, instead of waiting out its full
             * budget.
             *
             * Requires a request-level `correlation_id` - it closes that correlation and
             * is never inferred from per-event `correlation_id` values; sending it
             * without one is a 400.
             *
             * It is valid on a request with an empty `events` array, which is how a
             * bridge closes a correlation whose terminal marker arrived on its own. If
             * nothing was ever pushed under that correlation id, it is created closed and
             * empty, so a waiter is told straight away that nothing is coming rather than
             * waiting for data that will never arrive.
             *
             * A request that carries events closes the correlation whenever it
             * exists - also when those events came back `skipped` as duplicates of
             * events already sent (a retry of the closing request), or were processed
             * on the normal lane - but never creates it: only a request with no events
             * does. A request with no events that creates the correlation costs one unit
             * of the organization's interactive rate; closing one that exists, or finding
             * it closed already, costs nothing. When the organization is over its rate,
             * it still closes a correlation that exists but creates none - send it again
             * a few seconds later. The close is not applied when the response asks for a retry (422 or
             * 429), when the queue refused one of the request's events, or when the
             * correlation does not exist and the request carries events or could not
             * pay for creating it; each of these raises a `CORRELATION_CLOSE_IGNORED`
             * monitoring warning naming the cause. The response says what became of
             * the close in `correlation_close` - `applied`, `rate_limited` (send it again
             * a few seconds later) or `ignored` with its `reasons`.
             *
             * Closing a correlation twice is a no-op. Events that arrive afterwards are
             * still processed, and raise a `CORRELATION_LATE_EVENT` monitoring warning;
             * once the correlation is complete they can no longer change its answer
             * (see `completion` on `GET /v3/erp/updates/events`).
             *
             * A correlation belongs to the integration whose event or close created it.
             * A close sent for another integration under the same id is not applied and
             * raises `CORRELATION_CLOSE_IGNORED`; an event sent for another integration
             * under it is processed normally, not interactively, and its result says
             * `interactive: false` with the reason.
             *
             * example:
             * true
             */
            correlation_complete?: boolean;
            /**
             * List of ERP events to process. At least one is required, unless
             * `correlation_complete` is `true` - a request that only closes a correlation
             * may send an empty array.
             *
             * At most 10,000 events per request; a larger request is refused with 400.
             * Split it into several requests.
             *
             * Note: ingest never blocks. A `wait` field, on the request or on an event, is
             * ignored; poll `GET /v3/erp/updates/events` to wait for a correlation.
             *
             */
            events: ErpEventV3[];
        }
        export interface ErrorResponseBase {
            /**
             * Computer-readable error code
             */
            code?: string;
            /**
             * Error message
             */
            message?: string;
        }
        /**
         * Confirmation options. Required only when the verdict carries warnings — a clean import needs no body at all.
         */
        export interface ExecuteErpImportRequest {
            /**
             * The caller has seen `validation.issues` and accepts them. Required when `validation.warnings` is greater than 0; ignored otherwise.
             */
            ack_warnings?: boolean;
            /**
             * Notify the person who started the import (email and in-app) once every row has a final result: what was written, what failed and why. Defaults to false.
             */
            notify?: boolean;
        }
        /**
         * Confirmation options. Required only when the verdict carries warnings — a clean import needs no body at all.
         */
        export interface ExecuteImportRequest {
            /**
             * The caller has seen `validation.issues` and accepts them. Required when `validation.warnings` is greater than 0; ignored otherwise.
             */
            ack_warnings?: boolean;
            /**
             * Notify the person who started the import (email and in-app) once every row has a final result: what was written, what failed and why. Defaults to false.
             */
            notify?: boolean;
        }
        /**
         * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
         *
         */
        export interface ExternalMonitoringSpan {
            /**
             * Trace id — links this span to the epilot trace. Unique per business operation. Required.
             */
            correlation_id?: string;
            /**
             * Span outcome level — one of success | error | warning | info. Drives the server-assigned EXTERNAL_* code, coloring, and alerting. Required.
             *
             */
            level?: string;
            /**
             * Business use case slug (e.g. "business_partner"). Resolved server-side against the integration's configured use cases to a use_case_id/use_case_type; stored as the grouping dimension. Portable — no epilot-internal UUIDs required.
             *
             */
            use_case_slug?: string;
            /**
             * External clock time the span occurred; stored as created_at.
             */
            occurred_at?: string; // date-time
            /**
             * Human-readable line shown in the trace and event tables.
             */
            message?: string;
            /**
             * Free-form context (step, http_status, reason, …). The place for external-system specificity — the taxonomy code stays clean (EXTERNAL_*).
             *
             */
            detail?: {
                [name: string]: any;
            } | null;
        }
        export interface FileProxyAuth {
            /**
             * Authentication type
             */
            type: "oauth2_client_credentials" | "oauth2_password";
            /**
             * Handlebars template for the OAuth2 token endpoint URL
             */
            token_url: string;
            /**
             * Handlebars template for the OAuth2 client ID
             */
            client_id: string;
            /**
             * Handlebars template for the OAuth2 client secret
             */
            client_secret: string;
            /**
             * Optional OAuth2 scope
             */
            scope?: string;
            /**
             * Handlebars template for the OAuth2 audience parameter
             */
            audience?: string;
            /**
             * Handlebars template for the OAuth2 resource parameter
             */
            resource?: string;
            /**
             * Handlebars template for the OAuth2 resource owner username. Required when type is oauth2_password.
             */
            username?: string;
            /**
             * Handlebars template for the OAuth2 resource owner password. Required when type is oauth2_password.
             */
            password?: string;
            /**
             * Additional key-value pairs to include in the token request body. Values support Handlebars templates.
             */
            body_params?: {
                [name: string]: string;
            };
            /**
             * Additional headers to include in the token request. Values support Handlebars templates.
             */
            headers?: {
                [name: string]: string;
            };
            /**
             * Additional query parameters to append to the token URL. Values support Handlebars templates.
             */
            query_params?: {
                [name: string]: string;
            };
        }
        /**
         * Push delivery to an external document system through a `file_proxy` use case.
         *
         * A pure pointer, deliberately. The outbound use case decides WHEN to deliver — its event
         * name plus `event_filter` — and the referenced `file_proxy` use case decides WHAT and HOW:
         * which items to fan out over (`fan_out`), what values to build (each
         * step's `body_jsonata`), and the steps that send them. Keeping every file concern on the
         * file_proxy side is what lets one upload recipe be shared by several event subscriptions
         * without duplicating any of it.
         *
         * `jsonata_expression` on the mapping is NOT used for this delivery type and is rejected.
         *
         * The slug is resolved at delivery time, not at save time, so use cases can be saved in any
         * order; a dangling reference surfaces as a `USE_CASE_NOT_FOUND` monitoring event naming
         * the referencing mapping.
         *
         */
        export interface FileProxyDeliveryConfig {
            /**
             * Delivery mechanism type
             */
            type: "file_proxy";
            /**
             * Slug of a `file_proxy` use case with `direction: upload` in the SAME integration.
             *
             * example:
             * wemag_d3_document_upload
             */
            use_case_slug: string;
        }
        /**
         * Whether one event produces one delivery per file, or a single delivery carrying all of
         * them. The split is always over the event's `event_attachments` — there is no expression
         * to write, because an upload only ever runs on events that declare that field.
         *
         * Each resulting delivery is fully independent: its own idempotency record, its own retry
         * schedule, its own monitoring events. A four-file event can therefore end up three-of-four
         * delivered, which is the honest state to report.
         *
         * The split is evaluated ONCE, when the event is enqueued, so item indices — and therefore
         * idempotency keys — stay stable across retries.
         *
         * Either way, expressions read the same `$file_data` binding, so no expression needs to
         * know which mode it runs in. An event carrying no attachments is recorded as `skipped`.
         *
         */
        export interface FileProxyFanOutConfig {
            /**
             * When true, one delivery per attachment, and `$file_data` holds exactly that one
             * file. When false (or absent), the event produces exactly one delivery and
             * `$file_data` holds every attachment on the event.
             *
             * An empty `event_attachments` produces no deliveries and one info-level
             * `FAN_OUT_EMPTY`, which is the normal outcome for a catch-all subscription seeing an
             * event with nothing to send.
             *
             */
            enabled: boolean;
        }
        export interface FileProxyParam {
            /**
             * Parameter name as it appears in the query string
             */
            name: string;
            /**
             * Whether this parameter is required
             */
            required: boolean;
            /**
             * Human-readable description of the parameter
             */
            description?: string;
        }
        /**
         * How to extract the file from the step results. REQUIRED when `direction` is `download`;
         * rejected when `direction` is `upload` (an upload has no file to extract).
         *
         */
        export interface FileProxyResponseConfig {
            /**
             * JSONata expression to extract file content from step results
             */
            body: string;
            /**
             * Encoding of the extracted body
             */
            encoding: "base64" | "binary";
            /**
             * JSONata expression to extract the filename
             */
            filename?: string;
            /**
             * JSONata expression to extract the content type
             */
            content_type?: string;
        }
        export interface FileProxySecureProxyAttachment {
            /**
             * Slug of the secure_proxy use case in the same integration.
             */
            use_case_slug: string;
        }
        export interface FileProxyStep {
            /**
             * Handlebars template for the request URL
             */
            url: string;
            /**
             * HTTP method
             */
            method: "GET" | "POST" | "PUT" | "PATCH";
            /**
             * Handlebars templates for request headers
             */
            headers?: {
                [name: string]: string;
            };
            /**
             * Upload-only. JSONata producing the request body as DATA; the result is serialized to
             * JSON and sent. Use this for every JSON body — it cannot emit malformed JSON, and it
             * omits a key whose value is undefined instead of sending it empty, which is what makes
             * optional fields work without a conditional guard.
             *
             * The evaluation root is the hydrated event, so `contact.customer_pin` and
             * `ticket._purpose` are reachable directly, unprefixed. **Everything else is a
             * `$`-prefixed binding**: `$file_data` (the files this delivery carries — see
             * `FileProxyFanOutConfig` for what it holds in each mode), `$ack_id`, `$env`,
             * `$steps` (results of the steps already executed, each
             * `{statusCode, headers, body}`), `$germanDate(iso)` and `$now()`.
             * Writing `file_data[0].filename` instead of `$file_data[0].filename` yields
             * nothing — it reads a field named `file_data` on the event, which does not exist.
             *
             * Leave this empty to send the delivery's files exactly as they are: the single
             * attachment object when fanning out, the whole array when not. No mapping is
             * needed for the common case.
             *
             * Must evaluate to an object or an array. Anything else fails the delivery terminally
             * with `MAPPING_EXPRESSION_FAILED`, naming the step.
             *
             * **Only `undefined` omits a key.** `null`, `""`, `false` and `0` are values and are
             * all sent. Two traps follow from that, and one idiom avoids both:
             *
             * - `x ? $string(x)` omits the key when `x` is `0` or `""`, because JSONata reads both
             *   as false. A meter number of `"0"` would silently vanish.
             * - `: undefined` is not a literal — JSONata has no `undefined` keyword, so it is a
             *   path lookup that happens to find nothing. Against an event that really does carry
             *   a field named `undefined`, it returns that field's value.
             *
             * Write the **two-arm ternary with no else branch**, which omits the key when the test
             * is false: `{ "pin": $exists(contact.pin) ? $string(contact.pin) }`.
             *
             * Every `$` binding is checked at save time against the known set, so a mistyped
             * binding (`$lookup.documentType` for `$file_data[0].filename`) is rejected rather
             * than silently producing a missing key.
             *
             * Not accepted together with `body`, which the upload direction rejects outright.
             *
             * example:
             * { "documentType": "Zählerstand", "fileName": $file_data[0].filename, "fileData": $file_data[0].base64, "pin": $exists(contact.customer_pin) ? $string(contact.customer_pin) }
             */
            body_jsonata?: string;
            /**
             * Upload-only, OPTIONAL. JSONata returning a boolean, deciding whether this step
             * runs at all. Absent means it runs.
             *
             * A false result is a BREAK: this step is skipped and so is every step after it,
             * and the delivery is recorded as `skipped` rather than delivered or failed. It is
             * acknowledged and never retried, and a `STEP_DISABLED` monitoring event is emitted
             * at level `info` — a disabled step is the configuration working, not a fault.
             *
             * Reads the same bindings a body does, `$steps` included, so it can branch on what
             * an earlier step returned. This is how a delivery is filtered out: with one
             * delivery per attachment, a false result on the first step drops that file.
             *
             * An expression that throws, or returns a non-boolean, is a terminal
             * `MAPPING_EXPRESSION_FAILED` instead — a broken predicate must not read as a
             * deliberate skip.
             *
             * example:
             * $file_data[0].mime_type = "application/pdf"
             */
            enabled?: string;
            /**
             * Handlebars template for the request body (write methods only), for bodies that are
             * NOT JSON — form-encoded, XML, plain text. For a JSON body use `body_jsonata`
             * instead; it cannot produce malformed JSON.
             *
             * **Download-only.** The upload direction rejects it: use `body_jsonata`, or leave
             * that empty to send the files unchanged.
             *
             * Rendered once, against the context described on `FileProxyUseCaseConfiguration`:
             * `{{ params.* }}`, `{{ env.* }}`, `{{ steps.N.body }}`, `{{ auth_token }}`.
             *
             * If a JSON body is written here anyway, **route every user-controlled value through
             * the `json` helper**: the template engine does not escape, so
             * `"name":"{{ params.documentName }}"` produces invalid JSON the moment a value
             * contains a quote. Write `"name": {{json params.documentName}}` instead — the helper
             * emits the surrounding quotes itself and renders absent values as `null`.
             *
             * Mutually exclusive with `body_jsonata`, which is upload-only.
             *
             */
            body?: string;
            /**
             * Expected response type
             */
            response_type: "json" | "binary";
        }
        /**
         * Upload-side settings for a file_proxy use case with `direction: upload`.
         * The surrounding file_proxy configuration owns WHAT and HOW to send: `fan_out`,
         * auth, and the steps with their `body_jsonata`. This nested object governs
         * upload-specific limits and how the final external response is judged. The
         * outbound mapping remains a pure pointer to the recipe (see `FileProxyDeliveryConfig`).
         *
         */
        export interface FileProxyUploadConfig {
            /**
             * Ceiling for ALL of a delivery's files together, in bytes. Capped by the platform
             * limit, which it may lower but never raise.
             *
             * Only reachable with `fan_out.enabled: false`, where one delivery carries every
             * attachment and the worker holds them all resident at once. base64 inflates each
             * by about a third, so the combined figure is what matters rather than any single
             * file's size.
             *
             * example:
             * 26214400
             */
            max_total_bytes?: number;
            /**
             * Per-file ceiling for this use case, in bytes. Files above it fail terminally with
             * `FILE_TOO_LARGE` before any bytes are fetched. Defaults to — and is clamped by — the
             * platform ceiling of 100 MiB (104857600).
             *
             */
            max_file_bytes?: number;
            /**
             * Maximum delivery attempts per item before the delivery is marked failed. Attempts
             * are spaced by an exponential, jittered backoff. The default 8 attempts schedule at
             * most 7 delays, totaling about 7 hours 40 minutes before jitter, so a normal ERP
             * maintenance window does not immediately exhaust them.
             *
             * Lives here rather than on the outbound delivery because how hard to retry is a
             * property of the transport — the same judgement as `max_file_bytes` — and the outbound
             * delivery is a pure pointer.
             *
             */
            max_delivery_attempts?: number;
        }
        /**
         * Auto-constructs a file proxy download URL. orgId and integrationId are injected from context. Exactly one of use_case_id or use_case_slug must be provided. Using use_case_slug is recommended as it is portable across environments.
         *
         */
        export type FileProxyUrlConfig = /**
         * Auto-constructs a file proxy download URL. orgId and integrationId are injected from context. Exactly one of use_case_id or use_case_slug must be provided. Using use_case_slug is recommended as it is portable across environments.
         *
         */
        {
            /**
             * Recommended. Slug of the file_proxy use case. Maps to useCaseSlug query parameter. Portable across environments.
             *
             */
            use_case_slug: string; // ^[a-z0-9][a-z0-9_-]*$
            params?: /* Custom query parameters. Keys become URL param names, values resolved from payload. */ FileProxyUrlParams;
        } | {
            /**
             * Legacy. UUID of the file_proxy use case. Maps to useCaseId query parameter. Prefer use_case_slug for portable configuration.
             *
             */
            use_case_id: string;
            params?: /* Custom query parameters. Keys become URL param names, values resolved from payload. */ FileProxyUrlParams;
        };
        /**
         * Parameter for file proxy URL. Exactly one of field, constant, or jsonataExpression must be set.
         */
        export type FileProxyUrlParam = /* Parameter for file proxy URL. Exactly one of field, constant, or jsonataExpression must be set. */ {
            /**
             * Source field name or JSONPath expression (if starts with $)
             */
            field: string;
        } | {
            /**
             * Constant value (any type, stringified for URL)
             */
            constant: any;
        } | {
            /**
             * JSONata expression for transformation
             */
            jsonataExpression: string;
        };
        /**
         * Custom query parameters. Keys become URL param names, values resolved from payload.
         */
        export interface FileProxyUrlParams {
            [name: string]: /* Parameter for file proxy URL. Exactly one of field, constant, or jsonataExpression must be set. */ FileProxyUrlParam;
        }
        export interface FileProxyUseCase {
            /**
             * Unique identifier for the use case
             */
            id: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Use case type
             */
            type: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy" | "file_proxy";
            enabled: boolean;
            /**
             * Reason given for the update that produced the current version. Absent when the update supplied none — it is not inherited from the previous version.
             *
             */
            change_description?: string;
            /**
             * User ID recorded for the update that produced the current version. Absent when the update had no user context, e.g. an automated sync. When an app or AI agent made the update (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp when the use case was last updated
             */
            updated_at: string; // date-time
            configuration?: /**
             * Configuration for file_proxy use cases. Defines how to authenticate and move files
             * between epilot and an external document system, in either direction (see `direction`).
             *
             * **Download** (`direction: download`, the default) fetches a file from the external system
             * and serves it to a browser. The download URL always requires `orgId`, `integrationId`, and
             * either `useCaseSlug` (recommended) or `useCaseId` (legacy UUID) as query parameters.
             * The `orgId` is included in the signed URL to establish organization context without
             * requiring authentication. Additional use-case-specific parameters are declared in the
             * `params` array. `response` is REQUIRED for download use cases.
             *
             * **Upload** (`direction: upload`) pushes epilot files to the external system. It is not
             * reachable over the download endpoint; an outbound use case points at it via a `file_proxy`
             * delivery, and this configuration owns everything about what gets sent: `fan_out` decides
             * how many deliveries one event produces, and every step builds its own request body with
             * `body_jsonata` — or leaves it empty to send the delivery's files unchanged.
             * `upload` is REQUIRED and `response` MUST be omitted.
             *
             * Two expression languages, split by what they produce. **Handlebars composes strings**:
             * `url` and `headers` on upload, plus a form-encoded, XML or plain-text `body` on
             * download. **JSONata produces data**: `body_jsonata` and the per-step `enabled`.
             * JSONata omits keys whose value is undefined, so an optional field needs no conditional
             * guard — it is simply absent from the serialized body.
             *
             * Handlebars templates are rendered EXACTLY ONCE, against a single context holding `env`,
             * `file_data`, `steps` and `auth_token`. Writing
             * `{{ env.some_var }}` resolves it. The legacy `\{{ env.some_var }}` escape belongs to the
             * two-pass renderer and is NOT rewritten here — it renders as the literal text
             * `{{ env.some_var }}`, which is rejected (see below) rather than shipped.
             *
             * Two guards run on every rendered upload template, because single-pass rendering fails
             * quietly by default. Both are terminal, and each names what to fix:
             *
             * - **residual `{{` after rendering** — a configuration still carrying the `\{{` escape.
             *   Rewrite it without the backslash.
             * - **a referenced `env` key absent from the environment** — checked BEFORE the URL is
             *   parsed, because an empty value in host position turns
             *   `https://{{env.host}}/document/import` into `https:///document/import`, whose host
             *   then parses as `document`. Provision the environment variable. A key that exists and
             *   is legitimately empty is fine; only absence fails.
             *
             * OpenAPI 3.0 cannot express this conditional requiredness, so it is enforced by the
             * server-side validator, which returns an explicit message naming the offending field.
             *
             */
            FileProxyUseCaseConfiguration;
        }
        /**
         * Configuration for file_proxy use cases. Defines how to authenticate and move files
         * between epilot and an external document system, in either direction (see `direction`).
         *
         * **Download** (`direction: download`, the default) fetches a file from the external system
         * and serves it to a browser. The download URL always requires `orgId`, `integrationId`, and
         * either `useCaseSlug` (recommended) or `useCaseId` (legacy UUID) as query parameters.
         * The `orgId` is included in the signed URL to establish organization context without
         * requiring authentication. Additional use-case-specific parameters are declared in the
         * `params` array. `response` is REQUIRED for download use cases.
         *
         * **Upload** (`direction: upload`) pushes epilot files to the external system. It is not
         * reachable over the download endpoint; an outbound use case points at it via a `file_proxy`
         * delivery, and this configuration owns everything about what gets sent: `fan_out` decides
         * how many deliveries one event produces, and every step builds its own request body with
         * `body_jsonata` — or leaves it empty to send the delivery's files unchanged.
         * `upload` is REQUIRED and `response` MUST be omitted.
         *
         * Two expression languages, split by what they produce. **Handlebars composes strings**:
         * `url` and `headers` on upload, plus a form-encoded, XML or plain-text `body` on
         * download. **JSONata produces data**: `body_jsonata` and the per-step `enabled`.
         * JSONata omits keys whose value is undefined, so an optional field needs no conditional
         * guard — it is simply absent from the serialized body.
         *
         * Handlebars templates are rendered EXACTLY ONCE, against a single context holding `env`,
         * `file_data`, `steps` and `auth_token`. Writing
         * `{{ env.some_var }}` resolves it. The legacy `\{{ env.some_var }}` escape belongs to the
         * two-pass renderer and is NOT rewritten here — it renders as the literal text
         * `{{ env.some_var }}`, which is rejected (see below) rather than shipped.
         *
         * Two guards run on every rendered upload template, because single-pass rendering fails
         * quietly by default. Both are terminal, and each names what to fix:
         *
         * - **residual `{{` after rendering** — a configuration still carrying the `\{{` escape.
         *   Rewrite it without the backslash.
         * - **a referenced `env` key absent from the environment** — checked BEFORE the URL is
         *   parsed, because an empty value in host position turns
         *   `https://{{env.host}}/document/import` into `https:///document/import`, whose host
         *   then parses as `document`. Provision the environment variable. A key that exists and
         *   is legitimately empty is fine; only absence fails.
         *
         * OpenAPI 3.0 cannot express this conditional requiredness, so it is enforced by the
         * server-side validator, which returns an explicit message naming the offending field.
         *
         */
        export interface FileProxyUseCaseConfiguration {
            /**
             * Direction of file travel. `download` (default) pulls a file from the external system
             * into epilot; `upload` pushes an epilot file out to the external system. Omitted means
             * `download`, so every pre-existing configuration keeps its exact meaning.
             *
             * Note this is the direction of the FILE, not the epilot use-case type — an `upload`
             * file_proxy use case is still a `file_proxy` use case, never an `outbound` one.
             *
             */
            direction?: "download" | "upload";
            upload?: /**
             * Upload-side settings for a file_proxy use case with `direction: upload`.
             * The surrounding file_proxy configuration owns WHAT and HOW to send: `fan_out`,
             * auth, and the steps with their `body_jsonata`. This nested object governs
             * upload-specific limits and how the final external response is judged. The
             * outbound mapping remains a pure pointer to the recipe (see `FileProxyDeliveryConfig`).
             *
             */
            FileProxyUploadConfig;
            fan_out?: /**
             * Whether one event produces one delivery per file, or a single delivery carrying all of
             * them. The split is always over the event's `event_attachments` — there is no expression
             * to write, because an upload only ever runs on events that declare that field.
             *
             * Each resulting delivery is fully independent: its own idempotency record, its own retry
             * schedule, its own monitoring events. A four-file event can therefore end up three-of-four
             * delivered, which is the honest state to report.
             *
             * The split is evaluated ONCE, when the event is enqueued, so item indices — and therefore
             * idempotency keys — stay stable across retries.
             *
             * Either way, expressions read the same `$file_data` binding, so no expression needs to
             * know which mode it runs in. An event carrying no attachments is recorded as `skipped`.
             *
             */
            FileProxyFanOutConfig;
            /**
             * Optional secure proxy attachment for routing all outbound file proxy requests.
             * Only `use_case_slug` is supported and the referenced secure_proxy use case
             * must belong to the same integration.
             *
             */
            secure_proxy?: {
                /**
                 * Slug of the secure_proxy use case in the same integration.
                 */
                use_case_slug: string;
            };
            auth?: FileProxyAuth;
            /**
             * Download-only. Additional use-case-specific parameters expected in the download URL
             * query string (beyond the required orgId, integrationId, and useCaseSlug or useCaseId).
             * Rejected when `direction` is `upload`.
             *
             */
            params?: FileProxyParam[];
            /**
             * Download-only. Additional origins permitted to call /download for this use case
             * (CORS, exact match). Portal origins are always allowed. Rejected when `direction`
             * is `upload`.
             *
             */
            allowed_origins?: string /* uri ^https?:// */[];
            /**
             * Ordered list of HTTP steps to execute. For `download` these retrieve the file; for
             * `upload` they deliver it, each assembling its own request body — `body_jsonata` for
             * JSON, `body` for anything else.
             *
             */
            steps: [
                FileProxyStep,
                ...FileProxyStep[]
            ];
            response?: /**
             * How to extract the file from the step results. REQUIRED when `direction` is `download`;
             * rejected when `direction` is `upload` (an upload has no file to extract).
             *
             */
            FileProxyResponseConfig;
            /**
             * Download-only; rejected when `direction` is `upload`.
             * When `true`, this use case is served via the streaming endpoint: mapped file URLs
             * are built as `/stream/download`, files of any size are streamed inline over HTTP
             * response streaming, and buffered `/download` requests for oversize files are
             * 307-redirected to `/stream`. Files never transit epilot's temporary S3 storage on
             * the streaming path. Defaults to `false` (small files are served directly and large
             * files are transparently served via a temporary S3 redirect).
             *
             */
            prevent_indirect_serving?: boolean;
        }
        export interface FileProxyUseCaseHistoryEntry {
            /**
             * Unique identifier for this history entry
             */
            id: string; // uuid
            /**
             * Reference to the parent use case
             */
            useCaseId: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name at this point in history
             */
            name: string;
            /**
             * Use case slug at this point in history
             */
            slug?: string;
            /**
             * Whether the use case was enabled at this point in history
             */
            enabled: boolean;
            /**
             * Description of the change that was made at this point in history
             */
            change_description?: string;
            /**
             * User ID of the user who made the change that produced this history entry. When an app or AI agent made the change (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was originally created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp of this historical snapshot (before the update)
             */
            updated_at: string; // date-time
            /**
             * ISO-8601 timestamp when this history entry was created
             */
            history_created_at: string; // date-time
            /**
             * Use case type
             */
            type: "file_proxy";
            configuration?: /**
             * Configuration for file_proxy use cases. Defines how to authenticate and move files
             * between epilot and an external document system, in either direction (see `direction`).
             *
             * **Download** (`direction: download`, the default) fetches a file from the external system
             * and serves it to a browser. The download URL always requires `orgId`, `integrationId`, and
             * either `useCaseSlug` (recommended) or `useCaseId` (legacy UUID) as query parameters.
             * The `orgId` is included in the signed URL to establish organization context without
             * requiring authentication. Additional use-case-specific parameters are declared in the
             * `params` array. `response` is REQUIRED for download use cases.
             *
             * **Upload** (`direction: upload`) pushes epilot files to the external system. It is not
             * reachable over the download endpoint; an outbound use case points at it via a `file_proxy`
             * delivery, and this configuration owns everything about what gets sent: `fan_out` decides
             * how many deliveries one event produces, and every step builds its own request body with
             * `body_jsonata` — or leaves it empty to send the delivery's files unchanged.
             * `upload` is REQUIRED and `response` MUST be omitted.
             *
             * Two expression languages, split by what they produce. **Handlebars composes strings**:
             * `url` and `headers` on upload, plus a form-encoded, XML or plain-text `body` on
             * download. **JSONata produces data**: `body_jsonata` and the per-step `enabled`.
             * JSONata omits keys whose value is undefined, so an optional field needs no conditional
             * guard — it is simply absent from the serialized body.
             *
             * Handlebars templates are rendered EXACTLY ONCE, against a single context holding `env`,
             * `file_data`, `steps` and `auth_token`. Writing
             * `{{ env.some_var }}` resolves it. The legacy `\{{ env.some_var }}` escape belongs to the
             * two-pass renderer and is NOT rewritten here — it renders as the literal text
             * `{{ env.some_var }}`, which is rejected (see below) rather than shipped.
             *
             * Two guards run on every rendered upload template, because single-pass rendering fails
             * quietly by default. Both are terminal, and each names what to fix:
             *
             * - **residual `{{` after rendering** — a configuration still carrying the `\{{` escape.
             *   Rewrite it without the backslash.
             * - **a referenced `env` key absent from the environment** — checked BEFORE the URL is
             *   parsed, because an empty value in host position turns
             *   `https://{{env.host}}/document/import` into `https:///document/import`, whose host
             *   then parses as `document`. Provision the environment variable. A key that exists and
             *   is legitimately empty is fine; only absence fails.
             *
             * OpenAPI 3.0 cannot express this conditional requiredness, so it is enforced by the
             * server-side validator, which returns an explicit message naming the offending field.
             *
             */
            FileProxyUseCaseConfiguration;
        }
        export interface GenerateTypesPreviewResponse {
            integration_name?: string;
            use_cases: /* Scaffolded type descriptors for a single use case */ UseCaseTypePreview[];
            /**
             * Previously generated version, if any
             */
            previous_version?: string;
            /**
             * Suggested next version based on detected changes
             */
            suggested_version?: string;
            suggested_bump?: "major" | "minor";
            detected_changes?: {
                slug: string;
                field: string;
                type: "breaking" | "non-breaking";
                description: string;
            }[];
        }
        export interface GenerateTypesRequest {
            /**
             * npm package name
             * example:
             * @epilot/hems-cleverpv
             */
            package_name: string;
            /**
             * Package version
             * example:
             * 1.0.0
             */
            version: string;
            description?: string;
            /**
             * Domain standard package to extend
             * example:
             * @epilot/hems
             */
            domain_package?: string;
            /**
             * Name of the domain UseCaseMap to extend
             * example:
             * HemsUseCaseMap
             */
            domain_map_name?: string;
            /**
             * Type annotations per use case slug
             */
            annotations?: {
                [name: string]: /* Developer-provided type annotations for a use case's request and response fields */ TypeAnnotations;
            };
        }
        export interface GenerateTypesResponse {
            package_name: string;
            version: string;
            /**
             * Generated file contents keyed by file path
             */
            files: {
                [name: string]: string;
            };
            warnings?: string[];
        }
        export interface GetMonitoringRunCompletionV2Request {
            /**
             * The runs to report on — an import's `import_id` is its `correlation_id`. At least one; a history page's worth (tens, not thousands) is the intended batch.
             */
            correlation_ids: string[];
        }
        export interface GetMonitoringStatsRequest {
            /**
             * Start date for statistics period (inclusive)
             * example:
             * 2025-01-01T00:00:00Z
             */
            from_date?: string; // date-time
            /**
             * End date for statistics period (inclusive)
             * example:
             * 2025-01-31T23:59:59Z
             */
            to_date?: string; // date-time
            /**
             * Fields to group inbound statistics by
             * example:
             * [
             *   "use_case_id",
             *   "status"
             * ]
             */
            inbound_group_by?: ("use_case_id" | "sync_type" | "status" | "error_category" | "object_type" | "event_name" | "date")[];
            /**
             * Fields to group outbound statistics by
             * example:
             * [
             *   "event_name",
             *   "status"
             * ]
             */
            outbound_group_by?: ("event_name" | "status" | "webhook_config_id" | "date")[];
        }
        export interface GetMonitoringStatsV2Request {
            /**
             * Start of the time range
             * example:
             * 2025-01-01T00:00:00Z
             */
            from_date?: string; // date-time
            /**
             * End of the time range
             * example:
             * 2025-01-31T23:59:59Z
             */
            to_date?: string; // date-time
            /**
             * Count only the events of ONE run. Every span a run produces carries its `correlation_id` (for a file import, the `import_id`), so this turns the stats call into an exact per-run readout — no time range to guess at, no pagination, and no 2000-span cap as on `/monitoring/traces/{correlationId}`. Applies to the `monitoring` source; the `incoming` feed is counted per received event and ignores it.
             * example:
             * imp_01M3799K98B6TG7GV7Q2DQT554
             */
            correlation_id?: string;
            /**
             * Count the events of THESE runs (matches any). Takes precedence over `correlation_id` when both are present. With `group_by=correlation_id` this returns one row per run, which is how a list of jobs gets a per-row readout in a single query instead of one call per row.
             * example:
             * [
             *   "imp_01M3799K98B6TG7GV7Q2DQT554",
             *   "imp_01M374YPQ0E7ZB0VYJZSK72M4E"
             * ]
             */
            correlation_ids?: string[];
            /**
             * Filter stats by a single use case type
             */
            use_case_type?: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy";
            /**
             * Filter stats to this set of use case types (matches any). Takes precedence over `use_case_type` when both are present. Used by the notification producers to scope alerts/digests to the integration's `monitoredUseCases`.
             */
            use_case_types?: ("inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy")[];
            /**
             * Field to group the breakdown by. `correlation_id` gives one row per run — pair it with `correlation_ids` to bound the result to the runs on screen.
             */
            group_by?: "use_case_id" | "use_case_type" | "level" | "code" | "correlation_id" | "date";
            /**
             * Data source for the stats. "monitoring" (default) aggregates processed events from erp_monitoring_v2 — this counts every event produced throughout the processing tree (fan-out children, post-actions, relation resolutions, etc.). "incoming" counts only the initial inbound events actually received (distinct event_id from erp_incoming_events); only group_by=use_case_id is supported and status/level breakdown is not available for this source (success/error/warning/skipped counts are returned as 0).
             *
             */
            source?: "monitoring" | "incoming";
        }
        export interface GetMonitoringTimeSeriesRequest {
            /**
             * Start date for the time series (inclusive)
             * example:
             * 2025-01-01T00:00:00Z
             */
            from_date: string; // date-time
            /**
             * End date for the time series (inclusive). Defaults to current time if not specified.
             * example:
             * 2025-01-31T23:59:59Z
             */
            to_date?: string; // date-time
            /**
             * The time bucket interval for aggregation
             * example:
             * 1h
             */
            interval: "5m" | "10m" | "30m" | "1h" | "3h" | "1d";
            /**
             * Filter by event direction. Defaults to both.
             * example:
             * both
             */
            direction?: "inbound" | "outbound" | "both";
        }
        export interface GetMonitoringTimeSeriesV2Request {
            /**
             * Start of the time range (required)
             * example:
             * 2025-01-01T00:00:00Z
             */
            from_date: string; // date-time
            /**
             * End of the time range (defaults to now)
             * example:
             * 2025-01-31T23:59:59Z
             */
            to_date?: string; // date-time
            /**
             * Time bucket interval
             */
            interval: "5m" | "10m" | "30m" | "1h" | "3h" | "1d";
            /**
             * Filter by use case type
             */
            use_case_type?: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy";
            /**
             * Field to group the bucket breakdown by
             */
            group_by?: "use_case_type" | "use_case";
        }
        export interface ImportFailedRow {
            /**
             * The row's event id in monitoring.
             */
            event_id: string;
            /**
             * 0-based data row the failure belongs to. Absent when the row cannot be attributed, as for a group of rows written together.
             */
            row_index?: number;
            /**
             * Monitoring error code, when one was recorded.
             */
            code?: string;
            message: string;
            timestamp: string; // date-time
        }
        export interface ImportJob {
            /**
             * `imp_{ULID}` — time-ordered, also used as the job's correlation_id.
             */
            import_id: string;
            org_id: string;
            created_by?: string;
            /**
             * The import template whose mapping drives both phases. Absent until the first `:validate`, and MUTABLE — re-validating with a different template replaces it.
             */
            template_id?: string;
            /**
             * The template's name at the time of the last `:validate`.
             */
            template_name?: string;
            format: "csv" | "xlsx";
            /**
             * PENDING → VALIDATING → READY → PROCESSING → IMPORTED, with FAILED reachable from any working status, and CANCELLING → CANCELLED reachable from VALIDATING or PROCESSING via :abort. Only IMPORTED and CANCELLED are terminal. READY and FAILED both accept a further `:validate`, which is how a wrong template is corrected without re-uploading the file.
             * IMPORTED means every row was handed to the platform, not that the platform finished — per-row outcomes are read from GET /v2/imports/{importId}/results. A file that fails validation is FAILED with error.code = VALIDATION_BLOCKED.
             * READY is legitimately idle for as long as the user takes to confirm, so it carries no running work and never goes stale.
             * CANCELLING is transient and cooperative: the abort has been recorded but the worker only notices at its next batch boundary. Rows already published stay published — a stop is not a rollback.
             */
            status: "PENDING" | "VALIDATING" | "READY" | "PROCESSING" | "IMPORTED" | "FAILED" | "CANCELLING" | "CANCELLED";
            s3_input_ref: S3Reference;
            /**
             * Size of the uploaded file, recorded at registration. Present on every job registered from version 1.17.0 onwards; absent on older rows, which were written before it was captured.
             */
            size_bytes?: number; // int64
            /**
             * How many effective columns the file's header yielded — the length of the `preview.columns` returned at registration, kept so a job loaded later can still describe its file. The preview ROWS are deliberately not stored: they are a sample for the person about to choose a mapping, not job state. Present on every job registered from version 1.17.0 onwards.
             */
            column_count?: number;
            validation?: /* Validate-phase summary: what the file will create, and whether it may be confirmed. Absent until the validate phase completes. No per-row detail is kept — a rejected file is corrected and imported again. */ ErpImportValidation;
            progress?: /**
             * How far the currently running phase has got. Written at every batch boundary, so it advances during long runs rather than only at the end.
             * `total_rows` is ABSENT during the validate phase until the file has been read to the end — there is deliberately no counting pass, since that would be a second unbounded read of the whole file. Render an indeterminate indicator while it is missing: dividing by a missing total yields a determinate bar pinned at 0%, which reads as a hung import.
             */
            ErpImportProgress;
            error?: /**
             * Why the import failed — present if and only if status = FAILED. `code` is the translation key; for VALIDATION_BLOCKED the specifics are in `validation`.
             * `BULK_CAPACITY_EXHAUSTED` is retryable: the capacity for large data loads stayed in use for the whole waiting time. The import does not fail at once: while it waits it keeps the status PROCESSING and tries again every minute, and the job's `progress.waiting_for_capacity` says that it is waiting and until when. Only after 6 hours of waiting does it fail with this code. Rows sent before that stay sent. Send the import again later with `:validate` followed by `:execute`; the rows already sent update the same entities again.
             */
            ErpImportError;
            writing?: /* How far the platform got writing the rows an import handed over. IMPORTED (or CANCELLED) only means the rows were handed over; they are written afterwards, possibly for a while, with retries. Present once rows were handed over. */ ImportWriting;
            /**
             * Whether the person who started the import is notified once it is written, as asked on `:execute`.
             */
            notify?: boolean;
            suggestion?: /* A proposal for how to read the file, made for the client that finishes the import: e.g. an AI assistant's choice of entities, columns and identifiers, which Datastudio opens prefilled for the user to check. Set on `createImport` (with `import_id`, a given suggestion replaces the import's own; without one, it stays). Kept exactly as given and returned on the job; the toolkit never reads it, and validation and execution do not depend on it. At most 32 KB as JSON. */ ImportSuggestion;
            /**
             * Scopes this run in monitoring. Always equal to `import_id`.
             */
            correlation_id?: string;
            activity_id?: string;
            created_at: string; // date-time
            updated_at: string; // date-time
        }
        export interface ImportList {
            results: ImportJob[];
            /**
             * Cursor for the next page, or null when there are no more rows.
             */
            next_cursor?: string | null;
        }
        export interface ImportResults {
            summary: {
                /**
                 * Rows the platform processed without an error.
                 */
                succeeded: number;
                /**
                 * Rows with at least one error.
                 */
                failed: number;
                /**
                 * Data rows in the file, when validation counted them.
                 */
                total_rows?: number;
            };
            failed_rows: ImportFailedRow[];
            /**
             * Cursor for the next page of `failed_rows`, or null.
             */
            next_cursor?: string | null;
        }
        /**
         * A proposal for how to read the file, made for the client that finishes the import: e.g. an AI assistant's choice of entities, columns and identifiers, which Datastudio opens prefilled for the user to check. Set on `createImport` (with `import_id`, a given suggestion replaces the import's own; without one, it stays). Kept exactly as given and returned on the job; the toolkit never reads it, and validation and execution do not depend on it. At most 32 KB as JSON.
         */
        export interface ImportSuggestion {
            [name: string]: any;
        }
        /**
         * A saved mapping from file columns to entities. `mapping.entities[].fields[].field` names a file column.
         */
        export interface ImportTemplate {
            template_id: string;
            name: string;
            description?: string;
            mapping: /* Configuration for inbound use cases (ERP to epilot) */ InboundIntegrationEventConfiguration;
            source_mapping?: /* What the mapping was made from, stored as given and returned unchanged: e.g. the column mapping and value transformations of the client that built `mapping`, so the template can be applied to a new raw file again. The import engine never reads it. */ ImportTemplateSourceMapping;
            group_by_column?: /* A file column whose value groups rows: rows with the same value are written one after another, in file order, while rows of different groups are written in parallel. Rows that create or relate the same entity belong in one group, or two of them can each find no existing entity and both create it. A row with an empty cell is a group of its own. Without it, every row is a group of its own. Part of the version: changing it adds a version, like a changed mapping. */ ImportTemplateGroupByColumn;
            /**
             * The file columns the mapping is known to read, sorted. Columns read only inside a JSONata expression are included where they can be recognised.
             */
            mapped_columns: string[];
            /**
             * The distinct entity schemas the mapping writes, sorted.
             */
            entity_types: string[];
            created_at: string; // date-time
            updated_at: string; // date-time
            created_by?: string;
        }
        /**
         * A file column whose value groups rows: rows with the same value are written one after another, in file order, while rows of different groups are written in parallel. Rows that create or relate the same entity belong in one group, or two of them can each find no existing entity and both create it. A row with an empty cell is a group of its own. Without it, every row is a group of its own. Part of the version: changing it adds a version, like a changed mapping.
         */
        export type ImportTemplateGroupByColumn = string;
        export interface ImportTemplateList {
            results: /* A saved mapping from file columns to entities. `mapping.entities[].fields[].field` names a file column. */ ImportTemplate[];
            /**
             * Cursor for the next page, or null when there are no more templates.
             */
            next_cursor?: string | null;
        }
        /**
         * What the mapping was made from, stored as given and returned unchanged: e.g. the column mapping and value transformations of the client that built `mapping`, so the template can be applied to a new raw file again. The import engine never reads it.
         */
        export interface ImportTemplateSourceMapping {
            [name: string]: any;
        }
        export interface ImportTemplateSuggestion {
            template_id: string;
            name: string;
            /**
             * The FILE's columns this template reads, by exact trimmed name, in file order.
             */
            matched_columns: string[];
            /**
             * The distinct entity schemas this template's mapping writes.
             */
            entity_types: string[];
        }
        /**
         * How far the platform got writing the rows an import handed over. IMPORTED (or CANCELLED) only means the rows were handed over; they are written afterwards, possibly for a while, with retries. Present once rows were handed over.
         */
        export interface ImportWriting {
            /**
             * WRITING while rows are still being written. DONE once every handed-over row has a final result, or no row has reported anything for so long that the rest never will (`unreported`).
             */
            status: "WRITING" | "DONE";
            /**
             * When the rows were handed over.
             */
            started_at: string; // date-time
            finished_at?: string; // date-time
            /**
             * Events handed over. One per row, unless rows were written in groups (a price sheet's tariff, rows sharing a group key): then one per group.
             */
            events?: number;
            /**
             * Events written, with or without caveats.
             */
            succeeded?: number;
            /**
             * Of `succeeded`, events written with a caveat.
             */
            with_caveats?: number;
            /**
             * Events that failed for good.
             */
            failed?: number;
            /**
             * Events that never reported a result before the import was closed.
             */
            unreported?: number;
            /**
             * The final results by kind, e.g. 1,204 × ENTITY_CREATED on contact, 12 × METER_READING_UPSERTED, 38 × ENTITY_REFERENCE_NOT_FOUND. One event can write several things, so these add up to more than `events`. Codes are monitoring codes; a kind of write added later appears under its own code.
             */
            results?: {
                code: string;
                level: "success" | "error" | "warning" | "info";
                /**
                 * The entity type the result is about, where it is about one.
                 */
                entity_schema?: string;
                count: number;
            }[];
        }
        /**
         * Configuration for inbound use cases (ERP to epilot)
         */
        export interface InboundIntegrationEventConfiguration {
            /**
             * Enables direct mode for this use case. When `true`, every event routed to this use
             * case must carry a `DirectPayload` - pre-mapped entity and meter reading operations -
             * instead of raw ERP data, and the mapping engine is skipped entirely. Everything else
             * in the inbound pipeline (deduplication, ordering, create-vs-update resolution,
             * relation resolution, monitoring) behaves exactly as in mapped mode.
             *
             * In direct mode, `entities` doubles as an optional allowlist: when non-empty, each
             * operation's `entity_slug` must match an entry's `entity_schema`, and when that entry
             * declares `unique_ids`, the operation's unique-id keys must be exactly that set (or
             * just `_id`). Entries need only `entity_schema` and `unique_ids` - `fields` is not
             * required and is ignored. `meter_readings` is ignored in direct mode.
             *
             * Flag changes take up to 5 minutes to propagate (configuration cache).
             *
             */
            direct?: boolean;
            /**
             * Whether events of this use case may be processed on the interactive lane -
             * a dedicated low-latency lane whose events are recorded, so a caller can wait
             * for their result with `GET /v3/erp/updates/events?correlation_id=...`.
             *
             * - `on_request`: the ingest request's own `interactive: true` selects the
             *   lane. The normal setting for a mapping that serves both the nightly batch
             *   and a registration push.
             * - `always`: every event of this use case is interactive, and the caller does
             *   not have to ask. For use cases that exist only to serve a person waiting.
             * - `disabled`: requests asking for interactive processing are processed
             *   normally and told so in the result.
             *
             * THE FIELD IS OPTIONAL AND ABSENT MEANS `disabled`. It is resolved when the
             * configuration is read and is never written into a stored configuration: a
             * `disabled` materialised on save would give a configuration a key its source
             * does not have, which configuration-synchronisation tooling reports as drift
             * on every comparison. Send it only when you mean `on_request` or `always`,
             * and remove it rather than setting it to `disabled`.
             *
             * The per-organization interactive rate limit still applies to `always`.
             *
             * example:
             * on_request
             */
            interactive?: "disabled" | "on_request" | "always";
            /**
             * What the root (`$`) of this use case's mappings is: the unique identifiers,
             * the entity-level and field expressions and the meter readings all read it.
             *
             * - `1.0`: the event's payload as it came. For an event pushed to the inbound
             *   API that is its parsed JSON. For a managed call's response routed here by
             *   `inbound_use_case_slug` it is the external API's JSON object or array as it
             *   came back, and anything else (XML, text, an empty body, a JSON number)
             *   wrapped as `{ "raw": <value> }`, so the shape depends on what the API
             *   answered on each call.
             * - `2.0`: always one object with the same four keys, whatever produced the
             *   event:
             *
             *   ```json
             *   {
             *     "kind": "object",
             *     "body": { "customerNumber": "C-1" },
             *     "raw": null,
             *     "original_request": null
             *   }
             *   ```
             *
             *   - `kind`: what the payload is. `object` (a JSON object, in `body`),
             *     `array` (a JSON array, in `body`), `scalar` (a JSON number, boolean or
             *     null, in `body`), `raw` (text that is not JSON, or a JSON string, in
             *     `raw`) or `empty` (no payload, or only whitespace).
             *   - `body`: the JSON value for `object`, `array` and `scalar`, otherwise
             *     `null`.
             *   - `raw`: the text for `raw`, otherwise `null`. An event sent with format
             *     `xml` is `raw`.
             *   - `original_request`: for the response of a managed call, the payload the
             *     managed call was executed with (before its `request_mapping`), the same
             *     value its `response_mapping` sees as `original_request`. `null` for
             *     every other event.
             *
             *   Typical use: match the entity the managed call was made for by its id,
             *   `"unique_ids": ["_id"]` with `_id` mapped from
             *   `original_request.<the id field>`, instead of by a value the external
             *   API may not echo back.
             *
             * Text sent with format `json` that does not parse is accepted as `raw`
             * under `2.0` (`1.0` refuses it), so a mapping should check `kind`.
             *
             * The event is not changed: monitoring and replay show the payload as it
             * arrived. Ignored in direct mode, which has no mapping. A use case with
             * `2.0` cannot drive a file import (import templates refuse it): an import
             * maps its file rows as they are.
             *
             * A managed call puts its request on the queued event only when the use
             * case it routes to is `2.0`. An event it queued while the use case was
             * still `1.0` and that is processed after the switch has no request: it is
             * read like a pushed event (its `{ "raw": ... }` payload is then `kind`
             * `object`).
             *
             * THE FIELD IS OPTIONAL AND ABSENT MEANS `1.0`. It is resolved when the
             * configuration is read and is never written into a stored configuration;
             * an explicit `"1.0"` is stored as sent. Changes take up to 5 minutes to
             * propagate (configuration cache).
             *
             * example:
             * 2.0
             */
            payload_format?: "1.0" | "2.0";
            /**
             * Array of entity configurations for this event
             */
            entities?: IntegrationEntity[];
            /**
             * Array of meter reading configurations for this event
             */
            meter_readings?: IntegrationMeterReading[];
        }
        export interface InboundMonitoringEvent {
            /**
             * Organization ID
             */
            org_id: string;
            /**
             * Unique event identifier
             */
            event_id: string;
            /**
             * Correlation ID for tracing related events
             */
            correlation_id?: string | null;
            /**
             * Integration ID
             */
            integration_id?: string | null;
            /**
             * Use case ID
             */
            use_case_id?: string | null;
            /**
             * Type of event (optional for V3 events)
             */
            event_type?: "CREATE" | "UPDATE" | "DELETE" | "TRIGGER";
            /**
             * Type of object being synced (e.g., 'contract', 'meter')
             */
            object_type: string;
            /**
             * Type of sync operation
             */
            sync_type: "entity" | "meter_reading" | "webhook" | "api_deprecation";
            /**
             * Processing status
             */
            status: "success" | "error" | "skipped" | "warning";
            /**
             * Error code (when status=error)
             */
            error_code?: string | null;
            /**
             * Error message (when status=error)
             */
            error_message?: string | null;
            /**
             * Error category (when status=error)
             */
            error_category?: "validation" | "configuration" | "downstream_api" | "timeout" | "system";
            /**
             * Processing duration in milliseconds
             */
            processing_duration_ms?: number | null;
            /**
             * When the event was received
             */
            received_at: string; // date-time
            /**
             * When processing completed
             */
            completed_at: string; // date-time
        }
        export interface InboundUseCase {
            /**
             * Unique identifier for the use case
             */
            id: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Use case type
             */
            type: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy" | "inbound";
            enabled: boolean;
            /**
             * Reason given for the update that produced the current version. Absent when the update supplied none — it is not inherited from the previous version.
             *
             */
            change_description?: string;
            /**
             * User ID recorded for the update that produced the current version. Absent when the update had no user context, e.g. an automated sync. When an app or AI agent made the update (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp when the use case was last updated
             */
            updated_at: string; // date-time
            configuration?: /* Configuration for inbound use cases (ERP to epilot) */ InboundIntegrationEventConfiguration;
        }
        export interface InboundUseCaseHistoryEntry {
            /**
             * Unique identifier for this history entry
             */
            id: string; // uuid
            /**
             * Reference to the parent use case
             */
            useCaseId: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name at this point in history
             */
            name: string;
            /**
             * Use case slug at this point in history
             */
            slug?: string;
            /**
             * Whether the use case was enabled at this point in history
             */
            enabled: boolean;
            /**
             * Description of the change that was made at this point in history
             */
            change_description?: string;
            /**
             * User ID of the user who made the change that produced this history entry. When an app or AI agent made the change (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was originally created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp of this historical snapshot (before the update)
             */
            updated_at: string; // date-time
            /**
             * ISO-8601 timestamp when this history entry was created
             */
            history_created_at: string; // date-time
            /**
             * Use case type
             */
            type: "inbound";
            configuration?: /* Configuration for inbound use cases (ERP to epilot) */ InboundIntegrationEventConfiguration;
        }
        export interface IngestExternalMonitoringEventsRequest {
            /**
             * Batch of external monitoring spans (max 100 per request).
             */
            events: [
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?,
                /**
                 * A single monitoring span produced by an external system. `correlation_id`, `level`, `use_case_slug`, `occurred_at` and `message` are all required and `level` must be one of success|error|warning|info — but these are validated PER SPAN at ingest and reported in the per-item `results[]`, so one malformed span never fails the whole batch (the fields are intentionally not marked `required`/`enum` at the schema level to preserve that partial-acceptance behavior). The client does NOT send a `code` (server-assigned from `level`), a `source` (origin is the EXTERNAL_* code prefix), or span/event ids (the external system owns its own identity and dedup).
                 *
                 */
                ExternalMonitoringSpan?
            ];
        }
        export interface IngestExternalMonitoringEventsResponse {
            /**
             * Number of spans accepted and republished onto the monitoring bus.
             */
            accepted: number;
            /**
             * Number of spans rejected in validation. See `results` for reasons.
             */
            rejected: number;
            /**
             * Per-span results; present for rejections in a mixed batch.
             */
            results?: {
                /**
                 * Zero-based index of the span in the request `events` array.
                 */
                index: number;
                status: "accepted" | "rejected";
                /**
                 * Rejection reason (present when status is rejected).
                 */
                reason?: string;
            }[];
        }
        export interface Integration {
            /**
             * Unique identifier for the integration
             */
            id: string; // uuid
            /**
             * Organization ID
             */
            orgId: string;
            /**
             * ISO-8601 timestamp when the integration was created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp when the integration was last updated
             */
            updated_at: string; // date-time
            /**
             * Integration name
             */
            name: string;
            /**
             * Optional description of the integration
             */
            description?: string;
            /**
             * List of access token IDs associated with this integration
             */
            access_token_ids?: string[];
            /**
             * List of app IDs associated with this integration
             */
            app_ids?: string[];
            /**
             * Configuration defining environment variables needed by this integration. Values are stored in the Environments API.
             */
            environment_config?: EnvironmentFieldConfig[];
            /**
             * Re-usable key/value maps (e.g. salutation codes) declared by this integration (max 50). Each map is synced to the Environments API as a non-secret variable of type `JSON` and is available in JSONata mappings as `$env.<key>`, together with the `$mapValue(map, key, default)` and `$mapKey(map, value, default)` helpers.
             *
             */
            maps?: /**
             * A flat key/value map stored as an Environments API variable of type `JSON`. Values must be strings, numbers, booleans or null; the serialised map must not exceed 32 KB.
             *
             */
            IntegrationMap[];
            settings?: /* Settings for the integration */ IntegrationSettings;
            /**
             * Type of integration. "erp" is the ERP integration with inbound/outbound use cases. "connector" is for complex proxy integrations with external APIs. "file_import" backs an import template (see /v2/import-templates). These are managed through that API and left out of the integration lists.
             *
             */
            integration_type?: "erp" | "connector" | "file_import";
            connector_config?: /* Shared configuration for connector-type integrations */ ConnectorConfig;
            /**
             * If true, integration is displayed in read-only mode in the UI to discourage changes
             */
            protected?: boolean;
            config_push?: /**
             * Config push: whether the integration's middleware takes lifecycle webhooks (`CREATE` with apiKey and signing secret, signed `UPDATE` and `DELETE`; see `bootstrapIntegrationLifecycle`), and the environments they can go to. Part of the integration's definition, the same in every org; each org picks an environment with `config_push_environment`. Absent or disabled: the Integration Hub offers no bootstrap for the integration.
             *
             */
            IntegrationConfigPush;
            /**
             * Slug of the org role the middleware's apiKey gets when the integration is bootstrapped (see `config_push`). Keep it narrow: it is what a leaked key can do.
             *
             */
            api_key_role?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The `config_push.environments` id this org's lifecycle webhooks go to (e.g. the external system's test or production instance). Org-specific: config sync between orgs keeps the target org's choice. Optional when only one environment is declared.
             *
             */
            config_push_environment?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The manifest IDs associated with this integration
             */
            _manifest?: string[];
        }
        export interface IntegrationAppMapping {
            /**
             * The integration ID this app/component is mapped to
             */
            integration_id: string; // uuid
        }
        /**
         * The configuration of an integration, as served to its middleware
         */
        export interface IntegrationConfig {
            /**
             * The organization the integration belongs to
             */
            org_id: string;
            integration_id: string; // uuid
            /**
             * The integration's lifecycle version. Increases with every lifecycle
             * event (`CREATE`, `UPDATE`, `DELETE`); a middleware drops a response
             * older than the event it handles.
             *
             */
            version: number;
            /**
             * The values of the keys in the integration's `environment_config`,
             * secrets included, by key. Keys without a value are left out.
             *
             * example:
             * {
             *   "tap.base_url": "https://example.com/api",
             *   "tap.client_secret": "…"
             * }
             */
            environment: {
                [name: string]: string;
            };
        }
        /**
         * Config push: whether the integration's middleware takes lifecycle webhooks (`CREATE` with apiKey and signing secret, signed `UPDATE` and `DELETE`; see `bootstrapIntegrationLifecycle`), and the environments they can go to. Part of the integration's definition, the same in every org; each org picks an environment with `config_push_environment`. Absent or disabled: the Integration Hub offers no bootstrap for the integration.
         *
         */
        export interface IntegrationConfigPush {
            /**
             * Whether the middleware takes lifecycle webhooks.
             */
            enabled: boolean;
            /**
             * The middleware's environments (at most 10), ids unique. Whoever can change a URL receives the apiKey on the next bootstrap to that environment.
             *
             */
            environments?: /* One environment of the integration's middleware and where its lifecycle webhooks go. */ ConfigPushEnvironment[];
        }
        export interface IntegrationConfigurationV1 {
            /**
             * Mapping specification version
             */
            version?: "1.0";
            mapping: {
                /**
                 * [v1.0] Object type mappings
                 */
                objects: {
                    [name: string]: IntegrationObjectV1;
                };
            };
        }
        export interface IntegrationConfigurationV2 {
            /**
             * Mapping specification version
             */
            version: "2.0";
            mapping: {
                /**
                 * [v2.0] Event type mappings
                 */
                events: {
                    [name: string]: /* Configuration for inbound use cases (ERP to epilot) */ InboundIntegrationEventConfiguration;
                };
            };
        }
        export interface IntegrationEditableFields {
            /**
             * Integration name
             */
            name?: string;
            /**
             * Optional description of the integration
             */
            description?: string;
            /**
             * List of access token IDs associated with this integration
             */
            access_token_ids?: string[];
            /**
             * List of app IDs associated with this integration
             */
            app_ids?: string[];
            /**
             * Configuration defining environment variables needed by this integration. Values are stored in the Environments API.
             */
            environment_config?: EnvironmentFieldConfig[];
            /**
             * Re-usable key/value maps (e.g. salutation codes) declared by this integration (max 50). Each map is synced to the Environments API as a non-secret variable of type `JSON` and is available in JSONata mappings as `$env.<key>`, together with the `$mapValue(map, key, default)` and `$mapKey(map, value, default)` helpers.
             *
             */
            maps?: /**
             * A flat key/value map stored as an Environments API variable of type `JSON`. Values must be strings, numbers, booleans or null; the serialised map must not exceed 32 KB.
             *
             */
            IntegrationMap[];
            settings?: /* Settings for the integration */ IntegrationSettings;
            /**
             * Type of integration. "erp" is the ERP integration with inbound/outbound use cases. "connector" is for complex proxy integrations with external APIs. "file_import" backs an import template (see /v2/import-templates). These are managed through that API and left out of the integration lists.
             *
             */
            integration_type?: "erp" | "connector" | "file_import";
            connector_config?: /* Shared configuration for connector-type integrations */ ConnectorConfig;
            /**
             * If true, integration is displayed in read-only mode in the UI to discourage changes
             */
            protected?: boolean;
            config_push?: /**
             * Config push: whether the integration's middleware takes lifecycle webhooks (`CREATE` with apiKey and signing secret, signed `UPDATE` and `DELETE`; see `bootstrapIntegrationLifecycle`), and the environments they can go to. Part of the integration's definition, the same in every org; each org picks an environment with `config_push_environment`. Absent or disabled: the Integration Hub offers no bootstrap for the integration.
             *
             */
            IntegrationConfigPush;
            /**
             * Slug of the org role the middleware's apiKey gets when the integration is bootstrapped (see `config_push`). Keep it narrow: it is what a leaked key can do.
             *
             */
            api_key_role?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The `config_push.environments` id this org's lifecycle webhooks go to (e.g. the external system's test or production instance). Org-specific: config sync between orgs keeps the target org's choice. Optional when only one environment is declared.
             *
             */
            config_push_environment?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The manifest IDs associated with this integration
             */
            _manifest?: string[];
        }
        export interface IntegrationEntity {
            /**
             * Target entity schema (e.g., 'contact', 'contract')
             */
            entity_schema: string;
            /**
             * Array of attribute names that uniquely identify this entity.
             * The _type hint for repeatable fields (e.g., email, phone) should be specified
             * on the corresponding field definition in the fields array.
             *
             */
            unique_ids: string[];
            /**
             * Optional JSONata expression to pre-process the event data before field mapping
             */
            jsonataExpression?: string;
            /**
             * Controls whether this entity mapping should be processed. Can be a boolean or a JSONata expression (string) that evaluates to a boolean.
             */
            enabled?: /* Controls whether this entity mapping should be processed. Can be a boolean or a JSONata expression (string) that evaluates to a boolean. */ boolean | string;
            /**
             * Operation mode for entity mapping:
             * - 'upsert': Create or update the entity (default)
             * - 'delete': Soft delete the entity (marks as deleted)
             * - 'purge': Hard delete the entity (permanent removal)
             * - 'upsert-prune-scope-purge': Upsert entities from array, then purge entities in scope that weren't upserted
             * - 'upsert-prune-scope-delete': Upsert entities from array, then soft delete entities in scope that weren't upserted
             *
             */
            mode?: "upsert" | "delete" | "purge" | "upsert-prune-scope-purge" | "upsert-prune-scope-delete";
            scope?: /**
             * Scope configuration for upsert-prune-scope modes.
             * Defines how to find entities that should be pruned if not in the upsert payload.
             * The scope is resolved against the original event payload (not individual array items).
             *
             */
            PruneScopeConfig;
            /**
             * Field mapping definitions. Required for mapped-mode entity configurations; may be
             * omitted for allowlist entries of a `direct: true` use case, where no mapping runs.
             *
             */
            fields?: IntegrationEntityField[];
            conditional?: /* Conditional Pricing extras for this target, used when it writes a conditional entity (a Product, Price or Coupon carrying context-dependent variants). The conditions themselves are declared on the entity schema, not here. */ IntegrationEntityConditional;
            sharing?: /* Keeps the mapped entity's sharing with partner organizations in sync. After the entity is written, it is shared with every listed partner whose `enabled` is true and unshared from every listed partner whose `enabled` is false. Changes are computed against the entity's current `_acl`, so a repeated event with the same outcome makes no sharing call. Each partner org needs an existing partnership; partners without one are skipped and reported as `SHARING_PARTNER_NOT_CONNECTED`. Partner orgs are listed in `partners`, found at runtime through `partner_lookups`, or both; at least one of the two is required. */ IntegrationEntitySharing;
        }
        /**
         * Conditional Pricing extras for this target, used when it writes a conditional entity (a Product, Price or Coupon carrying context-dependent variants). The conditions themselves are declared on the entity schema, not here.
         */
        export interface IntegrationEntityConditional {
            /**
             * Array attributes built from the rows of one variant-version. Exactly one is supported; the array is the shape for later, not a capability claim.
             */
            from_rows: [
                /* Build one array attribute from the rows of one variant-version, ordered by a column. A commodity file carries one row per consumption band, while a variant-version holds exactly one `tiers` array. */ IntegrationEntityFromRows
            ];
        }
        export interface IntegrationEntityField {
            /**
             * Target attribute name
             */
            attribute: string;
            /**
             * Source field name or JSONPath expression (if starts with $)
             */
            field?: string;
            /**
             * JSONata expression for transformation
             */
            jsonataExpression?: string;
            /**
             * Constant value to assign (any type)
             */
            constant?: any;
            _type?: /**
             * Type hint for repeatable fields that require special search handling.
             * These fields are stored as arrays of objects (e.g., email: [{ email: "value" }]).
             *
             */
            RepeatableFieldType;
            /**
             * Controls whether this field mapping should be processed. Can be a boolean or a JSONata expression (string) that evaluates to a boolean. Defaults to true if omitted.
             */
            enabled?: /* Controls whether this field mapping should be processed. Can be a boolean or a JSONata expression (string) that evaluates to a boolean. Defaults to true if omitted. */ boolean | string;
            /**
             * When true, every `<name>_ref` object in the field's value —
             * `{ "unique_ids": { "<attribute>": "<value>" }, "entity_schema"?: "<schema>" }` — is looked up
             * by its unique ids and replaced with `<name>_id` before the entity is written. The schema
             * defaults to `<name>`. A ref matching no entity, or more than one, fails the update; the
             * referenced entity is never created. Applies to `field`, `jsonataExpression` and `constant` values.
             *
             */
            resolve_refs?: boolean;
            relations?: RelationConfig;
            relation_refs?: /**
             * Configuration for relation references ($relation_ref).
             * Relation references link to a specific item within a repeatable attribute on a related entity.
             * Common use case: referencing a specific address within a contact's address list.
             *
             */
            RelationRefsConfig;
            file_proxy_url?: /**
             * Auto-constructs a file proxy download URL. orgId and integrationId are injected from context. Exactly one of use_case_id or use_case_slug must be provided. Using use_case_slug is recommended as it is portable across environments.
             *
             */
            FileProxyUrlConfig;
            portal_ref?: /**
             * Resolves to a property of one of the calling organization's epilot portal configurations at runtime, replacing hard-coded environment-specific portal UUIDs in inbound mappings. Matched portals are sorted ascending by `(_created_at, portal_id)`; portals without `_created_at` sort first (treated as oldest). When `select: "single"` matches more than one portal, the resolver still returns the oldest match and emits a `PORTAL_REF_AMBIGUOUS` warning.
             *
             */
            PortalRefConfig;
            env_var_ref?: /**
             * Resolves to an org-scoped environment variable from the epilot environments-api service at runtime, replacing hard-coded environment-specific values (URLs, prefixes, identifiers) in inbound mappings. Secrets (`SecretString` values) are never exposed; the runtime treats both "missing key" and "secret-typed key" as identical `undefined` outcomes (no info disclosure via error code). For secret-resolving contexts (e.g. authorization headers in managed-call or file-proxy step configurations), use the templated `{{ env.<key> }}` syntax instead — that mechanism does decrypt secrets.
             *
             */
            EnvVarRefConfig;
        }
        /**
         * Build one array attribute from the rows of one variant-version, ordered by a column. A commodity file carries one row per consumption band, while a variant-version holds exactly one `tiers` array.
         */
        export interface IntegrationEntityFromRows {
            /**
             * The array attribute built from the rows, e.g. `tiers`.
             */
            attribute: string;
            /**
             * Orders the group's rows. Coerced to a number, so `10000` sorts after `5000` rather than before it as strings.
             */
            sort_by: /* Orders the group's rows. Coerced to a number, so `10000` sorts after `5000` rather than before it as strings. */ {
                /**
                 * Source column name, or a JSONPath expression when it starts with $
                 */
                field: string;
            } | {
                /**
                 * Constant value, of any type
                 */
                constant: any;
            } | {
                /**
                 * JSONata expression evaluated against the row
                 */
                jsonataExpression: string;
            };
            /**
             * Attribute name to field value, shaping one array item from one row. `jsonataExpression` is often needed here: German ERP exports carry decimal commas (`31,25`) that `Number()` cannot parse.
             */
            item: {
                [name: string]: /* One mapped value. Exactly one of field, constant or jsonataExpression must be set — the same three forms `IntegrationEntityField` accepts. */ MappedFieldValue;
            };
        }
        /**
         * Keeps the mapped entity's sharing with partner organizations in sync. After the entity is written, it is shared with every listed partner whose `enabled` is true and unshared from every listed partner whose `enabled` is false. Changes are computed against the entity's current `_acl`, so a repeated event with the same outcome makes no sharing call. Each partner org needs an existing partnership; partners without one are skipped and reported as `SHARING_PARTNER_NOT_CONNECTED`. Partner orgs are listed in `partners`, found at runtime through `partner_lookups`, or both; at least one of the two is required.
         */
        export interface IntegrationEntitySharing {
            partners?: [
                IntegrationEntitySharingPartner,
                ...IntegrationEntitySharingPartner[]
            ];
            partner_lookups?: [
                /* Finds the partner org at runtime: the entity matched by `unique_ids` holds the partner org id in `partner_org_id_attribute`. Partner orgs created later are shared with without a mapping change. An item whose `unique_ids` evaluate to nothing has no partner and is skipped. No match, or a match without a partner org id yet, leaves the sharing unchanged and is reported as `SHARING_PARTNER_NOT_PROVISIONED`. */ IntegrationEntitySharingPartnerLookup,
                .../* Finds the partner org at runtime: the entity matched by `unique_ids` holds the partner org id in `partner_org_id_attribute`. Partner orgs created later are shared with without a mapping change. An item whose `unique_ids` evaluate to nothing has no partner and is skipped. No match, or a match without a partner org id yet, leaves the sharing unchanged and is reported as `SHARING_PARTNER_NOT_PROVISIONED`. */ IntegrationEntitySharingPartnerLookup[]
            ];
            /**
             * When true, the entity is unshared from every partner org that this config does not enable, including shares made elsewhere (e.g. by hand in epilot). Use it when the payload decides the one partner an entity belongs to, so the entity follows when that partner changes.
             */
            exclusive?: boolean;
        }
        export interface IntegrationEntitySharingPartner {
            /**
             * The partner organization to keep the entity's sharing in sync with.
             * example:
             * 739224
             */
            partner_org_id: string;
            /**
             * Whether the entity should be shared with this partner. A boolean, or a JSONata expression evaluated against the mapped payload item (the same input as field-level `enabled`). Defaults to true. When false, the entity is unshared from the partner.
             * example:
             * salesPartner.number = 'SP-1001'
             */
            enabled?: /**
             * Whether the entity should be shared with this partner. A boolean, or a JSONata expression evaluated against the mapped payload item (the same input as field-level `enabled`). Defaults to true. When false, the entity is unshared from the partner.
             * example:
             * salesPartner.number = 'SP-1001'
             */
            boolean | string;
        }
        /**
         * Finds the partner org at runtime: the entity matched by `unique_ids` holds the partner org id in `partner_org_id_attribute`. Partner orgs created later are shared with without a mapping change. An item whose `unique_ids` evaluate to nothing has no partner and is skipped. No match, or a match without a partner org id yet, leaves the sharing unchanged and is reported as `SHARING_PARTNER_NOT_PROVISIONED`.
         */
        export interface IntegrationEntitySharingPartnerLookup {
            /**
             * Schema of the entity that holds the partner org id.
             */
            schema?: string;
            /**
             * How to find that entity from the payload item, like a relation's `unique_ids`.
             * example:
             * [
             *   {
             *     "attribute": "sales_partner_number",
             *     "field": "salesPartner.number"
             *   }
             * ]
             */
            unique_ids: [
                RelationUniqueIdField,
                ...RelationUniqueIdField[]
            ];
            /**
             * Attribute of the matched entity that holds the partner org id.
             */
            partner_org_id_attribute?: string;
            /**
             * Whether the entity should be shared with the found partner. A boolean, or a JSONata expression evaluated against the mapped payload item. Defaults to true. When false, the entity is unshared from the found partner.
             */
            enabled?: /* Whether the entity should be shared with the found partner. A boolean, or a JSONata expression evaluated against the mapped payload item. Defaults to true. When false, the entity is unshared from the found partner. */ boolean | string;
        }
        export interface IntegrationFieldV1 {
            /**
             * Target entity slug
             */
            entity: string;
            /**
             * Target attribute name
             */
            attribute: string;
            /**
             * Source field name (mutually exclusive with jsonataExpression)
             */
            field?: string;
            /**
             * JSONata expression for transformation (mutually exclusive with field)
             */
            jsonataExpression?: string;
        }
        /**
         * The bootstrap status of an integration's middleware
         */
        export interface IntegrationLifecycle {
            /**
             * Whether lifecycle webhooks are enabled: the integration's `config_push` is enabled, and so is the org (rollout feature flag).
             *
             */
            enabled: boolean;
            /**
             * Whether the org has lifecycle webhooks (rollout feature flag), whatever the integration's `config_push` says. Clients show the config push settings only when it is true.
             *
             */
            feature_enabled: boolean;
            /**
             * Whether an apiKey and a signing secret were issued.
             */
            bootstrapped: boolean;
            /**
             * The current lifecycle version.
             */
            version: number;
            /**
             * The environment the next bootstrap goes to (`config_push_environment`, or the only declared one). Absent when none is picked or the pick names no declared environment.
             *
             */
            environment?: {
                /**
                 * Stable key, e.g. `preprod` or `prod`; sent with `CREATE`.
                 */
                id: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
                /**
                 * Display name, e.g. "TAP PreProd".
                 */
                name: string;
                /**
                 * Where lifecycle webhooks go; https, a public address.
                 */
                webhook_url: string; // uri
            };
            /**
             * Where the middleware was bootstrapped to; `UPDATE` and `DELETE` go there until the next bootstrap. Differs from `environment`: bootstrap again to switch.
             *
             */
            bootstrapped_target?: {
                /**
                 * The `config_push.environments` id.
                 */
                environment: string;
                webhook_url: string; // uri
            };
            last_delivery?: /* One lifecycle webhook delivery, without its body */ IntegrationLifecycleDelivery;
        }
        /**
         * One lifecycle webhook delivery, without its body
         */
        export interface IntegrationLifecycleDelivery {
            action: "CREATE" | "UPDATE" | "DELETE";
            version: number;
            /**
             * The middleware's HTTP status; 0 when no answer arrived (timeout, connection error).
             */
            status_code: number;
            /**
             * The middleware's answer (or the transport error), truncated to 2000 characters.
             */
            response: string;
            delivered_at: string; // date-time
        }
        /**
         * A flat key/value map stored as an Environments API variable of type `JSON`. Values must be strings, numbers, booleans or null; the serialised map must not exceed 32 KB.
         *
         */
        export interface IntegrationMap {
            /**
             * Environment variable key the map is synced to (`$env.<key>` in JSONata).
             */
            key: string; // ^[a-z0-9][a-z0-9_.\-]{0,127}$
            /**
             * Display label for the map in the UI
             */
            label: string;
            /**
             * Help text shown for the map
             */
            description?: string;
            /**
             * The map itself, e.g. `{"Mr.": 1, "Ms. / Mrs.": 2}`
             */
            value: {
                [name: string]: any;
            };
        }
        export interface IntegrationMeterReading {
            /**
             * Optional JSONata expression to extract meter reading items from the event data.
             * If not provided, the entire payload is used as the reading data.
             * Useful when you need to extract an array of readings from a nested structure (e.g., "$.readings").
             *
             */
            jsonataExpression?: string;
            /**
             * Strategy for matching incoming readings against existing readings.
             * - 'external_id': Match readings by external_id attribute (default behavior)
             * - 'strict-date': Match by meter_id + counter_id + direction + date (German timezone).
             *   Useful when readings originate from ECP and are echoed back by the ERP with truncated timestamps.
             *
             */
            reading_matching?: "external_id" | "strict-date";
            /**
             * Operation mode for meter reading mapping:
             * - 'upsert': Create or update meter readings (default)
             * - 'delete': Delete the meter reading
             * - 'upsert-prune-scope': Upsert readings from array, then delete all other readings for the same meter+counter that weren't upserted
             *
             */
            mode?: "upsert" | "delete" | "upsert-prune-scope";
            scope?: /**
             * Scope configuration for meter reading upsert-prune-scope mode.
             * The scope is all readings for the same meter + counter.
             *
             */
            MeterReadingPruneScopeConfig;
            meter: MeterUniqueIdsConfig;
            meter_counter?: MeterUniqueIdsConfig;
            /**
             * Field mapping definitions for meter reading attributes
             */
            fields: IntegrationEntityField[];
        }
        /**
         * Integration monitoring notification configuration. Rides Integration.settings.notifications (camelCase) and surfaces on both v1 and v2 GET/PUT. Unknown keys are stripped server-side to stay forward-compatible with deferred (V2) rule types.
         */
        export interface IntegrationNotificationConfig {
            /**
             * Master switch for this integration's notifications.
             */
            enabled: boolean;
            /**
             * epilot user ids notified for this integration. Same-org membership and per-user notification preferences are enforced at send time (Phases 3–5), not at config-write time.
             */
            recipients: /* A configured recipient. Only the epilot user_id is stored. */ NotificationRecipient[];
            defaultChannels: /* Delivery channel toggles. New channels added in svc-notification-api inherit here. */ NotificationChannelSet;
            /**
             * Integration-level use-case include-filter; absent/empty means all use cases.
             */
            monitoredUseCases?: string[];
            /**
             * Integration-level code scope; absent/empty resolves to ['_error_']. Accepts concrete monitoring error codes or group sentinels (_error_, _warning_, _success_, _info_, _any_, _parent_).
             */
            monitoredCodes?: string[];
            /**
             * Enabled triggers and their params. A type MAY repeat; capped at 20 rules (enforced at the write boundary).
             */
            rules: /* A single notification rule. Only the params relevant to a given type are set. The id is optional on write: the server mints a ULID when omitted and preserves a supplied id verbatim (a stable id keeps a rule's AlertState across config saves). */ NotificationRule[];
            digest: /* Digest schedule and content configuration. */ NotificationDigestConfig;
            /**
             * ISO instant; snooze all non-digest alerts until this time. `null` means not muted.
             */
            muteUntil?: string | null; // date-time
        }
        export interface IntegrationObjectV1 {
            /**
             * Mapping of entity types to their unique identifier field mappings
             */
            unique_ids: {
                [name: string]: string[] | {
                    [name: string]: string;
                };
            };
            /**
             * Field mapping definitions
             */
            fields: IntegrationFieldV1[];
        }
        /**
         * Settings for the integration
         */
        export interface IntegrationSettings {
            autoRefresh?: /* Auto-refresh settings for keeping integration data fresh */ AutoRefreshSettings;
            notifications?: /* Integration monitoring notification configuration. Rides Integration.settings.notifications (camelCase) and surfaces on both v1 and v2 GET/PUT. Unknown keys are stripped server-side to stay forward-compatible with deferred (V2) rule types. */ IntegrationNotificationConfig;
        }
        /**
         * Integration with embedded use cases for atomic CRUD operations
         */
        export interface IntegrationWithUseCases {
            /**
             * Unique identifier for the integration
             */
            id: string; // uuid
            /**
             * Organization ID
             */
            orgId: string;
            /**
             * ISO-8601 timestamp when the integration was created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp when the integration was last updated
             */
            updated_at: string; // date-time
            /**
             * Integration name
             */
            name: string;
            /**
             * Optional description of the integration
             */
            description?: string;
            /**
             * List of access token IDs associated with this integration
             */
            access_token_ids?: string[];
            /**
             * List of app IDs associated with this integration
             */
            app_ids?: string[];
            /**
             * Configuration defining environment variables needed by this integration. Values are stored in the Environments API.
             */
            environment_config?: EnvironmentFieldConfig[];
            /**
             * Re-usable key/value maps (e.g. salutation codes) declared by this integration (max 50). Each map is synced to the Environments API as a non-secret variable of type `JSON` and is available in JSONata mappings as `$env.<key>`, together with the `$mapValue(map, key, default)` and `$mapKey(map, value, default)` helpers.
             *
             */
            maps?: /**
             * A flat key/value map stored as an Environments API variable of type `JSON`. Values must be strings, numbers, booleans or null; the serialised map must not exceed 32 KB.
             *
             */
            IntegrationMap[];
            settings?: /* Settings for the integration */ IntegrationSettings;
            /**
             * Type of integration. "erp" is the ERP integration with inbound/outbound use cases. "connector" is for complex proxy integrations with external APIs. "file_import" backs an import template (see /v2/import-templates). These are managed through that API and left out of the integration lists.
             *
             */
            integration_type?: "erp" | "connector" | "file_import";
            connector_config?: /* Shared configuration for connector-type integrations */ ConnectorConfig;
            /**
             * If true, integration is displayed in read-only mode in the UI to discourage changes
             */
            protected?: boolean;
            config_push?: /**
             * Config push: whether the integration's middleware takes lifecycle webhooks (`CREATE` with apiKey and signing secret, signed `UPDATE` and `DELETE`; see `bootstrapIntegrationLifecycle`), and the environments they can go to. Part of the integration's definition, the same in every org; each org picks an environment with `config_push_environment`. Absent or disabled: the Integration Hub offers no bootstrap for the integration.
             *
             */
            IntegrationConfigPush;
            /**
             * Slug of the org role the middleware's apiKey gets when the integration is bootstrapped (see `config_push`). Keep it narrow: it is what a leaked key can do.
             *
             */
            api_key_role?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The `config_push.environments` id this org's lifecycle webhooks go to (e.g. the external system's test or production instance). Org-specific: config sync between orgs keeps the target org's choice. Optional when only one environment is declared.
             *
             */
            config_push_environment?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The manifest IDs associated with this integration
             */
            _manifest?: string[];
            /**
             * All use cases belonging to this integration
             */
            use_cases: UseCase[];
        }
        /**
         * Where an integration's middleware was bootstrapped to.
         */
        export interface LifecycleTarget {
            /**
             * The `config_push.environments` id.
             */
            environment: string;
            webhook_url: string; // uri
        }
        /**
         * Authentication configuration for managed call requests
         */
        export interface ManagedCallAuth {
            /**
             * Authentication type
             */
            type?: "oauth2_client_credentials" | "api_key" | "bearer";
            /**
             * OAuth2 token URL. Can be plain text or {{env.key}} reference.
             */
            token_url?: string;
            /**
             * OAuth2 client ID. Can be plain text or {{env.key}} reference.
             */
            client_id?: string;
            /**
             * OAuth2 client secret. Must be an {{env.key}} reference (secret).
             */
            client_secret?: string;
            /**
             * OAuth2 scope
             */
            scope?: string;
            /**
             * OAuth2 audience parameter (e.g. for Auth0, Azure AD). Can be plain text or {{env.key}} reference.
             */
            audience?: string;
            /**
             * OAuth2 resource parameter (e.g. for Azure AD). Can be plain text or {{env.key}} reference.
             */
            resource?: string;
            /**
             * Additional key-value pairs for the OAuth2 token request body. Values can be {{env.key}} references.
             */
            body_params?: {
                [name: string]: string;
            };
            /**
             * Additional headers for the OAuth2 token request. Values can be {{env.key}} references.
             */
            headers?: {
                [name: string]: string;
            };
            /**
             * Additional query parameters for the OAuth2 token URL. Values can be {{env.key}} references.
             */
            query_params?: {
                [name: string]: string;
            };
            /**
             * Header name for API key auth (default X-API-Key)
             */
            api_key_header?: string;
            /**
             * API key value. Must be an {{env.key}} reference (secret).
             */
            api_key?: string;
            /**
             * Bearer token value. Must be an {{env.key}} reference (secret).
             */
            token?: string;
        }
        export interface ManagedCallErrorResponse {
            error: {
                /**
                 * Error code (e.g., EXTERNAL_API_ERROR, SSRF_BLOCKED, MANAGED_CALL_EXECUTION_ERROR)
                 */
                code: string;
                /**
                 * Human-readable error message
                 */
                message: string;
                /**
                 * Additional error details (e.g., status code and body for external API errors)
                 */
                details?: {
                    [name: string]: any;
                };
            };
        }
        export interface ManagedCallExecuteRequest {
            /**
             * Integration ID
             */
            integration_id: string; // uuid
            /**
             * Request payload for the managed call operation
             */
            payload?: {
                [name: string]: any;
            };
            /**
             * Correlation ID for tracing related events (auto-generated if not provided)
             */
            correlation_id?: string;
        }
        /**
         * The response from a managed call execution.
         * On success, returns the JSONata-mapped response data directly (no wrapper).
         * The shape is entirely defined by your response_mapping JSONata expression.
         * If no response_mapping is configured, returns the raw external API response.
         * Check the X-Inbound-Event-Id header for inbound pipeline tracking when inbound routing is configured.
         *
         */
        export interface ManagedCallExecuteResponse {
            [name: string]: any;
        }
        /**
         * HTTP operation configuration for managed calls
         */
        export interface ManagedCallOperation {
            method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
            /**
             * URL path template with {{variable}} interpolation
             */
            path: string;
            /**
             * Custom HTTP headers for the request. Values support {{variable}} interpolation from the request payload and {{env.VAR}} references for environment variables.
             */
            headers?: {
                [name: string]: string;
            };
            /**
             * Query parameters for the request. Values support {{variable}} interpolation from the request payload.
             */
            query_params?: {
                [name: string]: string;
            };
        }
        /**
         * Configuration for managed_call use cases. Defines a single API operation with JSONata mapping.
         */
        export interface ManagedCallOperationConfig {
            operation: /* HTTP operation configuration for managed calls */ ManagedCallOperation;
            /**
             * JSONata expression for outbound body transformation
             */
            request_mapping?: string;
            /**
             * JSONata expression for inbound response transformation
             */
            response_mapping?: string;
            /**
             * Slug of the inbound use case to route responses to for async entity processing.
             * When set, the managed call response is queued to the inbound pipeline and processed
             * using the referenced inbound use case's mapping configuration.
             *
             * What that mapping reads is set by the inbound use case's `payload_format`. With
             * `2.0` it gets the response as `body` or `raw` with its `kind`, and the request
             * this call was executed with as `original_request`, so it can update the entity
             * the call was made for even when the response does not name it.
             *
             */
            inbound_use_case_slug?: string;
        }
        export interface ManagedCallUseCase {
            /**
             * Unique identifier for the use case
             */
            id: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Use case type for managed API calls
             */
            type: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy" | "managed_call";
            enabled: boolean;
            /**
             * Reason given for the update that produced the current version. Absent when the update supplied none — it is not inherited from the previous version.
             *
             */
            change_description?: string;
            /**
             * User ID recorded for the update that produced the current version. Absent when the update had no user context, e.g. an automated sync. When an app or AI agent made the update (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp when the use case was last updated
             */
            updated_at: string; // date-time
            configuration?: /* Configuration for managed_call use cases. Defines a single API operation with JSONata mapping. */ ManagedCallOperationConfig;
            type_annotations?: /* Developer-provided type annotations for a use case's request and response fields */ TypeAnnotations;
            /**
             * Whether types have been generated for this use case
             */
            types_locked?: boolean;
        }
        export interface ManagedCallUseCaseHistoryEntry {
            /**
             * Unique identifier for this history entry
             */
            id: string; // uuid
            /**
             * Reference to the parent use case
             */
            useCaseId: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name at this point in history
             */
            name: string;
            /**
             * Use case slug at this point in history
             */
            slug?: string;
            /**
             * Whether the use case was enabled at this point in history
             */
            enabled: boolean;
            /**
             * Description of the change that was made at this point in history
             */
            change_description?: string;
            /**
             * User ID of the user who made the change that produced this history entry. When an app or AI agent made the change (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was originally created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp of this historical snapshot (before the update)
             */
            updated_at: string; // date-time
            /**
             * ISO-8601 timestamp when this history entry was created
             */
            history_created_at: string; // date-time
            /**
             * Use case type for managed API calls
             */
            type: "managed_call";
            configuration?: /* Configuration for managed_call use cases. Defines a single API operation with JSONata mapping. */ ManagedCallOperationConfig;
            type_annotations?: /* Developer-provided type annotations for a use case's request and response fields */ TypeAnnotations;
            /**
             * Whether types have been generated for this use case
             */
            types_locked?: boolean;
        }
        /**
         * One mapped value. Exactly one of field, constant or jsonataExpression must be set — the same three forms `IntegrationEntityField` accepts.
         */
        export type MappedFieldValue = /* One mapped value. Exactly one of field, constant or jsonataExpression must be set — the same three forms `IntegrationEntityField` accepts. */ {
            /**
             * Source column name, or a JSONPath expression when it starts with $
             */
            field: string;
        } | {
            /**
             * Constant value, of any type
             */
            constant: any;
        } | {
            /**
             * JSONata expression evaluated against the row
             */
            jsonataExpression: string;
        };
        export interface MappingSimulationRequest {
            mapping_configuration: IntegrationConfigurationV1 | IntegrationConfigurationV2;
            /**
             * Type of the object/event being mapped.
             * For v1.0: must match a key in mapping_configuration.mapping.objects
             * For v2.0: must match a key in mapping_configuration.mapping.events
             *
             */
            object_type: string;
            /**
             * Format of the payload data
             */
            format: "json" | "xml";
            /**
             * The object data payload - can be either a serialized string or a direct JSON object
             */
            payload: /* The object data payload - can be either a serialized string or a direct JSON object */ string | {
                [name: string]: any;
            };
        }
        export interface MappingSimulationResponse {
            entity_updates: EntityUpdate[];
            meter_readings_updates?: MeterReadingUpdate[];
            /**
             * Resolved prune scopes produced by entity mappings using `upsert-prune-scope-purge` / `upsert-prune-scope-delete`. Each entry describes the entities that would be deleted at runtime because they exist in scope but were not part of this payload.
             */
            prune_scope_updates?: /* A resolved entity prune scope. At runtime, entities of `entity_slug` found within `scope` whose unique identifiers are not listed in `keep_unique_ids` are removed using `deletion_mode`. */ EntityPruneScopeUpdate[];
            /**
             * Resolved prune scopes produced by meter reading mappings using `upsert-prune-scope`. Each entry describes the readings that would be deleted at runtime for a meter (+ counter) because they were not part of this payload.
             */
            meter_readings_prune_scope_updates?: /* A resolved meter reading prune scope. At runtime, readings of the given meter (+ counter) whose external ids are not listed in `keep_external_ids` are deleted. */ MeterReadingPruneScopeUpdate[];
            /**
             * Validation warnings about the configuration (e.g., unique_ids referencing non-indexed fields)
             */
            warnings?: MappingSimulationWarning[];
        }
        /**
         * Request for v2 mapping simulation. Uses the same configuration format stored in integration use case resources,
         * making it easier to test configurations before saving them.
         *
         */
        export interface MappingSimulationV2Request {
            event_configuration: /* Configuration for inbound use cases (ERP to epilot) */ InboundIntegrationEventConfiguration;
            /**
             * Format of the payload data
             */
            format: "json" | "xml";
            /**
             * The event data payload - can be either a serialized string or a direct JSON object
             */
            payload: /* The event data payload - can be either a serialized string or a direct JSON object */ string | {
                [name: string]: any;
            };
            /**
             * The managed call request the simulated payload answers. With
             * `event_configuration.payload_format` `2.0` it is the envelope's
             * `original_request`, so the response of a managed call can be simulated.
             * Ignored by payload format `1.0`.
             *
             */
            original_request?: {
                [name: string]: any;
            };
        }
        export interface MappingSimulationWarning {
            /**
             * The entity schema slug where the issue was found
             */
            entity_schema: string;
            /**
             * The field name that caused the warning
             */
            field: string;
            /**
             * Description of the validation issue
             */
            message: string;
        }
        /**
         * Scope configuration for meter reading upsert-prune-scope mode.
         * The scope is all readings for the same meter + counter.
         *
         */
        export interface MeterReadingPruneScopeConfig {
            /**
             * Optional source filter. When set, only readings with this source
             * are eligible for pruning (e.g., 'ERP' to only prune ERP-synced readings).
             *
             */
            source?: string;
        }
        /**
         * A resolved meter reading prune scope. At runtime, readings of the given meter (+ counter) whose external ids are not listed in `keep_external_ids` are deleted.
         */
        export interface MeterReadingPruneScopeUpdate {
            meter: {
                /**
                 * Unique identifiers for the meter
                 */
                $entity_unique_ids: {
                    [name: string]: any;
                };
            };
            meter_counter?: {
                /**
                 * Unique identifiers for the meter counter
                 */
                $entity_unique_ids?: {
                    [name: string]: any;
                };
            };
            /**
             * External ids of the readings present in this payload. All other readings in scope would be deleted. An empty array means every reading in scope would be deleted.
             */
            keep_external_ids: string[];
            /**
             * When set, only readings with this source are eligible for pruning (e.g. `ERP`)
             */
            source?: string;
        }
        export interface MeterReadingUpdate {
            meter: {
                /**
                 * Unique identifiers for the meter
                 */
                $entity_unique_ids: {
                    [name: string]: any;
                };
            };
            meter_counter?: {
                /**
                 * Unique identifiers for the meter counter
                 */
                $entity_unique_ids?: {
                    [name: string]: any;
                };
            };
            /**
             * Meter reading attributes. Required: external_id, timestamp, source, value. `timestamp` must be ISO 8601 — either `YYYY-MM-DD` or `YYYY-MM-DDTHH:mm:ss` (with optional fractional seconds and optional `Z` / `±HH:mm` timezone offset); non-ISO formats (e.g. `DD.MM.YYYY` or epoch numbers) are rejected and must be converted upstream via a `jsonataExpression` (e.g. `$fromMillis(...)`). Date-only values are normalized to midnight UTC and offset-less date-times are anchored to UTC before being forwarded to the metering API. `source` must be one of: ECP, ERP, 360, journey-submission. `reason` (optional) must be one of: regular, irregular, last, first, meter_change, contract_change, meter_adjustment (or empty/null).
             */
            attributes: {
                [name: string]: any;
            };
            /**
             * Effective operation mode applied to this reading at runtime. `upsert-prune-scope` configurations report `upsert` here — their destructive part is reported separately in `meter_readings_prune_scope_updates`.
             */
            mode: "upsert" | "delete";
        }
        export interface MeterUniqueIdsConfig {
            /**
             * Array of unique identifier field mappings
             */
            unique_ids: [
                RelationUniqueIdField,
                ...RelationUniqueIdField[]
            ];
        }
        /**
         * The monitoring code taxonomy — every code the Integration Toolkit itself emits,
         * with a fixed level (see the published code reference at
         * https://docs.epilot.io/docs/integrations/integration-toolkit/monitoring/codes).
         *
         * This schema exists so consumers can import the union as a type. It never
         * constrains a field on its own: alongside these, the secure proxy emits an
         * unbounded `HTTP_{status}` family for an upstream refusal, so constraining a
         * code field to this enum would reject a legitimate value. `MonitoringEventV2.code`
         * references it only as one `anyOf` branch next to a plain string, which types the
         * field with the taxonomy without narrowing it; the query filter stays a plain
         * string.
         *
         * Kept in lock-step with the `MonitoringErrorCode` taxonomy in erp-utils by
         * `monitoring-code-enum.test.ts`, which fails if the two diverge.
         *
         */
        export type MonitoringCode = "ACK_CONFIRMED" | "ACK_PENDING" | "ACK_TIMEOUT" | "ATTACHMENT_NOT_FOUND" | "ATTRIBUTE_TYPE_MISMATCH" | "CONDITIONAL_VARIANTS_WRITTEN" | "CONDITIONAL_VARIANT_WRITE_FAILED" | "CONDITIONAL_VARIANT_WRITE_WARNING" | "CORRELATION_CLOSED_EMPTY" | "CORRELATION_CLOSED_INCOMPLETE" | "CORRELATION_CLOSE_IGNORED" | "CORRELATION_COMPLETED" | "CORRELATION_EVENT_LIMIT_EXCEEDED" | "CORRELATION_ID_MISSING" | "CORRELATION_LATE_EVENT" | "CORRELATION_REQUIREMENT_FAILED" | "CORRELATION_WAIT_REJECTED" | "CORRELATION_WAIT_TIMEOUT" | "DEPRECATED_ENDPOINT" | "DIRECT_ENTITY_NOT_ALLOWED" | "DIRECT_PAYLOAD_INVALID" | "DIRECT_VERSION_UNSUPPORTED" | "DUPLICATE_EVENT" | "ENTITY_CREATED" | "ENTITY_DELETED" | "ENTITY_NO_OP" | "ENTITY_REFERENCE_NOT_FOUND" | "ENTITY_UPDATED" | "ENV_VAR_REF_JSONATA_FAILED" | "ENV_VAR_REF_LOOKUP_FAILED" | "ENV_VAR_REF_NOT_FOUND" | "EVENT_NOT_CONFIGURED" | "EVENT_TOO_WIDE" | "EXTERNAL_API_ERROR" | "EXTERNAL_ERROR" | "EXTERNAL_INFO" | "EXTERNAL_SUCCESS" | "EXTERNAL_WARNING" | "FAN_OUT_EMPTY" | "FAN_OUT_INVALID_RESULT" | "FILE_EXTRACTION_FAILED" | "FILE_FETCH_FAILED" | "FILE_PROXY_OK" | "FILE_PROXY_UPLOADED" | "FILE_PROXY_UPLOAD_ENQUEUED" | "FILE_PROXY_UPLOAD_FAILED" | "FILE_PROXY_UPLOAD_RETRYING" | "FILE_TOO_LARGE" | "INTEGRATION_NOT_FOUND" | "INTERACTIVE_CROSS_LANE_WRITE" | "INTERACTIVE_NOT_ALLOWED" | "INTERACTIVE_RATE_LIMITED" | "INVALID_METER_READING_ATTRIBUTES" | "LOOKUP_UNMAPPED" | "MALFORMED_PAYLOAD" | "MAPPING_EXPRESSION_FAILED" | "METERING_API_ERROR" | "METER_READING_DELETED" | "METER_READING_GROUP_FAILED" | "METER_READING_GROUP_RETRYING" | "METER_READING_UPSERTED" | "MISSING_METER_COUNTER_UNIQUE_IDS" | "MISSING_METER_UNIQUE_IDS" | "MISSING_REQUIRED_PARAM" | "MISSING_UNIQUE_IDENTIFIERS" | "MSG_ACKED" | "MSG_DEAD_LETTERED" | "MSG_ENQUEUED" | "MSG_EXPIRED_UNPOLLED" | "MSG_HEAD_BLOCKED" | "MSG_LATE_ARRIVAL" | "OAUTH2_TOKEN_FAILURE" | "ORG_DROPPED" | "PAYLOAD_TOO_LARGE" | "PORTAL_REF_AMBIGUOUS" | "PORTAL_REF_JSONATA_FAILED" | "PORTAL_REF_LOOKUP_FAILED" | "PORTAL_REF_NO_MATCH" | "PROCESSING_STATE_LIMIT" | "PRUNE_SCOPE_COMPLETED" | "PRUNE_SCOPE_PARTIAL_FAILURE" | "RECURSION_DEPTH_EXCEEDED" | "RELATION_MISSING_UNIQUE_IDS" | "RELATION_REF_ITEM_NOT_FOUND" | "RELATION_REF_VALUE_UNDEFINED" | "REQUIRED_PARAM_MISSING" | "SANDBOX_LANE" | "SECURE_PROXY_DISABLED" | "SECURE_PROXY_DOMAIN_BLOCKED" | "SECURE_PROXY_DOMAIN_NOT_ALLOWED" | "SECURE_PROXY_ERROR" | "SECURE_PROXY_INVALID_CONFIG" | "SECURE_PROXY_INVALID_TYPE" | "SECURE_PROXY_INVALID_URL" | "SECURE_PROXY_IP_BLOCKED" | "SECURE_PROXY_IP_NOT_ALLOWED" | "SECURE_PROXY_NOT_FOUND" | "SECURE_PROXY_OK" | "SECURE_PROXY_UNAVAILABLE" | "SHARING_FAILED" | "SHARING_PARTNER_NOT_CONNECTED" | "SHARING_PARTNER_NOT_PROVISIONED" | "SHARING_REJECTED" | "SIGNATURE_VERIFICATION_FAILED" | "SIGNATURE_VERIFICATION_UNAVAILABLE" | "SOFT_DELETED_ENTITY_MATCHED" | "STEP_DISABLED" | "TIMEOUT" | "UNIQUE_ID_LOOKUP_UNRESOLVABLE" | "UNIQUE_ID_MULTIPLE_MATCHES" | "UNIQUE_ID_NOT_IN_SCHEMA" | "UNIQUE_ID_TYPE_DERIVATION_FAILED" | "UNKNOWN_ERROR" | "USE_CASE_DISABLED" | "USE_CASE_INVALID_TYPE" | "USE_CASE_MISSING_CONFIG" | "USE_CASE_NOT_FOUND" | "WEBHOOK_DELIVERED" | "WEBHOOK_DELIVERY_FAILED" | "WEBHOOK_SKIPPED";
        export interface MonitoringEventV2 {
            /**
             * Unique monitoring event ID
             */
            id: string; // uuid
            /**
             * Organization ID
             */
            org_id: string;
            /**
             * Integration ID
             */
            integration_id: string;
            /**
             * Trigger/inbound event ID (groups related monitoring events)
             */
            event_id: string;
            /**
             * Correlation ID for tracing. Empty when unavailable.
             */
            correlation_id?: string;
            /**
             * Use case ID. Empty for system-level events ("General").
             */
            use_case_id?: string;
            /**
             * Use case type. Empty for system-level events.
             */
            use_case_type: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy" | "";
            /**
             * Event outcome level
             */
            level: "success" | "error" | "info" | "warning";
            /**
             * Taxonomy code (e.g. OAUTH2_TOKEN_FAILURE, HTTP_502). Empty for success. One of `MonitoringCode`, or an `HTTP_{status}` family value from the secure proxy — which is why the second branch is a plain string: the field is typed with the taxonomy without being narrowed to it.
             */
            code?: /* Taxonomy code (e.g. OAUTH2_TOKEN_FAILURE, HTTP_502). Empty for success. One of `MonitoringCode`, or an `HTTP_{status}` family value from the secure proxy — which is why the second branch is a plain string: the field is typed with the taxonomy without being narrowed to it. */ /**
             * The monitoring code taxonomy — every code the Integration Toolkit itself emits,
             * with a fixed level (see the published code reference at
             * https://docs.epilot.io/docs/integrations/integration-toolkit/monitoring/codes).
             *
             * This schema exists so consumers can import the union as a type. It never
             * constrains a field on its own: alongside these, the secure proxy emits an
             * unbounded `HTTP_{status}` family for an upstream refusal, so constraining a
             * code field to this enum would reject a legitimate value. `MonitoringEventV2.code`
             * references it only as one `anyOf` branch next to a plain string, which types the
             * field with the taxonomy without narrowing it; the query filter stays a plain
             * string.
             *
             * Kept in lock-step with the `MonitoringErrorCode` taxonomy in erp-utils by
             * `monitoring-code-enum.test.ts`, which fails if the two diverge.
             *
             */
            MonitoringCode | string;
            /**
             * Human-readable message. Empty when not applicable.
             */
            message?: string;
            /**
             * Event-specific JSON data. Structure determined by `code`.
             */
            detail?: {
                [name: string]: any;
            } | null;
            /**
             * When the monitoring event was created
             */
            created_at: string; // date-time
        }
        /**
         * Per-event completion of one run. Every count is in EVENTS (distinct `event_id`), never rows: `seen = in_flight + success + warning + error + info`.
         */
        export interface MonitoringRunCompletionV2 {
            correlation_id: string;
            /**
             * Distinct events that have reported at least one row under this run.
             */
            seen: number;
            /**
             * Events that have reported something but no final outcome yet: only mapping or relation caveats so far (the success row comes last, from the final stage), or a failed attempt the queue will retry. An event stuck here with an old `last_activity_at` was most likely lost on its final attempt (processor crash) — a stall, not a slow run. Includes split events still waiting on some of their writes.
             */
            in_flight: number;
            /**
             * The subset of `in_flight` whose latest row is a retry marker — the queue will deliver them again after a temporary failure.
             */
            retrying: number;
            /**
             * Settled events whose terminal rows were all successes.
             */
            success: number;
            /**
             * Settled events processed with a caveat (unique-id matched several entities, attribute type mismatch, …) and no terminal error. Retry markers are not caveats and are never counted here.
             */
            warning: number;
            /**
             * Settled events with at least one terminal error row (retries exhausted, or non-retryable).
             */
            error: number;
            /**
             * Settled events whose rows were all informational — deduplicated or skipped, nothing to apply.
             */
            info: number;
            entries: /* The run's monitoring rows counted by level — the rows its trace lists, correlation-level rows (wait outcomes, closes) included. Unlike the event counts above, one event can contribute many rows (one per entity written, plus every caveat and retry). Retry markers count under `retry` only, so a failed attempt that later succeeds is not an error; `total` is the sum of the others. */ MonitoringRunEntriesV2;
            /**
             * Newest row of any level under this run; null when nothing has reported yet.
             */
            last_activity_at: string | null; // date-time
        }
        export interface MonitoringRunCompletionV2Response {
            /**
             * One entry per requested `correlation_id`, in request order.
             */
            runs: /* Per-event completion of one run. Every count is in EVENTS (distinct `event_id`), never rows: `seen = in_flight + success + warning + error + info`. */ MonitoringRunCompletionV2[];
        }
        /**
         * The run's monitoring rows counted by level — the rows its trace lists, correlation-level rows (wait outcomes, closes) included. Unlike the event counts above, one event can contribute many rows (one per entity written, plus every caveat and retry). Retry markers count under `retry` only, so a failed attempt that later succeeds is not an error; `total` is the sum of the others.
         */
        export interface MonitoringRunEntriesV2 {
            total: number;
            /**
             * Error rows that will not be retried.
             */
            error: number;
            /**
             * Warning rows that are caveats, not retry markers.
             */
            warning: number;
            success: number;
            info: number;
            /**
             * Retry markers (`will_retry` in `detail`) — attempts the queue delivers again.
             */
            retry: number;
        }
        export interface MonitoringStats {
            /**
             * Statistics for inbound (ERP sync) events
             */
            inbound: {
                /**
                 * Total number of inbound events in the period
                 */
                total_events: number;
                /**
                 * Total number of unique correlation IDs
                 */
                total_correlations?: number;
                /**
                 * Number of successful events
                 */
                success_count: number;
                /**
                 * Number of failed events
                 */
                error_count: number;
                /**
                 * Number of skipped events
                 */
                skipped_count: number;
                /**
                 * Number of warning events
                 */
                warning_count?: number;
                /**
                 * Success rate as percentage (0-100)
                 */
                success_rate?: number; // float
                /**
                 * Timestamp of the most recent error
                 */
                last_error_at?: string | null; // date-time
                /**
                 * Statistics breakdown by requested inbound_group_by fields
                 */
                breakdown?: {
                    [name: string]: any;
                }[];
            };
            /**
             * Statistics for outbound (webhook delivery) events
             */
            outbound: {
                /**
                 * Total number of outbound events in the period
                 */
                total_events: number;
                /**
                 * Number of successful deliveries
                 */
                success_count: number;
                /**
                 * Number of failed deliveries
                 */
                error_count: number;
                /**
                 * Number of pending deliveries
                 */
                pending_count?: number;
                /**
                 * Success rate as percentage (0-100)
                 */
                success_rate?: number; // float
                /**
                 * Timestamp of the most recent error
                 */
                last_error_at?: string | null; // date-time
                /**
                 * Statistics breakdown by requested outbound_group_by fields
                 */
                breakdown?: {
                    [name: string]: any;
                }[];
            };
        }
        export interface MonitoringStatsV2 {
            /**
             * Total number of events in the period
             */
            total_events: number;
            /**
             * Number of successful events
             */
            success_count: number;
            /**
             * Number of error events
             */
            error_count: number;
            /**
             * Number of warning events
             */
            warning_count: number;
            /**
             * Always 0. The v2 pipeline has no `skipped` level; v1 `skipped` is normalised to `info`. Retained for backward compatibility — use `info_count`.
             */
            skipped_count: number;
            /**
             * Number of info-level events (ACK lifecycle, poll-queue MSG_*, duplicate events, fan-out anchors). Info events are counted in `total_events` but are excluded from `success_rate`.
             */
            info_count: number;
            /**
             * Number of ACK_TIMEOUT events (acknowledgement timed out)
             */
            ack_timeout_count?: number;
            /**
             * Success rate as percentage (0-100)
             */
            success_rate?: number; // float
            /**
             * Timestamp of the most recent error
             */
            last_error_at?: string | null; // date-time
            /**
             * Timestamp of the most recent event of ANY level — "is this still moving?", which is a different question from when it last broke. Null when the filter matched nothing.
             */
            last_event_at?: string | null; // date-time
            /**
             * Statistics breakdown by requested group_by field
             */
            breakdown?: {
                [name: string]: any;
            }[];
        }
        export interface MonitoringTraceResponse {
            /**
             * The trace id these spans share.
             */
            correlation_id: string;
            /**
             * Rolled-up status across all spans (error > warning > success > info).
             */
            status: "success" | "error" | "warning" | "info";
            /**
             * created_at of the earliest span (null when the trace is empty).
             */
            started_at?: string | null; // date-time
            /**
             * created_at of the latest returned span (null when the trace is empty).
             */
            ended_at?: string | null; // date-time
            /**
             * Number of spans RETURNED (== spans.length; capped).
             */
            span_count: number;
            /**
             * True when the trace has more spans than the cap; the returned window is the earliest spans, so ended_at/status reflect only that window.
             *
             */
            truncated: boolean;
            /**
             * All spans sharing the correlation_id, chronological. External-origin spans carry an EXTERNAL_* code; epilot spans carry an epilot code or empty (success).
             *
             */
            spans: MonitoringEventV2[];
            /**
             * The epilot inbound event "head" (raw payload), when present.
             */
            inbound_event?: {
                [name: string]: any;
            } | null;
        }
        /**
         * Delivery channel toggles. New channels added in svc-notification-api inherit here.
         */
        export interface NotificationChannelSet {
            email: boolean;
            in_app: boolean;
        }
        /**
         * Digest schedule and content configuration.
         */
        export interface NotificationDigestConfig {
            enabled: boolean;
            frequency: "daily" | "weekly";
            /**
             * Weekly only. 0 = Sunday … 6 = Saturday.
             */
            dayOfWeek?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
            /**
             * HH:mm
             */
            timeOfDay: string;
            /**
             * IANA timezone, e.g. 'Europe/Berlin'.
             */
            timezone: string;
            channels: /* Delivery channel toggles. New channels added in svc-notification-api inherit here. */ NotificationChannelSet;
            /**
             * List all integrations vs. only ones with issues.
             */
            includeHealthy: boolean;
            /**
             * Suppress the digest when nothing happened.
             */
            skipIfEmpty: boolean;
        }
        /**
         * A single notification-history row (one real notification decision).
         */
        export interface NotificationHistoryItem {
            /**
             * Stable history row id (ULID).
             */
            id: string;
            /**
             * The notification/rule type (e.g. critical_error, error_threshold, integration_digest).
             */
            type: string;
            /**
             * The state transition that produced this decision (e.g. OK->ALERTING), when applicable.
             */
            state_transition?: string | null;
            /**
             * Severity of the decision.
             */
            severity: "error" | "warning" | "info";
            /**
             * Human-readable title at decision time.
             */
            title: string;
            /**
             * When the decision occurred (newest-first ordering key).
             */
            occurred_at: string; // date-time
            /**
             * Whether the notification was actually sent (true) or suppressed (false).
             */
            notified: boolean;
            /**
             * Why the notification was suppressed (only set when notified is false).
             */
            suppressed_reason?: "muted" | "debounced" | "recipient_opt_out";
            /**
             * epilot user ids the notification was (or would have been) delivered to.
             */
            recipients: string[];
            /**
             * Type-specific context captured at decision time.
             */
            context: {
                [name: string]: any;
            };
            /**
             * When the history row was written.
             */
            created_at: string; // date-time
        }
        export interface NotificationHistoryResponse {
            /**
             * Notification-history rows, newest first.
             */
            history: /* A single notification-history row (one real notification decision). */ NotificationHistoryItem[];
            /**
             * Opaque base64 cursor for the next page, or null when there are no more rows.
             */
            next_cursor?: string | null;
        }
        /**
         * A configured recipient. Only the epilot user_id is stored.
         */
        export interface NotificationRecipient {
            /**
             * epilot user id. Same-org membership is enforced at send time (Phases 3–5), which re-validates each recipient against the integration's org before fanning out — it is not enforced at config-write time.
             */
            user_id: string;
        }
        /**
         * A single notification rule. Only the params relevant to a given type are set. The id is optional on write: the server mints a ULID when omitted and preserves a supplied id verbatim (a stable id keeps a rule's AlertState across config saves).
         */
        export interface NotificationRule {
            /**
             * Stable AlertState + baseline key. Optional on write — the server mints a ULID when omitted; a supplied id is preserved verbatim.
             */
            id?: string;
            /**
             * Optional human label disambiguating two rules of the same type.
             */
            name?: string;
            /**
             * Rule trigger type. These are the only supported types; each is produced by a real alerter.
             */
            type: "critical_error" | "error_threshold" | "warning_threshold" | "success_rate_drop" | "recovery" | "silence";
            enabled: boolean;
            channels?: /* Delivery channel toggles. New channels added in svc-notification-api inherit here. */ NotificationChannelSet;
            /**
             * Per-rule code scope. Event-matching rules default to ['_parent_']; silence defaults to ['_any_']. success_rate_drop and recovery take no codes.
             */
            codes?: string[];
            /**
             * Count or percentage; 'auto' selects anomaly-baseline mode.
             */
            threshold?: /* Count or percentage; 'auto' selects anomaly-baseline mode. */ number | ("auto");
            /**
             * Band width for 'auto' mode.
             */
            sensitivity?: "low" | "medium" | "high";
            /**
             * Static value used while the 'auto' baseline is immature (cold start).
             */
            fallbackThreshold?: number;
            /**
             * Evaluation window, e.g. '15m', '1h', '24h'.
             */
            window?: string;
            /**
             * success_rate_drop minimum sample size guard.
             */
            minSampleSize?: number;
            /**
             * silence quiet period, e.g. '12h'.
             */
            quietPeriod?: string;
        }
        export interface NotificationRuleStatus {
            /**
             * The rule's stable id (matches the configured rule id).
             */
            rule_id: string;
            /**
             * The rule's live AlertState (defaults to `ok` when never evaluated).
             */
            state: "ok" | "alerting" | "recovered";
            /**
             * ISO instant the rule last entered ALERTING.
             */
            last_fired_at?: string | null; // date-time
            /**
             * ISO instant the rule last cleared back to OK.
             */
            last_cleared_at?: string | null; // date-time
            /**
             * The most recent evaluation of this rule, or null when it has never been evaluated. Answers "why isn't this rule firing?" for a rule that neither fires nor transitions — which otherwise leaves no trace at all.
             */
            last_evaluation?: {
                /**
                 * ISO instant of the evaluation. Updates on every sweep tick.
                 */
                evaluated_at: string; // date-time
                /**
                 * The measure seen (error/warning count, success rate, or event total).
                 */
                observed: number;
                /**
                 * What it was compared against; null for a rule type with no threshold.
                 */
                threshold?: number | null;
                /**
                 * Present ONLY when the rule could not be evaluated. `sample_size` means the success-rate minimum-sample guard was not met, so the rule is neither healthy nor alerting — it is not evaluating at all. Absent when the evaluation ran normally.
                 */
                suppressed_reason?: "sample_size";
            } | null;
            /**
             * Present only for enabled 'auto'-threshold rules; null otherwise.
             */
            baseline?: {
                /**
                 * False during cold start; the sweeper uses the static fallbackThreshold until the baseline's history span is mature.
                 *
                 */
                is_mature: boolean;
                /**
                 * ISO instant the baseline was last computed.
                 */
                computed_at?: string | null; // date-time
                /**
                 * Typical in-scope event volume for the current hour-of-week bucket.
                 */
                median?: number | null;
                /**
                 * Median absolute deviation for the current hour-of-week bucket.
                 */
                mad?: number | null;
                /**
                 * Dynamic alert threshold (median + k·MAD, k by sensitivity) for the current hour-of-week, or null when the bucket is uncovered.
                 *
                 */
                upper?: number | null;
                /**
                 * Full 168-bucket series; only present when ?include=baseline_series.
                 */
                buckets?: RuleBaselineBucket[] | null;
            } | null;
        }
        export interface NotificationStatusResponse {
            /**
             * Rolled-up live status: `muted` when muteUntil is in the future; else `alerting` if any rule is currently ALERTING; else `healthy`.
             *
             */
            health: "healthy" | "alerting" | "muted";
            /**
             * Most recent per-rule evaluation instant (max lastEvaluatedAt), or null when no rule has been evaluated. Updates on the 5-minute sweep tick.
             *
             */
            evaluated_at?: string | null; // date-time
            /**
             * Per-rule status, one entry per configured rule.
             */
            rules: NotificationRuleStatus[];
        }
        export interface OutboundConflict {
            /**
             * Type of conflict:
             * - 'event_disabled': Event catalog event is disabled while use case is enabled
             * - 'all_webhooks_disabled': All webhooks are disabled while use case is enabled
             * - 'event_enabled_while_disabled': Event is enabled while use case is disabled
             * - 'webhook_enabled_while_disabled': A webhook is enabled while use case is disabled
             * - 'stream_blocked': The outbound stream is halted by a poison message awaiting operator action or consumer ack (poll mode)
             * - 'dlq_items_present': Dead-lettered messages await redrive or expiry (poll mode)
             *
             */
            type: "event_disabled" | "all_webhooks_disabled" | "event_enabled_while_disabled" | "webhook_enabled_while_disabled" | "stream_blocked" | "dlq_items_present";
            /**
             * Webhook ID (only present for webhook_enabled_while_disabled conflicts)
             */
            webhookId?: string;
            /**
             * Human-readable description of the conflict
             */
            message: string;
        }
        export interface OutboundDlqListResponse {
            /**
             * Dead-lettered messages, oldest first
             */
            items: OutboundDlqMessage[];
            /**
             * Opaque pagination token — present when more entries exist
             */
            next_token?: string;
        }
        export interface OutboundDlqMessage {
            /**
             * Opaque message id (msg_…) of the dead-lettered message
             */
            id: string;
            /**
             * The poll-mode use case that produced this message
             */
            use_case_id: string;
            /**
             * Standardized event name (e.g. contract.updated)
             */
            event_name: string;
            /**
             * Unique id of the originating event
             */
            event_id: string;
            /**
             * When the message was originally enqueued
             */
            enqueued_at?: string; // date-time
            /**
             * When the message was dead-lettered
             */
            dead_lettered_at: string; // date-time
            /**
             * Delivery attempts at the moment the message was dead-lettered
             */
            delivery_attempts: number;
            /**
             * Why the message was dead-lettered (policy or operator reason) —
             * `max_delivery_attempts_exhausted`, `mapping_failed`, or the
             * operator's own reason
             *
             */
            reason?: string;
            /**
             * Why the message's transform failed, prefixed with the error code
             * (e.g. `invalid_output: ...`). Present on entries whose mapping
             * failed — at enqueue, or again on a re-mapping redrive.
             *
             */
            mapping_error?: string;
            /**
             * Version of the transform that produced (or failed to produce) the payload
             */
            mapping_version?: string;
            /**
             * When the DLQ entry expires (retention window re-armed at dead-letter time)
             */
            expires_at?: string; // date-time
        }
        /**
         * Resolution state of one file_proxy mapping's referenced upload use case.
         *
         * Because the transport lives on a separate use case, edits to the endpoint or credentials
         * do not appear in THIS use case's history. `target_updated_at` is the hook that lets an
         * operator notice a target changed underneath a delivery that started failing.
         *
         */
        export interface OutboundFileProxyTargetStatus {
            /**
             * The mapping holding this file_proxy delivery
             */
            mapping_id: string;
            /**
             * Slug of the referenced file_proxy use case
             */
            use_case_slug: string;
            /**
             * Whether the slug currently resolves to an enabled `file_proxy` use case with
             * `direction: upload` in this integration. References are resolved at delivery time,
             * so `false` is a live warning rather than a save-time error.
             *
             */
            resolved: boolean;
            /**
             * Id of the referenced use case — absent when unresolved
             */
            target_use_case_id?: string; // uuid
            /**
             * Whether the referenced use case is enabled — absent when unresolved
             */
            target_enabled?: boolean;
            /**
             * When the referenced use case was last modified — absent when unresolved. Surfaced
             * because a change here is invisible in this use case's own history diff.
             *
             */
            target_updated_at?: string; // date-time
            /**
             * Why the reference did not resolve — absent when `resolved` is true
             */
            unresolved_reason?: "not_found" | "wrong_type" | "wrong_direction" | "disabled";
        }
        /**
         * Configuration for outbound use cases. Defines the event that triggers the flow and the webhook mappings.
         */
        export interface OutboundIntegrationEventConfiguration {
            /**
             * The Event Catalog event name that triggers this outbound flow
             * example:
             * contract.created
             */
            event_catalog_event: string;
            /**
             * JSONata boolean predicate over the hydrated event payload. The use case handles the
             * event only when this evaluates truthy; when absent it handles every event of its name,
             * which is the behaviour of every pre-existing configuration.
             *
             * This is where event scoping belongs — narrowing to certain ticket purposes, contract
             * types or channels. Evaluation input is the full hydrated event, so relation nodes such
             * as `ticket` and `contact` are populated. An expression that throws is treated as no
             * match and logged, so one malformed filter cannot block the other use cases subscribed
             * to the same event.
             *
             * example:
             * $count(ticket._purpose[$ in ['bae4b4d1-d728-49ef-92ff-54486dd301b4']]) > 0
             */
            event_filter?: string;
            /**
             * List of mappings that transform and deliver the event
             */
            mappings: [
                /* A mapping that delivers an event to an external system by one of three mechanisms — pushed to a webhook (with a JSONata payload transformation), made available on the pull-based poll queue (the raw event payload, or its JSONata transformation when the mapping carries one), or handed to a file_proxy use case that uploads files to an external document system (a pointer only; the referenced use case owns the payload and the fan-out) */ OutboundMapping,
                .../* A mapping that delivers an event to an external system by one of three mechanisms — pushed to a webhook (with a JSONata payload transformation), made available on the pull-based poll queue (the raw event payload, or its JSONata transformation when the mapping carries one), or handed to a file_proxy use case that uploads files to an external document system (a pointer only; the referenced use case owns the payload and the fan-out) */ OutboundMapping[]
            ];
            /**
             * Whether this use case participates in the acknowledgement protocol.
             *
             * `on` (the default, and the behaviour of every pre-existing use case) records an
             * ACK_PENDING on each event and expects the consumer to confirm receipt via
             * `POST /v1/erp/tracking/acknowledgement`; unconfirmed events raise ACK_TIMEOUT after
             * the timeout window.
             *
             * `off` opts the use case out entirely: no tracking row, no ACK_PENDING, no
             * ACK_TIMEOUT. Set it for consumers that never acknowledge — otherwise every event
             * produces a guaranteed timeout warning — and for deliveries that already keep their
             * own durable per-item record, such as `file_proxy`.
             *
             * The tracking row is per-event, not per-use-case, so it is suppressed only when EVERY
             * enabled use case matching the event has opted out.
             *
             */
            ack_tracking?: "on" | "off";
        }
        /**
         * A mapping that delivers an event to an external system by one of three mechanisms — pushed to a webhook (with a JSONata payload transformation), made available on the pull-based poll queue (the raw event payload, or its JSONata transformation when the mapping carries one), or handed to a file_proxy use case that uploads files to an external document system (a pointer only; the referenced use case owns the payload and the fan-out)
         */
        export interface OutboundMapping {
            /**
             * Unique identifier for this mapping; generated by the API when omitted
             */
            id?: string; // uuid
            /**
             * Human-readable name for this mapping
             * example:
             * ERP Contract Sync
             */
            name: string;
            /**
             * JSONata expression transforming the event payload. Required for webhook delivery (evaluated by the webhook service). Optional for poll delivery: evaluated at enqueue time against the standardized event-catalog event with `$env`/`$mapValue`/`$mapKey` bindings; must return a JSON object; empty = raw event payload is delivered. Rejected for file_proxy delivery.
             * example:
             * { "id": entity._id, "customer": entity.customer_name }
             */
            jsonata_expression?: string;
            /**
             * Whether this mapping is active
             */
            enabled: boolean;
            delivery: /* Configuration for how the event should be delivered. webhook = push delivery via svc-webhooks (JSONata-transformed payload); poll = pull-based queue delivery where the consumer fetches items via the poll API (raw event payload, or its JSONata transformation when the mapping carries a jsonata_expression); file_proxy = one push per event attachment to an external document system, through a file_proxy use case (JSONata-transformed payload carrying the file bytes) */ DeliveryConfig;
            /**
             * Timestamp when the mapping was created
             */
            created_at?: string; // date-time
            /**
             * Timestamp when the mapping was last updated
             */
            updated_at?: string; // date-time
        }
        export interface OutboundMappingSimulationError {
            /**
             * `syntax_error` — the expression does not parse; `unknown_binding` —
             * it reads a `$` name that is never bound; `evaluation_error` — it
             * failed while evaluating; `timeout` — it exceeded the evaluation
             * time or depth limit; `invalid_output` — it did not return a JSON
             * object; `expression_too_long` — it exceeds 10,000 characters
             *
             */
            code: "syntax_error" | "unknown_binding" | "evaluation_error" | "timeout" | "invalid_output" | "expression_too_long";
            /**
             * Human-readable explanation
             */
            message: string;
            /**
             * Character position of the failure in the expression, when known
             */
            position?: number;
        }
        export interface OutboundMessage {
            /**
             * Opaque message id (msg_…) — stable per message across leases
             */
            id: string;
            /**
             * Opaque lease token (lt_…) — echo back on ack
             */
            lease_token: string;
            /**
             * The poll-mode use case that produced this message
             */
            use_case_id: string;
            /**
             * Standardized event name (e.g. contract.updated)
             */
            event_name: string;
            /**
             * Unique id of the originating event
             */
            event_id: string;
            /**
             * Ordering group — messages sharing a group are strictly ordered,
             * distinct groups are independent. Constant "0" in v1.
             *
             */
            group: string;
            /**
             * The epilot org the message belongs to. Always populated — lets one
             * consumer that polls many orgs attribute every message.
             *
             */
            org_id?: string;
            /**
             * The mapped output when the use case has a `jsonata_expression`,
             * otherwise the raw standardized event-catalog event. Always inlined.
             *
             */
            payload: {
                [name: string]: any;
            };
            /**
             * Version of the transform that produced the payload — the first 16
             * hex characters of sha256 over the trimmed expression. Absent for
             * raw payloads.
             *
             * example:
             * 3f2a9c1b7d4e8f60
             */
            mapping_version?: string;
            /**
             * When the message was enqueued
             */
            enqueued_at: string; // date-time
        }
        export interface OutboundMonitoringEvent {
            /**
             * Organization ID
             */
            org_id: string;
            /**
             * Unique event identifier
             */
            event_id: string;
            /**
             * Event name (event_catalog_event)
             */
            event_name: string;
            /**
             * Delivery status
             */
            status: "succeeded" | "failed" | "pending";
            /**
             * Target URL
             */
            url?: string;
            /**
             * HTTP method used (e.g., POST)
             */
            http_method?: string;
            /**
             * HTTP response details (status_code, message, headers)
             */
            http_response?: {
                [name: string]: any;
            };
            /**
             * Webhook configuration ID
             */
            webhook_config_id?: string;
            /**
             * Additional metadata (webhook_id, organization details, correlation_id, etc.)
             */
            metadata?: {
                [name: string]: any;
            };
            /**
             * Execution context (execution_arn, state_machine_arn, etc.)
             */
            execution_context?: {
                [name: string]: any;
            };
            /**
             * Payload that was sent
             */
            payload?: {
                [name: string]: any;
            };
            /**
             * When the event was created
             */
            created_at: string; // date-time
            /**
             * When the event was last updated
             */
            updated_at?: string; // date-time
        }
        /**
         * Queue/consumer health for a poll-mode use case. Present only on use
         * cases with a poll delivery mapping — webhook-only use cases are
         * unaffected. Depth/age/DLQ numbers are first-page approximations.
         *
         */
        export interface OutboundPollStatus {
            /**
             * Unconsumed messages attributable to this use case (first-page approximation)
             */
            queue_depth: number;
            /**
             * Age of the oldest unconsumed message in seconds — null when the queue is empty
             */
            oldest_unconsumed_age_seconds: number | null;
            /**
             * Timestamp of the last successful poll lease — null before the first poll
             */
            last_poll_at: string | null; // date-time
            /**
             * Timestamp of the last committed acknowledgment — null before the first ack
             */
            last_ack_at: string | null; // date-time
            /**
             * Whether the integration's outbound stream is currently halted by a
             * blocked head message (poison_policy 'block'). Stream-level flag —
             * the same value is reported on every poll use case of the
             * integration, because the stream spans them.
             *
             */
            blocked: boolean;
            /**
             * Dead-lettered messages of this use case awaiting redrive or expiry (first-page approximation)
             */
            dlq_count: number;
        }
        export interface OutboundStatusResponse {
            useCases: OutboundUseCaseStatus[];
        }
        export interface OutboundUseCase {
            /**
             * Unique identifier for the use case
             */
            id: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Use case type
             */
            type: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy" | "outbound";
            enabled: boolean;
            /**
             * Reason given for the update that produced the current version. Absent when the update supplied none — it is not inherited from the previous version.
             *
             */
            change_description?: string;
            /**
             * User ID recorded for the update that produced the current version. Absent when the update had no user context, e.g. an automated sync. When an app or AI agent made the update (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp when the use case was last updated
             */
            updated_at: string; // date-time
            configuration?: /* Configuration for outbound use cases. Defines the event that triggers the flow and the webhook mappings. */ OutboundIntegrationEventConfiguration;
        }
        export interface OutboundUseCaseHistoryEntry {
            /**
             * Unique identifier for this history entry
             */
            id: string; // uuid
            /**
             * Reference to the parent use case
             */
            useCaseId: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name at this point in history
             */
            name: string;
            /**
             * Use case slug at this point in history
             */
            slug?: string;
            /**
             * Whether the use case was enabled at this point in history
             */
            enabled: boolean;
            /**
             * Description of the change that was made at this point in history
             */
            change_description?: string;
            /**
             * User ID of the user who made the change that produced this history entry. When an app or AI agent made the change (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was originally created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp of this historical snapshot (before the update)
             */
            updated_at: string; // date-time
            /**
             * ISO-8601 timestamp when this history entry was created
             */
            history_created_at: string; // date-time
            /**
             * Use case type
             */
            type: "outbound";
            configuration?: /* Configuration for outbound use cases. Defines the event that triggers the flow and the webhook mappings. */ OutboundIntegrationEventConfiguration;
        }
        export interface OutboundUseCaseStatus {
            /**
             * Unique identifier for the use case
             */
            useCaseId: string; // uuid
            /**
             * Human-readable name of the use case
             */
            name: string;
            /**
             * Whether the use case is enabled
             */
            useCaseEnabled: boolean;
            /**
             * The Event Catalog event name that triggers this outbound flow
             * example:
             * contract.created
             */
            eventCatalogEvent?: string;
            /**
             * Whether the event is enabled in Event Catalog. Null if the API is unreachable.
             */
            eventEnabled?: boolean | null;
            webhooks?: WebhookStatus[];
            /**
             * Overall status of the use case:
             * - 'ok': Use case is enabled and all dependencies are properly configured
             * - 'conflict': Use case has configuration issues (disabled events/webhooks while enabled)
             * - 'disabled': Use case is disabled
             *
             */
            status: "ok" | "conflict" | "disabled";
            /**
             * List of detected conflicts, if any
             */
            conflicts?: OutboundConflict[];
            poll?: /**
             * Queue/consumer health for a poll-mode use case. Present only on use
             * cases with a poll delivery mapping — webhook-only use cases are
             * unaffected. Depth/age/DLQ numbers are first-page approximations.
             *
             */
            OutboundPollStatus;
            /**
             * One entry per file_proxy mapping on this use case. Present only on use cases with a
             * file_proxy delivery mapping.
             *
             */
            file_proxy?: /**
             * Resolution state of one file_proxy mapping's referenced upload use case.
             *
             * Because the transport lives on a separate use case, edits to the endpoint or credentials
             * do not appear in THIS use case's history. `target_updated_at` is the hook that lets an
             * operator notice a target changed underneath a delivery that started failing.
             *
             */
            OutboundFileProxyTargetStatus[];
        }
        /**
         * Pull-based queue delivery. Consumers fetch and acknowledge items via the poll API. When the mapping carries a `jsonata_expression`, it is evaluated once at enqueue time against the standardized event-catalog event (with `$env`/`$mapValue`/`$mapKey` bindings) and its output — a JSON object — is the delivered payload; without one, items carry the raw standardized event-catalog payload. An item whose expression fails at enqueue is never delivered: when it reaches the head of the stream the poison_policy applies to it at once, without waiting for max_delivery_attempts.
         */
        export interface PollDeliveryConfig {
            /**
             * Delivery mechanism type
             */
            type: "poll";
            /**
             * How long undelivered queue items are retained before expiry
             */
            retention_days?: number;
            /**
             * What happens when an item exhausts max_delivery_attempts, or its jsonata_expression failed at enqueue: dead_letter routes the item to the dead-letter queue and advances past it so the stream keeps flowing; block halts the queue at that item until operator/consumer action removes it.
             */
            poison_policy?: "dead_letter" | "block";
            /**
             * Maximum delivery attempts before the poison_policy is applied
             */
            max_delivery_attempts?: number;
        }
        export interface PollOutboundMessagesRequest {
            /**
             * Maximum number of messages to lease in this batch. The ~5.5 MB
             * response cap may truncate the batch earlier when payloads are
             * large — the leased run shrinks accordingly.
             *
             */
            limit?: number;
        }
        export interface PollOutboundMessagesResponse {
            /**
             * The leased batch in strict stream order (empty when contended or drained)
             */
            messages: OutboundMessage[];
            /**
             * Effective visibility timeout for this lease — a per-integration
             * server-side setting (default 300 seconds)
             *
             */
            visibility_timeout_seconds: number;
            /**
             * Whether more messages are available beyond this batch
             */
            has_more: boolean;
        }
        /**
         * Origin/type of an epilot portal configuration.
         */
        export type PortalOrigin = "END_CUSTOMER_PORTAL" | "INSTALLER_PORTAL" | "B2B_PORTAL" | "ADDITIONAL_PORTAL";
        /**
         * Resolves to a property of one of the calling organization's epilot portal configurations at runtime, replacing hard-coded environment-specific portal UUIDs in inbound mappings. Matched portals are sorted ascending by `(_created_at, portal_id)`; portals without `_created_at` sort first (treated as oldest). When `select: "single"` matches more than one portal, the resolver still returns the oldest match and emits a `PORTAL_REF_AMBIGUOUS` warning.
         *
         */
        export type PortalRefConfig = /**
         * Resolves to a property of one of the calling organization's epilot portal configurations at runtime, replacing hard-coded environment-specific portal UUIDs in inbound mappings. Matched portals are sorted ascending by `(_created_at, portal_id)`; portals without `_created_at` sort first (treated as oldest). When `select: "single"` matches more than one portal, the resolver still returns the oldest match and emits a `PORTAL_REF_AMBIGUOUS` warning.
         *
         */
        {
            filter?: /**
             * Filter applied to the org's portal configurations before selection. All filters default to "match any" except `enabled` (default `true`) and `is_dummy` (default `false`). Set `enabled` or `is_dummy` to `null` to opt out of the default.
             *
             */
            PortalRefFilter;
            /**
             * `single` returns one literal value (the oldest matching portal); `all` returns an array of literal values (0, 1, or many).
             *
             */
            select?: "single" | "all";
            /**
             * Which portal field to emit.
             */
            return?: "portal_id" | "origin" | "domain" | "name";
        } | {
            filter?: /**
             * Filter applied to the org's portal configurations before selection. All filters default to "match any" except `enabled` (default `true`) and `is_dummy` (default `false`). Set `enabled` or `is_dummy` to `null` to opt out of the default.
             *
             */
            PortalRefFilter;
            select?: "single" | "all";
            /**
             * Evaluate the sibling `jsonataExpression` against the matched portal(s). With `select: "single"` the input is the matched PortalConfig object; with `select: "all"` it is the full filtered+sorted array.
             *
             */
            return: "jsonata";
            /**
             * JSONata expression evaluated against the matched portal(s).
             */
            jsonataExpression: string;
        };
        /**
         * Filter applied to the org's portal configurations before selection. All filters default to "match any" except `enabled` (default `true`) and `is_dummy` (default `false`). Set `enabled` or `is_dummy` to `null` to opt out of the default.
         *
         */
        export interface PortalRefFilter {
            /**
             * Single origin or array of origins (matches if origin is in the array).
             */
            origin?: /* Single origin or array of origins (matches if origin is in the array). */ /* Origin/type of an epilot portal configuration. */ PortalOrigin | /* Origin/type of an epilot portal configuration. */ PortalOrigin[];
            /**
             * Match portals with this `enabled` value. Default `true`. Set to `null` to ignore.
             */
            enabled?: boolean | null;
            /**
             * Match portals with this `is_dummy` value. Default `false`. Set to `null` to ignore.
             */
            is_dummy?: boolean | null;
            /**
             * Optional restriction on `is_epilot_domain`.
             */
            is_epilot_domain?: boolean;
            /**
             * Exact match on the portal's `name`.
             */
            name?: string;
            /**
             * Exact match on the portal's `domain`.
             */
            domain?: string;
        }
        /**
         * Scope configuration for upsert-prune-scope modes.
         * Defines how to find entities that should be pruned if not in the upsert payload.
         * The scope is resolved against the original event payload (not individual array items).
         *
         */
        export interface PruneScopeConfig {
            /**
             * Scope mode for finding entities to prune:
             * - 'relations': Find scope by looking at all entities related to a specific entity (both direct and reverse relations)
             * - 'query': Find scope entities directly via query parameters
             *
             */
            scope_mode: "relations" | "query";
            /**
             * For 'relations' mode: The schema of the entity to find (e.g., 'billing_account').
             * Not used for 'query' mode.
             *
             */
            schema?: string;
            /**
             * For 'relations' mode: How to identify the scope entity from the payload.
             * Not used for 'query' mode.
             *
             */
            unique_ids?: RelationUniqueIdField[];
            /**
             * For 'query' mode: Direct query parameters to find scope entities.
             * Not used for 'relations' or 'reverse-relations' modes.
             *
             */
            query?: RelationUniqueIdField[];
        }
        export interface QueryAccessLogsRequest {
            /**
             * Filter by a specific access token ID (e.g., 'api_5ZugdRXasLfWBypHi93Fk').
             * Must be one of the access_token_ids linked to the integration.
             * If omitted, returns logs for all access tokens linked to the integration.
             *
             * example:
             * api_5ZugdRXasLfWBypHi93Fk
             */
            token_id?: string;
            /**
             * Filter by service name (e.g., 'entity', 'metering', 'submission-api')
             * example:
             * entity
             */
            service?: string;
            /**
             * Filter by HTTP method
             */
            method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS" | "HEAD";
            /**
             * Filter by request path (partial match)
             * example:
             * /v1/entity
             */
            path?: string;
            /**
             * Filter by HTTP status code
             * example:
             * 200
             */
            status?: number;
            /**
             * Filter logs from this date (inclusive)
             * example:
             * 2025-01-01T00:00:00Z
             */
            from_date?: string; // date-time
            /**
             * Filter logs until this date (inclusive)
             * example:
             * 2025-01-31T23:59:59Z
             */
            to_date?: string; // date-time
            /**
             * Maximum number of results to return
             * example:
             * 50
             */
            limit?: number;
            /**
             * Cursor for pagination (infinite scroll)
             */
            cursor?: {
                /**
                 * Timestamp from the last log entry in the previous page
                 */
                timestamp?: string; // date-time
                /**
                 * Request ID from the last log entry in the previous page
                 */
                request_id?: string;
            };
        }
        export interface QueryEventsRequest {
            /**
             * Filter by event ID
             */
            event_id?: string;
            /**
             * Filter by event type
             */
            event_type?: "CREATE" | "UPDATE" | "DELETE";
            /**
             * Filter by correlation ID
             */
            correlation_id?: string;
            /**
             * Filter by object type
             */
            object_type?: string;
            /**
             * Filter by event name (alias for object_type)
             */
            event_name?: string;
            /**
             * Filter by use case ID
             */
            use_case_id?: string;
            /**
             * Maximum number of results to return
             * example:
             * 25
             */
            limit?: number;
            /**
             * Cursor for pagination. Use the next_cursor from the previous response to get the next page.
             */
            cursor?: {
                /**
                 * Timestamp from the last event in the previous page
                 * example:
                 * 2025-10-31T12:34:56Z
                 */
                event_time?: string; // date-time
                /**
                 * Event ID from the last event in the previous page
                 * example:
                 * evt_1234567890abcdef
                 */
                event_id?: string;
            };
        }
        export interface QueryInboundMonitoringEventsRequest {
            /**
             * Filter by use case ID
             */
            use_case_id?: string; // uuid
            /**
             * Filter by event type
             */
            event_type?: "CREATE" | "UPDATE" | "DELETE" | "TRIGGER";
            /**
             * Filter by sync type
             */
            sync_type?: "entity" | "meter_reading" | "webhook" | "api_deprecation";
            /**
             * Filter by processing status
             */
            status?: "success" | "error" | "skipped" | "warning";
            /**
             * Filter by error category (only applicable when status=error)
             */
            error_category?: "validation" | "configuration" | "downstream_api" | "timeout" | "system";
            /**
             * Filter by correlation ID
             */
            correlation_id?: string;
            /**
             * Filter by object type (e.g., 'contract', 'meter')
             */
            object_type?: string;
            /**
             * Filter by event name (alias for object_type)
             */
            event_name?: string;
            /**
             * Filter by event ID to find a specific event
             */
            event_id?: string;
            /**
             * Filter events from this date (inclusive)
             * example:
             * 2025-01-01T00:00:00Z
             */
            from_date?: string; // date-time
            /**
             * Filter events until this date (inclusive)
             * example:
             * 2025-01-31T23:59:59Z
             */
            to_date?: string; // date-time
            /**
             * Maximum number of results to return
             * example:
             * 50
             */
            limit?: number;
            /**
             * Cursor for pagination
             */
            cursor?: {
                /**
                 * Timestamp from the last event in the previous page
                 */
                completed_at?: string; // date-time
                /**
                 * Event ID from the last event in the previous page
                 */
                event_id?: string;
            };
        }
        export interface QueryMonitoringEventsV2Request {
            /**
             * Filter by use case ID (UUID). Empty string matches "General" events. Special value "__unknown__" matches events whose use_case_id does not belong to any currently configured use case for this integration (excludes "General" events).
             *
             */
            use_case_id?: string;
            /**
             * Filter by use case type (replaces direction)
             */
            use_case_type?: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy";
            /**
             * Filter by event level. `skipped` is accepted but can never match: the v2 pipeline normalises it to `info`, and the table's enum has no such member. It is retained here — and ONLY here, not on `MonitoringEventV2` — so that a client with a saved `level=skipped` filter keeps getting an empty 200 rather than a 400 from request validation. Use `info` instead.
             */
            level?: "success" | "error" | "info" | "warning" | "skipped";
            /**
             * Filter by taxonomy code (e.g. OAUTH2_TOKEN_FAILURE, HTTP_502). Accepts any `MonitoringCode` value, or an `HTTP_{status}` family value.
             */
            code?: string;
            /**
             * Filter by trigger/inbound event ID
             */
            event_id?: string;
            /**
             * Filter by correlation ID for tracing
             */
            correlation_id?: string;
            /**
             * Filter events from this date (inclusive)
             * example:
             * 2025-01-01T00:00:00Z
             */
            from_date?: string; // date-time
            /**
             * Filter events until this date (inclusive)
             * example:
             * 2025-01-31T23:59:59Z
             */
            to_date?: string; // date-time
            /**
             * Maximum number of results to return
             * example:
             * 50
             */
            limit?: number;
            /**
             * Cursor for pagination (from previous response's next_cursor)
             */
            cursor?: {
                created_at?: string; // date-time
                id?: string; // uuid
            };
        }
        export interface QueryOutboundMonitoringEventsRequest {
            /**
             * Filter by event name (event_catalog_event). If not specified, returns events for all linked event names in the integration's outbound use cases.
             * example:
             * automation_flow_target
             */
            event_name?: string;
            /**
             * Filter by delivery status
             */
            status?: "succeeded" | "failed" | "pending";
            /**
             * Filter by webhook configuration ID
             */
            webhook_config_id?: string;
            /**
             * Filter events from this date (inclusive)
             * example:
             * 2025-01-01T00:00:00Z
             */
            from_date?: string; // date-time
            /**
             * Filter events until this date (inclusive)
             * example:
             * 2025-01-31T23:59:59Z
             */
            to_date?: string; // date-time
            /**
             * Maximum number of results to return
             * example:
             * 50
             */
            limit?: number;
            /**
             * Cursor for pagination
             */
            cursor?: {
                /**
                 * Timestamp from the last event in the previous page
                 */
                created_at?: string; // date-time
                /**
                 * Event ID from the last event in the previous page
                 */
                event_id?: string;
            };
        }
        export interface RedriveOutboundDlqRequest {
            /**
             * Message ids (msg_…) of the DLQ entries to redrive
             */
            ids: [
                string,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?
            ];
            /**
             * Re-apply the use case's CURRENT `jsonata_expression` to the raw
             * event instead of re-sending the stored payload. Entries whose
             * mapping failed are always re-mapped, whatever this says. When the
             * use case no longer has an expression, the raw event is redriven.
             *
             */
            reapply_mapping?: boolean;
        }
        export interface RedriveOutboundDlqResponse {
            /**
             * Per-id redrive outcome, input order preserved
             */
            results: RedriveOutboundDlqResult[];
        }
        export interface RedriveOutboundDlqResult {
            /**
             * The requested message id
             */
            id: string;
            /**
             * Outcome — `redriven` re-enqueued at the tail; `not_found` for
             * unknown ids or entries concurrently redriven/expired;
             * `mapping_failed` when re-mapping failed again (the entry stays in
             * the DLQ with the updated mapping_error and mapping_version)
             *
             */
            status: "redriven" | "not_found" | "mapping_failed";
            /**
             * Why re-mapping failed — present only when status is mapping_failed
             */
            mapping_error?: string;
        }
        export interface RelationConfig {
            /**
             * Relation operation:
             * - '_set': Replace all existing relations with the specified items
             * - '_append': Add new unique items to existing relations (deduplicates by entity_id)
             * - '_append_all': Add all items to existing relations (no deduplication, allows duplicates)
             *
             */
            operation: "_set" | "_append" | "_append_all";
            /**
             * Array of relation item configurations
             */
            items?: RelationItemConfig[];
            /**
             * JSONata expression that returns relation items array (alternative to 'items')
             */
            jsonataExpression?: string;
        }
        export interface RelationItemConfig {
            /**
             * Related entity schema
             */
            entity_schema: string;
            /**
             * Optional tags for this relation
             */
            _tags?: string[];
            /**
             * Unique identifier mappings for the related entity
             */
            unique_ids: RelationUniqueIdField[];
            /**
             * The entity is incomplete without this relation. On an interactive event, a
             * relation that cannot be set — even because the payload carried no reference —
             * ends the event `partial` and leaves the entity out of `entities`. Without it,
             * a relation whose unique ids the payload left empty is intentionally unset: the
             * entity is written and reported without it. A relation whose reference the
             * payload sent only in part (one unique id present, another missing) is
             * unresolved either way. Bulk processing is the same with or without it.
             *
             */
            required?: boolean;
        }
        /**
         * Configuration for a single relation reference item
         */
        export interface RelationRefItemConfig {
            /**
             * Schema of the related entity (e.g., "contact")
             */
            entity_schema: string;
            /**
             * Unique identifier mappings for the related entity
             */
            unique_ids: RelationUniqueIdField[];
            /**
             * Attribute path on the related entity (e.g., "address")
             */
            path: string;
            value: /* Configuration for the value to set on the related entity's attribute */ RelationRefValueConfig;
        }
        /**
         * Configuration for the value to set on the related entity's attribute
         */
        export interface RelationRefValueConfig {
            /**
             * Target attribute name on the related entity
             */
            attribute: string;
            /**
             * Operation for the attribute value:
             * - '_set': Replace the attribute value
             * - '_append': Add new unique items (deduplicates)
             * - '_append_all': Add all items (no deduplication)
             *
             */
            operation?: "_set" | "_append" | "_append_all";
            /**
             * Source field name from the event data
             */
            field?: string;
            /**
             * JSONata expression to compute the value
             */
            jsonataExpression?: string;
            /**
             * Constant value (any type)
             */
            constant?: any;
        }
        /**
         * Configuration for relation references ($relation_ref).
         * Relation references link to a specific item within a repeatable attribute on a related entity.
         * Common use case: referencing a specific address within a contact's address list.
         *
         */
        export interface RelationRefsConfig {
            /**
             * Relation reference operation:
             * - '_set': Replace all existing relation_refs with the specified items
             * - '_append': Add new unique items to existing relation_refs (deduplicates by entity_id + _id)
             * - '_append_all': Add all items to existing relation_refs (no deduplication, allows duplicates)
             *
             */
            operation: "_set" | "_append" | "_append_all";
            /**
             * Array of relation reference item configurations
             */
            items?: /* Configuration for a single relation reference item */ RelationRefItemConfig[];
            /**
             * JSONata expression that returns relation_ref items array (alternative to 'items')
             */
            jsonataExpression?: string;
        }
        export interface RelationUniqueIdField {
            /**
             * Target attribute name in the related entity
             */
            attribute: string;
            _type?: /**
             * Type hint for repeatable fields that require special search handling.
             * These fields are stored as arrays of objects (e.g., email: [{ email: "value" }]).
             *
             */
            RepeatableFieldType;
            /**
             * Source field name from the event data
             */
            field?: string;
            /**
             * JSONata expression to compute the value
             */
            jsonataExpression?: string;
            /**
             * Constant value (any type)
             */
            constant?: any;
        }
        /**
         * Type hint for repeatable fields that require special search handling.
         * These fields are stored as arrays of objects (e.g., email: [{ email: "value" }]).
         *
         */
        export type RepeatableFieldType = "email" | "phone";
        export interface ReplayEventsRequest {
            /**
             * List of event IDs to replay. Maximum 100 events per request.
             */
            event_ids: [
                string,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?
            ];
        }
        export interface RuleBaselineBucket {
            /**
             * Day of week, 1=Monday … 7=Sunday.
             */
            dow: number;
            /**
             * Hour of day, 0 … 23 (UTC).
             */
            hour: number;
            median: number;
            mad: number;
        }
        export interface RuleBaselineStatus {
            /**
             * False during cold start; the sweeper uses the static fallbackThreshold until the baseline's history span is mature.
             *
             */
            is_mature: boolean;
            /**
             * ISO instant the baseline was last computed.
             */
            computed_at?: string | null; // date-time
            /**
             * Typical in-scope event volume for the current hour-of-week bucket.
             */
            median?: number | null;
            /**
             * Median absolute deviation for the current hour-of-week bucket.
             */
            mad?: number | null;
            /**
             * Dynamic alert threshold (median + k·MAD, k by sensitivity) for the current hour-of-week, or null when the bucket is uncovered.
             *
             */
            upper?: number | null;
            /**
             * Full 168-bucket series; only present when ?include=baseline_series.
             */
            buckets?: RuleBaselineBucket[] | null;
        }
        export interface S3Reference {
            bucket: string;
            key: string;
        }
        export interface SecureProxyRequest {
            /**
             * Integration ID that owns the secure_proxy use case
             */
            integration_id: string; // uuid
            /**
             * Use case ID (provide either use_case_id or use_case_slug)
             */
            use_case_id?: string; // uuid
            /**
             * Use case slug (provide either use_case_id or use_case_slug)
             */
            use_case_slug?: string;
            /**
             * Target URL to proxy the request to
             */
            url: string; // uri
            /**
             * HTTP method
             */
            method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
            /**
             * Request headers to forward
             */
            headers?: {
                [name: string]: string;
            };
            /**
             * Request body (string or JSON)
             */
            body?: any;
            /**
             * Expected response type
             */
            response_type?: "json" | "binary";
        }
        export interface SecureProxyResponse {
            /**
             * HTTP status code from the upstream response
             */
            status_code?: number;
            /**
             * Response headers from upstream
             */
            headers?: {
                [name: string]: string;
            };
            /**
             * Response body from upstream. When `status_code` is 502 and the target never produced an HTTP response (TLS/connection/DNS failure or timeout), this is a `SecureProxyUpstreamError` describing the underlying cause.
             */
            body?: any;
        }
        export interface SecureProxySummary {
            id: string; // uuid
            name: string;
            slug?: string;
            enabled: boolean;
            vpc_mode: "static_ip" | "secure_link";
            allowed_domains?: string[];
            allowed_ips?: string[];
            integration_id: string; // uuid
            integration_name: string;
        }
        /**
         * Error payload returned when epilot could not obtain an HTTP response from the proxied target. The failure is epilot-generated (HTTP 502) but the cause is usually remote-side; `code`/`reason` make that attributable.
         */
        export interface SecureProxyUpstreamError {
            /**
             * Short error category.
             */
            message: "Upstream network error" | "Upstream error";
            /**
             * Underlying Node.js/axios error code when available (e.g. `UNABLE_TO_VERIFY_LEAF_SIGNATURE`, `ECONNREFUSED`, `ETIMEDOUT`, `ENOTFOUND`).
             */
            code?: string;
            /**
             * Human-readable explanation, present only for well-known codes (TLS/certificate, DNS and connection failures).
             */
            reason?: string;
        }
        export interface SecureProxyUseCase {
            /**
             * Unique identifier for the use case
             */
            id: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Use case type
             */
            type: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy" | "secure_proxy";
            enabled: boolean;
            /**
             * Reason given for the update that produced the current version. Absent when the update supplied none — it is not inherited from the previous version.
             *
             */
            change_description?: string;
            /**
             * User ID recorded for the update that produced the current version. Absent when the update had no user context, e.g. an automated sync. When an app or AI agent made the update (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp when the use case was last updated
             */
            updated_at: string; // date-time
            configuration?: /**
             * Configuration for secure_proxy use cases. Defines how to route requests through a secure VPC.
             *
             */
            SecureProxyUseCaseConfiguration;
        }
        /**
         * Configuration for secure_proxy use cases. Defines how to route requests through a secure VPC.
         *
         */
        export interface SecureProxyUseCaseConfiguration {
            /**
             * VPC routing mode. Read-only after creation.
             * - static_ip: Routes through a VPC with static outbound IP (NAT Gateway) for IP-allowlisted external APIs.
             * - secure_link: Routes through a VPN VPC for accessing private customer networks.
             *
             */
            vpc_mode: "static_ip" | "secure_link";
            /**
             * Domain whitelist for secure_link mode. Admin-only — can only be modified directly in DynamoDB via admin script.
             * Supports exact match (e.g., "api.wemag.com") and wildcard prefix (e.g., "*.wemag.com").
             *
             */
            allowed_domains?: string[];
            /**
             * IP allowlist (CIDR notation) for secure_link mode. Admin-only — can only be modified directly in DynamoDB via admin script.
             * Required for secure_link mode. All DNS-resolved IPs must match at least one range.
             * Example: ["10.0.1.0/24", "192.168.1.0/24"]
             *
             */
            allowed_ips?: string[];
        }
        export interface SecureProxyUseCaseHistoryEntry {
            /**
             * Unique identifier for this history entry
             */
            id: string; // uuid
            /**
             * Reference to the parent use case
             */
            useCaseId: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name at this point in history
             */
            name: string;
            /**
             * Use case slug at this point in history
             */
            slug?: string;
            /**
             * Whether the use case was enabled at this point in history
             */
            enabled: boolean;
            /**
             * Description of the change that was made at this point in history
             */
            change_description?: string;
            /**
             * User ID of the user who made the change that produced this history entry. When an app or AI agent made the change (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was originally created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp of this historical snapshot (before the update)
             */
            updated_at: string; // date-time
            /**
             * ISO-8601 timestamp when this history entry was created
             */
            history_created_at: string; // date-time
            /**
             * Use case type
             */
            type: "secure_proxy";
            configuration?: /**
             * Configuration for secure_proxy use cases. Defines how to route requests through a secure VPC.
             *
             */
            SecureProxyUseCaseConfiguration;
        }
        /**
         * Current whitelist state for a secure_proxy use case. vpc_mode is read-only
         * context so the UI can show the user what mode the pool is in.
         *
         */
        export interface SecureProxyWhitelist {
            /**
             * VPC routing mode (read-only). `null` if not yet set.
             */
            vpc_mode: "static_ip" | "secure_link";
            /**
             * Exact domain ("api.example.com") or wildcard prefix ("*.example.com").
             * Wildcards must have at least 2 labels in the suffix.
             *
             */
            allowed_domains: string[];
            /**
             * CIDR-notation IP ranges, e.g. "10.0.0.0/24".
             */
            allowed_ips: string[];
        }
        /**
         * Partial update for a secure_proxy whitelist. At least one of
         * `allowed_domains` or `allowed_ips` must be provided.
         *
         * Per-field semantics:
         *   - **omitted** — the field is not modified; the stored value is preserved.
         *   - **non-empty array** — the stored value is replaced with the supplied list.
         *   - **empty array (`[]`)** — the list is cleared (stored as `[]`). This is the
         *     canonical way to remove all entries from a list. `null` is not accepted.
         *
         */
        export interface SecureProxyWhitelistUpdate {
            /**
             * Exact domain ("api.example.com") or wildcard prefix ("*.example.com").
             * Wildcards must have at least 2 labels in the suffix.
             * Pass `[]` to clear all allowed domains.
             *
             */
            allowed_domains?: string[];
            /**
             * CIDR-notation IP ranges, e.g. "10.0.0.0/24".
             * Pass `[]` to clear all allowed IPs.
             *
             */
            allowed_ips?: string[];
        }
        export interface SetIntegrationAppMappingRequest {
            /**
             * UUID of the integration app instance
             */
            app_id: string; // uuid
            /**
             * UUID of the integration app component instance
             */
            component_id: string; // uuid
            /**
             * If true, overwrites existing mapping. If false and mapping exists, returns 409 Conflict.
             */
            overwrite?: boolean;
        }
        /**
         * Exactly one of `payload` or `event_id` is required. `event_id` needs
         * `event_catalog_event` to name the event it belongs to.
         *
         */
        export interface SimulateOutboundMappingRequest {
            /**
             * The poll mapping expression to preview
             * example:
             * { "contract_number": contract.contract_number, "status": $mapValue($env.erp.statuses, contract.status) }
             */
            jsonata_expression: string;
            /**
             * A standardized event-catalog event to map as-is
             */
            payload?: {
                [name: string]: any;
            };
            /**
             * Id of a historical event-catalog event to load, hydrate and map
             */
            event_id?: string;
            /**
             * Event-catalog event name of `event_id` (required with `event_id`)
             * example:
             * contract.updated
             */
            event_catalog_event?: string;
        }
        export interface SimulateOutboundMappingResponse {
            /**
             * Whether the expression produced a deliverable payload
             */
            valid: boolean;
            /**
             * The payload a consumer would receive — present when valid
             */
            output?: {
                [name: string]: any;
            };
            error?: OutboundMappingSimulationError;
            /**
             * The `mapping_version` messages mapped by this expression carry
             * example:
             * 3f2a9c1b7d4e8f60
             */
            mapping_version: string;
            /**
             * The hydrated event the expression ran against — present when `event_id` was used
             */
            input?: {
                [name: string]: any;
            };
        }
        export interface SuggestErpImportUseCasesResponse {
            /**
             * Columns in the file. Present even when `suggestions` is empty.
             */
            file_columns: number;
            suggestions: ErpImportUseCaseSuggestion[];
        }
        export interface SuggestImportTemplatesResponse {
            /**
             * The file's columns. Present even when `suggestions` is empty.
             */
            file_columns: string[];
            suggestions: ImportTemplateSuggestion[];
        }
        export interface TestNotificationRequest {
            /**
             * The kind of notification to render and send.
             */
            kind: "alert" | "digest";
            /**
             * The alert type to render when kind=alert (e.g. critical_error, error_threshold).
             */
            type?: string;
            /**
             * Delivery channels to use; defaults to the integration's configured channels.
             */
            channels?: ("email" | "in_app")[];
        }
        export interface TestNotificationResponse {
            /**
             * Whether the test notification was accepted for delivery.
             */
            sent: boolean;
            /**
             * The calling user id the test was sent to (the only recipient).
             */
            recipient: string;
            /**
             * The channels the test was delivered on.
             */
            channels: string[];
            /**
             * The svc-notification-api message id, or null when not returned.
             */
            notification_id?: string | null;
        }
        export interface TimeSeriesBreakdownItemV2 {
            /**
             * Present when grouping by use_case_type
             */
            use_case_type?: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy";
            /**
             * Present when grouping by use_case. Unknown historical IDs are collapsed into "__unknown__"
             */
            use_case_id?: string;
            /**
             * Number of successful events in the breakdown item
             */
            success_count: number;
            /**
             * Number of error events in the breakdown item
             */
            error_count: number;
            /**
             * Number of warning events in the breakdown item
             */
            warning_count: number;
            /**
             * Always 0. The v2 pipeline has no `skipped` level; v1 `skipped` is normalised to `info`. Retained for backward compatibility — use `info_count`.
             */
            skipped_count: number;
            /**
             * Number of info-level events in the breakdown item
             */
            info_count: number;
            /**
             * Total events in the breakdown item
             */
            total_count: number;
        }
        export interface TimeSeriesBucket {
            /**
             * The start timestamp of the bucket
             */
            timestamp: string; // date-time
            /**
             * Inbound event counts for this bucket. Null when direction is outbound.
             */
            inbound?: {
                success_count?: number;
                error_count?: number;
                warning_count?: number;
                skipped_count?: number;
                total_count?: number;
            } | null;
            /**
             * Outbound event counts for this bucket. Null when direction is inbound.
             */
            outbound?: {
                success_count?: number;
                error_count?: number;
                pending_count?: number;
                total_count?: number;
            } | null;
        }
        export interface TimeSeriesBucketV2 {
            /**
             * Bucket start timestamp
             */
            timestamp: string; // date-time
            /**
             * Number of successful events in the bucket
             */
            success_count?: number;
            /**
             * Number of error events in the bucket
             */
            error_count?: number;
            /**
             * Number of warning events in the bucket
             */
            warning_count?: number;
            /**
             * Always 0. The v2 pipeline has no `skipped` level; v1 `skipped` is normalised to `info`. Retained for backward compatibility — use `info_count`.
             */
            skipped_count?: number;
            /**
             * Number of info-level events in the bucket
             */
            info_count?: number;
            /**
             * Total events in the bucket
             */
            total_count: number;
            /**
             * Statistics breakdown by the requested group_by field for this bucket
             */
            breakdown?: TimeSeriesBreakdownItemV2[];
        }
        export interface TriggerErpActionRequest {
            /**
             * Unique identifier of the current automation execution
             */
            execution_id: string;
            /**
             * Identifier of the organization where the automation is executed
             */
            org_id: string;
            /**
             * Identifier of the self-service webhook configuration
             */
            webhook_id: string;
            /**
             * Identifier of the automation flow that triggered the action
             */
            flow_id: string;
            /**
             * ISO-8601 timestamp when the webhook event was created
             */
            created_at: string; // date-time
            /**
             * Identifier of the automation action being executed
             */
            action_id: string;
            /**
             * Identifier of the specific automation flow action instance
             */
            flow_action_id: string;
            /**
             * Human readable name of the automation flow
             */
            flow_name: string;
            /**
             * Identifier of the entity activity related to this trigger
             */
            activity_id: string;
            /**
             * Identifier of the entity referenced by the activity
             */
            entity_id: string;
        }
        export interface TriggerWebhookResp {
            status_code?: string;
            message?: string;
            body?: {
                [key: string]: any;
            };
            code?: string;
            status?: "succeeded" | "failed";
            start_date?: string;
            end_date?: string;
            event_id?: string;
        }
        /**
         * Developer-provided type annotations for a use case's request and response fields
         */
        export interface TypeAnnotations {
            /**
             * Type annotations for request fields, keyed by dot-path (e.g., "vendors[].id" -> "string")
             */
            request?: {
                [name: string]: string;
            };
            /**
             * Type annotations for response fields
             */
            response?: {
                [name: string]: string;
            };
        }
        /**
         * Describes the inferred type shape of a JSONata expression
         */
        export interface TypeDescriptor {
            kind: "object" | "array" | "string" | "number" | "boolean" | "null" | "unknown" | "union";
            /**
             * For kind=object, the properties and their type descriptors
             */
            properties?: {
                [name: string]: /* Describes the inferred type shape of a JSONata expression */ TypeDescriptor;
            };
            /**
             * For kind=array, the type of array items
             */
            items?: {
                kind: "object" | "array" | "string" | "number" | "boolean" | "null" | "unknown" | "union";
                /**
                 * For kind=object, the properties and their type descriptors
                 */
                properties?: {
                    [name: string]: /* Describes the inferred type shape of a JSONata expression */ TypeDescriptor;
                };
                /**
                 * For kind=array, the type of array items
                 */
                items?: any;
                /**
                 * For kind=unknown, the JSONata path that produced this value
                 */
                source?: string;
                /**
                 * For kind=union, the variant types
                 */
                variants?: /* Describes the inferred type shape of a JSONata expression */ TypeDescriptor[];
            };
            /**
             * For kind=unknown, the JSONata path that produced this value
             */
            source?: string;
            /**
             * For kind=union, the variant types
             */
            variants?: /* Describes the inferred type shape of a JSONata expression */ TypeDescriptor[];
        }
        export interface UnblockOutboundStreamRequest {
            /**
             * Operator reason recorded on the dead-lettered head
             */
            reason?: string;
        }
        export interface UnblockOutboundStreamResponse {
            /**
             * Whether a blocked head was skipped (false = no-op, stream was not blocked)
             */
            unblocked: boolean;
            /**
             * Message id of the skipped head — present only when unblocked is true
             */
            dead_lettered_id?: string;
        }
        export interface UpdateFileProxyUseCaseRequest {
            /**
             * Use case name
             */
            name?: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Can only be set once on use cases that don't have a slug yet. Immutable after being set.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled?: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type
             */
            type?: "file_proxy";
            configuration?: /**
             * Configuration for file_proxy use cases. Defines how to authenticate and move files
             * between epilot and an external document system, in either direction (see `direction`).
             *
             * **Download** (`direction: download`, the default) fetches a file from the external system
             * and serves it to a browser. The download URL always requires `orgId`, `integrationId`, and
             * either `useCaseSlug` (recommended) or `useCaseId` (legacy UUID) as query parameters.
             * The `orgId` is included in the signed URL to establish organization context without
             * requiring authentication. Additional use-case-specific parameters are declared in the
             * `params` array. `response` is REQUIRED for download use cases.
             *
             * **Upload** (`direction: upload`) pushes epilot files to the external system. It is not
             * reachable over the download endpoint; an outbound use case points at it via a `file_proxy`
             * delivery, and this configuration owns everything about what gets sent: `fan_out` decides
             * how many deliveries one event produces, and every step builds its own request body with
             * `body_jsonata` — or leaves it empty to send the delivery's files unchanged.
             * `upload` is REQUIRED and `response` MUST be omitted.
             *
             * Two expression languages, split by what they produce. **Handlebars composes strings**:
             * `url` and `headers` on upload, plus a form-encoded, XML or plain-text `body` on
             * download. **JSONata produces data**: `body_jsonata` and the per-step `enabled`.
             * JSONata omits keys whose value is undefined, so an optional field needs no conditional
             * guard — it is simply absent from the serialized body.
             *
             * Handlebars templates are rendered EXACTLY ONCE, against a single context holding `env`,
             * `file_data`, `steps` and `auth_token`. Writing
             * `{{ env.some_var }}` resolves it. The legacy `\{{ env.some_var }}` escape belongs to the
             * two-pass renderer and is NOT rewritten here — it renders as the literal text
             * `{{ env.some_var }}`, which is rejected (see below) rather than shipped.
             *
             * Two guards run on every rendered upload template, because single-pass rendering fails
             * quietly by default. Both are terminal, and each names what to fix:
             *
             * - **residual `{{` after rendering** — a configuration still carrying the `\{{` escape.
             *   Rewrite it without the backslash.
             * - **a referenced `env` key absent from the environment** — checked BEFORE the URL is
             *   parsed, because an empty value in host position turns
             *   `https://{{env.host}}/document/import` into `https:///document/import`, whose host
             *   then parses as `document`. Provision the environment variable. A key that exists and
             *   is legitimately empty is fine; only absence fails.
             *
             * OpenAPI 3.0 cannot express this conditional requiredness, so it is enforced by the
             * server-side validator, which returns an explicit message naming the offending field.
             *
             */
            FileProxyUseCaseConfiguration;
        }
        export interface UpdateInboundUseCaseRequest {
            /**
             * Use case name
             */
            name?: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Can only be set once on use cases that don't have a slug yet. Immutable after being set.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled?: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type
             */
            type?: "inbound";
            configuration?: /* Configuration for inbound use cases (ERP to epilot) */ InboundIntegrationEventConfiguration;
        }
        export type UpdateIntegrationRequest = IntegrationEditableFields;
        export interface UpdateManagedCallUseCaseRequest {
            /**
             * Use case name
             */
            name?: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Can only be set once on use cases that don't have a slug yet. Immutable after being set.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled?: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type for managed API calls
             */
            type?: "managed_call";
            configuration?: /* Configuration for managed_call use cases. Defines a single API operation with JSONata mapping. */ ManagedCallOperationConfig;
            type_annotations?: /* Developer-provided type annotations for a use case's request and response fields */ TypeAnnotations;
        }
        export interface UpdateOutboundUseCaseRequest {
            /**
             * Use case name
             */
            name?: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Can only be set once on use cases that don't have a slug yet. Immutable after being set.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled?: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type
             */
            type?: "outbound";
            configuration?: /* Configuration for outbound use cases. Defines the event that triggers the flow and the webhook mappings. */ OutboundIntegrationEventConfiguration;
        }
        export interface UpdateSecureProxyUseCaseRequest {
            /**
             * Use case name
             */
            name?: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Can only be set once on use cases that don't have a slug yet. Immutable after being set.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled?: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
            /**
             * Use case type
             */
            type?: "secure_proxy";
            configuration?: /**
             * Configuration for secure_proxy use cases. Defines how to route requests through a secure VPC.
             *
             */
            SecureProxyUseCaseConfiguration;
        }
        export type UpdateUseCaseRequest = UpdateInboundUseCaseRequest | UpdateOutboundUseCaseRequest | UpdateFileProxyUseCaseRequest | UpdateManagedCallUseCaseRequest | UpdateSecureProxyUseCaseRequest;
        export interface UpdateUseCaseRequestBase {
            /**
             * Use case name
             */
            name?: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Can only be set once on use cases that don't have a slug yet. Immutable after being set.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Whether the use case is enabled
             */
            enabled?: boolean;
            /**
             * Optional description of this change (like a commit message)
             */
            change_description?: string;
        }
        export interface UpsertDocumentationPageRequest {
            title: string;
            /**
             * Markdown source of the page
             */
            content: string;
        }
        export interface UpsertImportTemplateRequest {
            name: string;
            description?: string;
            mapping: /* Configuration for inbound use cases (ERP to epilot) */ InboundIntegrationEventConfiguration;
            source_mapping?: /* What the mapping was made from, stored as given and returned unchanged: e.g. the column mapping and value transformations of the client that built `mapping`, so the template can be applied to a new raw file again. The import engine never reads it. */ ImportTemplateSourceMapping;
            group_by_column?: /* A file column whose value groups rows: rows with the same value are written one after another, in file order, while rows of different groups are written in parallel. Rows that create or relate the same entity belong in one group, or two of them can each find no existing entity and both create it. A row with an empty cell is a group of its own. Without it, every row is a group of its own. Part of the version: changing it adds a version, like a changed mapping. */ ImportTemplateGroupByColumn;
        }
        /**
         * Request to create or update an integration with embedded use cases (upsert).
         * This is a declarative operation - the request represents the desired state.
         *
         */
        export interface UpsertIntegrationWithUseCasesRequest {
            /**
             * Integration name
             */
            name: string;
            /**
             * Optional description of the integration
             */
            description?: string;
            /**
             * List of access token IDs associated with this integration
             */
            access_token_ids?: string[];
            /**
             * List of app IDs associated with this integration
             */
            app_ids?: string[];
            /**
             * Configuration defining environment variables needed by this integration. Values are stored in the Environments API.
             */
            environment_config?: EnvironmentFieldConfig[];
            /**
             * Re-usable key/value maps (e.g. salutation codes) declared by this integration (max 50). Each map is synced to the Environments API as a non-secret variable of type `JSON` and is available in JSONata mappings as `$env.<key>`, together with the `$mapValue(map, key, default)` and `$mapKey(map, value, default)` helpers.
             *
             */
            maps?: /**
             * A flat key/value map stored as an Environments API variable of type `JSON`. Values must be strings, numbers, booleans or null; the serialised map must not exceed 32 KB.
             *
             */
            IntegrationMap[];
            settings?: /* Settings for the integration */ IntegrationSettings;
            /**
             * Type of integration. "erp" is the ERP integration with inbound/outbound use cases. "connector" is for complex proxy integrations with external APIs. "file_import" backs an import template (see /v2/import-templates). These are managed through that API and left out of the integration lists.
             *
             */
            integration_type?: "erp" | "connector" | "file_import";
            connector_config?: /* Shared configuration for connector-type integrations */ ConnectorConfig;
            /**
             * If true, integration is displayed in read-only mode in the UI to discourage changes
             */
            protected?: boolean;
            config_push?: /**
             * Config push: whether the integration's middleware takes lifecycle webhooks (`CREATE` with apiKey and signing secret, signed `UPDATE` and `DELETE`; see `bootstrapIntegrationLifecycle`), and the environments they can go to. Part of the integration's definition, the same in every org; each org picks an environment with `config_push_environment`. Absent or disabled: the Integration Hub offers no bootstrap for the integration.
             *
             */
            IntegrationConfigPush;
            /**
             * Slug of the org role the middleware's apiKey gets when the integration is bootstrapped (see `config_push`). Keep it narrow: it is what a leaked key can do.
             *
             */
            api_key_role?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The `config_push.environments` id this org's lifecycle webhooks go to (e.g. the external system's test or production instance). Org-specific: config sync between orgs keeps the target org's choice. Optional when only one environment is declared.
             *
             */
            config_push_environment?: string; // ^[a-z0-9][a-z0-9_-]{0,63}$
            /**
             * The manifest IDs associated with this integration
             */
            _manifest?: string[];
            /**
             * Full list of use cases (declarative). This replaces ALL existing use cases.
             * - Use cases with an `id` field matching an existing use case will be updated
             * - Use cases without an `id` or with a non-matching `id` will be created
             * - Existing use cases not in this list will be deleted
             *
             */
            use_cases?: EmbeddedUseCaseRequest[];
        }
        export type UseCase = InboundUseCase | OutboundUseCase | FileProxyUseCase | ManagedCallUseCase | SecureProxyUseCase;
        export interface UseCaseBase {
            /**
             * Unique identifier for the use case
             */
            id: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name
             */
            name: string;
            /**
             * URL-safe identifier for the use case. Recommended for portable cross-environment referencing. Unique per integration. Immutable after creation. Lowercase alphanumeric, hyphens, and underscores only.
             *
             */
            slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Use case type
             */
            type: "inbound" | "outbound" | "file_proxy" | "managed_call" | "secure_proxy";
            enabled: boolean;
            /**
             * Reason given for the update that produced the current version. Absent when the update supplied none — it is not inherited from the previous version.
             *
             */
            change_description?: string;
            /**
             * User ID recorded for the update that produced the current version. Absent when the update had no user context, e.g. an automated sync. When an app or AI agent made the update (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp when the use case was last updated
             */
            updated_at: string; // date-time
        }
        /**
         * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
         *
         */
        export interface UseCaseChangeActor {
            type: "app" | "agent";
            /**
             * ID of the installed app (type `app`)
             */
            app_id?: string;
            /**
             * ID of the AI agent (type `agent`)
             */
            agent_id?: string;
            /**
             * Display name the AI agent registered with (type `agent`); self-declared
             */
            agent_name?: string;
        }
        export type UseCaseHistoryEntry = InboundUseCaseHistoryEntry | OutboundUseCaseHistoryEntry | FileProxyUseCaseHistoryEntry | ManagedCallUseCaseHistoryEntry | SecureProxyUseCaseHistoryEntry;
        export interface UseCaseHistoryEntryBase {
            /**
             * Unique identifier for this history entry
             */
            id: string; // uuid
            /**
             * Reference to the parent use case
             */
            useCaseId: string; // uuid
            /**
             * Parent integration ID
             */
            integrationId: string; // uuid
            /**
             * Use case name at this point in history
             */
            name: string;
            /**
             * Use case slug at this point in history
             */
            slug?: string;
            /**
             * Whether the use case was enabled at this point in history
             */
            enabled: boolean;
            /**
             * Description of the change that was made at this point in history
             */
            change_description?: string;
            /**
             * User ID of the user who made the change that produced this history entry. When an app or AI agent made the change (`changed_by_actor`), the user it acted on behalf of.
             *
             */
            changed_by?: string;
            changed_by_actor?: /**
             * The app or AI agent that made the change on behalf of the user in `changed_by`, taken from the `actor` claim of its access token. Absent when a user made the change directly.
             *
             */
            UseCaseChangeActor;
            /**
             * ISO-8601 timestamp when the use case was originally created
             */
            created_at: string; // date-time
            /**
             * ISO-8601 timestamp of this historical snapshot (before the update)
             */
            updated_at: string; // date-time
            /**
             * ISO-8601 timestamp when this history entry was created
             */
            history_created_at: string; // date-time
        }
        /**
         * Scaffolded type descriptors for a single use case
         */
        export interface UseCaseTypePreview {
            slug: string;
            name?: string;
            request_shape: /* Describes the inferred type shape of a JSONata expression */ TypeDescriptor;
            response_shape: /* Describes the inferred type shape of a JSONata expression */ TypeDescriptor;
            existing_annotations?: /* Developer-provided type annotations for a use case's request and response fields */ TypeAnnotations;
        }
        export interface ValidateErpImportRequest {
            integration_id: string;
            /**
             * An inbound use case's slug, unique within its integration.
             */
            use_case_slug: string;
        }
        export interface ValidateImportRequest {
            /**
             * The import template whose mapping reads this file.
             */
            template_id: string;
        }
        /**
         * Push delivery of the transformed event to a webhook via svc-webhooks
         */
        export interface WebhookDeliveryConfig {
            /**
             * Delivery mechanism type
             */
            type: "webhook";
            /**
             * Reference to the webhook configuration in svc-webhooks
             */
            webhook_id: string;
            /**
             * Cached webhook name for display purposes
             */
            webhook_name?: string;
            /**
             * Cached webhook URL for display purposes
             */
            webhook_url?: string;
        }
        export interface WebhookStatus {
            /**
             * Unique identifier for the webhook
             */
            webhookId: string;
            /**
             * Human-readable name of the webhook
             */
            webhookName?: string;
            /**
             * Whether the webhook is enabled. Null if the API is unreachable.
             */
            enabled?: boolean | null;
        }
    }
}
export declare namespace Paths {
    namespace AbortErpImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export type $202 = Components.Schemas.ErpImportJob;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace AbortImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export type $202 = Components.Schemas.ImportJob;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace AckOutboundMessages {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.AckOutboundMessagesRequest;
        namespace Responses {
            export type $200 = Components.Schemas.AckOutboundMessagesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace AcknowledgeTracking {
        export interface RequestBody {
            /**
             * Unique identifier of the ERP tracking record to acknowledge
             */
            ack_id: string;
        }
        namespace Responses {
            export interface $200 {
                message?: string;
            }
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $500 {
            }
        }
    }
    namespace BootstrapIntegrationLifecycle {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export type $200 = /* One lifecycle webhook delivery, without its body */ Components.Schemas.IntegrationLifecycleDelivery;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $422 = Components.Responses.InvalidLifecycleSettings;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace CommitTypes {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.CommitTypesRequest;
        namespace Responses {
            export type $200 = Components.Schemas.CommitTypesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace CreateErpImport {
        export type RequestBody = /* Register an already-uploaded file as an import. The use case is chosen later, via `:validate` — upload and interpretation are separate decisions. */ Components.Schemas.CreateErpImportRequest;
        namespace Responses {
            export type $200 = Components.Schemas.CreateErpImportResponse;
            export type $201 = Components.Schemas.CreateErpImportResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace CreateImport {
        export type RequestBody = /* Register an already-uploaded file as an import. The import template is chosen later, via `:validate` — upload and interpretation are separate decisions. */ Components.Schemas.CreateImportRequest;
        namespace Responses {
            export type $200 = Components.Schemas.CreateImportResponse;
            export type $201 = Components.Schemas.CreateImportResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace CreateImportTemplate {
        export type RequestBody = Components.Schemas.UpsertImportTemplateRequest;
        namespace Responses {
            export type $201 = /* A saved mapping from file columns to entities. `mapping.entities[].fields[].field` names a file column. */ Components.Schemas.ImportTemplate;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace CreateIntegration {
        export type RequestBody = Components.Schemas.CreateIntegrationRequest;
        namespace Responses {
            export type $201 = Components.Schemas.Integration;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace CreateIntegrationV2 {
        export type RequestBody = /**
         * Request to create or update an integration with embedded use cases (upsert).
         * This is a declarative operation - the request represents the desired state.
         *
         */
        Components.Schemas.UpsertIntegrationWithUseCasesRequest;
        namespace Responses {
            export type $201 = /* Integration with embedded use cases for atomic CRUD operations */ Components.Schemas.IntegrationWithUseCases;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace CreateUseCase {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.CreateUseCaseRequest;
        namespace Responses {
            export type $201 = Components.Schemas.UseCase;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteBulkImportWindow {
        namespace Responses {
            export interface $204 {
            }
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteDocumentationPage {
        namespace Parameters {
            export type DocId = string; // ^(general|[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            docId: Parameters.DocId /* ^(general|[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$ */;
        }
        namespace Responses {
            export interface $200 {
                message?: string;
            }
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteErpImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export interface $204 {
            }
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export interface $204 {
            }
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteImportTemplate {
        namespace Parameters {
            export type TemplateId = string;
        }
        export interface PathParameters {
            templateId: Parameters.TemplateId;
        }
        namespace Responses {
            export interface $204 {
            }
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteIntegration {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export interface $200 {
                message?: string;
            }
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteIntegrationAppMapping {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.DeleteIntegrationAppMappingRequest;
        namespace Responses {
            export interface $200 {
                message?: string;
            }
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteIntegrationV2 {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export interface $200 {
                message?: string;
            }
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteUseCase {
        namespace Parameters {
            export type IntegrationId = string; // uuid
            export type UseCaseId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            useCaseId: Parameters.UseCaseId /* uuid */;
        }
        namespace Responses {
            export interface $200 {
                message?: string;
            }
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DownloadErpImportFile {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ErpImportDownload;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DownloadImportFile {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ErpImportDownload;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ExecuteErpImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        export type RequestBody = /* Confirmation options. Required only when the verdict carries warnings — a clean import needs no body at all. */ Components.Schemas.ExecuteErpImportRequest;
        namespace Responses {
            export type $202 = Components.Schemas.ErpImportJob;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Schemas.ErrorResponseBase;
            export type $422 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ExecuteImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        export type RequestBody = /* Confirmation options. Required only when the verdict carries warnings — a clean import needs no body at all. */ Components.Schemas.ExecuteImportRequest;
        namespace Responses {
            export type $202 = Components.Schemas.ImportJob;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Schemas.ErrorResponseBase;
            export type $422 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GenerateTypes {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.GenerateTypesRequest;
        namespace Responses {
            export type $200 = Components.Schemas.GenerateTypesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GenerateTypesPreview {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.GenerateTypesPreviewResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetAssociatedMonitoringEvents {
        namespace Parameters {
            export type EventId = string;
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            eventId: Parameters.EventId;
        }
        namespace Responses {
            export type $200 = Components.Responses.GetAssociatedMonitoringEventsResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetBulkImportWindow {
        namespace Responses {
            export type $200 = Components.Schemas.BulkImportWindowStatus;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetDocumentationPage {
        namespace Parameters {
            export type DocId = string; // ^(general|[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            docId: Parameters.DocId /* ^(general|[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$ */;
        }
        namespace Responses {
            export type $200 = /* A markdown documentation page of an integration */ Components.Schemas.DocumentationPage;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetEntitySyncStatus {
        namespace Parameters {
            export type EntityId = string; // uuid
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            entityId: Parameters.EntityId /* uuid */;
        }
        export interface QueryParameters {
            integration_id?: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.EntitySyncStatusResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetErpImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ErpImportJob;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetErpImportPreview {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export type $200 = /* Sample of the file's first rows, using the same parser as `:validate`. Registration refuses a file it cannot read, so a created job always includes this. */ Components.Schemas.ErpImportFilePreview;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetErpUpdateEvent {
        namespace Parameters {
            export type EventId = string;
        }
        export interface PathParameters {
            event_id: Parameters.EventId;
        }
        namespace Responses {
            export type $200 = /* One interactive event's processing record. */ Components.Schemas.ErpUpdateEventStatus;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ImportJob;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetImportResults {
        namespace Parameters {
            export type Cursor = string;
            export type ImportId = string;
            export type Limit = number;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ImportResults;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetImportTemplate {
        namespace Parameters {
            export type TemplateId = string;
        }
        export interface PathParameters {
            templateId: Parameters.TemplateId;
        }
        namespace Responses {
            export type $200 = /* A saved mapping from file columns to entities. `mapping.entities[].fields[].field` names a file column. */ Components.Schemas.ImportTemplate;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetIntegration {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.Integration;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetIntegrationConfig {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export type $200 = /* The configuration of an integration, as served to its middleware */ Components.Schemas.IntegrationConfig;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetIntegrationLifecycle {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export type $200 = /* The bootstrap status of an integration's middleware */ Components.Schemas.IntegrationLifecycle;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetIntegrationV2 {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export type $200 = /* Integration with embedded use cases for atomic CRUD operations */ Components.Schemas.IntegrationWithUseCases;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetMonitoringRunCompletionV2 {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.GetMonitoringRunCompletionV2Request;
        namespace Responses {
            export type $200 = Components.Schemas.MonitoringRunCompletionV2Response;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetMonitoringStats {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.GetMonitoringStatsRequest;
        namespace Responses {
            export type $200 = Components.Responses.GetMonitoringStatsResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetMonitoringStatsV2 {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.GetMonitoringStatsV2Request;
        namespace Responses {
            export type $200 = Components.Responses.GetMonitoringStatsV2Response;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetMonitoringTimeSeries {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.GetMonitoringTimeSeriesRequest;
        namespace Responses {
            export type $200 = Components.Responses.GetMonitoringTimeSeriesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetMonitoringTimeSeriesV2 {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.GetMonitoringTimeSeriesV2Request;
        namespace Responses {
            export type $200 = Components.Responses.GetMonitoringTimeSeriesV2Response;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetMonitoringTraceByCorrelation {
        namespace Parameters {
            export type CorrelationId = string;
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            correlationId: Parameters.CorrelationId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.MonitoringTraceResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetNotificationStatus {
        namespace Parameters {
            export type Include = "baseline_series";
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export interface QueryParameters {
            include?: Parameters.Include;
        }
        namespace Responses {
            export type $200 = Components.Schemas.NotificationStatusResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetOutboundStatus {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.OutboundStatusResponse;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetSecureProxyWhitelist {
        namespace Parameters {
            export type IntegrationId = string; // uuid
            export type UseCaseId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            useCaseId: Parameters.UseCaseId /* uuid */;
        }
        namespace Responses {
            export type $200 = /**
             * Current whitelist state for a secure_proxy use case. vpc_mode is read-only
             * context so the UI can show the user what mode the pool is in.
             *
             */
            Components.Schemas.SecureProxyWhitelist;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
        }
    }
    namespace GetUseCase {
        namespace Parameters {
            export type IntegrationId = string; // uuid
            export type UseCaseId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            useCaseId: Parameters.UseCaseId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.UseCase;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace IngestExternalMonitoringEvents {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.IngestExternalMonitoringEventsRequest;
        namespace Responses {
            export type $202 = Components.Schemas.IngestExternalMonitoringEventsResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListDocumentationPages {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export interface $200 {
                pages: /* Documentation page metadata without the markdown content */ Components.Schemas.DocumentationPageSummary[];
            }
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListErpImports {
        namespace Parameters {
            export type Cursor = string;
            export type Limit = number;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ErpImportList;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListErpUpdateCorrelations {
        namespace Parameters {
            export type Cursor = string;
            export type IntegrationId = string; // uuid ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$
            export type Limit = number;
        }
        export interface QueryParameters {
            integration_id?: Parameters.IntegrationId /* uuid ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$ */;
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.CorrelationStatusList;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListImportTemplates {
        namespace Parameters {
            export type Cursor = string;
            export type Limit = number;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ImportTemplateList;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListImports {
        namespace Parameters {
            export type Cursor = string;
            export type Limit = number;
            export type TemplateId = string;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
            template_id?: Parameters.TemplateId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ImportList;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListIntegrations {
        namespace Responses {
            export interface $200 {
                integrations: Components.Schemas.Integration[];
            }
            export type $401 = Components.Responses.Unauthorized;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListIntegrationsV2 {
        namespace Responses {
            export interface $200 {
                integrations: /* Integration with embedded use cases for atomic CRUD operations */ Components.Schemas.IntegrationWithUseCases[];
            }
            export type $401 = Components.Responses.Unauthorized;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListNotificationHistory {
        namespace Parameters {
            export type Cursor = string;
            export type IntegrationId = string; // uuid
            export type Limit = number;
            export type Type = string;
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export interface QueryParameters {
            cursor?: Parameters.Cursor;
            limit?: Parameters.Limit;
            type?: Parameters.Type;
        }
        namespace Responses {
            export type $200 = Components.Schemas.NotificationHistoryResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListOutboundDlqMessages {
        namespace Parameters {
            export type IntegrationId = string; // uuid
            export type Limit = number;
            export type NextToken = string;
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            next_token?: Parameters.NextToken;
        }
        namespace Responses {
            export type $200 = Components.Schemas.OutboundDlqListResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListSecureProxies {
        namespace Responses {
            export interface $200 {
                secure_proxies: Components.Schemas.SecureProxySummary[];
            }
            export type $401 = Components.Responses.Unauthorized;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListSecureProxyWhitelistHistory {
        namespace Parameters {
            export type IntegrationId = string; // uuid
            export type Limit = number;
            export type UseCaseId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            useCaseId: Parameters.UseCaseId /* uuid */;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * Entries are `SecureProxyUseCaseHistoryEntry` in reverse
                 * chronological order (newest first). Entries older than the
                 * requested `limit` are not returned.
                 *
                 */
                history: Components.Schemas.SecureProxyUseCaseHistoryEntry[];
            }
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListUseCaseHistory {
        namespace Parameters {
            export type Cursor = string;
            export type IntegrationId = string; // uuid
            export type UseCaseId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            useCaseId: Parameters.UseCaseId /* uuid */;
        }
        export interface QueryParameters {
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * History entries in reverse chronological order (newest first)
                 */
                history: Components.Schemas.UseCaseHistoryEntry[];
                /**
                 * Opaque cursor for fetching the next page. Absent if no more pages.
                 */
                next_cursor?: string;
            }
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListUseCases {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export interface $200 {
                use_cases: Components.Schemas.UseCase[];
            }
            export type $401 = Components.Responses.Unauthorized;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ManagedCallExecute {
        namespace Parameters {
            export type Slug = string; // ^[a-z0-9][a-z0-9_-]*$
        }
        export interface PathParameters {
            slug: Parameters.Slug /* ^[a-z0-9][a-z0-9_-]*$ */;
        }
        export type RequestBody = Components.Schemas.ManagedCallExecuteRequest;
        namespace Responses {
            export type $200 = /**
             * The response from a managed call execution.
             * On success, returns the JSONata-mapped response data directly (no wrapper).
             * The shape is entirely defined by your response_mapping JSONata expression.
             * If no response_mapping is configured, returns the raw external API response.
             * Check the X-Inbound-Event-Id header for inbound pipeline tracking when inbound routing is configured.
             *
             */
            Components.Schemas.ManagedCallExecuteResponse;
            export type $400 = Components.Schemas.ManagedCallErrorResponse;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
            export type $502 = Components.Schemas.ManagedCallErrorResponse;
        }
    }
    namespace NotifyIntegrationConfigChanged {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        namespace Responses {
            export type $200 = /* One lifecycle webhook delivery, without its body */ Components.Schemas.IntegrationLifecycleDelivery;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $422 = Components.Responses.InvalidLifecycleSettings;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace PollOutboundMessages {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.PollOutboundMessagesRequest;
        namespace Responses {
            export type $200 = Components.Schemas.PollOutboundMessagesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ProcessErpUpdatesEvents {
        export interface RequestBody {
            /**
             * UUID that identifies the specific integration app instance
             */
            app_id: string; // uuid
            /**
             * UUID that identifies the specific integration app component instance
             */
            component_id: string; // uuid
            /**
             * Metadata to be passed along with the events
             */
            meta: {
                [name: string]: any;
                /**
                 * ID that identifies the specific request for debugging purposes
                 */
                correlation_id?: string;
            };
            /**
             * List of ERP events to process. At most 10,000 per request (400 above that).
             */
            events: Components.Schemas.ErpEvent[];
        }
        namespace Responses {
            export type $200 = Components.Responses.ERPUpdatesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $422 = Components.Responses.ERPUpdatesResponse;
            export type $429 = Components.Responses.ERPUpdatesRetryableResponse;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.IngestRetryLater;
        }
    }
    namespace ProcessErpUpdatesEventsV2 {
        export type RequestBody = Components.Schemas.ErpUpdatesEventsV2Request;
        namespace Responses {
            export type $200 = Components.Responses.ERPUpdatesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $422 = Components.Responses.ERPUpdatesResponse;
            export type $429 = Components.Responses.ERPUpdatesRetryableResponse;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.IngestRetryLater;
        }
    }
    namespace ProcessErpUpdatesEventsV3 {
        export type RequestBody = Components.Schemas.ErpUpdatesEventsV3Request;
        namespace Responses {
            export type $200 = Components.Responses.ERPUpdatesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $422 = Components.Responses.ERPUpdatesResponse;
            export type $429 = Components.Responses.ERPUpdatesRetryableResponse;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.IngestRetryLater;
        }
    }
    namespace PutBulkImportWindow {
        export type RequestBody = Components.Schemas.BulkImportWindowRequest;
        namespace Responses {
            export type $200 = Components.Schemas.BulkImportWindow;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $409 = Components.Schemas.BulkImportWindowRefusal;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace QueryAccessLogs {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.QueryAccessLogsRequest;
        namespace Responses {
            export type $200 = Components.Responses.QueryAccessLogsResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace QueryErpUpdateEvents {
        namespace Parameters {
            export type CorrelationId = string; // ^[A-Za-z0-9_-]{1,255}$
            export type Wait = number;
            export type WaitForEntities = string[];
            export type WaitForUseCases = string[];
        }
        export interface QueryParameters {
            correlation_id: Parameters.CorrelationId /* ^[A-Za-z0-9_-]{1,255}$ */;
            wait?: Parameters.Wait;
            wait_for_entities?: Parameters.WaitForEntities;
            wait_for_use_cases?: Parameters.WaitForUseCases;
        }
        namespace Responses {
            export type $200 = /* One correlation's summary. */ Components.Schemas.CorrelationWaitResult;
            export type $400 = Components.Schemas.CorrelationWaitBadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $429 = Components.Responses.CorrelationWaitRejected;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace QueryEvents {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.QueryEventsRequest;
        namespace Responses {
            export type $200 = Components.Responses.QueryEventsResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace QueryInboundMonitoringEvents {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.QueryInboundMonitoringEventsRequest;
        namespace Responses {
            export type $200 = Components.Responses.QueryInboundMonitoringEventsResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace QueryMonitoringEventsV2 {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.QueryMonitoringEventsV2Request;
        namespace Responses {
            export type $200 = Components.Responses.QueryMonitoringEventsV2Response;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace QueryOutboundMonitoringEvents {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.QueryOutboundMonitoringEventsRequest;
        namespace Responses {
            export type $200 = Components.Responses.QueryOutboundMonitoringEventsResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace RedriveOutboundDlqMessages {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.RedriveOutboundDlqRequest;
        namespace Responses {
            export type $200 = Components.Schemas.RedriveOutboundDlqResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ReplayEvents {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.ReplayEventsRequest;
        namespace Responses {
            export type $200 = Components.Responses.ReplayEventsResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.IngestRetryLater;
        }
    }
    namespace SecureProxy {
        export type RequestBody = Components.Schemas.SecureProxyRequest;
        namespace Responses {
            export type $200 = Components.Schemas.SecureProxyResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Schemas.ErrorResponseBase;
            export type $502 = /* Error payload returned when epilot could not obtain an HTTP response from the proxied target. The failure is epilot-generated (HTTP 502) but the cause is usually remote-side; `code`/`reason` make that attributable. */ Components.Schemas.SecureProxyUpstreamError;
            export type $503 = Components.Schemas.ErrorResponseBase;
            export type $504 = Components.Schemas.ErrorResponseBase;
        }
    }
    namespace SetIntegrationAppMapping {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.SetIntegrationAppMappingRequest;
        namespace Responses {
            export type $200 = Components.Schemas.IntegrationAppMapping;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $409 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace SimulateDirect {
        export type RequestBody = /**
         * Request for a direct-mode dry run: the `direct: true` use case configuration to test
         * against, and the payload to validate and translate.
         *
         */
        Components.Schemas.DirectSimulationRequest;
        namespace Responses {
            export type $200 = /**
             * Result of a direct-mode dry run. `valid: false` responses list EVERY violation found
             * across all operations in `errors`. `valid: true` responses preview the internal updates
             * the pipeline would apply, plus non-blocking `warnings`.
             *
             */
            Components.Schemas.DirectSimulationResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $422 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace SimulateMapping {
        export type RequestBody = Components.Schemas.MappingSimulationRequest;
        namespace Responses {
            export type $200 = Components.Schemas.MappingSimulationResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $422 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace SimulateMappingV2 {
        export type RequestBody = /**
         * Request for v2 mapping simulation. Uses the same configuration format stored in integration use case resources,
         * making it easier to test configurations before saving them.
         *
         */
        Components.Schemas.MappingSimulationV2Request;
        namespace Responses {
            export type $200 = Components.Schemas.MappingSimulationResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $422 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace SimulateOutboundMapping {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = /**
         * Exactly one of `payload` or `event_id` is required. `event_id` needs
         * `event_catalog_event` to name the event it belongs to.
         *
         */
        Components.Schemas.SimulateOutboundMappingRequest;
        namespace Responses {
            export type $200 = Components.Schemas.SimulateOutboundMappingResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace SuggestErpImportUseCases {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.SuggestErpImportUseCasesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace SuggestImportTemplates {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.SuggestImportTemplatesResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace TestSendNotification {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.TestNotificationRequest;
        namespace Responses {
            export type $202 = Components.Schemas.TestNotificationResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
            export type $502 = Components.Schemas.TestNotificationResponse;
        }
    }
    namespace TriggerErp {
        export type RequestBody = Components.Schemas.TriggerErpActionRequest;
        namespace Responses {
            export type $200 = Components.Responses.TriggerWebhookResponse;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $500 {
            }
        }
    }
    namespace UnblockOutboundStream {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.UnblockOutboundStreamRequest;
        namespace Responses {
            export type $200 = Components.Schemas.UnblockOutboundStreamResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace UpdateImportTemplate {
        namespace Parameters {
            export type TemplateId = string;
        }
        export interface PathParameters {
            templateId: Parameters.TemplateId;
        }
        export type RequestBody = Components.Schemas.UpsertImportTemplateRequest;
        namespace Responses {
            export type $200 = /* A saved mapping from file columns to entities. `mapping.entities[].fields[].field` names a file column. */ Components.Schemas.ImportTemplate;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace UpdateIntegration {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.UpdateIntegrationRequest;
        namespace Responses {
            export type $200 = Components.Schemas.Integration;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace UpdateIntegrationV2 {
        namespace Parameters {
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
        }
        export type RequestBody = /**
         * Request to create or update an integration with embedded use cases (upsert).
         * This is a declarative operation - the request represents the desired state.
         *
         */
        Components.Schemas.UpsertIntegrationWithUseCasesRequest;
        namespace Responses {
            export type $200 = /* Integration with embedded use cases for atomic CRUD operations */ Components.Schemas.IntegrationWithUseCases;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace UpdateSecureProxyWhitelist {
        namespace Parameters {
            export type IntegrationId = string; // uuid
            export type UseCaseId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            useCaseId: Parameters.UseCaseId /* uuid */;
        }
        export type RequestBody = /**
         * Partial update for a secure_proxy whitelist. At least one of
         * `allowed_domains` or `allowed_ips` must be provided.
         *
         * Per-field semantics:
         *   - **omitted** — the field is not modified; the stored value is preserved.
         *   - **non-empty array** — the stored value is replaced with the supplied list.
         *   - **empty array (`[]`)** — the list is cleared (stored as `[]`). This is the
         *     canonical way to remove all entries from a list. `null` is not accepted.
         *
         */
        Components.Schemas.SecureProxyWhitelistUpdate;
        namespace Responses {
            export type $200 = /**
             * Current whitelist state for a secure_proxy use case. vpc_mode is read-only
             * context so the UI can show the user what mode the pool is in.
             *
             */
            Components.Schemas.SecureProxyWhitelist;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
        }
    }
    namespace UpdateUseCase {
        namespace Parameters {
            export type IntegrationId = string; // uuid
            export type UseCaseId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            useCaseId: Parameters.UseCaseId /* uuid */;
        }
        export type RequestBody = Components.Schemas.UpdateUseCaseRequest;
        namespace Responses {
            export type $200 = Components.Schemas.UseCase;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace UpsertDocumentationPage {
        namespace Parameters {
            export type DocId = string; // ^(general|[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
            export type IntegrationId = string; // uuid
        }
        export interface PathParameters {
            integrationId: Parameters.IntegrationId /* uuid */;
            docId: Parameters.DocId /* ^(general|[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$ */;
        }
        export type RequestBody = Components.Schemas.UpsertDocumentationPageRequest;
        namespace Responses {
            export type $200 = /* A markdown documentation page of an integration */ Components.Schemas.DocumentationPage;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ValidateErpImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        export type RequestBody = Components.Schemas.ValidateErpImportRequest;
        namespace Responses {
            export type $202 = Components.Schemas.ErpImportJob;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $422 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ValidateImport {
        namespace Parameters {
            export type ImportId = string;
        }
        export interface PathParameters {
            importId: Parameters.ImportId;
        }
        export type RequestBody = Components.Schemas.ValidateImportRequest;
        namespace Responses {
            export type $202 = Components.Schemas.ImportJob;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.ErrorResponseBase;
            export type $409 = Components.Responses.Conflict;
            export type $422 = Components.Schemas.ErrorResponseBase;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
}


export interface OperationMethods {
  /**
   * acknowledgeTracking - acknowledgeTracking
   * 
   * Acknowledges an ERP tracking record by removing it from the tracking table.
   * 
   * Requires the `integration:ingest` grant on the integration the acknowledged
   * outbound event belongs to, or on every integration (`integration:*`) for a
   * record without one; the wildcard grants `integration:*` and `*` (the owner
   * role) include it. Without it the request is refused with 403 before anything
   * is acknowledged. *Being rolled out:* until a stage enforces it, a missing grant
   * is logged and the acknowledgement is still processed.
   * 
   */
  'acknowledgeTracking'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.AcknowledgeTracking.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AcknowledgeTracking.Responses.$200>
  /**
   * triggerErp - triggerErp
   * 
   * Triggers the ERP integration process.
   * 
   * Internal: called by epilot's automation (the inform-ERP action) with an
   * internal service token. Any other token is refused with 403. *Being rolled
   * out:* until a stage enforces it, such a call is logged and still processed.
   * 
   */
  'triggerErp'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.TriggerErp.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.TriggerErp.Responses.$200>
  /**
   * processErpUpdatesEvents - processErpUpdatesEvents
   * 
   * Handles updates from ERP systems and tracks them appropriately.
   * 
   * Requires the `integration:ingest` grant on the integration the app component is
   * mapped to, or on every integration (`integration:*`) for an app component
   * without an integration mapping; the wildcard grants `integration:*` and `*`
   * (the owner role) include it. Without it the request is refused with 403 before
   * any event is processed.
   * 
   */
  'processErpUpdatesEvents'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ProcessErpUpdatesEvents.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ProcessErpUpdatesEvents.Responses.$200>
  /**
   * processErpUpdatesEventsV2 - processErpUpdatesEventsV2
   * 
   * Handles updates from ERP systems using integration_id directly.
   * This is the v2 version that simplifies the API by accepting integration_id
   * instead of app_id and component_id.
   * 
   * Requires the `integration:ingest` grant on `integration_id`; the wildcard grants
   * `integration:*` and `*` (the owner role) include it. Without it the request is
   * refused with 403 before any event is processed.
   * 
   */
  'processErpUpdatesEventsV2'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ProcessErpUpdatesEventsV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ProcessErpUpdatesEventsV2.Responses.$200>
  /**
   * queryErpUpdateEvents - queryErpUpdateEvents
   * 
   * Waits for the events of one correlation — the long poll behind interactive
   * registration — and returns the correlation's summary.
   * 
   * Pass the `correlation_id` returned by `POST /v3/erp/updates/events` and say
   * what you are waiting for:
   * 
   * - `wait_for_entities` — entity slugs, optionally with a selector:
   *   `contact`, `contract[billing_account_number=4711]`.
   * - `wait_for_use_cases` — inbound use case slugs: `contract`, `meter_reading`.
   *   A meter reading is not an entity, so this is how a wait names one.
   * 
   * The call returns as soon as `completion` is decided, or after `wait`
   * seconds. `completion` is one of:
   * 
   * - `requirements_met` — every listed requirement is satisfied. This wins even
   *   if an unrelated event of the correlation failed; `errors` still lists it.
   * - `complete` — the partner closed the correlation (`correlation_complete`)
   *   and every event it sent has finished. Nothing further can arrive, so the
   *   wait ends even if a requirement is unmet. A correlation closed with zero
   *   events is `complete` at once: the partner sent nothing and never will.
   *   **`complete` is final.** From `completed_at` on, the correlation's answer
   *   is frozen: an event that still arrives under it (a late event) is
   *   processed and counted in `events_received`, `events_done` and
   *   `late_events`, and its errors are listed with `after_completion: true`,
   *   but it adds nothing to `use_cases` or `entities` and never changes
   *   `completion` — every later read gives the answer the first one got.
   * - `error` — a requirement can no longer be met because an event it depends
   *   on failed: every event of a required use case ended in error, or an
   *   entity requirement is still missing when the correlation is complete and
   *   one of its events failed. Without requirements, `error` means the
   *   correlation completed with failures. An event that ended `partial` counts
   *   as failed here: a use case requirement is met only by an event that ended
   *   `done`.
   * - `timeout` — the budget ran out first. The body still shows what has
   *   landed so far; call again to keep waiting.
   * 
   * **When `entities_omitted` is present, an entity requirement can be
   * undecided.** `entities` lists at most 200 entity writes; the rest are only
   * counted. An entity requirement that no listed entity satisfies may then still
   * have been written, so it is neither met nor missing: it is named in
   * `undecided_entity_requirements`, it never makes `completion` `error`, and the
   * wait still ends `complete` once the correlation completes (if every other
   * requirement is met, `complete` rather than `requirements_met`). Look such an
   * entity up yourself, e.g. by its unique id through the entity API. Use case
   * requirements are never undecided: their counts are never omitted.
   * 
   * **Every requirement is met by the first matching event.** A use case
   * requirement is satisfied by the first event of that use case to finish, and
   * an entity requirement without a selector by the first entity of that slug;
   * neither says anything about the rest. So, unless the partner sends
   * `correlation_complete`, `requirements_met` does not mean the partner has
   * finished: more data for the same customer may still be arriving.
   * `correlation_complete` is the only signal that nothing further is coming —
   * strongly recommended for every partner, never required. When you know the
   * identifier you are waiting for, an entity requirement with a selector is the
   * precise tool: `contract[billing_account_number=4711]` is satisfied by that
   * contract and by nothing else.
   * 
   * An event fails when nothing will retry what went wrong, including when its
   * mapping could not run or ran only in part: a disabled or unconfigured use
   * case, an item without its unique identifiers, a field or relation that could
   * not be mapped. Such an event ends `error` when it wrote nothing and `partial`
   * when it wrote something, and `errors` says why. A mapping that writes
   * nothing on purpose (an `enabled` expression that is false, an empty list)
   * ends `done`.
   * 
   * A requirement is only as good as the use case configuration it refers to:
   * model one inbound use case per partner event type, and give every use case a
   * slug. A legacy use case without a slug is counted, and can be named, only by
   * its use case id, which differs between environments.
   * 
   * An unknown correlation, or one with no interactive events, reads as
   * `events_received: 0, closed: false` — "not yet" and "never" look the same,
   * which is why `correlation_complete` exists. Waiting on a correlation before
   * anything was sent under it is normal — mint the id, hand it to the partner,
   * wait — and the wait picks the correlation up as soon as its first event is
   * ingested.
   * 
   * A correlation belongs to one integration: the one whose event (or close)
   * created it. Events and closes of another integration under the same id are
   * not applied to it — see `correlation_complete` and the event results.
   * 
   * Waiting holds a connection, so concurrent waits are capped per organization
   * and overall. A wait that starts before anything was sent under its
   * correlation counts against a separate, smaller per-organization cap instead,
   * for its whole duration, so waits on ids nothing is ever sent under cannot
   * crowd out waits on correlations that exist. Over a cap the call is refused
   * with 429 and `Retry-After`; fall back to calls with `wait=0` (they never need
   * a slot) or retry later. Calls that do not have to wait — `wait=0`, or a
   * correlation that is already decided — are never refused.
   * 
   * Requires `integration:view` on the correlation's integration. The organization
   * is always the token's own, so no other organization's correlation is ever
   * visible.
   * 
   */
  'queryErpUpdateEvents'(
    parameters?: Parameters<Paths.QueryErpUpdateEvents.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.QueryErpUpdateEvents.Responses.$200>
  /**
   * processErpUpdatesEventsV3 - processErpUpdatesEventsV3
   * 
   * Handles updates from ERP systems using integration_id directly.
   * This is the v3 version that removes the unused event_type field and renames object_type to event_name
   * to align with the integration UI naming.
   * 
   * Requires the `integration:ingest` grant on `integration_id`; the wildcard grants
   * `integration:*` and `*` (the owner role) include it. Without it the request is
   * refused with 403 before anything is processed, charged to the interactive rate
   * limit or recorded — closing a correlation (`correlation_complete`) included.
   * 
   */
  'processErpUpdatesEventsV3'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ProcessErpUpdatesEventsV3.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ProcessErpUpdatesEventsV3.Responses.$200>
  /**
   * getErpUpdateEvent - getErpUpdateEvent
   * 
   * Returns one interactive event's processing record, without waiting.
   * 
   * Records exist for events processed as interactive (the ingest result said
   * `interactive: true`) and are kept for 24 hours. Any other event id is a 404.
   * 
   * Requires `integration:view` on the event's integration.
   * 
   */
  'getErpUpdateEvent'(
    parameters?: Parameters<Paths.GetErpUpdateEvent.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetErpUpdateEvent.Responses.$200>
  /**
   * listErpUpdateCorrelations - listErpUpdateCorrelations
   * 
   * Lists the organization's interactive correlations, newest first by the time
   * their first event was ingested, with the same summary the correlation wait
   * returns.
   * 
   * It exists because looking a correlation up by id only finds the ones somebody
   * already has an id for. A correlation that is merely stuck emits no monitoring
   * code, so nothing points at it — and that is the case most worth seeing.
   * 
   * **The listing covers the last 7 days** — the lifetime of a correlation record
   * — and says so in `horizon_days`. Correlations older than that are not
   * returned, even when a wider range is being displayed.
   * 
   * Pass `next_cursor` back as `cursor` for the next page. Only a null
   * `next_cursor` ends the listing: a page can be shorter than `limit`, even
   * empty, and still carry a cursor — a page filtered to an integration stops
   * after reading a bounded number of rows, whichever integration they belong
   * to. A cursor whose position has aged past the 7 days answers an empty last
   * page; a cursor this endpoint did not issue is a 400.
   * 
   * Requires `integration:view` on `integration_id` when it is given, and on every
   * integration of the organization when it is not.
   * 
   */
  'listErpUpdateCorrelations'(
    parameters?: Parameters<Paths.ListErpUpdateCorrelations.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListErpUpdateCorrelations.Responses.$200>
  /**
   * simulateMappingV2 - simulateMappingV2
   * 
   * Test v2.0 mapping configuration by transforming a payload using the provided mapping rules without persisting data.
   * 
   * This endpoint accepts the same configuration format that is stored in the integration use case resource,
   * making it easier to test configurations before saving them to a use case.
   * 
   * See documentation at /docs/MAPPING_V2.md for detailed v2.0 format specification.
   * 
   */
  'simulateMappingV2'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SimulateMappingV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SimulateMappingV2.Responses.$200>
  /**
   * simulateDirect - simulateDirect
   * 
   * Dry run for direct-mode payloads: validates a `DirectPayload` against a `direct: true`
   * use case configuration and previews the internal entity and meter reading updates the
   * pipeline would apply — without persisting anything.
   * 
   * Unlike the ingest endpoint, validation does not stop at the first problem: ALL issues
   * across all operations are collected into `errors`, each carrying the index of the
   * operation it refers to. When the payload is valid, the response additionally contains
   * the translated update previews plus non-blocking `warnings` (for example unique-id
   * fields that are not defined in the target entity schema, or a failed server-side
   * unique-id type derivation).
   * 
   * Use this endpoint while designing a direct integration, before sending events to
   * `POST /v3/erp/updates/events`. See documentation at /docs/DIRECT_MODE.md.
   * 
   */
  'simulateDirect'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SimulateDirect.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SimulateDirect.Responses.$200>
  /**
   * simulateMapping - simulateMapping
   * 
   * Test mapping configuration by transforming a payload using the provided mapping rules without persisting data.
   * 
   * Supports both v1.0 (object-based) and v2.0 (event-based) mapping formats.
   * See documentation at /docs/MAPPING_V2.md for detailed v2.0 format specification.
   * 
   */
  'simulateMapping'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SimulateMapping.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SimulateMapping.Responses.$200>
  /**
   * listIntegrations - listIntegrations
   * 
   * Retrieve all integrations for the authenticated organization. Integrations backing import templates (`integration_type: file_import`) are not listed.
   */
  'listIntegrations'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListIntegrations.Responses.$200>
  /**
   * createIntegration - createIntegration
   * 
   * Create a new integration configuration
   */
  'createIntegration'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateIntegration.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateIntegration.Responses.$201>
  /**
   * getIntegration - getIntegration
   * 
   * Retrieve a specific integration by its ID
   */
  'getIntegration'(
    parameters?: Parameters<Paths.GetIntegration.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetIntegration.Responses.$200>
  /**
   * updateIntegration - updateIntegration
   * 
   * Update an existing integration configuration
   */
  'updateIntegration'(
    parameters?: Parameters<Paths.UpdateIntegration.PathParameters> | null,
    data?: Paths.UpdateIntegration.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateIntegration.Responses.$200>
  /**
   * deleteIntegration - deleteIntegration
   * 
   * Delete an integration and all its use cases
   */
  'deleteIntegration'(
    parameters?: Parameters<Paths.DeleteIntegration.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteIntegration.Responses.$200>
  /**
   * getIntegrationConfig - getIntegrationConfig
   * 
   * The configuration of an integration for its middleware: the org's
   * environment variables named in the integration's `environment_config`,
   * **secrets included**.
   * 
   * Only the integration's own apiKey may call it, the access token issued
   * and bound by epilot when the integration is bootstrapped. Any other
   * token gets `403`, whatever its roles. The middleware keeps the response
   * in memory for `Cache-Control: max-age` and fetches it again after an
   * `UPDATE` lifecycle event.
   * 
   */
  'getIntegrationConfig'(
    parameters?: Parameters<Paths.GetIntegrationConfig.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetIntegrationConfig.Responses.$200>
  /**
   * queryEvents - queryEvents
   * 
   * Query events for a specific integration
   */
  'queryEvents'(
    parameters?: Parameters<Paths.QueryEvents.PathParameters> | null,
    data?: Paths.QueryEvents.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.QueryEvents.Responses.$200>
  /**
   * replayEvents - replayEvents
   * 
   * Replay one or more events for a specific integration. Events will be re-processed with their original payloads but with a new correlation ID for traceability.
   */
  'replayEvents'(
    parameters?: Parameters<Paths.ReplayEvents.PathParameters> | null,
    data?: Paths.ReplayEvents.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ReplayEvents.Responses.$200>
  /**
   * listUseCases - listUseCases
   * 
   * Retrieve all use cases for a specific integration
   */
  'listUseCases'(
    parameters?: Parameters<Paths.ListUseCases.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListUseCases.Responses.$200>
  /**
   * createUseCase - createUseCase
   * 
   * Create a new use case for an integration
   */
  'createUseCase'(
    parameters?: Parameters<Paths.CreateUseCase.PathParameters> | null,
    data?: Paths.CreateUseCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateUseCase.Responses.$201>
  /**
   * getUseCase - getUseCase
   * 
   * Retrieve a specific use case by its ID
   */
  'getUseCase'(
    parameters?: Parameters<Paths.GetUseCase.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUseCase.Responses.$200>
  /**
   * updateUseCase - updateUseCase
   * 
   * Update an existing use case configuration
   */
  'updateUseCase'(
    parameters?: Parameters<Paths.UpdateUseCase.PathParameters> | null,
    data?: Paths.UpdateUseCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateUseCase.Responses.$200>
  /**
   * deleteUseCase - deleteUseCase
   * 
   * Delete a use case from an integration
   */
  'deleteUseCase'(
    parameters?: Parameters<Paths.DeleteUseCase.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteUseCase.Responses.$200>
  /**
   * listUseCaseHistory - listUseCaseHistory
   * 
   * Retrieve historical versions of a use case's configuration.
   * History entries are returned in reverse chronological order (newest first).
   * Use the 'cursor' parameter for pagination to fetch additional entries.
   * 
   */
  'listUseCaseHistory'(
    parameters?: Parameters<Paths.ListUseCaseHistory.QueryParameters & Paths.ListUseCaseHistory.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListUseCaseHistory.Responses.$200>
  /**
   * listDocumentationPages - listDocumentationPages
   * 
   * Retrieve all documentation pages of an integration, without their markdown content.
   * An integration has at most one general page plus at most one page per use case.
   * The page id is 'general' for the integration-wide page, otherwise the use case ID.
   * 
   */
  'listDocumentationPages'(
    parameters?: Parameters<Paths.ListDocumentationPages.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListDocumentationPages.Responses.$200>
  /**
   * getDocumentationPage - getDocumentationPage
   * 
   * Retrieve a single documentation page including its markdown content
   */
  'getDocumentationPage'(
    parameters?: Parameters<Paths.GetDocumentationPage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetDocumentationPage.Responses.$200>
  /**
   * upsertDocumentationPage - upsertDocumentationPage
   * 
   * Create or update the documentation page identified by docId.
   * Upsert semantics enforce the invariant of one general page per
   * integration and one page per use case. For use case pages the
   * use case must exist.
   * 
   */
  'upsertDocumentationPage'(
    parameters?: Parameters<Paths.UpsertDocumentationPage.PathParameters> | null,
    data?: Paths.UpsertDocumentationPage.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpsertDocumentationPage.Responses.$200>
  /**
   * deleteDocumentationPage - deleteDocumentationPage
   * 
   * Delete a documentation page
   */
  'deleteDocumentationPage'(
    parameters?: Parameters<Paths.DeleteDocumentationPage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteDocumentationPage.Responses.$200>
  /**
   * listIntegrationsV2 - listIntegrationsV2
   * 
   * Retrieve all integrations with embedded use cases for the authenticated organization. Integrations backing import templates (`integration_type: file_import`) are not listed.
   */
  'listIntegrationsV2'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListIntegrationsV2.Responses.$200>
  /**
   * createIntegrationV2 - createIntegrationV2
   * 
   * Create a new integration with embedded use cases.
   * 
   */
  'createIntegrationV2'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateIntegrationV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateIntegrationV2.Responses.$201>
  /**
   * getIntegrationV2 - getIntegrationV2
   * 
   * Retrieve a specific integration with all its embedded use cases
   */
  'getIntegrationV2'(
    parameters?: Parameters<Paths.GetIntegrationV2.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetIntegrationV2.Responses.$200>
  /**
   * updateIntegrationV2 - updateIntegrationV2
   * 
   * Update an existing integration with embedded use cases.
   * The integration must already exist.
   * Use cases are updated declaratively:
   * - Use cases in the request with matching IDs are updated
   * - Use cases in the request without matching IDs are created
   * - Existing use cases not in the request are deleted
   * 
   */
  'updateIntegrationV2'(
    parameters?: Parameters<Paths.UpdateIntegrationV2.PathParameters> | null,
    data?: Paths.UpdateIntegrationV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateIntegrationV2.Responses.$200>
  /**
   * deleteIntegrationV2 - deleteIntegrationV2
   * 
   * Delete an integration and all its use cases
   */
  'deleteIntegrationV2'(
    parameters?: Parameters<Paths.DeleteIntegrationV2.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteIntegrationV2.Responses.$200>
  /**
   * bootstrapIntegrationLifecycle - bootstrapIntegrationLifecycle
   * 
   * Bootstraps the integration's middleware, or re-bootstraps it: issues a
   * new apiKey with the org role the integration names (the previous key is
   * revoked), a new signing secret and a new lifecycle version, and sends the
   * lifecycle webhook `CREATE` to the integration's lifecycle webhook URL.
   * 
   * The URL is the `webhook_url` of the `config_push.environments` entry the
   * integration's `config_push_environment` picks (the only entry when it
   * picks none); `CREATE` names that environment. The role comes from
   * `api_key_role`. `409 config_push_not_enabled` when the integration's
   * `config_push` is not enabled.
   * 
   * The target is kept: `UPDATE` and `DELETE` go there until the next
   * bootstrap, so a changed environment takes effect only by bootstrapping
   * again. A re-bootstrap to another URL first sends a signed `DELETE` to the
   * previous one (best effort).
   * 
   * `CREATE` carries the apiKey and the signing secret and is not signed; the
   * middleware authenticates it by reading the configuration with the apiKey.
   * Lifecycle webhooks are never stored with their body.
   * 
   * Answers `200` with the middleware's response whenever the webhook was
   * sent, whatever the middleware answered: that is the bootstrap status.
   * Behind the feature flag `integration-middleware-config` during rollout.
   * 
   */
  'bootstrapIntegrationLifecycle'(
    parameters?: Parameters<Paths.BootstrapIntegrationLifecycle.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.BootstrapIntegrationLifecycle.Responses.$200>
  /**
   * notifyIntegrationConfigChanged - notifyIntegrationConfigChanged
   * 
   * Tells the integration's middleware that its configuration changed: sends
   * the lifecycle webhook `UPDATE`, signed with the integration's signing
   * secret (Standard Webhooks `v1`) and with a new lifecycle version. The
   * Integration Hub calls it after saving the integration's values. `409`
   * when the integration was never bootstrapped (`not_bootstrapped`) or its
   * `config_push` is not enabled (`config_push_not_enabled`).
   * 
   */
  'notifyIntegrationConfigChanged'(
    parameters?: Parameters<Paths.NotifyIntegrationConfigChanged.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.NotifyIntegrationConfigChanged.Responses.$200>
  /**
   * getIntegrationLifecycle - getIntegrationLifecycle
   * 
   * The integration's bootstrap status: whether lifecycle webhooks are
   * enabled (the integration's `config_push` and the org's rollout flag),
   * whether the middleware is bootstrapped, the current lifecycle version and
   * the last delivery (without its body).
   * 
   */
  'getIntegrationLifecycle'(
    parameters?: Parameters<Paths.GetIntegrationLifecycle.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetIntegrationLifecycle.Responses.$200>
  /**
   * listNotificationHistory - listNotificationHistory
   * 
   * Returns the cursor-paginated, newest-first notification history for an
   * integration (every real notification decision — both fired and suppressed).
   * Requires the `integration:view` permission on the integration's organization.
   * 
   */
  'listNotificationHistory'(
    parameters?: Parameters<Paths.ListNotificationHistory.QueryParameters & Paths.ListNotificationHistory.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListNotificationHistory.Responses.$200>
  /**
   * testSendNotification - testSendNotification
   * 
   * Renders and sends ONE representative notification of the requested kind/type to
   * the CALLING USER ONLY (never any other recipient), so an operator can preview how
   * a notification looks. A test send does NOT write to the notification history.
   * Requires the `integration:manage` permission on the integration's organization.
   * 
   */
  'testSendNotification'(
    parameters?: Parameters<Paths.TestSendNotification.PathParameters> | null,
    data?: Paths.TestSendNotification.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.TestSendNotification.Responses.$202>
  /**
   * getNotificationStatus - getNotificationStatus
   * 
   * Returns the live per-rule alert state and (for 'auto' rules) the current
   * hour-of-week baseline band for an integration's notification monitoring.
   * Reflects the latest 5-minute sweep — near-real-time, not live.
   * Requires the `integration:view` permission on the integration's organization.
   * 
   */
  'getNotificationStatus'(
    parameters?: Parameters<Paths.GetNotificationStatus.QueryParameters & Paths.GetNotificationStatus.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetNotificationStatus.Responses.$200>
  /**
   * getSecureProxyWhitelist - getSecureProxyWhitelist
   * 
   * Returns the current allowed_domains, allowed_ips, and vpc_mode for a secure_proxy use case.
   * Staff-only — gated by internal-auth issuer AND admin-portal Cognito user pool membership.
   * Rejects Login-As tokens.
   * 
   */
  'getSecureProxyWhitelist'(
    parameters?: Parameters<Paths.GetSecureProxyWhitelist.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetSecureProxyWhitelist.Responses.$200>
  /**
   * updateSecureProxyWhitelist - updateSecureProxyWhitelist
   * 
   * Replaces allowed_domains and/or allowed_ips on a secure_proxy use case.
   * At least one of the two fields is required. Validation mirrors the CLI's
   * `validateDomainPatterns` / `validateCidrs`. Writes a USECASE_HISTORY row
   * with the admin user's email as `changed_by`.
   * 
   * Update semantics per field:
   *   - **omitted** — field is not modified; the stored value is preserved.
   *   - **non-empty array** — the stored value is replaced with the supplied list.
   *   - **empty array (`[]`)** — the list is cleared (stored as `[]`). This is
   *     the canonical way to remove all entries. `null` is not accepted.
   * 
   * Staff-only — same auth gates as GET.
   * 
   */
  'updateSecureProxyWhitelist'(
    parameters?: Parameters<Paths.UpdateSecureProxyWhitelist.PathParameters> | null,
    data?: Paths.UpdateSecureProxyWhitelist.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateSecureProxyWhitelist.Responses.$200>
  /**
   * listSecureProxyWhitelistHistory - listSecureProxyWhitelistHistory
   * 
   * Returns the most recent USECASE_HISTORY entries for a secure_proxy use case,
   * in reverse chronological order (newest first). Each entry includes the
   * actor email (`changed_by`), the ISO-8601 timestamp (`history_created_at`),
   * the `change_description` (free-text action), and the full `configuration`
   * snapshot — from which UI-08 computes a before/after diff between consecutive
   * entries.
   * 
   * Staff-only — gated by internal-auth issuer AND admin-portal Cognito user pool
   * membership. Rejects Login-As tokens (same auth gate as the GET / PUT
   * secure-proxy-whitelist operations).
   * 
   * Thin wrapper over the service-layer `listUseCaseHistory` that powers
   * `GET /v1/integrations/{integrationId}/use-cases/{useCaseId}/history` — the
   * separate path exists because the /v1 variant is tenant-gated and admin-portal
   * internal-auth tokens do not carry tenant permissions.
   * 
   */
  'listSecureProxyWhitelistHistory'(
    parameters?: Parameters<Paths.ListSecureProxyWhitelistHistory.QueryParameters & Paths.ListSecureProxyWhitelistHistory.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListSecureProxyWhitelistHistory.Responses.$200>
  /**
   * setIntegrationAppMapping - setIntegrationAppMapping
   * 
   * Creates or updates a mapping from an app/component to an integration.
   * This allows ERP updates sent via app_id and component_id to be associated
   * with a specific integration configuration.
   * 
   */
  'setIntegrationAppMapping'(
    parameters?: Parameters<Paths.SetIntegrationAppMapping.PathParameters> | null,
    data?: Paths.SetIntegrationAppMapping.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetIntegrationAppMapping.Responses.$200>
  /**
   * deleteIntegrationAppMapping - deleteIntegrationAppMapping
   * 
   * Removes a mapping from an app/component to an integration.
   * 
   */
  'deleteIntegrationAppMapping'(
    parameters?: Parameters<Paths.DeleteIntegrationAppMapping.PathParameters> | null,
    data?: Paths.DeleteIntegrationAppMapping.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteIntegrationAppMapping.Responses.$200>
  /**
   * queryInboundMonitoringEvents - queryInboundMonitoringEvents
   * 
   * **Deprecated and no longer implemented.** The `erp_monitoring` table this
   * endpoint read has been retired in favour of the unified `erp_monitoring_v2`
   * table. The endpoint is kept only so existing clients do not 404; it always
   * responds `200` with an empty result and never reads any data.
   * 
   * Use `POST /v2/integrations/{integrationId}/monitoring/events` instead,
   * filtered to `use_case_type: inbound`.
   * 
   */
  'queryInboundMonitoringEvents'(
    parameters?: Parameters<Paths.QueryInboundMonitoringEvents.PathParameters> | null,
    data?: Paths.QueryInboundMonitoringEvents.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.QueryInboundMonitoringEvents.Responses.$200>
  /**
   * getMonitoringStats - getMonitoringStats
   * 
   * **Deprecated and no longer implemented.** This endpoint aggregated the
   * retired `erp_monitoring` table and the webhook delivery log; both are
   * superseded by the unified `erp_monitoring_v2` table. The endpoint is kept
   * only so existing clients do not 404; it always responds `200` with zeroed
   * counters and never reads any data.
   * 
   * Use `POST /v2/integrations/{integrationId}/monitoring/stats` instead.
   * 
   */
  'getMonitoringStats'(
    parameters?: Parameters<Paths.GetMonitoringStats.PathParameters> | null,
    data?: Paths.GetMonitoringStats.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMonitoringStats.Responses.$200>
  /**
   * getMonitoringTimeSeries - getMonitoringTimeSeries
   * 
   * **Deprecated and no longer implemented.** This endpoint bucketed the
   * retired `erp_monitoring` table and the webhook delivery log; both are
   * superseded by the unified `erp_monitoring_v2` table. The endpoint is kept
   * only so existing clients do not 404; it always responds `200` with an empty
   * bucket list and never reads any data.
   * 
   * Use `POST /v2/integrations/{integrationId}/monitoring/time-series` instead.
   * 
   */
  'getMonitoringTimeSeries'(
    parameters?: Parameters<Paths.GetMonitoringTimeSeries.PathParameters> | null,
    data?: Paths.GetMonitoringTimeSeries.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMonitoringTimeSeries.Responses.$200>
  /**
   * getOutboundStatus - getOutboundStatus
   * 
   * Get the status of all outbound use cases for a specific integration.
   * Returns conflict information when events or webhooks are disabled but the use case is enabled.
   * 
   */
  'getOutboundStatus'(
    parameters?: Parameters<Paths.GetOutboundStatus.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetOutboundStatus.Responses.$200>
  /**
   * getEntitySyncStatus - getEntitySyncStatus
   * 
   * Get the inbound ERP sync status of an entity: when each integration last
   * synchronized (checked) the entity against the ERP, and when it last
   * actually changed it. `last_synced_at` also advances on no-op checks —
   * events that were received and evaluated but changed nothing — which by
   * design leave no trace on the entity itself (no activity feed entry, no
   * `_updated_at` bump). Use it to tell whether an entity is up to date with
   * the ERP. Returns an empty list for entities no inbound use case has
   * processed. Org-scoped via the caller's token.
   * 
   * Deprecated alias: `GET /v1/entities/{entityId}/sync-status` is still
   * served (rewritten to this path in the API handler) but will be removed —
   * migrate callers to this path.
   * 
   */
  'getEntitySyncStatus'(
    parameters?: Parameters<Paths.GetEntitySyncStatus.QueryParameters & Paths.GetEntitySyncStatus.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetEntitySyncStatus.Responses.$200>
  /**
   * pollOutboundMessages - pollOutboundMessages
   * 
   * Poll outbound messages for an integration's poll-mode use cases.
   * Takes a lease on the head-of-line batch of the integration's FIFO stream:
   * the returned messages stay invisible to subsequent polls until they are
   * acknowledged or the visibility timeout elapses. POST because taking a
   * lease mutates server state — auto-retrying middleware must not burn
   * leases. One in-flight batch per stream: while a lease is active (or
   * another poll wins the race), the response is an empty batch
   * (`messages: []`), not an error. Each message's `payload` is the
   * use case's JSONata transformation of the event when it has one
   * (`mapping_version` identifies the transform), otherwise the raw
   * event. Requires the `integration:consume` grant.
   * 
   * Ordering: messages are delivered in stream order, which follows the
   * event time. An event that arrives after the consumer was already handed
   * events with a later event time is not inserted behind them (it would
   * never be delivered); it is appended at the end of the stream and a
   * `MSG_LATE_ARRIVAL` warning is recorded. Delivery is at-least-once: a
   * message whose lease expires is delivered again, and in rare races the
   * same event can be delivered twice under different message ids, so
   * consumers should deduplicate by `event_id`.
   * 
   */
  'pollOutboundMessages'(
    parameters?: Parameters<Paths.PollOutboundMessages.PathParameters> | null,
    data?: Paths.PollOutboundMessages.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PollOutboundMessages.Responses.$200>
  /**
   * ackOutboundMessages - ackOutboundMessages
   * 
   * Acknowledge polled outbound messages. Acks are validated against the
   * active lease and committed as a prefix-contiguous cursor advance:
   * messages must be acknowledged in stream order. Out-of-order acks past
   * the first gap are rejected per id (`out_of_order`), acks with an
   * outdated lease token are rejected (`stale_lease`), and unknown ids are
   * rejected (`not_found`). Acknowledged messages are never delivered
   * again. Requires the `integration:consume` grant.
   * 
   */
  'ackOutboundMessages'(
    parameters?: Parameters<Paths.AckOutboundMessages.PathParameters> | null,
    data?: Paths.AckOutboundMessages.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AckOutboundMessages.Responses.$200>
  /**
   * listOutboundDlqMessages - listOutboundDlqMessages
   * 
   * List an integration's dead-lettered outbound queue messages
   * (poison_policy enforcement and operator skips move messages here).
   * Operator endpoint — requires the `integration:manage` grant. Message
   * payloads are NOT included in listings: entries are keyed by the
   * opaque message id and carry delivery metadata only. Paginated via an
   * opaque `next_token`.
   * 
   */
  'listOutboundDlqMessages'(
    parameters?: Parameters<Paths.ListOutboundDlqMessages.QueryParameters & Paths.ListOutboundDlqMessages.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListOutboundDlqMessages.Responses.$200>
  /**
   * redriveOutboundDlqMessages - redriveOutboundDlqMessages
   * 
   * Redrive selected dead-lettered messages back into the live stream.
   * Operator endpoint — requires the `integration:manage` grant.
   * A redriven message is re-enqueued at the tail with a new id and
   * sequence — it is delivered out of its original per-entity order (the
   * stream has moved on); this is inherent to redrive and matches SQS DLQ
   * semantics. The redriven copy starts with zero delivery attempts and a
   * fresh retention window; the original DLQ entry is removed.
   * With `reapply_mapping`, the raw event is re-mapped with the use case's
   * current `jsonata_expression`; entries whose mapping failed are always
   * re-mapped. Per-id results report `redriven`, `not_found` (unknown ids,
   * or entries concurrently redriven/expired) or `mapping_failed` (the
   * re-mapping failed again and the entry stays in the DLQ).
   * 
   */
  'redriveOutboundDlqMessages'(
    parameters?: Parameters<Paths.RedriveOutboundDlqMessages.PathParameters> | null,
    data?: Paths.RedriveOutboundDlqMessages.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RedriveOutboundDlqMessages.Responses.$200>
  /**
   * unblockOutboundStream - unblockOutboundStream
   * 
   * Unblock an integration's outbound stream halted by the `block`
   * poison policy: skips (dead-letters) the current blocked head message,
   * emitting MSG_DEAD_LETTERED and letting the next message become the
   * head. A head blocked because its `jsonata_expression` failed at
   * enqueue is skipped the same way (its DLQ reason defaults to
   * `mapping_failed`); fix the expression, then redrive the entry to
   * re-map it. Operator endpoint — requires the `integration:manage` grant.
   * Returns `unblocked: false` as a no-op when the stream is not
   * currently blocked (or the state moved concurrently) — safe to retry.
   * 
   */
  'unblockOutboundStream'(
    parameters?: Parameters<Paths.UnblockOutboundStream.PathParameters> | null,
    data?: Paths.UnblockOutboundStream.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UnblockOutboundStream.Responses.$200>
  /**
   * simulateOutboundMapping - simulateOutboundMapping
   * 
   * Preview a poll delivery's `jsonata_expression` without saving or
   * enqueueing anything. The expression is checked and evaluated exactly
   * as at enqueue time: the same length, syntax and binding checks, the
   * same `$env`/`$mapValue`/`$mapKey` bindings resolved server-side from
   * the org's non-secret environment variables and key/value maps, the
   * same evaluation limits, and the same rule that the output must be a
   * JSON object.
   * 
   * Provide exactly one input: `payload` (an event to map as-is), or
   * `event_id` (with `event_catalog_event`) to load a historical
   * event-catalog event and hydrate it exactly as enqueue does — the
   * preview is then exact, and the hydrated event is echoed as `input`.
   * 
   * Mapping failures are a `200` with `valid: false` and an `error`;
   * `4xx` is reserved for malformed requests. Requires the
   * `integration:view` grant.
   * 
   */
  'simulateOutboundMapping'(
    parameters?: Parameters<Paths.SimulateOutboundMapping.PathParameters> | null,
    data?: Paths.SimulateOutboundMapping.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SimulateOutboundMapping.Responses.$200>
  /**
   * queryAccessLogs - queryAccessLogs
   * 
   * Query API access logs for a specific integration's organization.
   * Returns access token usage analytics filtered by user_id (access token).
   * Supports infinite scroll pagination with cursor-based navigation.
   * 
   */
  'queryAccessLogs'(
    parameters?: Parameters<Paths.QueryAccessLogs.PathParameters> | null,
    data?: Paths.QueryAccessLogs.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.QueryAccessLogs.Responses.$200>
  /**
   * queryOutboundMonitoringEvents - queryOutboundMonitoringEvents
   * 
   * **Deprecated and no longer implemented.** This endpoint read the webhook
   * delivery log directly. The endpoint is kept only so existing clients do not
   * 404; it always responds `200` with an empty result and never reads any data.
   * 
   * Use instead:
   * - `POST /v2/integrations/{integrationId}/monitoring/events` filtered to
   *   `use_case_type: outbound` for the outcome of each delivery (level, code,
   *   message, and URL, method and HTTP status in `detail`).
   * - The Webhooks API (`POST /v2/webhooks/configs/{configId}/events` and
   *   `GET /v1/webhooks/configs/{configId}/events/{eventId}`) for a delivery's
   *   full payload and HTTP response, and to replay it.
   * 
   */
  'queryOutboundMonitoringEvents'(
    parameters?: Parameters<Paths.QueryOutboundMonitoringEvents.PathParameters> | null,
    data?: Paths.QueryOutboundMonitoringEvents.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.QueryOutboundMonitoringEvents.Responses.$200>
  /**
   * queryMonitoringEventsV2 - queryMonitoringEventsV2
   * 
   * Query monitoring events from the unified erp_monitoring_v2 table.
   * Returns all event types (inbound, outbound, file_proxy, etc.) in a single list.
   * Replaces the separate v1 inbound-events and outbound-events endpoints.
   * Requires the `integration:view` grant for the integration: event
   * details can carry customer data (a mapped poll message's delivered
   * payload, for example).
   * 
   */
  'queryMonitoringEventsV2'(
    parameters?: Parameters<Paths.QueryMonitoringEventsV2.PathParameters> | null,
    data?: Paths.QueryMonitoringEventsV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.QueryMonitoringEventsV2.Responses.$200>
  /**
   * getMonitoringStatsV2 - getMonitoringStatsV2
   * 
   * Get aggregated statistics from the unified erp_monitoring_v2 table.
   * Returns combined metrics for all event types with optional breakdowns.
   * 
   */
  'getMonitoringStatsV2'(
    parameters?: Parameters<Paths.GetMonitoringStatsV2.PathParameters> | null,
    data?: Paths.GetMonitoringStatsV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMonitoringStatsV2.Responses.$200>
  /**
   * getMonitoringTimeSeriesV2 - getMonitoringTimeSeriesV2
   * 
   * Get time-series aggregated event counts from the unified erp_monitoring_v2 table.
   * Returns bucketed counts for chart rendering.
   * 
   */
  'getMonitoringTimeSeriesV2'(
    parameters?: Parameters<Paths.GetMonitoringTimeSeriesV2.PathParameters> | null,
    data?: Paths.GetMonitoringTimeSeriesV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMonitoringTimeSeriesV2.Responses.$200>
  /**
   * getAssociatedMonitoringEvents - getAssociatedMonitoringEvents
   * 
   * Returns all monitoring events sharing the same event_id, ordered chronologically.
   * Also includes the original inbound event payload from erp_incoming_events if available.
   * Used to display a full event trace/timeline.
   * 
   */
  'getAssociatedMonitoringEvents'(
    parameters?: Parameters<Paths.GetAssociatedMonitoringEvents.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetAssociatedMonitoringEvents.Responses.$200>
  /**
   * ingestExternalMonitoringEvents - ingestExternalMonitoringEvents
   * 
   * Ingest monitoring spans produced by an EXTERNAL system (e.g. an integration
   * middleware), so the Integration Hub is the central monitoring point and the
   * cross-system event trace spans both the external system and epilot's own
   * processing.
   * 
   * Each span is validated, assigned a server-controlled `EXTERNAL_*` taxonomy code
   * derived from its `level` (the client never supplies a code — this marks
   * provenance and prevents spoofing an epilot code), has its `use_case_slug`
   * resolved against the integration's configured use cases, and is republished onto
   * the same monitoring event bus as epilot's own spans — so external spans are
   * first-class to the trace view, stats, alerting and digests.
   * 
   * Spans link to the epilot trace via `correlation_id` (the trace id): the middleware
   * must stamp the same `correlation_id` here and on the event it forwards to the
   * inbound endpoint. Invalid spans in a batch are reported per-item and do not fail
   * the whole batch.
   * 
   */
  'ingestExternalMonitoringEvents'(
    parameters?: Parameters<Paths.IngestExternalMonitoringEvents.PathParameters> | null,
    data?: Paths.IngestExternalMonitoringEvents.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.IngestExternalMonitoringEvents.Responses.$202>
  /**
   * getMonitoringTraceByCorrelation - getMonitoringTraceByCorrelation
   * 
   * Returns the cross-system event trace for a `correlation_id`: every monitoring
   * span sharing it — external spans (middleware) plus epilot's own processing spans
   * — ordered chronologically, with a rolled-up status and the epilot inbound event
   * "head" attached. This is the correlation-grouped counterpart to
   * `…/events/{eventId}/associated` (which groups a single epilot event's fan-out by
   * event_id). Origin is distinguished by the `EXTERNAL_*` code prefix on external
   * spans. Freshness is near-real-time (spans land as they are produced/ingested).
   * 
   */
  'getMonitoringTraceByCorrelation'(
    parameters?: Parameters<Paths.GetMonitoringTraceByCorrelation.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMonitoringTraceByCorrelation.Responses.$200>
  /**
   * getMonitoringRunCompletionV2 - getMonitoringRunCompletionV2
   * 
   * Per-event completion of one or more runs (every monitoring event sharing a
   * `correlation_id`), each reduced to "how many events have reached a final
   * outcome, and how many are still going". Unlike `getMonitoringStatsV2`, which
   * counts rows, this groups `erp_monitoring_v2` by `event_id` first: an event
   * retried twice and then processed counts once, as a success.
   * 
   * Per event: it is **settled** once it has a `success` row, a terminal `error`
   * row (a non-retryable failure, retries exhausted, or the dead-letter closure),
   * or nothing but informational rows (deduplicated, skipped). A `warning` never
   * settles an event on its own: mapping and relation caveats are written BEFORE
   * the final stage's success row, and a retry marker (`warning` with
   * `will_retry: true`) means the queue will deliver it again. Everything else is
   * **in flight**. A settled event's outcome is its worst terminal row — `error`
   * beats `warning` beats `success`.
   * 
   * For an ERP file import, an event the mapping split into several writes (one row
   * writing a product and a price, say) settles only once every write has reported a
   * final result, whatever those results were; until then it is in flight. A write
   * lost without any result keeps its event in flight.
   * 
   * Batched so a history page costs one request: pass every run on the page. A run
   * that has reported nothing yet comes back with `seen: 0`, never omitted.
   * 
   * The denominator is NOT here: the producer owns it. For an ERP file import it is
   * `ErpImportProgress.events_published`; `seen` is how many of those have reported
   * anything yet. Freshness is near-real-time (ClickHouse ingestion lag).
   * 
   */
  'getMonitoringRunCompletionV2'(
    parameters?: Parameters<Paths.GetMonitoringRunCompletionV2.PathParameters> | null,
    data?: Paths.GetMonitoringRunCompletionV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMonitoringRunCompletionV2.Responses.$200>
  /**
   * listSecureProxies - listSecureProxies
   * 
   * Lists all secure_proxy use cases across all integrations for the authenticated organization.
   * Returns minimal data suitable for dropdowns and selection UIs.
   * 
   */
  'listSecureProxies'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListSecureProxies.Responses.$200>
  /**
   * secureProxy - secureProxy
   * 
   * Routes an HTTP request through a VPC with either static IP egress or VPN secure link access.
   * The VPC mode is determined by the referenced secure_proxy use case configuration.
   * For secure_link mode, the target URL must match the use case's allowed_domains whitelist.
   * 
   */
  'secureProxy'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SecureProxy.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SecureProxy.Responses.$200>
  /**
   * managedCallExecute - managedCallExecute
   * 
   * Execute a managed call operation synchronously. The slug in the path acts as the RPC method name.
   * Calls an external partner API with JSONata mapping on both request and response.
   * 
   */
  'managedCallExecute'(
    parameters?: Parameters<Paths.ManagedCallExecute.PathParameters> | null,
    data?: Paths.ManagedCallExecute.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ManagedCallExecute.Responses.$200>
  /**
   * generateTypesPreview - generateTypesPreview
   * 
   * Analyses the JSONata mappings of all managed-call use cases in the integration and returns scaffolded type descriptors. The frontend uses these to show the type editor modal where developers fill in leaf types.
   * 
   */
  'generateTypesPreview'(
    parameters?: Parameters<Paths.GenerateTypesPreview.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GenerateTypesPreview.Responses.$200>
  /**
   * generateTypes - generateTypes
   * 
   * Generates a complete TypeScript npm package with typed interfaces for all managed-call use cases. This is a stateless operation that does not persist any changes. Use the commit-types endpoint to lock configurations after review.
   * 
   */
  'generateTypes'(
    parameters?: Parameters<Paths.GenerateTypes.PathParameters> | null,
    data?: Paths.GenerateTypes.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GenerateTypes.Responses.$200>
  /**
   * commitTypes - commitTypes
   * 
   * Commits the generated types by locking use case configurations and updating version tracking. Should be called after the user reviews and downloads the generated package.
   * 
   */
  'commitTypes'(
    parameters?: Parameters<Paths.CommitTypes.PathParameters> | null,
    data?: Paths.CommitTypes.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CommitTypes.Responses.$200>
  /**
   * listErpImports - listErpImports
   * 
   * List recent pricing-file import jobs for the org, newest first.
   * 
   * Pass `next_cursor` back as `cursor` for the next page. A page can be
   * shorter than `limit` and still have more behind it, so stop on
   * `next_cursor: null`.
   * 
   */
  'listErpImports'(
    parameters?: Parameters<Paths.ListErpImports.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListErpImports.Responses.$200>
  /**
   * createErpImport - createErpImport
   * 
   * Register an already-uploaded file (S3 ref) as a pricing-file import job. Returns the job and a file preview. Nothing runs yet: no use case is chosen and no validation starts here. Optionally rank candidates with POST /v2/erp/imports/{importId}:suggest-use-cases, then start validation with POST /v2/erp/imports/{importId}:validate.
   * Pass `import_id` to repoint an existing import at a different file instead, keeping its id and its place in the history — allowed while the import has written nothing.
   */
  'createErpImport'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateErpImport.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateErpImport.Responses.$200 | Paths.CreateErpImport.Responses.$201>
  /**
   * getErpImport - getErpImport
   * 
   * Get a pricing-file import job (status, counts, result links).
   */
  'getErpImport'(
    parameters?: Parameters<Paths.GetErpImport.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetErpImport.Responses.$200>
  /**
   * deleteErpImport - deleteErpImport
   * 
   * Remove an import and the file it owns. Allowed from any status: an import whose run is still in flight is stopped by the deletion, and rows it already wrote stay written.
   */
  'deleteErpImport'(
    parameters?: Parameters<Paths.DeleteErpImport.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteErpImport.Responses.$204>
  /**
   * getErpImportPreview - getErpImportPreview
   * 
   * The file preview of an existing import: its columns and first data rows, the same sample `createErpImport` returns with `include_preview`. Lets a client that opens a job later show its file, and is independent of GET /v2/erp/imports/{importId}, so the two can be fetched in parallel.
   * Read fresh from the import's file on every call. CSV only — an xlsx import returns 400.
   */
  'getErpImportPreview'(
    parameters?: Parameters<Paths.GetErpImportPreview.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetErpImportPreview.Responses.$200>
  /**
   * downloadErpImportFile - downloadErpImportFile
   * 
   * A short-lived presigned URL that downloads the file this import was registered with — the import's own copy, so exactly what `:validate` and `:execute` read. The URL serves the file as an attachment under its original filename.
   */
  'downloadErpImportFile'(
    parameters?: Parameters<Paths.DownloadErpImportFile.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DownloadErpImportFile.Responses.$200>
  /**
   * validateErpImport - validateErpImport
   * 
   * Choose the use case to read this file with, and start the validate phase.
   * Callable from PENDING, READY and FAILED — so a wrong choice is corrected by calling this again with a different use case, rather than re-uploading. Each call replaces any previous verdict. Any other status returns 409.
   */
  'validateErpImport'(
    parameters?: Parameters<Paths.ValidateErpImport.PathParameters> | null,
    data?: Paths.ValidateErpImport.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ValidateErpImport.Responses.$202>
  /**
   * suggestErpImportUseCases - suggestErpImportUseCases
   * 
   * Rank the org's inbound use cases against this file's columns — the input to the ranked picker ("matches 6 of your 7 columns"). Optional: skip this and call `:validate` directly when the use case is already known. Reads only the file's first row, not its data.
   * Every eligible use case is returned, including ones matching nothing: the "nothing fits, pick anyway" view needs the full list. Highest match first.
   * CSV only — an xlsx import fails with 400 rather than silently returning zero matches, which would look identical to "we checked and nothing matches".
   */
  'suggestErpImportUseCases'(
    parameters?: Parameters<Paths.SuggestErpImportUseCases.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SuggestErpImportUseCases.Responses.$200>
  /**
   * executeErpImport - executeErpImport
   * 
   * Confirm and run the write phase of a validated import. Only a READY job may be executed; any other status returns 409.
   * The verdict is re-checked against live inputs first: if the mapping or an entity schema changed since the check, this returns 409 `VALIDATION_STALE` and leaves the verdict untouched for `:validate` to re-form.
   */
  'executeErpImport'(
    parameters?: Parameters<Paths.ExecuteErpImport.PathParameters> | null,
    data?: Paths.ExecuteErpImport.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ExecuteErpImport.Responses.$202>
  /**
   * abortErpImport - abortErpImport
   * 
   * Ask a running import to stop. Valid while the job is VALIDATING or PROCESSING; any other status returns 409.
   * The stop is cooperative: the job passes through CANCELLING and typically reaches CANCELLED within seconds.
   * Rows already published to the platform are **kept**: this is a stop, not a rollback. Aborting during VALIDATING has published nothing, so it is always clean; aborting during PROCESSING leaves a partial import, and the rows that landed are visible in monitoring under the job's correlation_id.
   */
  'abortErpImport'(
    parameters?: Parameters<Paths.AbortErpImport.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AbortErpImport.Responses.$202>
  /**
   * listImports - listImports
   * 
   * List recent file import jobs for the org, newest first.
   * 
   * Pass `next_cursor` back as `cursor` for the next page. A page can be
   * shorter than `limit` and still have more behind it (always so when
   * filtering by `template_id`), so stop on `next_cursor: null`.
   * 
   */
  'listImports'(
    parameters?: Parameters<Paths.ListImports.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListImports.Responses.$200>
  /**
   * createImport - createImport
   * 
   * Register an already-uploaded file (S3 ref) as a file import job. Returns the job and a file preview. Nothing runs yet: no import template is chosen and no validation starts here. Optionally rank templates with POST /v2/imports/{importId}:suggest-templates, then start validation with POST /v2/imports/{importId}:validate.
   * Pass `import_id` to repoint an existing import at a different file instead, keeping its id and its place in the history — allowed while the import has written nothing.
   */
  'createImport'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateImport.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateImport.Responses.$200 | Paths.CreateImport.Responses.$201>
  /**
   * getImport - getImport
   * 
   * Get a file import job (status, counts, progress). This is the endpoint to poll.
   */
  'getImport'(
    parameters?: Parameters<Paths.GetImport.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetImport.Responses.$200>
  /**
   * deleteImport - deleteImport
   * 
   * Remove an import and the file it owns. Allowed from any status: an import whose run is still in flight is stopped by the deletion, and rows it already wrote stay written.
   */
  'deleteImport'(
    parameters?: Parameters<Paths.DeleteImport.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteImport.Responses.$204>
  /**
   * validateImport - validateImport
   * 
   * Choose the import template to read this file with, and start the validate phase.
   * Callable from PENDING, READY and FAILED — so a wrong choice is corrected by calling this again with a different template, rather than re-uploading. Each call replaces any previous verdict. Any other status returns 409.
   */
  'validateImport'(
    parameters?: Parameters<Paths.ValidateImport.PathParameters> | null,
    data?: Paths.ValidateImport.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ValidateImport.Responses.$202>
  /**
   * suggestImportTemplates - suggestImportTemplates
   * 
   * Rank the org's import templates against this file's columns — the input to the ranked picker ("matches 6 of your 7 columns"). Optional: skip this and call `:validate` directly when the template is already known. Reads only the file's first row, not its data.
   * Every template is returned, including ones matching nothing: the "nothing fits, pick anyway" view needs the full list. Highest match first.
   * CSV only — an xlsx import fails with 400 rather than silently returning zero matches, which would look identical to "we checked and nothing matches".
   */
  'suggestImportTemplates'(
    parameters?: Parameters<Paths.SuggestImportTemplates.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SuggestImportTemplates.Responses.$200>
  /**
   * executeImport - executeImport
   * 
   * Confirm and run the write phase of a validated import. Only a READY job may be executed; any other status returns 409.
   * The verdict is re-checked against live inputs first: if the mapping or an entity schema changed since the check, this returns 409 `VALIDATION_STALE` and leaves the verdict untouched for `:validate` to re-form.
   */
  'executeImport'(
    parameters?: Parameters<Paths.ExecuteImport.PathParameters> | null,
    data?: Paths.ExecuteImport.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ExecuteImport.Responses.$202>
  /**
   * abortImport - abortImport
   * 
   * Ask a running import to stop. Valid while the job is VALIDATING or PROCESSING; any other status returns 409.
   * The stop is cooperative: the job passes through CANCELLING and typically reaches CANCELLED within seconds.
   * Rows already published to the platform are **kept**: this is a stop, not a rollback. Aborting during VALIDATING has published nothing, so it is always clean; aborting during PROCESSING leaves a partial import, and the rows that landed are listed by GET /v2/imports/{importId}/results.
   */
  'abortImport'(
    parameters?: Parameters<Paths.AbortImport.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AbortImport.Responses.$202>
  /**
   * getImportResults - getImportResults
   * 
   * Per-row outcomes of an executed import, from monitoring. `summary` counts the rows the platform has reported on so far — it keeps growing for a while after the job reaches IMPORTED, since rows are processed asynchronously. `failed_rows` lists one entry per failed row, newest first, paged with `cursor`.
   * An import that never ran its write phase returns zero counts and no rows.
   */
  'getImportResults'(
    parameters?: Parameters<Paths.GetImportResults.QueryParameters & Paths.GetImportResults.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetImportResults.Responses.$200>
  /**
   * downloadImportFile - downloadImportFile
   * 
   * A short-lived presigned URL that downloads the file this import was registered with — the import's own copy, so exactly what `:validate` and `:execute` read. The URL serves the file as an attachment under its original filename, and a portal page may fetch it.
   */
  'downloadImportFile'(
    parameters?: Parameters<Paths.DownloadImportFile.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DownloadImportFile.Responses.$200>
  /**
   * listImportTemplates - listImportTemplates
   * 
   * List the org's import templates, sorted by name.
   * 
   * Pass `next_cursor` back as `cursor` for the next page; stop on `next_cursor: null`.
   * 
   */
  'listImportTemplates'(
    parameters?: Parameters<Paths.ListImportTemplates.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListImportTemplates.Responses.$200>
  /**
   * createImportTemplate - createImportTemplate
   * 
   * Save a mapping as a reusable import template. The mapping is checked like any inbound mapping: an invalid configuration, or a `unique_ids` entry that is not an indexed attribute of its entity schema, returns 400.
   */
  'createImportTemplate'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateImportTemplate.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateImportTemplate.Responses.$201>
  /**
   * getImportTemplate - getImportTemplate
   * 
   * Get one import template.
   */
  'getImportTemplate'(
    parameters?: Parameters<Paths.GetImportTemplate.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetImportTemplate.Responses.$200>
  /**
   * updateImportTemplate - updateImportTemplate
   * 
   * Replace an import template's name, description, mapping and source mapping. A changed mapping becomes a new version of the template: imports validated before keep the mapping they were checked against, including their rows still waiting to be written. New validations use the new mapping.
   */
  'updateImportTemplate'(
    parameters?: Parameters<Paths.UpdateImportTemplate.PathParameters> | null,
    data?: Paths.UpdateImportTemplate.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateImportTemplate.Responses.$200>
  /**
   * deleteImportTemplate - deleteImportTemplate
   * 
   * Delete an import template. Past imports keep their `template_id`, and their results stay readable; imports not yet executed can no longer be executed with it. Refused with `409` (`IMPORT_TEMPLATE_IN_USE`) while an import is still running with it, or ended less than a day ago, since its rows may still be waiting to be written.
   */
  'deleteImportTemplate'(
    parameters?: Parameters<Paths.DeleteImportTemplate.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteImportTemplate.Responses.$204>
  /**
   * getBulkImportWindow - getBulkImportWindow
   * 
   * The bulk import window of the caller's organisation, if one is booked, and
   * the lane its inbound updates run on right now. During a window the
   * organisation's updates run on their own lane, so a large import or
   * migration neither waits behind nor slows down other customers.
   * `enabled` says whether windows can be booked on this stage at all.
   * 
   */
  'getBulkImportWindow'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBulkImportWindow.Responses.$200>
  /**
   * putBulkImportWindow - putBulkImportWindow
   * 
   * Books the bulk import window of the caller's organisation. A window that
   * has not started yet is replaced; one that is active is refused
   * (`window-active`). A window lasts at most 24 hours and starts at most 30
   * days ahead (and at most one minute in the past). Refusals answer 409 with
   * an `error_code` and one plain sentence.
   * 
   */
  'putBulkImportWindow'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.PutBulkImportWindow.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PutBulkImportWindow.Responses.$200>
  /**
   * deleteBulkImportWindow - deleteBulkImportWindow
   * 
   * Cancels the bulk import window of the caller's organisation. An active
   * window may be cancelled too: its own lane is then given back by the
   * normal rules, once the updates already on it are done.
   * 
   */
  'deleteBulkImportWindow'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteBulkImportWindow.Responses.$204>
}

export interface PathsDictionary {
  ['/v1/erp/tracking/acknowledgement']: {
    /**
     * acknowledgeTracking - acknowledgeTracking
     * 
     * Acknowledges an ERP tracking record by removing it from the tracking table.
     * 
     * Requires the `integration:ingest` grant on the integration the acknowledged
     * outbound event belongs to, or on every integration (`integration:*`) for a
     * record without one; the wildcard grants `integration:*` and `*` (the owner
     * role) include it. Without it the request is refused with 403 before anything
     * is acknowledged. *Being rolled out:* until a stage enforces it, a missing grant
     * is logged and the acknowledgement is still processed.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.AcknowledgeTracking.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AcknowledgeTracking.Responses.$200>
  }
  ['/v1/erp/trigger']: {
    /**
     * triggerErp - triggerErp
     * 
     * Triggers the ERP integration process.
     * 
     * Internal: called by epilot's automation (the inform-ERP action) with an
     * internal service token. Any other token is refused with 403. *Being rolled
     * out:* until a stage enforces it, such a call is logged and still processed.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.TriggerErp.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.TriggerErp.Responses.$200>
  }
  ['/v1/erp/updates/events']: {
    /**
     * processErpUpdatesEvents - processErpUpdatesEvents
     * 
     * Handles updates from ERP systems and tracks them appropriately.
     * 
     * Requires the `integration:ingest` grant on the integration the app component is
     * mapped to, or on every integration (`integration:*`) for an app component
     * without an integration mapping; the wildcard grants `integration:*` and `*`
     * (the owner role) include it. Without it the request is refused with 403 before
     * any event is processed.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ProcessErpUpdatesEvents.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ProcessErpUpdatesEvents.Responses.$200>
  }
  ['/v2/erp/updates/events']: {
    /**
     * processErpUpdatesEventsV2 - processErpUpdatesEventsV2
     * 
     * Handles updates from ERP systems using integration_id directly.
     * This is the v2 version that simplifies the API by accepting integration_id
     * instead of app_id and component_id.
     * 
     * Requires the `integration:ingest` grant on `integration_id`; the wildcard grants
     * `integration:*` and `*` (the owner role) include it. Without it the request is
     * refused with 403 before any event is processed.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ProcessErpUpdatesEventsV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ProcessErpUpdatesEventsV2.Responses.$200>
  }
  ['/v3/erp/updates/events']: {
    /**
     * processErpUpdatesEventsV3 - processErpUpdatesEventsV3
     * 
     * Handles updates from ERP systems using integration_id directly.
     * This is the v3 version that removes the unused event_type field and renames object_type to event_name
     * to align with the integration UI naming.
     * 
     * Requires the `integration:ingest` grant on `integration_id`; the wildcard grants
     * `integration:*` and `*` (the owner role) include it. Without it the request is
     * refused with 403 before anything is processed, charged to the interactive rate
     * limit or recorded — closing a correlation (`correlation_complete`) included.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ProcessErpUpdatesEventsV3.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ProcessErpUpdatesEventsV3.Responses.$200>
    /**
     * queryErpUpdateEvents - queryErpUpdateEvents
     * 
     * Waits for the events of one correlation — the long poll behind interactive
     * registration — and returns the correlation's summary.
     * 
     * Pass the `correlation_id` returned by `POST /v3/erp/updates/events` and say
     * what you are waiting for:
     * 
     * - `wait_for_entities` — entity slugs, optionally with a selector:
     *   `contact`, `contract[billing_account_number=4711]`.
     * - `wait_for_use_cases` — inbound use case slugs: `contract`, `meter_reading`.
     *   A meter reading is not an entity, so this is how a wait names one.
     * 
     * The call returns as soon as `completion` is decided, or after `wait`
     * seconds. `completion` is one of:
     * 
     * - `requirements_met` — every listed requirement is satisfied. This wins even
     *   if an unrelated event of the correlation failed; `errors` still lists it.
     * - `complete` — the partner closed the correlation (`correlation_complete`)
     *   and every event it sent has finished. Nothing further can arrive, so the
     *   wait ends even if a requirement is unmet. A correlation closed with zero
     *   events is `complete` at once: the partner sent nothing and never will.
     *   **`complete` is final.** From `completed_at` on, the correlation's answer
     *   is frozen: an event that still arrives under it (a late event) is
     *   processed and counted in `events_received`, `events_done` and
     *   `late_events`, and its errors are listed with `after_completion: true`,
     *   but it adds nothing to `use_cases` or `entities` and never changes
     *   `completion` — every later read gives the answer the first one got.
     * - `error` — a requirement can no longer be met because an event it depends
     *   on failed: every event of a required use case ended in error, or an
     *   entity requirement is still missing when the correlation is complete and
     *   one of its events failed. Without requirements, `error` means the
     *   correlation completed with failures. An event that ended `partial` counts
     *   as failed here: a use case requirement is met only by an event that ended
     *   `done`.
     * - `timeout` — the budget ran out first. The body still shows what has
     *   landed so far; call again to keep waiting.
     * 
     * **When `entities_omitted` is present, an entity requirement can be
     * undecided.** `entities` lists at most 200 entity writes; the rest are only
     * counted. An entity requirement that no listed entity satisfies may then still
     * have been written, so it is neither met nor missing: it is named in
     * `undecided_entity_requirements`, it never makes `completion` `error`, and the
     * wait still ends `complete` once the correlation completes (if every other
     * requirement is met, `complete` rather than `requirements_met`). Look such an
     * entity up yourself, e.g. by its unique id through the entity API. Use case
     * requirements are never undecided: their counts are never omitted.
     * 
     * **Every requirement is met by the first matching event.** A use case
     * requirement is satisfied by the first event of that use case to finish, and
     * an entity requirement without a selector by the first entity of that slug;
     * neither says anything about the rest. So, unless the partner sends
     * `correlation_complete`, `requirements_met` does not mean the partner has
     * finished: more data for the same customer may still be arriving.
     * `correlation_complete` is the only signal that nothing further is coming —
     * strongly recommended for every partner, never required. When you know the
     * identifier you are waiting for, an entity requirement with a selector is the
     * precise tool: `contract[billing_account_number=4711]` is satisfied by that
     * contract and by nothing else.
     * 
     * An event fails when nothing will retry what went wrong, including when its
     * mapping could not run or ran only in part: a disabled or unconfigured use
     * case, an item without its unique identifiers, a field or relation that could
     * not be mapped. Such an event ends `error` when it wrote nothing and `partial`
     * when it wrote something, and `errors` says why. A mapping that writes
     * nothing on purpose (an `enabled` expression that is false, an empty list)
     * ends `done`.
     * 
     * A requirement is only as good as the use case configuration it refers to:
     * model one inbound use case per partner event type, and give every use case a
     * slug. A legacy use case without a slug is counted, and can be named, only by
     * its use case id, which differs between environments.
     * 
     * An unknown correlation, or one with no interactive events, reads as
     * `events_received: 0, closed: false` — "not yet" and "never" look the same,
     * which is why `correlation_complete` exists. Waiting on a correlation before
     * anything was sent under it is normal — mint the id, hand it to the partner,
     * wait — and the wait picks the correlation up as soon as its first event is
     * ingested.
     * 
     * A correlation belongs to one integration: the one whose event (or close)
     * created it. Events and closes of another integration under the same id are
     * not applied to it — see `correlation_complete` and the event results.
     * 
     * Waiting holds a connection, so concurrent waits are capped per organization
     * and overall. A wait that starts before anything was sent under its
     * correlation counts against a separate, smaller per-organization cap instead,
     * for its whole duration, so waits on ids nothing is ever sent under cannot
     * crowd out waits on correlations that exist. Over a cap the call is refused
     * with 429 and `Retry-After`; fall back to calls with `wait=0` (they never need
     * a slot) or retry later. Calls that do not have to wait — `wait=0`, or a
     * correlation that is already decided — are never refused.
     * 
     * Requires `integration:view` on the correlation's integration. The organization
     * is always the token's own, so no other organization's correlation is ever
     * visible.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.QueryErpUpdateEvents.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.QueryErpUpdateEvents.Responses.$200>
  }
  ['/v3/erp/updates/events/{event_id}']: {
    /**
     * getErpUpdateEvent - getErpUpdateEvent
     * 
     * Returns one interactive event's processing record, without waiting.
     * 
     * Records exist for events processed as interactive (the ingest result said
     * `interactive: true`) and are kept for 24 hours. Any other event id is a 404.
     * 
     * Requires `integration:view` on the event's integration.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetErpUpdateEvent.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetErpUpdateEvent.Responses.$200>
  }
  ['/v3/erp/updates/correlations']: {
    /**
     * listErpUpdateCorrelations - listErpUpdateCorrelations
     * 
     * Lists the organization's interactive correlations, newest first by the time
     * their first event was ingested, with the same summary the correlation wait
     * returns.
     * 
     * It exists because looking a correlation up by id only finds the ones somebody
     * already has an id for. A correlation that is merely stuck emits no monitoring
     * code, so nothing points at it — and that is the case most worth seeing.
     * 
     * **The listing covers the last 7 days** — the lifetime of a correlation record
     * — and says so in `horizon_days`. Correlations older than that are not
     * returned, even when a wider range is being displayed.
     * 
     * Pass `next_cursor` back as `cursor` for the next page. Only a null
     * `next_cursor` ends the listing: a page can be shorter than `limit`, even
     * empty, and still carry a cursor — a page filtered to an integration stops
     * after reading a bounded number of rows, whichever integration they belong
     * to. A cursor whose position has aged past the 7 days answers an empty last
     * page; a cursor this endpoint did not issue is a 400.
     * 
     * Requires `integration:view` on `integration_id` when it is given, and on every
     * integration of the organization when it is not.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListErpUpdateCorrelations.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListErpUpdateCorrelations.Responses.$200>
  }
  ['/v2/erp/updates/mapping_simulation']: {
    /**
     * simulateMappingV2 - simulateMappingV2
     * 
     * Test v2.0 mapping configuration by transforming a payload using the provided mapping rules without persisting data.
     * 
     * This endpoint accepts the same configuration format that is stored in the integration use case resource,
     * making it easier to test configurations before saving them to a use case.
     * 
     * See documentation at /docs/MAPPING_V2.md for detailed v2.0 format specification.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SimulateMappingV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SimulateMappingV2.Responses.$200>
  }
  ['/v1/erp/updates/direct_simulation']: {
    /**
     * simulateDirect - simulateDirect
     * 
     * Dry run for direct-mode payloads: validates a `DirectPayload` against a `direct: true`
     * use case configuration and previews the internal entity and meter reading updates the
     * pipeline would apply — without persisting anything.
     * 
     * Unlike the ingest endpoint, validation does not stop at the first problem: ALL issues
     * across all operations are collected into `errors`, each carrying the index of the
     * operation it refers to. When the payload is valid, the response additionally contains
     * the translated update previews plus non-blocking `warnings` (for example unique-id
     * fields that are not defined in the target entity schema, or a failed server-side
     * unique-id type derivation).
     * 
     * Use this endpoint while designing a direct integration, before sending events to
     * `POST /v3/erp/updates/events`. See documentation at /docs/DIRECT_MODE.md.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SimulateDirect.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SimulateDirect.Responses.$200>
  }
  ['/v1/erp/updates/mapping_simulation']: {
    /**
     * simulateMapping - simulateMapping
     * 
     * Test mapping configuration by transforming a payload using the provided mapping rules without persisting data.
     * 
     * Supports both v1.0 (object-based) and v2.0 (event-based) mapping formats.
     * See documentation at /docs/MAPPING_V2.md for detailed v2.0 format specification.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SimulateMapping.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SimulateMapping.Responses.$200>
  }
  ['/v1/integrations']: {
    /**
     * listIntegrations - listIntegrations
     * 
     * Retrieve all integrations for the authenticated organization. Integrations backing import templates (`integration_type: file_import`) are not listed.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListIntegrations.Responses.$200>
    /**
     * createIntegration - createIntegration
     * 
     * Create a new integration configuration
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateIntegration.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateIntegration.Responses.$201>
  }
  ['/v1/integrations/{integrationId}']: {
    /**
     * getIntegration - getIntegration
     * 
     * Retrieve a specific integration by its ID
     */
    'get'(
      parameters?: Parameters<Paths.GetIntegration.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetIntegration.Responses.$200>
    /**
     * updateIntegration - updateIntegration
     * 
     * Update an existing integration configuration
     */
    'put'(
      parameters?: Parameters<Paths.UpdateIntegration.PathParameters> | null,
      data?: Paths.UpdateIntegration.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateIntegration.Responses.$200>
    /**
     * deleteIntegration - deleteIntegration
     * 
     * Delete an integration and all its use cases
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteIntegration.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteIntegration.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/config']: {
    /**
     * getIntegrationConfig - getIntegrationConfig
     * 
     * The configuration of an integration for its middleware: the org's
     * environment variables named in the integration's `environment_config`,
     * **secrets included**.
     * 
     * Only the integration's own apiKey may call it, the access token issued
     * and bound by epilot when the integration is bootstrapped. Any other
     * token gets `403`, whatever its roles. The middleware keeps the response
     * in memory for `Cache-Control: max-age` and fetches it again after an
     * `UPDATE` lifecycle event.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetIntegrationConfig.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetIntegrationConfig.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/events']: {
    /**
     * queryEvents - queryEvents
     * 
     * Query events for a specific integration
     */
    'post'(
      parameters?: Parameters<Paths.QueryEvents.PathParameters> | null,
      data?: Paths.QueryEvents.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.QueryEvents.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/events/replay']: {
    /**
     * replayEvents - replayEvents
     * 
     * Replay one or more events for a specific integration. Events will be re-processed with their original payloads but with a new correlation ID for traceability.
     */
    'post'(
      parameters?: Parameters<Paths.ReplayEvents.PathParameters> | null,
      data?: Paths.ReplayEvents.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ReplayEvents.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/use-cases']: {
    /**
     * listUseCases - listUseCases
     * 
     * Retrieve all use cases for a specific integration
     */
    'get'(
      parameters?: Parameters<Paths.ListUseCases.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListUseCases.Responses.$200>
    /**
     * createUseCase - createUseCase
     * 
     * Create a new use case for an integration
     */
    'post'(
      parameters?: Parameters<Paths.CreateUseCase.PathParameters> | null,
      data?: Paths.CreateUseCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateUseCase.Responses.$201>
  }
  ['/v1/integrations/{integrationId}/use-cases/{useCaseId}']: {
    /**
     * getUseCase - getUseCase
     * 
     * Retrieve a specific use case by its ID
     */
    'get'(
      parameters?: Parameters<Paths.GetUseCase.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUseCase.Responses.$200>
    /**
     * updateUseCase - updateUseCase
     * 
     * Update an existing use case configuration
     */
    'put'(
      parameters?: Parameters<Paths.UpdateUseCase.PathParameters> | null,
      data?: Paths.UpdateUseCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateUseCase.Responses.$200>
    /**
     * deleteUseCase - deleteUseCase
     * 
     * Delete a use case from an integration
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteUseCase.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteUseCase.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/use-cases/{useCaseId}/history']: {
    /**
     * listUseCaseHistory - listUseCaseHistory
     * 
     * Retrieve historical versions of a use case's configuration.
     * History entries are returned in reverse chronological order (newest first).
     * Use the 'cursor' parameter for pagination to fetch additional entries.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListUseCaseHistory.QueryParameters & Paths.ListUseCaseHistory.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListUseCaseHistory.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/documentation']: {
    /**
     * listDocumentationPages - listDocumentationPages
     * 
     * Retrieve all documentation pages of an integration, without their markdown content.
     * An integration has at most one general page plus at most one page per use case.
     * The page id is 'general' for the integration-wide page, otherwise the use case ID.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListDocumentationPages.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListDocumentationPages.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/documentation/{docId}']: {
    /**
     * getDocumentationPage - getDocumentationPage
     * 
     * Retrieve a single documentation page including its markdown content
     */
    'get'(
      parameters?: Parameters<Paths.GetDocumentationPage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetDocumentationPage.Responses.$200>
    /**
     * upsertDocumentationPage - upsertDocumentationPage
     * 
     * Create or update the documentation page identified by docId.
     * Upsert semantics enforce the invariant of one general page per
     * integration and one page per use case. For use case pages the
     * use case must exist.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpsertDocumentationPage.PathParameters> | null,
      data?: Paths.UpsertDocumentationPage.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpsertDocumentationPage.Responses.$200>
    /**
     * deleteDocumentationPage - deleteDocumentationPage
     * 
     * Delete a documentation page
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteDocumentationPage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteDocumentationPage.Responses.$200>
  }
  ['/v2/integrations']: {
    /**
     * listIntegrationsV2 - listIntegrationsV2
     * 
     * Retrieve all integrations with embedded use cases for the authenticated organization. Integrations backing import templates (`integration_type: file_import`) are not listed.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListIntegrationsV2.Responses.$200>
    /**
     * createIntegrationV2 - createIntegrationV2
     * 
     * Create a new integration with embedded use cases.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateIntegrationV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateIntegrationV2.Responses.$201>
  }
  ['/v2/integrations/{integrationId}']: {
    /**
     * getIntegrationV2 - getIntegrationV2
     * 
     * Retrieve a specific integration with all its embedded use cases
     */
    'get'(
      parameters?: Parameters<Paths.GetIntegrationV2.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetIntegrationV2.Responses.$200>
    /**
     * updateIntegrationV2 - updateIntegrationV2
     * 
     * Update an existing integration with embedded use cases.
     * The integration must already exist.
     * Use cases are updated declaratively:
     * - Use cases in the request with matching IDs are updated
     * - Use cases in the request without matching IDs are created
     * - Existing use cases not in the request are deleted
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateIntegrationV2.PathParameters> | null,
      data?: Paths.UpdateIntegrationV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateIntegrationV2.Responses.$200>
    /**
     * deleteIntegrationV2 - deleteIntegrationV2
     * 
     * Delete an integration and all its use cases
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteIntegrationV2.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteIntegrationV2.Responses.$200>
  }
  ['/v2/integrations/{integrationId}:bootstrap']: {
    /**
     * bootstrapIntegrationLifecycle - bootstrapIntegrationLifecycle
     * 
     * Bootstraps the integration's middleware, or re-bootstraps it: issues a
     * new apiKey with the org role the integration names (the previous key is
     * revoked), a new signing secret and a new lifecycle version, and sends the
     * lifecycle webhook `CREATE` to the integration's lifecycle webhook URL.
     * 
     * The URL is the `webhook_url` of the `config_push.environments` entry the
     * integration's `config_push_environment` picks (the only entry when it
     * picks none); `CREATE` names that environment. The role comes from
     * `api_key_role`. `409 config_push_not_enabled` when the integration's
     * `config_push` is not enabled.
     * 
     * The target is kept: `UPDATE` and `DELETE` go there until the next
     * bootstrap, so a changed environment takes effect only by bootstrapping
     * again. A re-bootstrap to another URL first sends a signed `DELETE` to the
     * previous one (best effort).
     * 
     * `CREATE` carries the apiKey and the signing secret and is not signed; the
     * middleware authenticates it by reading the configuration with the apiKey.
     * Lifecycle webhooks are never stored with their body.
     * 
     * Answers `200` with the middleware's response whenever the webhook was
     * sent, whatever the middleware answered: that is the bootstrap status.
     * Behind the feature flag `integration-middleware-config` during rollout.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.BootstrapIntegrationLifecycle.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.BootstrapIntegrationLifecycle.Responses.$200>
  }
  ['/v2/integrations/{integrationId}:config-changed']: {
    /**
     * notifyIntegrationConfigChanged - notifyIntegrationConfigChanged
     * 
     * Tells the integration's middleware that its configuration changed: sends
     * the lifecycle webhook `UPDATE`, signed with the integration's signing
     * secret (Standard Webhooks `v1`) and with a new lifecycle version. The
     * Integration Hub calls it after saving the integration's values. `409`
     * when the integration was never bootstrapped (`not_bootstrapped`) or its
     * `config_push` is not enabled (`config_push_not_enabled`).
     * 
     */
    'post'(
      parameters?: Parameters<Paths.NotifyIntegrationConfigChanged.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.NotifyIntegrationConfigChanged.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/lifecycle']: {
    /**
     * getIntegrationLifecycle - getIntegrationLifecycle
     * 
     * The integration's bootstrap status: whether lifecycle webhooks are
     * enabled (the integration's `config_push` and the org's rollout flag),
     * whether the middleware is bootstrapped, the current lifecycle version and
     * the last delivery (without its body).
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetIntegrationLifecycle.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetIntegrationLifecycle.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/notifications/history']: {
    /**
     * listNotificationHistory - listNotificationHistory
     * 
     * Returns the cursor-paginated, newest-first notification history for an
     * integration (every real notification decision — both fired and suppressed).
     * Requires the `integration:view` permission on the integration's organization.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListNotificationHistory.QueryParameters & Paths.ListNotificationHistory.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListNotificationHistory.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/notifications/test']: {
    /**
     * testSendNotification - testSendNotification
     * 
     * Renders and sends ONE representative notification of the requested kind/type to
     * the CALLING USER ONLY (never any other recipient), so an operator can preview how
     * a notification looks. A test send does NOT write to the notification history.
     * Requires the `integration:manage` permission on the integration's organization.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.TestSendNotification.PathParameters> | null,
      data?: Paths.TestSendNotification.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.TestSendNotification.Responses.$202>
  }
  ['/v2/integrations/{integrationId}/notifications/status']: {
    /**
     * getNotificationStatus - getNotificationStatus
     * 
     * Returns the live per-rule alert state and (for 'auto' rules) the current
     * hour-of-week baseline band for an integration's notification monitoring.
     * Reflects the latest 5-minute sweep — near-real-time, not live.
     * Requires the `integration:view` permission on the integration's organization.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetNotificationStatus.QueryParameters & Paths.GetNotificationStatus.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetNotificationStatus.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/use-cases/{useCaseId}/secure-proxy-whitelist']: {
    /**
     * getSecureProxyWhitelist - getSecureProxyWhitelist
     * 
     * Returns the current allowed_domains, allowed_ips, and vpc_mode for a secure_proxy use case.
     * Staff-only — gated by internal-auth issuer AND admin-portal Cognito user pool membership.
     * Rejects Login-As tokens.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetSecureProxyWhitelist.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetSecureProxyWhitelist.Responses.$200>
    /**
     * updateSecureProxyWhitelist - updateSecureProxyWhitelist
     * 
     * Replaces allowed_domains and/or allowed_ips on a secure_proxy use case.
     * At least one of the two fields is required. Validation mirrors the CLI's
     * `validateDomainPatterns` / `validateCidrs`. Writes a USECASE_HISTORY row
     * with the admin user's email as `changed_by`.
     * 
     * Update semantics per field:
     *   - **omitted** — field is not modified; the stored value is preserved.
     *   - **non-empty array** — the stored value is replaced with the supplied list.
     *   - **empty array (`[]`)** — the list is cleared (stored as `[]`). This is
     *     the canonical way to remove all entries. `null` is not accepted.
     * 
     * Staff-only — same auth gates as GET.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateSecureProxyWhitelist.PathParameters> | null,
      data?: Paths.UpdateSecureProxyWhitelist.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateSecureProxyWhitelist.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/use-cases/{useCaseId}/secure-proxy-whitelist/history']: {
    /**
     * listSecureProxyWhitelistHistory - listSecureProxyWhitelistHistory
     * 
     * Returns the most recent USECASE_HISTORY entries for a secure_proxy use case,
     * in reverse chronological order (newest first). Each entry includes the
     * actor email (`changed_by`), the ISO-8601 timestamp (`history_created_at`),
     * the `change_description` (free-text action), and the full `configuration`
     * snapshot — from which UI-08 computes a before/after diff between consecutive
     * entries.
     * 
     * Staff-only — gated by internal-auth issuer AND admin-portal Cognito user pool
     * membership. Rejects Login-As tokens (same auth gate as the GET / PUT
     * secure-proxy-whitelist operations).
     * 
     * Thin wrapper over the service-layer `listUseCaseHistory` that powers
     * `GET /v1/integrations/{integrationId}/use-cases/{useCaseId}/history` — the
     * separate path exists because the /v1 variant is tenant-gated and admin-portal
     * internal-auth tokens do not carry tenant permissions.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListSecureProxyWhitelistHistory.QueryParameters & Paths.ListSecureProxyWhitelistHistory.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListSecureProxyWhitelistHistory.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/app-mapping']: {
    /**
     * setIntegrationAppMapping - setIntegrationAppMapping
     * 
     * Creates or updates a mapping from an app/component to an integration.
     * This allows ERP updates sent via app_id and component_id to be associated
     * with a specific integration configuration.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.SetIntegrationAppMapping.PathParameters> | null,
      data?: Paths.SetIntegrationAppMapping.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetIntegrationAppMapping.Responses.$200>
    /**
     * deleteIntegrationAppMapping - deleteIntegrationAppMapping
     * 
     * Removes a mapping from an app/component to an integration.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteIntegrationAppMapping.PathParameters> | null,
      data?: Paths.DeleteIntegrationAppMapping.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteIntegrationAppMapping.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/monitoring/inbound-events']: {
    /**
     * queryInboundMonitoringEvents - queryInboundMonitoringEvents
     * 
     * **Deprecated and no longer implemented.** The `erp_monitoring` table this
     * endpoint read has been retired in favour of the unified `erp_monitoring_v2`
     * table. The endpoint is kept only so existing clients do not 404; it always
     * responds `200` with an empty result and never reads any data.
     * 
     * Use `POST /v2/integrations/{integrationId}/monitoring/events` instead,
     * filtered to `use_case_type: inbound`.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.QueryInboundMonitoringEvents.PathParameters> | null,
      data?: Paths.QueryInboundMonitoringEvents.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.QueryInboundMonitoringEvents.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/monitoring/stats']: {
    /**
     * getMonitoringStats - getMonitoringStats
     * 
     * **Deprecated and no longer implemented.** This endpoint aggregated the
     * retired `erp_monitoring` table and the webhook delivery log; both are
     * superseded by the unified `erp_monitoring_v2` table. The endpoint is kept
     * only so existing clients do not 404; it always responds `200` with zeroed
     * counters and never reads any data.
     * 
     * Use `POST /v2/integrations/{integrationId}/monitoring/stats` instead.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.GetMonitoringStats.PathParameters> | null,
      data?: Paths.GetMonitoringStats.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMonitoringStats.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/monitoring/timeseries']: {
    /**
     * getMonitoringTimeSeries - getMonitoringTimeSeries
     * 
     * **Deprecated and no longer implemented.** This endpoint bucketed the
     * retired `erp_monitoring` table and the webhook delivery log; both are
     * superseded by the unified `erp_monitoring_v2` table. The endpoint is kept
     * only so existing clients do not 404; it always responds `200` with an empty
     * bucket list and never reads any data.
     * 
     * Use `POST /v2/integrations/{integrationId}/monitoring/time-series` instead.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.GetMonitoringTimeSeries.PathParameters> | null,
      data?: Paths.GetMonitoringTimeSeries.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMonitoringTimeSeries.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/outbound-status']: {
    /**
     * getOutboundStatus - getOutboundStatus
     * 
     * Get the status of all outbound use cases for a specific integration.
     * Returns conflict information when events or webhooks are disabled but the use case is enabled.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetOutboundStatus.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetOutboundStatus.Responses.$200>
  }
  ['/v1/integrations/entities/{entityId}/sync-status']: {
    /**
     * getEntitySyncStatus - getEntitySyncStatus
     * 
     * Get the inbound ERP sync status of an entity: when each integration last
     * synchronized (checked) the entity against the ERP, and when it last
     * actually changed it. `last_synced_at` also advances on no-op checks —
     * events that were received and evaluated but changed nothing — which by
     * design leave no trace on the entity itself (no activity feed entry, no
     * `_updated_at` bump). Use it to tell whether an entity is up to date with
     * the ERP. Returns an empty list for entities no inbound use case has
     * processed. Org-scoped via the caller's token.
     * 
     * Deprecated alias: `GET /v1/entities/{entityId}/sync-status` is still
     * served (rewritten to this path in the API handler) but will be removed —
     * migrate callers to this path.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetEntitySyncStatus.QueryParameters & Paths.GetEntitySyncStatus.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetEntitySyncStatus.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/outbound/messages/poll']: {
    /**
     * pollOutboundMessages - pollOutboundMessages
     * 
     * Poll outbound messages for an integration's poll-mode use cases.
     * Takes a lease on the head-of-line batch of the integration's FIFO stream:
     * the returned messages stay invisible to subsequent polls until they are
     * acknowledged or the visibility timeout elapses. POST because taking a
     * lease mutates server state — auto-retrying middleware must not burn
     * leases. One in-flight batch per stream: while a lease is active (or
     * another poll wins the race), the response is an empty batch
     * (`messages: []`), not an error. Each message's `payload` is the
     * use case's JSONata transformation of the event when it has one
     * (`mapping_version` identifies the transform), otherwise the raw
     * event. Requires the `integration:consume` grant.
     * 
     * Ordering: messages are delivered in stream order, which follows the
     * event time. An event that arrives after the consumer was already handed
     * events with a later event time is not inserted behind them (it would
     * never be delivered); it is appended at the end of the stream and a
     * `MSG_LATE_ARRIVAL` warning is recorded. Delivery is at-least-once: a
     * message whose lease expires is delivered again, and in rare races the
     * same event can be delivered twice under different message ids, so
     * consumers should deduplicate by `event_id`.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.PollOutboundMessages.PathParameters> | null,
      data?: Paths.PollOutboundMessages.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PollOutboundMessages.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/outbound/messages/ack']: {
    /**
     * ackOutboundMessages - ackOutboundMessages
     * 
     * Acknowledge polled outbound messages. Acks are validated against the
     * active lease and committed as a prefix-contiguous cursor advance:
     * messages must be acknowledged in stream order. Out-of-order acks past
     * the first gap are rejected per id (`out_of_order`), acks with an
     * outdated lease token are rejected (`stale_lease`), and unknown ids are
     * rejected (`not_found`). Acknowledged messages are never delivered
     * again. Requires the `integration:consume` grant.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.AckOutboundMessages.PathParameters> | null,
      data?: Paths.AckOutboundMessages.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AckOutboundMessages.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/outbound/messages/dlq']: {
    /**
     * listOutboundDlqMessages - listOutboundDlqMessages
     * 
     * List an integration's dead-lettered outbound queue messages
     * (poison_policy enforcement and operator skips move messages here).
     * Operator endpoint — requires the `integration:manage` grant. Message
     * payloads are NOT included in listings: entries are keyed by the
     * opaque message id and carry delivery metadata only. Paginated via an
     * opaque `next_token`.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListOutboundDlqMessages.QueryParameters & Paths.ListOutboundDlqMessages.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListOutboundDlqMessages.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/outbound/messages/dlq/redrive']: {
    /**
     * redriveOutboundDlqMessages - redriveOutboundDlqMessages
     * 
     * Redrive selected dead-lettered messages back into the live stream.
     * Operator endpoint — requires the `integration:manage` grant.
     * A redriven message is re-enqueued at the tail with a new id and
     * sequence — it is delivered out of its original per-entity order (the
     * stream has moved on); this is inherent to redrive and matches SQS DLQ
     * semantics. The redriven copy starts with zero delivery attempts and a
     * fresh retention window; the original DLQ entry is removed.
     * With `reapply_mapping`, the raw event is re-mapped with the use case's
     * current `jsonata_expression`; entries whose mapping failed are always
     * re-mapped. Per-id results report `redriven`, `not_found` (unknown ids,
     * or entries concurrently redriven/expired) or `mapping_failed` (the
     * re-mapping failed again and the entry stays in the DLQ).
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RedriveOutboundDlqMessages.PathParameters> | null,
      data?: Paths.RedriveOutboundDlqMessages.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RedriveOutboundDlqMessages.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/outbound/messages/unblock']: {
    /**
     * unblockOutboundStream - unblockOutboundStream
     * 
     * Unblock an integration's outbound stream halted by the `block`
     * poison policy: skips (dead-letters) the current blocked head message,
     * emitting MSG_DEAD_LETTERED and letting the next message become the
     * head. A head blocked because its `jsonata_expression` failed at
     * enqueue is skipped the same way (its DLQ reason defaults to
     * `mapping_failed`); fix the expression, then redrive the entry to
     * re-map it. Operator endpoint — requires the `integration:manage` grant.
     * Returns `unblocked: false` as a no-op when the stream is not
     * currently blocked (or the state moved concurrently) — safe to retry.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.UnblockOutboundStream.PathParameters> | null,
      data?: Paths.UnblockOutboundStream.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UnblockOutboundStream.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/outbound/mapping-simulation']: {
    /**
     * simulateOutboundMapping - simulateOutboundMapping
     * 
     * Preview a poll delivery's `jsonata_expression` without saving or
     * enqueueing anything. The expression is checked and evaluated exactly
     * as at enqueue time: the same length, syntax and binding checks, the
     * same `$env`/`$mapValue`/`$mapKey` bindings resolved server-side from
     * the org's non-secret environment variables and key/value maps, the
     * same evaluation limits, and the same rule that the output must be a
     * JSON object.
     * 
     * Provide exactly one input: `payload` (an event to map as-is), or
     * `event_id` (with `event_catalog_event`) to load a historical
     * event-catalog event and hydrate it exactly as enqueue does — the
     * preview is then exact, and the hydrated event is echoed as `input`.
     * 
     * Mapping failures are a `200` with `valid: false` and an `error`;
     * `4xx` is reserved for malformed requests. Requires the
     * `integration:view` grant.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.SimulateOutboundMapping.PathParameters> | null,
      data?: Paths.SimulateOutboundMapping.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SimulateOutboundMapping.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/monitoring/access-logs']: {
    /**
     * queryAccessLogs - queryAccessLogs
     * 
     * Query API access logs for a specific integration's organization.
     * Returns access token usage analytics filtered by user_id (access token).
     * Supports infinite scroll pagination with cursor-based navigation.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.QueryAccessLogs.PathParameters> | null,
      data?: Paths.QueryAccessLogs.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.QueryAccessLogs.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/monitoring/outbound-events']: {
    /**
     * queryOutboundMonitoringEvents - queryOutboundMonitoringEvents
     * 
     * **Deprecated and no longer implemented.** This endpoint read the webhook
     * delivery log directly. The endpoint is kept only so existing clients do not
     * 404; it always responds `200` with an empty result and never reads any data.
     * 
     * Use instead:
     * - `POST /v2/integrations/{integrationId}/monitoring/events` filtered to
     *   `use_case_type: outbound` for the outcome of each delivery (level, code,
     *   message, and URL, method and HTTP status in `detail`).
     * - The Webhooks API (`POST /v2/webhooks/configs/{configId}/events` and
     *   `GET /v1/webhooks/configs/{configId}/events/{eventId}`) for a delivery's
     *   full payload and HTTP response, and to replay it.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.QueryOutboundMonitoringEvents.PathParameters> | null,
      data?: Paths.QueryOutboundMonitoringEvents.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.QueryOutboundMonitoringEvents.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/monitoring/events']: {
    /**
     * queryMonitoringEventsV2 - queryMonitoringEventsV2
     * 
     * Query monitoring events from the unified erp_monitoring_v2 table.
     * Returns all event types (inbound, outbound, file_proxy, etc.) in a single list.
     * Replaces the separate v1 inbound-events and outbound-events endpoints.
     * Requires the `integration:view` grant for the integration: event
     * details can carry customer data (a mapped poll message's delivered
     * payload, for example).
     * 
     */
    'post'(
      parameters?: Parameters<Paths.QueryMonitoringEventsV2.PathParameters> | null,
      data?: Paths.QueryMonitoringEventsV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.QueryMonitoringEventsV2.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/monitoring/stats']: {
    /**
     * getMonitoringStatsV2 - getMonitoringStatsV2
     * 
     * Get aggregated statistics from the unified erp_monitoring_v2 table.
     * Returns combined metrics for all event types with optional breakdowns.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.GetMonitoringStatsV2.PathParameters> | null,
      data?: Paths.GetMonitoringStatsV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMonitoringStatsV2.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/monitoring/time-series']: {
    /**
     * getMonitoringTimeSeriesV2 - getMonitoringTimeSeriesV2
     * 
     * Get time-series aggregated event counts from the unified erp_monitoring_v2 table.
     * Returns bucketed counts for chart rendering.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.GetMonitoringTimeSeriesV2.PathParameters> | null,
      data?: Paths.GetMonitoringTimeSeriesV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMonitoringTimeSeriesV2.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/monitoring/events/{eventId}/associated']: {
    /**
     * getAssociatedMonitoringEvents - getAssociatedMonitoringEvents
     * 
     * Returns all monitoring events sharing the same event_id, ordered chronologically.
     * Also includes the original inbound event payload from erp_incoming_events if available.
     * Used to display a full event trace/timeline.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetAssociatedMonitoringEvents.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetAssociatedMonitoringEvents.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/monitoring/external-events']: {
    /**
     * ingestExternalMonitoringEvents - ingestExternalMonitoringEvents
     * 
     * Ingest monitoring spans produced by an EXTERNAL system (e.g. an integration
     * middleware), so the Integration Hub is the central monitoring point and the
     * cross-system event trace spans both the external system and epilot's own
     * processing.
     * 
     * Each span is validated, assigned a server-controlled `EXTERNAL_*` taxonomy code
     * derived from its `level` (the client never supplies a code — this marks
     * provenance and prevents spoofing an epilot code), has its `use_case_slug`
     * resolved against the integration's configured use cases, and is republished onto
     * the same monitoring event bus as epilot's own spans — so external spans are
     * first-class to the trace view, stats, alerting and digests.
     * 
     * Spans link to the epilot trace via `correlation_id` (the trace id): the middleware
     * must stamp the same `correlation_id` here and on the event it forwards to the
     * inbound endpoint. Invalid spans in a batch are reported per-item and do not fail
     * the whole batch.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.IngestExternalMonitoringEvents.PathParameters> | null,
      data?: Paths.IngestExternalMonitoringEvents.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.IngestExternalMonitoringEvents.Responses.$202>
  }
  ['/v2/integrations/{integrationId}/monitoring/traces/{correlationId}']: {
    /**
     * getMonitoringTraceByCorrelation - getMonitoringTraceByCorrelation
     * 
     * Returns the cross-system event trace for a `correlation_id`: every monitoring
     * span sharing it — external spans (middleware) plus epilot's own processing spans
     * — ordered chronologically, with a rolled-up status and the epilot inbound event
     * "head" attached. This is the correlation-grouped counterpart to
     * `…/events/{eventId}/associated` (which groups a single epilot event's fan-out by
     * event_id). Origin is distinguished by the `EXTERNAL_*` code prefix on external
     * spans. Freshness is near-real-time (spans land as they are produced/ingested).
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetMonitoringTraceByCorrelation.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMonitoringTraceByCorrelation.Responses.$200>
  }
  ['/v2/integrations/{integrationId}/monitoring/runs/completion']: {
    /**
     * getMonitoringRunCompletionV2 - getMonitoringRunCompletionV2
     * 
     * Per-event completion of one or more runs (every monitoring event sharing a
     * `correlation_id`), each reduced to "how many events have reached a final
     * outcome, and how many are still going". Unlike `getMonitoringStatsV2`, which
     * counts rows, this groups `erp_monitoring_v2` by `event_id` first: an event
     * retried twice and then processed counts once, as a success.
     * 
     * Per event: it is **settled** once it has a `success` row, a terminal `error`
     * row (a non-retryable failure, retries exhausted, or the dead-letter closure),
     * or nothing but informational rows (deduplicated, skipped). A `warning` never
     * settles an event on its own: mapping and relation caveats are written BEFORE
     * the final stage's success row, and a retry marker (`warning` with
     * `will_retry: true`) means the queue will deliver it again. Everything else is
     * **in flight**. A settled event's outcome is its worst terminal row — `error`
     * beats `warning` beats `success`.
     * 
     * For an ERP file import, an event the mapping split into several writes (one row
     * writing a product and a price, say) settles only once every write has reported a
     * final result, whatever those results were; until then it is in flight. A write
     * lost without any result keeps its event in flight.
     * 
     * Batched so a history page costs one request: pass every run on the page. A run
     * that has reported nothing yet comes back with `seen: 0`, never omitted.
     * 
     * The denominator is NOT here: the producer owns it. For an ERP file import it is
     * `ErpImportProgress.events_published`; `seen` is how many of those have reported
     * anything yet. Freshness is near-real-time (ClickHouse ingestion lag).
     * 
     */
    'post'(
      parameters?: Parameters<Paths.GetMonitoringRunCompletionV2.PathParameters> | null,
      data?: Paths.GetMonitoringRunCompletionV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMonitoringRunCompletionV2.Responses.$200>
  }
  ['/v1/integrations/secure-proxies']: {
    /**
     * listSecureProxies - listSecureProxies
     * 
     * Lists all secure_proxy use cases across all integrations for the authenticated organization.
     * Returns minimal data suitable for dropdowns and selection UIs.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListSecureProxies.Responses.$200>
  }
  ['/v1/secure-proxy']: {
    /**
     * secureProxy - secureProxy
     * 
     * Routes an HTTP request through a VPC with either static IP egress or VPN secure link access.
     * The VPC mode is determined by the referenced secure_proxy use case configuration.
     * For secure_link mode, the target URL must match the use case's allowed_domains whitelist.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SecureProxy.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SecureProxy.Responses.$200>
  }
  ['/v1/managed-call/{slug}/execute']: {
    /**
     * managedCallExecute - managedCallExecute
     * 
     * Execute a managed call operation synchronously. The slug in the path acts as the RPC method name.
     * Calls an external partner API with JSONata mapping on both request and response.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.ManagedCallExecute.PathParameters> | null,
      data?: Paths.ManagedCallExecute.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ManagedCallExecute.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/generate-types-preview']: {
    /**
     * generateTypesPreview - generateTypesPreview
     * 
     * Analyses the JSONata mappings of all managed-call use cases in the integration and returns scaffolded type descriptors. The frontend uses these to show the type editor modal where developers fill in leaf types.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.GenerateTypesPreview.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GenerateTypesPreview.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/generate-types']: {
    /**
     * generateTypes - generateTypes
     * 
     * Generates a complete TypeScript npm package with typed interfaces for all managed-call use cases. This is a stateless operation that does not persist any changes. Use the commit-types endpoint to lock configurations after review.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.GenerateTypes.PathParameters> | null,
      data?: Paths.GenerateTypes.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GenerateTypes.Responses.$200>
  }
  ['/v1/integrations/{integrationId}/commit-types']: {
    /**
     * commitTypes - commitTypes
     * 
     * Commits the generated types by locking use case configurations and updating version tracking. Should be called after the user reviews and downloads the generated package.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CommitTypes.PathParameters> | null,
      data?: Paths.CommitTypes.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CommitTypes.Responses.$200>
  }
  ['/v2/erp/imports']: {
    /**
     * createErpImport - createErpImport
     * 
     * Register an already-uploaded file (S3 ref) as a pricing-file import job. Returns the job and a file preview. Nothing runs yet: no use case is chosen and no validation starts here. Optionally rank candidates with POST /v2/erp/imports/{importId}:suggest-use-cases, then start validation with POST /v2/erp/imports/{importId}:validate.
     * Pass `import_id` to repoint an existing import at a different file instead, keeping its id and its place in the history — allowed while the import has written nothing.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateErpImport.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateErpImport.Responses.$200 | Paths.CreateErpImport.Responses.$201>
    /**
     * listErpImports - listErpImports
     * 
     * List recent pricing-file import jobs for the org, newest first.
     * 
     * Pass `next_cursor` back as `cursor` for the next page. A page can be
     * shorter than `limit` and still have more behind it, so stop on
     * `next_cursor: null`.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListErpImports.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListErpImports.Responses.$200>
  }
  ['/v2/erp/imports/{importId}']: {
    /**
     * getErpImport - getErpImport
     * 
     * Get a pricing-file import job (status, counts, result links).
     */
    'get'(
      parameters?: Parameters<Paths.GetErpImport.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetErpImport.Responses.$200>
    /**
     * deleteErpImport - deleteErpImport
     * 
     * Remove an import and the file it owns. Allowed from any status: an import whose run is still in flight is stopped by the deletion, and rows it already wrote stay written.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteErpImport.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteErpImport.Responses.$204>
  }
  ['/v2/erp/imports/{importId}/preview']: {
    /**
     * getErpImportPreview - getErpImportPreview
     * 
     * The file preview of an existing import: its columns and first data rows, the same sample `createErpImport` returns with `include_preview`. Lets a client that opens a job later show its file, and is independent of GET /v2/erp/imports/{importId}, so the two can be fetched in parallel.
     * Read fresh from the import's file on every call. CSV only — an xlsx import returns 400.
     */
    'get'(
      parameters?: Parameters<Paths.GetErpImportPreview.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetErpImportPreview.Responses.$200>
  }
  ['/v2/erp/imports/{importId}/download']: {
    /**
     * downloadErpImportFile - downloadErpImportFile
     * 
     * A short-lived presigned URL that downloads the file this import was registered with — the import's own copy, so exactly what `:validate` and `:execute` read. The URL serves the file as an attachment under its original filename.
     */
    'get'(
      parameters?: Parameters<Paths.DownloadErpImportFile.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DownloadErpImportFile.Responses.$200>
  }
  ['/v2/erp/imports/{importId}:validate']: {
    /**
     * validateErpImport - validateErpImport
     * 
     * Choose the use case to read this file with, and start the validate phase.
     * Callable from PENDING, READY and FAILED — so a wrong choice is corrected by calling this again with a different use case, rather than re-uploading. Each call replaces any previous verdict. Any other status returns 409.
     */
    'post'(
      parameters?: Parameters<Paths.ValidateErpImport.PathParameters> | null,
      data?: Paths.ValidateErpImport.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ValidateErpImport.Responses.$202>
  }
  ['/v2/erp/imports/{importId}:suggest-use-cases']: {
    /**
     * suggestErpImportUseCases - suggestErpImportUseCases
     * 
     * Rank the org's inbound use cases against this file's columns — the input to the ranked picker ("matches 6 of your 7 columns"). Optional: skip this and call `:validate` directly when the use case is already known. Reads only the file's first row, not its data.
     * Every eligible use case is returned, including ones matching nothing: the "nothing fits, pick anyway" view needs the full list. Highest match first.
     * CSV only — an xlsx import fails with 400 rather than silently returning zero matches, which would look identical to "we checked and nothing matches".
     */
    'post'(
      parameters?: Parameters<Paths.SuggestErpImportUseCases.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SuggestErpImportUseCases.Responses.$200>
  }
  ['/v2/erp/imports/{importId}:execute']: {
    /**
     * executeErpImport - executeErpImport
     * 
     * Confirm and run the write phase of a validated import. Only a READY job may be executed; any other status returns 409.
     * The verdict is re-checked against live inputs first: if the mapping or an entity schema changed since the check, this returns 409 `VALIDATION_STALE` and leaves the verdict untouched for `:validate` to re-form.
     */
    'post'(
      parameters?: Parameters<Paths.ExecuteErpImport.PathParameters> | null,
      data?: Paths.ExecuteErpImport.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ExecuteErpImport.Responses.$202>
  }
  ['/v2/erp/imports/{importId}:abort']: {
    /**
     * abortErpImport - abortErpImport
     * 
     * Ask a running import to stop. Valid while the job is VALIDATING or PROCESSING; any other status returns 409.
     * The stop is cooperative: the job passes through CANCELLING and typically reaches CANCELLED within seconds.
     * Rows already published to the platform are **kept**: this is a stop, not a rollback. Aborting during VALIDATING has published nothing, so it is always clean; aborting during PROCESSING leaves a partial import, and the rows that landed are visible in monitoring under the job's correlation_id.
     */
    'post'(
      parameters?: Parameters<Paths.AbortErpImport.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AbortErpImport.Responses.$202>
  }
  ['/v2/imports']: {
    /**
     * createImport - createImport
     * 
     * Register an already-uploaded file (S3 ref) as a file import job. Returns the job and a file preview. Nothing runs yet: no import template is chosen and no validation starts here. Optionally rank templates with POST /v2/imports/{importId}:suggest-templates, then start validation with POST /v2/imports/{importId}:validate.
     * Pass `import_id` to repoint an existing import at a different file instead, keeping its id and its place in the history — allowed while the import has written nothing.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateImport.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateImport.Responses.$200 | Paths.CreateImport.Responses.$201>
    /**
     * listImports - listImports
     * 
     * List recent file import jobs for the org, newest first.
     * 
     * Pass `next_cursor` back as `cursor` for the next page. A page can be
     * shorter than `limit` and still have more behind it (always so when
     * filtering by `template_id`), so stop on `next_cursor: null`.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListImports.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListImports.Responses.$200>
  }
  ['/v2/imports/{importId}']: {
    /**
     * getImport - getImport
     * 
     * Get a file import job (status, counts, progress). This is the endpoint to poll.
     */
    'get'(
      parameters?: Parameters<Paths.GetImport.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetImport.Responses.$200>
    /**
     * deleteImport - deleteImport
     * 
     * Remove an import and the file it owns. Allowed from any status: an import whose run is still in flight is stopped by the deletion, and rows it already wrote stay written.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteImport.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteImport.Responses.$204>
  }
  ['/v2/imports/{importId}:validate']: {
    /**
     * validateImport - validateImport
     * 
     * Choose the import template to read this file with, and start the validate phase.
     * Callable from PENDING, READY and FAILED — so a wrong choice is corrected by calling this again with a different template, rather than re-uploading. Each call replaces any previous verdict. Any other status returns 409.
     */
    'post'(
      parameters?: Parameters<Paths.ValidateImport.PathParameters> | null,
      data?: Paths.ValidateImport.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ValidateImport.Responses.$202>
  }
  ['/v2/imports/{importId}:suggest-templates']: {
    /**
     * suggestImportTemplates - suggestImportTemplates
     * 
     * Rank the org's import templates against this file's columns — the input to the ranked picker ("matches 6 of your 7 columns"). Optional: skip this and call `:validate` directly when the template is already known. Reads only the file's first row, not its data.
     * Every template is returned, including ones matching nothing: the "nothing fits, pick anyway" view needs the full list. Highest match first.
     * CSV only — an xlsx import fails with 400 rather than silently returning zero matches, which would look identical to "we checked and nothing matches".
     */
    'post'(
      parameters?: Parameters<Paths.SuggestImportTemplates.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SuggestImportTemplates.Responses.$200>
  }
  ['/v2/imports/{importId}:execute']: {
    /**
     * executeImport - executeImport
     * 
     * Confirm and run the write phase of a validated import. Only a READY job may be executed; any other status returns 409.
     * The verdict is re-checked against live inputs first: if the mapping or an entity schema changed since the check, this returns 409 `VALIDATION_STALE` and leaves the verdict untouched for `:validate` to re-form.
     */
    'post'(
      parameters?: Parameters<Paths.ExecuteImport.PathParameters> | null,
      data?: Paths.ExecuteImport.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ExecuteImport.Responses.$202>
  }
  ['/v2/imports/{importId}:abort']: {
    /**
     * abortImport - abortImport
     * 
     * Ask a running import to stop. Valid while the job is VALIDATING or PROCESSING; any other status returns 409.
     * The stop is cooperative: the job passes through CANCELLING and typically reaches CANCELLED within seconds.
     * Rows already published to the platform are **kept**: this is a stop, not a rollback. Aborting during VALIDATING has published nothing, so it is always clean; aborting during PROCESSING leaves a partial import, and the rows that landed are listed by GET /v2/imports/{importId}/results.
     */
    'post'(
      parameters?: Parameters<Paths.AbortImport.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AbortImport.Responses.$202>
  }
  ['/v2/imports/{importId}/results']: {
    /**
     * getImportResults - getImportResults
     * 
     * Per-row outcomes of an executed import, from monitoring. `summary` counts the rows the platform has reported on so far — it keeps growing for a while after the job reaches IMPORTED, since rows are processed asynchronously. `failed_rows` lists one entry per failed row, newest first, paged with `cursor`.
     * An import that never ran its write phase returns zero counts and no rows.
     */
    'get'(
      parameters?: Parameters<Paths.GetImportResults.QueryParameters & Paths.GetImportResults.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetImportResults.Responses.$200>
  }
  ['/v2/imports/{importId}/download']: {
    /**
     * downloadImportFile - downloadImportFile
     * 
     * A short-lived presigned URL that downloads the file this import was registered with — the import's own copy, so exactly what `:validate` and `:execute` read. The URL serves the file as an attachment under its original filename, and a portal page may fetch it.
     */
    'get'(
      parameters?: Parameters<Paths.DownloadImportFile.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DownloadImportFile.Responses.$200>
  }
  ['/v2/import-templates']: {
    /**
     * listImportTemplates - listImportTemplates
     * 
     * List the org's import templates, sorted by name.
     * 
     * Pass `next_cursor` back as `cursor` for the next page; stop on `next_cursor: null`.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListImportTemplates.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListImportTemplates.Responses.$200>
    /**
     * createImportTemplate - createImportTemplate
     * 
     * Save a mapping as a reusable import template. The mapping is checked like any inbound mapping: an invalid configuration, or a `unique_ids` entry that is not an indexed attribute of its entity schema, returns 400.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateImportTemplate.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateImportTemplate.Responses.$201>
  }
  ['/v2/import-templates/{templateId}']: {
    /**
     * getImportTemplate - getImportTemplate
     * 
     * Get one import template.
     */
    'get'(
      parameters?: Parameters<Paths.GetImportTemplate.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetImportTemplate.Responses.$200>
    /**
     * updateImportTemplate - updateImportTemplate
     * 
     * Replace an import template's name, description, mapping and source mapping. A changed mapping becomes a new version of the template: imports validated before keep the mapping they were checked against, including their rows still waiting to be written. New validations use the new mapping.
     */
    'put'(
      parameters?: Parameters<Paths.UpdateImportTemplate.PathParameters> | null,
      data?: Paths.UpdateImportTemplate.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateImportTemplate.Responses.$200>
    /**
     * deleteImportTemplate - deleteImportTemplate
     * 
     * Delete an import template. Past imports keep their `template_id`, and their results stay readable; imports not yet executed can no longer be executed with it. Refused with `409` (`IMPORT_TEMPLATE_IN_USE`) while an import is still running with it, or ended less than a day ago, since its rows may still be waiting to be written.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteImportTemplate.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteImportTemplate.Responses.$204>
  }
  ['/v1/bulk-imports/window']: {
    /**
     * getBulkImportWindow - getBulkImportWindow
     * 
     * The bulk import window of the caller's organisation, if one is booked, and
     * the lane its inbound updates run on right now. During a window the
     * organisation's updates run on their own lane, so a large import or
     * migration neither waits behind nor slows down other customers.
     * `enabled` says whether windows can be booked on this stage at all.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBulkImportWindow.Responses.$200>
    /**
     * putBulkImportWindow - putBulkImportWindow
     * 
     * Books the bulk import window of the caller's organisation. A window that
     * has not started yet is replaced; one that is active is refused
     * (`window-active`). A window lasts at most 24 hours and starts at most 30
     * days ahead (and at most one minute in the past). Refusals answer 409 with
     * an `error_code` and one plain sentence.
     * 
     */
    'put'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.PutBulkImportWindow.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PutBulkImportWindow.Responses.$200>
    /**
     * deleteBulkImportWindow - deleteBulkImportWindow
     * 
     * Cancels the bulk import window of the caller's organisation. An active
     * window may be cancelled too: its own lane is then given back by the
     * normal rules, once the updates already on it are done.
     * 
     */
    'delete'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteBulkImportWindow.Responses.$204>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type AccessLogEntry = Components.Schemas.AccessLogEntry;
export type AckOutboundMessagesRequest = Components.Schemas.AckOutboundMessagesRequest;
export type AckOutboundMessagesResponse = Components.Schemas.AckOutboundMessagesResponse;
export type AckResult = Components.Schemas.AckResult;
export type AutoRefreshSettings = Components.Schemas.AutoRefreshSettings;
export type BulkImportLane = Components.Schemas.BulkImportLane;
export type BulkImportWindow = Components.Schemas.BulkImportWindow;
export type BulkImportWindowLimits = Components.Schemas.BulkImportWindowLimits;
export type BulkImportWindowRefusal = Components.Schemas.BulkImportWindowRefusal;
export type BulkImportWindowRequest = Components.Schemas.BulkImportWindowRequest;
export type BulkImportWindowStatus = Components.Schemas.BulkImportWindowStatus;
export type CommitTypesRequest = Components.Schemas.CommitTypesRequest;
export type CommitTypesResponse = Components.Schemas.CommitTypesResponse;
export type ConfigPushEnvironment = Components.Schemas.ConfigPushEnvironment;
export type ConnectorConfig = Components.Schemas.ConnectorConfig;
export type CorrelationCloseResult = Components.Schemas.CorrelationCloseResult;
export type CorrelationStatus = Components.Schemas.CorrelationStatus;
export type CorrelationStatusList = Components.Schemas.CorrelationStatusList;
export type CorrelationUseCaseCounts = Components.Schemas.CorrelationUseCaseCounts;
export type CorrelationWaitBadRequest = Components.Schemas.CorrelationWaitBadRequest;
export type CorrelationWaitResult = Components.Schemas.CorrelationWaitResult;
export type CreateErpImportRequest = Components.Schemas.CreateErpImportRequest;
export type CreateErpImportResponse = Components.Schemas.CreateErpImportResponse;
export type CreateFileProxyUseCaseRequest = Components.Schemas.CreateFileProxyUseCaseRequest;
export type CreateImportRequest = Components.Schemas.CreateImportRequest;
export type CreateImportResponse = Components.Schemas.CreateImportResponse;
export type CreateInboundUseCaseRequest = Components.Schemas.CreateInboundUseCaseRequest;
export type CreateIntegrationRequest = Components.Schemas.CreateIntegrationRequest;
export type CreateManagedCallUseCaseRequest = Components.Schemas.CreateManagedCallUseCaseRequest;
export type CreateOutboundUseCaseRequest = Components.Schemas.CreateOutboundUseCaseRequest;
export type CreateSecureProxyUseCaseRequest = Components.Schemas.CreateSecureProxyUseCaseRequest;
export type CreateUseCaseRequest = Components.Schemas.CreateUseCaseRequest;
export type CreateUseCaseRequestBase = Components.Schemas.CreateUseCaseRequestBase;
export type DeleteIntegrationAppMappingRequest = Components.Schemas.DeleteIntegrationAppMappingRequest;
export type DeliveryConfig = Components.Schemas.DeliveryConfig;
export type DirectEntityOperation = Components.Schemas.DirectEntityOperation;
export type DirectMeterReadingOperation = Components.Schemas.DirectMeterReadingOperation;
export type DirectPayload = Components.Schemas.DirectPayload;
export type DirectRelationItem = Components.Schemas.DirectRelationItem;
export type DirectRelationRefItem = Components.Schemas.DirectRelationRefItem;
export type DirectRelationRefValue = Components.Schemas.DirectRelationRefValue;
export type DirectRelationValue = Components.Schemas.DirectRelationValue;
export type DirectSimulationError = Components.Schemas.DirectSimulationError;
export type DirectSimulationRequest = Components.Schemas.DirectSimulationRequest;
export type DirectSimulationResponse = Components.Schemas.DirectSimulationResponse;
export type DocumentationPage = Components.Schemas.DocumentationPage;
export type DocumentationPageSummary = Components.Schemas.DocumentationPageSummary;
export type EmbeddedFileProxyUseCaseRequest = Components.Schemas.EmbeddedFileProxyUseCaseRequest;
export type EmbeddedInboundUseCaseRequest = Components.Schemas.EmbeddedInboundUseCaseRequest;
export type EmbeddedManagedCallUseCaseRequest = Components.Schemas.EmbeddedManagedCallUseCaseRequest;
export type EmbeddedOutboundUseCaseRequest = Components.Schemas.EmbeddedOutboundUseCaseRequest;
export type EmbeddedSecureProxyUseCaseRequest = Components.Schemas.EmbeddedSecureProxyUseCaseRequest;
export type EmbeddedUseCaseRequest = Components.Schemas.EmbeddedUseCaseRequest;
export type EmbeddedUseCaseRequestBase = Components.Schemas.EmbeddedUseCaseRequestBase;
export type EntityPruneScopeUpdate = Components.Schemas.EntityPruneScopeUpdate;
export type EntitySyncState = Components.Schemas.EntitySyncState;
export type EntitySyncStatusResponse = Components.Schemas.EntitySyncStatusResponse;
export type EntityUpdate = Components.Schemas.EntityUpdate;
export type EnvVarRefConfig = Components.Schemas.EnvVarRefConfig;
export type EnvironmentFieldConfig = Components.Schemas.EnvironmentFieldConfig;
export type ErpEvent = Components.Schemas.ErpEvent;
export type ErpEventV3 = Components.Schemas.ErpEventV3;
export type ErpImportDownload = Components.Schemas.ErpImportDownload;
export type ErpImportEntityDetail = Components.Schemas.ErpImportEntityDetail;
export type ErpImportError = Components.Schemas.ErpImportError;
export type ErpImportFilePreview = Components.Schemas.ErpImportFilePreview;
export type ErpImportIssue = Components.Schemas.ErpImportIssue;
export type ErpImportJob = Components.Schemas.ErpImportJob;
export type ErpImportList = Components.Schemas.ErpImportList;
export type ErpImportProgress = Components.Schemas.ErpImportProgress;
export type ErpImportUseCaseSuggestion = Components.Schemas.ErpImportUseCaseSuggestion;
export type ErpImportValidation = Components.Schemas.ErpImportValidation;
export type ErpUpdateEventStatus = Components.Schemas.ErpUpdateEventStatus;
export type ErpUpdateProcessedEntity = Components.Schemas.ErpUpdateProcessedEntity;
export type ErpUpdateProcessingError = Components.Schemas.ErpUpdateProcessingError;
export type ErpUpdatesEventsV2Request = Components.Schemas.ErpUpdatesEventsV2Request;
export type ErpUpdatesEventsV3Request = Components.Schemas.ErpUpdatesEventsV3Request;
export type ErrorResponseBase = Components.Schemas.ErrorResponseBase;
export type ExecuteErpImportRequest = Components.Schemas.ExecuteErpImportRequest;
export type ExecuteImportRequest = Components.Schemas.ExecuteImportRequest;
export type ExternalMonitoringSpan = Components.Schemas.ExternalMonitoringSpan;
export type FileProxyAuth = Components.Schemas.FileProxyAuth;
export type FileProxyDeliveryConfig = Components.Schemas.FileProxyDeliveryConfig;
export type FileProxyFanOutConfig = Components.Schemas.FileProxyFanOutConfig;
export type FileProxyParam = Components.Schemas.FileProxyParam;
export type FileProxyResponseConfig = Components.Schemas.FileProxyResponseConfig;
export type FileProxySecureProxyAttachment = Components.Schemas.FileProxySecureProxyAttachment;
export type FileProxyStep = Components.Schemas.FileProxyStep;
export type FileProxyUploadConfig = Components.Schemas.FileProxyUploadConfig;
export type FileProxyUrlConfig = Components.Schemas.FileProxyUrlConfig;
export type FileProxyUrlParam = Components.Schemas.FileProxyUrlParam;
export type FileProxyUrlParams = Components.Schemas.FileProxyUrlParams;
export type FileProxyUseCase = Components.Schemas.FileProxyUseCase;
export type FileProxyUseCaseConfiguration = Components.Schemas.FileProxyUseCaseConfiguration;
export type FileProxyUseCaseHistoryEntry = Components.Schemas.FileProxyUseCaseHistoryEntry;
export type GenerateTypesPreviewResponse = Components.Schemas.GenerateTypesPreviewResponse;
export type GenerateTypesRequest = Components.Schemas.GenerateTypesRequest;
export type GenerateTypesResponse = Components.Schemas.GenerateTypesResponse;
export type GetMonitoringRunCompletionV2Request = Components.Schemas.GetMonitoringRunCompletionV2Request;
export type GetMonitoringStatsRequest = Components.Schemas.GetMonitoringStatsRequest;
export type GetMonitoringStatsV2Request = Components.Schemas.GetMonitoringStatsV2Request;
export type GetMonitoringTimeSeriesRequest = Components.Schemas.GetMonitoringTimeSeriesRequest;
export type GetMonitoringTimeSeriesV2Request = Components.Schemas.GetMonitoringTimeSeriesV2Request;
export type ImportFailedRow = Components.Schemas.ImportFailedRow;
export type ImportJob = Components.Schemas.ImportJob;
export type ImportList = Components.Schemas.ImportList;
export type ImportResults = Components.Schemas.ImportResults;
export type ImportSuggestion = Components.Schemas.ImportSuggestion;
export type ImportTemplate = Components.Schemas.ImportTemplate;
export type ImportTemplateGroupByColumn = Components.Schemas.ImportTemplateGroupByColumn;
export type ImportTemplateList = Components.Schemas.ImportTemplateList;
export type ImportTemplateSourceMapping = Components.Schemas.ImportTemplateSourceMapping;
export type ImportTemplateSuggestion = Components.Schemas.ImportTemplateSuggestion;
export type ImportWriting = Components.Schemas.ImportWriting;
export type InboundIntegrationEventConfiguration = Components.Schemas.InboundIntegrationEventConfiguration;
export type InboundMonitoringEvent = Components.Schemas.InboundMonitoringEvent;
export type InboundUseCase = Components.Schemas.InboundUseCase;
export type InboundUseCaseHistoryEntry = Components.Schemas.InboundUseCaseHistoryEntry;
export type IngestExternalMonitoringEventsRequest = Components.Schemas.IngestExternalMonitoringEventsRequest;
export type IngestExternalMonitoringEventsResponse = Components.Schemas.IngestExternalMonitoringEventsResponse;
export type Integration = Components.Schemas.Integration;
export type IntegrationAppMapping = Components.Schemas.IntegrationAppMapping;
export type IntegrationConfig = Components.Schemas.IntegrationConfig;
export type IntegrationConfigPush = Components.Schemas.IntegrationConfigPush;
export type IntegrationConfigurationV1 = Components.Schemas.IntegrationConfigurationV1;
export type IntegrationConfigurationV2 = Components.Schemas.IntegrationConfigurationV2;
export type IntegrationEditableFields = Components.Schemas.IntegrationEditableFields;
export type IntegrationEntity = Components.Schemas.IntegrationEntity;
export type IntegrationEntityConditional = Components.Schemas.IntegrationEntityConditional;
export type IntegrationEntityField = Components.Schemas.IntegrationEntityField;
export type IntegrationEntityFromRows = Components.Schemas.IntegrationEntityFromRows;
export type IntegrationEntitySharing = Components.Schemas.IntegrationEntitySharing;
export type IntegrationEntitySharingPartner = Components.Schemas.IntegrationEntitySharingPartner;
export type IntegrationEntitySharingPartnerLookup = Components.Schemas.IntegrationEntitySharingPartnerLookup;
export type IntegrationFieldV1 = Components.Schemas.IntegrationFieldV1;
export type IntegrationLifecycle = Components.Schemas.IntegrationLifecycle;
export type IntegrationLifecycleDelivery = Components.Schemas.IntegrationLifecycleDelivery;
export type IntegrationMap = Components.Schemas.IntegrationMap;
export type IntegrationMeterReading = Components.Schemas.IntegrationMeterReading;
export type IntegrationNotificationConfig = Components.Schemas.IntegrationNotificationConfig;
export type IntegrationObjectV1 = Components.Schemas.IntegrationObjectV1;
export type IntegrationSettings = Components.Schemas.IntegrationSettings;
export type IntegrationWithUseCases = Components.Schemas.IntegrationWithUseCases;
export type LifecycleTarget = Components.Schemas.LifecycleTarget;
export type ManagedCallAuth = Components.Schemas.ManagedCallAuth;
export type ManagedCallErrorResponse = Components.Schemas.ManagedCallErrorResponse;
export type ManagedCallExecuteRequest = Components.Schemas.ManagedCallExecuteRequest;
export type ManagedCallExecuteResponse = Components.Schemas.ManagedCallExecuteResponse;
export type ManagedCallOperation = Components.Schemas.ManagedCallOperation;
export type ManagedCallOperationConfig = Components.Schemas.ManagedCallOperationConfig;
export type ManagedCallUseCase = Components.Schemas.ManagedCallUseCase;
export type ManagedCallUseCaseHistoryEntry = Components.Schemas.ManagedCallUseCaseHistoryEntry;
export type MappedFieldValue = Components.Schemas.MappedFieldValue;
export type MappingSimulationRequest = Components.Schemas.MappingSimulationRequest;
export type MappingSimulationResponse = Components.Schemas.MappingSimulationResponse;
export type MappingSimulationV2Request = Components.Schemas.MappingSimulationV2Request;
export type MappingSimulationWarning = Components.Schemas.MappingSimulationWarning;
export type MeterReadingPruneScopeConfig = Components.Schemas.MeterReadingPruneScopeConfig;
export type MeterReadingPruneScopeUpdate = Components.Schemas.MeterReadingPruneScopeUpdate;
export type MeterReadingUpdate = Components.Schemas.MeterReadingUpdate;
export type MeterUniqueIdsConfig = Components.Schemas.MeterUniqueIdsConfig;
export type MonitoringCode = Components.Schemas.MonitoringCode;
export type MonitoringEventV2 = Components.Schemas.MonitoringEventV2;
export type MonitoringRunCompletionV2 = Components.Schemas.MonitoringRunCompletionV2;
export type MonitoringRunCompletionV2Response = Components.Schemas.MonitoringRunCompletionV2Response;
export type MonitoringRunEntriesV2 = Components.Schemas.MonitoringRunEntriesV2;
export type MonitoringStats = Components.Schemas.MonitoringStats;
export type MonitoringStatsV2 = Components.Schemas.MonitoringStatsV2;
export type MonitoringTraceResponse = Components.Schemas.MonitoringTraceResponse;
export type NotificationChannelSet = Components.Schemas.NotificationChannelSet;
export type NotificationDigestConfig = Components.Schemas.NotificationDigestConfig;
export type NotificationHistoryItem = Components.Schemas.NotificationHistoryItem;
export type NotificationHistoryResponse = Components.Schemas.NotificationHistoryResponse;
export type NotificationRecipient = Components.Schemas.NotificationRecipient;
export type NotificationRule = Components.Schemas.NotificationRule;
export type NotificationRuleStatus = Components.Schemas.NotificationRuleStatus;
export type NotificationStatusResponse = Components.Schemas.NotificationStatusResponse;
export type OutboundConflict = Components.Schemas.OutboundConflict;
export type OutboundDlqListResponse = Components.Schemas.OutboundDlqListResponse;
export type OutboundDlqMessage = Components.Schemas.OutboundDlqMessage;
export type OutboundFileProxyTargetStatus = Components.Schemas.OutboundFileProxyTargetStatus;
export type OutboundIntegrationEventConfiguration = Components.Schemas.OutboundIntegrationEventConfiguration;
export type OutboundMapping = Components.Schemas.OutboundMapping;
export type OutboundMappingSimulationError = Components.Schemas.OutboundMappingSimulationError;
export type OutboundMessage = Components.Schemas.OutboundMessage;
export type OutboundMonitoringEvent = Components.Schemas.OutboundMonitoringEvent;
export type OutboundPollStatus = Components.Schemas.OutboundPollStatus;
export type OutboundStatusResponse = Components.Schemas.OutboundStatusResponse;
export type OutboundUseCase = Components.Schemas.OutboundUseCase;
export type OutboundUseCaseHistoryEntry = Components.Schemas.OutboundUseCaseHistoryEntry;
export type OutboundUseCaseStatus = Components.Schemas.OutboundUseCaseStatus;
export type PollDeliveryConfig = Components.Schemas.PollDeliveryConfig;
export type PollOutboundMessagesRequest = Components.Schemas.PollOutboundMessagesRequest;
export type PollOutboundMessagesResponse = Components.Schemas.PollOutboundMessagesResponse;
export type PortalOrigin = Components.Schemas.PortalOrigin;
export type PortalRefConfig = Components.Schemas.PortalRefConfig;
export type PortalRefFilter = Components.Schemas.PortalRefFilter;
export type PruneScopeConfig = Components.Schemas.PruneScopeConfig;
export type QueryAccessLogsRequest = Components.Schemas.QueryAccessLogsRequest;
export type QueryEventsRequest = Components.Schemas.QueryEventsRequest;
export type QueryInboundMonitoringEventsRequest = Components.Schemas.QueryInboundMonitoringEventsRequest;
export type QueryMonitoringEventsV2Request = Components.Schemas.QueryMonitoringEventsV2Request;
export type QueryOutboundMonitoringEventsRequest = Components.Schemas.QueryOutboundMonitoringEventsRequest;
export type RedriveOutboundDlqRequest = Components.Schemas.RedriveOutboundDlqRequest;
export type RedriveOutboundDlqResponse = Components.Schemas.RedriveOutboundDlqResponse;
export type RedriveOutboundDlqResult = Components.Schemas.RedriveOutboundDlqResult;
export type RelationConfig = Components.Schemas.RelationConfig;
export type RelationItemConfig = Components.Schemas.RelationItemConfig;
export type RelationRefItemConfig = Components.Schemas.RelationRefItemConfig;
export type RelationRefValueConfig = Components.Schemas.RelationRefValueConfig;
export type RelationRefsConfig = Components.Schemas.RelationRefsConfig;
export type RelationUniqueIdField = Components.Schemas.RelationUniqueIdField;
export type RepeatableFieldType = Components.Schemas.RepeatableFieldType;
export type ReplayEventsRequest = Components.Schemas.ReplayEventsRequest;
export type RuleBaselineBucket = Components.Schemas.RuleBaselineBucket;
export type RuleBaselineStatus = Components.Schemas.RuleBaselineStatus;
export type S3Reference = Components.Schemas.S3Reference;
export type SecureProxyRequest = Components.Schemas.SecureProxyRequest;
export type SecureProxyResponse = Components.Schemas.SecureProxyResponse;
export type SecureProxySummary = Components.Schemas.SecureProxySummary;
export type SecureProxyUpstreamError = Components.Schemas.SecureProxyUpstreamError;
export type SecureProxyUseCase = Components.Schemas.SecureProxyUseCase;
export type SecureProxyUseCaseConfiguration = Components.Schemas.SecureProxyUseCaseConfiguration;
export type SecureProxyUseCaseHistoryEntry = Components.Schemas.SecureProxyUseCaseHistoryEntry;
export type SecureProxyWhitelist = Components.Schemas.SecureProxyWhitelist;
export type SecureProxyWhitelistUpdate = Components.Schemas.SecureProxyWhitelistUpdate;
export type SetIntegrationAppMappingRequest = Components.Schemas.SetIntegrationAppMappingRequest;
export type SimulateOutboundMappingRequest = Components.Schemas.SimulateOutboundMappingRequest;
export type SimulateOutboundMappingResponse = Components.Schemas.SimulateOutboundMappingResponse;
export type SuggestErpImportUseCasesResponse = Components.Schemas.SuggestErpImportUseCasesResponse;
export type SuggestImportTemplatesResponse = Components.Schemas.SuggestImportTemplatesResponse;
export type TestNotificationRequest = Components.Schemas.TestNotificationRequest;
export type TestNotificationResponse = Components.Schemas.TestNotificationResponse;
export type TimeSeriesBreakdownItemV2 = Components.Schemas.TimeSeriesBreakdownItemV2;
export type TimeSeriesBucket = Components.Schemas.TimeSeriesBucket;
export type TimeSeriesBucketV2 = Components.Schemas.TimeSeriesBucketV2;
export type TriggerErpActionRequest = Components.Schemas.TriggerErpActionRequest;
export type TriggerWebhookResp = Components.Schemas.TriggerWebhookResp;
export type TypeAnnotations = Components.Schemas.TypeAnnotations;
export type TypeDescriptor = Components.Schemas.TypeDescriptor;
export type UnblockOutboundStreamRequest = Components.Schemas.UnblockOutboundStreamRequest;
export type UnblockOutboundStreamResponse = Components.Schemas.UnblockOutboundStreamResponse;
export type UpdateFileProxyUseCaseRequest = Components.Schemas.UpdateFileProxyUseCaseRequest;
export type UpdateInboundUseCaseRequest = Components.Schemas.UpdateInboundUseCaseRequest;
export type UpdateIntegrationRequest = Components.Schemas.UpdateIntegrationRequest;
export type UpdateManagedCallUseCaseRequest = Components.Schemas.UpdateManagedCallUseCaseRequest;
export type UpdateOutboundUseCaseRequest = Components.Schemas.UpdateOutboundUseCaseRequest;
export type UpdateSecureProxyUseCaseRequest = Components.Schemas.UpdateSecureProxyUseCaseRequest;
export type UpdateUseCaseRequest = Components.Schemas.UpdateUseCaseRequest;
export type UpdateUseCaseRequestBase = Components.Schemas.UpdateUseCaseRequestBase;
export type UpsertDocumentationPageRequest = Components.Schemas.UpsertDocumentationPageRequest;
export type UpsertImportTemplateRequest = Components.Schemas.UpsertImportTemplateRequest;
export type UpsertIntegrationWithUseCasesRequest = Components.Schemas.UpsertIntegrationWithUseCasesRequest;
export type UseCase = Components.Schemas.UseCase;
export type UseCaseBase = Components.Schemas.UseCaseBase;
export type UseCaseChangeActor = Components.Schemas.UseCaseChangeActor;
export type UseCaseHistoryEntry = Components.Schemas.UseCaseHistoryEntry;
export type UseCaseHistoryEntryBase = Components.Schemas.UseCaseHistoryEntryBase;
export type UseCaseTypePreview = Components.Schemas.UseCaseTypePreview;
export type ValidateErpImportRequest = Components.Schemas.ValidateErpImportRequest;
export type ValidateImportRequest = Components.Schemas.ValidateImportRequest;
export type WebhookDeliveryConfig = Components.Schemas.WebhookDeliveryConfig;
export type WebhookStatus = Components.Schemas.WebhookStatus;
