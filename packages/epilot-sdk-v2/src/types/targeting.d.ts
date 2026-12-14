/* Auto-copied from targeting-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Parameters {
        export type CampaignIdPathParam = /**
         * example:
         * b8c01433-5556-4e2b-aad4-6f5348d1df84
         */
        Schemas.BaseUUID /* uuid */;
        export type RecipientIdPathParam = /**
         * example:
         * b8c01433-5556-4e2b-aad4-6f5348d1df84
         */
        Schemas.BaseUUID /* uuid */;
    }
    export interface PathParameters {
        CampaignIdPathParam?: Parameters.CampaignIdPathParam;
        RecipientIdPathParam?: Parameters.RecipientIdPathParam;
    }
    namespace Responses {
        export type CampaignPortalsResponse = {
            portal: {
                /**
                 * The origin of the portal
                 */
                origin?: string;
                /**
                 * The domain of the portal
                 */
                domain?: string;
                /**
                 * The name of the portal
                 */
                name?: string;
            };
            widgets: {
                /**
                 * The ID of the widget
                 */
                id: string;
                headline?: {
                    /**
                     * The headline in English
                     */
                    en?: string;
                    /**
                     * The headline in German
                     */
                    de?: string;
                };
            }[];
        }[];
        export interface CampaignResponse {
            campaign?: Schemas.Campaign;
        }
        export interface CampaignsSummaryResponse {
            results: Schemas.CampaignSummary[];
        }
        export type ClientErrorResponse = /**
         * Describes the structure of a client error response, which can be one of several types:
         * 1. `MessageError`: Contains a 'message' field for general descriptive errors.
         * 2. `CodeError`: Contains a 'code' field for specific, machine-readable error codes.
         * 3. `StatusedError`: Contains 'error' and 'status' fields.
         * The HTTP status code of the response itself (e.g., 400, 404, 409) will always indicate the overall error category.
         *
         */
        Schemas.ClientError;
        export interface DiscoverCampaignsResponse {
            /**
             * Number of matching NBAs. Counts `results` only — dismissed ones are excluded.
             */
            hits: number;
            /**
             * Matching NBAs, sorted by priority (desc); one entry per campaign.
             */
            results: /* One discovered Next Best Action, plus this entity's interaction state for it. */ Schemas.DiscoverResult[];
            /**
             * NBAs this entity has dismissed that would otherwise be in `results` — same shape,
             * also priority-sorted. Returned so the client can show the agent what it hid and
             * offer to restore it, without a second round-trip.
             *
             * Only currently-relevant dismissals appear: each one is matched against its
             * campaign's target exactly like a visible NBA, so a dismissal is dropped once the
             * campaign ends or the entity stops matching. Capped, so this is not a complete
             * dismissal history.
             *
             */
            dismissed: /* One discovered Next Best Action, plus this entity's interaction state for it. */ Schemas.DiscoverResult[];
        }
        export interface EmailStatsResponse {
            /**
             * Recipients with a recorded email status (the KPI denominator).
             */
            total_emailed: number;
            /**
             * Recipients still at email_status `sent` with no open or click recorded.
             */
            sent: number;
            /**
             * Recipients whose SES Delivery event was recorded, plus recipients still at
             * email_status `sent` that opened or clicked (engagement proves delivery).
             *
             */
            delivered: number;
            bounced: number;
            /**
             * Bounces classified permanent (bounced_hard + bounced_soft = bounced).
             */
            bounced_hard: number;
            /**
             * Bounces classified transient.
             */
            bounced_soft: number;
            complained: number;
            failed: number;
            /**
             * Recipients who opted out of email marketing.
             */
            unsubscribed: number;
            /**
             * Unique recipients with at least one open or click (only where tracking is on). A
             * click counts as an open even when no open was recorded.
             *
             */
            opened: number;
            /**
             * Unique recipients with at least one link click (only where click tracking is on).
             */
            clicked: number;
            /**
             * Total opens across all recipients.
             */
            total_opens: number;
            /**
             * Total link clicks across all recipients.
             */
            total_clicks: number;
        }
        export interface GetTargetQueriesResponse {
            /**
             * List of target query results.
             */
            results: Schemas.TargetQueryResult[];
        }
        export type JobStatusResponse = Schemas.JobStatus;
        export interface MatchCampaignsResponse {
            /**
             * Number of matching campaigns.
             */
            hits?: number;
            /**
             * List of matching campaigns.
             */
            results?: {
                campaign: Schemas.Campaign;
            }[];
        }
        export interface MatchTargetsResponse {
            /**
             * Number of matching targets.
             */
            hits?: number;
            /**
             * List of matching targets.
             */
            results?: {
                target: Schemas.Target;
            }[];
        }
        export type RecipientResponse = Schemas.Recipient;
        export interface RecipientsResponse {
            results?: Schemas.Recipient[];
            /**
             * Cursor for next page of results
             */
            next?: string | null;
            /**
             * Total number of recipients
             */
            total?: number;
        }
        export interface RetriggerAutomationsResponse {
            /**
             * A confirmation message indicating the request was received and processed
             */
            message: string;
            /**
             * List of retriggering results
             */
            results: Schemas.RetriggerAutomationsResult[];
        }
        export type ServerErrorResponse = Schemas.ServerError;
        export type SetupCampaignResponse = Schemas.SetupTariffChangeCampaignResponse;
    }
    namespace Schemas {
        export interface AutomationRecipientPayload {
            automation_status: AutomationStatus;
            automation_execution_id: string;
        }
        export type AutomationStatus = "pending" | "in_progress" | "success" | "failed" | "cancelled";
        /**
         * Access control list (ACL) for an entity. Defines sharing access to external orgs or users.
         */
        export interface BaseEntityAcl {
            [name: string]: any;
            view?: string[];
            edit?: string[];
            delete?: string[];
        }
        /**
         * The user / organization owning this entity.
         *
         * Note: Owner implicitly has access to the entity regardless of ACLs.
         *
         */
        export interface BaseEntityOwner {
            /**
             * example:
             * 123
             */
            org_id: string;
            /**
             * example:
             * 123
             */
            user_id?: string;
        }
        export interface BaseError {
            /**
             * example:
             * 404
             */
            status: number;
            /**
             * example:
             * Entity not found
             */
            message: string;
        }
        /**
         * example:
         * xHcOoJCa07eysJ1GaQeSb
         */
        export type BaseNanoID = string;
        export interface BaseRecipientPayload {
            entity_id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            entity_schema: string;
        }
        export interface BaseRelation {
            $relation?: {
                entity_id?: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
                _tags?: BaseTags;
            }[];
        }
        export interface BaseSystemFields {
            _id?: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            /**
             * Organization Id the entity belongs to
             */
            _org?: string;
            _owners?: /**
             * The user / organization owning this entity.
             *
             * Note: Owner implicitly has access to the entity regardless of ACLs.
             *
             */
            BaseEntityOwner[];
            _schema?: string;
            _title?: string;
            _tags?: BaseTags;
            _created_at?: string; // date-time
            _updated_at?: string; // date-time
            _acl?: /* Access control list (ACL) for an entity. Defines sharing access to external orgs or users. */ BaseEntityAcl;
        }
        export interface BaseSystemFieldsRequired {
        }
        export interface BaseSystemId {
            _id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
        }
        export type BaseTags = string[] | null;
        /**
         * example:
         * b8c01433-5556-4e2b-aad4-6f5348d1df84
         */
        export type BaseUUID = string; // uuid
        /**
         * The status of the automation job
         */
        export type BulkJobStatus = "queued" | "processing" | "finished" | "failed" | "cancelled" | "send_report";
        export interface Campaign {
            _id?: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            /**
             * Organization Id the entity belongs to
             */
            _org?: string;
            _owners?: /**
             * The user / organization owning this entity.
             *
             * Note: Owner implicitly has access to the entity regardless of ACLs.
             *
             */
            BaseEntityOwner[];
            _schema?: string;
            _title?: string;
            _tags?: BaseTags;
            _created_at?: string; // date-time
            _updated_at?: string; // date-time
            _acl?: /* Access control list (ACL) for an entity. Defines sharing access to external orgs or users. */ BaseEntityAcl;
            name?: string;
            goal?: string;
            status?: /**
             * Lifecycle status of a campaign.
             *
             * - `draft`: not launched yet.
             * - `scheduled`: launched with a `start_date` still in the future. It collects no recipients and
             *   appears through no delivery method until it starts on its own at `start_date`.
             * - `activating`: launching; recipients are being collected.
             * - `active`: running.
             * - `inactive`: stopped, by hand or on its own at `end_date`.
             *
             */
            CampaignStatus;
            /**
             * When the campaign starts. Optional: if set to a future time when the campaign is launched,
             * the campaign is `scheduled` and starts on its own at this time. Otherwise it is set to the
             * time the campaign is launched.
             *
             */
            start_date?: string; // date-time
            /**
             * When the campaign ends. Optional: if set, the running campaign stops on its own at this
             * time. Otherwise it is set to the time the campaign is stopped by hand.
             *
             */
            end_date?: string; // date-time
            flow_id?: string;
            job_id?: string;
            target?: BaseRelation;
            product_recommendations?: BaseRelation;
            type?: /* Use case of a campaign. Set by campaign setup. */ CampaignType;
            /**
             * Marketing campaign: its recipients are limited to the contacts whose consent of
             * `consent_definition_id` is `active`, at launch, at a scheduled start and at every automatic
             * recipient update. The target is not changed, and portal blocks and Next Best Actions still
             * match the whole target. Contact targets only. Off or missing: not a marketing campaign.
             *
             */
            marketing?: boolean | null;
            /**
             * ID of the consent definition (the `consent` entity) a marketing campaign is filtered by.
             * Only read when `marketing` is on.
             *
             */
            consent_definition_id?: string | null;
        }
        /**
         * Number of the job's automation executions in total and per execution status
         * (e.g. `success`, `failed`, `in_progress`, `pending`). Statuses without executions may be left out.
         *
         * example:
         * {
         *   "total": 4820,
         *   "success": 3046,
         *   "failed": 14,
         *   "in_progress": 10
         * }
         */
        export interface CampaignJobExecutionStats {
            [name: string]: number;
            total: number;
        }
        export interface CampaignJobSummary {
            job_id: string;
            status: /* The status of the automation job */ BulkJobStatus;
            execution_stats: /**
             * Number of the job's automation executions in total and per execution status
             * (e.g. `success`, `failed`, `in_progress`, `pending`). Statuses without executions may be left out.
             *
             * example:
             * {
             *   "total": 4820,
             *   "success": 3046,
             *   "failed": 14,
             *   "in_progress": 10
             * }
             */
            CampaignJobExecutionStats;
            /**
             * Error that moved the job into the `failed` status.
             */
            last_error?: string;
            /**
             * Entity ID of the job's report file.
             */
            report_file_entity_id?: string;
        }
        /**
         * Lifecycle status of a campaign.
         *
         * - `draft`: not launched yet.
         * - `scheduled`: launched with a `start_date` still in the future. It collects no recipients and
         *   appears through no delivery method until it starts on its own at `start_date`.
         * - `activating`: launching; recipients are being collected.
         * - `active`: running.
         * - `inactive`: stopped, by hand or on its own at `end_date`.
         *
         */
        export type CampaignStatus = "draft" | "scheduled" | "activating" | "active" | "inactive";
        export interface CampaignSummary {
            campaign_id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            /**
             * The campaign's automation job. `null` when it has none or it could not be loaded.
             */
            job: {
                job_id: string;
                status: /* The status of the automation job */ BulkJobStatus;
                execution_stats: /**
                 * Number of the job's automation executions in total and per execution status
                 * (e.g. `success`, `failed`, `in_progress`, `pending`). Statuses without executions may be left out.
                 *
                 * example:
                 * {
                 *   "total": 4820,
                 *   "success": 3046,
                 *   "failed": 14,
                 *   "in_progress": 10
                 * }
                 */
                CampaignJobExecutionStats;
                /**
                 * Error that moved the job into the `failed` status.
                 */
                last_error?: string;
                /**
                 * Entity ID of the job's report file.
                 */
                report_file_entity_id?: string;
            } | null;
            /**
             * Number of portal page blocks showing the campaign, across all portals of the organization.
             * `null` when the portal configurations could not be loaded.
             *
             * example:
             * 3
             */
            portal_blocks: number | null;
            /**
             * Number of portals with at least one block showing the campaign.
             * `null` when the portal configurations could not be loaded.
             *
             * example:
             * 2
             */
            portals: number | null;
        }
        /**
         * Use case of a campaign. Set by campaign setup.
         */
        export type CampaignType = "tariff_change";
        export interface CampaignsSummaryRequest {
            /**
             * IDs of the campaigns to summarize.
             */
            campaign_ids: [
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?
            ];
        }
        /**
         * Describes the structure of a client error response, which can be one of several types:
         * 1. `MessageError`: Contains a 'message' field for general descriptive errors.
         * 2. `CodeError`: Contains a 'code' field for specific, machine-readable error codes.
         * 3. `StatusedError`: Contains 'error' and 'status' fields.
         * The HTTP status code of the response itself (e.g., 400, 404, 409) will always indicate the overall error category.
         *
         */
        export type ClientError = /**
         * Describes the structure of a client error response, which can be one of several types:
         * 1. `MessageError`: Contains a 'message' field for general descriptive errors.
         * 2. `CodeError`: Contains a 'code' field for specific, machine-readable error codes.
         * 3. `StatusedError`: Contains 'error' and 'status' fields.
         * The HTTP status code of the response itself (e.g., 400, 404, 409) will always indicate the overall error category.
         *
         */
        {
            /**
             * A descriptive error message.
             * example:
             * The provided input was invalid.
             */
            message: string;
        } | {
            /**
             * A specific machine-readable error code indicating a known error condition.
             * example:
             * CAMPAIGN_NOT_FOUND
             */
            code: "CAMPAIGN_NOT_FOUND" | "CAMPAIGN_HAS_NO_TARGET" | "CAMPAIGN_HAS_NO_DELIVERY_METHOD" | "INVALID_NEXT_BEST_ACTION" | "CAMPAIGN_HAS_JOB_IN_PROGRESS" | "CAMPAIGN_HAS_UNEXPECTED_STATUS" | "JOB_TOKEN_MISSING" | "TARGET_WITHOUT_FILTERS" | "MARKETING_CAMPAIGN_WITHOUT_CONSENT" | "MARKETING_CAMPAIGN_TARGET_NOT_CONTACT" | "CONSENT_DEFINITION_NOT_PUBLISHED";
        } | {
            /**
             * A descriptive error message.
             * example:
             * An unexpected error occurred during processing.
             */
            error: string;
            /**
             * An explicit status code in the body, often mirroring the HTTP status but provided for programmatic access.
             * example:
             * 400
             */
            status: number;
        };
        export type CreateRecipientPayload = {
            entity_id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            entity_schema: string;
            automation_status: AutomationStatus;
            automation_execution_id: string;
        } | {
            entity_id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            entity_schema: string;
            portal_status: PortalStatus;
            portal_state?: {
                [name: string]: any;
            };
        } | {
            entity_id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            entity_schema: string;
            automation_status: AutomationStatus;
            automation_execution_id: string;
            portal_status: PortalStatus;
            portal_state?: {
                [name: string]: any;
            };
        };
        export interface DiscoverCampaignsParams {
            entity_id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            /**
             * The schema slug of the entity (e.g. "contact" or "account").
             */
            entity_schema: string;
        }
        /**
         * One discovered Next Best Action, plus this entity's interaction state for it.
         */
        export interface DiscoverResult {
            campaign_id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            nba: /**
             * A Next Best Action configured on a campaign's Entity-UI channel.
             * This is the canonical NBA contract shared by discovery (this API), authoring, and rendering.
             * NBA content is single-language in v1; text fields may contain `{{placeholders}}` resolved at render time.
             *
             */
            NextBestAction;
            /**
             * The recipient's current Entity-UI status for this campaign, present only when a
             * recipient record already exists (i.e. the entity has previously seen, clicked or
             * dismissed this NBA). Absent when the entity has not yet interacted with it.
             *
             * In `results` this is only ever `seen` or `clicked`; in `dismissed` it is always
             * `dismissed`. Lets the client skip a redundant `seen` call for NBAs already seen.
             *
             */
            status?: "seen" | "dismissed" | "clicked";
            /**
             * When `status` was last written. Present whenever `status` is. Lets the client show how
             * long ago an NBA was dismissed.
             *
             */
            status_updated_at?: string; // date-time
        }
        /**
         * SES bounce classification: `permanent` (hard) or `transient` (soft).
         */
        export type EmailBounceType = "permanent" | "transient";
        /**
         * Engagement filter for listing a campaign's recipients, independent of the stored
         * `email_status`.
         * - `opened`: at least one open or one click (a click proves the email was opened even when
         *   the tracking pixel was blocked).
         * - `clicked`: at least one link click.
         * - `unsubscribed`: the recipient opted out of email marketing.
         *
         */
        export type EmailEngagement = "opened" | "clicked" | "unsubscribed";
        /**
         * Delivery status of the email a campaign's automation sends to a recipient. Set to `sent`
         * once the automation hands the email off, then updated asynchronously as SES notifications
         * arrive (`bounced` / `complained`; an SES Reject maps to `bounced`). `failed` is a send-time
         * failure (the automation execution could not send at all), distinct from an asynchronous
         * bounce. `delivered` is reserved for when Delivery events are published.
         *
         */
        export type EmailStatus = "sent" | "delivered" | "bounced" | "complained" | "failed";
        /**
         * Lifecycle status of a Next Best Action on the Entity-UI channel. Unlike the portal
         * channel there is no `sent` state: an NBA recipient is born at `seen`, the moment the
         * action is first rendered to an agent.
         *
         */
        export type EntityUiStatus = "seen" | "dismissed" | "clicked";
        export interface ExecutionSummaryItem {
            execution_id?: string;
            execution_status?: string;
        }
        export interface GetTargetQueriesParams {
            /**
             * List of target IDs to transform into queries.
             * example:
             * [
             *   "b8c01433-5556-4e2b-aad4-6f5348d1df84"
             * ]
             */
            target_ids: [
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */,
                .../**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */[]
            ];
        }
        export interface JobStatus {
            status?: /* The status of the automation job */ BulkJobStatus;
            execution_summary?: ExecutionSummaryItem[];
        }
        export interface MatchCampaignParams {
            /**
             * List of entities (e.g. Contacts or Contracts) that should be part of the campaign target.
             */
            entity_refs: {
                entity_id: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
                entity_schema: string;
            }[];
            /**
             * List of campaign IDs to check.
             * example:
             * [
             *   "b8c01433-5556-4e2b-aad4-6f5348d1df84"
             * ]
             */
            campaign_ids: [
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?
            ];
        }
        export interface MatchTargetParams {
            /**
             * List of entities (e.g. Contacts or Contracts) that should be part of the targets.
             */
            entity_refs: {
                entity_id: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
                entity_schema: string;
            }[];
            /**
             * List of target IDs to check.
             * example:
             * [
             *   "b8c01433-5556-4e2b-aad4-6f5348d1df84"
             * ]
             */
            target_ids: [
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?,
                /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */?
            ];
        }
        /**
         * A Next Best Action configured on a campaign's Entity-UI channel.
         * This is the canonical NBA contract shared by discovery (this API), authoring, and rendering.
         * NBA content is single-language in v1; text fields may contain `{{placeholders}}` resolved at render time.
         *
         */
        export interface NextBestAction {
            /**
             * Light category label shown above the title. Free-form text.
             */
            category?: string;
            /**
             * Curated icon for the NBA.
             */
            icon?: {
                /**
                 * Icon name from "@epilot360/icons".
                 */
                name: string;
                /**
                 * Optional icon color.
                 */
                color?: string;
            };
            /**
             * Bold action title. Required. Supports `{{placeholders}}`.
             */
            title: string;
            /**
             * Optional description. Supports `{{placeholders}}` (incl. relative dates).
             */
            body?: string;
            /**
             * Display priority. NBAs are shown highest-priority first.
             */
            priority?: "low" | "medium" | "high";
            /**
             * Whether the agent can dismiss the NBA.
             */
            is_dismissable?: boolean;
            /**
             * The NBA's single call-to-action.
             */
            cta: {
                type: "journey" | "workflow" | "flow";
                /**
                 * Journey id, workflow definition id, or flow template id, depending on `type`.
                 */
                target: string;
                /**
                 * Journey context parameters (journey CTA only). Maps the journey's declared
                 * context parameters so the journey knows which entity it is about. Discovery
                 * returns them verbatim; they are passed to the journey when it launches.
                 *
                 */
                context_params?: {
                    key: string;
                    value: string;
                }[];
            };
        }
        export interface PortalRecipientPayload {
            portal_status: PortalStatus;
            portal_state?: {
                [name: string]: any;
            };
        }
        export type PortalStatus = "sent" | "seen" | "dismissed" | "clicked";
        export interface ProductRecommendationOffer {
            /**
             * Optional per-offer target entity ID. An offer without a target is shown to everyone.
             */
            target_id?: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            /**
             * Product/price pairs within this offer.
             */
            items: {
                product_id: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
                price_id: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
                /**
                 * Opaque per-item highlight/comparison config persisted as-is on the entity.
                 */
                highlight_config?: {
                    [name: string]: any;
                };
            }[];
        }
        /**
         * Mirrors `ProductRecommendationOfferGroup` of the pricing API. No `target_id` = everyone.
         */
        export interface ProductRecommendationOfferGroup {
            /**
             * Unique id of the offer group within its rule
             */
            id: string;
            target_id?: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            /**
             * Product/price pairs within this offer group.
             */
            items: {
                product_id: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
                price_id: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
                /**
                 * Opaque per-item highlight/comparison config persisted as-is on the entity.
                 */
                highlight_config?: {
                    [name: string]: any;
                };
            }[];
        }
        /**
         * Mirrors `ProductRecommendationRule` of the pricing API.
         *
         */
        export interface ProductRecommendationRule {
            /**
             * Unique id of the rule within its product recommendation
             */
            id: string;
            /**
             * Current tariff the rule applies to. `null` = fallback rule.
             */
            source: {
                product_id: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
                price_id: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
            } | null;
            /**
             * The offers of the rule, grouped by target group
             */
            offer_groups: /* Mirrors `ProductRecommendationOfferGroup` of the pricing API. No `target_id` = everyone. */ ProductRecommendationOfferGroup[];
        }
        export interface Recipient {
            entity_id?: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            entity_schema?: string;
            title?: string;
            automation_status?: AutomationStatus;
            automation_execution_id?: string;
            portal_status?: PortalStatus;
            portal_status_updated_at?: string; // date-time
            portal_state?: {
                [name: string]: any;
            };
            entity_ui_status?: /**
             * Lifecycle status of a Next Best Action on the Entity-UI channel. Unlike the portal
             * channel there is no `sent` state: an NBA recipient is born at `seen`, the moment the
             * action is first rendered to an agent.
             *
             */
            EntityUiStatus;
            entity_ui_status_updated_at?: string; // date-time
            /**
             * The Entity-UI status the recipient held immediately before it was dismissed, so
             * `entity_ui:restore` can put it back without losing a recorded click.
             *
             * Server-managed — never send this from a client; it is ignored on write. Meaningful
             * **only while** `entity_ui_status` is `dismissed`: a restore intentionally leaves the
             * value behind rather than clearing it, so a stale value after a restore is expected and
             * must not be read.
             *
             */
            entity_ui_status_before_dismiss?: "seen" | "dismissed" | "clicked";
            /**
             * The message entity id of the email sent to this recipient by the campaign's automation
             * (not the SES/provider message id), used to correlate SES delivery notifications back to
             * the recipient. Server-managed.
             *
             */
            message_entity_id?: string;
            email_status?: /**
             * Delivery status of the email a campaign's automation sends to a recipient. Set to `sent`
             * once the automation hands the email off, then updated asynchronously as SES notifications
             * arrive (`bounced` / `complained`; an SES Reject maps to `bounced`). `failed` is a send-time
             * failure (the automation execution could not send at all), distinct from an asynchronous
             * bounce. `delivered` is reserved for when Delivery events are published.
             *
             */
            EmailStatus;
            email_status_updated_at?: string; // date-time
            email_bounce_type?: /* SES bounce classification: `permanent` (hard) or `transient` (soft). */ EmailBounceType;
            /**
             * SES bounce sub-type (e.g. `General`, `NoEmail`, `MailboxFull`).
             */
            email_bounce_subtype?: string;
            /**
             * SES complaint feedback type (e.g. `abuse`, `fraud`), set for complaints.
             */
            email_complaint_type?: string;
            /**
             * Human-readable failure reason — the SES bounce `diagnosticCode`, the complaint
             * feedback type, or a send-time error message.
             *
             */
            email_bounce_reason?: string;
            /**
             * The raw SES notification (or send error) kept verbatim for a detail view.
             */
            email_send_error?: {
                [name: string]: any;
            };
            /**
             * When the contact unsubscribed from email marketing (opted out). Server-managed.
             */
            email_unsubscribed_at?: string; // date-time
            /**
             * Number of SES opens recorded for this recipient (only where open tracking is on).
             */
            email_open_count?: number;
            /**
             * When the recipient first opened the email.
             */
            email_first_opened_at?: string; // date-time
            /**
             * When the recipient most recently opened the email.
             */
            email_last_opened_at?: string; // date-time
            /**
             * Number of SES link clicks recorded for this recipient (only where click tracking is on).
             */
            email_click_count?: number;
            /**
             * When the recipient first clicked a link.
             */
            email_first_clicked_at?: string; // date-time
            /**
             * Raw click events (URL + timestamp); aggregate per-URL on the client.
             */
            email_clicked_links?: {
                url: string;
                clicked_at: string; // date-time
            }[];
            /**
             * When the entity became a recipient of the campaign: at launch, when it first saw the
             * campaign in a portal or as a Next Best Action, or when the daily recipient check added it
             * (campaigns with `auto_add_recipients` on).
             *
             */
            created_at?: string; // date-time
            updated_at?: string; // date-time
        }
        export interface RetriggerAutomationsRequest {
            /**
             * List of recipient IDs to retrigger automations for
             */
            recipient_ids: string /* uuid */[];
        }
        export interface RetriggerAutomationsResult {
            /**
             * The ID of the recipient
             */
            recipient_id: string; // uuid
            /**
             * The result of the retriggering operation
             */
            result: "success" | "failure" | "not_found" | "invalid_status";
            /**
             * The ID of the new automation execution (if successful)
             */
            execution_id?: string;
            /**
             * The error message if the operation failed
             */
            error?: string;
        }
        export type ServerError = BaseError;
        /**
         * Discriminated by `type`. Each campaign variant has its own request shape;
         * new variants are added by introducing a new schema and extending the `oneOf` list.
         *
         */
        export type SetupCampaignRequest = /**
         * Discriminated by `type`. Each campaign variant has its own request shape;
         * new variants are added by introducing a new schema and extending the `oneOf` list.
         *
         */
        SetupTariffChangeCampaignRequest;
        /**
         * Setup 400 for an invalid rule table.
         */
        export interface SetupCampaignRuleError {
            code: "PRODUCT_RECOMMENDATION_RULES_MIXED" | "INVALID_PRODUCT_RECOMMENDATION_RULES" | "PRODUCT_OR_PRICE_UNAVAILABLE";
            errors?: {
                code: "RULES_REQUIRED" | "RULE_SOURCE_REQUIRED" | "DUPLICATE_SOURCE" | "MULTIPLE_FALLBACKS" | "OFFERS_REQUIRED" | "OFFER_IS_OWN_SOURCE" | "DUPLICATE_RULE_ID";
                rule_id?: string;
                offer_group_id?: string;
                item_index?: number;
                message: string;
            }[];
            /**
             * Offer products that do not exist or are archived. Sources (the current product) may be archived or
             * missing and are not listed.
             *
             */
            product_ids?: string[];
            /**
             * Offer prices that do not exist or are archived. Sources (the current price) may be archived or
             * missing and are not listed.
             *
             */
            price_ids?: string[];
        }
        /**
         * Reuses an existing `product_recommendation` entity. It is linked, never modified.
         */
        export interface SetupExistingProductRecommendation {
            product_recommendation_id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
        }
        /**
         * Creates a new `product_recommendation` entity of type `change`, either with a rule table (`rules`) or
         * with a single source (`source_product_id` + `source_price_id`) and `offers`. Not both.
         *
         */
        export interface SetupNewProductRecommendation {
            /**
             * Optional name of the product recommendation. Defaults to the campaign name.
             */
            name?: string;
            /**
             * Source product entity ID. Requires `source_price_id`.
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            source_product_id?: string; // uuid
            /**
             * Source price entity ID. Requires `source_product_id`.
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            source_price_id?: string; // uuid
            /**
             * Offer blocks for the product_recommendation entity.
             */
            offers?: ProductRecommendationOffer[];
            /**
             * The rule table. Excludes `source_product_id`, `source_price_id` and `offers`.
             *
             */
            rules?: /**
             * Mirrors `ProductRecommendationRule` of the pricing API.
             *
             */
            ProductRecommendationRule[];
        }
        export interface SetupTariffChangeCampaignRequest {
            /**
             * The `CampaignType` of this variant.
             */
            type: "tariff_change";
            campaign: {
                name: string;
                goal?: string;
                /**
                 * The campaign's audience as a list with exactly one target entity ID. A campaign has
                 * exactly one audience (`campaign.target` is has_one); the array shape is kept for
                 * compatibility. A request with no or more than one entry is rejected with 400 and
                 * nothing is created; extra entries are never silently dropped.
                 *
                 */
                target_ids: [
                    /**
                     * example:
                     * b8c01433-5556-4e2b-aad4-6f5348d1df84
                     */
                    BaseUUID /* uuid */
                ];
                /**
                 * Optional start of the campaign. Launching the campaign before this time schedules it, and
                 * it starts on its own at this time. Without it, the campaign starts when it is launched.
                 *
                 */
                start_date?: string; // date-time
                /**
                 * Optional end of the campaign. Must be after `start_date` and in the future. The campaign
                 * stops on its own at this time. Without it, the campaign runs until it is stopped.
                 *
                 */
                end_date?: string; // date-time
            };
            /**
             * The campaign's product recommendation (exactly one): an existing one or a new one.
             *
             */
            product_recommendations: [
                (/* Reuses an existing `product_recommendation` entity. It is linked, never modified. */ SetupExistingProductRecommendation | /**
                 * Creates a new `product_recommendation` entity of type `change`, either with a rule table (`rules`) or
                 * with a single source (`source_product_id` + `source_price_id`) and `offers`. Not both.
                 *
                 */
                SetupNewProductRecommendation)
            ];
            /**
             * Optional journey configuration selected in the wizard. Only sent by the
             * consumer once a journey has been chosen.
             *
             */
            journey?: {
                journey_id: /**
                 * example:
                 * b8c01433-5556-4e2b-aad4-6f5348d1df84
                 */
                BaseUUID /* uuid */;
            };
            /**
             * Optional delivery channel configuration. Each channel is only sent by the
             * consumer once it has been enabled and fully configured in the wizard.
             *
             */
            channels?: {
                /**
                 * Portal widget placement for the product recommendation block. Only sent by
                 * the consumer once both a portal and a block have been selected.
                 *
                 */
                portal_widget?: {
                    portal_id: /**
                     * example:
                     * b8c01433-5556-4e2b-aad4-6f5348d1df84
                     */
                    BaseUUID /* uuid */;
                    block_id: /**
                     * example:
                     * b8c01433-5556-4e2b-aad4-6f5348d1df84
                     */
                    BaseUUID /* uuid */;
                };
                /**
                 * Email campaign delivery. An automation flow (legacy) and/or an email
                 * template can be provided to send the campaign emails. The selection is
                 * persisted as the campaign's `flow_id`. If `automation_id` is provided it is
                 * used as-is; otherwise a flow is created from `template_id`. Only sent by the
                 * consumer once one has been selected.
                 *
                 */
                email?: {
                    automation_id?: /**
                     * example:
                     * b8c01433-5556-4e2b-aad4-6f5348d1df84
                     */
                    BaseUUID /* uuid */;
                    template_id?: /**
                     * example:
                     * b8c01433-5556-4e2b-aad4-6f5348d1df84
                     */
                    BaseUUID /* uuid */;
                };
                /**
                 * Entity-UI (Next Best Action) card shown to agents on contact and account pages.
                 * Persisted verbatim on the campaign's `entity_ui` attribute.
                 * Only sent by the consumer once the channel has been enabled and configured.
                 *
                 */
                entity_ui?: /**
                 * A Next Best Action configured on a campaign's Entity-UI channel.
                 * This is the canonical NBA contract shared by discovery (this API), authoring, and rendering.
                 * NBA content is single-language in v1; text fields may contain `{{placeholders}}` resolved at render time.
                 *
                 */
                NextBestAction;
            };
        }
        export interface SetupTariffChangeCampaignResponse {
            /**
             * The `CampaignType` of this variant.
             */
            type: "tariff_change";
            /**
             * The created campaign.
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            campaign_id: string; // uuid
            /**
             * All product recommendations linked to the campaign, created and reused, in request order.
             *
             */
            product_recommendation_ids: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */[];
            portal_widget_id?: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
        }
        export interface Target {
            _id?: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            /**
             * Organization Id the entity belongs to
             */
            _org?: string;
            _owners?: /**
             * The user / organization owning this entity.
             *
             * Note: Owner implicitly has access to the entity regardless of ACLs.
             *
             */
            BaseEntityOwner[];
            _schema?: string;
            _title?: string;
            _tags?: BaseTags;
            _created_at?: string; // date-time
            _updated_at?: string; // date-time
            _acl?: /* Access control list (ACL) for an entity. Defines sharing access to external orgs or users. */ BaseEntityAcl;
            name?: string;
            description?: string;
            entity_schema?: string;
            entity_filters?: /**
             * Search state of the target. `filter` and `search` use the same shape as the search state of entity views.
             * Besides the filters, it optionally defines the order and maximum number of results.
             *
             */
            TargetEntityFilters;
        }
        /**
         * Search state of the target. `filter` and `search` use the same shape as the search state of entity views.
         * Besides the filters, it optionally defines the order and maximum number of results.
         *
         */
        export interface TargetEntityFilters {
            [name: string]: any;
            /**
             * Group of filters that define which entities match the target.
             */
            filter?: {
                [name: string]: any;
            };
            /**
             * Free text search entered in the target builder.
             * Applied when resolving the target like the search of entity views: matched against all fields and combined with `filter` using AND.
             *
             */
            search?: string;
            /**
             * Optional sort order of the target results, in priority order.
             * Only changes the order of the results, never which entities match the target.
             *
             * Uses the same key and order pairs as the sort of entity views, but as structured items:
             * entity views persist their sort as a `key:order,key:order` string instead.
             *
             */
            sort?: TargetSortItem[];
            /**
             * Optional maximum number of results returned by the target, applied after sorting.
             * At most 1000, the maximum number of results entity search returns; larger values are capped to 1000.
             * Only caps how many results are returned, never which entities match the target.
             *
             */
            limit?: number;
        }
        export interface TargetQueryResult {
            target_id: /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            BaseUUID /* uuid */;
            /**
             * Transformed query string, or null if transformation failed.
             */
            query: string | null;
            /**
             * Error message if query transformation failed.
             */
            error?: string;
            /**
             * Elasticsearch sort fields for the target's sort order, ready to be passed to entity search.
             * Ends with an `_id` tie-breaker so the order is stable. A target with a limit but no sort returns
             * `_created_at:desc` and `_id:desc` (newest first). Omitted when the target has neither.
             *
             * example:
             * [
             *   "billing_date:desc",
             *   "_title.keyword:asc",
             *   "_id:desc"
             * ]
             */
            sort?: string[];
            /**
             * Maximum number of results the target returns, at most 1000. Omitted when the target has no limit.
             *
             */
            limit?: number;
        }
        export interface TargetSortItem {
            /**
             * Attribute to sort by. Sub-fields of addresses and relations use a dot path.
             * example:
             * billing_address.postal_code
             */
            key: string;
            order: "asc" | "desc";
        }
        export interface UpdateEntityUiStatusRequest {
            status: /**
             * Lifecycle status of a Next Best Action on the Entity-UI channel. Unlike the portal
             * channel there is no `sent` state: an NBA recipient is born at `seen`, the moment the
             * action is first rendered to an agent.
             *
             */
            EntityUiStatus;
            /**
             * Schema slug of the recipient entity (e.g. "contact"). Required when recording the
             * first `seen`, which lazily creates the recipient record; ignored on later transitions.
             *
             */
            entity_schema?: string;
        }
        export interface UpdatePortalStatusRequest {
            status: PortalStatus;
        }
        export interface UpdateRecipientPayload {
            automation_status?: AutomationStatus;
            automation_execution_id?: string;
            portal_status?: PortalStatus;
            portal_state?: {
                [name: string]: any;
            };
        }
    }
}
export declare namespace Paths {
    namespace ChangeCampaignStatus {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
        }
        namespace Responses {
            export type $200 = Components.Responses.CampaignResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $403 = Components.Responses.ClientErrorResponse;
            export type $409 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace CreateRecipient {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
        }
        export type RequestBody = Components.Schemas.CreateRecipientPayload;
        namespace Responses {
            export type $201 = Components.Responses.RecipientResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace DiscoverCampaigns {
        export type RequestBody = Components.Schemas.DiscoverCampaignsParams;
        namespace Responses {
            export type $200 = Components.Responses.DiscoverCampaignsResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $403 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
            export type $503 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace GetCampaignJobStatus {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
        }
        namespace Responses {
            export type $200 = Components.Responses.JobStatusResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace GetCampaignPortals {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
        }
        namespace Responses {
            export type $200 = Components.Responses.CampaignPortalsResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace GetCampaignsSummary {
        export type RequestBody = Components.Schemas.CampaignsSummaryRequest;
        namespace Responses {
            export type $200 = Components.Responses.CampaignsSummaryResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace GetEmailStats {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
        }
        namespace Responses {
            export type $200 = Components.Responses.EmailStatsResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace GetRecipients {
        namespace Parameters {
            export type AutomationStatus = Components.Schemas.AutomationStatus[];
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
            export type EmailEngagement = /**
             * Engagement filter for listing a campaign's recipients, independent of the stored
             * `email_status`.
             * - `opened`: at least one open or one click (a click proves the email was opened even when
             *   the tracking pixel was blocked).
             * - `clicked`: at least one link click.
             * - `unsubscribed`: the recipient opted out of email marketing.
             *
             */
            Components.Schemas.EmailEngagement;
            export type EmailStatus = /**
             * Delivery status of the email a campaign's automation sends to a recipient. Set to `sent`
             * once the automation hands the email off, then updated asynchronously as SES notifications
             * arrive (`bounced` / `complained`; an SES Reject maps to `bounced`). `failed` is a send-time
             * failure (the automation execution could not send at all), distinct from an asynchronous
             * bounce. `delivered` is reserved for when Delivery events are published.
             *
             */
            Components.Schemas.EmailStatus;
            export type EntityUiStatus = /**
             * Lifecycle status of a Next Best Action on the Entity-UI channel. Unlike the portal
             * channel there is no `sent` state: an NBA recipient is born at `seen`, the moment the
             * action is first rendered to an agent.
             *
             */
            Components.Schemas.EntityUiStatus;
            export type Limit = number;
            export type Next = string;
            export type PortalStatus = Components.Schemas.PortalStatus;
            export type Q = string;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            next?: Parameters.Next;
            q?: Parameters.Q;
            automation_status?: Parameters.AutomationStatus;
            portal_status?: Parameters.PortalStatus;
            email_status?: Parameters.EmailStatus;
            email_engagement?: Parameters.EmailEngagement;
            entity_ui_status?: Parameters.EntityUiStatus;
        }
        namespace Responses {
            export type $200 = Components.Responses.RecipientsResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace GetTargetQueries {
        export type RequestBody = Components.Schemas.GetTargetQueriesParams;
        namespace Responses {
            export type $200 = Components.Responses.GetTargetQueriesResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace MatchCampaigns {
        export type RequestBody = Components.Schemas.MatchCampaignParams;
        namespace Responses {
            export type $200 = Components.Responses.MatchCampaignsResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace MatchTargets {
        export type RequestBody = Components.Schemas.MatchTargetParams;
        namespace Responses {
            export type $200 = Components.Responses.MatchTargetsResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace RestoreRecipientEntityUiStatus {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
            export type RecipientId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
            recipient_id: Parameters.RecipientId;
        }
        namespace Responses {
            export type $200 = Components.Responses.RecipientResponse;
            export type $403 = Components.Responses.ClientErrorResponse;
            export type $404 = Components.Responses.ClientErrorResponse;
            export type $409 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
            export type $503 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace RetriggerCampaignAutomations {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
        }
        export type RequestBody = Components.Schemas.RetriggerAutomationsRequest;
        namespace Responses {
            export type $200 = Components.Responses.RetriggerAutomationsResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $404 = Components.Responses.ServerErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace SetupCampaign {
        export type RequestBody = /**
         * Discriminated by `type`. Each campaign variant has its own request shape;
         * new variants are added by introducing a new schema and extending the `oneOf` list.
         *
         */
        Components.Schemas.SetupCampaignRequest;
        namespace Responses {
            export type $201 = Components.Responses.SetupCampaignResponse;
            export type $400 = /**
             * Describes the structure of a client error response, which can be one of several types:
             * 1. `MessageError`: Contains a 'message' field for general descriptive errors.
             * 2. `CodeError`: Contains a 'code' field for specific, machine-readable error codes.
             * 3. `StatusedError`: Contains 'error' and 'status' fields.
             * The HTTP status code of the response itself (e.g., 400, 404, 409) will always indicate the overall error category.
             *
             */
            Components.Schemas.ClientError | /* Setup 400 for an invalid rule table. */ Components.Schemas.SetupCampaignRuleError;
            export type $403 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
            export type $504 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace UpdateRecipient {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
            export type RecipientId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
            recipient_id: Parameters.RecipientId;
        }
        export type RequestBody = Components.Schemas.UpdateRecipientPayload;
        namespace Responses {
            export type $200 = Components.Responses.RecipientResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace UpdateRecipientEntityUiStatus {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
            export type RecipientId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
            recipient_id: Parameters.RecipientId;
        }
        export type RequestBody = Components.Schemas.UpdateEntityUiStatusRequest;
        namespace Responses {
            export type $200 = Components.Responses.RecipientResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $403 = Components.Responses.ClientErrorResponse;
            export type $404 = Components.Responses.ClientErrorResponse;
            export type $409 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
            export type $503 = Components.Responses.ServerErrorResponse;
        }
    }
    namespace UpdateRecipientPortalStatus {
        namespace Parameters {
            export type CampaignId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
            export type RecipientId = /**
             * example:
             * b8c01433-5556-4e2b-aad4-6f5348d1df84
             */
            Components.Schemas.BaseUUID /* uuid */;
        }
        export interface PathParameters {
            campaign_id: Parameters.CampaignId;
            recipient_id: Parameters.RecipientId;
        }
        export type RequestBody = Components.Schemas.UpdatePortalStatusRequest;
        namespace Responses {
            export type $200 = Components.Responses.RecipientResponse;
            export type $400 = Components.Responses.ClientErrorResponse;
            export type $404 = Components.Responses.ClientErrorResponse;
            export type $409 = Components.Responses.ClientErrorResponse;
            export type $500 = Components.Responses.ServerErrorResponse;
        }
    }
}


export interface OperationMethods {
  /**
   * changeCampaignStatus - changeCampaignStatus
   * 
   * Moves a campaign to its next status, depending on its current one:
   * 
   * - `draft`: launches the campaign. With a `start_date` still in the future it becomes `scheduled` and
   *   starts on its own at that time; otherwise it starts now (`activating`, then `active`). Rejected with
   *   400 if the dates are invalid: `INVALID_CAMPAIGN_DATES` (unparsable), `CAMPAIGN_END_BEFORE_START`
   *   or `CAMPAIGN_END_IN_PAST`.
   * - `scheduled`: cancels the schedule; the campaign goes back to `draft` and keeps its dates.
   * - `active`: stops the campaign (`inactive`) and sets `end_date` to now.
   * - `inactive`: resets the campaign to `draft` and clears its `start_date` and `end_date`: they
   *   recorded the previous run, and a past end date would block launching it again.
   * 
   * Only launching needs a target and a delivery method (an automation flow, a portal block or a valid
   * Next Best Action); otherwise it is rejected with 409 `CAMPAIGN_HAS_NO_TARGET` or
   * `CAMPAIGN_HAS_NO_DELIVERY_METHOD`. A `tariff_change` campaign also needs at least one linked product
   * recommendation (409 `CAMPAIGN_HAS_NO_PRODUCT_RECOMMENDATIONS`), checked again when a scheduled campaign
   * starts on its own. Cancelling, stopping and resetting work without them.
   * 
   * A marketing campaign (`marketing: true`) collects only the contacts whose consent of its
   * `consent_definition_id` is `active`; the target itself is not changed. Launching it is rejected with
   * 409 `MARKETING_CAMPAIGN_WITHOUT_CONSENT` (no consent definition chosen),
   * `MARKETING_CAMPAIGN_TARGET_NOT_CONTACT` (its target is not on contacts) or
   * `CONSENT_DEFINITION_NOT_PUBLISHED` (the definition does not exist or is not published). The same is
   * checked when a scheduled campaign starts on its own; if it fails, the campaign goes back to `draft`.
   * 
   * Status transition is accompanied by side effects, e.g., automation execution.
   * 
   */
  'changeCampaignStatus'(
    parameters?: Parameters<Paths.ChangeCampaignStatus.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ChangeCampaignStatus.Responses.$200>
  /**
   * getCampaignJobStatus - getCampaignJobStatus
   * 
   * Get the status of a campaign's automation job
   */
  'getCampaignJobStatus'(
    parameters?: Parameters<Paths.GetCampaignJobStatus.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetCampaignJobStatus.Responses.$200>
  /**
   * getCampaignPortals - getCampaignPortals
   * 
   * Get the list of portals and its widgets where the campaign is used.
   * 
   */
  'getCampaignPortals'(
    parameters?: Parameters<Paths.GetCampaignPortals.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetCampaignPortals.Responses.$200>
  /**
   * getCampaignsSummary - getCampaignsSummary
   * 
   * Returns the automation job progress and portal usage of up to 100 campaigns in one call.
   * 
   * - `job` is `null` when the campaign has no automation job or its job could not be loaded.
   * - `portal_blocks` and `portals` are `null` when the portal configurations could not be loaded.
   * 
   * Campaigns that do not exist in the organization (or are deleted) are left out of `results`.
   * 
   */
  'getCampaignsSummary'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.GetCampaignsSummary.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetCampaignsSummary.Responses.$200>
  /**
   * retriggerCampaignAutomations - retriggerCampaignAutomations
   * 
   * Retrigger automation executions for specific campaign recipients that have failed.
   * 
   * This endpoint starts new automation executions for the specified recipients
   * using the campaign's associated automation flow. Only recipients with
   * automation_status 'failed' will be processed. Recipients with other statuses
   * (success, pending, in_progress, cancelled) will be skipped to prevent
   * accidentally retriggering successful or ongoing automations.
   * 
   * A campaign that has ended (at its `end_date`, or stopped by hand) starts no new
   * automation runs: the request is rejected with 400 and message `Campaign has ended`.
   * 
   */
  'retriggerCampaignAutomations'(
    parameters?: Parameters<Paths.RetriggerCampaignAutomations.PathParameters> | null,
    data?: Paths.RetriggerCampaignAutomations.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RetriggerCampaignAutomations.Responses.$200>
  /**
   * setupCampaign - setupCampaign
   * 
   * Creates a `campaign` entity together with its related entities and configurations in a single call.
   * Used by the campaign wizard UI, but not restricted to it.
   * 
   * The campaign is created as a `draft`. Its optional `start_date` and `end_date` take effect when it is
   * launched (see `changeCampaignStatus`). Returns 400 with `INVALID_CAMPAIGN_DATES`,
   * `CAMPAIGN_END_BEFORE_START` or `CAMPAIGN_END_IN_PAST` when the dates could not be launched, and
   * nothing is created.
   * 
   * A campaign has exactly one audience: `campaign.target_ids` must contain exactly one target ID.
   * A request with no or more than one entry fails request validation with 400 (the error points at
   * `/requestBody/campaign/target_ids`), and nothing is created.
   * Request validation errors (400) are returned before anything is created.
   * 
   * With `channels.portal_widget`, the portal block must exist: otherwise the request fails with 400
   * `PORTAL_BLOCK_NOT_FOUND` before anything is created. Setup points the block at the new campaign; if a
   * later step fails, the block is pointed back at the campaign it pointed at before.
   * 
   * A new product recommendation can carry a rule table (`rules`). It is validated before anything is created.
   * Its offer products and prices must exist and not be archived (otherwise 400 `PRODUCT_OR_PRICE_UNAVAILABLE`);
   * its sources (the current product and price) may be archived or missing.
   * 
   */
  'setupCampaign'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SetupCampaign.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetupCampaign.Responses.$201>
  /**
   * matchCampaigns - matchCampaigns
   * 
   * Match campaigns based on target entities.
   * 
   * This endpoint returns the list of campaigns where the provided entities are part of the target.
   * 
   */
  'matchCampaigns'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.MatchCampaigns.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MatchCampaigns.Responses.$200>
  /**
   * discoverCampaigns - discoverCampaigns
   * 
   * Given an entity, returns the Next Best Actions it should see on the Entity-UI channel.
   * 
   * Enumerates the organization's **active** campaigns that carry a valid Entity-UI Next Best
   * Action, live-matches each against the entity using the existing match engine, and returns
   * the matching NBAs priority-sorted (one per campaign).
   * 
   * This is a pure read: it writes nothing. An entity that matches no campaigns returns an
   * empty list, not an error.
   * 
   */
  'discoverCampaigns'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.DiscoverCampaigns.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DiscoverCampaigns.Responses.$200>
  /**
   * matchTargets - matchTargets
   * 
   * Find targets from the provided list that include the provide entities.
   * 
   */
  'matchTargets'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.MatchTargets.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MatchTargets.Responses.$200>
  /**
   * getTargetQueries - getTargetQueries
   * 
   * Transform target filters into Lucene queries for the provided target IDs.
   * Returns the transformed query string for each target along with any errors encountered.
   * If the target defines a sort order or a result limit, they are returned as well.
   * 
   */
  'getTargetQueries'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.GetTargetQueries.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetTargetQueries.Responses.$200>
  /**
   * createRecipient - createRecipient
   * 
   * Creates a new recipient associated with a campaign.
   */
  'createRecipient'(
    parameters?: Parameters<Paths.CreateRecipient.PathParameters> | null,
    data?: Paths.CreateRecipient.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateRecipient.Responses.$201>
  /**
   * updateRecipient - updateRecipient
   * 
   * Updates a recipient's attributes.
   */
  'updateRecipient'(
    parameters?: Parameters<Paths.UpdateRecipient.PathParameters> | null,
    data?: Paths.UpdateRecipient.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateRecipient.Responses.$200>
  /**
   * updateRecipientPortalStatus - updateRecipientPortalStatus
   * 
   * Updates the portal status for a specific campaign recipient.
   * The portal_status_updated_at timestamp is automatically set when the status changes.
   * 
   * Status transition rules:
   * - From 'sent': can change to 'seen', 'dismissed', or 'clicked'
   * - From 'seen': can change to 'dismissed' or 'clicked'
   * - From 'dismissed' or 'clicked': cannot be changed (final states)
   * 
   */
  'updateRecipientPortalStatus'(
    parameters?: Parameters<Paths.UpdateRecipientPortalStatus.PathParameters> | null,
    data?: Paths.UpdateRecipientPortalStatus.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateRecipientPortalStatus.Responses.$200>
  /**
   * updateRecipientEntityUiStatus - updateRecipientEntityUiStatus
   * 
   * Records a Next Best Action interaction for a recipient on the Entity-UI channel.
   * 
   * Unlike the portal channel, an NBA recipient is created lazily: the first `seen` creates
   * the recipient record (and requires `entity_schema`). `seen` is idempotent — re-viewing an
   * NBA that is already seen/clicked/dismissed is a no-op success and never regresses the status.
   * 
   * Status transition rules:
   * - `seen`: lazily creates the recipient; a no-op success if a status already exists
   * - From `seen`: can change to `clicked` or `dismissed`
   * - From `clicked`: can change to `dismissed`
   * - From `dismissed`: cannot be changed via this operation — use `entity_ui:restore`
   * 
   * `dismissed` and `clicked` require an existing recipient (404 otherwise, since an NBA is
   * born at `seen`) and reject invalid transitions (409).
   * 
   * The entity_ui_status_updated_at timestamp is automatically set when the status changes.
   * 
   */
  'updateRecipientEntityUiStatus'(
    parameters?: Parameters<Paths.UpdateRecipientEntityUiStatus.PathParameters> | null,
    data?: Paths.UpdateRecipientEntityUiStatus.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateRecipientEntityUiStatus.Responses.$200>
  /**
   * restoreRecipientEntityUiStatus - Undo a dismissal on the Entity-UI (Next Best Action) channel
   * 
   * Reverses a dismissal so the Next Best Action becomes visible to the entity again. This is
   * the only way out of `dismissed` — `entity_ui:status` cannot leave that state.
   * 
   * The recipient's status is restored to whatever it was immediately before the dismissal
   * (recorded in `entity_ui_status_before_dismiss`), so a `clicked` NBA that was dismissed
   * returns to `clicked` and does not lose its recorded click. Falls back to `seen` when no
   * previous status was recorded.
   * 
   * Scoped to the Entity-UI channel only: the recipient's portal and automation state is never
   * touched. Takes no request body — the recipient's current state fully determines the result.
   * 
   * Returns 404 when the recipient has no Entity-UI status at all, and 409 when it has one but
   * is not currently `dismissed` (there is nothing to undo).
   * 
   */
  'restoreRecipientEntityUiStatus'(
    parameters?: Parameters<Paths.RestoreRecipientEntityUiStatus.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RestoreRecipientEntityUiStatus.Responses.$200>
  /**
   * getRecipients - getRecipients
   * 
   * Get a paginated list of recipients for a campaign.
   */
  'getRecipients'(
    parameters?: Parameters<Paths.GetRecipients.QueryParameters & Paths.GetRecipients.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetRecipients.Responses.$200>
  /**
   * getEmailStats - getEmailStats
   * 
   * Aggregate email delivery counts for a campaign, for the KPI summary on the campaign UI.
   * Counts cover the email (automation) channel only; `total_emailed` is the number of
   * recipients with a recorded email status. `delivered` is derivable as
   * `total_emailed - bounced - complained - failed`.
   * 
   */
  'getEmailStats'(
    parameters?: Parameters<Paths.GetEmailStats.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetEmailStats.Responses.$200>
}

export interface PathsDictionary {
  ['/v1/campaign/{campaign_id}/status']: {
    /**
     * changeCampaignStatus - changeCampaignStatus
     * 
     * Moves a campaign to its next status, depending on its current one:
     * 
     * - `draft`: launches the campaign. With a `start_date` still in the future it becomes `scheduled` and
     *   starts on its own at that time; otherwise it starts now (`activating`, then `active`). Rejected with
     *   400 if the dates are invalid: `INVALID_CAMPAIGN_DATES` (unparsable), `CAMPAIGN_END_BEFORE_START`
     *   or `CAMPAIGN_END_IN_PAST`.
     * - `scheduled`: cancels the schedule; the campaign goes back to `draft` and keeps its dates.
     * - `active`: stops the campaign (`inactive`) and sets `end_date` to now.
     * - `inactive`: resets the campaign to `draft` and clears its `start_date` and `end_date`: they
     *   recorded the previous run, and a past end date would block launching it again.
     * 
     * Only launching needs a target and a delivery method (an automation flow, a portal block or a valid
     * Next Best Action); otherwise it is rejected with 409 `CAMPAIGN_HAS_NO_TARGET` or
     * `CAMPAIGN_HAS_NO_DELIVERY_METHOD`. A `tariff_change` campaign also needs at least one linked product
     * recommendation (409 `CAMPAIGN_HAS_NO_PRODUCT_RECOMMENDATIONS`), checked again when a scheduled campaign
     * starts on its own. Cancelling, stopping and resetting work without them.
     * 
     * A marketing campaign (`marketing: true`) collects only the contacts whose consent of its
     * `consent_definition_id` is `active`; the target itself is not changed. Launching it is rejected with
     * 409 `MARKETING_CAMPAIGN_WITHOUT_CONSENT` (no consent definition chosen),
     * `MARKETING_CAMPAIGN_TARGET_NOT_CONTACT` (its target is not on contacts) or
     * `CONSENT_DEFINITION_NOT_PUBLISHED` (the definition does not exist or is not published). The same is
     * checked when a scheduled campaign starts on its own; if it fails, the campaign goes back to `draft`.
     * 
     * Status transition is accompanied by side effects, e.g., automation execution.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.ChangeCampaignStatus.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ChangeCampaignStatus.Responses.$200>
  }
  ['/v1/campaign/{campaign_id}/job']: {
    /**
     * getCampaignJobStatus - getCampaignJobStatus
     * 
     * Get the status of a campaign's automation job
     */
    'get'(
      parameters?: Parameters<Paths.GetCampaignJobStatus.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetCampaignJobStatus.Responses.$200>
  }
  ['/v1/campaign/{campaign_id}/portals']: {
    /**
     * getCampaignPortals - getCampaignPortals
     * 
     * Get the list of portals and its widgets where the campaign is used.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetCampaignPortals.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetCampaignPortals.Responses.$200>
  }
  ['/v1/campaigns:summary']: {
    /**
     * getCampaignsSummary - getCampaignsSummary
     * 
     * Returns the automation job progress and portal usage of up to 100 campaigns in one call.
     * 
     * - `job` is `null` when the campaign has no automation job or its job could not be loaded.
     * - `portal_blocks` and `portals` are `null` when the portal configurations could not be loaded.
     * 
     * Campaigns that do not exist in the organization (or are deleted) are left out of `results`.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.GetCampaignsSummary.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetCampaignsSummary.Responses.$200>
  }
  ['/v1/campaign/{campaign_id}/automations:retrigger']: {
    /**
     * retriggerCampaignAutomations - retriggerCampaignAutomations
     * 
     * Retrigger automation executions for specific campaign recipients that have failed.
     * 
     * This endpoint starts new automation executions for the specified recipients
     * using the campaign's associated automation flow. Only recipients with
     * automation_status 'failed' will be processed. Recipients with other statuses
     * (success, pending, in_progress, cancelled) will be skipped to prevent
     * accidentally retriggering successful or ongoing automations.
     * 
     * A campaign that has ended (at its `end_date`, or stopped by hand) starts no new
     * automation runs: the request is rejected with 400 and message `Campaign has ended`.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RetriggerCampaignAutomations.PathParameters> | null,
      data?: Paths.RetriggerCampaignAutomations.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RetriggerCampaignAutomations.Responses.$200>
  }
  ['/v1/campaign:setup']: {
    /**
     * setupCampaign - setupCampaign
     * 
     * Creates a `campaign` entity together with its related entities and configurations in a single call.
     * Used by the campaign wizard UI, but not restricted to it.
     * 
     * The campaign is created as a `draft`. Its optional `start_date` and `end_date` take effect when it is
     * launched (see `changeCampaignStatus`). Returns 400 with `INVALID_CAMPAIGN_DATES`,
     * `CAMPAIGN_END_BEFORE_START` or `CAMPAIGN_END_IN_PAST` when the dates could not be launched, and
     * nothing is created.
     * 
     * A campaign has exactly one audience: `campaign.target_ids` must contain exactly one target ID.
     * A request with no or more than one entry fails request validation with 400 (the error points at
     * `/requestBody/campaign/target_ids`), and nothing is created.
     * Request validation errors (400) are returned before anything is created.
     * 
     * With `channels.portal_widget`, the portal block must exist: otherwise the request fails with 400
     * `PORTAL_BLOCK_NOT_FOUND` before anything is created. Setup points the block at the new campaign; if a
     * later step fails, the block is pointed back at the campaign it pointed at before.
     * 
     * A new product recommendation can carry a rule table (`rules`). It is validated before anything is created.
     * Its offer products and prices must exist and not be archived (otherwise 400 `PRODUCT_OR_PRICE_UNAVAILABLE`);
     * its sources (the current product and price) may be archived or missing.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SetupCampaign.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetupCampaign.Responses.$201>
  }
  ['/v1/campaign:match']: {
    /**
     * matchCampaigns - matchCampaigns
     * 
     * Match campaigns based on target entities.
     * 
     * This endpoint returns the list of campaigns where the provided entities are part of the target.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.MatchCampaigns.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MatchCampaigns.Responses.$200>
  }
  ['/v1/campaign:discover']: {
    /**
     * discoverCampaigns - discoverCampaigns
     * 
     * Given an entity, returns the Next Best Actions it should see on the Entity-UI channel.
     * 
     * Enumerates the organization's **active** campaigns that carry a valid Entity-UI Next Best
     * Action, live-matches each against the entity using the existing match engine, and returns
     * the matching NBAs priority-sorted (one per campaign).
     * 
     * This is a pure read: it writes nothing. An entity that matches no campaigns returns an
     * empty list, not an error.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.DiscoverCampaigns.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DiscoverCampaigns.Responses.$200>
  }
  ['/v1/target:match']: {
    /**
     * matchTargets - matchTargets
     * 
     * Find targets from the provided list that include the provide entities.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.MatchTargets.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MatchTargets.Responses.$200>
  }
  ['/v1/target/queries']: {
    /**
     * getTargetQueries - getTargetQueries
     * 
     * Transform target filters into Lucene queries for the provided target IDs.
     * Returns the transformed query string for each target along with any errors encountered.
     * If the target defines a sort order or a result limit, they are returned as well.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.GetTargetQueries.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetTargetQueries.Responses.$200>
  }
  ['/v1/campaign/{campaign_id}/recipient']: {
    /**
     * createRecipient - createRecipient
     * 
     * Creates a new recipient associated with a campaign.
     */
    'post'(
      parameters?: Parameters<Paths.CreateRecipient.PathParameters> | null,
      data?: Paths.CreateRecipient.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateRecipient.Responses.$201>
  }
  ['/v1/campaign/{campaign_id}/recipient/{recipient_id}']: {
    /**
     * updateRecipient - updateRecipient
     * 
     * Updates a recipient's attributes.
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateRecipient.PathParameters> | null,
      data?: Paths.UpdateRecipient.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateRecipient.Responses.$200>
  }
  ['/v1/campaign/{campaign_id}/recipient/{recipient_id}/portal:status']: {
    /**
     * updateRecipientPortalStatus - updateRecipientPortalStatus
     * 
     * Updates the portal status for a specific campaign recipient.
     * The portal_status_updated_at timestamp is automatically set when the status changes.
     * 
     * Status transition rules:
     * - From 'sent': can change to 'seen', 'dismissed', or 'clicked'
     * - From 'seen': can change to 'dismissed' or 'clicked'
     * - From 'dismissed' or 'clicked': cannot be changed (final states)
     * 
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateRecipientPortalStatus.PathParameters> | null,
      data?: Paths.UpdateRecipientPortalStatus.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateRecipientPortalStatus.Responses.$200>
  }
  ['/v1/campaign/{campaign_id}/recipient/{recipient_id}/entity_ui:status']: {
    /**
     * updateRecipientEntityUiStatus - updateRecipientEntityUiStatus
     * 
     * Records a Next Best Action interaction for a recipient on the Entity-UI channel.
     * 
     * Unlike the portal channel, an NBA recipient is created lazily: the first `seen` creates
     * the recipient record (and requires `entity_schema`). `seen` is idempotent — re-viewing an
     * NBA that is already seen/clicked/dismissed is a no-op success and never regresses the status.
     * 
     * Status transition rules:
     * - `seen`: lazily creates the recipient; a no-op success if a status already exists
     * - From `seen`: can change to `clicked` or `dismissed`
     * - From `clicked`: can change to `dismissed`
     * - From `dismissed`: cannot be changed via this operation — use `entity_ui:restore`
     * 
     * `dismissed` and `clicked` require an existing recipient (404 otherwise, since an NBA is
     * born at `seen`) and reject invalid transitions (409).
     * 
     * The entity_ui_status_updated_at timestamp is automatically set when the status changes.
     * 
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateRecipientEntityUiStatus.PathParameters> | null,
      data?: Paths.UpdateRecipientEntityUiStatus.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateRecipientEntityUiStatus.Responses.$200>
  }
  ['/v1/campaign/{campaign_id}/recipient/{recipient_id}/entity_ui:restore']: {
    /**
     * restoreRecipientEntityUiStatus - Undo a dismissal on the Entity-UI (Next Best Action) channel
     * 
     * Reverses a dismissal so the Next Best Action becomes visible to the entity again. This is
     * the only way out of `dismissed` — `entity_ui:status` cannot leave that state.
     * 
     * The recipient's status is restored to whatever it was immediately before the dismissal
     * (recorded in `entity_ui_status_before_dismiss`), so a `clicked` NBA that was dismissed
     * returns to `clicked` and does not lose its recorded click. Falls back to `seen` when no
     * previous status was recorded.
     * 
     * Scoped to the Entity-UI channel only: the recipient's portal and automation state is never
     * touched. Takes no request body — the recipient's current state fully determines the result.
     * 
     * Returns 404 when the recipient has no Entity-UI status at all, and 409 when it has one but
     * is not currently `dismissed` (there is nothing to undo).
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RestoreRecipientEntityUiStatus.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RestoreRecipientEntityUiStatus.Responses.$200>
  }
  ['/v1/campaign/{campaign_id}/recipients']: {
    /**
     * getRecipients - getRecipients
     * 
     * Get a paginated list of recipients for a campaign.
     */
    'get'(
      parameters?: Parameters<Paths.GetRecipients.QueryParameters & Paths.GetRecipients.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetRecipients.Responses.$200>
  }
  ['/v1/campaign/{campaign_id}/email-stats']: {
    /**
     * getEmailStats - getEmailStats
     * 
     * Aggregate email delivery counts for a campaign, for the KPI summary on the campaign UI.
     * Counts cover the email (automation) channel only; `total_emailed` is the number of
     * recipients with a recorded email status. `delivered` is derivable as
     * `total_emailed - bounced - complained - failed`.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetEmailStats.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetEmailStats.Responses.$200>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type AutomationRecipientPayload = Components.Schemas.AutomationRecipientPayload;
export type AutomationStatus = Components.Schemas.AutomationStatus;
export type BaseEntityAcl = Components.Schemas.BaseEntityAcl;
export type BaseEntityOwner = Components.Schemas.BaseEntityOwner;
export type BaseError = Components.Schemas.BaseError;
export type BaseNanoID = Components.Schemas.BaseNanoID;
export type BaseRecipientPayload = Components.Schemas.BaseRecipientPayload;
export type BaseRelation = Components.Schemas.BaseRelation;
export type BaseSystemFields = Components.Schemas.BaseSystemFields;
export type BaseSystemFieldsRequired = Components.Schemas.BaseSystemFieldsRequired;
export type BaseSystemId = Components.Schemas.BaseSystemId;
export type BaseTags = Components.Schemas.BaseTags;
export type BaseUUID = Components.Schemas.BaseUUID;
export type BulkJobStatus = Components.Schemas.BulkJobStatus;
export type Campaign = Components.Schemas.Campaign;
export type CampaignJobExecutionStats = Components.Schemas.CampaignJobExecutionStats;
export type CampaignJobSummary = Components.Schemas.CampaignJobSummary;
export type CampaignStatus = Components.Schemas.CampaignStatus;
export type CampaignSummary = Components.Schemas.CampaignSummary;
export type CampaignType = Components.Schemas.CampaignType;
export type CampaignsSummaryRequest = Components.Schemas.CampaignsSummaryRequest;
export type ClientError = Components.Schemas.ClientError;
export type CreateRecipientPayload = Components.Schemas.CreateRecipientPayload;
export type DiscoverCampaignsParams = Components.Schemas.DiscoverCampaignsParams;
export type DiscoverResult = Components.Schemas.DiscoverResult;
export type EmailBounceType = Components.Schemas.EmailBounceType;
export type EmailEngagement = Components.Schemas.EmailEngagement;
export type EmailStatus = Components.Schemas.EmailStatus;
export type EntityUiStatus = Components.Schemas.EntityUiStatus;
export type ExecutionSummaryItem = Components.Schemas.ExecutionSummaryItem;
export type GetTargetQueriesParams = Components.Schemas.GetTargetQueriesParams;
export type JobStatus = Components.Schemas.JobStatus;
export type MatchCampaignParams = Components.Schemas.MatchCampaignParams;
export type MatchTargetParams = Components.Schemas.MatchTargetParams;
export type NextBestAction = Components.Schemas.NextBestAction;
export type PortalRecipientPayload = Components.Schemas.PortalRecipientPayload;
export type PortalStatus = Components.Schemas.PortalStatus;
export type ProductRecommendationOffer = Components.Schemas.ProductRecommendationOffer;
export type ProductRecommendationOfferGroup = Components.Schemas.ProductRecommendationOfferGroup;
export type ProductRecommendationRule = Components.Schemas.ProductRecommendationRule;
export type Recipient = Components.Schemas.Recipient;
export type RetriggerAutomationsRequest = Components.Schemas.RetriggerAutomationsRequest;
export type RetriggerAutomationsResult = Components.Schemas.RetriggerAutomationsResult;
export type ServerError = Components.Schemas.ServerError;
export type SetupCampaignRequest = Components.Schemas.SetupCampaignRequest;
export type SetupCampaignRuleError = Components.Schemas.SetupCampaignRuleError;
export type SetupExistingProductRecommendation = Components.Schemas.SetupExistingProductRecommendation;
export type SetupNewProductRecommendation = Components.Schemas.SetupNewProductRecommendation;
export type SetupTariffChangeCampaignRequest = Components.Schemas.SetupTariffChangeCampaignRequest;
export type SetupTariffChangeCampaignResponse = Components.Schemas.SetupTariffChangeCampaignResponse;
export type Target = Components.Schemas.Target;
export type TargetEntityFilters = Components.Schemas.TargetEntityFilters;
export type TargetQueryResult = Components.Schemas.TargetQueryResult;
export type TargetSortItem = Components.Schemas.TargetSortItem;
export type UpdateEntityUiStatusRequest = Components.Schemas.UpdateEntityUiStatusRequest;
export type UpdatePortalStatusRequest = Components.Schemas.UpdatePortalStatusRequest;
export type UpdateRecipientPayload = Components.Schemas.UpdateRecipientPayload;
