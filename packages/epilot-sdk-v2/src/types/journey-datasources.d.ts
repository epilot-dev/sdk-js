/* Auto-copied from journey-datasources-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Parameters {
        /**
         * The ID of the journey
         * example:
         * 123e4567-e89b-12d3-a456-426614174000
         */
        export type JourneyId = string; // uuid
        export type RevisionId = /**
         * ID of the journey revision, as issued by the journey API
         * example:
         * 42
         */
        Schemas.RevisionId /* ^[A-Za-z0-9_-]+$ */;
    }
    export interface PathParameters {
        JourneyId?: /**
         * The ID of the journey
         * example:
         * 123e4567-e89b-12d3-a456-426614174000
         */
        Parameters.JourneyId /* uuid */;
        RevisionId?: Parameters.RevisionId;
    }
    namespace Responses {
        export interface BadRequest {
            /**
             * example:
             * Bad Request
             */
            message?: string;
        }
        export interface InternalServerError {
            /**
             * example:
             * Unknown API Error
             */
            message?: string;
        }
    }
    namespace Schemas {
        /**
         * `Attribute` schema of another epilot API, see https://docs.api.epilot.io/entity.yaml
         */
        export interface Attribute {
            [name: string]: any;
        }
        export interface BaseEntity {
            /**
             * Entity ID
             * example:
             * 3fa85f64-5717-4562-b3fc-2c963f66afa6
             */
            _id: /**
             * Entity ID
             * example:
             * 5da0a718-c822-403d-9f5d-20d4584e0528
             */
            EntityId /* uuid */;
            /**
             * Title of the entity
             * example:
             * Example Entity
             */
            _title: string;
            /**
             * Organization ID the entity belongs to
             * example:
             * 123
             */
            _org: string;
            /**
             * Array of entity tags
             * example:
             * [
             *   "example",
             *   "mock"
             * ]
             */
            _tags?: string[];
            /**
             * Creation timestamp of the entity
             * example:
             * 2021-02-09T12:41:43.662Z
             */
            _created_at: string; // date-time
            /**
             * Last update timestamp of the entity
             * example:
             * 2021-02-09T12:41:43.662Z
             */
            _updated_at: string; // date-time
        }
        /**
         * Compares with the value of a block of the same journey, read while the journey runs.
         *
         */
        export interface BlockValue {
            type?: "block";
            /**
             * ID of the block in the journey whose value is used
             */
            blockId?: string;
            /**
             * Path inside the block's value to read the comparison value from. Omit it, or send an empty string, to use the block's whole value.
             *
             * example:
             * zipCode
             */
            path?: string;
            /**
             * A sample value used in place of the block's value when the datasource is previewed during configuration.
             *
             * example:
             * 80807
             */
            previewWith?: string;
        }
        /**
         * Compares an attribute of the `source` entity with a value: a fixed one, or one the journey supplies while it runs (the value of a block, of a journey variable or of a context parameter).
         *
         */
        export interface ClassicDatasourceFilter {
            /**
             * ID of the filter. Generated when omitted; send it back on later writes to keep it.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            id?: string;
            /**
             * Attribute of the `source` entity to filter on. It does not have to be listed in the datasource's `fields`.
             *
             * example:
             * status
             */
            field: string;
            operator: /* Filter operator */ FilterOperator;
            /**
             * What `field` is compared with. `type` selects the kind: `constant` is a fixed value; `block`, `variable` and `context` point back into the journey the datasource belongs to and are resolved while the journey runs. This API does not check that the block, variable or context parameter exists in the journey.
             *
             */
            comparisonValue: /**
             * What `field` is compared with. `type` selects the kind: `constant` is a fixed value; `block`, `variable` and `context` point back into the journey the datasource belongs to and are resolved while the journey runs. This API does not check that the block, variable or context parameter exists in the journey.
             *
             */
            /* A fixed comparison value, stored with the datasource. */ ConstantValue | /**
             * Compares with the value of a block of the same journey, read while the journey runs.
             *
             */
            BlockValue | /**
             * Compares with the runtime value of a journey-level variable.
             *
             */
            VariableValue | /**
             * Compares with the runtime value of one of the journey's context parameters.
             *
             */
            ContextValue;
        }
        /**
         * A fixed comparison value, stored with the datasource.
         */
        export interface ConstantValue {
            type: "constant";
            /**
             * The value to compare with
             */
            value: string;
            /**
             * Not stored for a constant: its `value` is what a preview uses.
             *
             * example:
             * John Doe
             */
            previewWith?: string;
        }
        /**
         * Compares with the runtime value of one of the journey's context parameters.
         *
         */
        export interface ContextValue {
            type?: "context";
            /**
             * ID of the journey's context parameter whose value is used: its id, not its key, so the filter keeps working when the parameter is renamed.
             *
             * example:
             * 123654ea-6fa8-4b45-bd82-332f913f3783
             */
            contextParameterId?: string;
            /**
             * A sample value used in place of the context parameter when the datasource is previewed during configuration.
             *
             * example:
             * John Doe
             */
            previewWith?: string;
        }
        /**
         * An entity datasource of a journey: which entity schema to read (`source`), which attributes
         * to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
         * block references it by `id`.
         *
         * `search.fields` are the attributes a search query is matched against. The query itself is
         * supplied by the consuming block while the journey runs; a `search.query` sent here is not
         * stored. `group.by` groups the results by one attribute.
         *
         */
        export interface Datasource {
            /**
             * Name of the datasource. Editable by the user, and the label the builder and logic summaries identify it by.
             *
             * example:
             * Active Contracts
             */
            name: string;
            /**
             * Optional free-text notes explaining what this datasource is for. Mainly useful for datasources that arrive with an installed blueprint, which nobody in the org authored. An empty string is not stored. Left out of what the journey's own public token reads.
             *
             * example:
             * Current contract, used by the installment-rate comparison logic.
             */
            notes?: string;
            /**
             * ID of the datasource, unique within its journey. This is the id a journey block references. Omit it on `createOrUpdateJourneyDatasource` to have one generated; send it to replace that datasource.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            id?: string; // uuid
            /**
             * ID of the journey the datasource belongs to. Always returned. On `createOrUpdateJourneyDatasource` the `journeyId` in the path is used instead of this one.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            journeyId?: string; // uuid
            /**
             * Composite identifier in the form `journeyId:datasourceId`. Returned by GET responses and accepted by endpoints that look up a datasource by composite id.
             * On upsert, compositeId may be sent together with journeyId and id; it is never rejected as a conflict and always takes precedence over them.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000
             */
            compositeId?: string;
            /**
             * Slug of the entity schema the datasource reads, e.g. `contract`. Not checked against the organization's schemas when the datasource is saved. An empty string is a datasource that is not configured yet.
             *
             * example:
             * contract
             */
            source: string;
            /**
             * Attributes of the `source` entity to fetch. A dotted path fetches an attribute of a related entity through a relation attribute, e.g. `meters.status`. An empty array fetches the whole entity. Attributes that only filters use do not have to be listed.
             *
             * example:
             * [
             *   "_id",
             *   "_title",
             *   "contract_number"
             * ]
             */
            fields: string[];
            /**
             * Filter groups. Filters within a group are combined with AND; how the groups combine is decided by `filterMode`. Omitted or empty means no filter. A filter sent without `id` gets a generated one.
             *
             */
            filters?: /**
             * One filter of a datasource: either a comparison on an attribute of the `source` entity (`field`, `operator`, `comparisonValue`), or a reference to a target (`targetId`). An object with `targetId` is read as a target filter.
             *
             */
            DatasourceFilter[][];
            filterMode?: /**
             * How the filter groups of a datasource combine into one query.
             * `combined` (the default when omitted) sends every group whose filters resolved at runtime, combined with OR.
             * `first-match` tries the groups in their stored order and sends only the first group in which every filter resolved, so the groups act as an ordered fallback chain. When no group resolves, the datasource returns no results.
             *
             */
            DatasourceFilterMode;
            search?: SearchParams;
            group?: GroupParams;
            fetch?: /**
             * When the datasource's results are fetched during a journey run.
             *
             * Omit it to keep the original behaviour, `on-demand`, where the block
             * consuming the datasource fetches the results itself.
             *
             */
            DatasourceFetch;
            /**
             * Opt-in to add the IDs of the entities the datasource fetched during a journey run to the journey submission,
             * so journey automations can iterate them. Omit it to keep the results out of the submission.
             *
             * example:
             * true
             */
            isIncludedInSubmission?: boolean;
        }
        /**
         * When the datasource's results are fetched during a journey run.
         *
         * Omit it to keep the original behaviour, `on-demand`, where the block
         * consuming the datasource fetches the results itself.
         *
         */
        export interface DatasourceFetch {
            /**
             * - `journey-launch`: fetched before the first step renders, so logics can use the results to pick the initial step.
             * - `before-step`: fetched before the step named by `stepId` renders.
             * - `on-demand`: fetched when a block consuming it renders.
             *
             * example:
             * journey-launch
             */
            policy: "journey-launch" | "before-step" | "on-demand";
            /**
             * ID of the journey step to fetch ahead of. Only used by the `before-step` policy, which falls back to `on-demand` when no stepId is given. Not checked against the journey's steps.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            stepId?: string; // uuid
        }
        /**
         * One filter of a datasource: either a comparison on an attribute of the `source` entity (`field`, `operator`, `comparisonValue`), or a reference to a target (`targetId`). An object with `targetId` is read as a target filter.
         *
         */
        export type DatasourceFilter = /**
         * One filter of a datasource: either a comparison on an attribute of the `source` entity (`field`, `operator`, `comparisonValue`), or a reference to a target (`targetId`). An object with `targetId` is read as a target filter.
         *
         */
        /**
         * Compares an attribute of the `source` entity with a value: a fixed one, or one the journey supplies while it runs (the value of a block, of a journey variable or of a context parameter).
         *
         */
        ClassicDatasourceFilter | /**
         * Narrows the results to the entities a target selects. A target is an entity of schema `target`: its `entity_schema` names the entity schema it selects from and its `entity_filters` hold the filter. Only a target whose `entity_schema` equals the datasource's `source` fits. When the datasource is searched, the target is resolved into a filter query with the Targeting API's `getTargetQueries`.
         *
         */
        TargetDatasourceFilter;
        /**
         * How the filter groups of a datasource combine into one query.
         * `combined` (the default when omitted) sends every group whose filters resolved at runtime, combined with OR.
         * `first-match` tries the groups in their stored order and sends only the first group in which every filter resolved, so the groups act as an ordered fallback chain. When no group resolves, the datasource returns no results.
         *
         */
        export type DatasourceFilterMode = "combined" | "first-match";
        export interface DatasourceSchema {
            root: SchemaDefinition;
            /**
             * Map of relation schema slugs to their schema definitions
             * example:
             * {
             *   "contact": {
             *     "slug": "contact",
             *     "attributes": []
             *   },
             *   "account": {
             *     "slug": "account",
             *     "attributes": []
             *   }
             * }
             */
            relationSchemas: {
                [name: string]: SchemaDefinition;
            };
        }
        export interface DatasourceSet {
            revision_id: /**
             * ID of the journey revision, as issued by the journey API
             * example:
             * 42
             */
            RevisionId /* ^[A-Za-z0-9_-]+$ */;
            datasources: /**
             * An entity datasource of a journey: which entity schema to read (`source`), which attributes
             * to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
             * block references it by `id`.
             *
             * `search.fields` are the attributes a search query is matched against. The query itself is
             * supplied by the consuming block while the journey runs; a `search.query` sent here is not
             * stored. `group.by` groups the results by one attribute.
             *
             */
            Datasource[];
        }
        export interface DatasourceSetRequest {
            /**
             * Every entity datasource of the revision. An empty array is a valid set.
             */
            datasources: /**
             * An entity datasource of a journey: which entity schema to read (`source`), which attributes
             * to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
             * block references it by `id`.
             *
             * `search.fields` are the attributes a search query is matched against. The query itself is
             * supplied by the consuming block while the journey runs; a `search.query` sent here is not
             * stored. `group.by` groups the results by one attribute.
             *
             */
            Datasource[];
        }
        export interface DatasourceSetWriteResponse {
            revision_id: /**
             * ID of the journey revision, as issued by the journey API
             * example:
             * 42
             */
            RevisionId /* ^[A-Za-z0-9_-]+$ */;
            datasource_ids: string /* uuid */[];
        }
        /**
         * Request body for upserting a datasource when the journey and datasource IDs are known upfront (blueprint flows).
         * Provide either a compositeId (`journeyId:datasourceId`, both UUIDs) or both journeyId and id.
         * When compositeId is provided it takes precedence over journeyId and id.
         *
         */
        export type DatasourceUpsertRequest = /**
         * Request body for upserting a datasource when the journey and datasource IDs are known upfront (blueprint flows).
         * Provide either a compositeId (`journeyId:datasourceId`, both UUIDs) or both journeyId and id.
         * When compositeId is provided it takes precedence over journeyId and id.
         *
         */
        {
            /**
             * Name of the datasource. Editable by the user, and the label the builder and logic summaries identify it by.
             *
             * example:
             * Active Contracts
             */
            name: string;
            /**
             * Optional free-text notes explaining what this datasource is for. Mainly useful for datasources that arrive with an installed blueprint, which nobody in the org authored. An empty string is not stored. Left out of what the journey's own public token reads.
             *
             * example:
             * Current contract, used by the installment-rate comparison logic.
             */
            notes?: string;
            /**
             * ID of the datasource, unique within its journey. This is the id a journey block references. Omit it on `createOrUpdateJourneyDatasource` to have one generated; send it to replace that datasource.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            id?: string; // uuid
            /**
             * ID of the journey the datasource belongs to. Always returned. On `createOrUpdateJourneyDatasource` the `journeyId` in the path is used instead of this one.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            journeyId?: string; // uuid
            /**
             * Composite identifier in the form `journeyId:datasourceId`. Returned by GET responses and accepted by endpoints that look up a datasource by composite id.
             * On upsert, compositeId may be sent together with journeyId and id; it is never rejected as a conflict and always takes precedence over them.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000
             */
            compositeId: string;
            /**
             * Slug of the entity schema the datasource reads, e.g. `contract`. Not checked against the organization's schemas when the datasource is saved. An empty string is a datasource that is not configured yet.
             *
             * example:
             * contract
             */
            source: string;
            /**
             * Attributes of the `source` entity to fetch. A dotted path fetches an attribute of a related entity through a relation attribute, e.g. `meters.status`. An empty array fetches the whole entity. Attributes that only filters use do not have to be listed.
             *
             * example:
             * [
             *   "_id",
             *   "_title",
             *   "contract_number"
             * ]
             */
            fields: string[];
            /**
             * Filter groups. Filters within a group are combined with AND; how the groups combine is decided by `filterMode`. Omitted or empty means no filter. A filter sent without `id` gets a generated one.
             *
             */
            filters?: /**
             * One filter of a datasource: either a comparison on an attribute of the `source` entity (`field`, `operator`, `comparisonValue`), or a reference to a target (`targetId`). An object with `targetId` is read as a target filter.
             *
             */
            DatasourceFilter[][];
            filterMode?: /**
             * How the filter groups of a datasource combine into one query.
             * `combined` (the default when omitted) sends every group whose filters resolved at runtime, combined with OR.
             * `first-match` tries the groups in their stored order and sends only the first group in which every filter resolved, so the groups act as an ordered fallback chain. When no group resolves, the datasource returns no results.
             *
             */
            DatasourceFilterMode;
            search?: SearchParams;
            group?: GroupParams;
            fetch?: /**
             * When the datasource's results are fetched during a journey run.
             *
             * Omit it to keep the original behaviour, `on-demand`, where the block
             * consuming the datasource fetches the results itself.
             *
             */
            DatasourceFetch;
            /**
             * Opt-in to add the IDs of the entities the datasource fetched during a journey run to the journey submission,
             * so journey automations can iterate them. Omit it to keep the results out of the submission.
             *
             * example:
             * true
             */
            isIncludedInSubmission?: boolean;
        } | {
            /**
             * Name of the datasource. Editable by the user, and the label the builder and logic summaries identify it by.
             *
             * example:
             * Active Contracts
             */
            name: string;
            /**
             * Optional free-text notes explaining what this datasource is for. Mainly useful for datasources that arrive with an installed blueprint, which nobody in the org authored. An empty string is not stored. Left out of what the journey's own public token reads.
             *
             * example:
             * Current contract, used by the installment-rate comparison logic.
             */
            notes?: string;
            /**
             * ID of the datasource, unique within its journey. This is the id a journey block references. Omit it on `createOrUpdateJourneyDatasource` to have one generated; send it to replace that datasource.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            id: string; // uuid
            /**
             * ID of the journey the datasource belongs to. Always returned. On `createOrUpdateJourneyDatasource` the `journeyId` in the path is used instead of this one.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            journeyId: string; // uuid
            /**
             * Composite identifier in the form `journeyId:datasourceId`. Returned by GET responses and accepted by endpoints that look up a datasource by composite id.
             * On upsert, compositeId may be sent together with journeyId and id; it is never rejected as a conflict and always takes precedence over them.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000
             */
            compositeId?: string;
            /**
             * Slug of the entity schema the datasource reads, e.g. `contract`. Not checked against the organization's schemas when the datasource is saved. An empty string is a datasource that is not configured yet.
             *
             * example:
             * contract
             */
            source: string;
            /**
             * Attributes of the `source` entity to fetch. A dotted path fetches an attribute of a related entity through a relation attribute, e.g. `meters.status`. An empty array fetches the whole entity. Attributes that only filters use do not have to be listed.
             *
             * example:
             * [
             *   "_id",
             *   "_title",
             *   "contract_number"
             * ]
             */
            fields: string[];
            /**
             * Filter groups. Filters within a group are combined with AND; how the groups combine is decided by `filterMode`. Omitted or empty means no filter. A filter sent without `id` gets a generated one.
             *
             */
            filters?: /**
             * One filter of a datasource: either a comparison on an attribute of the `source` entity (`field`, `operator`, `comparisonValue`), or a reference to a target (`targetId`). An object with `targetId` is read as a target filter.
             *
             */
            DatasourceFilter[][];
            filterMode?: /**
             * How the filter groups of a datasource combine into one query.
             * `combined` (the default when omitted) sends every group whose filters resolved at runtime, combined with OR.
             * `first-match` tries the groups in their stored order and sends only the first group in which every filter resolved, so the groups act as an ordered fallback chain. When no group resolves, the datasource returns no results.
             *
             */
            DatasourceFilterMode;
            search?: SearchParams;
            group?: GroupParams;
            fetch?: /**
             * When the datasource's results are fetched during a journey run.
             *
             * Omit it to keep the original behaviour, `on-demand`, where the block
             * consuming the datasource fetches the results itself.
             *
             */
            DatasourceFetch;
            /**
             * Opt-in to add the IDs of the entities the datasource fetched during a journey run to the journey submission,
             * so journey automations can iterate them. Omit it to keep the results out of the submission.
             *
             * example:
             * true
             */
            isIncludedInSubmission?: boolean;
        };
        export interface DatasourcesPublishRequest {
            revision_id: /**
             * ID of the journey revision, as issued by the journey API
             * example:
             * 42
             */
            RevisionId /* ^[A-Za-z0-9_-]+$ */;
        }
        export interface DatasourcesPublishResponse {
            revision_id: /**
             * ID of the journey revision, as issued by the journey API
             * example:
             * 42
             */
            RevisionId /* ^[A-Za-z0-9_-]+$ */;
            /**
             * Whether the published datasources were replaced. False when the revision has no datasource set.
             *
             */
            applied: boolean;
            /**
             * IDs of the published datasources after the publish
             */
            datasource_ids: string /* uuid */[];
        }
        export interface Entity {
            [name: string]: any;
        }
        /**
         * Entity ID
         * example:
         * 5da0a718-c822-403d-9f5d-20d4584e0528
         */
        export type EntityId = string; // uuid
        export interface EntityItem {
            [name: string]: any;
            _id: /**
             * Entity ID
             * example:
             * 5da0a718-c822-403d-9f5d-20d4584e0528
             */
            EntityId /* uuid */;
            /**
             * Title of the entity
             * example:
             * Example Entity
             */
            _title: string;
            /**
             * Organization ID the entity belongs to
             * example:
             * 123
             */
            _org: string;
            /**
             * Array of entity tags
             * example:
             * [
             *   "example",
             *   "mock"
             * ]
             */
            _tags?: string[];
            /**
             * Creation timestamp of the entity
             * example:
             * 2021-02-09T12:41:43.662Z
             */
            _created_at: string; // date-time
            /**
             * Last update timestamp of the entity
             * example:
             * 2021-02-09T12:41:43.662Z
             */
            _updated_at: string; // date-time
            /**
             * Resolved template strings corresponding to the templates parameter
             * example:
             * {
             *   "content_top_name": "Customer #123456",
             *   "main_content_name": "Orange Flexible A2 (654321)",
             *   "content_bottom_name": "Porscheplatz 1, 70435 Stuttgart, Germany"
             * }
             */
            templates_output?: {
                [name: string]: string;
            };
            _schema: /**
             * Entity schema identifier
             * example:
             * customer
             */
            EntitySlug;
        }
        /**
         * Response for entity search requests, but with groupings
         */
        export interface EntityResponseGroupedWithHits {
            groups?: {
                /**
                 * Group title
                 * example:
                 * active
                 */
                group?: string;
                /**
                 * Resolved group title from variable
                 * example:
                 * Account #987654321
                 */
                group_title?: string;
                /**
                 * Total number of entities in this group
                 * example:
                 * 10
                 */
                count?: number;
                results?: EntityItem[];
                /**
                 * Pagination metadata for entities within this group
                 */
                pagination?: {
                    /**
                     * Starting offset for entities in this group
                     * example:
                     * 0
                     */
                    from?: number;
                    /**
                     * Number of entities returned for this group
                     * example:
                     * 5
                     */
                    size?: number;
                    /**
                     * Total number of entities available in this group
                     * example:
                     * 10
                     */
                    total?: number;
                    /**
                     * Whether there are more entities available in this group beyond the current page
                     */
                    has_more?: boolean;
                };
            }[];
            /**
             * Group pagination metadata
             */
            groups_pagination?: {
                /**
                 * Whether there are more groups available
                 */
                has_more?: boolean;
                /**
                 * Composite aggregation key for the next page
                 */
                after_key?: {
                    [name: string]: string;
                };
            };
            /**
             * Number of groups returned in this response
             * example:
             * 5
             */
            hits?: number;
        }
        /**
         * Response for entity search requests
         */
        export interface EntityResponseWithHits {
            results?: EntityItem[];
            /**
             * Pagination metadata
             */
            pagination?: {
                /**
                 * Starting offset for the current page
                 * example:
                 * 0
                 */
                from?: number;
                /**
                 * Number of entities per page
                 * example:
                 * 10
                 */
                size?: number;
                /**
                 * Total number of entities available
                 * example:
                 * 50
                 */
                total?: number;
                /**
                 * Whether there are more entities available beyond the current page
                 */
                has_more?: boolean;
            };
            /**
             * Number of entities returned in this response
             * example:
             * 10
             */
            hits?: number;
        }
        export interface EntitySearchParams {
            /**
             * The journey this search belongs to. Required when searching a shared journey's datasource across organizations (together with the x-epilot-org-id header).
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            journeyId?: string; // uuid
            /**
             * Source identifier for the search
             * example:
             * journey
             */
            source: string;
            /**
             * List of entity fields to include in search results
             * example:
             * [
             *   "_id",
             *   "_title"
             * ]
             */
            fields: string[];
            /**
             * example:
             * [
             *   [
             *     "3ec28ab5-8598-41ef-9486-b57fca1d5e2a"
             *   ],
             *   [
             *     {
             *       "field": "status",
             *       "operator": "equal",
             *       "value": "active"
             *     }
             *   ],
             *   [
             *     {
             *       "field": "_title",
             *       "operator": "equal",
             *       "value": "433 - POLO"
             *     }
             *   ]
             * ]
             */
            filters?: /**
             * An array of filter groups which will be resolved with OR operator.
             *
             * Example:
             *   [[filter1, filter2], [filter3]] => (filter1 AND filter2) OR (filter3)
             *
             */
            Filters;
            search?: SearchParams;
            group?: GroupParams;
            /**
             * Pagination control for the search API
             */
            pagination: {
                /**
                 * Number of entities per page
                 * example:
                 * 5
                 */
                size?: number;
                /**
                 * Page number for pagination
                 * example:
                 * 1
                 */
                page: number;
            };
        }
        /**
         * Entity schema identifier
         * example:
         * customer
         */
        export type EntitySlug = string;
        export interface EntityTemplates {
            /**
             * Resolved template strings corresponding to the templates parameter
             * example:
             * {
             *   "content_top_name": "Customer #123456",
             *   "main_content_name": "Orange Flexible A2 (654321)",
             *   "content_bottom_name": "Porscheplatz 1, 70435 Stuttgart, Germany"
             * }
             */
            templates_output?: {
                [name: string]: string;
            };
        }
        export interface ExternalProvidersResponse {
            results: {
                /**
                 * example:
                 * 9979068000008
                 */
                value: string;
                /**
                 * example:
                 * E.MAGIS energy GmbH
                 */
                label: string;
            }[];
            /**
             * example:
             * 137
             */
            hits: number;
            pagination: {
                /**
                 * example:
                 * 1
                 */
                page: number;
                /**
                 * example:
                 * 50
                 */
                size: number;
                /**
                 * example:
                 * 137
                 */
                total: number;
                /**
                 * example:
                 * true
                 */
                has_more: boolean;
            };
        }
        export interface FilterCondition {
            /**
             * Field name to filter on
             * example:
             * status
             */
            field: string;
            operator: /* Filter operator */ FilterOperator;
            /**
             * Filter value (string, number, array of strings, or array of numbers). Arrays are used with 'in' and 'notIn' operators.
             * example:
             * active
             */
            value: /**
             * Filter value (string, number, array of strings, or array of numbers). Arrays are used with 'in' and 'notIn' operators.
             * example:
             * active
             */
            string | number | string[] | number[];
        }
        /**
         * Filter operator
         */
        export type FilterOperator = "equal" | "not-equal" | "greater-than" | "greater-than-or-equal" | "less-than" | "less-than-or-equal" | "contains" | "in" | "notIn";
        /**
         * An array of filter groups which will be resolved with OR operator.
         *
         * Example:
         *   [[filter1, filter2], [filter3]] => (filter1 AND filter2) OR (filter3)
         *
         */
        export type Filters = (string /* uuid */ | FilterCondition)[][];
        export interface GroupParams {
            /**
             * Field to group results by
             * example:
             * customer._title
             */
            by: string;
        }
        export interface JourneyContextUsage {
            kind: "filter";
            resource: {
                type: "datasource";
                /**
                 * The datasource id
                 */
                id: string;
                /**
                 * Omitted when the datasource has no name
                 */
                name?: string;
            };
            location: {
                datasource_id: string;
                /**
                 * Omitted when the datasource has no name
                 */
                datasource_name?: string;
            };
            matched_as: {
                /**
                 * Always "id" for this adapter: a datasource filter stores `contextParameterId`, not a key, so matching is by parameter id rather than by the name-based dialects used elsewhere in this feature.
                 *
                 */
                dialect: "id";
                /**
                 * The matched context parameter's id, not its key — this store only ever references context parameters by id.
                 *
                 */
                token: string;
                /**
                 * JSON path within the datasource where the id was found (e.g. `config.filters[0][0].comparisonValue.contextParameterId`). Debugging aid only; not a stable identifier.
                 *
                 */
                at: string;
            };
        }
        export interface JourneyContextUsagesRequest {
            /**
             * The journey whose published datasources should be scanned
             */
            journey_id: string; // uuid
            /**
             * Context parameter ids to look for. This adapter matches by id only. Omitted or empty is a valid request and yields no usages without performing a lookup.
             *
             */
            param_ids?: string[];
            /**
             * Accepted and ignored by this adapter. Kept so every adapter in this cross-service feature takes the same request shape; a datasource filter never stores a parameter key, only its id.
             *
             */
            param_keys?: string[];
        }
        export interface JourneyContextUsagesResponse {
            usages: JourneyContextUsage[];
            /**
             * "partial" means the scan stopped early after hitting its 500-usage response cap. "ok" means the cap was not hit, but it does NOT prove the scan is complete: the underlying query never follows DynamoDB's `LastEvaluatedKey`, so a journey with enough published datasources to exceed the 1 MB page limit can under-report while this still reads "ok".
             *
             */
            status: "ok" | "partial";
            /**
             * Number of published datasources actually examined (not the number the store returned) before the scan finished or hit the usage cap.
             *
             */
            scanned: number;
        }
        /**
         * ID of the journey revision, as issued by the journey API
         * example:
         * 42
         */
        export type RevisionId = string; // ^[A-Za-z0-9_-]+$
        export interface SchemaDefinition {
            /**
             * Schema slug identifier
             * example:
             * billing_account
             */
            slug: string;
            attributes: /* `Attribute` schema of another epilot API, see https://docs.api.epilot.io/entity.yaml */ Attribute[];
        }
        export interface SearchParams {
            /**
             * List of fields to search in
             * example:
             * [
             *   "_title",
             *   "customer._title"
             * ]
             */
            fields: string[];
            /**
             * Search query string
             * example:
             * contract
             */
            query?: string;
        }
        /**
         * Narrows the results to the entities a target selects. A target is an entity of schema `target`: its `entity_schema` names the entity schema it selects from and its `entity_filters` hold the filter. Only a target whose `entity_schema` equals the datasource's `source` fits. When the datasource is searched, the target is resolved into a filter query with the Targeting API's `getTargetQueries`.
         *
         */
        export interface TargetDatasourceFilter {
            /**
             * ID of the filter. Generated when omitted; send it back on later writes to keep it.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            id?: string; // uuid
            /**
             * `_id` of the target entity whose filter is applied. Find targets with the entity API's `searchEntities` (`_schema:target AND entity_schema:<source>`); the Targeting API's `getTargetQueries` shows the query a target resolves to and `matchTargets` checks whether given entities are in a target.
             *
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            targetId: string;
        }
        /**
         * Compares with the runtime value of a journey-level variable.
         *
         */
        export interface VariableValue {
            type?: "variable";
            /**
             * Name of the journey variable whose value is used
             * example:
             * customerId
             */
            variable?: string;
            /**
             * A sample value used in place of the variable when the datasource is previewed during configuration.
             *
             * example:
             * 356654ea-6fa8-4b45-bd82-332f913f3264
             */
            previewWith?: string;
        }
    }
}
export declare namespace Paths {
    namespace CreateOrUpdateJourneyDatasource {
        namespace Parameters {
            /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type JourneyId = string; // uuid
        }
        export interface PathParameters {
            journeyId: /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.JourneyId /* uuid */;
        }
        export type RequestBody = /**
         * An entity datasource of a journey: which entity schema to read (`source`), which attributes
         * to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
         * block references it by `id`.
         *
         * `search.fields` are the attributes a search query is matched against. The query itself is
         * supplied by the consuming block while the journey runs; a `search.query` sent here is not
         * stored. `group.by` groups the results by one attribute.
         *
         */
        Components.Schemas.Datasource;
        namespace Responses {
            export type $200 = /**
             * An entity datasource of a journey: which entity schema to read (`source`), which attributes
             * to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
             * block references it by `id`.
             *
             * `search.fields` are the attributes a search query is matched against. The query itself is
             * supplied by the consuming block while the journey runs; a `search.query` sent here is not
             * stored. `group.by` groups the results by one attribute.
             *
             */
            Components.Schemas.Datasource;
            export interface $404 {
                /**
                 * example:
                 * datasource not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace DeleteJourneyDatasourceById {
        namespace Parameters {
            /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type JourneyId = string; // uuid
        }
        export interface PathParameters {
            journeyId: /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.JourneyId /* uuid */;
        }
        export interface RequestBody {
            /**
             * ID of the datasource
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            id: string; // uuid
        }
        namespace Responses {
            export interface $200 {
                /**
                 * example:
                 * datasource deleted successfully
                 */
                message?: string;
            }
            export interface $404 {
                /**
                 * example:
                 * datasource not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace GetDatasourceSchemas {
        namespace Parameters {
            /**
             * The ID of the datasource
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type DatasourceId = string; // uuid
            /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type JourneyId = string; // uuid
            export type RevisionId = /**
             * ID of the journey revision, as issued by the journey API
             * example:
             * 42
             */
            Components.Schemas.RevisionId /* ^[A-Za-z0-9_-]+$ */;
        }
        export interface PathParameters {
            journeyId: /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.JourneyId /* uuid */;
            datasourceId: /**
             * The ID of the datasource
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.DatasourceId /* uuid */;
        }
        export interface QueryParameters {
            revision_id?: Parameters.RevisionId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.DatasourceSchema;
            export interface $400 {
                /**
                 * example:
                 * Bad Request
                 */
                message?: string;
            }
            export interface $403 {
                /**
                 * example:
                 * Forbidden
                 */
                message?: string;
            }
            export interface $404 {
                /**
                 * example:
                 * datasource not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace GetExternalProviders {
        namespace Parameters {
            /**
             * External data source connector key
             */
            export type Connector = "electricity" | "gas";
            export type Id = string[];
            export type Name = string;
            export type Page = number;
            export type Size = number;
        }
        export interface PathParameters {
            connector: /* External data source connector key */ Parameters.Connector;
        }
        export interface QueryParameters {
            name?: Parameters.Name;
            page?: Parameters.Page;
            size?: Parameters.Size;
            id?: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ExternalProvidersResponse;
            export interface $400 {
                /**
                 * example:
                 * Validation error
                 */
                message?: string;
            }
            export interface $401 {
                /**
                 * example:
                 * Unauthorized
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace GetJourneyDatasourceByCompositeId {
        namespace Parameters {
            /**
             * Composite identifier in the form `journeyId:datasourceId`
             * example:
             * 123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000
             */
            export type CompositeId = string;
        }
        export interface PathParameters {
            compositeId: /**
             * Composite identifier in the form `journeyId:datasourceId`
             * example:
             * 123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.CompositeId;
        }
        namespace Responses {
            export type $200 = /**
             * An entity datasource of a journey: which entity schema to read (`source`), which attributes
             * to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
             * block references it by `id`.
             *
             * `search.fields` are the attributes a search query is matched against. The query itself is
             * supplied by the consuming block while the journey runs; a `search.query` sent here is not
             * stored. `group.by` groups the results by one attribute.
             *
             */
            Components.Schemas.Datasource;
            export interface $404 {
                /**
                 * example:
                 * datasource not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace GetJourneyDatasourceById {
        namespace Parameters {
            /**
             * The ID of the datasource
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type DatasourceId = string; // uuid
            /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type JourneyId = string; // uuid
        }
        export interface PathParameters {
            journeyId: /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.JourneyId /* uuid */;
            datasourceId: /**
             * The ID of the datasource
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.DatasourceId /* uuid */;
        }
        namespace Responses {
            export type $200 = /**
             * An entity datasource of a journey: which entity schema to read (`source`), which attributes
             * to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
             * block references it by `id`.
             *
             * `search.fields` are the attributes a search query is matched against. The query itself is
             * supplied by the consuming block while the journey runs; a `search.query` sent here is not
             * stored. `group.by` groups the results by one attribute.
             *
             */
            Components.Schemas.Datasource;
            export interface $404 {
                /**
                 * example:
                 * datasource not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace GetJourneyDatasourceSet {
        namespace Parameters {
            /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type JourneyId = string; // uuid
            export type RevisionId = /**
             * ID of the journey revision, as issued by the journey API
             * example:
             * 42
             */
            Components.Schemas.RevisionId /* ^[A-Za-z0-9_-]+$ */;
        }
        export interface PathParameters {
            journeyId: /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.JourneyId /* uuid */;
            revision_id: Parameters.RevisionId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.DatasourceSet;
            export type $400 = Components.Responses.BadRequest;
            export interface $404 {
                /**
                 * example:
                 * datasource set not found
                 */
                message?: string;
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetJourneyDatasources {
        namespace Parameters {
            /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type JourneyId = string; // uuid
        }
        export interface PathParameters {
            journeyId: /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.JourneyId /* uuid */;
        }
        namespace Responses {
            export type $200 = /**
             * An entity datasource of a journey: which entity schema to read (`source`), which attributes
             * to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
             * block references it by `id`.
             *
             * `search.fields` are the attributes a search query is matched against. The query itself is
             * supplied by the consuming block while the journey runs; a `search.query` sent here is not
             * stored. `group.by` groups the results by one attribute.
             *
             */
            Components.Schemas.Datasource[];
            export interface $404 {
                /**
                 * example:
                 * datasource not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace PublishJourneyDatasources {
        namespace Parameters {
            /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type JourneyId = string; // uuid
        }
        export interface PathParameters {
            journeyId: /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.JourneyId /* uuid */;
        }
        export type RequestBody = Components.Schemas.DatasourcesPublishRequest;
        namespace Responses {
            export type $200 = Components.Schemas.DatasourcesPublishResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace PutJourneyDatasourceSet {
        namespace Parameters {
            /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            export type JourneyId = string; // uuid
            export type RevisionId = /**
             * ID of the journey revision, as issued by the journey API
             * example:
             * 42
             */
            Components.Schemas.RevisionId /* ^[A-Za-z0-9_-]+$ */;
        }
        export interface PathParameters {
            journeyId: /**
             * The ID of the journey
             * example:
             * 123e4567-e89b-12d3-a456-426614174000
             */
            Parameters.JourneyId /* uuid */;
            revision_id: Parameters.RevisionId;
        }
        export type RequestBody = Components.Schemas.DatasourceSetRequest;
        namespace Responses {
            export type $200 = Components.Schemas.DatasourceSetWriteResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace SearchJourneyEntities {
        export type RequestBody = Components.Schemas.EntitySearchParams;
        namespace Responses {
            export type $200 = /* Response for entity search requests */ Components.Schemas.EntityResponseWithHits | /* Response for entity search requests, but with groupings */ Components.Schemas.EntityResponseGroupedWithHits;
            export interface $404 {
                /**
                 * example:
                 * entity not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace UpsertJourneyDatasource {
        export type RequestBody = /**
         * Request body for upserting a datasource when the journey and datasource IDs are known upfront (blueprint flows).
         * Provide either a compositeId (`journeyId:datasourceId`, both UUIDs) or both journeyId and id.
         * When compositeId is provided it takes precedence over journeyId and id.
         *
         */
        Components.Schemas.DatasourceUpsertRequest;
        namespace Responses {
            export type $200 = /**
             * An entity datasource of a journey: which entity schema to read (`source`), which attributes
             * to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
             * block references it by `id`.
             *
             * `search.fields` are the attributes a search query is matched against. The query itself is
             * supplied by the consuming block while the journey runs; a `search.query` sent here is not
             * stored. `group.by` groups the results by one attribute.
             *
             */
            Components.Schemas.Datasource;
            export interface $404 {
                /**
                 * example:
                 * datasource not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
}


export interface OperationMethods {
  /**
   * getJourneyDatasources - List the datasources of a journey
   * 
   * Returns the published datasources of a journey, the ones the running journey reads, most
   * recently updated first. A journey without datasources answers with an empty array.
   * 
   * Use it to find the `id` a journey block has to reference, or to check that an id a block
   * references exists. For one datasource use `getJourneyDatasourceById`; for the datasources
   * of a journey revision use `getJourneyDatasourceSet`.
   * 
   * The journey's own public token may read them too, without `notes`.
   * 
   */
  'getJourneyDatasources'(
    parameters?: Parameters<Paths.GetJourneyDatasources.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyDatasources.Responses.$200>
  /**
   * createOrUpdateJourneyDatasource - Create or replace a datasource of a journey
   * 
   * Creates a datasource for the journey in the path, or replaces an existing one. This is the
   * operation to use when a journey block needs a datasource that does not exist yet.
   * 
   * - Create: omit `id`. An id is generated and returned; reference it from the journey block.
   * - Replace: send the `id` of an existing datasource. The stored datasource is replaced as a
   *   whole, not merged: an optional property left out of the body (`notes`, `filters`,
   *   `filterMode`, `search`, `group`, `fetch`, `isIncludedInSubmission`) is removed. Read the
   *   datasource first and send it back complete with the change.
   * - An `id` that does not exist yet creates a datasource with that id.
   * 
   * The write goes to the published datasources, which the running journey reads, so it
   * applies to the published journey without a publish step; revision datasource sets are not
   * changed. Publishing a journey revision whose datasource set does not contain this
   * datasource removes it again (see `publishJourneyDatasources`).
   * 
   * The datasource is stored in the caller's organization. The API does not check that the
   * journey exists, that `source` and `fields` exist in the entity schema, or that the blocks
   * and context parameters named in filters exist in the journey. `name`, `source` and `fields`
   * are required; a body without them is answered with 400.
   * 
   * A `compositeId` in the body takes precedence over the `journeyId` in the path and over
   * `journeyId` and `id` in the body. When both ids are known upfront, `upsertJourneyDatasource`
   * takes them in the body alone.
   * 
   */
  'createOrUpdateJourneyDatasource'(
    parameters?: Parameters<Paths.CreateOrUpdateJourneyDatasource.PathParameters> | null,
    data?: Paths.CreateOrUpdateJourneyDatasource.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateOrUpdateJourneyDatasource.Responses.$200>
  /**
   * deleteJourneyDatasourceById - Delete a datasource of a journey
   * 
   * Deletes one published datasource of the journey. The datasource `id` goes in the JSON
   * request body, not in the path. Deleting an id that does not exist also answers with 200.
   * 
   * The journey is neither checked nor changed: blocks, prefill variables and filters that
   * still reference the id keep the reference, and this API answers with 404 for it from then
   * on. Remove those references from the journey as well; the Journey API reports a block
   * that references a missing datasource as a `DATASOURCE_NOT_FOUND` finding when the journey
   * is saved.
   * 
   * Revision datasource sets are not changed: publishing a journey revision whose set still
   * contains the datasource writes it back.
   * 
   */
  'deleteJourneyDatasourceById'(
    parameters?: Parameters<Paths.DeleteJourneyDatasourceById.PathParameters> | null,
    data?: Paths.DeleteJourneyDatasourceById.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteJourneyDatasourceById.Responses.$200>
  /**
   * getJourneyDatasourceById - Get one datasource of a journey
   * 
   * Returns one published datasource by `journeyId` and datasource `id`, both in the path.
   * Answers with 404 when the journey has no datasource with that id.
   * 
   * Use it to check the datasource a journey block references, or to read a datasource before
   * replacing it with `createOrUpdateJourneyDatasource`. `getJourneyDatasourceByCompositeId`
   * returns the same datasource from one `journeyId:datasourceId` value.
   * 
   */
  'getJourneyDatasourceById'(
    parameters?: Parameters<Paths.GetJourneyDatasourceById.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyDatasourceById.Responses.$200>
  /**
   * getDatasourceSchemas - Get the entity schemas a datasource reads
   * 
   * Returns the entity schema behind a datasource, so its results can be typed and labelled.
   * 
   * `root` is the schema of the datasource's `source`, reduced to the attributes the datasource
   * fetches (`fields`) or filters on; a datasource with empty `fields` fetches the whole entity
   * and gets every attribute. `relationSchemas` holds the schemas of the entities those
   * attributes relate to, keyed by slug; a related schema that does not exist is left out.
   * 
   * The datasource has to exist. To choose `source` and `fields` for a new datasource, read the
   * entity schema from the Entity API instead.
   * 
   * The journey's own public token may read them too.
   * 
   */
  'getDatasourceSchemas'(
    parameters?: Parameters<Paths.GetDatasourceSchemas.QueryParameters & Paths.GetDatasourceSchemas.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetDatasourceSchemas.Responses.$200>
  /**
   * getJourneyDatasourceSet - Get the datasource set of a journey revision
   * 
   * Get the datasource set of a journey revision: the datasources that revision uses, which
   * can differ from the published datasources `getJourneyDatasources` returns. Use it to read
   * the datasources of a revision that is not the published one.
   * 
   * The journey API decides which revisions
   * the caller may read: a journey or portal token reaches a revision that has been published
   * at least once, an unpublished revision needs the journey's edit permission.
   * The journey's own public token reads the set without `notes`.
   * A revision without a datasource set (e.g. a journey created through Configuration Hub,
   * a Blueprint or the API) uses the published datasources, which are returned instead,
   * the same rule the publish applies.
   * 
   */
  'getJourneyDatasourceSet'(
    parameters?: Parameters<Paths.GetJourneyDatasourceSet.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyDatasourceSet.Responses.$200>
  /**
   * putJourneyDatasourceSet - Write the datasource set of a journey revision
   * 
   * Write the datasource set of a journey revision: every entity datasource the journey
   * had when the revision was saved. Replaces any set already stored under that revision.
   * An empty array is a valid set. The published datasources are not affected.
   * 
   * Use it together with saving a journey revision in the Journey API, under the same
   * `revision_id`, so the revision can later be read and published with the datasources it was
   * saved with. To add or change one datasource of the live journey use
   * `createOrUpdateJourneyDatasource` instead.
   * 
   * The set is replaced as a whole: a datasource of the stored set that is missing from the
   * body is removed from the set, and each datasource in the body replaces the stored one
   * with the same `id`. A datasource sent without `id` gets a generated one. The API does not
   * check that the revision exists. One request can write and remove at most 100 rows in total
   * (the datasources of the set, one marker row, and the stored datasources it removes); a
   * larger change is answered with 400.
   * 
   */
  'putJourneyDatasourceSet'(
    parameters?: Parameters<Paths.PutJourneyDatasourceSet.PathParameters> | null,
    data?: Paths.PutJourneyDatasourceSet.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PutJourneyDatasourceSet.Responses.$200>
  /**
   * publishJourneyDatasources - Publish the datasource set of a journey revision
   * 
   * Make a revision's datasource set the published datasources of the journey, the ones
   * the runtime reads. Published datasources not in the set are removed. A revision without
   * a datasource set leaves the published datasources unchanged. Idempotent.
   * 
   * This is the datasource part of publishing a journey revision; it does not publish the
   * journey configuration. Publishing a revision in the Journey API (`publishJourneyRevision`)
   * copies the revision's datasource set onto the published datasources as part of that
   * publish. To change one datasource of the live journey use
   * `createOrUpdateJourneyDatasource` instead.
   * 
   * All published datasources of the journey are replaced in one step, including those written
   * directly with `createOrUpdateJourneyDatasource`: a published datasource with the same `id`
   * as one in the set is overwritten by it, every other one is deleted. `applied` in the
   * response says whether that happened, `datasource_ids` lists the published datasources
   * afterwards. The API does not check that the revision exists.
   * 
   */
  'publishJourneyDatasources'(
    parameters?: Parameters<Paths.PublishJourneyDatasources.PathParameters> | null,
    data?: Paths.PublishJourneyDatasources.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishJourneyDatasources.Responses.$200>
  /**
   * upsertJourneyDatasource - Create or replace a datasource with a known id
   * 
   * Create or update a datasource by providing a compositeId (`journeyId:datasourceId`, both UUIDs),
   * or both journeyId and id in the request body. When compositeId is provided it takes precedence.
   * Intended for blueprint flows where the journey and datasource IDs are known upfront.
   * 
   * It writes the same published datasource as `createOrUpdateJourneyDatasource` with the same
   * rules: the stored datasource is replaced as a whole, optional properties left out of the
   * body are removed, and the change needs no publish step. The difference is the identity: it is
   * taken from the body only and never generated, and a body with neither `compositeId` nor
   * both `journeyId` and `id` is answered with 400. To create a datasource with a new id use
   * `createOrUpdateJourneyDatasource`.
   * 
   */
  'upsertJourneyDatasource'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.UpsertJourneyDatasource.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpsertJourneyDatasource.Responses.$200>
  /**
   * getJourneyDatasourceByCompositeId - Get one datasource by its composite id
   * 
   * Get a single datasource using a composite identifier (`journeyId:datasourceId`) in the path.
   * Intended for blueprint flows where the journey and datasource IDs are known upfront.
   * 
   * Returns the same published datasource as `getJourneyDatasourceById`, which takes the two
   * ids as separate path parameters. Answers with 404 when the datasource does not exist and
   * with 400 when the value is not two parts separated by `:`.
   * 
   */
  'getJourneyDatasourceByCompositeId'(
    parameters?: Parameters<Paths.GetJourneyDatasourceByCompositeId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyDatasourceByCompositeId.Responses.$200>
  /**
   * searchJourneyEntities - searchJourneyEntities
   * 
   * Search all entities of a journey
   */
  'searchJourneyEntities'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SearchJourneyEntities.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SearchJourneyEntities.Responses.$200>
  /**
   * getExternalProviders - getExternalProviders
   * 
   * Search external "previous provider" (BDEW) suppliers for a journey choice block. Proxies svc-integration-previous-provider-api v2. Supports power (`electricity`) and gas (`gas`).
   * 
   */
  'getExternalProviders'(
    parameters?: Parameters<Paths.GetExternalProviders.QueryParameters & Paths.GetExternalProviders.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetExternalProviders.Responses.$200>
}

export interface PathsDictionary {
  ['/v1/journey/{journeyId}/datasources']: {
    /**
     * getJourneyDatasources - List the datasources of a journey
     * 
     * Returns the published datasources of a journey, the ones the running journey reads, most
     * recently updated first. A journey without datasources answers with an empty array.
     * 
     * Use it to find the `id` a journey block has to reference, or to check that an id a block
     * references exists. For one datasource use `getJourneyDatasourceById`; for the datasources
     * of a journey revision use `getJourneyDatasourceSet`.
     * 
     * The journey's own public token may read them too, without `notes`.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyDatasources.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyDatasources.Responses.$200>
    /**
     * createOrUpdateJourneyDatasource - Create or replace a datasource of a journey
     * 
     * Creates a datasource for the journey in the path, or replaces an existing one. This is the
     * operation to use when a journey block needs a datasource that does not exist yet.
     * 
     * - Create: omit `id`. An id is generated and returned; reference it from the journey block.
     * - Replace: send the `id` of an existing datasource. The stored datasource is replaced as a
     *   whole, not merged: an optional property left out of the body (`notes`, `filters`,
     *   `filterMode`, `search`, `group`, `fetch`, `isIncludedInSubmission`) is removed. Read the
     *   datasource first and send it back complete with the change.
     * - An `id` that does not exist yet creates a datasource with that id.
     * 
     * The write goes to the published datasources, which the running journey reads, so it
     * applies to the published journey without a publish step; revision datasource sets are not
     * changed. Publishing a journey revision whose datasource set does not contain this
     * datasource removes it again (see `publishJourneyDatasources`).
     * 
     * The datasource is stored in the caller's organization. The API does not check that the
     * journey exists, that `source` and `fields` exist in the entity schema, or that the blocks
     * and context parameters named in filters exist in the journey. `name`, `source` and `fields`
     * are required; a body without them is answered with 400.
     * 
     * A `compositeId` in the body takes precedence over the `journeyId` in the path and over
     * `journeyId` and `id` in the body. When both ids are known upfront, `upsertJourneyDatasource`
     * takes them in the body alone.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CreateOrUpdateJourneyDatasource.PathParameters> | null,
      data?: Paths.CreateOrUpdateJourneyDatasource.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateOrUpdateJourneyDatasource.Responses.$200>
    /**
     * deleteJourneyDatasourceById - Delete a datasource of a journey
     * 
     * Deletes one published datasource of the journey. The datasource `id` goes in the JSON
     * request body, not in the path. Deleting an id that does not exist also answers with 200.
     * 
     * The journey is neither checked nor changed: blocks, prefill variables and filters that
     * still reference the id keep the reference, and this API answers with 404 for it from then
     * on. Remove those references from the journey as well; the Journey API reports a block
     * that references a missing datasource as a `DATASOURCE_NOT_FOUND` finding when the journey
     * is saved.
     * 
     * Revision datasource sets are not changed: publishing a journey revision whose set still
     * contains the datasource writes it back.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteJourneyDatasourceById.PathParameters> | null,
      data?: Paths.DeleteJourneyDatasourceById.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteJourneyDatasourceById.Responses.$200>
  }
  ['/v1/journey/{journeyId}/datasources/{datasourceId}']: {
    /**
     * getJourneyDatasourceById - Get one datasource of a journey
     * 
     * Returns one published datasource by `journeyId` and datasource `id`, both in the path.
     * Answers with 404 when the journey has no datasource with that id.
     * 
     * Use it to check the datasource a journey block references, or to read a datasource before
     * replacing it with `createOrUpdateJourneyDatasource`. `getJourneyDatasourceByCompositeId`
     * returns the same datasource from one `journeyId:datasourceId` value.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyDatasourceById.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyDatasourceById.Responses.$200>
  }
  ['/v1/journey/{journeyId}/datasources/{datasourceId}/schemas']: {
    /**
     * getDatasourceSchemas - Get the entity schemas a datasource reads
     * 
     * Returns the entity schema behind a datasource, so its results can be typed and labelled.
     * 
     * `root` is the schema of the datasource's `source`, reduced to the attributes the datasource
     * fetches (`fields`) or filters on; a datasource with empty `fields` fetches the whole entity
     * and gets every attribute. `relationSchemas` holds the schemas of the entities those
     * attributes relate to, keyed by slug; a related schema that does not exist is left out.
     * 
     * The datasource has to exist. To choose `source` and `fields` for a new datasource, read the
     * entity schema from the Entity API instead.
     * 
     * The journey's own public token may read them too.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetDatasourceSchemas.QueryParameters & Paths.GetDatasourceSchemas.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetDatasourceSchemas.Responses.$200>
  }
  ['/v1/journey/{journeyId}/datasources/revisions/{revision_id}']: {
    /**
     * putJourneyDatasourceSet - Write the datasource set of a journey revision
     * 
     * Write the datasource set of a journey revision: every entity datasource the journey
     * had when the revision was saved. Replaces any set already stored under that revision.
     * An empty array is a valid set. The published datasources are not affected.
     * 
     * Use it together with saving a journey revision in the Journey API, under the same
     * `revision_id`, so the revision can later be read and published with the datasources it was
     * saved with. To add or change one datasource of the live journey use
     * `createOrUpdateJourneyDatasource` instead.
     * 
     * The set is replaced as a whole: a datasource of the stored set that is missing from the
     * body is removed from the set, and each datasource in the body replaces the stored one
     * with the same `id`. A datasource sent without `id` gets a generated one. The API does not
     * check that the revision exists. One request can write and remove at most 100 rows in total
     * (the datasources of the set, one marker row, and the stored datasources it removes); a
     * larger change is answered with 400.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.PutJourneyDatasourceSet.PathParameters> | null,
      data?: Paths.PutJourneyDatasourceSet.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PutJourneyDatasourceSet.Responses.$200>
    /**
     * getJourneyDatasourceSet - Get the datasource set of a journey revision
     * 
     * Get the datasource set of a journey revision: the datasources that revision uses, which
     * can differ from the published datasources `getJourneyDatasources` returns. Use it to read
     * the datasources of a revision that is not the published one.
     * 
     * The journey API decides which revisions
     * the caller may read: a journey or portal token reaches a revision that has been published
     * at least once, an unpublished revision needs the journey's edit permission.
     * The journey's own public token reads the set without `notes`.
     * A revision without a datasource set (e.g. a journey created through Configuration Hub,
     * a Blueprint or the API) uses the published datasources, which are returned instead,
     * the same rule the publish applies.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyDatasourceSet.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyDatasourceSet.Responses.$200>
  }
  ['/v1/journey/{journeyId}/datasources/publish']: {
    /**
     * publishJourneyDatasources - Publish the datasource set of a journey revision
     * 
     * Make a revision's datasource set the published datasources of the journey, the ones
     * the runtime reads. Published datasources not in the set are removed. A revision without
     * a datasource set leaves the published datasources unchanged. Idempotent.
     * 
     * This is the datasource part of publishing a journey revision; it does not publish the
     * journey configuration. Publishing a revision in the Journey API (`publishJourneyRevision`)
     * copies the revision's datasource set onto the published datasources as part of that
     * publish. To change one datasource of the live journey use
     * `createOrUpdateJourneyDatasource` instead.
     * 
     * All published datasources of the journey are replaced in one step, including those written
     * directly with `createOrUpdateJourneyDatasource`: a published datasource with the same `id`
     * as one in the set is overwritten by it, every other one is deleted. `applied` in the
     * response says whether that happened, `datasource_ids` lists the published datasources
     * afterwards. The API does not check that the revision exists.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.PublishJourneyDatasources.PathParameters> | null,
      data?: Paths.PublishJourneyDatasources.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishJourneyDatasources.Responses.$200>
  }
  ['/v1/journey/datasource']: {
    /**
     * upsertJourneyDatasource - Create or replace a datasource with a known id
     * 
     * Create or update a datasource by providing a compositeId (`journeyId:datasourceId`, both UUIDs),
     * or both journeyId and id in the request body. When compositeId is provided it takes precedence.
     * Intended for blueprint flows where the journey and datasource IDs are known upfront.
     * 
     * It writes the same published datasource as `createOrUpdateJourneyDatasource` with the same
     * rules: the stored datasource is replaced as a whole, optional properties left out of the
     * body are removed, and the change needs no publish step. The difference is the identity: it is
     * taken from the body only and never generated, and a body with neither `compositeId` nor
     * both `journeyId` and `id` is answered with 400. To create a datasource with a new id use
     * `createOrUpdateJourneyDatasource`.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.UpsertJourneyDatasource.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpsertJourneyDatasource.Responses.$200>
  }
  ['/v1/journey/datasources/{compositeId}']: {
    /**
     * getJourneyDatasourceByCompositeId - Get one datasource by its composite id
     * 
     * Get a single datasource using a composite identifier (`journeyId:datasourceId`) in the path.
     * Intended for blueprint flows where the journey and datasource IDs are known upfront.
     * 
     * Returns the same published datasource as `getJourneyDatasourceById`, which takes the two
     * ids as separate path parameters. Answers with 404 when the datasource does not exist and
     * with 400 when the value is not two parts separated by `:`.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyDatasourceByCompositeId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyDatasourceByCompositeId.Responses.$200>
  }
  ['/v1/journey/entity:search']: {
    /**
     * searchJourneyEntities - searchJourneyEntities
     * 
     * Search all entities of a journey
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SearchJourneyEntities.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SearchJourneyEntities.Responses.$200>
  }
  ['/v1/journey/external-providers/{connector}']: {
    /**
     * getExternalProviders - getExternalProviders
     * 
     * Search external "previous provider" (BDEW) suppliers for a journey choice block. Proxies svc-integration-previous-provider-api v2. Supports power (`electricity`) and gas (`gas`).
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetExternalProviders.QueryParameters & Paths.GetExternalProviders.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetExternalProviders.Responses.$200>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type Attribute = Components.Schemas.Attribute;
export type BaseEntity = Components.Schemas.BaseEntity;
export type BlockValue = Components.Schemas.BlockValue;
export type ClassicDatasourceFilter = Components.Schemas.ClassicDatasourceFilter;
export type ConstantValue = Components.Schemas.ConstantValue;
export type ContextValue = Components.Schemas.ContextValue;
export type Datasource = Components.Schemas.Datasource;
export type DatasourceFetch = Components.Schemas.DatasourceFetch;
export type DatasourceFilter = Components.Schemas.DatasourceFilter;
export type DatasourceFilterMode = Components.Schemas.DatasourceFilterMode;
export type DatasourceSchema = Components.Schemas.DatasourceSchema;
export type DatasourceSet = Components.Schemas.DatasourceSet;
export type DatasourceSetRequest = Components.Schemas.DatasourceSetRequest;
export type DatasourceSetWriteResponse = Components.Schemas.DatasourceSetWriteResponse;
export type DatasourceUpsertRequest = Components.Schemas.DatasourceUpsertRequest;
export type DatasourcesPublishRequest = Components.Schemas.DatasourcesPublishRequest;
export type DatasourcesPublishResponse = Components.Schemas.DatasourcesPublishResponse;
export type Entity = Components.Schemas.Entity;
export type EntityId = Components.Schemas.EntityId;
export type EntityItem = Components.Schemas.EntityItem;
export type EntityResponseGroupedWithHits = Components.Schemas.EntityResponseGroupedWithHits;
export type EntityResponseWithHits = Components.Schemas.EntityResponseWithHits;
export type EntitySearchParams = Components.Schemas.EntitySearchParams;
export type EntitySlug = Components.Schemas.EntitySlug;
export type EntityTemplates = Components.Schemas.EntityTemplates;
export type ExternalProvidersResponse = Components.Schemas.ExternalProvidersResponse;
export type FilterCondition = Components.Schemas.FilterCondition;
export type FilterOperator = Components.Schemas.FilterOperator;
export type Filters = Components.Schemas.Filters;
export type GroupParams = Components.Schemas.GroupParams;
export type JourneyContextUsage = Components.Schemas.JourneyContextUsage;
export type JourneyContextUsagesRequest = Components.Schemas.JourneyContextUsagesRequest;
export type JourneyContextUsagesResponse = Components.Schemas.JourneyContextUsagesResponse;
export type RevisionId = Components.Schemas.RevisionId;
export type SchemaDefinition = Components.Schemas.SchemaDefinition;
export type SearchParams = Components.Schemas.SearchParams;
export type TargetDatasourceFilter = Components.Schemas.TargetDatasourceFilter;
export type VariableValue = Components.Schemas.VariableValue;
