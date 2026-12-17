/* Auto-copied from event-catalog-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Responses {
        export type InvalidRequest = /**
         * A rejected request. `issues` lists every problem for clients; `error` summarises them for
         * people reading the response (request schema, payload and definition errors repeat each
         * issue in it). A body that does not match the request schema is rejected before anything
         * else is checked, and reports every mismatch, not only the first.
         *
         */
        Schemas.ValidationErrorResponse;
    }
    namespace Schemas {
        /**
         * A schema field representing file attachments associated with the event.
         * Present in schema_fields for events tagged with "attachment".
         *
         */
        export interface AttachmentField {
            items: /* A file attachment associated with an event */ EventAttachment;
            /**
             * Whether this field is required in the event payload
             */
            required?: boolean;
        }
        /**
         * Common metadata fields present in all event payloads
         */
        export interface CommonEventMetadata {
            /**
             * epilot tenant/organization ID
             */
            _org_id: string;
            /**
             * ISO 8601 timestamp when event occurred
             */
            _event_time: string; // date-time
            /**
             * Unique event identifier (ULID)
             */
            _event_id: string;
            /**
             * Event name from catalog
             */
            _event_name: string;
            /**
             * Schema version number
             */
            _event_version: string;
            /**
             * Source that triggered the event
             */
            _event_source: string;
            /**
             * Unique acknowledgment tracking ID for the event
             */
            _ack_id?: string;
            _debounce?: /**
             * Present only on events published by a debounced entity trigger (see `EventDebounce`):
             * how many matching changes the event merges and when they happened.
             *
             */
            DebounceMetadata;
        }
        export interface ContextEntity {
            /**
             * Schema slug of the context entity
             * example:
             * meter
             */
            entity_schema: string;
            /**
             * Whether this field is required in the event payload
             */
            required?: boolean;
        }
        /**
         * Complete immutable custom-event v1.0 definition projected from a required entity graph. Publication is a separate conditional action.
         */
        export interface CreateCustomEventPayload {
            event_name: string; // ^[A-Z][A-Za-z0-9]{2,79}$
            event_title: string;
            event_description?: string;
            event_tags?: string[];
            schema_fields: {
                [name: string]: /* Custom v1 fields support graph-projected JSON Schema values and context entities; attachment semantics are built-in-only. */ CustomSchemaField;
            };
            entity_graph: /* Entity graph definition for resolving related entities */ GraphDefinition;
            entity_operation?: /**
             * Configuration for triggering an event based on entity operations.
             *
             * When an entity operation matches the configured criteria, the event will be triggered.
             * - On createEntity: the attribute must be present in the entity payload
             * - On updateEntity: the attribute must be in diff.added, diff.updated, or diff.deleted
             * - On deleteEntity: the event triggers when the entity is deleted (attributes not checked)
             *
             */
            EntityOperationTrigger;
            automation_trigger?: boolean;
            /**
             * Allows API-source triggering independently of Automation (which also uses HTTP). Must be false for Automation-only events.
             */
            api_trigger?: boolean;
            /**
             * Restricts triggering to Automation with durable delivery and strict readiness. Requires automation_trigger true, api_trigger false, and no entity_operation.
             */
            automation_trigger_only?: boolean;
            /**
             * Required cardinality-one graph seed for an Automation-only event. Inherited restrictions cannot be changed.
             */
            automation_trigger_seed_node?: string;
            mapping?: /* Guided mappings use schema_fields graph_source expressions; raw mode evaluates one JSONata object transform. */ EventMapping;
            lineage?: /* Optional catalog lineage to a separately named base event. Built-in inheritance is validated against this exact registered version; its trigger restrictions cannot be removed or replaced. It does not replace the base event. */ CustomEventLineage;
            example?: {
                [name: string]: any;
            };
        }
        /**
         * Optional catalog lineage to a separately named base event. Built-in inheritance is validated against this exact registered version; its trigger restrictions cannot be removed or replaced. It does not replace the base event.
         */
        export interface CustomEventLineage {
            base_event_name: string;
            base_event_version: string;
        }
        /**
         * A pending successor to a published custom event, with the version it would become.
         *
         */
        export interface CustomEventVersionDraft {
            config: /* Event configuration with required fields */ EventConfig;
            /**
             * How the draft differs from the live version.
             * - `none`: nothing changed, so there is nothing to publish.
             * - `minor`: purely additive — new payload fields or new graph nodes. Pinned consumers keep
             *   their exact shape once the additions are stripped.
             * - `major`: an existing field's projection changed. The schema is unchanged, so only a
             *   version bump tells a pinned consumer that familiar fields now carry different values.
             * - `blocked`: removals, retypes or loosened requiredness. These need a transformer only a
             *   human can author, or data that no longer travels with the event.
             *
             */
            change_class: "none" | "minor" | "major" | "blocked";
            /**
             * The version this draft would be published as. Null when `change_class` is none or blocked.
             * example:
             * 1.1
             */
            next_version?: string | null;
            /**
             * Declared field-level changes against the live version.
             */
            changes: /**
             * A field-level change descriptor. Powers the declarative half of the
             * version DSL.
             *
             */
            FieldChange[];
            /**
             * Fields whose projection changed while their schema stayed identical.
             */
            remapped_fields: string[];
            /**
             * Entity-graph nodes this draft adds, which surface as new top-level payload keys.
             */
            added_nodes: string[];
            /**
             * Why the draft cannot be versioned automatically. Present only when `change_class` is `blocked`.
             */
            blocked_reason?: string;
        }
        /**
         * Custom v1 fields support graph-projected JSON Schema values and context entities; attachment semantics are built-in-only.
         */
        export type CustomSchemaField = /* Custom v1 fields support graph-projected JSON Schema values and context entities; attachment semantics are built-in-only. */ /* A primitive JSON Schema field definition */ PrimitiveField | ContextEntity;
        /**
         * Present only on events published by a debounced entity trigger (see `EventDebounce`):
         * how many matching changes the event merges and when they happened.
         *
         */
        export interface DebounceMetadata {
            /**
             * Number of matching entity changes merged into this event
             * example:
             * 3
             */
            changes: number;
            /**
             * When the first change of the burst was received
             * example:
             * 2026-12-10T20:35:50.239Z
             */
            first_change_at: string; // date-time
            /**
             * When the last change of the burst was received
             * example:
             * 2026-12-10T20:35:53.271Z
             */
            last_change_at: string; // date-time
            /**
             * What released the event: the quiet period after the last change passed, the maximum
             * wait since the first change was reached, or the last automation execution that made
             * changes of the burst finished and the quiet period after its changes arrived passed
             * (`wait_for_automations`). `settings_changed`: the event's debounce setting was changed
             * and published the burst at that moment. Every burst published because debounce was
             * turned off carries it. After another change (a shorter quiet period or max wait, or no
             * longer waiting for automations), only a burst published earlier than its previous
             * setting would have published it does; a burst that was due by its previous setting
             * anyway keeps the reason that made it due.
             *
             * example:
             * quiet_period
             */
            fired_by: "quiet_period" | "max_wait" | "automations_finished" | "settings_changed";
        }
        /**
         * Configuration for triggering an event based on entity operations.
         *
         * When an entity operation matches the configured criteria, the event will be triggered.
         * - On createEntity: the attribute must be present in the entity payload
         * - On updateEntity: the attribute must be in diff.added, diff.updated, or diff.deleted
         * - On deleteEntity: the event triggers when the entity is deleted (attributes not checked)
         *
         */
        export interface EntityOperationTrigger {
            /**
             * List of entity operations that can trigger this event
             * example:
             * [
             *   "createEntity",
             *   "updateEntity"
             * ]
             */
            operation: ("createEntity" | "updateEntity" | "deleteEntity")[];
            /**
             * List of entity schema slugs that can trigger this event
             * example:
             * [
             *   "contact",
             *   "contract",
             *   "order"
             * ]
             */
            schema: string[];
            /**
             * Optional list of entity attributes to track for changes.
             * If specified, the event only triggers when these attributes are affected.
             * - On createEntity: attribute must be defined in the entity payload
             * - On updateEntity: attribute must be in diff.added, diff.updated, or diff.deleted
             * If not specified, all changes to matching entities will trigger the event.
             * Derived built-in triggers retain every inherited attribute; additions are OR alternatives.
             * An inherited unfiltered trigger cannot be narrowed by adding attribute filters.
             *
             * example:
             * [
             *   "email",
             *   "phone",
             *   "status"
             * ]
             */
            attribute?: string[];
            /**
             * Optional list of purpose names to filter by.
             * The entity must have at least one matching purpose in its _purpose array.
             * Purpose names are matched against the taxonomy classification names (e.g., "Kündigung", "Umzug/Auszug").
             * For custom events, names are allowed only when inherited unchanged from the actual
             * pinned built-in lineage version. New purposes must use stable purpose_filters IDs.
             * Names and stable IDs are OR alternatives; operation/schema/attribute conditions still apply.
             * If neither purpose nor purpose_filters is specified, the event triggers regardless of purpose.
             *
             * example:
             * [
             *   "Kündigung",
             *   "Umzug/Auszug"
             * ]
             */
            purpose?: string[];
            /**
             * Stable purpose IDs plus immutable display-name snapshots for custom events. Additive to inherited purpose names (OR). Inherited unfiltered triggers cannot be narrowed.
             */
            purpose_filters?: PurposeFilterSnapshot[];
            /**
             * Optional value filter for watched attributes, keyed by attribute name. The event only
             * triggers when a watched attribute listed here takes one of the given values — its value
             * in the entity payload on createEntity, its new value in diff.added / diff.updated on
             * updateEntity. A removed attribute never matches. Watched attributes not listed here
             * match on any change. Not applied on deleteEntity.
             * Inherited value filters cannot be changed by derived custom events.
             *
             * example:
             * {
             *   "registration_status": [
             *     "Registered"
             *   ]
             * }
             */
            attribute_values?: {
                [name: string]: (string | number | boolean)[];
            };
        }
        /**
         * An event instance in the event history
         * example:
         * {
         *   "_org_id": "org_123456",
         *   "_event_time": "2024-01-01T12:00:00Z",
         *   "_event_id": "01FZ4Z5FZ5FZ5FZ5FZ5FZ5FZ5F",
         *   "_event_name": "MeterReading",
         *   "_event_version": "1.0",
         *   "_event_source": "api",
         *   "_trigger_source_type": "api",
         *   "_trigger_source": "user_123456",
         *   "reading_value": 123.45,
         *   "reading_date": "2024-01-01T11:59:00Z",
         *   "read_by": "John Doe",
         *   "reason": "regular",
         *   "direction": "feed-out",
         *   "source": "portal",
         *   "meter_id": "550e8400-e29b-41d4-a716-446655440000",
         *   "counter_id": "660e8400-e29b-41d4-a716-446655440000",
         *   "meter_number": "MT123456789",
         *   "obis_number": "1-0:1.8.0",
         *   "unit": "kWh",
         *   "customer_id": "770e8400-e29b-41d4-a716-446655440000",
         *   "contract_id": "880e8400-e29b-41d4-a716-446655440000"
         * }
         */
        export interface Event {
            [name: string]: any;
            /**
             * epilot tenant/organization ID
             */
            _org_id: string;
            /**
             * ISO 8601 timestamp when event occurred
             */
            _event_time: string; // date-time
            /**
             * Unique event identifier (ULID)
             */
            _event_id: string;
            /**
             * Event name from catalog
             */
            _event_name: string;
            /**
             * Event payload version (MAJOR.MINOR)
             * example:
             * 1.0
             */
            _event_version: string;
            /**
             * Source that triggered the event
             */
            _event_source: string;
            /**
             * The type of system that triggered the event.
             * Common values: api, automation, operation, portal_user
             *
             * example:
             * api
             */
            _trigger_source_type?: string;
            /**
             * Identifier of the specific trigger source.
             * - For api: User ID or API key identifier
             * - For automation: Automation execution ID
             * - For operation: Activity ID from the entity operation
             * - For portal_user: Portal user email
             *
             */
            _trigger_source?: string;
            /**
             * Unique acknowledgment tracking ID for the event.
             * Used to track event delivery and processing status.
             *
             */
            _ack_id?: string;
            /**
             * Inline downgrade chain stamped by Event Catalog at publish time, ordered newest-to-oldest. Present ONLY on multi-version events. Internal versioning transport: consumers (e.g. svc-webhooks) walk the payload back to a pinned version using these JSONata steps, then strip the field before delivery -- end customers never receive it.
             */
            _downgrades?: /* One step of an event's inline `_downgrades` chain. Maps the current-version payload to the previous version via a JSONata expression. Stamped by Event Catalog at publish time; executed by consumers during walk-back, never by EC itself. */ InlineDowngradeStep[];
            /**
             * Ordered automation flow ids that caused this event (at most 100), propagated verbatim from the trigger input or the originating entity operation. Internal loop-prevention transport for automation-api; svc-webhooks strips it before delivery.
             */
            _automation_chain?: string[];
            _debounce?: /**
             * Present only on events published by a debounced entity trigger (see `EventDebounce`):
             * how many matching changes the event merges and when they happened.
             *
             */
            DebounceMetadata;
        }
        /**
         * A file attachment associated with an event
         */
        export interface EventAttachment {
            /**
             * Entity ID of the file
             */
            entity_id: string; // uuid
            /**
             * Name of the file
             */
            filename?: string;
            /**
             * MIME type of the file (e.g., application/pdf)
             */
            mime_type?: string;
            /**
             * File size in bytes
             */
            size_bytes?: number;
            /**
             * S3 reference for the file content
             */
            s3ref?: {
                /**
                 * S3 bucket name
                 */
                bucket: string;
                /**
                 * S3 object key
                 */
                key: string;
            };
            /**
             * File version index (always 0 for newly created files)
             */
            version_index: number;
            /**
             * Human-readable file size (e.g., "200 KB")
             */
            readable_size?: string;
        }
        /**
         * Event configuration with required fields
         */
        export interface EventConfig {
            /**
             * Unique human readable name of the event
             * example:
             * AddMeterReading
             */
            event_name: string;
            /**
             * Human-friendly title for the event
             * example:
             * Add Meter Reading
             */
            event_title?: string;
            /**
             * Description of when the event is triggered
             * example:
             * Triggered when a new meter reading is added
             */
            event_description?: string;
            /**
             * Event payload version (MAJOR.MINOR)
             * example:
             * 1.0
             */
            event_version: string;
            /**
             * Status of the event
             * example:
             * active
             */
            event_status?: "active" | "deprecated" | "draft" | "disabled";
            /**
             * When a custom event was deprecated. Only present on deprecated custom events.
             * example:
             * 2026-09-30T12:00:00.000Z
             */
            deprecated_at?: string; // date-time
            /**
             * Tags associated with the event for categorization and filtering
             *
             * The "builtin" tag indicates events that are built into the epilot system.
             *
             * example:
             * [
             *   "builtin",
             *   "metering",
             *   "erp"
             * ]
             */
            event_tags?: string[];
            /**
             * Fields that define the event schema
             */
            schema_fields: {
                [name: string]: SchemaField;
            };
            /**
             * Optional entity graph definition for resolving related entities
             */
            entity_graph?: {
                /**
                 * List of node definitions in the graph
                 */
                nodes: /* A node in the entity graph */ GraphNode[];
                /**
                 * List of edge definitions connecting nodes
                 */
                edges: /* An edge connecting two nodes in the graph */ GraphEdge[];
            };
            /**
             * Optional configuration for triggering this event based on entity operations
             */
            entity_operation?: {
                /**
                 * List of entity operations that can trigger this event
                 * example:
                 * [
                 *   "createEntity",
                 *   "updateEntity"
                 * ]
                 */
                operation: ("createEntity" | "updateEntity" | "deleteEntity")[];
                /**
                 * List of entity schema slugs that can trigger this event
                 * example:
                 * [
                 *   "contact",
                 *   "contract",
                 *   "order"
                 * ]
                 */
                schema: string[];
                /**
                 * Optional list of entity attributes to track for changes.
                 * If specified, the event only triggers when these attributes are affected.
                 * - On createEntity: attribute must be defined in the entity payload
                 * - On updateEntity: attribute must be in diff.added, diff.updated, or diff.deleted
                 * If not specified, all changes to matching entities will trigger the event.
                 * Derived built-in triggers retain every inherited attribute; additions are OR alternatives.
                 * An inherited unfiltered trigger cannot be narrowed by adding attribute filters.
                 *
                 * example:
                 * [
                 *   "email",
                 *   "phone",
                 *   "status"
                 * ]
                 */
                attribute?: string[];
                /**
                 * Optional list of purpose names to filter by.
                 * The entity must have at least one matching purpose in its _purpose array.
                 * Purpose names are matched against the taxonomy classification names (e.g., "Kündigung", "Umzug/Auszug").
                 * For custom events, names are allowed only when inherited unchanged from the actual
                 * pinned built-in lineage version. New purposes must use stable purpose_filters IDs.
                 * Names and stable IDs are OR alternatives; operation/schema/attribute conditions still apply.
                 * If neither purpose nor purpose_filters is specified, the event triggers regardless of purpose.
                 *
                 * example:
                 * [
                 *   "Kündigung",
                 *   "Umzug/Auszug"
                 * ]
                 */
                purpose?: string[];
                /**
                 * Stable purpose IDs plus immutable display-name snapshots for custom events. Additive to inherited purpose names (OR). Inherited unfiltered triggers cannot be narrowed.
                 */
                purpose_filters?: PurposeFilterSnapshot[];
                /**
                 * Optional value filter for watched attributes, keyed by attribute name. The event only
                 * triggers when a watched attribute listed here takes one of the given values — its value
                 * in the entity payload on createEntity, its new value in diff.added / diff.updated on
                 * updateEntity. A removed attribute never matches. Watched attributes not listed here
                 * match on any change. Not applied on deleteEntity.
                 * Inherited value filters cannot be changed by derived custom events.
                 *
                 * example:
                 * {
                 *   "registration_status": [
                 *     "Registered"
                 *   ]
                 * }
                 */
                attribute_values?: {
                    [name: string]: (string | number | boolean)[];
                };
            };
            /**
             * Whether this event is enabled for the organization.
             * When disabled, the event will not be triggered by any means
             * (automatic, API, or automation).
             * Defaults to true if not specified.
             *
             * example:
             * true
             */
            enabled?: boolean;
            /**
             * Whether the event should be triggered automatically by built-in logic
             * (e.g., portal submissions, entity mutations, EventBridge rules).
             * When false, the event can still be triggered manually via API or automations.
             * Only meaningful for builtin events that have automatic trigger sources.
             * Defaults to true if not specified.
             *
             * example:
             * true
             */
            auto_trigger?: boolean;
            /**
             * Whether this event can be explicitly triggered by automations.
             * When true, the event will appear in the automation builder as a
             * "Trigger Event" action option.
             * Defaults to false if not specified.
             *
             * example:
             * true
             */
            automation_trigger?: boolean;
            /**
             * Allows explicit API-source triggering, not HTTP transport. Automation also uses HTTP. Automation-only events always disable this source.
             */
            api_trigger?: boolean;
            /**
             * Whether explicit triggering is restricted to Automation. When true, callers must pass
             * `_trigger_source_type: automation` and a stable `_trigger_source`. The trigger uses
             * strict entity readiness validation and the durable Automation outbox.
             * Requires `automation_trigger: true` and cannot be combined with `entity_operation`.
             *
             * example:
             * true
             */
            automation_trigger_only?: boolean;
            /**
             * Required entity-graph seed node for an Automation-only trigger. When configured, an
             * explicit trigger using any other node is rejected before hydration.
             *
             * example:
             * ticket
             */
            automation_trigger_seed_node?: string;
            on_demand_sync?: /**
             * Marks a built-in event as the on-demand sync request for one entity schema: the event a
             * client triggers to ask an external system (e.g. an ERP) to refresh a single entity now.
             * Clients discover the entities that support on-demand sync from this marker instead of
             * hardcoding event names, and trigger the event with
             * `seed: { entity_id, node_id: seed_node }`.
             *
             */
            OnDemandSync;
            /**
             * Definition ownership. Built-ins always win a name collision.
             */
            event_origin?: "builtin" | "custom";
            mapping?: /* Guided mappings use schema_fields graph_source expressions; raw mode evaluates one JSONata object transform. */ EventMapping;
            lineage?: /* Optional catalog lineage to a separately named base event. Built-in inheritance is validated against this exact registered version; its trigger restrictions cannot be removed or replaced. It does not replace the base event. */ CustomEventLineage;
            /**
             * Org-defined success criteria for this event: the entity attributes that an
             * organization considers must be captured for an event change request to be
             * treated as complete (e.g. for telephony / self-service flows).
             *
             * Advisory metadata — event-catalog does NOT require an org to define any and
             * does NOT enforce them when an event is triggered or published. The org may
             * define none (empty array or omitted). When provided, each entry is validated
             * for well-formedness on write (see SuccessCriterion).
             *
             * example:
             * [
             *   {
             *     "entity_schema": "contract",
             *     "attribute": "installment_amount"
             *   },
             *   {
             *     "entity_schema": "billing_account",
             *     "attribute": "due_date"
             *   }
             * ]
             */
            success_criteria?: /**
             * A single org-defined success criterion: an entity attribute that must be captured
             * for this event's change request to be considered complete.
             *
             * Identity is the entity schema plus the attribute name — mirroring the
             * EntityOperationTrigger `schema`/`attribute` vocabulary. On write (PATCH), both
             * `attribute` and `entity_schema` are required and `entity_schema` must match the
             * `schema` of a node in the event's `entity_graph` (else the request is rejected) —
             * this prevents unsatisfiable criteria. The criteria themselves are advisory and are
             * never enforced when an event is triggered or published.
             *
             */
            SuccessCriterion[];
            debounce?: /**
             * Org setting that gathers a burst of matching changes on one entity into a single event
             * (trailing debounce). The event fires `quiet_period_seconds` after the last matching change
             * of the burst, at the latest `max_wait_seconds` after the first one (later only while a
             * failed publication is retried), and carries the entity data current at that moment. A burst that started with a create is published with
             * `operation: createEntity`.
             *
             * With value filters (`entity_operation.attribute_values`), the burst is checked again when it
             * fires: it is published when one of its changes matched through a watched attribute without
             * a value filter, or when an attribute one of its changes set to an allowed value still holds
             * an allowed value. Otherwise nothing is published, so a value set and reset within the
             * quiet period produces no event.
             *
             * Only for events with an `entity_operation` trigger that can fire, i.e. lists at least one
             * entity schema and one operation (else 400, the issue on `debounce` or on the empty
             * `entity_operation.schema` / `entity_operation.operation`), and only automatic entity
             * triggers are delayed: API and Automation triggers stay immediate. Send `null` to turn
             * debounce off; `null` is accepted on every event. On a custom event, debounce can only be
             * set or removed while it is published: a draft or deprecated one answers 409.
             * A changed setting applies at once to bursts already waiting: turning debounce off
             * publishes each of them now as one event, a shorter quiet period fires as soon as it has
             * passed, a longer one waits longer; the maximum wait still counts from the burst's first
             * change. A burst published early that way carries `_debounce.fired_by: settings_changed`.
             * Responses carry every setting with its default resolved.
             *
             */
            EventDebounce;
        }
        /**
         * Base properties shared between EventConfig and UpdateEventPayload
         */
        export interface EventConfigBase {
            /**
             * Unique human readable name of the event
             * example:
             * AddMeterReading
             */
            event_name?: string;
            /**
             * Human-friendly title for the event
             * example:
             * Add Meter Reading
             */
            event_title?: string;
            /**
             * Description of when the event is triggered
             * example:
             * Triggered when a new meter reading is added
             */
            event_description?: string;
            /**
             * Event payload version (MAJOR.MINOR)
             * example:
             * 1.0
             */
            event_version?: string;
            /**
             * Status of the event
             * example:
             * active
             */
            event_status?: "active" | "deprecated" | "draft" | "disabled";
            /**
             * When a custom event was deprecated. Only present on deprecated custom events.
             * example:
             * 2026-09-30T12:00:00.000Z
             */
            deprecated_at?: string; // date-time
            /**
             * Tags associated with the event for categorization and filtering
             *
             * The "builtin" tag indicates events that are built into the epilot system.
             *
             * example:
             * [
             *   "builtin",
             *   "metering",
             *   "erp"
             * ]
             */
            event_tags?: string[];
            /**
             * Fields that define the event schema
             */
            schema_fields?: {
                [name: string]: SchemaField;
            };
            /**
             * Optional entity graph definition for resolving related entities
             */
            entity_graph?: {
                /**
                 * List of node definitions in the graph
                 */
                nodes: /* A node in the entity graph */ GraphNode[];
                /**
                 * List of edge definitions connecting nodes
                 */
                edges: /* An edge connecting two nodes in the graph */ GraphEdge[];
            };
            /**
             * Optional configuration for triggering this event based on entity operations
             */
            entity_operation?: {
                /**
                 * List of entity operations that can trigger this event
                 * example:
                 * [
                 *   "createEntity",
                 *   "updateEntity"
                 * ]
                 */
                operation: ("createEntity" | "updateEntity" | "deleteEntity")[];
                /**
                 * List of entity schema slugs that can trigger this event
                 * example:
                 * [
                 *   "contact",
                 *   "contract",
                 *   "order"
                 * ]
                 */
                schema: string[];
                /**
                 * Optional list of entity attributes to track for changes.
                 * If specified, the event only triggers when these attributes are affected.
                 * - On createEntity: attribute must be defined in the entity payload
                 * - On updateEntity: attribute must be in diff.added, diff.updated, or diff.deleted
                 * If not specified, all changes to matching entities will trigger the event.
                 * Derived built-in triggers retain every inherited attribute; additions are OR alternatives.
                 * An inherited unfiltered trigger cannot be narrowed by adding attribute filters.
                 *
                 * example:
                 * [
                 *   "email",
                 *   "phone",
                 *   "status"
                 * ]
                 */
                attribute?: string[];
                /**
                 * Optional list of purpose names to filter by.
                 * The entity must have at least one matching purpose in its _purpose array.
                 * Purpose names are matched against the taxonomy classification names (e.g., "Kündigung", "Umzug/Auszug").
                 * For custom events, names are allowed only when inherited unchanged from the actual
                 * pinned built-in lineage version. New purposes must use stable purpose_filters IDs.
                 * Names and stable IDs are OR alternatives; operation/schema/attribute conditions still apply.
                 * If neither purpose nor purpose_filters is specified, the event triggers regardless of purpose.
                 *
                 * example:
                 * [
                 *   "Kündigung",
                 *   "Umzug/Auszug"
                 * ]
                 */
                purpose?: string[];
                /**
                 * Stable purpose IDs plus immutable display-name snapshots for custom events. Additive to inherited purpose names (OR). Inherited unfiltered triggers cannot be narrowed.
                 */
                purpose_filters?: PurposeFilterSnapshot[];
                /**
                 * Optional value filter for watched attributes, keyed by attribute name. The event only
                 * triggers when a watched attribute listed here takes one of the given values — its value
                 * in the entity payload on createEntity, its new value in diff.added / diff.updated on
                 * updateEntity. A removed attribute never matches. Watched attributes not listed here
                 * match on any change. Not applied on deleteEntity.
                 * Inherited value filters cannot be changed by derived custom events.
                 *
                 * example:
                 * {
                 *   "registration_status": [
                 *     "Registered"
                 *   ]
                 * }
                 */
                attribute_values?: {
                    [name: string]: (string | number | boolean)[];
                };
            };
            /**
             * Whether this event is enabled for the organization.
             * When disabled, the event will not be triggered by any means
             * (automatic, API, or automation).
             * Defaults to true if not specified.
             *
             * example:
             * true
             */
            enabled?: boolean;
            /**
             * Whether the event should be triggered automatically by built-in logic
             * (e.g., portal submissions, entity mutations, EventBridge rules).
             * When false, the event can still be triggered manually via API or automations.
             * Only meaningful for builtin events that have automatic trigger sources.
             * Defaults to true if not specified.
             *
             * example:
             * true
             */
            auto_trigger?: boolean;
            /**
             * Whether this event can be explicitly triggered by automations.
             * When true, the event will appear in the automation builder as a
             * "Trigger Event" action option.
             * Defaults to false if not specified.
             *
             * example:
             * true
             */
            automation_trigger?: boolean;
            /**
             * Allows explicit API-source triggering, not HTTP transport. Automation also uses HTTP. Automation-only events always disable this source.
             */
            api_trigger?: boolean;
            /**
             * Whether explicit triggering is restricted to Automation. When true, callers must pass
             * `_trigger_source_type: automation` and a stable `_trigger_source`. The trigger uses
             * strict entity readiness validation and the durable Automation outbox.
             * Requires `automation_trigger: true` and cannot be combined with `entity_operation`.
             *
             * example:
             * true
             */
            automation_trigger_only?: boolean;
            /**
             * Required entity-graph seed node for an Automation-only trigger. When configured, an
             * explicit trigger using any other node is rejected before hydration.
             *
             * example:
             * ticket
             */
            automation_trigger_seed_node?: string;
            on_demand_sync?: /**
             * Marks a built-in event as the on-demand sync request for one entity schema: the event a
             * client triggers to ask an external system (e.g. an ERP) to refresh a single entity now.
             * Clients discover the entities that support on-demand sync from this marker instead of
             * hardcoding event names, and trigger the event with
             * `seed: { entity_id, node_id: seed_node }`.
             *
             */
            OnDemandSync;
            /**
             * Definition ownership. Built-ins always win a name collision.
             */
            event_origin?: "builtin" | "custom";
            mapping?: /* Guided mappings use schema_fields graph_source expressions; raw mode evaluates one JSONata object transform. */ EventMapping;
            lineage?: /* Optional catalog lineage to a separately named base event. Built-in inheritance is validated against this exact registered version; its trigger restrictions cannot be removed or replaced. It does not replace the base event. */ CustomEventLineage;
            /**
             * Org-defined success criteria for this event: the entity attributes that an
             * organization considers must be captured for an event change request to be
             * treated as complete (e.g. for telephony / self-service flows).
             *
             * Advisory metadata — event-catalog does NOT require an org to define any and
             * does NOT enforce them when an event is triggered or published. The org may
             * define none (empty array or omitted). When provided, each entry is validated
             * for well-formedness on write (see SuccessCriterion).
             *
             * example:
             * [
             *   {
             *     "entity_schema": "contract",
             *     "attribute": "installment_amount"
             *   },
             *   {
             *     "entity_schema": "billing_account",
             *     "attribute": "due_date"
             *   }
             * ]
             */
            success_criteria?: /**
             * A single org-defined success criterion: an entity attribute that must be captured
             * for this event's change request to be considered complete.
             *
             * Identity is the entity schema plus the attribute name — mirroring the
             * EntityOperationTrigger `schema`/`attribute` vocabulary. On write (PATCH), both
             * `attribute` and `entity_schema` are required and `entity_schema` must match the
             * `schema` of a node in the event's `entity_graph` (else the request is rejected) —
             * this prevents unsatisfiable criteria. The criteria themselves are advisory and are
             * never enforced when an event is triggered or published.
             *
             */
            SuccessCriterion[];
            debounce?: /**
             * Org setting that gathers a burst of matching changes on one entity into a single event
             * (trailing debounce). The event fires `quiet_period_seconds` after the last matching change
             * of the burst, at the latest `max_wait_seconds` after the first one (later only while a
             * failed publication is retried), and carries the entity data current at that moment. A burst that started with a create is published with
             * `operation: createEntity`.
             *
             * With value filters (`entity_operation.attribute_values`), the burst is checked again when it
             * fires: it is published when one of its changes matched through a watched attribute without
             * a value filter, or when an attribute one of its changes set to an allowed value still holds
             * an allowed value. Otherwise nothing is published, so a value set and reset within the
             * quiet period produces no event.
             *
             * Only for events with an `entity_operation` trigger that can fire, i.e. lists at least one
             * entity schema and one operation (else 400, the issue on `debounce` or on the empty
             * `entity_operation.schema` / `entity_operation.operation`), and only automatic entity
             * triggers are delayed: API and Automation triggers stay immediate. Send `null` to turn
             * debounce off; `null` is accepted on every event. On a custom event, debounce can only be
             * set or removed while it is published: a draft or deprecated one answers 409.
             * A changed setting applies at once to bursts already waiting: turning debounce off
             * publishes each of them now as one event, a shorter quiet period fires as soon as it has
             * passed, a longer one waits longer; the maximum wait still counts from the burst's first
             * change. A burst published early that way carries `_debounce.fired_by: settings_changed`.
             * Responses carry every setting with its default resolved.
             *
             */
            EventDebounce;
        }
        /**
         * Org setting that gathers a burst of matching changes on one entity into a single event
         * (trailing debounce). The event fires `quiet_period_seconds` after the last matching change
         * of the burst, at the latest `max_wait_seconds` after the first one (later only while a
         * failed publication is retried), and carries the entity data current at that moment. A burst that started with a create is published with
         * `operation: createEntity`.
         *
         * With value filters (`entity_operation.attribute_values`), the burst is checked again when it
         * fires: it is published when one of its changes matched through a watched attribute without
         * a value filter, or when an attribute one of its changes set to an allowed value still holds
         * an allowed value. Otherwise nothing is published, so a value set and reset within the
         * quiet period produces no event.
         *
         * Only for events with an `entity_operation` trigger that can fire, i.e. lists at least one
         * entity schema and one operation (else 400, the issue on `debounce` or on the empty
         * `entity_operation.schema` / `entity_operation.operation`), and only automatic entity
         * triggers are delayed: API and Automation triggers stay immediate. Send `null` to turn
         * debounce off; `null` is accepted on every event. On a custom event, debounce can only be
         * set or removed while it is published: a draft or deprecated one answers 409.
         * A changed setting applies at once to bursts already waiting: turning debounce off
         * publishes each of them now as one event, a shorter quiet period fires as soon as it has
         * passed, a longer one waits longer; the maximum wait still counts from the burst's first
         * change. A burst published early that way carries `_debounce.fired_by: settings_changed`.
         * Responses carry every setting with its default resolved.
         *
         */
        export type EventDebounce = {
            /**
             * Seconds after the last matching change of a burst at which the event fires.
             * example:
             * 5
             */
            quiet_period_seconds: number;
            /**
             * Seconds after the first change of a burst at which the event fires at the latest, so a
             * constantly changing entity cannot hold it back. At least `quiet_period_seconds`.
             * Defaults to `min(5 * quiet_period_seconds, 900)`; responses carry the resolved value.
             *
             * example:
             * 25
             */
            max_wait_seconds?: number;
            /**
             * Also hold the burst while automation executions that made its changes are still
             * running. Entity changes reach the event catalog seconds after they are written, so a
             * run can end before its last changes arrive: once the last of them finished (or
             * paused, failed or was cancelled), the quiet period runs from at least 30 seconds after
             * its end, or longer when its changes took longer to arrive. So the event fires no
             * sooner than 30 seconds plus the quiet period after the last run ends. Still bounded
             * by `max_wait_seconds`.
             *
             * example:
             * true
             */
            wait_for_automations?: boolean;
        } | null;
        /**
         * JSON Schema declaring the event payload structure
         * example:
         * {
         *   "type": "object",
         *   "properties": {
         *     "_org_id": {
         *       "type": "string",
         *       "description": "epilot tenant/organization ID"
         *     },
         *     "_event_time": {
         *       "type": "string",
         *       "format": "date-time",
         *       "description": "ISO 8601 timestamp when event occurred"
         *     },
         *     "_event_id": {
         *       "type": "string",
         *       "description": "Unique event identifier (ULID)"
         *     },
         *     "_event_name": {
         *       "type": "string",
         *       "description": "Event name from catalog"
         *     },
         *     "_event_version": {
         *       "type": "string",
         *       "description": "Event payload version (MAJOR.MINOR)"
         *     },
         *     "_event_source": {
         *       "type": "string",
         *       "description": "Source that triggered the event"
         *     },
         *     "reading_value": {
         *       "type": "number",
         *       "description": "The meter reading value"
         *     },
         *     "reading_date": {
         *       "type": "string",
         *       "format": "date-time",
         *       "description": "ISO 8601 timestamp when reading was taken"
         *     },
         *     "read_by": {
         *       "type": "string",
         *       "description": "Name or identifier of who submitted the reading"
         *     },
         *     "reason": {
         *       "type": "string",
         *       "enum": [
         *         "regular",
         *         "move-in",
         *         "move-out",
         *         "supplier-change",
         *         "correction",
         *         "final"
         *       ],
         *       "description": "Reason for the meter reading"
         *     },
         *     "direction": {
         *       "type": "string",
         *       "enum": [
         *         "feed-in",
         *         "feed-out"
         *       ],
         *       "description": "Direction of energy flow"
         *     },
         *     "source": {
         *       "type": "string",
         *       "enum": [
         *         "portal",
         *         "360",
         *         "api",
         *         "automation"
         *       ],
         *       "description": "Source system where reading was submitted"
         *     },
         *     "meter_id": {
         *       "type": "string",
         *       "format": "uuid",
         *       "description": "Entity ID of the meter"
         *     },
         *     "counter_id": {
         *       "type": "string",
         *       "format": "uuid",
         *       "description": "Entity ID of the meter counter"
         *     },
         *     "meter_number": {
         *       "type": "string",
         *       "description": "Human-readable meter number"
         *     },
         *     "obis_number": {
         *       "type": "string",
         *       "description": "OBIS code of the counter"
         *     },
         *     "unit": {
         *       "type": "string",
         *       "description": "Unit of measurement (e.g., kWh, m3)"
         *     },
         *     "customer_id": {
         *       "type": "string",
         *       "format": "uuid",
         *       "description": "Entity ID of the customer"
         *     },
         *     "contract_id": {
         *       "type": "string",
         *       "format": "uuid",
         *       "description": "Entity ID of the contract"
         *     },
         *     "user_id": {
         *       "type": "string",
         *       "description": "ID of the user who submitted the reading"
         *     },
         *     "user_email": {
         *       "type": "string",
         *       "format": "email",
         *       "description": "Email of the user who submitted the reading"
         *     }
         *   },
         *   "required": [
         *     "_org_id",
         *     "_event_time",
         *     "_event_id",
         *     "_event_name",
         *     "_event_version",
         *     "_event_source",
         *     "reading_value",
         *     "reading_date",
         *     "read_by",
         *     "reason",
         *     "direction",
         *     "source",
         *     "meter_id",
         *     "counter_id",
         *     "meter_number",
         *     "obis_number",
         *     "unit",
         *     "customer_id",
         *     "contract_id"
         *   ]
         * }
         */
        export interface EventJsonSchema {
        }
        /**
         * Guided mappings use schema_fields graph_source expressions; raw mode evaluates one JSONata object transform.
         */
        export interface EventMapping {
            mode: "guided" | "jsonata";
            jsonata?: string;
            /**
             * How the mapped fields relate to the entity data. `extend` emits the mapped fields followed by
             * every graph node; `replace` emits only the mapped fields, so the graph is hydrated to compute
             * them but never travels with the event. A replace-mode event can only gain fields in later
             * versions, because remapping an existing field needs the entity data in the payload to
             * rebuild its previous value.
             *
             */
            payload?: "extend" | "replace";
        }
        /**
         * A lightweight event summary returned by the v2 history endpoint.
         *
         * Includes the standard `_*` metadata fields plus a projected subset of the
         * event payload. Hydrated entity objects (values carrying `_schema` or `_id`)
         * — and arrays of such objects — are reduced to reference stubs
         * `{_schema, _id, _title}` so consumers can identify and follow up on each
         * entity without paying the cost of the full hydrated graph. Fetch
         * `GET /v2/events/{event_name}/history/{event_id}` for the full hydration.
         *
         * Projected scalar payload fields appear as additional top-level properties.
         *
         */
        export interface EventSummary {
            [name: string]: any;
            /**
             * epilot tenant/organization ID
             */
            _org_id: string;
            /**
             * ISO 8601 timestamp when event occurred
             */
            _event_time: string; // date-time
            /**
             * Unique event identifier (ULID)
             */
            _event_id: string;
            /**
             * Event name from catalog
             */
            _event_name: string;
            /**
             * Event payload version (MAJOR.MINOR)
             * example:
             * 1.0
             */
            _event_version: string;
            /**
             * Source that triggered the event
             */
            _event_source: string;
            /**
             * The type of system that triggered the event.
             * Common values: api, automation, operation, portal_user
             *
             * example:
             * api
             */
            _trigger_source_type?: string;
            /**
             * Identifier of the specific trigger source.
             *
             */
            _trigger_source?: string;
            /**
             * Unique acknowledgment tracking ID for the event.
             *
             */
            _ack_id?: string;
        }
        /**
         * Summary of an event's version timeline returned by
         * `GET /v1/events/{event_name}/versions`.
         *
         */
        export interface EventVersionRegistrySummary {
            /**
             * example:
             * MeterReadingAdded
             */
            event_name: string;
            /**
             * The newest registered version.
             * example:
             * 1.0
             */
            latest: string;
            /**
             * Full version timeline, ordered oldest → newest.
             */
            versions: /* One entry of an event's version timeline. */ VersionMeta[];
        }
        /**
         * A field-level change descriptor. Powers the declarative half of the
         * version DSL.
         *
         */
        export interface FieldChange {
            /**
             * Name of the field affected by this change.
             * example:
             * reading
             */
            field: string;
            /**
             * Kind of change. Renames are NOT a first-class op — represent them
             * as a `removed` + `added` pair (semantic intent goes into
             * `change_summary` / `change_notes`).
             *
             */
            op: "added" | "removed" | "type-changed";
            /**
             * Type label for the previous shape (for `removed` and `type-changed`).
             */
            type_old?: string;
            /**
             * Type label for the new shape (for `added` and `type-changed`).
             */
            type_new?: string;
        }
        /**
         * List of entity fields to include or exclude in the response
         *
         * Use ! to exclude fields, e.g. `!_id` to exclude the `_id` field.
         *
         * Globbing and globstart (**) is supported for nested fields.
         *
         * example:
         * [
         *   "_id",
         *   "_title",
         *   "first_name",
         *   "account",
         *   "!account.*._files",
         *   "**._product"
         * ]
         */
        export type FieldsParam = string[];
        /**
         * Entity graph definition for resolving related entities
         */
        export interface GraphDefinition {
            /**
             * List of node definitions in the graph
             */
            nodes: /* A node in the entity graph */ GraphNode[];
            /**
             * List of edge definitions connecting nodes
             */
            edges: /* An edge connecting two nodes in the graph */ GraphEdge[];
        }
        /**
         * An edge connecting two nodes in the graph
         */
        export interface GraphEdge {
            /**
             * Source node ID
             * example:
             * contact
             */
            from: string;
            /**
             * Target node ID
             * example:
             * billing_account
             */
            to: string;
        }
        /**
         * A node in the entity graph
         */
        export interface GraphNode {
            /**
             * Unique identifier for this node in the graph definition
             * example:
             * contact
             */
            id: string;
            /**
             * Entity schema slug for this node
             * example:
             * contact
             */
            schema: string;
            /**
             * Cardinality for this node when hydrated:
             * - "one": Node can only contain one entity, returns single Entity object
             * - "many": Node can contain multiple entities, returns array of Entity objects
             * If not specified, defaults to "many" (returns array)
             *
             * example:
             * one
             */
            cardinality?: "one" | "many";
            /**
             * Optional array of field names to include in the hydrated entity response for this node.
             * When specified, only the requested fields plus required internal fields (_id, _schema, _org) will be returned.
             * Only applies when hydrate=true.
             *
             * example:
             * [
             *   "_id",
             *   "_title",
             *   "first_name",
             *   "account",
             *   "!account.*._files",
             *   "**._product"
             * ]
             */
            fields?: string[];
        }
        /**
         * One step of an event's inline `_downgrades` chain. Maps the current-version payload to the previous version via a JSONata expression. Stamped by Event Catalog at publish time; executed by consumers during walk-back, never by EC itself.
         */
        export interface InlineDowngradeStep {
            /**
             * Version label this step downgrades to (the previous version).
             */
            to: string;
            /**
             * JSONata expression mapping the current-shape payload to the previous-shape payload.
             */
            jsonata: string;
        }
        /**
         * Marks a built-in event as the on-demand sync request for one entity schema: the event a
         * client triggers to ask an external system (e.g. an ERP) to refresh a single entity now.
         * Clients discover the entities that support on-demand sync from this marker instead of
         * hardcoding event names, and trigger the event with
         * `seed: { entity_id, node_id: seed_node }`.
         *
         */
        export interface OnDemandSync {
            /**
             * Schema slug of the entity the sync is requested for
             * example:
             * contract
             */
            entity_schema: string;
            /**
             * Entity-graph node to seed the trigger with; always a node of `entity_schema`
             * example:
             * contract
             */
            seed_node: string;
        }
        export interface PreviewEventResponse {
            payload: {
                [name: string]: any;
            };
            /**
             * Always empty. A preview that fails returns 400 with `issues` instead.
             */
            errors: ValidationIssue[];
            /**
             * What the event leaves out for this sample without failing: optional fields that have no
             * value (`path` is the field name) and, unless the mapping replaces the entity data,
             * related cardinality-one nodes the sample does not have (`path` is the node ID). Publishing
             * omits both silently; they never block it.
             *
             */
            warnings: ValidationIssue[];
        }
        /**
         * A primitive JSON Schema field definition
         */
        export interface PrimitiveField {
            /**
             * JSON Schema definition of the field
             * example:
             * {
             *   "type": "string",
             *   "format": "date-time",
             *   "description": "ISO 8601 timestamp when reading was taken"
             * }
             */
            json_schema: {
                [key: string]: any;
            };
            /**
             * Whether this field is required in the event payload
             */
            required?: boolean;
            /**
             * JSONata expression to extract the field value from the hydrated entity graph.
             *
             * The expression has access to all hydrated graph nodes by their node ID.
             * Optional for built-in events, where an unset value must be provided as input when
             * triggering the event. Required for custom events in guided mapping mode.
             *
             * Examples:
             *   - "ticket.meter_reading_value" (simple path)
             *   - "contact.email[0].email" (nested/array access)
             *   - "ticket.reading_timestamp ?? $now()" (with fallback)
             *   - "$number(meter_counter.reading_value)" (type coercion)
             *
             * example:
             * ticket.meter_reading_value
             */
            graph_source?: string;
        }
        export interface PublishCustomEventPayload {
            enabled?: boolean;
            auto_trigger?: boolean;
            /**
             * Optional publication choice. False disables only the named lineage base event's org auto-trigger overlay.
             */
            base_auto_trigger_enabled?: boolean;
        }
        export interface PublishCustomEventVersionPayload {
            /**
             * One line describing what changed, shown on the event's version timeline. Derived from the
             * diff when omitted.
             *
             */
            change_summary?: string;
            /**
             * Optional longer-form prose (markdown) for the version timeline.
             */
            change_notes?: string;
        }
        export interface PurposeFilterSnapshot {
            id: string;
            display_name: string;
        }
        export type SchemaField = /* A primitive JSON Schema field definition */ PrimitiveField | ContextEntity | /**
         * A schema field representing file attachments associated with the event.
         * Present in schema_fields for events tagged with "attachment".
         *
         */
        AttachmentField;
        export interface SearchOptions {
            /**
             * Maximum number of results to return
             */
            limit?: number;
            /**
             * Cursor for pagination. Pass the next_cursor of the previous response unchanged to get
             * the next page; a cursor without `event_id` is rejected with 400, since events of the
             * same second are ordered by it.
             *
             */
            cursor?: {
                /**
                 * Timestamp from the last event in the previous page
                 * example:
                 * 2025-10-31T12:34:56Z
                 */
                event_time: string;
                /**
                 * Event ID from the last event in the previous page
                 * example:
                 * evt_1234567890abcdef
                 */
                event_id: string;
            };
            /**
             * Filter events by timestamp range
             */
            timestamp?: {
                /**
                 * Start timestamp in ISO 8601 format
                 * example:
                 * 2025-10-01T00:00:00Z
                 */
                from?: string; // date-time
                /**
                 * End timestamp in ISO 8601 format
                 * example:
                 * 2025-10-31T23:59:59Z
                 */
                to?: string; // date-time
            };
            /**
             * Filter by specific event ID
             * example:
             * evt_1234567890abcdef
             */
            event_id?: string;
        }
        /**
         * Search options for the v2 history endpoint.
         *
         * Extends `SearchOptions` with an optional `fields` projection. When `fields`
         * is omitted, the response includes all `_*` metadata plus all scalar payload
         * fields (and primitive arrays / empty objects/arrays) after entity stripping.
         * When `fields` is provided, glob/exclusion semantics from `FieldsParam` apply
         * against `payload.*` paths; `_*` metadata is always included. Entity stripping
         * runs AFTER selection.
         *
         */
        export interface SearchOptionsV2 {
            /**
             * Maximum number of results to return
             */
            limit?: number;
            /**
             * Cursor for pagination. Pass the next_cursor of the previous response unchanged to get
             * the next page; a cursor without `event_id` is rejected with 400, since events of the
             * same second are ordered by it.
             *
             */
            cursor?: {
                /**
                 * Timestamp from the last event in the previous page
                 * example:
                 * 2025-10-31T12:34:56Z
                 */
                event_time: string;
                /**
                 * Event ID from the last event in the previous page
                 * example:
                 * evt_1234567890abcdef
                 */
                event_id: string;
            };
            /**
             * Filter events by timestamp range
             */
            timestamp?: {
                /**
                 * Start timestamp in ISO 8601 format
                 * example:
                 * 2025-10-01T00:00:00Z
                 */
                from?: string; // date-time
                /**
                 * End timestamp in ISO 8601 format
                 * example:
                 * 2025-10-31T23:59:59Z
                 */
                to?: string; // date-time
            };
            /**
             * Filter by specific event ID
             * example:
             * evt_1234567890abcdef
             */
            event_id?: string;
            fields?: /**
             * List of entity fields to include or exclude in the response
             *
             * Use ! to exclude fields, e.g. `!_id` to exclude the `_id` field.
             *
             * Globbing and globstart (**) is supported for nested fields.
             *
             * example:
             * [
             *   "_id",
             *   "_title",
             *   "first_name",
             *   "account",
             *   "!account.*._files",
             *   "**._product"
             * ]
             */
            FieldsParam;
        }
        /**
         * A single org-defined success criterion: an entity attribute that must be captured
         * for this event's change request to be considered complete.
         *
         * Identity is the entity schema plus the attribute name — mirroring the
         * EntityOperationTrigger `schema`/`attribute` vocabulary. On write (PATCH), both
         * `attribute` and `entity_schema` are required and `entity_schema` must match the
         * `schema` of a node in the event's `entity_graph` (else the request is rejected) —
         * this prevents unsatisfiable criteria. The criteria themselves are advisory and are
         * never enforced when an event is triggered or published.
         *
         */
        export interface SuccessCriterion {
            /**
             * Entity schema slug the attribute belongs to (matches a node schema in the event's entity_graph).
             * example:
             * contract
             */
            entity_schema: string;
            /**
             * Attribute name on the entity schema.
             * example:
             * installment_amount
             */
            attribute: string;
        }
        /**
         * Payload for explicitly triggering an event via API
         * example:
         * {
         *   "seed": {
         *     "entity_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
         *     "node_id": "ticket"
         *   },
         *   "_trigger_source_type": "automation",
         *   "_trigger_source": "execution-id/action-id"
         * }
         */
        export interface TriggerEventPayload {
            /**
             * Entity seed for graph hydration. Required for events that have an entity_graph defined.
             * Specifies which entity to start graph traversal from.
             *
             */
            seed?: {
                /**
                 * Entity ID to seed the graph hydration
                 */
                entity_id: string; // uuid
                /**
                 * Node ID from the event's entity_graph definition that matches
                 * the seed entity. Must be a valid node in the event's graph.
                 *
                 */
                node_id: string;
            };
            /**
             * Input field values for built-in events. Keys must match the event's
             * schema_fields definitions. Values are validated against each
             * field's JSON Schema. Ignored for custom events, whose fields are
             * always projected from the entity graph.
             *
             */
            fields?: {
                [name: string]: any;
            };
            /**
             * Optional list of node IDs to skip during entity graph hydration.
             * These nodes will be null/undefined in the event payload.
             *
             */
            skip_hydration?: string[];
            /**
             * The type of system that triggered the event.
             * Examples: api, automation, operation, portal_user
             * Defaults to "api" if not specified.
             *
             */
            _trigger_source_type?: string;
            /**
             * Identifier of the specific trigger source.
             * Examples: user ID, automation execution ID, activity ID, portal user email
             * Defaults to the calling user ID if not specified.
             * Required for events marked `automation_trigger_only` and must remain stable across
             * action retries.
             *
             */
            _trigger_source?: string;
            /**
             * Ordered automation flow ids that caused this trigger (at most 100); propagated verbatim onto the published event for automation loop prevention.
             */
            _automation_chain?: string[];
        }
        /**
         * Response from triggering an event
         */
        export interface TriggerEventResponse {
            /**
             * Whether the event was published successfully
             */
            success: boolean;
            /**
             * The unique event ID (ULID) assigned to this event
             */
            event_id: string;
            /**
             * EventBridge event ID when synchronous delivery or a completed retry provides it
             */
            event_bridge_event_id?: string;
        }
        /**
         * Mutable org activation overlay. Immutable event definition fields are not accepted.
         */
        export interface UpdateEventPayload {
            enabled?: boolean;
            auto_trigger?: boolean;
            success_criteria?: /**
             * A single org-defined success criterion: an entity attribute that must be captured
             * for this event's change request to be considered complete.
             *
             * Identity is the entity schema plus the attribute name — mirroring the
             * EntityOperationTrigger `schema`/`attribute` vocabulary. On write (PATCH), both
             * `attribute` and `entity_schema` are required and `entity_schema` must match the
             * `schema` of a node in the event's `entity_graph` (else the request is rejected) —
             * this prevents unsatisfiable criteria. The criteria themselves are advisory and are
             * never enforced when an event is triggered or published.
             *
             */
            SuccessCriterion[];
            debounce?: /**
             * Org setting that gathers a burst of matching changes on one entity into a single event
             * (trailing debounce). The event fires `quiet_period_seconds` after the last matching change
             * of the burst, at the latest `max_wait_seconds` after the first one (later only while a
             * failed publication is retried), and carries the entity data current at that moment. A burst that started with a create is published with
             * `operation: createEntity`.
             *
             * With value filters (`entity_operation.attribute_values`), the burst is checked again when it
             * fires: it is published when one of its changes matched through a watched attribute without
             * a value filter, or when an attribute one of its changes set to an allowed value still holds
             * an allowed value. Otherwise nothing is published, so a value set and reset within the
             * quiet period produces no event.
             *
             * Only for events with an `entity_operation` trigger that can fire, i.e. lists at least one
             * entity schema and one operation (else 400, the issue on `debounce` or on the empty
             * `entity_operation.schema` / `entity_operation.operation`), and only automatic entity
             * triggers are delayed: API and Automation triggers stay immediate. Send `null` to turn
             * debounce off; `null` is accepted on every event. On a custom event, debounce can only be
             * set or removed while it is published: a draft or deprecated one answers 409.
             * A changed setting applies at once to bursts already waiting: turning debounce off
             * publishes each of them now as one event, a shorter quiet period fires as soon as it has
             * passed, a longer one waits longer; the maximum wait still counts from the burst's first
             * change. A burst published early that way carries `_debounce.fired_by: settings_changed`.
             * Responses carry every setting with its default resolved.
             *
             */
            EventDebounce;
        }
        /**
         * A rejected request. `issues` lists every problem for clients; `error` summarises them for
         * people reading the response (request schema, payload and definition errors repeat each
         * issue in it). A body that does not match the request schema is rejected before anything
         * else is checked, and reports every mismatch, not only the first.
         *
         */
        export interface ValidationErrorResponse {
            /**
             * example:
             * 400
             */
            status: number;
            /**
             * example:
             * Custom event payload failed JSON Schema validation: customer_number must be string, but the value is a number
             */
            error: string;
            issues?: ValidationIssue[];
        }
        export interface ValidationIssue {
            /**
             * The rejected or reported value as a dotted path, for example `customer_number`,
             * `contact.email`, `seed.entity_id`, `schema_fields.customer_number.graph_source`,
             * `debounce.quiet_period_seconds` or `cursor.event_id`. `<root>` for the payload, or the
             * request body, as a whole.
             *
             * example:
             * customer_number
             */
            path: string;
            /**
             * example:
             * must be string, but the value is a number
             */
            message: string;
        }
        /**
         * One entry of an event's version timeline.
         */
        export interface VersionMeta {
            /**
             * MAJOR.MINOR version label.
             * example:
             * 1.0
             */
            version: string;
            /**
             * ISO 8601 release timestamp.
             * example:
             * 2025-11-15
             */
            released_at: string;
            /**
             * Required one-liner describing what changed in this version (≤280 chars).
             */
            change_summary: string;
            /**
             * Optional longer-form prose (markdown).
             */
            change_notes?: string;
            /**
             * Hand-authored list of field-level changes from the previous version. Empty for v1.
             */
            changes: /**
             * A field-level change descriptor. Powers the declarative half of the
             * version DSL.
             *
             */
            FieldChange[];
        }
    }
}
export declare namespace Paths {
    namespace CreateCustomEvent {
        export type RequestBody = /* Complete immutable custom-event v1.0 definition projected from a required entity graph. Publication is a separate conditional action. */ Components.Schemas.CreateCustomEventPayload;
        namespace Responses {
            export type $201 = /* Event configuration with required fields */ Components.Schemas.EventConfig;
            export type $400 = Components.Responses.InvalidRequest;
            export interface $409 {
            }
        }
    }
    namespace DeleteCustomEventVersionDraft {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $404 {
            }
        }
    }
    namespace DeprecateCustomEvent {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace GetCustomEventVersionDraft {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        namespace Responses {
            export type $200 = /**
             * A pending successor to a published custom event, with the version it would become.
             *
             */
            Components.Schemas.CustomEventVersionDraft;
            export interface $404 {
            }
        }
    }
    namespace GetEvent {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        namespace Responses {
            export type $200 = /* Event configuration with required fields */ Components.Schemas.EventConfig;
        }
    }
    namespace GetEventExample {
        export interface HeaderParameters {
            "Epilot-Event-Version"?: Parameters.EpilotEventVersion;
        }
        namespace Parameters {
            export type EpilotEventVersion = string;
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        namespace Responses {
            /**
             * A sample event payload generated from the JSON Schema
             */
            export interface $200 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetEventJSONSchema {
        export interface HeaderParameters {
            "Epilot-Event-Version"?: Parameters.EpilotEventVersion;
        }
        namespace Parameters {
            export type EpilotEventVersion = string;
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        namespace Responses {
            export type $200 = /**
             * JSON Schema declaring the event payload structure
             * example:
             * {
             *   "type": "object",
             *   "properties": {
             *     "_org_id": {
             *       "type": "string",
             *       "description": "epilot tenant/organization ID"
             *     },
             *     "_event_time": {
             *       "type": "string",
             *       "format": "date-time",
             *       "description": "ISO 8601 timestamp when event occurred"
             *     },
             *     "_event_id": {
             *       "type": "string",
             *       "description": "Unique event identifier (ULID)"
             *     },
             *     "_event_name": {
             *       "type": "string",
             *       "description": "Event name from catalog"
             *     },
             *     "_event_version": {
             *       "type": "string",
             *       "description": "Event payload version (MAJOR.MINOR)"
             *     },
             *     "_event_source": {
             *       "type": "string",
             *       "description": "Source that triggered the event"
             *     },
             *     "reading_value": {
             *       "type": "number",
             *       "description": "The meter reading value"
             *     },
             *     "reading_date": {
             *       "type": "string",
             *       "format": "date-time",
             *       "description": "ISO 8601 timestamp when reading was taken"
             *     },
             *     "read_by": {
             *       "type": "string",
             *       "description": "Name or identifier of who submitted the reading"
             *     },
             *     "reason": {
             *       "type": "string",
             *       "enum": [
             *         "regular",
             *         "move-in",
             *         "move-out",
             *         "supplier-change",
             *         "correction",
             *         "final"
             *       ],
             *       "description": "Reason for the meter reading"
             *     },
             *     "direction": {
             *       "type": "string",
             *       "enum": [
             *         "feed-in",
             *         "feed-out"
             *       ],
             *       "description": "Direction of energy flow"
             *     },
             *     "source": {
             *       "type": "string",
             *       "enum": [
             *         "portal",
             *         "360",
             *         "api",
             *         "automation"
             *       ],
             *       "description": "Source system where reading was submitted"
             *     },
             *     "meter_id": {
             *       "type": "string",
             *       "format": "uuid",
             *       "description": "Entity ID of the meter"
             *     },
             *     "counter_id": {
             *       "type": "string",
             *       "format": "uuid",
             *       "description": "Entity ID of the meter counter"
             *     },
             *     "meter_number": {
             *       "type": "string",
             *       "description": "Human-readable meter number"
             *     },
             *     "obis_number": {
             *       "type": "string",
             *       "description": "OBIS code of the counter"
             *     },
             *     "unit": {
             *       "type": "string",
             *       "description": "Unit of measurement (e.g., kWh, m3)"
             *     },
             *     "customer_id": {
             *       "type": "string",
             *       "format": "uuid",
             *       "description": "Entity ID of the customer"
             *     },
             *     "contract_id": {
             *       "type": "string",
             *       "format": "uuid",
             *       "description": "Entity ID of the contract"
             *     },
             *     "user_id": {
             *       "type": "string",
             *       "description": "ID of the user who submitted the reading"
             *     },
             *     "user_email": {
             *       "type": "string",
             *       "format": "email",
             *       "description": "Email of the user who submitted the reading"
             *     }
             *   },
             *   "required": [
             *     "_org_id",
             *     "_event_time",
             *     "_event_id",
             *     "_event_name",
             *     "_event_version",
             *     "_event_source",
             *     "reading_value",
             *     "reading_date",
             *     "read_by",
             *     "reason",
             *     "direction",
             *     "source",
             *     "meter_id",
             *     "counter_id",
             *     "meter_number",
             *     "obis_number",
             *     "unit",
             *     "customer_id",
             *     "contract_id"
             *   ]
             * }
             */
            Components.Schemas.EventJsonSchema;
            export interface $404 {
            }
        }
    }
    namespace GetHistoricalEvent {
        namespace Parameters {
            export type EventId = string;
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
            event_id: Parameters.EventId;
        }
        namespace Responses {
            export type $200 = /**
             * An event instance in the event history
             * example:
             * {
             *   "_org_id": "org_123456",
             *   "_event_time": "2024-01-01T12:00:00Z",
             *   "_event_id": "01FZ4Z5FZ5FZ5FZ5FZ5FZ5FZ5F",
             *   "_event_name": "MeterReading",
             *   "_event_version": "1.0",
             *   "_event_source": "api",
             *   "_trigger_source_type": "api",
             *   "_trigger_source": "user_123456",
             *   "reading_value": 123.45,
             *   "reading_date": "2024-01-01T11:59:00Z",
             *   "read_by": "John Doe",
             *   "reason": "regular",
             *   "direction": "feed-out",
             *   "source": "portal",
             *   "meter_id": "550e8400-e29b-41d4-a716-446655440000",
             *   "counter_id": "660e8400-e29b-41d4-a716-446655440000",
             *   "meter_number": "MT123456789",
             *   "obis_number": "1-0:1.8.0",
             *   "unit": "kWh",
             *   "customer_id": "770e8400-e29b-41d4-a716-446655440000",
             *   "contract_id": "880e8400-e29b-41d4-a716-446655440000"
             * }
             */
            Components.Schemas.Event;
            export interface $404 {
            }
        }
    }
    namespace ListEventVersions {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        namespace Responses {
            export type $200 = /**
             * Summary of an event's version timeline returned by
             * `GET /v1/events/{event_name}/versions`.
             *
             */
            Components.Schemas.EventVersionRegistrySummary;
            export interface $404 {
            }
        }
    }
    namespace ListEvents {
        namespace Responses {
            export interface $200 {
                results?: /* Event configuration with required fields */ Components.Schemas.EventConfig[];
            }
        }
    }
    namespace PatchEvent {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        export type RequestBody = /* Mutable org activation overlay. Immutable event definition fields are not accepted. */ Components.Schemas.UpdateEventPayload;
        namespace Responses {
            export type $200 = /* Event configuration with required fields */ Components.Schemas.EventConfig;
            export type $400 = Components.Responses.InvalidRequest;
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace PreviewCustomEvent {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        export type RequestBody = /**
         * Payload for explicitly triggering an event via API
         * example:
         * {
         *   "seed": {
         *     "entity_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
         *     "node_id": "ticket"
         *   },
         *   "_trigger_source_type": "automation",
         *   "_trigger_source": "execution-id/action-id"
         * }
         */
        Components.Schemas.TriggerEventPayload;
        namespace Responses {
            export type $200 = Components.Schemas.PreviewEventResponse;
            export type $400 = /**
             * A rejected request. `issues` lists every problem for clients; `error` summarises them for
             * people reading the response (request schema, payload and definition errors repeat each
             * issue in it). A body that does not match the request schema is rejected before anything
             * else is checked, and reports every mismatch, not only the first.
             *
             */
            Components.Schemas.ValidationErrorResponse;
            export interface $404 {
            }
        }
    }
    namespace PublishCustomEventDefinition {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        export type RequestBody = Components.Schemas.PublishCustomEventPayload;
        namespace Responses {
            export type $200 = /* Event configuration with required fields */ Components.Schemas.EventConfig;
            export type $400 = /**
             * A rejected request. `issues` lists every problem for clients; `error` summarises them for
             * people reading the response (request schema, payload and definition errors repeat each
             * issue in it). A body that does not match the request schema is rejected before anything
             * else is checked, and reports every mismatch, not only the first.
             *
             */
            Components.Schemas.ValidationErrorResponse;
            export interface $409 {
            }
        }
    }
    namespace PublishCustomEventVersion {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        export type RequestBody = Components.Schemas.PublishCustomEventVersionPayload;
        namespace Responses {
            export type $200 = /* Event configuration with required fields */ Components.Schemas.EventConfig;
            export interface $400 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace PutCustomEventVersionDraft {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        export type RequestBody = /* Complete immutable custom-event v1.0 definition projected from a required entity graph. Publication is a separate conditional action. */ Components.Schemas.CreateCustomEventPayload;
        namespace Responses {
            export type $200 = /**
             * A pending successor to a published custom event, with the version it would become.
             *
             */
            Components.Schemas.CustomEventVersionDraft;
            export type $400 = /**
             * A rejected request. `issues` lists every problem for clients; `error` summarises them for
             * people reading the response (request schema, payload and definition errors repeat each
             * issue in it). A body that does not match the request schema is rejected before anything
             * else is checked, and reports every mismatch, not only the first.
             *
             */
            Components.Schemas.ValidationErrorResponse;
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $422 {
            }
        }
    }
    namespace ReplaceCustomEventDraft {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        export type RequestBody = /* Complete immutable custom-event v1.0 definition projected from a required entity graph. Publication is a separate conditional action. */ Components.Schemas.CreateCustomEventPayload;
        namespace Responses {
            export type $200 = /* Event configuration with required fields */ Components.Schemas.EventConfig;
            export type $400 = /**
             * A rejected request. `issues` lists every problem for clients; `error` summarises them for
             * people reading the response (request schema, payload and definition errors repeat each
             * issue in it). A body that does not match the request schema is rejected before anything
             * else is checked, and reports every mismatch, not only the first.
             *
             */
            Components.Schemas.ValidationErrorResponse;
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $422 {
            }
        }
    }
    namespace SearchEventHistory {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        export type RequestBody = Components.Schemas.SearchOptions;
        namespace Responses {
            export interface $200 {
                results?: /**
                 * An event instance in the event history
                 * example:
                 * {
                 *   "_org_id": "org_123456",
                 *   "_event_time": "2024-01-01T12:00:00Z",
                 *   "_event_id": "01FZ4Z5FZ5FZ5FZ5FZ5FZ5FZ5F",
                 *   "_event_name": "MeterReading",
                 *   "_event_version": "1.0",
                 *   "_event_source": "api",
                 *   "_trigger_source_type": "api",
                 *   "_trigger_source": "user_123456",
                 *   "reading_value": 123.45,
                 *   "reading_date": "2024-01-01T11:59:00Z",
                 *   "read_by": "John Doe",
                 *   "reason": "regular",
                 *   "direction": "feed-out",
                 *   "source": "portal",
                 *   "meter_id": "550e8400-e29b-41d4-a716-446655440000",
                 *   "counter_id": "660e8400-e29b-41d4-a716-446655440000",
                 *   "meter_number": "MT123456789",
                 *   "obis_number": "1-0:1.8.0",
                 *   "unit": "kWh",
                 *   "customer_id": "770e8400-e29b-41d4-a716-446655440000",
                 *   "contract_id": "880e8400-e29b-41d4-a716-446655440000"
                 * }
                 */
                Components.Schemas.Event[];
                /**
                 * Cursor for pagination. Use this to get the next page of results.
                 */
                next_cursor?: {
                    /**
                     * Timestamp from the last event in the current page
                     * example:
                     * 2025-10-31T12:34:56Z
                     */
                    event_time?: string;
                    /**
                     * Event ID from the last event in the current page
                     * example:
                     * evt_1234567890abcdef
                     */
                    event_id?: string;
                } | null;
            }
            export type $400 = Components.Responses.InvalidRequest;
        }
    }
    namespace SearchEventHistoryV2 {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        export type RequestBody = /**
         * Search options for the v2 history endpoint.
         *
         * Extends `SearchOptions` with an optional `fields` projection. When `fields`
         * is omitted, the response includes all `_*` metadata plus all scalar payload
         * fields (and primitive arrays / empty objects/arrays) after entity stripping.
         * When `fields` is provided, glob/exclusion semantics from `FieldsParam` apply
         * against `payload.*` paths; `_*` metadata is always included. Entity stripping
         * runs AFTER selection.
         *
         */
        Components.Schemas.SearchOptionsV2;
        namespace Responses {
            export interface $200 {
                results?: /**
                 * A lightweight event summary returned by the v2 history endpoint.
                 *
                 * Includes the standard `_*` metadata fields plus a projected subset of the
                 * event payload. Hydrated entity objects (values carrying `_schema` or `_id`)
                 * — and arrays of such objects — are reduced to reference stubs
                 * `{_schema, _id, _title}` so consumers can identify and follow up on each
                 * entity without paying the cost of the full hydrated graph. Fetch
                 * `GET /v2/events/{event_name}/history/{event_id}` for the full hydration.
                 *
                 * Projected scalar payload fields appear as additional top-level properties.
                 *
                 */
                Components.Schemas.EventSummary[];
                /**
                 * Cursor for pagination. Use this to get the next page of results.
                 */
                next_cursor?: {
                    /**
                     * Timestamp from the last event in the current page
                     * example:
                     * 2025-10-31T12:34:56Z
                     */
                    event_time?: string;
                    /**
                     * Event ID from the last event in the current page
                     * example:
                     * evt_1234567890abcdef
                     */
                    event_id?: string;
                } | null;
            }
            export type $400 = Components.Responses.InvalidRequest;
        }
    }
    namespace TriggerEvent {
        namespace Parameters {
            export type EventName = string;
        }
        export interface PathParameters {
            event_name: Parameters.EventName;
        }
        export type RequestBody = /**
         * Payload for explicitly triggering an event via API
         * example:
         * {
         *   "seed": {
         *     "entity_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
         *     "node_id": "ticket"
         *   },
         *   "_trigger_source_type": "automation",
         *   "_trigger_source": "execution-id/action-id"
         * }
         */
        Components.Schemas.TriggerEventPayload;
        namespace Responses {
            export type $200 = /* Response from triggering an event */ Components.Schemas.TriggerEventResponse;
            export type $400 = /**
             * A rejected request. `issues` lists every problem for clients; `error` summarises them for
             * people reading the response (request schema, payload and definition errors repeat each
             * issue in it). A body that does not match the request schema is rejected before anything
             * else is checked, and reports every mismatch, not only the first.
             *
             */
            Components.Schemas.ValidationErrorResponse;
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $425 {
            }
            export interface $503 {
            }
        }
    }
}


export interface OperationMethods {
  /**
   * listEvents - listEvents
   * 
   * Retrieve list of available business events
   */
  'listEvents'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListEvents.Responses.$200>
  /**
   * createCustomEvent - createCustomEvent
   * 
   * Reserve an org-scoped custom event name and persist its immutable v1.0 draft definition. Custom events are always projected from an entity graph: entity_graph is required and, in guided mapping mode, every schema field needs a graph_source expression. Caller-supplied trigger fields are ignored for custom events.
   */
  'createCustomEvent'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateCustomEvent.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateCustomEvent.Responses.$201>
  /**
   * getEvent - getEvent
   * 
   * Retrieve the configuration of a specific business event
   */
  'getEvent'(
    parameters?: Parameters<Paths.GetEvent.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetEvent.Responses.$200>
  /**
   * replaceCustomEventDraft - replaceCustomEventDraft
   * 
   * Replace the complete v1.0 definition of an org-scoped custom event while it is still an
   * unpublished draft. Drafts have no consumers, so their definition is not yet immutable;
   * the event name is the identity and cannot change. Publication remains a separate action.
   * 
   */
  'replaceCustomEventDraft'(
    parameters?: Parameters<Paths.ReplaceCustomEventDraft.PathParameters> | null,
    data?: Paths.ReplaceCustomEventDraft.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ReplaceCustomEventDraft.Responses.$200>
  /**
   * patchEvent - patchEvent
   * 
   * Update the configuration of a specific business event for the organization
   */
  'patchEvent'(
    parameters?: Parameters<Paths.PatchEvent.PathParameters> | null,
    data?: Paths.PatchEvent.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PatchEvent.Responses.$200>
  /**
   * deprecateCustomEvent - deprecateCustomEvent
   * 
   * Soft-deprecate an org-scoped custom event. Definitions and v1.0 history remain readable.
   */
  'deprecateCustomEvent'(
    parameters?: Parameters<Paths.DeprecateCustomEvent.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeprecateCustomEvent.Responses.$204>
  /**
   * previewCustomEvent - previewCustomEvent
   * 
   * Assemble and fully validate a persisted custom-event draft without publishing it.
   */
  'previewCustomEvent'(
    parameters?: Parameters<Paths.PreviewCustomEvent.PathParameters> | null,
    data?: Paths.PreviewCustomEvent.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PreviewCustomEvent.Responses.$200>
  /**
   * publishCustomEventDefinition - publishCustomEventDefinition
   * 
   * Conditionally activate an immutable custom-event v1.0 definition.
   */
  'publishCustomEventDefinition'(
    parameters?: Parameters<Paths.PublishCustomEventDefinition.PathParameters> | null,
    data?: Paths.PublishCustomEventDefinition.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishCustomEventDefinition.Responses.$200>
  /**
   * getCustomEventVersionDraft - getCustomEventVersionDraft
   * 
   * Read the in-progress successor of a published custom event, together with the version it
   * would be published as. The live version keeps firing while the successor is authored.
   * 
   */
  'getCustomEventVersionDraft'(
    parameters?: Parameters<Paths.GetCustomEventVersionDraft.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetCustomEventVersionDraft.Responses.$200>
  /**
   * putCustomEventVersionDraft - putCustomEventVersionDraft
   * 
   * Create or replace the successor of a published custom event. The published definition stays
   * immutable and keeps firing; only publishing the draft promotes it.
   * 
   * The response classifies the change against the live version: additive changes mint a MINOR,
   * a changed projection mints a MAJOR (the schema is identical, so nothing else would warn a
   * pinned consumer that the values moved), and removals, retypes and loosened requiredness are
   * rejected as `blocked` because no sound downgrade can be generated for them.
   * 
   */
  'putCustomEventVersionDraft'(
    parameters?: Parameters<Paths.PutCustomEventVersionDraft.PathParameters> | null,
    data?: Paths.PutCustomEventVersionDraft.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PutCustomEventVersionDraft.Responses.$200>
  /**
   * deleteCustomEventVersionDraft - deleteCustomEventVersionDraft
   * 
   * Discard the next-version draft. The published version is untouched.
   */
  'deleteCustomEventVersionDraft'(
    parameters?: Parameters<Paths.DeleteCustomEventVersionDraft.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteCustomEventVersionDraft.Responses.$204>
  /**
   * publishCustomEventVersion - publishCustomEventVersion
   * 
   * Publish the next-version draft as the event's new live version.
   * 
   * The version label, the declared field changes and the JSONata downgrade back to the previous
   * version are all derived from the diff — never supplied by the caller — so the downgrade
   * cannot disagree with the definition it accompanies. Consumers pinned to an earlier version
   * keep receiving their own shape through the stamped downgrade chain.
   * 
   */
  'publishCustomEventVersion'(
    parameters?: Parameters<Paths.PublishCustomEventVersion.PathParameters> | null,
    data?: Paths.PublishCustomEventVersion.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishCustomEventVersion.Responses.$200>
  /**
   * getEventJSONSchema - getEventJSONSchema
   * 
   * Retrieve the JSON Schema of a specific business event. Pass an optional
   * `Epilot-Event-Version` header to retrieve a specific version's schema;
   * when omitted, the event's latest version is returned.
   * 
   */
  'getEventJSONSchema'(
    parameters?: Parameters<Paths.GetEventJSONSchema.HeaderParameters & Paths.GetEventJSONSchema.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetEventJSONSchema.Responses.$200>
  /**
   * getEventExample - getEventExample
   * 
   * Generate a sample event payload based on the event's JSON Schema. Pass an
   * optional `Epilot-Event-Version` header to generate the example for a
   * specific version; when omitted, the event's latest version is used.
   * 
   */
  'getEventExample'(
    parameters?: Parameters<Paths.GetEventExample.HeaderParameters & Paths.GetEventExample.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetEventExample.Responses.$200>
  /**
   * listEventVersions - listEventVersions
   * 
   * List every known version of an event, along with the `latest`
   * and the set of currently `active` versions. See §3.2 of the
   * Event Payload Versioning RFC.
   * 
   */
  'listEventVersions'(
    parameters?: Parameters<Paths.ListEventVersions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListEventVersions.Responses.$200>
  /**
   * searchEventHistory - searchEventHistory
   * 
   * Paginated history of events
   */
  'searchEventHistory'(
    parameters?: Parameters<Paths.SearchEventHistory.PathParameters> | null,
    data?: Paths.SearchEventHistory.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SearchEventHistory.Responses.$200>
  /**
   * searchEventHistoryV2 - searchEventHistoryV2
   * 
   * Paginated history of events with projected/lightweight payload (v2).
   * 
   * Returns `EventSummary` objects instead of fully hydrated `Event` objects:
   * hydrated entity objects (values carrying `_schema`/`_id`) are reduced to
   * reference stubs `{_schema, _id, _title}` — the full entity is recoverable
   * via GET /v2/events/{event_name}/history/{event_id} or by hitting
   * entity-api directly with the `_id`.
   * 
   */
  'searchEventHistoryV2'(
    parameters?: Parameters<Paths.SearchEventHistoryV2.PathParameters> | null,
    data?: Paths.SearchEventHistoryV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SearchEventHistoryV2.Responses.$200>
  /**
   * getHistoricalEvent - getHistoricalEvent
   * 
   * Fetch a single historical event by id with full hydration
   */
  'getHistoricalEvent'(
    parameters?: Parameters<Paths.GetHistoricalEvent.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetHistoricalEvent.Responses.$200>
  /**
   * triggerEvent - triggerEvent
   * 
   * Explicitly trigger an event by providing input field values and an optional entity seed
   * for graph hydration. The event must be enabled for the organization.
   * 
   * - For events with an entity_graph, a seed (entity_id + node_id) is required
   * - For events without an entity_graph, only fields are needed
   * - Entity operation context fields (operation, trigger_entity, activity_id, activity_type)
   *   are not included when triggering via API
   * - Events marked `automation_trigger_only` require `_trigger_source_type: automation` and a
   *   stable execution/action ID in `_trigger_source`; retries with that ID return the same
   *   logical event, including while durable delivery is pending
   * 
   */
  'triggerEvent'(
    parameters?: Parameters<Paths.TriggerEvent.PathParameters> | null,
    data?: Paths.TriggerEvent.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.TriggerEvent.Responses.$200>
}

export interface PathsDictionary {
  ['/v1/events']: {
    /**
     * listEvents - listEvents
     * 
     * Retrieve list of available business events
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListEvents.Responses.$200>
    /**
     * createCustomEvent - createCustomEvent
     * 
     * Reserve an org-scoped custom event name and persist its immutable v1.0 draft definition. Custom events are always projected from an entity graph: entity_graph is required and, in guided mapping mode, every schema field needs a graph_source expression. Caller-supplied trigger fields are ignored for custom events.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateCustomEvent.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateCustomEvent.Responses.$201>
  }
  ['/v1/events/{event_name}']: {
    /**
     * getEvent - getEvent
     * 
     * Retrieve the configuration of a specific business event
     */
    'get'(
      parameters?: Parameters<Paths.GetEvent.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetEvent.Responses.$200>
    /**
     * patchEvent - patchEvent
     * 
     * Update the configuration of a specific business event for the organization
     */
    'patch'(
      parameters?: Parameters<Paths.PatchEvent.PathParameters> | null,
      data?: Paths.PatchEvent.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PatchEvent.Responses.$200>
    /**
     * replaceCustomEventDraft - replaceCustomEventDraft
     * 
     * Replace the complete v1.0 definition of an org-scoped custom event while it is still an
     * unpublished draft. Drafts have no consumers, so their definition is not yet immutable;
     * the event name is the identity and cannot change. Publication remains a separate action.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.ReplaceCustomEventDraft.PathParameters> | null,
      data?: Paths.ReplaceCustomEventDraft.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ReplaceCustomEventDraft.Responses.$200>
    /**
     * deprecateCustomEvent - deprecateCustomEvent
     * 
     * Soft-deprecate an org-scoped custom event. Definitions and v1.0 history remain readable.
     */
    'delete'(
      parameters?: Parameters<Paths.DeprecateCustomEvent.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeprecateCustomEvent.Responses.$204>
  }
  ['/v1/events/{event_name}:preview']: {
    /**
     * previewCustomEvent - previewCustomEvent
     * 
     * Assemble and fully validate a persisted custom-event draft without publishing it.
     */
    'post'(
      parameters?: Parameters<Paths.PreviewCustomEvent.PathParameters> | null,
      data?: Paths.PreviewCustomEvent.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PreviewCustomEvent.Responses.$200>
  }
  ['/v1/events/{event_name}:publish']: {
    /**
     * publishCustomEventDefinition - publishCustomEventDefinition
     * 
     * Conditionally activate an immutable custom-event v1.0 definition.
     */
    'post'(
      parameters?: Parameters<Paths.PublishCustomEventDefinition.PathParameters> | null,
      data?: Paths.PublishCustomEventDefinition.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishCustomEventDefinition.Responses.$200>
  }
  ['/v1/events/{event_name}/version_draft']: {
    /**
     * getCustomEventVersionDraft - getCustomEventVersionDraft
     * 
     * Read the in-progress successor of a published custom event, together with the version it
     * would be published as. The live version keeps firing while the successor is authored.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetCustomEventVersionDraft.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetCustomEventVersionDraft.Responses.$200>
    /**
     * putCustomEventVersionDraft - putCustomEventVersionDraft
     * 
     * Create or replace the successor of a published custom event. The published definition stays
     * immutable and keeps firing; only publishing the draft promotes it.
     * 
     * The response classifies the change against the live version: additive changes mint a MINOR,
     * a changed projection mints a MAJOR (the schema is identical, so nothing else would warn a
     * pinned consumer that the values moved), and removals, retypes and loosened requiredness are
     * rejected as `blocked` because no sound downgrade can be generated for them.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.PutCustomEventVersionDraft.PathParameters> | null,
      data?: Paths.PutCustomEventVersionDraft.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PutCustomEventVersionDraft.Responses.$200>
    /**
     * deleteCustomEventVersionDraft - deleteCustomEventVersionDraft
     * 
     * Discard the next-version draft. The published version is untouched.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteCustomEventVersionDraft.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteCustomEventVersionDraft.Responses.$204>
  }
  ['/v1/events/{event_name}/version_draft:publish']: {
    /**
     * publishCustomEventVersion - publishCustomEventVersion
     * 
     * Publish the next-version draft as the event's new live version.
     * 
     * The version label, the declared field changes and the JSONata downgrade back to the previous
     * version are all derived from the diff — never supplied by the caller — so the downgrade
     * cannot disagree with the definition it accompanies. Consumers pinned to an earlier version
     * keep receiving their own shape through the stamped downgrade chain.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.PublishCustomEventVersion.PathParameters> | null,
      data?: Paths.PublishCustomEventVersion.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishCustomEventVersion.Responses.$200>
  }
  ['/v1/events/{event_name}/json_schema']: {
    /**
     * getEventJSONSchema - getEventJSONSchema
     * 
     * Retrieve the JSON Schema of a specific business event. Pass an optional
     * `Epilot-Event-Version` header to retrieve a specific version's schema;
     * when omitted, the event's latest version is returned.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetEventJSONSchema.HeaderParameters & Paths.GetEventJSONSchema.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetEventJSONSchema.Responses.$200>
  }
  ['/v1/events/{event_name}/example']: {
    /**
     * getEventExample - getEventExample
     * 
     * Generate a sample event payload based on the event's JSON Schema. Pass an
     * optional `Epilot-Event-Version` header to generate the example for a
     * specific version; when omitted, the event's latest version is used.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetEventExample.HeaderParameters & Paths.GetEventExample.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetEventExample.Responses.$200>
  }
  ['/v1/events/{event_name}/versions']: {
    /**
     * listEventVersions - listEventVersions
     * 
     * List every known version of an event, along with the `latest`
     * and the set of currently `active` versions. See §3.2 of the
     * Event Payload Versioning RFC.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListEventVersions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListEventVersions.Responses.$200>
  }
  ['/v1/events/{event_name}:history']: {
    /**
     * searchEventHistory - searchEventHistory
     * 
     * Paginated history of events
     */
    'post'(
      parameters?: Parameters<Paths.SearchEventHistory.PathParameters> | null,
      data?: Paths.SearchEventHistory.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SearchEventHistory.Responses.$200>
  }
  ['/v2/events/{event_name}:history']: {
    /**
     * searchEventHistoryV2 - searchEventHistoryV2
     * 
     * Paginated history of events with projected/lightweight payload (v2).
     * 
     * Returns `EventSummary` objects instead of fully hydrated `Event` objects:
     * hydrated entity objects (values carrying `_schema`/`_id`) are reduced to
     * reference stubs `{_schema, _id, _title}` — the full entity is recoverable
     * via GET /v2/events/{event_name}/history/{event_id} or by hitting
     * entity-api directly with the `_id`.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.SearchEventHistoryV2.PathParameters> | null,
      data?: Paths.SearchEventHistoryV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SearchEventHistoryV2.Responses.$200>
  }
  ['/v2/events/{event_name}/history/{event_id}']: {
    /**
     * getHistoricalEvent - getHistoricalEvent
     * 
     * Fetch a single historical event by id with full hydration
     */
    'get'(
      parameters?: Parameters<Paths.GetHistoricalEvent.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetHistoricalEvent.Responses.$200>
  }
  ['/v1/events/{event_name}:trigger']: {
    /**
     * triggerEvent - triggerEvent
     * 
     * Explicitly trigger an event by providing input field values and an optional entity seed
     * for graph hydration. The event must be enabled for the organization.
     * 
     * - For events with an entity_graph, a seed (entity_id + node_id) is required
     * - For events without an entity_graph, only fields are needed
     * - Entity operation context fields (operation, trigger_entity, activity_id, activity_type)
     *   are not included when triggering via API
     * - Events marked `automation_trigger_only` require `_trigger_source_type: automation` and a
     *   stable execution/action ID in `_trigger_source`; retries with that ID return the same
     *   logical event, including while durable delivery is pending
     * 
     */
    'post'(
      parameters?: Parameters<Paths.TriggerEvent.PathParameters> | null,
      data?: Paths.TriggerEvent.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.TriggerEvent.Responses.$200>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type AttachmentField = Components.Schemas.AttachmentField;
export type CommonEventMetadata = Components.Schemas.CommonEventMetadata;
export type ContextEntity = Components.Schemas.ContextEntity;
export type CreateCustomEventPayload = Components.Schemas.CreateCustomEventPayload;
export type CustomEventLineage = Components.Schemas.CustomEventLineage;
export type CustomEventVersionDraft = Components.Schemas.CustomEventVersionDraft;
export type CustomSchemaField = Components.Schemas.CustomSchemaField;
export type DebounceMetadata = Components.Schemas.DebounceMetadata;
export type EntityOperationTrigger = Components.Schemas.EntityOperationTrigger;
export type Event = Components.Schemas.Event;
export type EventAttachment = Components.Schemas.EventAttachment;
export type EventConfig = Components.Schemas.EventConfig;
export type EventConfigBase = Components.Schemas.EventConfigBase;
export type EventDebounce = Components.Schemas.EventDebounce;
export type EventJsonSchema = Components.Schemas.EventJsonSchema;
export type EventMapping = Components.Schemas.EventMapping;
export type EventSummary = Components.Schemas.EventSummary;
export type EventVersionRegistrySummary = Components.Schemas.EventVersionRegistrySummary;
export type FieldChange = Components.Schemas.FieldChange;
export type FieldsParam = Components.Schemas.FieldsParam;
export type GraphDefinition = Components.Schemas.GraphDefinition;
export type GraphEdge = Components.Schemas.GraphEdge;
export type GraphNode = Components.Schemas.GraphNode;
export type InlineDowngradeStep = Components.Schemas.InlineDowngradeStep;
export type OnDemandSync = Components.Schemas.OnDemandSync;
export type PreviewEventResponse = Components.Schemas.PreviewEventResponse;
export type PrimitiveField = Components.Schemas.PrimitiveField;
export type PublishCustomEventPayload = Components.Schemas.PublishCustomEventPayload;
export type PublishCustomEventVersionPayload = Components.Schemas.PublishCustomEventVersionPayload;
export type PurposeFilterSnapshot = Components.Schemas.PurposeFilterSnapshot;
export type SchemaField = Components.Schemas.SchemaField;
export type SearchOptions = Components.Schemas.SearchOptions;
export type SearchOptionsV2 = Components.Schemas.SearchOptionsV2;
export type SuccessCriterion = Components.Schemas.SuccessCriterion;
export type TriggerEventPayload = Components.Schemas.TriggerEventPayload;
export type TriggerEventResponse = Components.Schemas.TriggerEventResponse;
export type UpdateEventPayload = Components.Schemas.UpdateEventPayload;
export type ValidationErrorResponse = Components.Schemas.ValidationErrorResponse;
export type ValidationIssue = Components.Schemas.ValidationIssue;
export type VersionMeta = Components.Schemas.VersionMeta;
