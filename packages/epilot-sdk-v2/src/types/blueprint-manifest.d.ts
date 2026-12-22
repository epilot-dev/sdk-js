/* Auto-copied from blueprint-manifest-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Parameters {
        export type BlueprintAssistantSkillName = string; // ^[a-z0-9][a-z0-9-]{0,63}$
        export type JobID = /**
         * ID of an import or export job (state machine)
         * example:
         * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
         */
        Schemas.JobID;
        export type MergePlanID = string;
    }
    export interface PathParameters {
        MergePlanID?: Parameters.MergePlanID;
        JobID?: Parameters.JobID;
        BlueprintAssistantSkillName?: Parameters.BlueprintAssistantSkillName /* ^[a-z0-9][a-z0-9-]{0,63}$ */;
    }
    namespace Schemas {
        /**
         * Body of an error raised by a handler. `error` is human-readable prose.
         */
        export interface ApiErrorResponse {
            status: number;
            error: string;
        }
        export interface AppBlueprint {
            source_drift?: /**
             * V3 live-source plan capture only. Available on the install job and destination
             * blueprint plan. Only confirmed owning-API NotFound/404 reads may be auto-skipped; null, permission,
             * transport, server errors and missing ids remain strict capture failures.
             * Complete details are hydrated from durable storage on authenticated GETs.
             * For source_resources_missing, errors[].data contains missing_count,
             * exclude_count and source_drift_s3_key only. Poll getBlueprintJob even if
             * no destination blueprint was created. Exclude these by starting a new install
             * with the complete exclude_addresses list in options.resources_to_ignore;
             * it includes gone resources and all transitive referrers. Refresh the SOURCE
             * blueprint using syncDependencies, wait for that job, then start a new plan.
             *
             */
            V3SourceDrift;
            id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            title: string;
            slug?: string;
            description?: {
                /**
                 * Markdown content shown before starting to install the blueprint
                 * example:
                 * This is the content of the preinstall.md file which contains the blueprint description.
                 *
                 */
                preinstall?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the postinstall.md file
                 *
                 */
                postinstall?: string;
            };
            /**
             * Internal collaboration notes, oldest first. Each entry is stamped with
             * its author and creation time server-side; an edit rewrites only `text`
             * and stamps `updated_at`, so the history of who noted what stays intact.
             * Written via `addBlueprintNote` / `updateBlueprintNote` /
             * `deleteBlueprintNote`, not by `updateBlueprint`.
             *
             * Available on every blueprint including marketplace ones (whose
             * `description` is read-only), and never included in the published
             * marketplace package — see `buildMetadata` in
             * `services/blueprint-v3/published-blueprint.ts`. Carried to a
             * destination org only when an install/sync passes
             * `options.sync_notes: true`.
             *
             */
            notes?: /* A single internal note on a blueprint. */ BlueprintNote[];
            version?: string;
            deployments?: BlueprintDeployment[];
            /**
             * Whether the blueprint is verified by epilot
             */
            is_verified?: boolean;
            latest_verification?: LatestBlueprintVerification;
            /**
             * Resource addresses excluded during the latest install/update and ignored by verification.
             */
            ignored_resource_addresses?: string[];
            /**
             * Resources the source blueprint had disabled when it was last synced into this one. They are not
             * listed in `resources`, but a dependency refresh in this org keeps any matching resource it
             * rediscovers disabled, so they are not shipped onward by the next sync.
             *
             */
            excluded_source_resources?: ExcludedSourceResource[];
            installation_status?: "IN_PROGRESS" | "CANCELED" | "PARTIAL" | "SUCCESS" | "FAILED";
            /**
             * ID of the restore (revert) job currently holding a lock on this
             * blueprint instance's resources, or null/absent when no revert is
             * running. Deliberately separate from `installation_status`: installs
             * and reverts stay decoupled, so a revert must not overwrite install
             * health — `installation_status` keeps reflecting the actual install
             * outcome (and drives the install badge in the Blueprints overview)
             * for the duration of the revert.
             *
             */
            active_restore_job_id?: string | null;
            /**
             * ISO timestamp of when the current restore lock
             * (`active_restore_job_id`) was acquired, or null/absent when no revert
             * is running. Written and cleared alongside `active_restore_job_id`.
             * Lets the lock self-expire: a lock older than the staleness threshold
             * (whose job never completed the sweep, e.g. the state machine was
             * aborted) is treated as stale so a new revert can proceed instead of
             * being blocked forever.
             *
             */
            active_restore_started_at?: string | null; // date-time
            created_at?: string; // date-time
            updated_at?: string; // date-time
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            installation_job_ids?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID[];
            /**
             * ID of the blueprint that brought this blueprint to the destination org (deployed or installed)
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            source_blueprint_id?: string;
            /**
             * Whether the blueprint is archived (soft-deleted). Archived blueprints are hidden from the main list.
             */
            archived?: boolean;
            /**
             * URL to the blueprint documentation
             */
            docs_url?: string;
            /**
             * List of recommended app IDs for the blueprint
             */
            recommended_apps?: string[];
            /**
             * Feature constraints for blueprint installation
             */
            required_features?: {
                /**
                 * Features that must be enabled in the target org
                 */
                enabled?: string[];
                /**
                 * Features that must be disabled in the target org
                 */
                disabled?: string[];
            };
            /**
             * Custom name for the exported zip file
             */
            zip_file_name?: string;
            source_type: "app";
            resources?: BlueprintResource[];
        }
        export type Blueprint = CustomBlueprint | FileBlueprint | MarketplaceBlueprint | DeployedBlueprint | AppBlueprint;
        export interface BlueprintAssistantConversation {
            id: string;
            blueprint_id: string;
            status: "IN_PROGRESS" | "IDLE" | "FAILED";
            error?: string;
            created_at: string; // date-time
            updated_at: string; // date-time
            created_by?: string;
            created_by_name?: string;
            messages: BlueprintAssistantMessage[];
        }
        export interface BlueprintAssistantConversationSummary {
            id: string;
            /**
             * The first message, shortened.
             */
            title: string;
            status: "IN_PROGRESS" | "IDLE" | "FAILED";
            created_at: string; // date-time
            updated_at: string; // date-time
            created_by?: string;
            created_by_name?: string;
            message_count: number;
        }
        export interface BlueprintAssistantDefaultSkill {
            name: string;
            description: string;
            /**
             * Only offered to users who may publish to the epilot Marketplace.
             */
            audience?: "publishers";
            /**
             * Whether the organization uses this skill. Switch it with the skill update, by name.
             */
            enabled?: boolean;
        }
        export interface BlueprintAssistantMessage {
            id: string;
            role: "user" | "assistant";
            created_at: string; // date-time
            parts: /**
             * `text` parts carry `text`. `tool` parts carry the tool call and, once finished, its structured
             * `result`, discriminated by `result.kind`: `overview`, `resources`, `inclusion`, `resource_content`,
             * `audit`, `proposal_changes`, `proposal_add`, `proposal_blueprint`, `proposal_publish`, `skill` or `error`. Applied change and add proposals carry `excluded_ids`: the resources the user unchecked.
             *
             */
            BlueprintAssistantPart[];
        }
        export interface BlueprintAssistantMessageRequest {
            /**
             * Continue this conversation. Omit to start a new one.
             */
            conversation_id?: string; // uuid
            message?: string;
            /**
             * Run a failed answer of `conversation_id` again, without a new message. Only allowed while the
             * conversation is `FAILED` (or its answer stopped updating).
             *
             */
            retry?: boolean;
            proposal_update?: {
                proposal_id: string;
                status: "applied" | "dismissed";
                note?: string;
                /**
                 * Resources of a change or add proposal the user unchecked before applying it. Stored on the proposal as `excluded_ids`.
                 */
                excluded_ids?: [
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
                    string?,
                    string?,
                    string?,
                    string?
                ];
            };
        }
        /**
         * `text` parts carry `text`. `tool` parts carry the tool call and, once finished, its structured
         * `result`, discriminated by `result.kind`: `overview`, `resources`, `inclusion`, `resource_content`,
         * `audit`, `proposal_changes`, `proposal_add`, `proposal_blueprint`, `proposal_publish`, `skill` or `error`. Applied change and add proposals carry `excluded_ids`: the resources the user unchecked.
         *
         */
        export interface BlueprintAssistantPart {
            type: "text" | "tool";
            text?: string;
            tool_use_id?: string;
            tool?: string;
            title?: string;
            status?: "running" | "done" | "error";
            result?: {
                [name: string]: any;
                kind?: string;
            };
        }
        export interface BlueprintAssistantSkill {
            name: string;
            description: string;
            /**
             * Offered to new conversations of the organization.
             */
            enabled: boolean;
            /**
             * `SKILL.md` and the reference files, e.g. `references/messart.md`.
             */
            files: string[];
            /**
             * Total size of the files in bytes.
             */
            size: number;
            updated_at: string; // date-time
            updated_by?: string;
            updated_by_name?: string;
        }
        export interface BlueprintAssistantSkillUpload {
            /**
             * Name of the uploaded file, e.g. `SKILL.md` or `wallbox-knowledge.zip`.
             */
            file_name: string;
            /**
             * The file, base64-encoded. At most 2 MB of text after unpacking.
             */
            content_base64: string;
        }
        export interface BlueprintDependenciesSyncJob {
            id?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID;
            events?: BlueprintJobEvent[];
            triggered_at?: string; // date-time
            created_by?: CallerIdentity;
            job_type?: "dependencies_sync";
            blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            status?: "IN_PROGRESS" | "SUCCESS" | "FAILED" | "CANCELED";
        }
        export interface BlueprintDeployment {
            source_org_id?: string;
            source_blueprint_id?: string;
            destination_org_id?: string;
            destination_blueprint_id?: string;
            /**
             * Blueprint installation job that created or updated this deployment record
             */
            job_id?: string;
            triggered_at?: string; // date-time
            /**
             * Who actually ran this synchronization — the caller of the install job.
             * Absent on deployments recorded before this field existed; consumers
             * should fall back to the blueprint's `updated_by` for those.
             *
             */
            performed_by?: {
                /**
                 * a human readable name of the caller (e.g. user name, token name or email address)
                 * example:
                 * manifest@epilot.cloud
                 */
                name?: any;
                /**
                 * epilot organization id
                 * example:
                 * 911690
                 */
                org_id: string;
                /**
                 * epilot user id, when called by a user
                 * example:
                 * 11001045
                 */
                user_id?: string;
                /**
                 * token id, when called by API token
                 * example:
                 * api_5ZugdRXasLfWBypHi93Fk
                 */
                token_id?: string;
            };
            /**
             * User-provided note about this synchronization
             */
            note?: string;
            post_sync_checklist?: /* What is left to do in the destination after this sync, as a checklist. */ BlueprintDeploymentPostSyncChecklist;
            /**
             * Outcome of this deployment
             */
            status?: "IN_PROGRESS" | "SUCCESS" | "PARTIAL_SUCCESS" | "FAILED";
            /**
             * The merge plan this deployment applied. Such a deployment reverts through the plan;
             * only a failed or partially applied plan also offers the whole-deployment restore
             * (`snapshot_restore_available`).
             *
             */
            merge_plan_id?: string;
            /**
             * The fail-closed pre-apply snapshot of a merge deployment. Set instead of `snapshot_id`;
             * the whole-deployment restore of a merge deployment restores it.
             *
             */
            merge_snapshot_id?: string;
            /**
             * Merge deployments only (absent otherwise). True when the whole-deployment restore
             * (`POST /v3/blueprint-manifest/blueprints/{blueprint_id}/deployments/{job_id}:restore`) may run for it: its plan ended `failed` or
             * `partially_applied`, the merge snapshot exists, the revert window is open and no
             * restore ran or runs for it. That restore applies every resource the snapshot captured
             * (edits made after the update are overwritten), invalidates the update's merge evidence
             * (the next update plans those resources two-way) and leaves the plan `reverted` or
             * `revert_partial`, after which "Revert this update" is no longer offered. The endpoint
             * answers 409 `merge_snapshot_restore_unavailable` otherwise, and
             * `revert_newer_update_first` when a later deployment changed the destination.
             *
             */
            snapshot_restore_available?: boolean;
            merge_plan_state?: /* Lifecycle state of an update merge plan. */ MergePlanState;
            /**
             * Last moment the merge update of this deployment can be reverted.
             */
            revert_until?: string; // date-time
            /**
             * Restore lifecycle metadata for this deployment.
             */
            restore_details?: {
                /**
                 * Whether this sync changed destination resources in a way that can
                 * be reverted. `false` means the sync completed without create,
                 * update, internal-update, or delete impacts, so there is no revert
                 * action to offer.
                 *
                 */
                has_revertible_changes?: boolean;
                /**
                 * Counts of resource impact values from the V3 apply result.
                 */
                resource_impact_summary?: {
                    create?: number;
                    update?: number;
                    internal_update?: number;
                    delete?: number;
                    no_op?: number;
                    ignored?: number;
                };
                /**
                 * BlueprintInstallationJob id of the most recent restore that ran
                 * against this deployment. Used by the FE to keep the restore-status
                 * badge visible across page reloads. Frontends poll this job to
                 * render the latest restore outcome.
                 *
                 */
                last_restore_job_id?: string;
                /**
                 * Timestamp of the most recent restore that ran against this
                 * deployment. Stamped when the restore sweep finishes. Used by the
                 * FE to show when a sync was reverted.
                 *
                 */
                last_restore_at?: string; // date-time
                /**
                 * Identity of the caller who triggered the most recent restore.
                 * Stamped when the restore sweep finishes. Used by the FE to show
                 * who reverted a sync.
                 *
                 */
                last_restored_by?: {
                    /**
                     * Display name (email or token name) of the restorer.
                     */
                    name?: string;
                    /**
                     * User id of the restorer, when triggered by a user.
                     */
                    user_id?: string;
                };
                /**
                 * Computed server-side from `(job_id, restore_details.last_restore_job_id, installation_status)`.
                 * `available` when the deployment is restorable but has no prior
                 * restore (including pure-create deployments without `snapshot_id`,
                 * reverted via sweep-only);
                 * `in_progress` while an install or restore is running on this
                 * blueprint instance;
                 * `restored` / `partially_restored` / `restore_failed` reflect the
                 * terminal status of the job referenced by `last_restore_job_id`;
                 * `unavailable` means there is no revert action, for example
                 * malformed deployment rows missing `job_id` or no-change syncs.
                 *
                 */
                status?: "available" | "in_progress" | "restored" | "partially_restored" | "restore_failed" | "unavailable";
            };
            /**
             * Deprecated. Use `restore_details.has_revertible_changes`.
             *
             */
            has_revertible_changes?: boolean;
            /**
             * Deprecated. Use `restore_details.last_restore_job_id`.
             *
             */
            last_restore_job_id?: string;
            /**
             * Deprecated. Use `restore_details.status`.
             *
             */
            restore_status?: "available" | "in_progress" | "restored" | "partially_restored" | "restore_failed" | "unavailable";
        }
        /**
         * What is left to do in the destination after this sync, as a checklist.
         */
        export interface BlueprintDeploymentPostSyncChecklist {
            summary: string;
            /**
             * At most 8 steps; enforced by the service boundary.
             */
            steps: {
                kind?: string;
                priority?: "required" | "recommended";
                title: string;
                detail?: string;
                done: boolean;
                /**
                 * At most 20 resources; enforced by the service boundary.
                 */
                resources?: {
                    name: string;
                    type: string;
                    target_id?: string;
                }[];
            }[];
        }
        export interface BlueprintExportJob {
            id?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID;
            events?: BlueprintJobEvent[];
            triggered_at?: string; // date-time
            created_by?: CallerIdentity;
            job_type?: "export";
            blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            status?: "IN_PROGRESS" | "SUCCESS" | "FAILED" | "CANCELED";
            download_file?: S3Reference;
        }
        export interface BlueprintGraphSuggestionAcceptInput {
            /**
             * Ids of suggestions and/or possible problems (`problems[].id`) of the generation.
             */
            suggestion_ids: [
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
        export interface BlueprintGraphSuggestionAcceptance {
            results: BlueprintTestCase[];
            accepted_ids: string /* ^[0-9a-f]{64}$ */[];
        }
        export interface BlueprintGraphSuggestionPage {
            id: string; // uuid
            status: "pending" | "running" | "completed" | "failed";
            created_at: string; // date-time
            error?: {
                /**
                 * Why the generation failed, e.g. `model_unavailable`, `timeout`, `expired`, `not_authorized`, `suggestion_stale`, `no_subjects_in_focus` (a focused generation whose selected resources have no subject in focus).
                 */
                code: string; // ^[a-z0-9_]{1,64}$
                retriable: boolean;
            };
            /**
             * The resource ids the generation was focused on; absent when it covers the whole blueprint.
             */
            resource_ids?: string[];
            prompt_version?: string;
            model?: string;
            digest?: string;
            /**
             * Suggestions of the generation, without the ones already accepted from it.
             */
            total: number;
            /**
             * Suggestions by shape, without the ones already accepted from the generation.
             */
            counts_by_shape: {
                journey_starts_workflow?: number;
                event_sends_email?: number;
                step_logic?: number;
                answer_options?: number;
                process_order?: number;
                catalog_structure?: number;
                other?: number;
            };
            excluded: {
                /**
                 * `shape_unknown` is no longer produced (shapes are open); it remains for stored generations.
                 */
                reason: "invalid" | "unknown_subject" | "shape_unknown" | "not_passing" | "cannot_verify" | "trivial" | "duplicate" | "subsumed";
                count: number;
            }[];
            unreadable: BlueprintTestUnreadableResource[];
            /**
             * Identities only; labels come from the graph when presented. A skipped type subject (one AI pass over every resource of a type) has `node_id` = `resource_id` = `type:<resource_type>`.
             */
            incomplete_subjects: {
                node_id: string;
                resource_id: string;
                resource_type: string;
                /**
                 * `too_large`: only with `flows`, the subject's flow was past the per-generation part cap and never ran.
                 */
                reason: "step_cap" | "input_cap" | "deadline" | "model_error" | "too_large";
            }[];
            /**
             * One page of suggestions. Suggestions accepted from this generation are left out for good, also after their test case is deleted (a new generation offers them again), so a page may hold fewer than `limit` items, even none, while `next_cursor` is present. Paging ends only when `next_cursor` is absent.
             */
            items: Suggestion[];
            /**
             * Possible problems of the generation (at most 50), never counted in `total` or `counts_by_shape`. Only on a completed
             * page requested without `cursor`, filtered by `shape` when given. Problems accepted from this generation are left
             * out, as accepted suggestions are. Absent for generations created before problems existed.
             *
             */
            problems?: /**
             * A possible problem: a proposal the engine evaluated with every clause PASSED or FAILED and at least one FAILED.
             * The configuration may be wrong, or the AI may be. Never counted as a suggestion. The properties of
             * `Suggestion` plus `results`. Accepting its id creates an ordinary v2 test case (without `results`), which
             * reports FAILED on a run until the configuration changes.
             *
             */
            BlueprintGraphSuggestionProblem[];
            /**
             * Possible problems kept by a completed generation (all shapes), without the ones already accepted from it. Absent for older generations.
             */
            problems_total?: number;
            next_cursor?: string;
            /**
             * Coverage per business flow, only on a generation that ran one Luna session per flow. `offered` counts the kept suggestions the flow's run proposed. A failed flow carries its reason: `deadline` (its run ran out of time), `start_failed` (its run could not start), `session_failed`, or `too_large` (the blueprint had more flows than one generation runs; this one never ran and offers nothing).
             */
            flows?: {
                id: string;
                name: string;
                status: "pending" | "running" | "submitted" | "failed";
                reason?: "deadline" | "start_failed" | "session_failed" | "too_large";
                offered: number;
            }[];
            /**
             * Unix seconds by which the generation ends (completed or failed), only with `flows`. Recomputed once the flows are known; poll until shortly after it.
             */
            deadline?: number;
        }
        /**
         * A possible problem: a proposal the engine evaluated with every clause PASSED or FAILED and at least one FAILED.
         * The configuration may be wrong, or the AI may be. Never counted as a suggestion. The properties of
         * `Suggestion` plus `results`. Accepting its id creates an ordinary v2 test case (without `results`), which
         * reports FAILED on a run until the configuration changes.
         *
         */
        export interface BlueprintGraphSuggestionProblem {
            /**
             * sha256 of the canonical clauses.
             */
            id: string; // ^[0-9a-f]{64}$
            shape: /* Suggestion shape. `other` holds suggestions that fit none of the named shapes. */ BlueprintTestCaseShape;
            subject: {
                node_id: string;
                resource_id: string;
                resource_type: string;
                /**
                 * The graph label of the subject.
                 */
                label: string;
            };
            clauses: {
                [name: string]: any;
            }[];
            sentences: /* A translation key and its parameters. The UI renders the text; the server never returns sentences. */ Sentence[];
            titles?: /**
             * An AI-written plain-language title in both UI languages, checked by deterministic guardrails before it is
             * stored. Optional: absent when the title step gave none (or for items stored before titles existed); the UI
             * then renders the sentence. On a test case (schema version 2 only): the title of the suggestion it was accepted
             * from, kept on duplicates.
             *
             */
            BlueprintTestTitles;
            /**
             * An existing v2 test case that already holds every clause of this suggestion.
             */
            covered_by?: {
                case_id: string; // uuid
                title?: string;
            };
            /**
             * Always set on GET, not stored.
             */
            why_code?: "untested_resource" | "new_check";
            main_resource?: BlueprintTestMainResource;
            /**
             * Always set on GET, not stored.
             */
            resource_types?: string[];
            /**
             * One engine result per clause, in clause order (verdict and evidence, as in suite run results).
             */
            results: ClauseResultView[];
        }
        export interface BlueprintGraphSuggestionsStarted {
            generation_id: string; // uuid
            status: "pending";
        }
        /**
         * ID of a blueprint
         * example:
         * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
         */
        export type BlueprintID = string;
        export type BlueprintInstallStatus = "SUCCESS" | "PARTIAL" | "FAILED";
        export interface BlueprintInstallationJob {
            id?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID;
            events?: BlueprintJobEvent[];
            triggered_at?: string; // date-time
            created_by?: CallerIdentity;
            source_drift?: /**
             * V3 live-source plan capture only. Available on the install job and destination
             * blueprint plan. Only confirmed owning-API NotFound/404 reads may be auto-skipped; null, permission,
             * transport, server errors and missing ids remain strict capture failures.
             * Complete details are hydrated from durable storage on authenticated GETs.
             * For source_resources_missing, errors[].data contains missing_count,
             * exclude_count and source_drift_s3_key only. Poll getBlueprintJob even if
             * no destination blueprint was created. Exclude these by starting a new install
             * with the complete exclude_addresses list in options.resources_to_ignore;
             * it includes gone resources and all transitive referrers. Refresh the SOURCE
             * blueprint using syncDependencies, wait for that job, then start a new plan.
             *
             */
            V3SourceDrift;
            job_type?: "install";
            source_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            source_blueprint_type?: "custom" | "file" | "marketplace" | "deploy" | "app";
            source_org_id?: string;
            source_blueprint_file?: string;
            destination_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            destination_org_id?: string;
            /**
             * Blueprint slug for marketplace blueprints
             */
            slug?: string;
            /**
             * Engine used for this install job
             */
            sync_engine?: "terraform" | "v3";
            /**
             * Per-resource live status. Populated only for V3 installs.
             */
            resource_progress?: V3ResourceProgressEntry[];
            options?: BlueprintInstallationJobOptions;
            /**
             * The update merge plan of this job, when it updates journeys by merging.
             */
            merge_plan_id?: string;
            /**
             * What a WAITING_USER_ACTION or REAUTH_REQUIRED job waits for.
             */
            wait_kind?: "plan" | "reauth" | "merge_review";
            /**
             * The earlier merge plan whose choices prefill this job's plan (Refresh or retry).
             */
            prefill_from_merge_plan_id?: string;
            /**
             * The id Refresh reserved for this job's merge plan.
             */
            assigned_merge_plan_id?: string;
            status?: "IN_PROGRESS" | "WAITING_USER_ACTION" | "REAUTH_REQUIRED" | "CANCELED" | "SUCCESS" | "PARTIAL_SUCCESS" | "FAILED";
        }
        export interface BlueprintInstallationJobOptions {
            /**
             * List of resource addresses to ignore changes for. When a resource is marked as create, it will be ignored and not created.
             */
            resources_to_ignore?: string[];
            /**
             * When `true`, the source blueprint's `notes` overwrite the destination
             * blueprint's `notes`. Defaults to `false`, which leaves the
             * destination's notes untouched.
             *
             */
            sync_notes?: boolean;
            /**
             * When `true`, the plan records both sides' values for every changed
             * field of an `update` resource (`impact_on_install_changes`). Read at
             * plan time, so it must be set on `:install`. Defaults to `false`; the
             * values make the plan considerably larger.
             *
             */
            include_field_diffs?: boolean;
        }
        /**
         * [start, end) character offsets into the author's text.
         */
        export type BlueprintInterpretationSpan = [
            number,
            number
        ];
        /**
         * An engine-verified check. Code-assigned id (p<i> or p<i>c<n>); the sentence is a key, never model text.
         */
        export interface BlueprintInterpretedCheck {
            id: string; // ^p[0-9]+(c[0-9]+)?$
            hash: string; // ^[0-9a-f]{64}$
            /**
             * The engine's Clause.
             */
            clause: {
                [name: string]: any;
            };
            sentence: /* A translation key and its parameters. The UI renders the text; the server never returns sentences. */ Sentence;
            result: ClauseResultView;
        }
        /**
         * One part of the author's text in one of three states. span is an integer offset pair into the author's own text.
         */
        export type BlueprintInterpretedPart = /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ {
            index: number;
            span?: /* [start, end) character offsets into the author's text. */ BlueprintInterpretationSpan;
            state: "supported";
            check: /* An engine-verified check. Code-assigned id (p<i> or p<i>c<n>); the sentence is a key, never model text. */ BlueprintInterpretedCheck;
        } | {
            index: number;
            span?: /* [start, end) character offsets into the author's text. */ BlueprintInterpretationSpan;
            state: "ambiguous";
            candidates: [
                /* An engine-verified check. Code-assigned id (p<i> or p<i>c<n>); the sentence is a key, never model text. */ BlueprintInterpretedCheck,
                /* An engine-verified check. Code-assigned id (p<i> or p<i>c<n>); the sentence is a key, never model text. */ BlueprintInterpretedCheck?,
                /* An engine-verified check. Code-assigned id (p<i> or p<i>c<n>); the sentence is a key, never model text. */ BlueprintInterpretedCheck?,
                /* An engine-verified check. Code-assigned id (p<i> or p<i>c<n>); the sentence is a key, never model text. */ BlueprintInterpretedCheck?,
                /* An engine-verified check. Code-assigned id (p<i> or p<i>c<n>); the sentence is a key, never model text. */ BlueprintInterpretedCheck?
            ];
        } | {
            index: number;
            span?: /* [start, end) character offsets into the author's text. */ BlueprintInterpretationSpan;
            state: "unsupported";
            reason: "runtime_behaviour" | "document_content" | "external_system" | "legal_judgement" | "generic_integrity" | "no_matching_resource" | "no_matching_field" | "no_matching_value" | "not_expressible" | "cannot_bind" | "too_vague";
            hint: {
                code: "name_the_resource" | "name_the_field" | "name_the_value" | "split_statement" | "describe_configuration" | "use_health_check" | "rephrase_as_check";
                params: {
                    /**
                     * A node type present in the graph.
                     */
                    type?: string;
                };
            };
        };
        export type BlueprintJob = BlueprintExportJob | BlueprintInstallationJob | BlueprintRestoreJob | BlueprintDependenciesSyncJob | BlueprintVerificationJob;
        export interface BlueprintJobEvent {
            timestamp?: string; // date-time
            message?: string;
            errors?: FormattedError[];
            level?: "info" | "warning" | "error";
            data?: {
                installed_blueprint_id?: /**
                 * ID of a blueprint
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                BlueprintID;
                export_job_id?: /**
                 * ID of a job
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                BlueprintJobID;
                resources?: number;
            };
        }
        /**
         * ID of a job
         * example:
         * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
         */
        export type BlueprintJobID = string;
        /**
         * A single internal note on a blueprint.
         */
        export interface BlueprintNote {
            /**
             * Server-generated note id.
             * example:
             * 3f1c9b0e-2f3a-4a1f-9a3e-6f2b8c7d1e40
             */
            id: string;
            /**
             * Plain-text note body.
             * example:
             * Adjusted the meter-reading journey for the §14a rollout.
             */
            text: string;
            created_at: string; // date-time
            /**
             * Set the first time the note text is edited.
             */
            updated_at?: string; // date-time
            created_by?: CallerIdentity;
        }
        /**
         * Preview data for a blueprint before installation. Stored temporarily with TTL.
         */
        export interface BlueprintPreview {
            /**
             * Unique preview ID
             */
            id: string;
            /**
             * Organization ID
             */
            org_id: string;
            title: string;
            description?: {
                preinstall?: string;
            };
            version?: string;
            slug?: string;
            source_type: "marketplace" | "file";
            /**
             * Engine that must install this preview, detected from the uploaded archive's own format (never from a feature flag or request parameter). `v3` is only reported for a correctly shaped and validly signed V3 package. Clients must install a `v3` preview through `POST /v3/blueprint-manifest/blueprint:install` and a `terraform` preview through `POST /v2/blueprint-manifest/blueprints:install`. Absent only on previews created before format detection shipped; treat an absent value as `terraform`.
             */
            sync_engine?: "terraform" | "v3";
            /**
             * S3 key of the blueprint zip file
             */
            blueprint_file_s3_key: string;
            is_verified: boolean;
            docs_url?: string;
            recommended_apps?: string[];
            required_features?: {
                enabled?: string[];
                disabled?: string[];
            };
            created_at: string; // date-time
            created_by: CallerIdentity;
            /**
             * Whether the blueprint is updating to the latest version in the marketplace
             */
            is_updating: boolean;
            resources: BlueprintResource[];
        }
        export interface BlueprintResource {
            id: /**
             * ID of a blueprint resource
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintResourceID;
            name?: string;
            type: /* Type of the resource */ ResourceNodeType;
            address?: string;
            /**
             * When a resource is marked as root, we'll be able to keep track of it's dependencies
             */
            is_root?: boolean;
            /**
             * when editing a blueprint, this indicates if the resource is ready to be exported and when installing a blueprint, this indicates if the resource is ready to be used
             */
            is_ready?: boolean;
            /**
             * When a resource is marked as hidden, it's used to hide it from the UI
             */
            is_hidden?: boolean;
            /**
             * When a resource is marked as disabled, it will be skipped during export
             */
            is_disabled?: boolean;
            hard_dependencies?: /* Type of the resource */ ResourceNodeType[];
            /**
             * Used to automatically remove resources with hard dependencies and to block deletion of resources with hard dependencies
             */
            parent_resource_ids?: /**
             * ID of a blueprint resource
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintResourceID[];
            /**
             * Terraform addresses this resource references (for dependency-aware ignore)
             */
            depends_on_addresses?: string[];
            impact_on_install?: ("create" | "update" | "internal-update" | "no-op" | "delete" | "ignored" | "error")[];
            /**
             * Fields causing the updates / internal updates on a resource install
             */
            impact_on_install_reason?: string[];
            /**
             * Both sides' values per `impact_on_install_reason` entry. Present only
             * when the install was started with `options.include_field_diffs`.
             *
             */
            impact_on_install_changes?: {
                /**
                 * The matching `impact_on_install_reason` entry.
                 */
                path: string;
                /**
                 * The destination organization's current value. Absent when the
                 * destination has no value there. A value above 4KB is replaced
                 * by the string `__epilot_value_too_large__`.
                 *
                 */
                destination?: any;
                /**
                 * The value the sync would write. Absent when the source drops the field.
                 */
                source?: any;
                /**
                 * True when the destination has no value at this path.
                 */
                added: boolean;
            }[];
            /**
             * Human-readable label per `impact_on_install_reason` entry, keyed by that
             * entry, from the resource type's adapter (config-engine `diff.describe`).
             * Only entries whose label differs from the raw path; absent when the
             * adapter provides none.
             *
             */
            impact_on_install_labels?: {
                [name: string]: string;
            };
            /**
             * One or two lines summarizing the change set, from the resource type's
             * adapter (config-engine `diff.summarize`). Absent when the adapter provides none.
             *
             */
            impact_on_install_summary?: string[];
        }
        export interface BlueprintResourceEnabledChange {
            id: /**
             * ID of a blueprint resource
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintResourceID;
            /**
             * Resource type, shown on the approval card
             */
            type: string;
            /**
             * Resource name, shown on the approval card
             */
            name: string;
            action: "disable" | "enable";
            /**
             * Why this change is proposed, shown on the approval card
             */
            reason?: string;
        }
        /**
         * ID of a blueprint resource
         * example:
         * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
         */
        export type BlueprintResourceID = string;
        export interface BlueprintRestoreJob {
            id?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID;
            events?: BlueprintJobEvent[];
            triggered_at?: string; // date-time
            created_by?: CallerIdentity;
            job_type?: "restore";
            destination_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            destination_org_id?: string;
            /**
             * The install job whose deployment is being reverted. Maps back
             * to the entry in `Blueprint.deployments[]`.
             *
             */
            install_job_id?: string | null;
            /**
             * Set on the revert of a merge update; the plan's state follows the revert.
             */
            merge_plan_id?: string;
            /**
             * The snapshot driving Phase 1 of the restore. Null for sweep-only
             * restores (pure-create deployments with no captured manifest).
             *
             */
            snapshot_id?: string | null;
            sync_engine?: "v3";
            status?: "IN_PROGRESS" | "SUCCESS" | "PARTIAL_SUCCESS" | "FAILED";
            /**
             * Absent while the job is still IN_PROGRESS.
             */
            restore_result?: {
                /**
                 * The snapshot driving Phase 1 of the restore. Null/absent for
                 * sweep-only restores (pure-create deployments with no captured
                 * manifest).
                 *
                 */
                snapshot_id?: string | null;
                resources?: RestoreOutcomeItem[];
                /**
                 * `true` iff at least one entry in `resources` has an effective
                 * action (`action` is `restore` or `delete`). `false` when every
                 * resource would be skipped (all `skip` / `failed`). Consumers
                 * can gate the "Revert sync" confirm button on this — if false,
                 * executing the revert is a no-op.
                 *
                 */
                has_effective_changes?: boolean;
            } | null;
        }
        export interface BlueprintSourceTestOperation {
            operation_kind: "generate" | "execute";
            run: BlueprintTestRun;
        }
        export interface BlueprintSuggestionCheck {
            subject_node_id: string;
            suggestion: {
                shape?: string;
                clauses: {
                    [name: string]: any;
                }[];
            };
        }
        export interface BlueprintSuggestionCheckResult {
            verdict: "offered" | "failed" | "excluded" | "invalid";
            issues: {
                [name: string]: any;
            }[];
            /**
             * With excluded, the first exclusion rule the draft fails.
             */
            reason?: string;
        }
        export interface BlueprintSuggestionGraphQuery {
            tool: "list_subjects" | "graph_summary" | "list_nodes" | "get_node" | "follow_edges" | "list_paths" | "list_operators" | "flow_brief" | "blueprint_outline";
            /**
             * The tool's input. list_subjects: `{ cursor?: string }` (the previous page's `next_cursor`); in a flow-mode part session it lists only the part's subjects. flow_brief (a part session only): `{}`, returns the blueprint brief and the part's flow. blueprint_outline (the plan session only): `{}`, returns the blueprint brief and a one-line-per-subject outline. Called by any other session, flow_brief and blueprint_outline return bad_input.
             */
            input?: {
                [name: string]: any;
            };
        }
        export interface BlueprintSuggestionGraphQueryResult {
            ok: boolean;
            data?: {
                [name: string]: any;
            };
            truncated?: boolean;
            error?: "unknown_node" | "bad_input";
        }
        export interface BlueprintSuggestionPartResult {
            status: "submitted";
            flow_id: string;
        }
        export interface BlueprintSuggestionSubmission {
            /**
             * Every subject from list_subjects, each with its suggestions (an empty array when it has none). Subjects not named here are stored as incomplete.
             */
            subjects: {
                subject_node_id: string;
                suggestions: {
                    [name: string]: any;
                    /**
                     * Optional plain-language title written by the agent. Checked by the same guardrails as generated titles (length, no line breaks, no arrows, quoted names must exist in the configuration); an invalid title is dropped and the suggestion stays untitled. Used for both UI languages.
                     */
                    title?: string;
                }[];
            }[];
        }
        export interface BlueprintSuggestionSubmissionResult {
            status: "completed";
            total: number;
            problems_total: number;
        }
        export interface BlueprintTag {
            id: string;
            blueprint_id: string;
            /**
             * Semantic version for release tags, `sync-<UTC timestamp>` for sync tags, free text for drafts
             */
            name: string;
            kind: /* `release`: a semantic version someone tagged. `sync`: recorded automatically for every sync, named by time, for debugging. `draft`: a saved checkpoint of the resources and the listing text, never published directly. */ BlueprintTagKind;
            note?: string | null;
            status: "building" | "ready" | "failed";
            created_at: string; // date-time
            created_by?: {
                /**
                 * a human readable name of the caller (e.g. user name, token name or email address)
                 * example:
                 * manifest@epilot.cloud
                 */
                name?: any;
                /**
                 * epilot organization id
                 * example:
                 * 911690
                 */
                org_id: string;
                /**
                 * epilot user id, when called by a user
                 * example:
                 * 11001045
                 */
                user_id?: string;
                /**
                 * token id, when called by API token
                 * example:
                 * api_5ZugdRXasLfWBypHi93Fk
                 */
                token_id?: string;
            } | null;
            /**
             * First time a Marketplace listing made this tag live; published tags cannot be deleted
             */
            published_at?: string | null; // date-time
            /**
             * Sync tags are deleted after 90 days; release and draft tags never expire
             */
            expires_at?: string | null; // date-time
            /**
             * The tag a release or draft was built from (`from_tag_id`)
             */
            source_tag_id?: string | null;
            package?: {
                /**
                 * `zip`: the signed package, built once. `manifest`: the resources a sync sent or a draft saved; the download builds the signed zip on first use.
                 */
                format?: "zip" | "manifest";
                job_id?: string | null;
                bucket?: string;
                key?: string;
                error?: string | null;
            } | null;
            /**
             * The sync a `sync` tag was recorded for, or that a release was built from
             */
            sync?: {
                job_id?: string;
                destination_org_id?: string;
                destination_blueprint_id?: string;
                status?: string;
            } | null;
            /**
             * The Marketplace listing text when a release or draft tag was created (a release from a draft or release takes its source's); listing versions from this tag ship it. Not set on sync tags.
             */
            listing?: {
                name?: string;
                slug?: string;
                documentation_url?: string | null;
                teaser_short_description?: string | null;
                teaser_thumbnail?: string | null; // uri
                details_page_title?: string | null;
                details_page_description?: string | null;
                details_page_hero_image?: string | null; // uri
                details_page_carousel?: string /* uri */[] | null;
                resources_section_description?: string | null;
                resources_section_benefits_title?: string | null;
                /**
                 * HTML
                 */
                resources_section_benefits_list?: string | null;
                /**
                 * HTML
                 */
                resources_section_process_details?: string | null;
                partner?: string | null;
                partner_subtext?: string | null;
                partner_logo?: string | null; // uri
                partner_website_link?: string | null;
                last_updated_on?: string | null;
                requires_customer_portal?: boolean | null;
                process_details_section_title?: string | null;
                is_new_blueprint?: boolean | null;
                available_in?: string | null;
                testimonials?: string[] | null;
                installation_link?: string | null;
                installation_slug?: string | null;
                demo_form_link?: string | null;
                order?: number | null;
                categories?: string[] | null;
                main_category?: string[] | null;
                background_color?: string | null; // ^#[0-9a-fA-F]{6}$
                is_paid?: boolean | null;
                is_internal?: boolean | null;
                /**
                 * Webflow item ids of the Resources collection
                 */
                resource_cards?: string[] | null;
                /**
                 * Webflow item ids of the Journeys collection
                 */
                journeys?: string[] | null;
                /**
                 * Webflow item ids of the Compatible Apps collection
                 */
                compatible_apps?: string[] | null;
                /**
                 * Not sent to Webflow; cleared when a version goes live
                 */
                release_notes?: string | null;
            } | null;
            /**
             * Set by listBlueprintTags and getBlueprintTag. `live`: the listing's live version ships this tag. `past`: it was published before.
             */
            marketplace_state?: "live" | "past" | null;
            /**
             * Set by listBlueprintTags and getBlueprintTag. The draft the listing's unsaved changes are compared to.
             */
            is_base?: boolean;
            /**
             * The publish requested with the release (`createBlueprintTag` `publish`); runs once the tag is ready
             */
            publish?: {
                update_note?: string | null;
            } | null;
            /**
             * Outcome of `publish`. A failed publish leaves the tag ready and unpublished.
             */
            publish_result?: {
                status: "published" | "failed";
                at: string; // date-time
                /**
                 * The listing version created for the publish.
                 */
                version_id?: string | null;
                /**
                 * Error code, e.g. `WEBFLOW_PUSH_FAILED`.
                 */
                error?: string | null;
                detail?: string | null;
            } | null;
        }
        /**
         * `major`: an update is not 1:1 for installed organizations (a schema attribute removed, or its technical
         * name or type changed: installs match attributes by name, so the old one stays next to the new one).
         * `minor`: resources added or removed. `patch`: existing resources changed. `none`: nothing changed.
         *
         */
        export type BlueprintTagChangeBump = "major" | "minor" | "patch" | "none";
        export interface BlueprintTagChanges {
            tag_id: string;
            /**
             * The compared tag; null when the blueprint has no release to compare with (every resource is added)
             */
            since: {
                tag_id: string;
                name: string;
                kind: /* `release`: a semantic version someone tagged. `sync`: recorded automatically for every sync, named by time, for debugging. `draft`: a saved checkpoint of the resources and the listing text, never published directly. */ BlueprintTagKind;
                /**
                 * The live version of the blueprint's Marketplace listing
                 */
                live: boolean;
            } | null;
            counts: {
                added: number;
                removed: number;
                changed: number;
                unchanged: number;
            };
            bump: /**
             * `major`: an update is not 1:1 for installed organizations (a schema attribute removed, or its technical
             * name or type changed: installs match attributes by name, so the old one stays next to the new one).
             * `minor`: resources added or removed. `patch`: existing resources changed. `none`: nothing changed.
             *
             */
            BlueprintTagChangeBump;
            /**
             * The next release name for `bump`, from the highest release tag (`1.0.0` without one). Null for a
             * release tag and when nothing changed. Check it is also higher than the version on the Marketplace.
             *
             */
            suggested_version: string | null;
            /**
             * Why `bump`, strongest first
             */
            reasons: {
                bump: /**
                 * `major`: an update is not 1:1 for installed organizations (a schema attribute removed, or its technical
                 * name or type changed: installs match attributes by name, so the old one stays next to the new one).
                 * `minor`: resources added or removed. `patch`: existing resources changed. `none`: nothing changed.
                 *
                 */
                BlueprintTagChangeBump;
                message: string;
                resource?: {
                    type: string;
                    id: string;
                    name: string;
                };
            }[];
            /**
             * Removed, then added, then changed resources; unchanged ones are only counted
             */
            resources: BlueprintTagResourceChange[];
        }
        /**
         * `release`: a semantic version someone tagged. `sync`: recorded automatically for every sync, named by time, for debugging. `draft`: a saved checkpoint of the resources and the listing text, never published directly.
         */
        export type BlueprintTagKind = "release" | "sync" | "draft";
        export interface BlueprintTagResourceChange {
            type: string;
            /**
             * The resource's id in this organization
             */
            id: string;
            name: string;
            change: "added" | "removed" | "changed";
            /**
             * The name in the compared tag, when it differs
             */
            previous_name?: string;
            /**
             * Changed field paths (`changed` only), e.g. `steps`, `logics.0`, `body`
             */
            paths?: string[];
            /**
             * More paths changed than `paths` lists
             */
            paths_truncated?: boolean;
        }
        export interface BlueprintTestCase {
            id: string; // uuid
            blueprint_id: string;
            org_id: string;
            schema_version: 1 | 2;
            revision: number;
            title?: string;
            expectation?: string;
            created_at: string; // date-time
            created_by: CallerIdentity;
            updated_at: string; // date-time
            updated_by: CallerIdentity;
            /**
             * Present only on an explicitly requested immutable deletion revision.
             */
            deleted_at?: string; // date-time
            confirmation?: BlueprintTestCaseConfirmation;
            /**
             * Schema version 2 only. Id-based business clauses (the engine's Clause type).
             */
            clauses?: {
                [name: string]: any;
            }[];
            /**
             * Schema version 2 only. sha256 of the canonical clauses.
             */
            clauses_hash?: string;
            /**
             * Schema version 2 only. The revision at which `clauses` last changed
             */
            clauses_revision?: number;
            /**
             * Schema version 2 only. A Sentence ({key, params}) the UI renders.
             */
            title_key?: {
                [name: string]: any;
            };
            titles?: /**
             * An AI-written plain-language title in both UI languages, checked by deterministic guardrails before it is
             * stored. Optional: absent when the title step gave none (or for items stored before titles existed); the UI
             * then renders the sentence. On a test case (schema version 2 only): the title of the suggestion it was accepted
             * from, kept on duplicates.
             *
             */
            BlueprintTestTitles;
            /**
             * Schema version 2 only. Where the case came from (an accepted suggestion, a migrated v1 case or a confirmed interpretation); see BlueprintTestCaseOrigin.
             */
            origin?: {
                [name: string]: any;
            };
            /**
             * Schema version 1 only. Set when the v1 case could not be migrated to v2 clauses.
             */
            needs_reinterpretation?: {
                reason: string; // ^[a-z0-9_]{1,64}$
            };
        }
        export interface BlueprintTestCaseBatchDeleteInput {
            /**
             * Test case ids must be unique.
             */
            cases: [
                {
                    id: string; // uuid
                    expected_revision: number;
                },
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?,
                {
                    id: string; // uuid
                    expected_revision: number;
                }?
            ];
        }
        export interface BlueprintTestCaseBatchDeleteResult {
            deleted: string[];
            /**
             * The case changed since expected_revision; nothing was deleted for it.
             */
            conflicts: string[];
            /**
             * The case does not exist or was already deleted.
             */
            not_found: string[];
        }
        export interface BlueprintTestCaseConfirmation {
            schema_version: "1";
            interpretation: BlueprintTestInterpretation;
            /**
             * At most 1000 items; enforced by the service boundary.
             */
            catalog: BlueprintTestCatalogEntry[];
            proposal_hash: string; // ^[a-f0-9]{64}$
            expectation_sha256: string; // ^[a-f0-9]{64}$
            interpreter_version: string;
            confirmed_by: CallerIdentity;
            confirmed_at: string; // date-time
            interpreter_execution_id?: string; // uuid
        }
        export interface BlueprintTestCaseInput {
            title: string; // \S
            expectation: string; // \S
        }
        /**
         * Where a v2 case came from (BlueprintTestCase.origin).
         */
        export type BlueprintTestCaseOrigin = /* Where a v2 case came from (BlueprintTestCase.origin). */ {
            kind: "suggestion";
            source: "ai";
            shape: /* Suggestion shape. `other` holds suggestions that fit none of the named shapes. */ BlueprintTestCaseShape;
            suggestion_id: string;
            generation_id: string;
            prompt_version: string;
            model: string;
        } | {
            kind: "migrated_v1";
            from_revision: number;
        } | {
            kind: "interpretation";
            source: "ai";
            interpretation_id: string; // uuid
            prompt_version: string;
            model: string;
            confirmed_clauses_hash: string; // ^[0-9a-f]{64}$
            confirmed_at: string; // date-time
            confirmed_by: CallerIdentity;
        } | {
            kind: "duplicate";
            source_case_id: string; // uuid
            source_revision: number;
        } | {
            kind: "imported";
            source_org_id: string;
            source_blueprint_id: string;
            source_case_id: string; // uuid
            source_revision: number;
            installation_job_id: string;
        };
        export interface BlueprintTestCasePage {
            results: BlueprintTestCase[];
            next_cursor?: string;
        }
        /**
         * Suggestion shape. `other` holds suggestions that fit none of the named shapes.
         */
        export type BlueprintTestCaseShape = "journey_starts_workflow" | "event_sends_email" | "step_logic" | "answer_options" | "process_order" | "catalog_structure" | "other";
        /**
         * `expectation` is required for schema version 1 and must be absent for schema version 2 (title-only rename).
         */
        export interface BlueprintTestCaseUpdate {
            title: string; // \S
            expectation?: string; // \S
            expected_revision: number;
        }
        export interface BlueprintTestCatalogEntry {
            key: string;
            type: string;
            id: string;
            label: string;
            membership_state: "included" | "excluded" | "absent";
            /**
             * At most 4 items; enforced by the service boundary.
             */
            capabilities: ("resource_included" | "resource_references" | "config_enabled" | "workflow_task_required")[];
            /**
             * At most 1000 items; enforced by the service boundary.
             */
            tasks?: {
                key: string;
                label: string;
                /**
                 * At most 1 items; enforced by the service boundary.
                 */
                capabilities: ("workflow_task_required")[];
            }[];
        }
        export interface BlueprintTestCheckResult {
            predicate?: BlueprintTestPredicate;
            resource_key?: string;
            verdict: "PASSED" | "FAILED" | "CANNOT_VERIFY";
            reason: string; // ^[a-z][a-z0-9_]{0,79}$
            path?: string;
            actual?: boolean | string;
        }
        export interface BlueprintTestCoverage {
            covered: number;
            total: number;
            untested: {
                resource_type: string;
                resource_id: string;
                name: string;
            }[];
        }
        export interface BlueprintTestDependencyValidation {
            scope: "related_resources";
            verdict: "PASSED" | "FAILED" | "CANNOT_VERIFY";
            /**
             * At most 256 items; enforced by the service boundary.
             */
            checks: BlueprintTestCheckResult[];
            /**
             * At most 256 items; enforced by the service boundary.
             */
            boundaries: {
                key?: string;
                path?: string;
                reason: string; // ^[a-z][a-z0-9_]{0,79}$
            }[];
            omitted_count: number;
        }
        /**
         * The business flows the plan session proposes. Checked by the service (1 to 11 flows; `name` 3 to 80 characters, `why` at most 200; only subject node ids from the outline). A plan that fails the check is replaced by the candidate flows.
         */
        export interface BlueprintTestFlowPlan {
            flows: {
                name?: string;
                why?: string;
                subject_node_ids?: string[];
            }[];
        }
        export interface BlueprintTestFlowPlanResult {
            status: "accepted";
            /**
             * plan when the submitted plan was used, fallback when the candidate flows were used instead.
             */
            used: "plan" | "fallback";
            /**
             * The number of flows (parts) the generation now writes.
             */
            flows: number;
        }
        export interface BlueprintTestInterpretation {
            schema_version: "1";
            /**
             * At most 32 items; enforced by the service boundary.
             */
            clauses: [
                ({
                    source_text: string;
                    status: "supported";
                    /**
                     * At most 64 items; enforced by the service boundary.
                     */
                    assertions: [
                        BlueprintTestPredicate,
                        ...BlueprintTestPredicate[]
                    ];
                    reason: string;
                } | {
                    source_text: string;
                    status: "unsupported" | "ambiguous";
                    assertions: [
                    ];
                    reason: string;
                }),
                ...({
                    source_text: string;
                    status: "supported";
                    /**
                     * At most 64 items; enforced by the service boundary.
                     */
                    assertions: [
                        BlueprintTestPredicate,
                        ...BlueprintTestPredicate[]
                    ];
                    reason: string;
                } | {
                    source_text: string;
                    status: "unsupported" | "ambiguous";
                    assertions: [
                    ];
                    reason: string;
                })[]
            ];
        }
        export interface BlueprintTestInterpretationConfirmInput {
            /**
             * The chosen candidate of each ambiguous part.
             */
            choices: [
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?,
                {
                    part_index: number;
                    candidate_id: string;
                }?
            ];
            /**
             * Indexes of parts the author leaves out. Every unsupported part must be omitted.
             */
            omit_parts: [
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?,
                number?
            ];
            /**
             * The author confirmed the checks. Required true unless the selection equals the case's confirmed checks.
             */
            confirmed: boolean;
            /**
             * Required when the interpretation rewrites a case; the case revision the author saw.
             */
            expected_revision?: number;
        }
        export interface BlueprintTestInterpretationConfirmation {
            test_case: BlueprintTestCase;
            /**
             * The checks are unchanged, so the case keeps its prior confirmation.
             */
            confirmation_kept: boolean;
        }
        export interface BlueprintTestInterpretationInput {
            /**
             * The author's plain-language test. At most 2000 characters after trimming; longer text is rejected with 400 interpretation_input_too_large, empty text with 400 invalid_request.
             */
            text: string;
            /**
             * Rewrite this case (a v2 interpretation case, or a v1 case flagged needs_reinterpretation).
             */
            test_case_id?: string; // uuid
        }
        export interface BlueprintTestInterpretationProposal {
            schema_version: "1";
            interpretation: BlueprintTestInterpretation;
            /**
             * At most 1000 items; enforced by the service boundary.
             */
            catalog: BlueprintTestCatalogEntry[];
            proposal_hash: string; // ^[a-f0-9]{64}$
            expectation_sha256: string; // ^[a-f0-9]{64}$
            interpreter_version: string;
            interpreter_execution_id?: string; // uuid
        }
        export interface BlueprintTestInterpretationResult {
            id: string; // uuid
            status: "pending" | "running" | "completed" | "failed";
            created_at: string; // date-time
            /**
             * The author's own text, as submitted (trimmed).
             */
            text: string;
            /**
             * The case this interpretation rewrites.
             */
            test_case_id?: string; // uuid
            parts: [
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?,
                /* One part of the author's text in one of three states. span is an integer offset pair into the author's own text. */ BlueprintInterpretedPart?
            ];
            /**
             * Parts the model proposed beyond the caps or that could not be verified at all.
             */
            dropped: number;
            /**
             * With test_case_id. Every part is supported and the checks equal the case's confirmed checks.
             */
            unchanged?: boolean;
            unreadable: BlueprintTestUnreadableResource[];
            prompt_version?: string;
            model?: string;
            error?: {
                code: "interpretation_too_complex" | "model_unavailable" | "timeout" | "expired" | "worker_failed" | "not_authorized" | "invoke_failed";
                retriable: boolean;
            };
            /**
             * Set once the interpretation was confirmed; the case it became.
             */
            accepted_case_id?: string; // uuid
        }
        export interface BlueprintTestInterpretationStarted {
            interpretation_id: string; // uuid
            status: "pending";
        }
        export interface BlueprintTestMainResource {
            type: string;
            id: string;
            name: string;
        }
        export type BlueprintTestPredicate = {
            operator: "resource_included";
            target_key: string;
        } | {
            operator: "resource_references";
            target_key: string;
            expected_target_key: string;
        } | {
            operator: "config_enabled";
            target_key: string;
        } | {
            operator: "workflow_task_required";
            target_key: string;
            task_key: string;
        };
        export interface BlueprintTestResourceEvidence {
            type: string;
            id: string;
            key: string;
            membership_state: "included" | "excluded" | "absent";
            source_state: "read" | "source_unreadable" | "unsupported" | "not_read";
            checked_at?: string; // date-time
            fingerprint?: string; // ^[a-f0-9]{64}$
            /**
             * At most 10000 items; enforced by the service boundary.
             */
            references: {
                target_key: string;
                path: string;
                /**
                 * At most 1000 items; enforced by the service boundary.
                 */
                candidate_target_keys?: string[];
            }[];
            dependency_coverage: "complete" | "incomplete";
            enabled?: {
                path: string;
                value: boolean;
            };
            tasks_complete?: boolean;
            /**
             * At most 1000 items; enforced by the service boundary.
             */
            tasks: {
                key: string;
                path: string;
                required?: boolean;
                manual: boolean;
                task_type?: "MANUAL" | "AUTOMATION" | "DECISION" | "AI_AGENT";
            }[];
        }
        export interface BlueprintTestRun {
            id: string; // uuid
            org_id: string;
            blueprint_id: string;
            incarnation_id: string; // uuid
            test_case_id: string; // uuid
            test_revision: number;
            expectation: string;
            title: string;
            created_by: CallerIdentity;
            created_at: string; // date-time
            expires_at: string; // date-time
            status: "queued" | "running" | "completed" | "failed";
            confirmation_hash?: string; // ^[a-f0-9]{64}$
            membership_fingerprint?: string; // ^[a-f0-9]{64}$
            result?: BlueprintTestRunResult;
            error?: {
                code: "expired" | "timeout" | "invoke_failed" | "worker_failed";
            };
            superseded?: boolean;
            stale: boolean;
        }
        export interface BlueprintTestRunError {
            status: number;
            code: "invalid_request" | "unauthorized" | "forbidden" | "not_found" | "conflict" | "checks_already_confirmed" | "confirmation_required" | "portable_test_unavailable" | "active_run" | "org_run_limit" | "session_expiring" | "credential_invalid" | "permissions_unavailable" | "permission_denied" | "feature_unavailable" | "run_unavailable" | "storage_conflict" | "v2_case";
            /**
             * Sent with v2_case (false); a v2 case runs through the test suite.
             */
            retriable?: boolean;
            active_run_id?: string; // uuid
            retry_after_seconds?: number;
        }
        export interface BlueprintTestRunInput {
            expected_revision: number;
        }
        export interface BlueprintTestRunPage {
            /**
             * At most 50 items; pages may end early at a 2MiB JSON byte budget. Follow next_cursor to continue without skipped runs.
             */
            results: BlueprintTestRun[];
            next_cursor?: string;
        }
        export interface BlueprintTestRunResult {
            verdict: "PASSED" | "FAILED" | "CANNOT_VERIFY";
            /**
             * At most 10000 items; enforced by the service boundary.
             */
            checks: BlueprintTestCheckResult[];
            coverage: {
                complete: boolean;
                /**
                 * At most 10000 items; enforced by the service boundary.
                 */
                boundaries: {
                    key?: string;
                    path?: string;
                    reason: string; // ^[a-z][a-z0-9_]{0,79}$
                }[];
                supported_clauses: number;
                total_clauses: number;
            };
            fingerprints: {
                [name: string]: string; // ^[a-f0-9]{64}$
            };
            evaluator_version: "1";
            checked_at: string; // date-time
            /**
             * At most 1000 items; enforced by the service boundary.
             */
            evidence?: BlueprintTestResourceEvidence[];
            evidence_omitted_count: number;
            dependency_validation?: BlueprintTestDependencyValidation;
            interpretation_proposal?: BlueprintTestInterpretationProposal;
            requires_confirmation?: true;
        }
        export interface BlueprintTestSuite {
            cases: {
                case: BlueprintTestCase;
                latest?: CaseResultRow;
                main_resource?: BlueprintTestMainResource;
                resource_types?: string[];
                resource_count?: number;
                /**
                 * The distinct blueprint resource ids the case's clauses name (anchors and assertion targets), resolved through lineage where the blueprint knows the resource. Best effort; empty for schema version 1 cases or when nothing is known.
                 */
                resource_ids?: string[];
            }[];
            summary: /* Over all cases of the blueprint, not only the page. v1 cases count as needs_reinterpretation when migration flagged them, otherwise as never_run. */ BlueprintTestSuiteSummary;
            active_run?: SuiteRun;
            last_run?: SuiteRun;
            /**
             * The blueprint's newest suggestion generation (current incarnation). `running` while queued or generating,
             * `finished` once completed (read it via the suggestions endpoint). Omitted when there is none, or the newest
             * one failed, expired or belongs to an older incarnation.
             *
             */
            latest_suggestions?: {
                generation_id: string; // uuid
                status: "running" | "finished";
                created_at: string; // date-time
            };
            coverage?: BlueprintTestCoverage;
            next_cursor?: string;
        }
        export interface BlueprintTestSuiteError {
            status: number;
            code: "invalid_request" | "unauthorized" | "forbidden" | "not_found" | "conflict" | "credential_invalid" | "permissions_unavailable" | "permission_denied" | "feature_unavailable" | "session_expiring" | "storage_conflict" | "suite_unavailable" | "v2_case" | "active_generation" | "active_suite_run" | "org_run_limit" | "suggestions_stale" | "unknown_suggestion" | "suggestion_acceptance_changed" | "suggestion_input_too_large" | "generation_not_running" | "generation_submitting" | "session_mismatch" | "session_not_ready" | "plan_not_running" | "part_not_running" | "part_submitted" | "invalid_clauses" | "not_implemented" | "interpretation_input_too_large" | "interpretation_incomplete" | "interpretation_not_ready" | "interpretation_used" | "confirmation_required" | "no_subjects_in_focus";
            /**
             * Whether repeating the same request later can succeed.
             */
            retriable: boolean;
            /**
             * With active_suite_run.
             */
            active_run_id?: string; // uuid
            /**
             * With active_generation, when known. The generation or interpretation that is running.
             */
            generation_id?: string; // uuid
            /**
             * With org_run_limit and storage_conflict; also sent as the retry-after header.
             */
            retry_after_seconds?: number;
            /**
             * With suggestions_stale. The requested suggestion ids that are test cases now.
             */
            accepted_ids?: string /* ^[0-9a-f]{64}$ */[];
            /**
             * With unknown_suggestion. How many requested ids the generation does not have, counting ids accepted from it whose test case has since been deleted.
             */
            count?: number;
        }
        /**
         * Over all cases of the blueprint, not only the page. v1 cases count as needs_reinterpretation when migration flagged them, otherwise as never_run.
         */
        export interface BlueprintTestSuiteSummary {
            passed: number;
            failed: number;
            cannot_verify: number;
            never_run: number;
            stale: number;
            needs_reinterpretation: number;
        }
        /**
         * An AI-written plain-language title in both UI languages, checked by deterministic guardrails before it is
         * stored. Optional: absent when the title step gave none (or for items stored before titles existed); the UI
         * then renders the sentence. On a test case (schema version 2 only): the title of the suggestion it was accepted
         * from, kept on duplicates.
         *
         */
        export interface BlueprintTestTitles {
            en: string;
            de: string;
        }
        export interface BlueprintTestUnreadableResource {
            type: string;
            id: string;
            reason: string; // ^(empty_payload|invalid_payload|fetch_failed|http_\d{3})$
        }
        export interface BlueprintV1TestCaseMigration {
            migrated: number;
            needs_reinterpretation: number;
            cases: ({
                case_id: string;
                result: "migrated";
                clauses: {
                    [name: string]: any;
                }[];
            } | {
                case_id: string;
                result: "needs_reinterpretation";
                reason: string; // ^[a-z0-9_]{1,64}$
            })[];
        }
        export interface BlueprintVerificationJob {
            id?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID;
            events?: BlueprintJobEvent[];
            triggered_at?: string; // date-time
            created_by?: CallerIdentity;
            job_type?: "verification";
            source_org_id?: string;
            source_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            destination_org_id?: string;
            destination_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            /**
             * Install job this verification is checking, when known.
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            installation_job_id?: string;
            /**
             * Install engine used by the linked installation job, when known.
             */
            sync_engine?: "terraform" | "v3";
            status?: "IN_PROGRESS" | "SUCCESS" | "PARTIAL_SUCCESS" | "FAILED";
            summary?: VerificationSummary;
            resource_results?: ResourceVerificationResult[];
            /**
             * S3 key for detailed results when too large for inline storage.
             */
            resource_results_s3_key?: string;
        }
        /**
         * Bulk install parent. Never carries target auth tokens.
         */
        export interface BulkInstall {
            bulk_job_id?: string;
            source_org_id?: string;
            source_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            status?: /**
             * Aggregate status for a bulk install or one of its targets.
             * - `QUEUED`: not started yet
             * - `IN_PROGRESS`: at least one target queued/in-progress, not all done
             * - `SUCCESS`: all targets succeeded
             * - `PARTIAL_SUCCESS`: all targets terminal with a mix of success/partial/failure
             * - `FAILED`: all targets terminal and none succeeded or partially succeeded
             * - `REVIEW_REQUIRED` (targets only): the update merges journeys and waits for review in the
             *   update wizard (`merge_plan_id`). Terminal for the bulk install, which never applies it.
             *
             */
            BulkInstallStatus;
            target_count?: number;
            max_concurrency?: number;
            counts?: /* Tally of target rows by status. Recomputed from target rows on each transition. */ BulkInstallCounts;
            slug?: string;
            options?: BlueprintInstallationJobOptions;
            created_at?: string; // date-time
            updated_at?: string; // date-time
        }
        /**
         * Tally of target rows by status. Recomputed from target rows on each transition.
         */
        export interface BulkInstallCounts {
            queued?: number;
            in_progress?: number;
            success?: number;
            partial_success?: number;
            failed?: number;
            review_required?: number;
        }
        export interface BulkInstallCreateRequest {
            /**
             * The org that owns the source blueprint. Optional; defaults to the caller org and,
             * if provided, must equal it — source reads use the caller's token, and the bulk job
             * is owned/polled by the caller org. A different value is rejected with 400.
             *
             */
            source_org_id?: string;
            source_blueprint_id: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            /**
             * Maximum number of concurrently active child installs.
             */
            max_concurrency?: number;
            slug?: string;
            options?: BlueprintInstallationJobOptions;
            targets: [
                BulkInstallTargetInput,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?,
                BulkInstallTargetInput?
            ];
        }
        /**
         * Aggregate status for a bulk install or one of its targets.
         * - `QUEUED`: not started yet
         * - `IN_PROGRESS`: at least one target queued/in-progress, not all done
         * - `SUCCESS`: all targets succeeded
         * - `PARTIAL_SUCCESS`: all targets terminal with a mix of success/partial/failure
         * - `FAILED`: all targets terminal and none succeeded or partially succeeded
         * - `REVIEW_REQUIRED` (targets only): the update merges journeys and waits for review in the
         *   update wizard (`merge_plan_id`). Terminal for the bulk install, which never applies it.
         *
         */
        export type BulkInstallStatus = "QUEUED" | "IN_PROGRESS" | "SUCCESS" | "PARTIAL_SUCCESS" | "FAILED" | "REVIEW_REQUIRED";
        /**
         * A single destination of a bulk install. `job` is the hydrated latest child
         * install job derived from `job_ids.at(-1)`. Auth tokens are never stored or returned.
         *
         */
        export interface BulkInstallTarget {
            bulk_job_id?: string;
            destination_org_id?: string;
            destination_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            status?: /**
             * Aggregate status for a bulk install or one of its targets.
             * - `QUEUED`: not started yet
             * - `IN_PROGRESS`: at least one target queued/in-progress, not all done
             * - `SUCCESS`: all targets succeeded
             * - `PARTIAL_SUCCESS`: all targets terminal with a mix of success/partial/failure
             * - `FAILED`: all targets terminal and none succeeded or partially succeeded
             * - `REVIEW_REQUIRED` (targets only): the update merges journeys and waits for review in the
             *   update wizard (`merge_plan_id`). Terminal for the bulk install, which never applies it.
             *
             */
            BulkInstallStatus;
            job_ids?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID[];
            /**
             * The merge plan to review when `status` is `REVIEW_REQUIRED`.
             */
            merge_plan_id?: string;
            created_at?: string; // date-time
            updated_at?: string; // date-time
            /**
             * The hydrated latest child install job (`job_ids.at(-1)`), when present.
             */
            job?: {
                id?: /**
                 * ID of a job
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                BlueprintJobID;
                events?: BlueprintJobEvent[];
                triggered_at?: string; // date-time
                created_by?: CallerIdentity;
                source_drift?: /**
                 * V3 live-source plan capture only. Available on the install job and destination
                 * blueprint plan. Only confirmed owning-API NotFound/404 reads may be auto-skipped; null, permission,
                 * transport, server errors and missing ids remain strict capture failures.
                 * Complete details are hydrated from durable storage on authenticated GETs.
                 * For source_resources_missing, errors[].data contains missing_count,
                 * exclude_count and source_drift_s3_key only. Poll getBlueprintJob even if
                 * no destination blueprint was created. Exclude these by starting a new install
                 * with the complete exclude_addresses list in options.resources_to_ignore;
                 * it includes gone resources and all transitive referrers. Refresh the SOURCE
                 * blueprint using syncDependencies, wait for that job, then start a new plan.
                 *
                 */
                V3SourceDrift;
                job_type?: "install";
                source_blueprint_id?: /**
                 * ID of a blueprint
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                BlueprintID;
                source_blueprint_type?: "custom" | "file" | "marketplace" | "deploy" | "app";
                source_org_id?: string;
                source_blueprint_file?: string;
                destination_blueprint_id?: /**
                 * ID of a blueprint
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                BlueprintID;
                destination_org_id?: string;
                /**
                 * Blueprint slug for marketplace blueprints
                 */
                slug?: string;
                /**
                 * Engine used for this install job
                 */
                sync_engine?: "terraform" | "v3";
                /**
                 * Per-resource live status. Populated only for V3 installs.
                 */
                resource_progress?: V3ResourceProgressEntry[];
                options?: BlueprintInstallationJobOptions;
                /**
                 * The update merge plan of this job, when it updates journeys by merging.
                 */
                merge_plan_id?: string;
                /**
                 * What a WAITING_USER_ACTION or REAUTH_REQUIRED job waits for.
                 */
                wait_kind?: "plan" | "reauth" | "merge_review";
                /**
                 * The earlier merge plan whose choices prefill this job's plan (Refresh or retry).
                 */
                prefill_from_merge_plan_id?: string;
                /**
                 * The id Refresh reserved for this job's merge plan.
                 */
                assigned_merge_plan_id?: string;
                status?: "IN_PROGRESS" | "WAITING_USER_ACTION" | "REAUTH_REQUIRED" | "CANCELED" | "SUCCESS" | "PARTIAL_SUCCESS" | "FAILED";
            } | null;
        }
        export interface BulkInstallTargetInput {
            destination_org_id: string;
            /**
             * Blueprint instance to install into. Optional, but when present it must be non-empty and not
             * blank: an empty or whitespace-only value is rejected with a 400 whose body carries
             * `code: destination_blueprint_instance_required`.
             *
             */
            destination_blueprint_id?: string;
            /**
             * Write-only org-scoped token for the destination org. Never persisted or returned.
             */
            destination_auth_token: string;
        }
        export interface BulkInstallTargetList {
            results?: /**
             * A single destination of a bulk install. `job` is the hydrated latest child
             * install job derived from `job_ids.at(-1)`. Auth tokens are never stored or returned.
             *
             */
            BulkInstallTarget[];
            /**
             * Opaque cursor for the next page. Absent on the last page.
             */
            next_cursor?: string;
        }
        export interface CallerIdentity {
            /**
             * a human readable name of the caller (e.g. user name, token name or email address)
             * example:
             * manifest@epilot.cloud
             */
            name?: any;
            /**
             * epilot organization id
             * example:
             * 911690
             */
            org_id: string;
            /**
             * epilot user id, when called by a user
             * example:
             * 11001045
             */
            user_id?: string;
            /**
             * token id, when called by API token
             * example:
             * api_5ZugdRXasLfWBypHi93Fk
             */
            token_id?: string;
        }
        export interface CaseResultRow {
            case_id: string; // uuid
            case_revision: number;
            clauses_hash: string;
            membership_fingerprint: string;
            /**
             * stale means the result no longer describes the current case revision, clauses or blueprint membership; a stale result carries no verdicts.
             */
            status: "PASSED" | "FAILED" | "CANNOT_VERIFY" | "stale";
            /**
             * no_clauses means the case has no clauses, so nothing was verified.
             */
            reason?: "no_clauses";
            results: ClauseResultView[];
            run_id?: string; // uuid
            finished_at?: string; // date-time
        }
        export interface ClauseEvidenceView {
            node_id: string;
            resource_id: string;
            resource_type: string;
            label: string;
            path?: string;
            expected?: any;
            actual?: any;
        }
        export interface ClauseResultView {
            clause_id: string;
            verdict: "PASSED" | "FAILED" | "CANNOT_VERIFY";
            /**
             * A reason code (for example an engine CANNOT_VERIFY reason, or stale).
             */
            reason?: string;
            sentence: /* A translation key and its parameters. The UI renders the text; the server never returns sentences. */ Sentence;
            /**
             * Sorted by node id, then path.
             */
            evidence: [
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?,
                ClauseEvidenceView?
            ];
            evidence_truncated?: boolean;
            candidates?: string[];
        }
        export interface CommonBlueprintFields {
            source_drift?: /**
             * V3 live-source plan capture only. Available on the install job and destination
             * blueprint plan. Only confirmed owning-API NotFound/404 reads may be auto-skipped; null, permission,
             * transport, server errors and missing ids remain strict capture failures.
             * Complete details are hydrated from durable storage on authenticated GETs.
             * For source_resources_missing, errors[].data contains missing_count,
             * exclude_count and source_drift_s3_key only. Poll getBlueprintJob even if
             * no destination blueprint was created. Exclude these by starting a new install
             * with the complete exclude_addresses list in options.resources_to_ignore;
             * it includes gone resources and all transitive referrers. Refresh the SOURCE
             * blueprint using syncDependencies, wait for that job, then start a new plan.
             *
             */
            V3SourceDrift;
            id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            title: string;
            slug?: string;
            description?: {
                /**
                 * Markdown content shown before starting to install the blueprint
                 * example:
                 * This is the content of the preinstall.md file which contains the blueprint description.
                 *
                 */
                preinstall?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the postinstall.md file
                 *
                 */
                postinstall?: string;
            };
            /**
             * Internal collaboration notes, oldest first. Each entry is stamped with
             * its author and creation time server-side; an edit rewrites only `text`
             * and stamps `updated_at`, so the history of who noted what stays intact.
             * Written via `addBlueprintNote` / `updateBlueprintNote` /
             * `deleteBlueprintNote`, not by `updateBlueprint`.
             *
             * Available on every blueprint including marketplace ones (whose
             * `description` is read-only), and never included in the published
             * marketplace package — see `buildMetadata` in
             * `services/blueprint-v3/published-blueprint.ts`. Carried to a
             * destination org only when an install/sync passes
             * `options.sync_notes: true`.
             *
             */
            notes?: /* A single internal note on a blueprint. */ BlueprintNote[];
            version?: string;
            deployments?: BlueprintDeployment[];
            /**
             * Whether the blueprint is verified by epilot
             */
            is_verified?: boolean;
            latest_verification?: LatestBlueprintVerification;
            /**
             * Resource addresses excluded during the latest install/update and ignored by verification.
             */
            ignored_resource_addresses?: string[];
            /**
             * Resources the source blueprint had disabled when it was last synced into this one. They are not
             * listed in `resources`, but a dependency refresh in this org keeps any matching resource it
             * rediscovers disabled, so they are not shipped onward by the next sync.
             *
             */
            excluded_source_resources?: ExcludedSourceResource[];
            installation_status?: "IN_PROGRESS" | "CANCELED" | "PARTIAL" | "SUCCESS" | "FAILED";
            /**
             * ID of the restore (revert) job currently holding a lock on this
             * blueprint instance's resources, or null/absent when no revert is
             * running. Deliberately separate from `installation_status`: installs
             * and reverts stay decoupled, so a revert must not overwrite install
             * health — `installation_status` keeps reflecting the actual install
             * outcome (and drives the install badge in the Blueprints overview)
             * for the duration of the revert.
             *
             */
            active_restore_job_id?: string | null;
            /**
             * ISO timestamp of when the current restore lock
             * (`active_restore_job_id`) was acquired, or null/absent when no revert
             * is running. Written and cleared alongside `active_restore_job_id`.
             * Lets the lock self-expire: a lock older than the staleness threshold
             * (whose job never completed the sweep, e.g. the state machine was
             * aborted) is treated as stale so a new revert can proceed instead of
             * being blocked forever.
             *
             */
            active_restore_started_at?: string | null; // date-time
            created_at?: string; // date-time
            updated_at?: string; // date-time
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            installation_job_ids?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID[];
            /**
             * ID of the blueprint that brought this blueprint to the destination org (deployed or installed)
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            source_blueprint_id?: string;
            /**
             * Whether the blueprint is archived (soft-deleted). Archived blueprints are hidden from the main list.
             */
            archived?: boolean;
            /**
             * URL to the blueprint documentation
             */
            docs_url?: string;
            /**
             * List of recommended app IDs for the blueprint
             */
            recommended_apps?: string[];
            /**
             * Feature constraints for blueprint installation
             */
            required_features?: {
                /**
                 * Features that must be enabled in the target org
                 */
                enabled?: string[];
                /**
                 * Features that must be disabled in the target org
                 */
                disabled?: string[];
            };
            /**
             * Custom name for the exported zip file
             */
            zip_file_name?: string;
        }
        export interface CommonBlueprintJobFields {
            id?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID;
            events?: BlueprintJobEvent[];
            triggered_at?: string; // date-time
            created_by?: CallerIdentity;
        }
        export interface CommonImportFields {
            source_type?: ManifestSource;
            /**
             * An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import
             */
            imported_resources?: /* An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import */ RootResourceNode[] | RootResourceNode;
            /**
             * An URL to download the imported resources when the resources are too large to be included in the response
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/large.json
             */
            large_imported_resources_url?: string; // uri
        }
        export interface CommonManifestFields {
            manifest_id?: /**
             * ID of an imported / installed manifest
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            ManifestID;
            source_type?: ManifestSource;
            /**
             * example:
             * Solar B2B
             */
            source_blueprint_name?: string;
            /**
             * URL slug of a blueprint from the epilot marketplace
             * example:
             * solar-b2b
             */
            source_blueprint_slug?: string;
            /**
             * Version of the blueprint (semver)
             * example:
             * 1.0.0
             */
            source_blueprint_version?: string;
            pre_install_requirements?: /**
             * List of feature settings that must be enabled before installing the blueprint
             * example:
             * [
             *   "journey_automation",
             *   "ticket-entities",
             *   "advanced_permissions"
             * ]
             */
            PreInstallRequirements;
            /**
             * A URL to download the source blueprint file used to import the blueprint
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/manifest.zip
             */
            source_blueprint_file?: string;
            /**
             * Link to the blueprint documentation
             * example:
             * https://help.epilot.cloud
             */
            docs_link?: string;
            source_blueprint_file_ref?: S3Reference;
            install_status?: BlueprintInstallStatus;
            /**
             * example:
             * This blueprint installation resulted in a partial deployment; some resources were created successfully, but  failed to complete the full resource setup.
             */
            install_status_description?: string;
            /**
             * Whether the manifest comes from a trusted source and is signed by epilot
             */
            is_verified?: boolean;
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            /**
             * Version of the manifest (semver)
             * example:
             * 1.0.0
             */
            manifest_version?: string;
            /**
             * All the resources that were selected to be exported, used to pre-select the resources when updating a sandbox manifest
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/selected_resources.json
             */
            selected_resources_url?: string;
            /**
             * All the resources that were marked as ready by the user
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/ready_imported_resources.json
             */
            ready_imported_resources_url?: string;
            /**
             * Information about the manifest that was deployed from, used to update existing deployments instead of always creating new ones
             */
            deployed_from?: {
                /**
                 * ID of the organization that deployed the manifest
                 */
                source_organization_id?: string;
                /**
                 * ID of the manifest that was deployed
                 */
                source_manifest_id?: string;
                source_organization_type?: "sandbox" | "production";
                /**
                 * When the deployment was last triggered
                 */
                last_triggered_at?: string; // date-time
            };
            /**
             * Information about the manifest that was deployed to, used to update existing deployments instead of always creating new ones
             */
            deployed_to?: {
                /**
                 * ID of the organization that the manifest was deployed to
                 */
                destination_organization_id?: string;
                /**
                 * ID of the manifest that was deployed to
                 */
                destination_manifest_id?: string;
                destination_organization_type?: "sandbox" | "production";
                /**
                 * When the deployment was last triggered
                 */
                last_triggered_at?: string; // date-time
            }[];
        }
        export interface CommonMarkdownFields {
            /**
             * Markdown content part of a manifest file
             */
            markdown?: {
                /**
                 * Markdown content shown before installing the manifest
                 * example:
                 * This is the content of the manifest.md file which contains the manifest descripton.
                 *
                 */
                manifest?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the preinstall.md file
                 *
                 */
                preinstall?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the postinstall.md file
                 *
                 */
                postinstall?: string;
            };
        }
        export interface CommonResourceNode {
            /**
             * ID of the resource
             */
            id: string;
            type: /* Type of the resource */ ResourceNodeType;
            /**
             * Name of the resource
             */
            name?: string;
            /**
             * Source ID of the resource
             */
            source_id?: string;
            /**
             * Whether the resource is virtual
             */
            is_virtual?: boolean;
        }
        export interface ContinueInstallationJobRequest {
            /**
             * List of resource addresses to ignore changes for. When a resource is marked as create, it will be ignored and not created.
             */
            resources_to_ignore?: string[];
            /**
             * When `true`, the source blueprint's `notes` overwrite the destination
             * blueprint's `notes`. Defaults to `false`, which leaves the
             * destination's notes untouched.
             *
             */
            sync_notes?: boolean;
            /**
             * When `true`, the plan records both sides' values for every changed
             * field of an `update` resource (`impact_on_install_changes`). Read at
             * plan time, so it must be set on `:install`. Defaults to `false`; the
             * values make the plan considerably larger.
             *
             */
            include_field_diffs?: boolean;
            /**
             * A freshly issued bearer for the SOURCE organization, used only when resuming a
             * job paused at `REAUTH_REQUIRED` whose source credential also expired. Applies to
             * cross-org installs: apply-time reads such as the authenticated File API fallback
             * for private source files run against the source org, so the destination bearer
             * cannot stand in for them. Omit it to keep the source token the job already has.
             *
             */
            source_auth_token?: string; // password
        }
        export interface CustomBlueprint {
            source_drift?: /**
             * V3 live-source plan capture only. Available on the install job and destination
             * blueprint plan. Only confirmed owning-API NotFound/404 reads may be auto-skipped; null, permission,
             * transport, server errors and missing ids remain strict capture failures.
             * Complete details are hydrated from durable storage on authenticated GETs.
             * For source_resources_missing, errors[].data contains missing_count,
             * exclude_count and source_drift_s3_key only. Poll getBlueprintJob even if
             * no destination blueprint was created. Exclude these by starting a new install
             * with the complete exclude_addresses list in options.resources_to_ignore;
             * it includes gone resources and all transitive referrers. Refresh the SOURCE
             * blueprint using syncDependencies, wait for that job, then start a new plan.
             *
             */
            V3SourceDrift;
            id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            title: string;
            slug?: string;
            description?: {
                /**
                 * Markdown content shown before starting to install the blueprint
                 * example:
                 * This is the content of the preinstall.md file which contains the blueprint description.
                 *
                 */
                preinstall?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the postinstall.md file
                 *
                 */
                postinstall?: string;
            };
            /**
             * Internal collaboration notes, oldest first. Each entry is stamped with
             * its author and creation time server-side; an edit rewrites only `text`
             * and stamps `updated_at`, so the history of who noted what stays intact.
             * Written via `addBlueprintNote` / `updateBlueprintNote` /
             * `deleteBlueprintNote`, not by `updateBlueprint`.
             *
             * Available on every blueprint including marketplace ones (whose
             * `description` is read-only), and never included in the published
             * marketplace package — see `buildMetadata` in
             * `services/blueprint-v3/published-blueprint.ts`. Carried to a
             * destination org only when an install/sync passes
             * `options.sync_notes: true`.
             *
             */
            notes?: /* A single internal note on a blueprint. */ BlueprintNote[];
            version?: string;
            deployments?: BlueprintDeployment[];
            /**
             * Whether the blueprint is verified by epilot
             */
            is_verified?: boolean;
            latest_verification?: LatestBlueprintVerification;
            /**
             * Resource addresses excluded during the latest install/update and ignored by verification.
             */
            ignored_resource_addresses?: string[];
            /**
             * Resources the source blueprint had disabled when it was last synced into this one. They are not
             * listed in `resources`, but a dependency refresh in this org keeps any matching resource it
             * rediscovers disabled, so they are not shipped onward by the next sync.
             *
             */
            excluded_source_resources?: ExcludedSourceResource[];
            installation_status?: "IN_PROGRESS" | "CANCELED" | "PARTIAL" | "SUCCESS" | "FAILED";
            /**
             * ID of the restore (revert) job currently holding a lock on this
             * blueprint instance's resources, or null/absent when no revert is
             * running. Deliberately separate from `installation_status`: installs
             * and reverts stay decoupled, so a revert must not overwrite install
             * health — `installation_status` keeps reflecting the actual install
             * outcome (and drives the install badge in the Blueprints overview)
             * for the duration of the revert.
             *
             */
            active_restore_job_id?: string | null;
            /**
             * ISO timestamp of when the current restore lock
             * (`active_restore_job_id`) was acquired, or null/absent when no revert
             * is running. Written and cleared alongside `active_restore_job_id`.
             * Lets the lock self-expire: a lock older than the staleness threshold
             * (whose job never completed the sweep, e.g. the state machine was
             * aborted) is treated as stale so a new revert can proceed instead of
             * being blocked forever.
             *
             */
            active_restore_started_at?: string | null; // date-time
            created_at?: string; // date-time
            updated_at?: string; // date-time
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            installation_job_ids?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID[];
            /**
             * ID of the blueprint that brought this blueprint to the destination org (deployed or installed)
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            source_blueprint_id?: string;
            /**
             * Whether the blueprint is archived (soft-deleted). Archived blueprints are hidden from the main list.
             */
            archived?: boolean;
            /**
             * URL to the blueprint documentation
             */
            docs_url?: string;
            /**
             * List of recommended app IDs for the blueprint
             */
            recommended_apps?: string[];
            /**
             * Feature constraints for blueprint installation
             */
            required_features?: {
                /**
                 * Features that must be enabled in the target org
                 */
                enabled?: string[];
                /**
                 * Features that must be disabled in the target org
                 */
                disabled?: string[];
            };
            /**
             * Custom name for the exported zip file
             */
            zip_file_name?: string;
            resources?: BlueprintResource[];
            source_type: "custom";
        }
        export interface DeployedBlueprint {
            source_drift?: /**
             * V3 live-source plan capture only. Available on the install job and destination
             * blueprint plan. Only confirmed owning-API NotFound/404 reads may be auto-skipped; null, permission,
             * transport, server errors and missing ids remain strict capture failures.
             * Complete details are hydrated from durable storage on authenticated GETs.
             * For source_resources_missing, errors[].data contains missing_count,
             * exclude_count and source_drift_s3_key only. Poll getBlueprintJob even if
             * no destination blueprint was created. Exclude these by starting a new install
             * with the complete exclude_addresses list in options.resources_to_ignore;
             * it includes gone resources and all transitive referrers. Refresh the SOURCE
             * blueprint using syncDependencies, wait for that job, then start a new plan.
             *
             */
            V3SourceDrift;
            id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            title: string;
            slug?: string;
            description?: {
                /**
                 * Markdown content shown before starting to install the blueprint
                 * example:
                 * This is the content of the preinstall.md file which contains the blueprint description.
                 *
                 */
                preinstall?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the postinstall.md file
                 *
                 */
                postinstall?: string;
            };
            /**
             * Internal collaboration notes, oldest first. Each entry is stamped with
             * its author and creation time server-side; an edit rewrites only `text`
             * and stamps `updated_at`, so the history of who noted what stays intact.
             * Written via `addBlueprintNote` / `updateBlueprintNote` /
             * `deleteBlueprintNote`, not by `updateBlueprint`.
             *
             * Available on every blueprint including marketplace ones (whose
             * `description` is read-only), and never included in the published
             * marketplace package — see `buildMetadata` in
             * `services/blueprint-v3/published-blueprint.ts`. Carried to a
             * destination org only when an install/sync passes
             * `options.sync_notes: true`.
             *
             */
            notes?: /* A single internal note on a blueprint. */ BlueprintNote[];
            version?: string;
            deployments?: BlueprintDeployment[];
            /**
             * Whether the blueprint is verified by epilot
             */
            is_verified?: boolean;
            latest_verification?: LatestBlueprintVerification;
            /**
             * Resource addresses excluded during the latest install/update and ignored by verification.
             */
            ignored_resource_addresses?: string[];
            /**
             * Resources the source blueprint had disabled when it was last synced into this one. They are not
             * listed in `resources`, but a dependency refresh in this org keeps any matching resource it
             * rediscovers disabled, so they are not shipped onward by the next sync.
             *
             */
            excluded_source_resources?: ExcludedSourceResource[];
            installation_status?: "IN_PROGRESS" | "CANCELED" | "PARTIAL" | "SUCCESS" | "FAILED";
            /**
             * ID of the restore (revert) job currently holding a lock on this
             * blueprint instance's resources, or null/absent when no revert is
             * running. Deliberately separate from `installation_status`: installs
             * and reverts stay decoupled, so a revert must not overwrite install
             * health — `installation_status` keeps reflecting the actual install
             * outcome (and drives the install badge in the Blueprints overview)
             * for the duration of the revert.
             *
             */
            active_restore_job_id?: string | null;
            /**
             * ISO timestamp of when the current restore lock
             * (`active_restore_job_id`) was acquired, or null/absent when no revert
             * is running. Written and cleared alongside `active_restore_job_id`.
             * Lets the lock self-expire: a lock older than the staleness threshold
             * (whose job never completed the sweep, e.g. the state machine was
             * aborted) is treated as stale so a new revert can proceed instead of
             * being blocked forever.
             *
             */
            active_restore_started_at?: string | null; // date-time
            created_at?: string; // date-time
            updated_at?: string; // date-time
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            installation_job_ids?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID[];
            /**
             * ID of the blueprint that brought this blueprint to the destination org (deployed or installed)
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            source_blueprint_id?: string;
            /**
             * Whether the blueprint is archived (soft-deleted). Archived blueprints are hidden from the main list.
             */
            archived?: boolean;
            /**
             * URL to the blueprint documentation
             */
            docs_url?: string;
            /**
             * List of recommended app IDs for the blueprint
             */
            recommended_apps?: string[];
            /**
             * Feature constraints for blueprint installation
             */
            required_features?: {
                /**
                 * Features that must be enabled in the target org
                 */
                enabled?: string[];
                /**
                 * Features that must be disabled in the target org
                 */
                disabled?: string[];
            };
            /**
             * Custom name for the exported zip file
             */
            zip_file_name?: string;
            source_type: "deploy";
            resources?: BlueprintResource[];
        }
        export interface DeploymentHealthReport {
            status: "running" | "completed" | "failed";
            job_id: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID;
            blueprint_instance_id: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            destination_org_id: string;
            generated_at: string; // date-time
            /**
             * Presigned link to the rendered HTML report (present once the check completed)
             */
            html_url?: string;
            summary?: {
                resources_scanned?: number;
                unchecked?: number;
                errors?: number;
                warnings?: number;
                infos?: number;
            };
            findings?: HealthFinding[];
            coverage?: HealthScanCoverage;
            /**
             * How the findings compare with the destination's state before this sync. Absent when there is nothing to compare against (the first check of an instance without a pre-sync scan).
             */
            diff?: {
                baseline: {
                    /**
                     * `pre_sync` is a scan taken right before this sync wrote anything; `previous_report` is the instance's last health report, used when no pre-sync scan exists.
                     */
                    source: "pre_sync" | "previous_report";
                    job_id: /**
                     * ID of a job
                     * example:
                     * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                     */
                    BlueprintJobID;
                    generated_at: string; // date-time
                };
                /**
                 * Findings that were not there before the sync (those with `is_new` true).
                 */
                new: number;
                /**
                 * Findings that were already there before the sync.
                 */
                unchanged: number;
                /**
                 * Findings from before the sync that are gone now.
                 */
                resolved: HealthFinding[];
            };
            /**
             * When the automatic second pass runs. It replaces this report.
             */
            recheck_at?: string; // date-time
            /**
             * True when this report comes from the automatic second pass.
             */
            rechecked?: boolean;
            /**
             * Failure reason when status is `failed`.
             */
            error?: string;
        }
        export interface ExcludedSourceResource {
            id: /**
             * ID of a blueprint resource
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintResourceID;
            type: /* Type of the resource */ ResourceNodeType;
            name?: string;
        }
        export interface FieldDiff {
            /**
             * JSON path to the differing field (e.g. "steps[2].name")
             */
            path?: string;
            source_value?: any;
            destination_value?: any;
            diff_type?: "value_changed" | "field_missing_in_destination" | "field_missing_in_source" | "type_mismatch";
        }
        export interface FileBlueprint {
            source_drift?: /**
             * V3 live-source plan capture only. Available on the install job and destination
             * blueprint plan. Only confirmed owning-API NotFound/404 reads may be auto-skipped; null, permission,
             * transport, server errors and missing ids remain strict capture failures.
             * Complete details are hydrated from durable storage on authenticated GETs.
             * For source_resources_missing, errors[].data contains missing_count,
             * exclude_count and source_drift_s3_key only. Poll getBlueprintJob even if
             * no destination blueprint was created. Exclude these by starting a new install
             * with the complete exclude_addresses list in options.resources_to_ignore;
             * it includes gone resources and all transitive referrers. Refresh the SOURCE
             * blueprint using syncDependencies, wait for that job, then start a new plan.
             *
             */
            V3SourceDrift;
            id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            title: string;
            slug?: string;
            description?: {
                /**
                 * Markdown content shown before starting to install the blueprint
                 * example:
                 * This is the content of the preinstall.md file which contains the blueprint description.
                 *
                 */
                preinstall?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the postinstall.md file
                 *
                 */
                postinstall?: string;
            };
            /**
             * Internal collaboration notes, oldest first. Each entry is stamped with
             * its author and creation time server-side; an edit rewrites only `text`
             * and stamps `updated_at`, so the history of who noted what stays intact.
             * Written via `addBlueprintNote` / `updateBlueprintNote` /
             * `deleteBlueprintNote`, not by `updateBlueprint`.
             *
             * Available on every blueprint including marketplace ones (whose
             * `description` is read-only), and never included in the published
             * marketplace package — see `buildMetadata` in
             * `services/blueprint-v3/published-blueprint.ts`. Carried to a
             * destination org only when an install/sync passes
             * `options.sync_notes: true`.
             *
             */
            notes?: /* A single internal note on a blueprint. */ BlueprintNote[];
            version?: string;
            deployments?: BlueprintDeployment[];
            /**
             * Whether the blueprint is verified by epilot
             */
            is_verified?: boolean;
            latest_verification?: LatestBlueprintVerification;
            /**
             * Resource addresses excluded during the latest install/update and ignored by verification.
             */
            ignored_resource_addresses?: string[];
            /**
             * Resources the source blueprint had disabled when it was last synced into this one. They are not
             * listed in `resources`, but a dependency refresh in this org keeps any matching resource it
             * rediscovers disabled, so they are not shipped onward by the next sync.
             *
             */
            excluded_source_resources?: ExcludedSourceResource[];
            installation_status?: "IN_PROGRESS" | "CANCELED" | "PARTIAL" | "SUCCESS" | "FAILED";
            /**
             * ID of the restore (revert) job currently holding a lock on this
             * blueprint instance's resources, or null/absent when no revert is
             * running. Deliberately separate from `installation_status`: installs
             * and reverts stay decoupled, so a revert must not overwrite install
             * health — `installation_status` keeps reflecting the actual install
             * outcome (and drives the install badge in the Blueprints overview)
             * for the duration of the revert.
             *
             */
            active_restore_job_id?: string | null;
            /**
             * ISO timestamp of when the current restore lock
             * (`active_restore_job_id`) was acquired, or null/absent when no revert
             * is running. Written and cleared alongside `active_restore_job_id`.
             * Lets the lock self-expire: a lock older than the staleness threshold
             * (whose job never completed the sweep, e.g. the state machine was
             * aborted) is treated as stale so a new revert can proceed instead of
             * being blocked forever.
             *
             */
            active_restore_started_at?: string | null; // date-time
            created_at?: string; // date-time
            updated_at?: string; // date-time
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            installation_job_ids?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID[];
            /**
             * ID of the blueprint that brought this blueprint to the destination org (deployed or installed)
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            source_blueprint_id?: string;
            /**
             * Whether the blueprint is archived (soft-deleted). Archived blueprints are hidden from the main list.
             */
            archived?: boolean;
            /**
             * URL to the blueprint documentation
             */
            docs_url?: string;
            /**
             * List of recommended app IDs for the blueprint
             */
            recommended_apps?: string[];
            /**
             * Feature constraints for blueprint installation
             */
            required_features?: {
                /**
                 * Features that must be enabled in the target org
                 */
                enabled?: string[];
                /**
                 * Features that must be disabled in the target org
                 */
                disabled?: string[];
            };
            /**
             * Custom name for the exported zip file
             */
            zip_file_name?: string;
            source_type: "file";
            resources?: BlueprintResource[];
        }
        export interface FormattedError {
            error?: string | {
                [key: string]: any;
            };
            code?: FormattedErrorCodes;
            data?: {
                missing_count?: number;
                exclude_count?: number;
                /**
                 * Durable details pointer; authenticated job GET hydrates source_drift with the complete lists.
                 */
                source_drift_s3_key?: string;
                /**
                 * Organization the install could not read, on a source_org_access_denied error.
                 */
                source_org_id?: string;
                formattedResource?: FormattedErrorData;
                resource?: string;
                resourceDependency?: string;
                /**
                 * Another resource that already holds the id the reported resource needs (custom_schema_id_conflict)
                 */
                conflictingResource?: {
                    id?: string;
                    name?: string;
                    type?: string;
                };
                resources?: string[];
                addresses?: string[];
                originalError?: string;
                /**
                 * Existing count behind a quota error, e.g. workflows in the destination organization
                 */
                current?: number;
                /**
                 * Limit behind a quota error
                 */
                max_allowed?: number;
                /**
                 * Resources the plan would add on top of the existing count
                 */
                planned?: number;
                /**
                 * Addresses the caller asked to ignore when that left nothing to install (ignored_resources_exclude_all)
                 */
                root_addresses?: string[];
            };
        }
        export type FormattedErrorCodes = "dependency_extraction" | "resource_not_found" | "resource_fetch_api_error" | "resource_fetch_unknown_error" | "terraform_cli_process_error" | "terraform_import_block_process_error" | "terraform_init_error" | "terraform_validate_error" | "terraform_plan_error" | "terraform_apply_error" | "terraform_show_error" | "generic_error" | "bad_request" | "forbidden" | "conflict" | "not_found" | "undeclared_resource" | "invalid_readonly_attribute" | "invalid_attribute_value" | "unsupported_attribute" | "self_referential_block" | "circular_dependency" | "state_mismatch" | "import_nonexistent_object" | "provider_install_error" | "stale_blueprint" | "workflow_quota_reached" | "entity_mapping_journey_not_in_blueprint" | "missing_required_reference" | "source_resources_missing" | "source_org_access_denied" | "custom_schema_id_conflict" | "custom_schema_check_unavailable" | "ignored_resources_exclude_all" | "no_resources_to_import" | "apply_evidence_requires_instance" | "apply_evidence_disabled";
        export interface FormattedErrorData {
            id?: string;
            name?: string;
            type?: string;
        }
        export interface HealthCheckCoverage {
            check_id: "live_readability" | "referential_integrity" | "install_completeness" | "schema_consistency" | "mapping_integrity" | "execution_readiness" | "spec_conformance";
            status: "completed" | "partial" | "skipped" | "not_applicable";
            scope: "tracked_resources" | "org_wide" | "source_comparison";
            resources_considered: number;
            details: string[];
        }
        export interface HealthFinding {
            /**
             * Whether the finding was absent before this sync. Only set when the report has a `diff`.
             */
            is_new?: boolean;
            check_id: "live_readability" | "referential_integrity" | "install_completeness" | "schema_consistency" | "mapping_integrity" | "execution_readiness" | "catalog_hygiene" | "spec_conformance";
            code: "missing_in_destination" | "fetch_error" | "no_readback" | "unreplaced_source_reference" | "broken_internal_reference" | "dropped_at_install" | "orphaned_group_reference" | "uuid_group_label" | "unreachable_attribute_purpose" | "duplicate_attribute_name" | "duplicate_headline" | "broken_mapping_reference" | "stale_mapping_version" | "mapping_slot_mismatch" | "mapping_parity_mismatch" | "stale_lineage" | "broken_trigger_reference" | "broken_action_reference" | "broken_workflow_step" | "invalid_mapping_target" | "invalid_mapping_source" | "invalid_mapping_version" | "unknown_mapping_attribute" | "workflow_edge_limit" | "dead_purpose_reference" | "purpose_slug_reference" | "doubled_classification_slug" | "broken_portal_reference" | "orphaned_portal_block" | "broken_closing_reason" | "broken_journey_settings" | "unresolved_assignee" | "current_write_invalid" | "duplicate_live_resource" | "missing_file_content" | "file_etag_mismatch" | "incomplete_webhook" | "broken_template_reference" | "orphaned_price" | "duplicate_price" | "inactive_price_in_use" | "cross_org_reference";
            severity: "error" | "warning" | "info";
            resource_type: string;
            lineage_id: string;
            target_id?: string;
            /**
             * Human-readable name of the affected resource
             */
            resource_name?: string;
            message: string;
            /**
             * Mechanical root-cause classification and suggested fix, when determinable
             */
            verdict?: string;
            /**
             * Check-specific evidence, e.g. the JSON path and referenced id of a broken reference.
             */
            evidence?: {
                path?: string;
                referenced_id?: string;
                referenced_type?: string;
                /**
                 * Human-readable name or logical slug of the referenced source resource
                 */
                referenced_name?: string;
                /**
                 * Logical source lineage identity of the referenced resource
                 */
                referenced_lineage_id?: string;
                /**
                 * Destination id that should have replaced the source reference
                 */
                expected_target_id?: string;
                /**
                 * Human-readable description of the exact field carrying the reference
                 */
                reference_kind?: string;
                operation?: string;
                rejection_reason?: string;
                error_message?: string;
                response_status?: number;
            };
        }
        export interface HealthResourceTypeCoverage {
            resource_type: string;
            tracked: number;
            readable_by_lineage: number;
            missing_by_lineage: number;
            read_errors: number;
            unchecked: number;
            specialized_checks: ("live_readability" | "referential_integrity" | "install_completeness" | "schema_consistency" | "mapping_integrity" | "execution_readiness" | "spec_conformance")[];
            /**
             * Type-specific contracts the current scanner explicitly does not claim to validate.
             */
            known_blind_spots: string[];
        }
        export interface HealthScanCoverage {
            checks: HealthCheckCoverage[];
            resource_types: HealthResourceTypeCoverage[];
        }
        /**
         * Summary of an installed marketplace blueprint for version tracking
         */
        export interface InstalledMarketplaceBlueprintItem {
            id: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            /**
             * URL slug of the blueprint from the epilot marketplace
             * example:
             * solar-b2b
             */
            slug: string;
            /**
             * Version of the installed blueprint
             * example:
             * v1.0.0
             */
            version?: string;
            created_at?: string; // date-time
            created_by?: CallerIdentity;
            updated_at?: string; // date-time
            updated_by?: CallerIdentity;
            /**
             * Whether a newer version is available in the marketplace
             * example:
             * true
             */
            has_update_available?: boolean;
            /**
             * The latest version available in the marketplace
             * example:
             * v2.0.0
             */
            latest_marketplace_version?: string;
            /**
             * URL to install/update the blueprint from the marketplace
             */
            installation_link?: string;
        }
        export interface Job {
            job_id?: /**
             * ID of an import or export job (state machine)
             * example:
             * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
             */
            JobID;
            job_status?: JobStatus;
            /**
             * The S3 key of the manifest file
             */
            manifest_file_path?: string;
            message?: string;
            timestamp?: string; // date-time
            /**
             * An URL to download the plan file
             */
            plan_file_content?: string;
            /**
             * An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import
             */
            resources_to_export?: /* An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import */ RootResourceNode[] | RootResourceNode;
            /**
             * An URL to download the resources to export when the resources are too large to be included in the response
             */
            large_resources_to_export_url?: string;
            /**
             * An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import
             */
            resources_to_import?: /* An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import */ RootResourceNode[] | RootResourceNode;
            /**
             * An URL to download the resources to import when the resources are too large to be included in the response
             */
            large_resources_to_import_url?: string;
            resource_replacements?: ResourceReplacement[];
            /**
             * Whether the manifest comes from a trusted source and is signed by epilot
             */
            is_verified?: boolean;
            errors?: FormattedError[];
            source_type?: ManifestSource;
            /**
             * An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import
             */
            imported_resources?: /* An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import */ RootResourceNode[] | RootResourceNode;
            /**
             * An URL to download the imported resources when the resources are too large to be included in the response
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/large.json
             */
            large_imported_resources_url?: string; // uri
            /**
             * Markdown content part of a manifest file
             */
            markdown?: {
                /**
                 * Markdown content shown before installing the manifest
                 * example:
                 * This is the content of the manifest.md file which contains the manifest descripton.
                 *
                 */
                manifest?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the preinstall.md file
                 *
                 */
                preinstall?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the postinstall.md file
                 *
                 */
                postinstall?: string;
            };
            manifest_id?: /**
             * ID of an imported / installed manifest
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            ManifestID;
            /**
             * example:
             * Solar B2B
             */
            source_blueprint_name?: string;
            /**
             * URL slug of a blueprint from the epilot marketplace
             * example:
             * solar-b2b
             */
            source_blueprint_slug?: string;
            /**
             * Version of the blueprint (semver)
             * example:
             * 1.0.0
             */
            source_blueprint_version?: string;
            pre_install_requirements?: /**
             * List of feature settings that must be enabled before installing the blueprint
             * example:
             * [
             *   "journey_automation",
             *   "ticket-entities",
             *   "advanced_permissions"
             * ]
             */
            PreInstallRequirements;
            /**
             * A URL to download the source blueprint file used to import the blueprint
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/manifest.zip
             */
            source_blueprint_file?: string;
            /**
             * Link to the blueprint documentation
             * example:
             * https://help.epilot.cloud
             */
            docs_link?: string;
            source_blueprint_file_ref?: S3Reference;
            install_status?: BlueprintInstallStatus;
            /**
             * example:
             * This blueprint installation resulted in a partial deployment; some resources were created successfully, but  failed to complete the full resource setup.
             */
            install_status_description?: string;
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            /**
             * Version of the manifest (semver)
             * example:
             * 1.0.0
             */
            manifest_version?: string;
            /**
             * All the resources that were selected to be exported, used to pre-select the resources when updating a sandbox manifest
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/selected_resources.json
             */
            selected_resources_url?: string;
            /**
             * All the resources that were marked as ready by the user
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/ready_imported_resources.json
             */
            ready_imported_resources_url?: string;
            /**
             * Information about the manifest that was deployed from, used to update existing deployments instead of always creating new ones
             */
            deployed_from?: {
                /**
                 * ID of the organization that deployed the manifest
                 */
                source_organization_id?: string;
                /**
                 * ID of the manifest that was deployed
                 */
                source_manifest_id?: string;
                source_organization_type?: "sandbox" | "production";
                /**
                 * When the deployment was last triggered
                 */
                last_triggered_at?: string; // date-time
            };
            /**
             * Information about the manifest that was deployed to, used to update existing deployments instead of always creating new ones
             */
            deployed_to?: {
                /**
                 * ID of the organization that the manifest was deployed to
                 */
                destination_organization_id?: string;
                /**
                 * ID of the manifest that was deployed to
                 */
                destination_manifest_id?: string;
                destination_organization_type?: "sandbox" | "production";
                /**
                 * When the deployment was last triggered
                 */
                last_triggered_at?: string; // date-time
            }[];
        }
        /**
         * ID of an import or export job (state machine)
         * example:
         * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
         */
        export type JobID = string;
        export type JobStatus = "PENDING" | "STARTED" | "WAITING_USER_ACTION" | "REAUTH_REQUIRED" | "CANCELED" | "IN_PROGRESS" | "SUCCESS" | "PARTIAL_SUCCESS" | "FAILED";
        export interface LatestBlueprintVerification {
            job_id?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID;
            status?: "IN_PROGRESS" | "SUCCESS" | "PARTIAL_SUCCESS" | "FAILED";
            triggered_at?: string; // date-time
            source_org_id?: string;
            source_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            destination_org_id?: string;
            destination_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            installation_job_id?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID;
            sync_engine?: "terraform" | "v3";
            summary?: VerificationSummary;
        }
        export interface LineageEntry {
            /**
             * Immutable resource identity across orgs
             */
            lineage_id?: string;
            /**
             * Resource ID in the destination org
             */
            target_id?: string;
            resource_type?: /* Type of the resource */ ResourceNodeType;
            blueprint_instance_ids?: string[];
            fidelity?: "full" | "partial";
            last_synced_at?: string; // date-time
        }
        export interface Manifest {
            import_job_id?: /**
             * ID of an import or export job (state machine)
             * example:
             * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
             */
            JobID;
            /**
             * List of job IDs that were used to install the manifest
             */
            previous_jobs_ids?: string[];
            /**
             * List of jobs that were used to install the manifest
             */
            previous_jobs?: Job[];
            manifest_id?: /**
             * ID of an imported / installed manifest
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            ManifestID;
            source_type?: ManifestSource;
            /**
             * example:
             * Solar B2B
             */
            source_blueprint_name?: string;
            /**
             * URL slug of a blueprint from the epilot marketplace
             * example:
             * solar-b2b
             */
            source_blueprint_slug?: string;
            /**
             * Version of the blueprint (semver)
             * example:
             * 1.0.0
             */
            source_blueprint_version?: string;
            pre_install_requirements?: /**
             * List of feature settings that must be enabled before installing the blueprint
             * example:
             * [
             *   "journey_automation",
             *   "ticket-entities",
             *   "advanced_permissions"
             * ]
             */
            PreInstallRequirements;
            /**
             * A URL to download the source blueprint file used to import the blueprint
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/manifest.zip
             */
            source_blueprint_file?: string;
            /**
             * Link to the blueprint documentation
             * example:
             * https://help.epilot.cloud
             */
            docs_link?: string;
            source_blueprint_file_ref?: S3Reference;
            install_status?: BlueprintInstallStatus;
            /**
             * example:
             * This blueprint installation resulted in a partial deployment; some resources were created successfully, but  failed to complete the full resource setup.
             */
            install_status_description?: string;
            /**
             * Whether the manifest comes from a trusted source and is signed by epilot
             */
            is_verified?: boolean;
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            /**
             * Version of the manifest (semver)
             * example:
             * 1.0.0
             */
            manifest_version?: string;
            /**
             * All the resources that were selected to be exported, used to pre-select the resources when updating a sandbox manifest
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/selected_resources.json
             */
            selected_resources_url?: string;
            /**
             * All the resources that were marked as ready by the user
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/ready_imported_resources.json
             */
            ready_imported_resources_url?: string;
            /**
             * Information about the manifest that was deployed from, used to update existing deployments instead of always creating new ones
             */
            deployed_from?: {
                /**
                 * ID of the organization that deployed the manifest
                 */
                source_organization_id?: string;
                /**
                 * ID of the manifest that was deployed
                 */
                source_manifest_id?: string;
                source_organization_type?: "sandbox" | "production";
                /**
                 * When the deployment was last triggered
                 */
                last_triggered_at?: string; // date-time
            };
            /**
             * Information about the manifest that was deployed to, used to update existing deployments instead of always creating new ones
             */
            deployed_to?: {
                /**
                 * ID of the organization that the manifest was deployed to
                 */
                destination_organization_id?: string;
                /**
                 * ID of the manifest that was deployed to
                 */
                destination_manifest_id?: string;
                destination_organization_type?: "sandbox" | "production";
                /**
                 * When the deployment was last triggered
                 */
                last_triggered_at?: string; // date-time
            }[];
            /**
             * Markdown content part of a manifest file
             */
            markdown?: {
                /**
                 * Markdown content shown before installing the manifest
                 * example:
                 * This is the content of the manifest.md file which contains the manifest descripton.
                 *
                 */
                manifest?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the preinstall.md file
                 *
                 */
                preinstall?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the postinstall.md file
                 *
                 */
                postinstall?: string;
            };
            /**
             * An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import
             */
            imported_resources?: /* An array of tree-like JSON objects or a singular tree-like JSON object representing the resources to import */ RootResourceNode[] | RootResourceNode;
            /**
             * An URL to download the imported resources when the resources are too large to be included in the response
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/large.json
             */
            large_imported_resources_url?: string; // uri
            /**
             * When the manifest was first installed (applied)
             */
            created_at?: string; // date-time
            /**
             * When the manifest was last updated (applied)
             */
            updated_at?: string; // date-time
        }
        /**
         * ID of an imported / installed manifest
         * example:
         * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
         */
        export type ManifestID = string;
        export interface ManifestItem {
            manifest_id?: /**
             * ID of an imported / installed manifest
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            ManifestID;
            source_type?: ManifestSource;
            /**
             * example:
             * Solar B2B
             */
            source_blueprint_name?: string;
            /**
             * URL slug of a blueprint from the epilot marketplace
             * example:
             * solar-b2b
             */
            source_blueprint_slug?: string;
            /**
             * Version of the blueprint (semver)
             * example:
             * 1.0.0
             */
            source_blueprint_version?: string;
            pre_install_requirements?: /**
             * List of feature settings that must be enabled before installing the blueprint
             * example:
             * [
             *   "journey_automation",
             *   "ticket-entities",
             *   "advanced_permissions"
             * ]
             */
            PreInstallRequirements;
            /**
             * A URL to download the source blueprint file used to import the blueprint
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/manifest.zip
             */
            source_blueprint_file?: string;
            /**
             * Link to the blueprint documentation
             * example:
             * https://help.epilot.cloud
             */
            docs_link?: string;
            source_blueprint_file_ref?: S3Reference;
            install_status?: BlueprintInstallStatus;
            /**
             * example:
             * This blueprint installation resulted in a partial deployment; some resources were created successfully, but  failed to complete the full resource setup.
             */
            install_status_description?: string;
            /**
             * Whether the manifest comes from a trusted source and is signed by epilot
             */
            is_verified?: boolean;
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            /**
             * Version of the manifest (semver)
             * example:
             * 1.0.0
             */
            manifest_version?: string;
            /**
             * All the resources that were selected to be exported, used to pre-select the resources when updating a sandbox manifest
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/selected_resources.json
             */
            selected_resources_url?: string;
            /**
             * All the resources that were marked as ready by the user
             * example:
             * https://blueprint-manifest-prod.s3.eu-central-1.amazonaws.com/ready_imported_resources.json
             */
            ready_imported_resources_url?: string;
            /**
             * Information about the manifest that was deployed from, used to update existing deployments instead of always creating new ones
             */
            deployed_from?: {
                /**
                 * ID of the organization that deployed the manifest
                 */
                source_organization_id?: string;
                /**
                 * ID of the manifest that was deployed
                 */
                source_manifest_id?: string;
                source_organization_type?: "sandbox" | "production";
                /**
                 * When the deployment was last triggered
                 */
                last_triggered_at?: string; // date-time
            };
            /**
             * Information about the manifest that was deployed to, used to update existing deployments instead of always creating new ones
             */
            deployed_to?: {
                /**
                 * ID of the organization that the manifest was deployed to
                 */
                destination_organization_id?: string;
                /**
                 * ID of the manifest that was deployed to
                 */
                destination_manifest_id?: string;
                destination_organization_type?: "sandbox" | "production";
                /**
                 * When the deployment was last triggered
                 */
                last_triggered_at?: string; // date-time
            }[];
            /**
             * When the manifest was first installed (applied)
             */
            created_at?: string; // date-time
            /**
             * When the manifest was last updated (applied)
             */
            updated_at?: string; // date-time
        }
        export type ManifestSource = "file" | "marketplace" | "sandbox";
        export interface ManifestTimestampFields {
            /**
             * When the manifest was first installed (applied)
             */
            created_at?: string; // date-time
            /**
             * When the manifest was last updated (applied)
             */
            updated_at?: string; // date-time
        }
        export interface MarketplaceBlueprint {
            source_drift?: /**
             * V3 live-source plan capture only. Available on the install job and destination
             * blueprint plan. Only confirmed owning-API NotFound/404 reads may be auto-skipped; null, permission,
             * transport, server errors and missing ids remain strict capture failures.
             * Complete details are hydrated from durable storage on authenticated GETs.
             * For source_resources_missing, errors[].data contains missing_count,
             * exclude_count and source_drift_s3_key only. Poll getBlueprintJob even if
             * no destination blueprint was created. Exclude these by starting a new install
             * with the complete exclude_addresses list in options.resources_to_ignore;
             * it includes gone resources and all transitive referrers. Refresh the SOURCE
             * blueprint using syncDependencies, wait for that job, then start a new plan.
             *
             */
            V3SourceDrift;
            id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintID;
            title: string;
            slug?: string;
            description?: {
                /**
                 * Markdown content shown before starting to install the blueprint
                 * example:
                 * This is the content of the preinstall.md file which contains the blueprint description.
                 *
                 */
                preinstall?: string;
                /**
                 * Markdown content to be displayed when showing the plan to install blueprint
                 * example:
                 * This is the content of the postinstall.md file
                 *
                 */
                postinstall?: string;
            };
            /**
             * Internal collaboration notes, oldest first. Each entry is stamped with
             * its author and creation time server-side; an edit rewrites only `text`
             * and stamps `updated_at`, so the history of who noted what stays intact.
             * Written via `addBlueprintNote` / `updateBlueprintNote` /
             * `deleteBlueprintNote`, not by `updateBlueprint`.
             *
             * Available on every blueprint including marketplace ones (whose
             * `description` is read-only), and never included in the published
             * marketplace package — see `buildMetadata` in
             * `services/blueprint-v3/published-blueprint.ts`. Carried to a
             * destination org only when an install/sync passes
             * `options.sync_notes: true`.
             *
             */
            notes?: /* A single internal note on a blueprint. */ BlueprintNote[];
            version?: string;
            deployments?: BlueprintDeployment[];
            /**
             * Whether the blueprint is verified by epilot
             */
            is_verified?: boolean;
            latest_verification?: LatestBlueprintVerification;
            /**
             * Resource addresses excluded during the latest install/update and ignored by verification.
             */
            ignored_resource_addresses?: string[];
            /**
             * Resources the source blueprint had disabled when it was last synced into this one. They are not
             * listed in `resources`, but a dependency refresh in this org keeps any matching resource it
             * rediscovers disabled, so they are not shipped onward by the next sync.
             *
             */
            excluded_source_resources?: ExcludedSourceResource[];
            installation_status?: "IN_PROGRESS" | "CANCELED" | "PARTIAL" | "SUCCESS" | "FAILED";
            /**
             * ID of the restore (revert) job currently holding a lock on this
             * blueprint instance's resources, or null/absent when no revert is
             * running. Deliberately separate from `installation_status`: installs
             * and reverts stay decoupled, so a revert must not overwrite install
             * health — `installation_status` keeps reflecting the actual install
             * outcome (and drives the install badge in the Blueprints overview)
             * for the duration of the revert.
             *
             */
            active_restore_job_id?: string | null;
            /**
             * ISO timestamp of when the current restore lock
             * (`active_restore_job_id`) was acquired, or null/absent when no revert
             * is running. Written and cleared alongside `active_restore_job_id`.
             * Lets the lock self-expire: a lock older than the staleness threshold
             * (whose job never completed the sweep, e.g. the state machine was
             * aborted) is treated as stale so a new revert can proceed instead of
             * being blocked forever.
             *
             */
            active_restore_started_at?: string | null; // date-time
            created_at?: string; // date-time
            updated_at?: string; // date-time
            created_by?: CallerIdentity;
            updated_by?: CallerIdentity;
            installation_job_ids?: /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintJobID[];
            /**
             * ID of the blueprint that brought this blueprint to the destination org (deployed or installed)
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            source_blueprint_id?: string;
            /**
             * Whether the blueprint is archived (soft-deleted). Archived blueprints are hidden from the main list.
             */
            archived?: boolean;
            /**
             * URL to the blueprint documentation
             */
            docs_url?: string;
            /**
             * List of recommended app IDs for the blueprint
             */
            recommended_apps?: string[];
            /**
             * Feature constraints for blueprint installation
             */
            required_features?: {
                /**
                 * Features that must be enabled in the target org
                 */
                enabled?: string[];
                /**
                 * Features that must be disabled in the target org
                 */
                disabled?: string[];
            };
            /**
             * Custom name for the exported zip file
             */
            zip_file_name?: string;
            source_type: "marketplace";
            resources?: BlueprintResource[];
            /**
             * Whether a newer version is available in the marketplace.
             */
            has_update_available?: boolean;
            /**
             * The latest version available in the marketplace.
             * example:
             * v2.0.0
             */
            latest_marketplace_version?: string;
            /**
             * URL to install/update the blueprint from the marketplace.
             */
            installation_link?: string;
        }
        export interface MarketplaceListing {
            id: string; // uuid
            blueprint_id: string;
            name: string;
            slug: string;
            documentation_url?: string | null;
            teaser_short_description?: string | null;
            teaser_thumbnail?: string | null; // uri
            details_page_title?: string | null;
            details_page_description?: string | null;
            details_page_hero_image?: string | null; // uri
            details_page_carousel?: string /* uri */[] | null;
            resources_section_description?: string | null;
            resources_section_benefits_title?: string | null;
            /**
             * HTML
             */
            resources_section_benefits_list?: string | null;
            /**
             * HTML
             */
            resources_section_process_details?: string | null;
            partner?: string | null;
            partner_subtext?: string | null;
            partner_logo?: string | null; // uri
            partner_website_link?: string | null;
            last_updated_on?: string | null;
            requires_customer_portal?: boolean | null;
            process_details_section_title?: string | null;
            is_new_blueprint?: boolean | null;
            available_in?: string | null;
            testimonials?: string[] | null;
            installation_link?: string | null;
            installation_slug?: string | null;
            demo_form_link?: string | null;
            order?: number | null;
            categories?: string[] | null;
            main_category?: string[] | null;
            background_color?: string | null; // ^#[0-9a-fA-F]{6}$
            is_paid?: boolean | null;
            is_internal?: boolean | null;
            /**
             * Webflow item ids of the Resources collection
             */
            resource_cards?: string[] | null;
            /**
             * Webflow item ids of the Journeys collection
             */
            journeys?: string[] | null;
            /**
             * Webflow item ids of the Compatible Apps collection
             */
            compatible_apps?: string[] | null;
            /**
             * Not sent to Webflow; cleared when a version goes live
             */
            release_notes?: string | null;
            status: "draft" | "live" | "archived";
            created_at?: string; // date-time
            updated_at?: string; // date-time
            /**
             * Snapshot of what is currently live
             */
            live?: {
                version_id?: string;
                version_name?: string | null;
                published_at?: string; // date-time
                installation_link?: string | null;
                content?: MarketplaceListingUpdate;
            } | null;
            /**
             * The newest draft tag of the blueprint; set when a draft is created
             */
            base_tag_id?: string | null;
            /**
             * Set on single-listing responses. The listing text differs from the base draft's saved text or, without a
             * base, from the live version's text.
             *
             */
            has_unsaved_changes?: boolean;
            webflow_item_id?: string | null;
            /**
             * Informational record of the last Webflow push
             */
            webflow_sync?: {
                status?: "ok" | "failed" | "skipped";
                at?: string; // date-time
                error?: string | null;
            } | null;
            /**
             * Mode of the Webflow push in this stage: `draft` (draft mode: new items are created as drafts; existing items get staged changes; nothing is published) or `live`
             */
            marketplace_mode: "draft" | "live";
        }
        export interface MarketplaceListingUpdate {
            name?: string;
            slug?: string;
            documentation_url?: string | null;
            teaser_short_description?: string | null;
            teaser_thumbnail?: string | null; // uri
            details_page_title?: string | null;
            details_page_description?: string | null;
            details_page_hero_image?: string | null; // uri
            details_page_carousel?: string /* uri */[] | null;
            resources_section_description?: string | null;
            resources_section_benefits_title?: string | null;
            /**
             * HTML
             */
            resources_section_benefits_list?: string | null;
            /**
             * HTML
             */
            resources_section_process_details?: string | null;
            partner?: string | null;
            partner_subtext?: string | null;
            partner_logo?: string | null; // uri
            partner_website_link?: string | null;
            last_updated_on?: string | null;
            requires_customer_portal?: boolean | null;
            process_details_section_title?: string | null;
            is_new_blueprint?: boolean | null;
            available_in?: string | null;
            testimonials?: string[] | null;
            installation_link?: string | null;
            installation_slug?: string | null;
            demo_form_link?: string | null;
            order?: number | null;
            categories?: string[] | null;
            main_category?: string[] | null;
            background_color?: string | null; // ^#[0-9a-fA-F]{6}$
            is_paid?: boolean | null;
            is_internal?: boolean | null;
            /**
             * Webflow item ids of the Resources collection
             */
            resource_cards?: string[] | null;
            /**
             * Webflow item ids of the Journeys collection
             */
            journeys?: string[] | null;
            /**
             * Webflow item ids of the Compatible Apps collection
             */
            compatible_apps?: string[] | null;
            /**
             * Not sent to Webflow; cleared when a version goes live
             */
            release_notes?: string | null;
        }
        export interface MarketplaceListingVersion {
            id: string; // uuid
            listing_id: string;
            status: "draft" | "published" | "archived";
            /**
             * Blueprint release tag whose zip this version ships
             */
            tag_id?: string | null;
            /**
             * Name of the tag this version ships
             */
            version_name?: string | null;
            draft_label: string;
            update_note?: string | null;
            resources?: {
                [key: string]: any;
            }[] | null;
            required_features?: string[] | null;
            recommended_apps?: string[] | null;
            created_at: string; // date-time
            published_at?: string | null; // date-time
            created_by?: {
                /**
                 * a human readable name of the caller (e.g. user name, token name or email address)
                 * example:
                 * manifest@epilot.cloud
                 */
                name?: any;
                /**
                 * epilot organization id
                 * example:
                 * 911690
                 */
                org_id: string;
                /**
                 * epilot user id, when called by a user
                 * example:
                 * 11001045
                 */
                user_id?: string;
                /**
                 * token id, when called by API token
                 * example:
                 * api_5ZugdRXasLfWBypHi93Fk
                 */
                token_id?: string;
            } | null;
            published_by?: {
                /**
                 * a human readable name of the caller (e.g. user name, token name or email address)
                 * example:
                 * manifest@epilot.cloud
                 */
                name?: any;
                /**
                 * epilot organization id
                 * example:
                 * 911690
                 */
                org_id: string;
                /**
                 * epilot user id, when called by a user
                 * example:
                 * 11001045
                 */
                user_id?: string;
                /**
                 * token id, when called by API token
                 * example:
                 * api_5ZugdRXasLfWBypHi93Fk
                 */
                token_id?: string;
            } | null;
            package?: MarketplaceListingVersionPackage;
            content?: {
                name?: string;
                slug?: string;
                documentation_url?: string | null;
                teaser_short_description?: string | null;
                teaser_thumbnail?: string | null; // uri
                details_page_title?: string | null;
                details_page_description?: string | null;
                details_page_hero_image?: string | null; // uri
                details_page_carousel?: string /* uri */[] | null;
                resources_section_description?: string | null;
                resources_section_benefits_title?: string | null;
                /**
                 * HTML
                 */
                resources_section_benefits_list?: string | null;
                /**
                 * HTML
                 */
                resources_section_process_details?: string | null;
                partner?: string | null;
                partner_subtext?: string | null;
                partner_logo?: string | null; // uri
                partner_website_link?: string | null;
                last_updated_on?: string | null;
                requires_customer_portal?: boolean | null;
                process_details_section_title?: string | null;
                is_new_blueprint?: boolean | null;
                available_in?: string | null;
                testimonials?: string[] | null;
                installation_link?: string | null;
                installation_slug?: string | null;
                demo_form_link?: string | null;
                order?: number | null;
                categories?: string[] | null;
                main_category?: string[] | null;
                background_color?: string | null; // ^#[0-9a-fA-F]{6}$
                is_paid?: boolean | null;
                is_internal?: boolean | null;
                /**
                 * Webflow item ids of the Resources collection
                 */
                resource_cards?: string[] | null;
                /**
                 * Webflow item ids of the Journeys collection
                 */
                journeys?: string[] | null;
                /**
                 * Webflow item ids of the Compatible Apps collection
                 */
                compatible_apps?: string[] | null;
                /**
                 * Not sent to Webflow; cleared when a version goes live
                 */
                release_notes?: string | null;
            } | null;
            /**
             * When `content` was last published; equals `published_at` until a text-only publish
             */
            content_published_at?: string | null; // date-time
            content_published_by?: {
                /**
                 * a human readable name of the caller (e.g. user name, token name or email address)
                 * example:
                 * manifest@epilot.cloud
                 */
                name?: any;
                /**
                 * epilot organization id
                 * example:
                 * 911690
                 */
                org_id: string;
                /**
                 * epilot user id, when called by a user
                 * example:
                 * 11001045
                 */
                user_id?: string;
                /**
                 * token id, when called by API token
                 * example:
                 * api_5ZugdRXasLfWBypHi93Fk
                 */
                token_id?: string;
            } | null;
            /**
             * Earlier texts of this version, oldest first, each replaced by a text-only publish
             */
            content_revisions?: {
                content?: {
                    name?: string;
                    slug?: string;
                    documentation_url?: string | null;
                    teaser_short_description?: string | null;
                    teaser_thumbnail?: string | null; // uri
                    details_page_title?: string | null;
                    details_page_description?: string | null;
                    details_page_hero_image?: string | null; // uri
                    details_page_carousel?: string /* uri */[] | null;
                    resources_section_description?: string | null;
                    resources_section_benefits_title?: string | null;
                    /**
                     * HTML
                     */
                    resources_section_benefits_list?: string | null;
                    /**
                     * HTML
                     */
                    resources_section_process_details?: string | null;
                    partner?: string | null;
                    partner_subtext?: string | null;
                    partner_logo?: string | null; // uri
                    partner_website_link?: string | null;
                    last_updated_on?: string | null;
                    requires_customer_portal?: boolean | null;
                    process_details_section_title?: string | null;
                    is_new_blueprint?: boolean | null;
                    available_in?: string | null;
                    testimonials?: string[] | null;
                    installation_link?: string | null;
                    installation_slug?: string | null;
                    demo_form_link?: string | null;
                    order?: number | null;
                    categories?: string[] | null;
                    main_category?: string[] | null;
                    background_color?: string | null; // ^#[0-9a-fA-F]{6}$
                    is_paid?: boolean | null;
                    is_internal?: boolean | null;
                    /**
                     * Webflow item ids of the Resources collection
                     */
                    resource_cards?: string[] | null;
                    /**
                     * Webflow item ids of the Journeys collection
                     */
                    journeys?: string[] | null;
                    /**
                     * Webflow item ids of the Compatible Apps collection
                     */
                    compatible_apps?: string[] | null;
                    /**
                     * Not sent to Webflow; cleared when a version goes live
                     */
                    release_notes?: string | null;
                } | null;
                published_at?: string | null; // date-time
                published_by?: {
                    /**
                     * a human readable name of the caller (e.g. user name, token name or email address)
                     * example:
                     * manifest@epilot.cloud
                     */
                    name?: any;
                    /**
                     * epilot organization id
                     * example:
                     * 911690
                     */
                    org_id: string;
                    /**
                     * epilot user id, when called by a user
                     * example:
                     * 11001045
                     */
                    user_id?: string;
                    /**
                     * token id, when called by API token
                     * example:
                     * api_5ZugdRXasLfWBypHi93Fk
                     */
                    token_id?: string;
                } | null;
            }[];
        }
        export type MarketplaceListingVersionPackage = {
            status: "building" | "ready" | "failed";
            /**
             * V3 publish job that built the zip
             */
            job_id?: string;
            bucket?: string;
            key?: string;
            public_url?: string | null;
            installation_link?: string | null;
            error?: string | null;
        } | null;
        export interface MarketplaceWebflowOption {
            id: string;
            name: string;
            slug: string;
        }
        export interface MarketplaceWebflowOptions {
            categories: MarketplaceWebflowOption[];
            main_categories: MarketplaceWebflowOption[];
            resource_cards: MarketplaceWebflowOption[];
            journeys: MarketplaceWebflowOption[];
            testimonials: MarketplaceWebflowOption[];
            compatible_apps: MarketplaceWebflowOption[];
        }
        export interface MergeBaseProvenance {
            rung: "apply_evidence" | "none";
            job_id?: string;
            manifest_version?: string;
            reason?: "no_evidence" | "unreconciled" | "no_manifest" | "not_in_manifest" | "translation_gap";
        }
        /**
         * The reviewer's choice for one decision group. Valid only while `group_signature` matches.
         */
        export interface MergeChoice {
            group_id: string;
            group_signature: string;
            option_id: MergeOptionId;
        }
        /**
         * A submitted choice. `option_id` is not an enum here, so an option the group does not offer is answered with 422 `merge_plan_choice_invalid` and its `group_ids`, like every other invalid choice.
         */
        export interface MergeChoiceInput {
            group_id: string;
            group_signature: string;
            option_id: string;
        }
        export interface MergeDecisionGroup {
            group_id: string;
            group_signature: string;
            /**
             * `confirm` is a whole-resource group with a single valid option the reviewer confirms.
             */
            kind: "conflict" | "mandatory" | "confirm";
            scope: "units" | "order" | "resource";
            section_refs: MergeSectionRef[];
            ui_concept: string;
            label_key: string;
            values: {
                section_ref: MergeSectionRef;
                label: string;
                base: /* A unit value in builder terms. `present` false means the unit does not exist on that side. */ MergeSectionValue;
                current: /* A unit value in builder terms. `present` false means the unit does not exist on that side. */ MergeSectionValue;
                incoming: /* A unit value in builder terms. `present` false means the unit does not exist on that side. */ MergeSectionValue;
            }[];
            options: {
                option_id: MergeOptionId;
                label_key: string;
                description_key: string;
            }[];
            selection_required: boolean;
            selected_option_id?: MergeOptionId;
            mandatory_declaration_ids: string[];
            batch_key?: string;
            /**
             * For an order group, the builder labels (step titles, block labels, logic names) of each side's sequence.
             */
            sequence_labels?: {
                base?: string[];
                current: string[];
                incoming: string[];
            };
        }
        export type MergeOptionId = "keep_current" | "take_incoming" | "keep_absent" | "restore_incoming";
        /**
         * Journeys by what apply does with the current choices: `updated` (written), `kept` (blocked, left as they are), `removed` (stay removed), `restored` (created again).
         */
        export interface MergePlanApplyCounts {
            updated: number;
            kept: number;
            removed: number;
            restored: number;
        }
        export interface MergePlanApplyRequest {
            expected_plan_revision: number;
            idempotency_key: string;
        }
        export interface MergePlanError {
            status: number;
            /**
             * Stable code, e.g. `merge_plan_revision_conflict`, `merge_plan_signature_stale`, `merge_plan_choice_invalid`.
             */
            error: string;
            /**
             * The decision groups the error is about.
             */
            group_ids?: string[];
            /**
             * The plan can no longer be applied as it is; Refresh plans the update again.
             */
            action?: "replan";
            /**
             * The merge plan to review, when a job endpoint refuses a job that waits for one.
             */
            merge_plan_id?: string;
            /**
             * Seconds after which a `blueprint_update_in_progress` conflict is worth retrying.
             */
            retry_after?: number;
            /**
             * The revert preview entries the error is about.
             */
            resource_keys?: string[];
        }
        export interface MergePlanReplanResult {
            /**
             * Id the successor plan is stored under once its job has planned.
             */
            merge_plan_id: string;
            job_id: string;
        }
        export interface MergePlanResolutionsUpdate {
            expected_plan_revision: number;
            resolutions: /* A submitted choice. `option_id` is not an enum here, so an option the group does not offer is answered with 422 `merge_plan_choice_invalid` and its `group_ids`, like every other invalid choice. */ MergeChoiceInput[];
        }
        export interface MergePlanResourceDetail {
            resource_key: string;
            resource_type: "journey";
            lineage_id: string;
            target_id: string | null;
            label: string;
            model_version: string;
            base_provenance: MergeBaseProvenance;
            eligibility: MergeResourceEligibility;
            fast_path: boolean;
            auto_counts: MergeResourceAutoCounts;
            decision_groups: MergeDecisionGroup[];
            warnings: /* A finding of the merged result that does not block the update. */ MergePlanWarning[];
            status: MergeResourceStatus;
            blocking_reasons: string[];
            outcome?: /* Result of one journey after apply. */ MergeResourceOutcome;
        }
        export interface MergePlanResourcePage {
            merge_plan_id: string;
            plan_revision: number;
            resources: MergePlanResourceSummary[];
            /**
             * Valid only for this `plan_revision`.
             */
            next_cursor?: string;
        }
        export interface MergePlanResourceReview {
            merge_plan_id: string;
            plan_revision: number;
            resource: MergePlanResourceDetail;
        }
        export interface MergePlanResourceSummary {
            resource_key: string;
            label: string;
            status: MergeResourceStatus;
            eligibility: MergeResourceEligibility;
            blocking_reasons: string[];
            auto_counts: MergeResourceAutoCounts;
            unresolved: number;
            warning_count: number;
            outcome?: /* Result of one journey after apply. */ MergeResourceOutcome;
        }
        /**
         * Summary of an update merge plan.
         */
        export interface MergePlanReview {
            merge_plan_id: string;
            /**
             * Send back as `expected_plan_revision` when saving choices or applying.
             */
            plan_revision: number;
            /**
             * Equal to `plan_revision`; the value the next write sends back.
             */
            expected_plan_revision: number;
            /**
             * Non-blocking findings of every journey of the plan.
             */
            warnings: {
                code: string;
                resource_key: string;
                target: string;
                message: string;
            }[];
            /**
             * Reasons that block the whole plan. Blocked journeys carry their own `blocking_reasons`.
             */
            blocked_reasons: string[];
            apply_counts: /* Journeys by what apply does with the current choices: `updated` (written), `kept` (blocked, left as they are), `removed` (stay removed), `restored` (created again). */ MergePlanApplyCounts;
            /**
             * True when the apply ended without a readable journal. `apply_counts` are then zeros, not real counts.
             *
             */
            apply_counts_unknown?: boolean;
            state: /* Lifecycle state of an update merge plan. */ MergePlanState;
            job_id: string;
            destination_blueprint_id: string;
            source: {
                blueprint_id?: string;
                version?: string;
            };
            resource_counts: {
                automatic: number;
                decisions_required: number;
                ready: number;
                blocked: number;
            };
            group_counts: {
                conflict: number;
                confirm: number;
                mandatory: number;
                unresolved: number;
            };
            warning_count: number;
            auto_counts: {
                kept_customizations: number;
                applied_updates: number;
            };
            /**
             * Resources other than journeys, updated as in an ordinary install.
             */
            other_resource_count: number;
            created_at: string; // date-time
            /**
             * End of the review wait.
             */
            expires_at: string; // date-time
            /**
             * Last moment the applied update can be reverted.
             */
            revert_until: string; // date-time
            supersedes?: string;
            superseded_by?: string;
            /**
             * Refresh produced no plan and this plan could not be restored (its review wait had ended). Refresh the Blueprint to plan the update again.
             */
            successor_failed?: boolean;
        }
        /**
         * Body of discard and refresh requests.
         */
        export interface MergePlanRevisionRequest {
            expected_plan_revision: number;
        }
        /**
         * Lifecycle state of an update merge plan.
         */
        export type MergePlanState = "review_required" | "ready" | "approved" | "applying" | "applied" | "partially_applied" | "failed" | "discarded" | "expired" | "superseded" | "reverting" | "reverted" | "revert_partial";
        /**
         * A finding of the merged result that does not block the update.
         */
        export interface MergePlanWarning {
            code: string;
            target: string;
            unit_key?: string;
            level?: "warning";
            message: string;
        }
        export interface MergeResourceAutoCounts {
            from_current: number;
            from_incoming: number;
        }
        export type MergeResourceEligibility = "merge" | "two_way" | "blocked" | "automatic_keep_absent" | "absence_decision";
        /**
         * Result of one journey after apply.
         */
        export type MergeResourceOutcome = "applied" | "kept_removed" | "restored" | "merge_stale" | "failed";
        export type MergeResourceStatus = "automatic" | "decisions_required" | "ready" | "blocked";
        export interface MergeRevertEntry {
            resource_key: string;
            lineage_id: string;
            label: string;
            resource_type: string;
            /**
             * Display grouping. `unchanged`: as the update left it. `changed_since_update`: edited since (restoring overwrites that edit). `created_by_update`: created by the update (restore removes it). `metadata_only`: a journey the update kept removed (restore resets only its update history). `not_restorable`: keep-only (no captured content, deleted since, or an unsupported type).
             */
            category: "unchanged" | "changed_since_update" | "created_by_update" | "metadata_only" | "not_restorable";
            default_action: "restore" | "keep";
            /**
             * The revert must name this entry's action explicitly.
             */
            requires_choice: boolean;
        }
        export interface MergeRevertPreview {
            revert_preview_id: string;
            preview_revision: number;
            merge_plan_id: string;
            entries: MergeRevertEntry[];
        }
        export interface MergeRevertRequest {
            revert_preview_id: string;
            expected_preview_revision: number;
            idempotency_key: string; // ^[A-Za-z0-9_.-]+$
            /**
             * One action for every entry of the preview.
             */
            selections: MergeRevertSelection[];
            /**
             * Lets the revert refresh the caller's session on its own, as on install. Held server-side for the job's lifetime and deleted when it finishes.
             */
            session_credentials?: {
                refresh_token: string; // password
                client_id: string;
                pipeline_id?: string;
            };
        }
        export interface MergeRevertResult {
            /**
             * The `restore` job running the revert.
             */
            job_id: string;
        }
        export interface MergeRevertSelection {
            resource_key: string;
            action: "restore" | "keep";
        }
        export interface MergeSectionRef {
            resource_lineage_id: string;
            section_id: string;
            item_path?: {
                section_id: string;
                item_key: string;
            }[];
        }
        /**
         * A unit value in builder terms. `present` false means the unit does not exist on that side.
         */
        export interface MergeSectionValue {
            present: boolean;
            /**
             * The unit value, when present.
             */
            value?: any;
        }
        export type PlanChanges = ("create" | "update" | "internal-update" | "no-op" | "delete" | "ignored")[];
        /**
         * List of feature settings that must be enabled before installing the blueprint
         * example:
         * [
         *   "journey_automation",
         *   "ticket-entities",
         *   "advanced_permissions"
         * ]
         */
        export type PreInstallRequirements = string[];
        export interface PutManifestPayload {
            /**
             * Name of the source blueprint
             */
            source_blueprint_name?: string;
            /**
             * Markdown content of the manifest
             */
            markdown?: string;
            /**
             * Array of ids of resources selected to be ready by the user
             */
            ready_resources?: string[];
            deployed_to?: {
                /**
                 * ID of the organization that the manifest was deployed to
                 */
                destination_organization_id?: string;
                /**
                 * ID of the manifest that was deployed to
                 */
                destination_manifest_id?: string;
                destination_organization_type?: "sandbox" | "production";
                last_triggered_at?: string;
            }[];
        }
        export interface ResourceNode {
            /**
             * ID of the resource
             */
            id: string;
            type: /* Type of the resource */ ResourceNodeType;
            /**
             * Name of the resource
             */
            name?: string;
            /**
             * Original ID of the exported resource
             */
            source_id?: string;
            /**
             * Whether the resource is virtual
             */
            is_virtual?: boolean;
            /**
             * Terraform address of the resource
             */
            address?: string;
            /**
             * Dependencies of the resource
             */
            dependencies?: ResourceNode[] | null;
            parents?: {
                id?: string;
                type?: /* Type of the resource */ ResourceNodeType;
            }[];
            changes?: PlanChanges;
            /**
             * Fields causing the updates / internal updates on a resource install
             */
            changes_reason?: string[];
        }
        /**
         * Type of the resource
         */
        export type ResourceNodeType = "designbuilder" | "journey" | "product" | "price" | "product_recommendation" | "coupon" | "tax" | "automation_flow" | "entity_mapping" | "file" | "emailtemplate" | "schema" | "schema_attribute" | "schema_capability" | "schema_group" | "schema_group_headline" | "workflow_definition" | "closing_reason" | "taxonomy_classification" | "file_collection" | "webhook" | "integration" | "dashboard" | "insight" | "custom_variable" | "usergroup" | "saved_view" | "app" | "role" | "portal_config" | "target" | "kanban" | "validation_rule" | "flow_template" | "taxonomy" | "notification_template" | "environment_variable" | "datasource" | "family" | "permission" | "email_signature" | "shared_inbox" | "event_catalog_event";
        export interface ResourceReplacement {
            /**
             * Original resource ID to be replaced
             */
            originalAddress: string;
            /**
             * ID of the resource that will replace the original
             */
            replacementId: string;
            /**
             * Name of the resource that will replace the original
             */
            replacementName?: string;
        }
        export interface ResourceVerificationResult {
            resource_type?: /* Type of the resource */ ResourceNodeType;
            resource_name?: string;
            source_resource_id?: string;
            source_resource_address?: string;
            destination_resource_id?: string;
            destination_resource_address?: string;
            status?: "matched" | "mismatched" | "missing_in_destination" | "fetch_error";
            /**
             * Explains whether this result is likely downstream of another failed resource.
             */
            failure_context?: "depends_on_failed_resource" | "may_be_caused_by_failed_dependency";
            failed_dependency_resource_ids?: string[];
            failed_dependency_resource_names?: string[];
            failed_dependency_addresses?: string[];
            field_diffs?: FieldDiff[];
            error?: string;
        }
        export interface RestoreOutcome {
            /**
             * The snapshot driving Phase 1 of the restore. Null/absent for
             * sweep-only restores (pure-create deployments with no captured
             * manifest).
             *
             */
            snapshot_id?: string | null;
            resources?: RestoreOutcomeItem[];
            /**
             * `true` iff at least one entry in `resources` has an effective
             * action (`action` is `restore` or `delete`). `false` when every
             * resource would be skipped (all `skip` / `failed`). Consumers
             * can gate the "Revert sync" confirm button on this — if false,
             * executing the revert is a no-op.
             *
             */
            has_effective_changes?: boolean;
        }
        export interface RestoreOutcomeItem {
            lineage_id: string;
            type: string;
            name?: string | null;
            target_id?: string | null;
            /**
             * On `restore-preview`: the action the restore would take.
             * On `restore_result`: the action that was applied.
             * `failed` only appears on `restore_result`.
             *
             */
            action: "restore" | "delete" | "skip" | "failed";
            /**
             * Only set when `action == skip`. `not_created_by_install` means the
             * resource was neither captured for overwrite nor created by this install,
             * so the revert leaves the pre-existing resource unchanged.
             * `non_revertible` means the snapshot holds no restorable copy, so the revert
             * neither restores nor deletes the resource: a secret type (`access_token`,
             * `environment_variable`), which is never captured; a `file` or
             * `document_template` that existed before the install but that the snapshot
             * skipped (e.g. `content_identity_missing`, or content archiving not enabled
             * for the org); or a `file` or `document_template` this install created while
             * the org's new content adapter flag is off.
             * `unconfirmed` means the snapshot restore was partial and no per-resource
             * outcome is available. It does not assert that the resource was left unchanged.
             * `unknown_provenance` means the install result is unavailable, so creation
             * by this specific install cannot be proved and the resource is not deleted.
             *
             */
            reason?: "modified" | "delete_unsupported" | "heuristic_match" | "co_owned" | "dependency_protected" | "already_deleted" | "non_revertible" | "not_created_by_install" | "unconfirmed" | "unknown_provenance";
            /**
             * Only set when `reason == modified`. From the lineage row's last install write.
             */
            last_synced_at?: string | null; // date-time
            /**
             * Only set when `reason == modified`. From the destination resource's current state.
             */
            current_updated_at?: string | null; // date-time
            /**
             * Only set when `action == failed`.
             */
            error_message?: string | null;
            /**
             * Mirrors the install manifest's `is_hidden` for this resource —
             * helper resources (entity mappings, datasources, flow-template
             * automations) the UI hides on every other resources view. Absent
             * on rows from legacy installs without a persisted manifest.
             *
             */
            is_hidden?: boolean;
            /**
             * Only set when `reason == co_owned`. The other live blueprint
             * instances that still own this resource's lineage row — the
             * "another sync" the skip refers to.
             *
             */
            co_owned_by?: {
                blueprint_id: string;
                title?: string | null;
            }[];
            /**
             * Only set when `reason == dependency_protected`. The surviving
             * resource(s) whose 'hard' reference to this one is why it wasn't
             * deleted (e.g. a skipped Journey still triggering this Automation).
             *
             */
            protected_by?: {
                lineage_id: string;
                type: string;
                target_id?: string | null;
            }[];
        }
        export interface RestorePreviewReport {
            preview_id: string;
            /**
             * The install job whose deployment is being previewed.
             */
            job_id: string;
            status: "running" | "completed" | "failed";
            requested_at: string; // date-time
            completed_at?: string; // date-time
            outcome?: RestoreOutcome;
            /**
             * Why the preview failed. Present only when `status` is `failed`.
             */
            error?: string;
        }
        export interface RootResourceNode {
            /**
             * ID of the resource
             */
            id: string;
            type: /* Type of the resource */ ResourceNodeType;
            /**
             * Name of the resource
             */
            name?: string;
            /**
             * Source ID of the resource
             */
            source_id?: string;
            /**
             * Whether the resource is virtual
             */
            is_virtual?: boolean;
            /**
             * Terraform address of the resource
             */
            address?: string;
            /**
             * Dependencies of the resource
             */
            dependencies?: VirtualResourceNodeGroup[] | null;
            changes?: PlanChanges;
            /**
             * Fields causing the updates / internal updates on a resource install
             */
            changes_reason?: string[];
        }
        export interface S3Reference {
            /**
             * example:
             * blueprint-manifest-prod-blueprintsv2bucket-sybpsryropzw
             */
            bucket: string;
            /**
             * example:
             * templates/main.tf
             */
            key: string;
        }
        export interface SelectedResources {
            exported_root_resources: {
                id: string;
                type: /* Type of the resource */ ResourceNodeType;
                /**
                 * Terraform address of the resource
                 */
                address?: string;
            }[];
            selected_resources: string[];
            /**
             * Pipeline ID selected when doing the sandbox sync
             */
            pipeline_id?: string;
        }
        /**
         * A translation key and its parameters. The UI renders the text; the server never returns sentences.
         */
        export interface Sentence {
            key: string;
            params: {
                [name: string]: /* A sentence parameter. Strings, lists and objects of parameters; never prose. */ SentenceParamValue;
            };
        }
        /**
         * A sentence parameter. Strings, lists and objects of parameters; never prose.
         */
        export type SentenceParamValue = /* A sentence parameter. Strings, lists and objects of parameters; never prose. */ string | /* A sentence parameter. Strings, lists and objects of parameters; never prose. */ SentenceParamValue[] | {
            [name: string]: /* A sentence parameter. Strings, lists and objects of parameters; never prose. */ SentenceParamValue;
        };
        /**
         * A resource that was requested (or discovered as a dependency) but was not
         * added to the Blueprint. Reasons are stable machine-readable codes.
         *
         */
        export interface SkippedBlueprintResource {
            id: /**
             * ID of a blueprint resource
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            BlueprintResourceID;
            type: /* Type of the resource */ ResourceNodeType;
            reason: "not_found" | "source_validation_failed" | "enrichment_failed";
        }
        export interface SuggestBlueprintResourcesRequest {
            /**
             * Natural-language description of what to include.
             * example:
             * everything for the hausanschluss use case
             */
            prompt: string;
            /**
             * When provided, suggestions are scoped as additions to this existing
             * blueprint — resources already in it are excluded from the response.
             *
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            blueprint_id?: string;
        }
        export interface SuggestBlueprintResourcesResponse {
            /**
             * Suggested resources to add. All marked is_root so the caller can request transitive dependency resolution.
             */
            resources: BlueprintResource[];
            /**
             * Short title derived from the prompt. Useful when the caller is
             * creating a new blueprint as a result of the suggestion — saves the
             * user from naming it themselves.
             *
             * example:
             * Hausanschluss
             */
            suggested_blueprint_name?: string;
            /**
             * Short human-readable summary of what was matched and why.
             */
            explanation?: string;
            /**
             * Hint to the caller: persist via bulkAddBlueprintResources with
             * ?add_dependencies=true so anchor resources (journeys, workflows)
             * pull their transitive dependencies.
             *
             */
            add_dependencies_recommended?: boolean;
        }
        export interface Suggestion {
            /**
             * sha256 of the canonical clauses.
             */
            id: string; // ^[0-9a-f]{64}$
            shape: /* Suggestion shape. `other` holds suggestions that fit none of the named shapes. */ BlueprintTestCaseShape;
            subject: {
                node_id: string;
                resource_id: string;
                resource_type: string;
                /**
                 * The graph label of the subject.
                 */
                label: string;
            };
            clauses: {
                [name: string]: any;
            }[];
            sentences: /* A translation key and its parameters. The UI renders the text; the server never returns sentences. */ Sentence[];
            titles?: /**
             * An AI-written plain-language title in both UI languages, checked by deterministic guardrails before it is
             * stored. Optional: absent when the title step gave none (or for items stored before titles existed); the UI
             * then renders the sentence. On a test case (schema version 2 only): the title of the suggestion it was accepted
             * from, kept on duplicates.
             *
             */
            BlueprintTestTitles;
            /**
             * An existing v2 test case that already holds every clause of this suggestion.
             */
            covered_by?: {
                case_id: string; // uuid
                title?: string;
            };
            /**
             * Always set on GET, not stored.
             */
            why_code?: "untested_resource" | "new_check";
            main_resource?: BlueprintTestMainResource;
            /**
             * Always set on GET, not stored.
             */
            resource_types?: string[];
        }
        export interface SuiteRun {
            id: string; // uuid
            created_by?: CallerIdentity;
            /**
             * The v2 test cases this run covered. Absent when the run covered every v2 test case.
             */
            case_ids?: string /* uuid */[];
            status: "queued" | "running" | "completed" | "failed";
            created_at: string; // date-time
            finished_at?: string; // date-time
            digest?: string;
            unreadable?: BlueprintTestUnreadableResource[];
            counts?: {
                passed: number;
                failed: number;
                cannot_verify: number;
                superseded: number;
            };
            /**
             * v1 cases the suite does not evaluate.
             */
            skipped_v1?: number;
            membership_fingerprint?: string;
            error?: string; // ^[a-z0-9_]{1,64}$
        }
        export interface UniquenessCriteria {
            org_id: string;
            resource_type: /* Resource type for which custom uniqueness criteria can be configured. */ UniquenessCriteriaResourceType;
            fields: [
                string,
                ...string[]
            ];
            propagated_to?: string[];
            updated_at: string; // date-time
            updated_by?: string;
        }
        /**
         * Resource type for which custom uniqueness criteria can be configured.
         */
        export type UniquenessCriteriaResourceType = "emailtemplate" | "product" | "price" | "tax" | "coupon" | "product_recommendation" | "file" | "document_template" | "notification_template" | "journey";
        export interface UploadFilePayload {
            /**
             * example:
             * example.manifest.zip
             */
            filename: string;
        }
        export interface UseCase {
            id: UseCaseID /* ^[a-zA-Z0-9_-]+$ */;
            name: string;
            description?: string;
            resource_count: number;
            created_at: string; // date-time
            updated_at: string; // date-time
            created_by?: CallerIdentity;
            resources: UseCaseResource[];
        }
        export type UseCaseID = string; // ^[a-zA-Z0-9_-]+$
        export interface UseCaseInput {
            name: string;
            description?: string;
            resources: [
                UseCaseResource,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?,
                UseCaseResource?
            ];
        }
        export interface UseCaseResource {
            /**
             * example:
             * journey
             */
            type: string;
            id: string;
            name?: string;
        }
        export interface UseCaseSummary {
            id: UseCaseID /* ^[a-zA-Z0-9_-]+$ */;
            name: string;
            description?: string;
            resource_count: number;
            created_at: string; // date-time
            updated_at: string; // date-time
            created_by?: CallerIdentity;
        }
        export interface V3MissingSourceResource {
            /**
             * Stored source blueprint resource address; use this value for resources_to_ignore.
             */
            address: string;
            type: /* Type of the resource */ ResourceNodeType;
            name: string;
            /**
             * Stored source identity, including composite ids such as schema:uuid or family:name.
             */
            id: string;
            /**
             * Direct enabled referrer addresses after skippable gone-only cascades are removed.
             */
            referenced_by: string[];
        }
        export interface V3ResourceProgressEntry {
            lineage_id: string;
            type: string;
            address: string;
            name?: string;
            status: "pending" | "in_progress" | "done" | "failed" | "skipped";
            target_id?: string;
            error_message?: string;
            /**
             * Stable machine code for a failed resource, when config-engine threw a
             * typed error. Keys a translation in the Blueprints UI; `error_message`
             * is the English fallback when absent or unrecognised.
             *
             */
            error_code?: string;
            /**
             * Interpolation values for the translated `error_code` message.
             */
            error_data?: {
                [name: string]: any;
            };
        }
        /**
         * V3 live-source plan capture only. Available on the install job and destination
         * blueprint plan. Only confirmed owning-API NotFound/404 reads may be auto-skipped; null, permission,
         * transport, server errors and missing ids remain strict capture failures.
         * Complete details are hydrated from durable storage on authenticated GETs.
         * For source_resources_missing, errors[].data contains missing_count,
         * exclude_count and source_drift_s3_key only. Poll getBlueprintJob even if
         * no destination blueprint was created. Exclude these by starting a new install
         * with the complete exclude_addresses list in options.resources_to_ignore;
         * it includes gone resources and all transitive referrers. Refresh the SOURCE
         * blueprint using syncDependencies, wait for that job, then start a new plan.
         *
         */
        export interface V3SourceDrift {
            /**
             * Confirmed gone identities skipped automatically because no surviving enabled resource needs them.
             */
            removed: V3SourceResource[];
            /**
             * Present on blocked plans; all non-excluded gone identities, including unreferenced entries with empty referenced_by.
             */
            missing?: V3MissingSourceResource[];
            /**
             * Complete recovery scope including gone aliases and transitive referrers; send unchanged in options.resources_to_ignore on a new plan.
             */
            exclude_addresses?: string[];
        }
        export interface V3SourceResource {
            /**
             * Stored source blueprint resource address; use this value for resources_to_ignore.
             */
            address: string;
            type: /* Type of the resource */ ResourceNodeType;
            name: string;
            /**
             * Stored source identity, including composite ids such as schema:uuid or family:name.
             */
            id: string;
        }
        export interface VerificationSummary {
            total_resources?: number;
            matched?: number;
            mismatched?: number;
            missing_in_destination?: number;
            fetch_errors?: number;
        }
        export interface VirtualResourceNodeGroup {
            /**
             * ID of the resource
             */
            id: string;
            type: /* Type of the resource */ ResourceNodeType;
            /**
             * Name of the resource
             */
            name?: string;
            /**
             * Source ID of the resource
             */
            source_id?: string;
            /**
             * Whether the resource is virtual
             */
            is_virtual?: true;
            dependencies?: ResourceNode[];
        }
    }
}
export declare namespace Paths {
    namespace AcceptBlueprintGraphSuggestions {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type GenerationId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintGraphSuggestionAcceptInput;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintGraphSuggestionAcceptance;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace AcceptUseCaseGraphSuggestions {
        namespace Parameters {
            export type GenerationId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintGraphSuggestionAcceptInput;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintGraphSuggestionAcceptance;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace AddBlueprintNote {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface RequestBody {
            /**
             * Plain-text note body. Must not be blank.
             */
            text: string;
        }
        namespace Responses {
            export type $201 = /* A single internal note on a blueprint. */ Components.Schemas.BlueprintNote;
            export interface $400 {
                message?: string;
            }
        }
    }
    namespace AddBlueprintResource {
        namespace Parameters {
            /**
             * Whether to add this resource dependencies to the blueprint automatically
             */
            export type AddDependencies = boolean;
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface QueryParameters {
            add_dependencies?: /* Whether to add this resource dependencies to the blueprint automatically */ Parameters.AddDependencies;
        }
        export type RequestBody = Components.Schemas.BlueprintResource;
        namespace Responses {
            export interface $200 {
                resources?: Components.Schemas.BlueprintResource[];
                /**
                 * Resources that were dropped during enrichment instead of being added
                 */
                skipped?: /**
                 * A resource that was requested (or discovered as a dependency) but was not
                 * added to the Blueprint. Reasons are stable machine-readable codes.
                 *
                 */
                Components.Schemas.SkippedBlueprintResource[];
                /**
                 * Non-fatal dependency extraction failures encountered while enriching, deduplicated and capped. The listed resources were still added; some of their dependencies may be missing.
                 */
                errors?: Components.Schemas.FormattedError[];
                /**
                 * Total distinct dependency errors, before the cap applied to `errors`
                 */
                total_errors?: number;
                /**
                 * Whether `errors` omits some of the distinct errors counted by `total_errors`
                 */
                errors_truncated?: boolean;
            }
        }
    }
    namespace ApplyBlueprintMergePlan {
        namespace Parameters {
            export type MergePlanId = string;
        }
        export interface PathParameters {
            merge_plan_id: Parameters.MergePlanId;
        }
        export type RequestBody = Components.Schemas.MergePlanApplyRequest;
        namespace Responses {
            export type $202 = /* Summary of an update merge plan. */ Components.Schemas.MergePlanReview;
            export type $404 = Components.Schemas.MergePlanError;
            export type $409 = Components.Schemas.MergePlanError;
        }
    }
    namespace ApplyBlueprintMergeRevert {
        namespace Parameters {
            export type MergePlanId = string;
        }
        export interface PathParameters {
            merge_plan_id: Parameters.MergePlanId;
        }
        export type RequestBody = Components.Schemas.MergeRevertRequest;
        namespace Responses {
            export type $202 = Components.Schemas.MergeRevertResult;
            export type $404 = Components.Schemas.MergePlanError;
            export type $409 = Components.Schemas.MergePlanError;
            export type $422 = Components.Schemas.MergePlanError;
        }
    }
    namespace ApplyPlan {
        namespace Parameters {
            export type JobId = /**
             * ID of an import or export job (state machine)
             * example:
             * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
             */
            Components.Schemas.JobID;
        }
        export interface PathParameters {
            job_id: Parameters.JobId;
        }
        export interface RequestBody {
            /**
             * List of resources to ignore changes for
             */
            resourcesToIgnore?: string[];
            /**
             * List of resource replacements to apply during import
             */
            resourceReplacements?: Components.Schemas.ResourceReplacement[];
        }
        namespace Responses {
            export interface $200 {
                jobId?: /**
                 * ID of an import or export job (state machine)
                 * example:
                 * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
                 */
                Components.Schemas.JobID;
            }
        }
    }
    namespace BatchDeleteBlueprintTestCases {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestCaseBatchDeleteInput;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestCaseBatchDeleteResult;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace BatchDeleteUseCaseTestCases {
        namespace Parameters {
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestCaseBatchDeleteInput;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestCaseBatchDeleteResult;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace BulkAddBlueprintResources {
        namespace Parameters {
            /**
             * Whether to add this resource dependencies to the blueprint automatically
             */
            export type AddDependencies = boolean;
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface QueryParameters {
            add_dependencies?: /* Whether to add this resource dependencies to the blueprint automatically */ Parameters.AddDependencies;
        }
        export type RequestBody = Components.Schemas.BlueprintResource[];
        namespace Responses {
            export interface $200 {
                resources?: Components.Schemas.BlueprintResource[];
                /**
                 * Resources that were dropped during enrichment instead of being added
                 */
                skipped?: /**
                 * A resource that was requested (or discovered as a dependency) but was not
                 * added to the Blueprint. Reasons are stable machine-readable codes.
                 *
                 */
                Components.Schemas.SkippedBlueprintResource[];
                /**
                 * Non-fatal dependency extraction failures encountered while enriching, deduplicated and capped. The listed resources were still added; some of their dependencies may be missing.
                 */
                errors?: Components.Schemas.FormattedError[];
                /**
                 * Total distinct dependency errors, before the cap applied to `errors`
                 */
                total_errors?: number;
                /**
                 * Whether `errors` omits some of the distinct errors counted by `total_errors`
                 */
                errors_truncated?: boolean;
            }
        }
    }
    namespace BulkDeleteBlueprintResources {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export type RequestBody = /**
         * ID of a blueprint resource
         * example:
         * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
         */
        Components.Schemas.BlueprintResourceID[];
        namespace Responses {
            export interface $200 {
                resources?: Components.Schemas.BlueprintResource[];
            }
        }
    }
    namespace BulkUpdateBlueprintResources {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export type RequestBody = Components.Schemas.BlueprintResource[];
        namespace Responses {
            export interface $200 {
                resources?: Components.Schemas.BlueprintResource[];
            }
        }
    }
    namespace CancelBlueprintGraphSuggestions {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type GenerationId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintGraphSuggestionPage;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace CancelBlueprintJob {
        namespace Parameters {
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
        }
        export interface PathParameters {
            job_id: Parameters.JobId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintJob;
        }
    }
    namespace CancelUseCaseGraphSuggestions {
        namespace Parameters {
            export type GenerationId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintGraphSuggestionPage;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace CheckBlueprintTestSuggestion {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type GenerationId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintSuggestionCheck;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSuggestionCheckResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace CheckUseCaseTestSuggestion {
        namespace Parameters {
            export type GenerationId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintSuggestionCheck;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSuggestionCheckResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace ConfirmBlueprintTestInterpretationV2 {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type InterpretationId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            interpretation_id: Parameters.InterpretationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestInterpretationConfirmInput;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestInterpretationConfirmation;
            export type $201 = Components.Schemas.BlueprintTestInterpretationConfirmation;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace ConfirmUseCaseTestInterpretationV2 {
        namespace Parameters {
            export type InterpretationId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            interpretation_id: Parameters.InterpretationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestInterpretationConfirmInput;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestInterpretationConfirmation;
            export type $201 = Components.Schemas.BlueprintTestInterpretationConfirmation;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace ContinueInstallationJob {
        namespace Parameters {
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
        }
        export interface PathParameters {
            job_id: Parameters.JobId;
        }
        export type RequestBody = Components.Schemas.ContinueInstallationJobRequest;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintInstallationJob;
        }
    }
    namespace CreateBlueprint {
        export type RequestBody = Components.Schemas.Blueprint;
        namespace Responses {
            export type $200 = Components.Schemas.Blueprint;
            export interface $409 {
            }
        }
    }
    namespace CreateBlueprintGraphSuggestions {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface RequestBody {
            /**
             * Focus the generation on these blueprint resources (plain resource ids as stored in the blueprint's resources, e.g. a journey or automation flow id; no type prefix). Omit for the whole blueprint.
             */
            resource_ids?: [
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
        namespace Responses {
            export type $202 = Components.Schemas.BlueprintGraphSuggestionsStarted;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace CreateBlueprintTag {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface RequestBody {
            kind?: "release" | "draft";
            /**
             * Releases: required semantic version, higher than every release tag of this blueprint.
             * Drafts: optional free text, defaults to `Draft <dd.mm.yyyy hh:mm>` (UTC).
             *
             * example:
             * 1.2.0
             */
            name?: string;
            note?: string | null;
            /**
             * Tag of this blueprint to take the resources from, instead of the current state. Releases: a
             * ready sync tag whose sync succeeded, a ready draft or a ready release ("Publish again").
             * Drafts: a ready sync tag whose sync succeeded ("Save as draft").
             *
             */
            from_tag_id?: string | null;
            /**
             * Releases only: publish the tag on the blueprint's Marketplace listing once it is ready. Needs a
             * listing with an installation slug (the first publish creates the listing) and Marketplace
             * publishing (`blueprint-marketplace-publishing`). A failed publish leaves the tag ready and
             * unpublished.
             *
             */
            publish?: {
                /**
                 * Release notes; when absent, the tag's `note`. `null` publishes without notes.
                 */
                update_note?: string | null;
            };
        }
        namespace Responses {
            export type $202 = Components.Schemas.BlueprintTag;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace CreateBlueprintTestCase {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestCaseInput;
        namespace Responses {
            export type $201 = Components.Schemas.BlueprintTestCase;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace CreateBlueprintTestInterpretation {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestInterpretationInput;
        namespace Responses {
            export type $202 = Components.Schemas.BlueprintTestInterpretationStarted;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace CreateBlueprintTestRun {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type TestCaseId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestRunInput;
        namespace Responses {
            export type $202 = Components.Schemas.BlueprintTestRun;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace CreateBlueprintTestSuiteRun {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface RequestBody {
            /**
             * Run only these v2 test cases. Omit to run every v2 test case.
             */
            case_ids?: [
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
        namespace Responses {
            export type $202 = Components.Schemas.SuiteRun;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $429 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace CreateBulkInstallV3 {
        export type RequestBody = Components.Schemas.BulkInstallCreateRequest;
        namespace Responses {
            export type $202 = /* Bulk install parent. Never carries target auth tokens. */ Components.Schemas.BulkInstall;
            export interface $400 {
                message?: string;
            }
            export interface $403 {
                message?: string;
            }
        }
    }
    namespace CreateExport {
        export interface RequestBody {
            resources: [
                {
                    type: /* Type of the resource */ Components.Schemas.ResourceNodeType;
                    id: string;
                },
                ...{
                    type: /* Type of the resource */ Components.Schemas.ResourceNodeType;
                    id: string;
                }[]
            ];
            jobId?: /**
             * ID of an import or export job (state machine)
             * example:
             * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
             */
            Components.Schemas.JobID;
            /**
             * Temporary flag to indicate if multiple resources are being exported
             */
            isExportingMultipleResources?: boolean;
            /**
             * Pipeline ID selected when doing the sandbox sync
             */
            pipelineId?: string;
            /**
             * ID of the installed manifest to load the resource addresses from
             */
            manifestId?: string;
        }
        namespace Responses {
            export interface $200 {
                jobId?: /**
                 * ID of an import or export job (state machine)
                 * example:
                 * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
                 */
                Components.Schemas.JobID;
            }
        }
    }
    namespace CreateMarketplaceListing {
        namespace Parameters {
            export type BlueprintId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface RequestBody {
            name: string;
            slug?: string;
            installation_slug?: string; // ^[A-Za-z0-9_-]+$
        }
        namespace Responses {
            export type $201 = Components.Schemas.MarketplaceListing;
            export interface $409 {
            }
        }
    }
    namespace CreateMarketplaceListingVersion {
        namespace Parameters {
            export type ListingId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
        }
        export interface RequestBody {
            /**
             * Ready release tag of the listing's blueprint
             */
            tag_id?: string;
            /**
             * Copy this version's tag, required features and recommended apps
             */
            from_version_id?: string;
        }
        namespace Responses {
            export type $201 = Components.Schemas.MarketplaceListingVersion;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace CreatePlan {
        export type RequestBody = {
            /**
             * s3ref of manifest file uploaded via `uploadManifest`
             */
            s3ref: {
                /**
                 * example:
                 * blueprint-manifest-prod-blueprintsv2bucket-sybpsryropzw
                 */
                bucket: string;
                /**
                 * example:
                 * templates/main.tf
                 */
                key: string;
            };
            /**
             * ID of an imported / installed manifest
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            manifest_id?: string;
            /**
             * ID of an import or export job (state machine)
             * example:
             * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
             */
            job_id?: string;
            /**
             * Source of the manifest
             */
            source?: "file" | "marketplace" | "sandbox";
            /**
             * List of resources to ignore changes for
             */
            resourcesToIgnore?: string[];
            /**
             * List of resource replacements to apply during import
             */
            resourceReplacements?: Components.Schemas.ResourceReplacement[];
            deployedFrom?: {
                sourceOrganizationId: string;
                sourceManifestId: string;
                sourceOrganizationType: "sandbox" | "production";
            };
        } | {
            /**
             * Manifest s3 key uploaded via `uploadManifest`
             */
            manifestFilePath: string;
            /**
             * ID of an imported / installed manifest
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            manifest_id?: string;
            /**
             * ID of an import or export job (state machine)
             * example:
             * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
             */
            job_id?: string;
            /**
             * Source of the manifest
             */
            source?: "file" | "marketplace" | "sandbox";
            /**
             * List of resources to ignore changes for
             */
            resourcesToIgnore?: string[];
            /**
             * List of resource replacements to apply during import
             */
            resourceReplacements?: Components.Schemas.ResourceReplacement[];
            deployedFrom?: {
                sourceOrganizationId: string;
                sourceManifestId: string;
                sourceOrganizationType: "sandbox" | "production";
            };
        };
        namespace Responses {
            export interface $200 {
                /**
                 * example:
                 * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
                 */
                jobId?: string;
            }
        }
    }
    namespace CreateSourceConfirmedRun {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type TestCaseId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestRunInput;
        namespace Responses {
            export type $202 = Components.Schemas.BlueprintTestRun;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace CreateSourceConfirmedRunForUseCase {
        namespace Parameters {
            export type TestCaseId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestRunInput;
        namespace Responses {
            export type $202 = Components.Schemas.BlueprintTestRun;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace CreateUseCase {
        export type RequestBody = Components.Schemas.UseCaseInput;
        namespace Responses {
            export type $201 = Components.Schemas.UseCase;
            export interface $400 {
            }
        }
    }
    namespace CreateUseCaseGraphSuggestions {
        namespace Parameters {
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface RequestBody {
            /**
             * Focus the generation on these use-case resources (plain resource ids as stored in the use case, e.g. a journey or automation flow id; no type prefix). Omit for the whole use case.
             */
            resource_ids?: [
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
        namespace Responses {
            export type $202 = Components.Schemas.BlueprintGraphSuggestionsStarted;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace CreateUseCaseTestCase {
        namespace Parameters {
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestCaseInput;
        namespace Responses {
            export type $201 = Components.Schemas.BlueprintTestCase;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace CreateUseCaseTestInterpretation {
        namespace Parameters {
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestInterpretationInput;
        namespace Responses {
            export type $202 = Components.Schemas.BlueprintTestInterpretationStarted;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace CreateUseCaseTestRun {
        namespace Parameters {
            export type TestCaseId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintTestRunInput;
        namespace Responses {
            export type $202 = Components.Schemas.BlueprintTestRun;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace CreateUseCaseTestSuiteRun {
        namespace Parameters {
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface RequestBody {
            /**
             * Run only these v2 test cases. Omit to run every v2 test case.
             */
            case_ids?: [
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
        namespace Responses {
            export type $202 = Components.Schemas.SuiteRun;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $429 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace DeleteBlueprint {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.Blueprint;
            export interface $409 {
            }
        }
    }
    namespace DeleteBlueprintAssistantSkill {
        namespace Parameters {
            export type SkillName = string; // ^[a-z0-9][a-z0-9-]{0,63}$
        }
        export interface PathParameters {
            skill_name: Parameters.SkillName /* ^[a-z0-9][a-z0-9-]{0,63}$ */;
        }
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace DeleteBlueprintNote {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type NoteId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            note_id: Parameters.NoteId;
        }
        namespace Responses {
            export interface $200 {
                notes?: /* A single internal note on a blueprint. */ Components.Schemas.BlueprintNote[];
            }
            export interface $404 {
                message?: string;
            }
        }
    }
    namespace DeleteBlueprintResource {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type ResourceId = /**
             * ID of a blueprint resource
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintResourceID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            resource_id: Parameters.ResourceId;
        }
        namespace Responses {
            export interface $200 {
                resources?: Components.Schemas.BlueprintResource[];
            }
        }
    }
    namespace DeleteBlueprintTag {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type TagId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            tag_id: Parameters.TagId;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace DeleteBlueprintTestCase {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type ExpectedRevision = number;
            export type TestCaseId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export interface QueryParameters {
            expected_revision: Parameters.ExpectedRevision;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace DeleteManifest {
        namespace Parameters {
            export type ManifestId = /**
             * ID of an imported / installed manifest
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.ManifestID;
        }
        export interface PathParameters {
            manifest_id: Parameters.ManifestId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.Manifest;
        }
    }
    namespace DeleteMarketplaceListing {
        namespace Parameters {
            export type ListingId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $502 {
            }
        }
    }
    namespace DeleteUniquenessCriteria {
        namespace Responses {
            export interface $204 {
            }
        }
    }
    namespace DeleteUseCase {
        namespace Parameters {
            export type UseCaseId = Components.Schemas.UseCaseID /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $404 {
            }
        }
    }
    namespace DeleteUseCaseTestCase {
        namespace Parameters {
            export type ExpectedRevision = number;
            export type TestCaseId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export interface QueryParameters {
            expected_revision: Parameters.ExpectedRevision;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace DiscardBlueprintMergePlan {
        namespace Parameters {
            export type MergePlanId = string;
        }
        export interface PathParameters {
            merge_plan_id: Parameters.MergePlanId;
        }
        export type RequestBody = /* Body of discard and refresh requests. */ Components.Schemas.MergePlanRevisionRequest;
        namespace Responses {
            export type $200 = /* Summary of an update merge plan. */ Components.Schemas.MergePlanReview;
            export type $404 = Components.Schemas.MergePlanError;
            export type $409 = Components.Schemas.MergePlanError;
        }
    }
    namespace DownloadBlueprintTag {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type TagId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            tag_id: Parameters.TagId;
        }
        namespace Responses {
            export interface $200 {
                download_url: string;
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace DuplicateBlueprintTestCase {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type TestCaseId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export interface RequestBody {
            title?: string; // \S
        }
        namespace Responses {
            export type $201 = Components.Schemas.BlueprintTestCase;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace DuplicateUseCaseTestCase {
        namespace Parameters {
            export type TestCaseId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export interface RequestBody {
            title?: string; // \S
        }
        namespace Responses {
            export type $201 = Components.Schemas.BlueprintTestCase;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace ExportManifest {
        namespace Parameters {
            export type JobId = /**
             * ID of an import or export job (state machine)
             * example:
             * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
             */
            Components.Schemas.JobID;
        }
        export interface PathParameters {
            job_id: Parameters.JobId;
        }
        export interface RequestBody {
            /**
             * An array of resource IDs to export
             */
            selectedResourceIds: string[];
            /**
             * example:
             * journey_HouseConnectionJourney
             */
            resourceName: string;
            metadata?: {
                markdown?: {
                    manifest?: string;
                    preinstall?: string;
                    postinstall?: string;
                };
                docs_link?: string;
                source_blueprint_name?: string;
                source_blueprint_slug?: string;
                source_blueprint_version?: string;
            };
            /**
             * Temporary flag to indicate if multiple resources are being exported
             */
            isExportingMultipleResources?: boolean;
            generateAISummary?: boolean;
            /**
             * example:
             * de
             */
            language?: string;
        }
        namespace Responses {
            export interface $200 {
                jobId?: /**
                 * ID of an import or export job (state machine)
                 * example:
                 * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
                 */
                Components.Schemas.JobID;
            }
        }
    }
    namespace FormatBlueprintDescription {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface RequestBody {
            /**
             * Plain text to format as markdown
             */
            text: string;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * AI-formatted markdown content
                 */
                markdown?: string;
            }
        }
    }
    namespace GetBlueprint {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.Blueprint;
        }
    }
    namespace GetBlueprintAssistantConversation {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type ConversationId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            conversation_id: Parameters.ConversationId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintAssistantConversation;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetBlueprintAssistantSkill {
        namespace Parameters {
            export type SkillName = string; // ^[a-z0-9][a-z0-9-]{0,63}$
        }
        export interface PathParameters {
            skill_name: Parameters.SkillName /* ^[a-z0-9][a-z0-9-]{0,63}$ */;
        }
        namespace Responses {
            export interface $200 {
                name: string;
                description: string;
                /**
                 * Offered to new conversations of the organization.
                 */
                enabled: boolean;
                /**
                 * `SKILL.md` and the reference files, e.g. `references/messart.md`.
                 */
                files: string[];
                /**
                 * Total size of the files in bytes.
                 */
                size: number;
                updated_at: string; // date-time
                updated_by?: string;
                updated_by_name?: string;
                /**
                 * File path to text, e.g. `SKILL.md`, `references/messart.md`.
                 */
                contents?: {
                    [name: string]: string;
                };
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetBlueprintGraphSuggestions {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type Cursor = string;
            export type GenerationId = string; // uuid
            export type Limit = number;
            export type Shape = /* Suggestion shape. `other` holds suggestions that fit none of the named shapes. */ Components.Schemas.BlueprintTestCaseShape;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export interface QueryParameters {
            shape?: Parameters.Shape;
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintGraphSuggestionPage;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace GetBlueprintJob {
        namespace Parameters {
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
        }
        export interface PathParameters {
            job_id: Parameters.JobId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintJob;
        }
    }
    namespace GetBlueprintLineageV3 {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        namespace Responses {
            export interface $200 {
                total?: number;
                entries?: Components.Schemas.LineageEntry[];
            }
        }
    }
    namespace GetBlueprintMergePlan {
        namespace Parameters {
            export type MergePlanId = string;
        }
        export interface PathParameters {
            merge_plan_id: Parameters.MergePlanId;
        }
        namespace Responses {
            export type $200 = /* Summary of an update merge plan. */ Components.Schemas.MergePlanReview;
            export type $404 = Components.Schemas.MergePlanError;
        }
    }
    namespace GetBlueprintMergePlanResource {
        namespace Parameters {
            export type MergePlanId = string;
            export type ResourceKey = string;
        }
        export interface PathParameters {
            merge_plan_id: Parameters.MergePlanId;
            resource_key: Parameters.ResourceKey;
        }
        namespace Responses {
            export type $200 = Components.Schemas.MergePlanResourceReview;
            export type $404 = Components.Schemas.MergePlanError;
        }
    }
    namespace GetBlueprintPreview {
        namespace Parameters {
            export type PreviewId = string;
        }
        export interface PathParameters {
            preview_id: Parameters.PreviewId;
        }
        namespace Responses {
            export type $200 = /* Preview data for a blueprint before installation. Stored temporarily with TTL. */ Components.Schemas.BlueprintPreview;
            export interface $404 {
            }
        }
    }
    namespace GetBlueprintTag {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type TagId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            tag_id: Parameters.TagId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTag;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetBlueprintTagChanges {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type SinceTagId = string;
            export type TagId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            tag_id: Parameters.TagId;
        }
        export interface QueryParameters {
            since_tag_id?: Parameters.SinceTagId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTagChanges;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace GetBlueprintTestCase {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type Revision = number;
            export type TestCaseId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export interface QueryParameters {
            revision?: Parameters.Revision;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestCase;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace GetBlueprintTestInterpretation {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type InterpretationId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            interpretation_id: Parameters.InterpretationId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestInterpretationResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace GetBlueprintTestRun {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type RunId = string; // uuid
            export type TestCaseId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
            run_id: Parameters.RunId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestRun;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace GetBlueprintTestSuite {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type Cursor = string;
            export type Limit = number;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestSuite;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace GetBlueprintTestSuiteRun {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type RunId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            run_id: Parameters.RunId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.SuiteRun;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace GetBulkInstallV3 {
        namespace Parameters {
            export type BulkJobId = string;
        }
        export interface PathParameters {
            bulk_job_id: Parameters.BulkJobId;
        }
        namespace Responses {
            export type $200 = /* Bulk install parent. Never carries target auth tokens. */ Components.Schemas.BulkInstall;
            export interface $404 {
            }
        }
    }
    namespace GetDeploymentHealthReportV3 {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            job_id: Parameters.JobId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.DeploymentHealthReport;
            export interface $404 {
            }
        }
    }
    namespace GetJob {
        namespace Parameters {
            export type JobId = /**
             * ID of an import or export job (state machine)
             * example:
             * 4854bb2a-94f9-424d-a968-3fb17fb0bf89
             */
            Components.Schemas.JobID;
        }
        export interface PathParameters {
            job_id: Parameters.JobId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.Job;
        }
    }
    namespace GetManifest {
        namespace Parameters {
            export type ManifestId = /**
             * ID of an imported / installed manifest
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.ManifestID;
        }
        export interface PathParameters {
            manifest_id: Parameters.ManifestId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.Manifest;
        }
    }
    namespace GetMarketplaceListing {
        namespace Parameters {
            export type BlueprintId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        namespace Responses {
            export interface $200 {
                id: string; // uuid
                blueprint_id: string;
                name: string;
                slug: string;
                documentation_url?: string | null;
                teaser_short_description?: string | null;
                teaser_thumbnail?: string | null; // uri
                details_page_title?: string | null;
                details_page_description?: string | null;
                details_page_hero_image?: string | null; // uri
                details_page_carousel?: string /* uri */[] | null;
                resources_section_description?: string | null;
                resources_section_benefits_title?: string | null;
                /**
                 * HTML
                 */
                resources_section_benefits_list?: string | null;
                /**
                 * HTML
                 */
                resources_section_process_details?: string | null;
                partner?: string | null;
                partner_subtext?: string | null;
                partner_logo?: string | null; // uri
                partner_website_link?: string | null;
                last_updated_on?: string | null;
                requires_customer_portal?: boolean | null;
                process_details_section_title?: string | null;
                is_new_blueprint?: boolean | null;
                available_in?: string | null;
                testimonials?: string[] | null;
                installation_link?: string | null;
                installation_slug?: string | null;
                demo_form_link?: string | null;
                order?: number | null;
                categories?: string[] | null;
                main_category?: string[] | null;
                background_color?: string | null; // ^#[0-9a-fA-F]{6}$
                is_paid?: boolean | null;
                is_internal?: boolean | null;
                /**
                 * Webflow item ids of the Resources collection
                 */
                resource_cards?: string[] | null;
                /**
                 * Webflow item ids of the Journeys collection
                 */
                journeys?: string[] | null;
                /**
                 * Webflow item ids of the Compatible Apps collection
                 */
                compatible_apps?: string[] | null;
                /**
                 * Not sent to Webflow; cleared when a version goes live
                 */
                release_notes?: string | null;
                status: "draft" | "live" | "archived";
                created_at?: string; // date-time
                updated_at?: string; // date-time
                /**
                 * Snapshot of what is currently live
                 */
                live?: {
                    version_id?: string;
                    version_name?: string | null;
                    published_at?: string; // date-time
                    installation_link?: string | null;
                    content?: Components.Schemas.MarketplaceListingUpdate;
                } | null;
                /**
                 * The newest draft tag of the blueprint; set when a draft is created
                 */
                base_tag_id?: string | null;
                /**
                 * Set on single-listing responses. The listing text differs from the base draft's saved text or, without a
                 * base, from the live version's text.
                 *
                 */
                has_unsaved_changes?: boolean;
                webflow_item_id?: string | null;
                /**
                 * Informational record of the last Webflow push
                 */
                webflow_sync?: {
                    status?: "ok" | "failed" | "skipped";
                    at?: string; // date-time
                    error?: string | null;
                } | null;
                /**
                 * Mode of the Webflow push in this stage: `draft` (draft mode: new items are created as drafts; existing items get staged changes; nothing is published) or `live`
                 */
                marketplace_mode: "draft" | "live";
                /**
                 * Versions without `resources` and `content`
                 */
                versions?: Components.Schemas.MarketplaceListingVersion[];
                has_publishable_draft?: boolean;
                /**
                 * The listing text differs from the text of the live version; publish it with publishMarketplaceListingContent
                 */
                has_unpublished_content?: boolean;
            }
            export interface $404 {
            }
        }
    }
    namespace GetMarketplaceListingById {
        namespace Parameters {
            export type ListingId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
        }
        namespace Responses {
            export interface $200 {
                id: string; // uuid
                blueprint_id: string;
                name: string;
                slug: string;
                documentation_url?: string | null;
                teaser_short_description?: string | null;
                teaser_thumbnail?: string | null; // uri
                details_page_title?: string | null;
                details_page_description?: string | null;
                details_page_hero_image?: string | null; // uri
                details_page_carousel?: string /* uri */[] | null;
                resources_section_description?: string | null;
                resources_section_benefits_title?: string | null;
                /**
                 * HTML
                 */
                resources_section_benefits_list?: string | null;
                /**
                 * HTML
                 */
                resources_section_process_details?: string | null;
                partner?: string | null;
                partner_subtext?: string | null;
                partner_logo?: string | null; // uri
                partner_website_link?: string | null;
                last_updated_on?: string | null;
                requires_customer_portal?: boolean | null;
                process_details_section_title?: string | null;
                is_new_blueprint?: boolean | null;
                available_in?: string | null;
                testimonials?: string[] | null;
                installation_link?: string | null;
                installation_slug?: string | null;
                demo_form_link?: string | null;
                order?: number | null;
                categories?: string[] | null;
                main_category?: string[] | null;
                background_color?: string | null; // ^#[0-9a-fA-F]{6}$
                is_paid?: boolean | null;
                is_internal?: boolean | null;
                /**
                 * Webflow item ids of the Resources collection
                 */
                resource_cards?: string[] | null;
                /**
                 * Webflow item ids of the Journeys collection
                 */
                journeys?: string[] | null;
                /**
                 * Webflow item ids of the Compatible Apps collection
                 */
                compatible_apps?: string[] | null;
                /**
                 * Not sent to Webflow; cleared when a version goes live
                 */
                release_notes?: string | null;
                status: "draft" | "live" | "archived";
                created_at?: string; // date-time
                updated_at?: string; // date-time
                /**
                 * Snapshot of what is currently live
                 */
                live?: {
                    version_id?: string;
                    version_name?: string | null;
                    published_at?: string; // date-time
                    installation_link?: string | null;
                    content?: Components.Schemas.MarketplaceListingUpdate;
                } | null;
                /**
                 * The newest draft tag of the blueprint; set when a draft is created
                 */
                base_tag_id?: string | null;
                /**
                 * Set on single-listing responses. The listing text differs from the base draft's saved text or, without a
                 * base, from the live version's text.
                 *
                 */
                has_unsaved_changes?: boolean;
                webflow_item_id?: string | null;
                /**
                 * Informational record of the last Webflow push
                 */
                webflow_sync?: {
                    status?: "ok" | "failed" | "skipped";
                    at?: string; // date-time
                    error?: string | null;
                } | null;
                /**
                 * Mode of the Webflow push in this stage: `draft` (draft mode: new items are created as drafts; existing items get staged changes; nothing is published) or `live`
                 */
                marketplace_mode: "draft" | "live";
                /**
                 * Versions without `resources` and `content`
                 */
                versions?: Components.Schemas.MarketplaceListingVersion[];
                has_publishable_draft?: boolean;
                /**
                 * The listing text differs from the text of the live version; publish it with publishMarketplaceListingContent
                 */
                has_unpublished_content?: boolean;
            }
            export interface $404 {
            }
        }
    }
    namespace GetMarketplaceListingWebflowOptions {
        namespace Responses {
            export type $200 = Components.Schemas.MarketplaceWebflowOptions;
            export interface $403 {
            }
            export interface $502 {
            }
        }
    }
    namespace GetRestorePreview {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            job_id: Parameters.JobId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.RestoreOutcome;
            export interface $404 {
            }
        }
    }
    namespace GetRestorePreviewReport {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
            export type PreviewId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            job_id: Parameters.JobId;
            preview_id: Parameters.PreviewId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.RestorePreviewReport;
            export interface $404 {
            }
        }
    }
    namespace GetSourceTestOperation {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type RunId = string; // uuid
            export type TestCaseId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
            run_id: Parameters.RunId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSourceTestOperation;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace GetSourceTestOperationForUseCase {
        namespace Parameters {
            export type RunId = string; // uuid
            export type TestCaseId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
            run_id: Parameters.RunId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSourceTestOperation;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace GetUniquenessCriteria {
        namespace Responses {
            export type $200 = Components.Schemas.UniquenessCriteria;
            export interface $404 {
            }
        }
    }
    namespace GetUseCase {
        namespace Parameters {
            export type UseCaseId = Components.Schemas.UseCaseID /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.UseCase;
            export interface $404 {
            }
        }
    }
    namespace GetUseCaseGraphSuggestions {
        namespace Parameters {
            export type Cursor = string;
            export type GenerationId = string; // uuid
            export type Limit = number;
            export type Shape = /* Suggestion shape. `other` holds suggestions that fit none of the named shapes. */ Components.Schemas.BlueprintTestCaseShape;
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export interface QueryParameters {
            shape?: Parameters.Shape;
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintGraphSuggestionPage;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace GetUseCaseTestCase {
        namespace Parameters {
            export type Revision = number;
            export type TestCaseId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export interface QueryParameters {
            revision?: Parameters.Revision;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestCase;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace GetUseCaseTestInterpretation {
        namespace Parameters {
            export type InterpretationId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            interpretation_id: Parameters.InterpretationId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestInterpretationResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace GetUseCaseTestRun {
        namespace Parameters {
            export type RunId = string; // uuid
            export type TestCaseId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
            run_id: Parameters.RunId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestRun;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace GetUseCaseTestSuite {
        namespace Parameters {
            export type Cursor = string;
            export type Limit = number;
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestSuite;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace GetUseCaseTestSuiteRun {
        namespace Parameters {
            export type RunId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            run_id: Parameters.RunId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.SuiteRun;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace InstallBlueprintV3 {
        export type RequestBody = {
            source_org_id: string;
            source_blueprint_id: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            /**
             * S3 key to the blueprint zip file
             */
            source_blueprint_file?: string;
            destination_org_id: string;
            /**
             * Blueprint instance to install into. Optional (one is created when omitted), but when
             * present it must be non-empty and not blank: an empty or whitespace-only value is
             * rejected with a 400 whose body carries `code: destination_blueprint_instance_required`.
             *
             */
            destination_blueprint_id?: string;
            /**
             * Auth token for the destination org. Required for cross-org installs where the caller's token belongs to the source org. Defaults to the caller's bearer token.
             */
            destination_auth_token?: string;
            source_blueprint_type?: "marketplace";
            options?: Components.Schemas.BlueprintInstallationJobOptions;
            /**
             * Slug for marketplace blueprint consistency
             */
            slug?: string;
            /**
             * When `true`, the install skips the manual plan-approval step and applies
             * straight after plan + snapshot succeed (no `:continue` call needed).
             * Defaults to `false`. Used internally by the bulk-install worker.
             * Rejected with 403 for AI-agent callers, whose installs must be approved
             * by the user at the plan step.
             *
             */
            auto_apply?: boolean;
            /**
             * Lets the install refresh the caller's session on its own, so a run that
             * outlives the ~60 minute token lifetime continues without the user present.
             * Held server-side for the job's lifetime, referenced from the state machine
             * rather than embedded in it, and deleted when the job finishes.
             *
             * Optional. Without it an install that outruns its token pauses at
             * `status: "REAUTH_REQUIRED"` and waits to be resumed through
             * `POST /v2/blueprint-manifest/jobs/{job_id}:continue`.
             *
             * Bounded by the refresh token itself (18 hours), not unlimited.
             *
             */
            session_credentials?: {
                /**
                 * Cognito refresh token for the caller, scoped to the source org.
                 */
                refresh_token: string; // password
                /**
                 * The Cognito app client the refresh token was issued for. Required because
                 * epilot provisions one user pool and app client per organization at
                 * runtime, so the service cannot derive it.
                 *
                 */
                client_id: string;
                /**
                 * Cross-org installs only. The destination credential is not a Cognito
                 * session — it is minted from the refreshed source session through
                 * sandbox-api, so it is re-derived per continuation instead of stored.
                 *
                 */
                pipeline_id?: string;
            };
        } | {
            source_org_id?: string;
            source_blueprint_id?: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            /**
             * S3 key to the blueprint zip file
             */
            source_blueprint_file: string;
            destination_org_id: string;
            /**
             * Blueprint instance to install into. Optional (one is created when omitted), but when
             * present it must be non-empty and not blank: an empty or whitespace-only value is
             * rejected with a 400 whose body carries `code: destination_blueprint_instance_required`.
             *
             */
            destination_blueprint_id?: string;
            /**
             * Auth token for the destination org. Required for cross-org installs where the caller's token belongs to the source org. Defaults to the caller's bearer token.
             */
            destination_auth_token?: string;
            source_blueprint_type?: "marketplace";
            options?: Components.Schemas.BlueprintInstallationJobOptions;
            /**
             * Slug for marketplace blueprint consistency
             */
            slug?: string;
            /**
             * When `true`, the install skips the manual plan-approval step and applies
             * straight after plan + snapshot succeed (no `:continue` call needed).
             * Defaults to `false`. Used internally by the bulk-install worker.
             * Rejected with 403 for AI-agent callers, whose installs must be approved
             * by the user at the plan step.
             *
             */
            auto_apply?: boolean;
            /**
             * Lets the install refresh the caller's session on its own, so a run that
             * outlives the ~60 minute token lifetime continues without the user present.
             * Held server-side for the job's lifetime, referenced from the state machine
             * rather than embedded in it, and deleted when the job finishes.
             *
             * Optional. Without it an install that outruns its token pauses at
             * `status: "REAUTH_REQUIRED"` and waits to be resumed through
             * `POST /v2/blueprint-manifest/jobs/{job_id}:continue`.
             *
             * Bounded by the refresh token itself (18 hours), not unlimited.
             *
             */
            session_credentials?: {
                /**
                 * Cognito refresh token for the caller, scoped to the source org.
                 */
                refresh_token: string; // password
                /**
                 * The Cognito app client the refresh token was issued for. Required because
                 * epilot provisions one user pool and app client per organization at
                 * runtime, so the service cannot derive it.
                 *
                 */
                client_id: string;
                /**
                 * Cross-org installs only. The destination credential is not a Cognito
                 * session — it is minted from the refreshed source session through
                 * sandbox-api, so it is re-derived per continuation instead of stored.
                 *
                 */
                pipeline_id?: string;
            };
        };
        namespace Responses {
            export interface $202 {
                job_id?: /**
                 * ID of a job
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintJobID;
                destination_blueprint_id?: /**
                 * ID of a blueprint
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintID;
            }
            export interface $400 {
                status?: number;
                error?: string;
                /**
                 * `destination_blueprint_instance_required` when `destination_blueprint_id` is blank
                 */
                code?: string;
            }
            export type $403 = /* Body of an error raised by a handler. `error` is human-readable prose. */ Components.Schemas.ApiErrorResponse;
        }
    }
    namespace ListBlueprintAssistantConversations {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type Mine = boolean;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface QueryParameters {
            mine?: Parameters.Mine;
        }
        namespace Responses {
            export interface $200 {
                results: Components.Schemas.BlueprintAssistantConversationSummary[];
            }
            export interface $403 {
            }
        }
    }
    namespace ListBlueprintAssistantSkills {
        namespace Responses {
            export interface $200 {
                results?: Components.Schemas.BlueprintAssistantSkill[];
                defaults?: Components.Schemas.BlueprintAssistantDefaultSkill[];
                limits?: {
                    [name: string]: number;
                };
            }
            export interface $403 {
            }
        }
    }
    namespace ListBlueprintJobs {
        namespace Responses {
            export interface $200 {
                /**
                 * example:
                 * 1
                 */
                total?: number;
                results?: Components.Schemas.BlueprintJob[];
            }
        }
    }
    namespace ListBlueprintMergePlanResources {
        namespace Parameters {
            export type Cursor = string;
            export type Limit = number;
            export type MergePlanId = string;
        }
        export interface PathParameters {
            merge_plan_id: Parameters.MergePlanId;
        }
        export interface QueryParameters {
            cursor?: Parameters.Cursor;
            limit?: Parameters.Limit;
        }
        namespace Responses {
            export type $200 = Components.Schemas.MergePlanResourcePage;
            export type $400 = Components.Schemas.MergePlanError;
            export type $404 = Components.Schemas.MergePlanError;
            export type $409 = Components.Schemas.MergePlanError;
        }
    }
    namespace ListBlueprintTags {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type Kind = /* `release`: a semantic version someone tagged. `sync`: recorded automatically for every sync, named by time, for debugging. `draft`: a saved checkpoint of the resources and the listing text, never published directly. */ Components.Schemas.BlueprintTagKind;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface QueryParameters {
            kind?: Parameters.Kind;
        }
        namespace Responses {
            export interface $200 {
                tags: Components.Schemas.BlueprintTag[];
            }
            export interface $403 {
            }
        }
    }
    namespace ListBlueprintTestCases {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type Cursor = string;
            export type Limit = number;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestCasePage;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace ListBlueprintTestRuns {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type Cursor = string;
            export type Limit = number;
            export type TestCaseId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestRunPage;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace ListBlueprints {
        namespace Parameters {
            export type Archived = boolean;
        }
        export interface QueryParameters {
            archived?: Parameters.Archived;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * example:
                 * 1
                 */
                total?: number;
                results?: Components.Schemas.Blueprint[];
            }
        }
    }
    namespace ListBulkInstallTargetsV3 {
        namespace Parameters {
            export type BulkJobId = string;
            export type Cursor = string;
            export type Limit = number;
        }
        export interface PathParameters {
            bulk_job_id: Parameters.BulkJobId;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BulkInstallTargetList;
            export interface $404 {
            }
        }
    }
    namespace ListInstalledManifests {
        namespace Responses {
            export interface $200 {
                /**
                 * example:
                 * 1
                 */
                total?: number;
                results?: Components.Schemas.ManifestItem[];
            }
        }
    }
    namespace ListInstalledMarketplaceBlueprints {
        namespace Responses {
            export interface $200 {
                /**
                 * example:
                 * 1
                 */
                total?: number;
                results?: /* Summary of an installed marketplace blueprint for version tracking */ Components.Schemas.InstalledMarketplaceBlueprintItem[];
            }
        }
    }
    namespace ListMarketplaceListingVersions {
        namespace Parameters {
            export type ListingId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * Versions without `resources` and `content`
                 */
                versions?: Components.Schemas.MarketplaceListingVersion[];
            }
        }
    }
    namespace ListMarketplaceListings {
        namespace Responses {
            export interface $200 {
                listings?: Components.Schemas.MarketplaceListing[];
            }
        }
    }
    namespace ListMarketplaceSlugs {
        namespace Responses {
            export interface $200 {
                results?: {
                    /**
                     * The installation slug identifier for the blueprint (used for publishing).
                     * example:
                     * wallbox_b2c
                     */
                    slug?: string;
                    /**
                     * The marketplace page slug for the Webflow CMS item (used for display).
                     * example:
                     * wallbox-b2c
                     */
                    marketplace_slug?: string;
                    /**
                     * example:
                     * v1.0.0
                     */
                    version?: string;
                    /**
                     * example:
                     * Wallbox B2C
                     */
                    name?: string;
                    /**
                     * example:
                     * https://portal.epilot.cloud/app/blueprints/install/marketplace/wallbox_b2c?s3Ref=https://example.com/blueprint.zip
                     */
                    installation_link?: string;
                }[];
            }
        }
    }
    namespace ListUniquenessCriteria {
        namespace Responses {
            export interface $200 {
                results?: Components.Schemas.UniquenessCriteria[];
                /**
                 * Built-in default uniqueness fields per resource type, as used by
                 * the install engines when no custom criteria are configured.
                 *
                 */
                defaults?: {
                    [name: string]: string[];
                };
                /**
                 * Resource types whose criteria are fixed by epilot and cannot be
                 * customized (writes are rejected). Shown read-only in the UI.
                 *
                 */
                readonly_types?: string[];
            }
        }
    }
    namespace ListUseCaseTestCases {
        namespace Parameters {
            export type Cursor = string;
            export type Limit = number;
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestCasePage;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace ListUseCaseTestRuns {
        namespace Parameters {
            export type Cursor = string;
            export type Limit = number;
            export type TestCaseId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestRunPage;
            export type $400 = Components.Schemas.BlueprintTestRunError;
            export type $401 = Components.Schemas.BlueprintTestRunError;
            export type $403 = Components.Schemas.BlueprintTestRunError;
            export type $404 = Components.Schemas.BlueprintTestRunError;
            export type $409 = Components.Schemas.BlueprintTestRunError;
            export type $429 = Components.Schemas.BlueprintTestRunError;
            export type $503 = Components.Schemas.BlueprintTestRunError;
        }
    }
    namespace ListUseCases {
        namespace Responses {
            export interface $200 {
                results: Components.Schemas.UseCaseSummary[];
            }
        }
    }
    namespace MigrateBlueprintV1TestCases {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface RequestBody {
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintV1TestCaseMigration;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $501 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace PreInstallBlueprint {
        export interface RequestBody {
            /**
             * URL to the blueprint zip file
             */
            blueprint_file?: string;
            source_blueprint_type?: "marketplace";
            /**
             * Slug to enforce in this blueprint. Used in marketplace blueprints to keep it consistent with webflow.
             */
            slug?: string;
        }
        namespace Responses {
            export type $200 = /* Preview data for a blueprint before installation. Stored temporarily with TTL. */ Components.Schemas.BlueprintPreview;
            export interface $400 {
            }
        }
    }
    namespace PreInstallBlueprintV3 {
        export interface RequestBody {
            /**
             * S3 key of a V3 blueprint package previously uploaded through uploadManifest
             */
            blueprint_file: string;
            source_blueprint_type?: "marketplace";
            /**
             * Marketplace slug to preserve across updates
             */
            slug?: string;
        }
        namespace Responses {
            export type $200 = /* Preview data for a blueprint before installation. Stored temporarily with TTL. */ Components.Schemas.BlueprintPreview;
            export interface $400 {
            }
            export interface $404 {
            }
        }
    }
    namespace PreviewBlueprintMergeRevert {
        namespace Parameters {
            export type MergePlanId = string;
        }
        export interface PathParameters {
            merge_plan_id: Parameters.MergePlanId;
        }
        export interface RequestBody {
        }
        namespace Responses {
            export type $200 = Components.Schemas.MergeRevertPreview;
            export type $404 = Components.Schemas.MergePlanError;
            export type $409 = Components.Schemas.MergePlanError;
        }
    }
    namespace PublishBlueprintV3 {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface RequestBody {
            /**
             * When true, upload the package with public access and create or overwrite the
             * blueprint's Webflow CMS listing. Leave unset for a download-only package build.
             *
             */
            publish_to_marketplace?: boolean;
            /**
             * Marketplace slug to publish under. Overrides the blueprint's stored slug, which
             * is used when this is omitted. Required (here or on the blueprint) when
             * `publish_to_marketplace` is true.
             *
             */
            slug?: string;
            /**
             * Version for the marketplace listing. Defaults to the blueprint's stored version.
             */
            version?: string;
            /**
             * Display name for the marketplace listing. Defaults to the blueprint's title.
             */
            name?: string;
        }
        namespace Responses {
            export interface $202 {
                job_id: /**
                 * ID of a job
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintJobID;
            }
        }
    }
    namespace PublishMarketplaceListingContent {
        namespace Parameters {
            export type ListingId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.MarketplaceListing;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $413 {
            }
            export interface $502 {
            }
        }
    }
    namespace PublishMarketplaceListingVersion {
        namespace Parameters {
            export type ListingId = string;
            export type VersionId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
            version_id: Parameters.VersionId;
        }
        export interface RequestBody {
            /**
             * Release notes; when absent, the version's own note or else its tag's `note`. `null` publishes without notes.
             */
            update_note?: string | null;
        }
        namespace Responses {
            export type $200 = Components.Schemas.MarketplaceListing;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $413 {
            }
            export interface $502 {
            }
        }
    }
    namespace PutUniquenessCriteria {
        export interface RequestBody {
            fields: [
                string,
                ...string[]
            ];
            /**
             * Org IDs this rule was also applied to (the UI's "Also apply to"
             * selection). Stored so the selection survives reloads; each target
             * org still holds its own criteria row.
             *
             */
            propagated_to?: string[];
        }
        namespace Responses {
            export type $200 = Components.Schemas.UniquenessCriteria;
            export interface $400 {
            }
        }
    }
    namespace QueryBlueprintSuggestionGraph {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type GenerationId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintSuggestionGraphQuery;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSuggestionGraphQueryResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace QueryUseCaseSuggestionGraph {
        namespace Parameters {
            export type GenerationId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintSuggestionGraphQuery;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSuggestionGraphQueryResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace ReplanBlueprintMergePlan {
        namespace Parameters {
            export type MergePlanId = string;
        }
        export interface PathParameters {
            merge_plan_id: Parameters.MergePlanId;
        }
        export type RequestBody = /* Body of discard and refresh requests. */ Components.Schemas.MergePlanRevisionRequest;
        namespace Responses {
            export type $202 = Components.Schemas.MergePlanReplanResult;
            export type $403 = /* Body of an error raised by a handler. `error` is human-readable prose. */ Components.Schemas.ApiErrorResponse;
            export type $404 = Components.Schemas.MergePlanError;
            export type $409 = Components.Schemas.MergePlanError;
        }
    }
    namespace RestoreBlueprintDeploymentV3 {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            job_id: Parameters.JobId;
        }
        namespace Responses {
            export interface $202 {
                job_id?: /**
                 * ID of a job
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintJobID;
                blueprint_instance_id?: /**
                 * ID of a blueprint
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintID;
                snapshot_id?: string;
            }
            export interface $400 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace RestoreMarketplaceListingContent {
        namespace Parameters {
            export type ListingId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
        }
        export interface RequestBody {
            tag_id: string;
        }
        namespace Responses {
            export type $200 = Components.Schemas.MarketplaceListing;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $413 {
            }
        }
    }
    namespace RetryBulkInstallTargetV3 {
        namespace Parameters {
            export type BulkJobId = string;
            export type DestinationOrgId = string;
        }
        export interface PathParameters {
            bulk_job_id: Parameters.BulkJobId;
            destination_org_id: Parameters.DestinationOrgId;
        }
        export interface RequestBody {
            /**
             * Write-only auth token for the destination org used for the new attempt.
             */
            destination_auth_token: string;
        }
        namespace Responses {
            export type $200 = /**
             * A single destination of a bulk install. `job` is the hydrated latest child
             * install job derived from `job_ids.at(-1)`. Auth tokens are never stored or returned.
             *
             */
            Components.Schemas.BulkInstallTarget;
            export interface $400 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace RetryInstallationJob {
        namespace Parameters {
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
        }
        export interface PathParameters {
            job_id: Parameters.JobId;
        }
        export interface RequestBody {
            /**
             * Token for the job's source org (e.g. the pipeline token). Needed for a cross-org job; never persisted.
             */
            source_auth_token?: string;
        }
        namespace Responses {
            export interface $202 {
                job_id?: /**
                 * ID of a job
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintJobID;
                destination_blueprint_id?: /**
                 * ID of a blueprint
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintID;
            }
            export interface $400 {
            }
            export type $403 = /* Body of an error raised by a handler. `error` is human-readable prose. */ Components.Schemas.ApiErrorResponse;
            export interface $404 {
            }
        }
    }
    namespace SendBlueprintAssistantMessage {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export type RequestBody = Components.Schemas.BlueprintAssistantMessageRequest;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintAssistantConversation;
            export type $202 = Components.Schemas.BlueprintAssistantConversation;
            export interface $403 {
            }
            export interface $409 {
            }
        }
    }
    namespace SetBlueprintDeploymentPostSyncChecklist {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type JobId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            job_id: Parameters.JobId;
        }
        export interface RequestBody {
            post_sync_checklist: /* What is left to do in the destination after this sync, as a checklist. */ Components.Schemas.BlueprintDeploymentPostSyncChecklist;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintDeployment;
            export interface $400 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace SetBlueprintResourcesEnabled {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface RequestBody {
            /**
             * At most 1000 items; enforced by the service boundary.
             */
            items: [
                Components.Schemas.BlueprintResourceEnabledChange,
                ...Components.Schemas.BlueprintResourceEnabledChange[]
            ];
        }
        namespace Responses {
            export interface $200 {
                disabled: /**
                 * ID of a blueprint resource
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintResourceID[];
                /**
                 * Re-enabled resources, including hidden dependencies re-enabled with their parent
                 */
                enabled: /**
                 * ID of a blueprint resource
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintResourceID[];
                skipped: {
                    id: /**
                     * ID of a blueprint resource
                     * example:
                     * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                     */
                    Components.Schemas.BlueprintResourceID;
                    reason: "not_in_blueprint" | "root" | "unchanged";
                }[];
            }
            export interface $404 {
            }
        }
    }
    namespace SubmitBlueprintTestFlowPlan {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type GenerationId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = /* The business flows the plan session proposes. Checked by the service (1 to 11 flows; `name` 3 to 80 characters, `why` at most 200; only subject node ids from the outline). A plan that fails the check is replaced by the candidate flows. */ Components.Schemas.BlueprintTestFlowPlan;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestFlowPlanResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace SubmitBlueprintTestSuggestionPart {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type PartKey = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            part_key: Parameters.PartKey;
        }
        export type RequestBody = Components.Schemas.BlueprintSuggestionSubmission;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSuggestionPartResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace SubmitBlueprintTestSuggestions {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type GenerationId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintSuggestionSubmission;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSuggestionSubmissionResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace SubmitUseCaseTestFlowPlan {
        namespace Parameters {
            export type GenerationId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = /* The business flows the plan session proposes. Checked by the service (1 to 11 flows; `name` 3 to 80 characters, `why` at most 200; only subject node ids from the outline). A plan that fails the check is replaced by the candidate flows. */ Components.Schemas.BlueprintTestFlowPlan;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestFlowPlanResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace SubmitUseCaseTestSuggestionPart {
        namespace Parameters {
            export type PartKey = string;
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            part_key: Parameters.PartKey;
        }
        export type RequestBody = Components.Schemas.BlueprintSuggestionSubmission;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSuggestionPartResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace SubmitUseCaseTestSuggestions {
        namespace Parameters {
            export type GenerationId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            generation_id: Parameters.GenerationId /* uuid */;
        }
        export type RequestBody = Components.Schemas.BlueprintSuggestionSubmission;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintSuggestionSubmissionResult;
            export type $400 = Components.Schemas.BlueprintTestSuiteError;
            export type $401 = Components.Schemas.BlueprintTestSuiteError;
            export type $403 = Components.Schemas.BlueprintTestSuiteError;
            export type $404 = Components.Schemas.BlueprintTestSuiteError;
            export type $409 = Components.Schemas.BlueprintTestSuiteError;
            export type $503 = Components.Schemas.BlueprintTestSuiteError;
        }
    }
    namespace SuggestBlueprintResources {
        export type RequestBody = Components.Schemas.SuggestBlueprintResourcesRequest;
        namespace Responses {
            export type $200 = Components.Schemas.SuggestBlueprintResourcesResponse;
        }
    }
    namespace SyncDependencies {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type Trigger = "manual" | "pre_sync" | "post_revert";
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface QueryParameters {
            trigger?: Parameters.Trigger;
        }
        namespace Responses {
            export interface $202 {
                job_id?: /**
                 * ID of a job
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintJobID;
            }
            export interface $404 {
            }
        }
    }
    namespace SyncMarketplaceListing {
        namespace Parameters {
            export type ListingId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.MarketplaceListing;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $502 {
            }
        }
    }
    namespace TriggerDeploymentHealthCheckV3 {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            job_id: Parameters.JobId;
        }
        export interface RequestBody {
            /**
             * Source/sandbox org to deep-compare entity mappings against.
             */
            source_org_id?: string;
            /**
             * Read token for the source org. Never persisted; used only for this scan.
             */
            source_auth_token?: string;
        }
        namespace Responses {
            export type $202 = Components.Schemas.DeploymentHealthReport;
            export interface $404 {
            }
        }
    }
    namespace TriggerRestorePreview {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type JobId = /**
             * ID of a job
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintJobID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            job_id: Parameters.JobId;
        }
        namespace Responses {
            export type $202 = Components.Schemas.RestorePreviewReport;
            export interface $404 {
            }
        }
    }
    namespace UnpublishMarketplaceListing {
        namespace Parameters {
            export type ListingId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.MarketplaceListing;
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $502 {
            }
        }
    }
    namespace UpdateBlueprint {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export type RequestBody = Components.Schemas.Blueprint;
        namespace Responses {
            export type $200 = Components.Schemas.Blueprint;
            export interface $409 {
            }
        }
    }
    namespace UpdateBlueprintAssistantSkill {
        namespace Parameters {
            export type SkillName = string; // ^[a-z0-9][a-z0-9-]{0,63}$
        }
        export interface PathParameters {
            skill_name: Parameters.SkillName /* ^[a-z0-9][a-z0-9-]{0,63}$ */;
        }
        export interface RequestBody {
            enabled: boolean;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintAssistantSkill;
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace UpdateBlueprintDeploymentNote {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type JobId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            job_id: Parameters.JobId;
        }
        export interface RequestBody {
            /**
             * The note. `null` or an empty string clears it.
             */
            note: string | null;
        }
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintDeployment;
            export interface $400 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
        }
    }
    namespace UpdateBlueprintMergePlanResolutions {
        namespace Parameters {
            export type MergePlanId = string;
        }
        export interface PathParameters {
            merge_plan_id: Parameters.MergePlanId;
        }
        export type RequestBody = Components.Schemas.MergePlanResolutionsUpdate;
        namespace Responses {
            export type $200 = /* Summary of an update merge plan. */ Components.Schemas.MergePlanReview;
            export type $404 = Components.Schemas.MergePlanError;
            export type $409 = Components.Schemas.MergePlanError;
            export type $422 = Components.Schemas.MergePlanError;
        }
    }
    namespace UpdateBlueprintNote {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type NoteId = string;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            note_id: Parameters.NoteId;
        }
        export interface RequestBody {
            /**
             * Plain-text note body. Must not be blank.
             */
            text: string;
        }
        namespace Responses {
            export type $200 = /* A single internal note on a blueprint. */ Components.Schemas.BlueprintNote;
            export interface $400 {
                message?: string;
            }
            export interface $404 {
                message?: string;
            }
        }
    }
    namespace UpdateBlueprintResource {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            export type ResourceId = /**
             * ID of a blueprint resource
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintResourceID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
            resource_id: Parameters.ResourceId;
        }
        export type RequestBody = Components.Schemas.BlueprintResource;
        namespace Responses {
            export interface $200 {
                resources?: Components.Schemas.BlueprintResource[];
            }
        }
    }
    namespace UpdateBlueprintTestCase {
        namespace Parameters {
            export type BlueprintId = string; // ^[a-zA-Z0-9_-]+$
            export type TestCaseId = string; // uuid
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export type RequestBody = /* `expectation` is required for schema version 1 and must be absent for schema version 2 (title-only rename). */ Components.Schemas.BlueprintTestCaseUpdate;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestCase;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace UpdateManifest {
        namespace Parameters {
            export type ManifestId = /**
             * ID of an imported / installed manifest
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.ManifestID;
        }
        export interface PathParameters {
            manifest_id: Parameters.ManifestId;
        }
        export type RequestBody = Components.Schemas.PutManifestPayload;
        namespace Responses {
            export type $200 = Components.Schemas.Manifest;
        }
    }
    namespace UpdateMarketplaceListing {
        namespace Parameters {
            export type ListingId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
        }
        export type RequestBody = Components.Schemas.MarketplaceListingUpdate;
        namespace Responses {
            export interface $200 {
                id: string; // uuid
                blueprint_id: string;
                name: string;
                slug: string;
                documentation_url?: string | null;
                teaser_short_description?: string | null;
                teaser_thumbnail?: string | null; // uri
                details_page_title?: string | null;
                details_page_description?: string | null;
                details_page_hero_image?: string | null; // uri
                details_page_carousel?: string /* uri */[] | null;
                resources_section_description?: string | null;
                resources_section_benefits_title?: string | null;
                /**
                 * HTML
                 */
                resources_section_benefits_list?: string | null;
                /**
                 * HTML
                 */
                resources_section_process_details?: string | null;
                partner?: string | null;
                partner_subtext?: string | null;
                partner_logo?: string | null; // uri
                partner_website_link?: string | null;
                last_updated_on?: string | null;
                requires_customer_portal?: boolean | null;
                process_details_section_title?: string | null;
                is_new_blueprint?: boolean | null;
                available_in?: string | null;
                testimonials?: string[] | null;
                installation_link?: string | null;
                installation_slug?: string | null;
                demo_form_link?: string | null;
                order?: number | null;
                categories?: string[] | null;
                main_category?: string[] | null;
                background_color?: string | null; // ^#[0-9a-fA-F]{6}$
                is_paid?: boolean | null;
                is_internal?: boolean | null;
                /**
                 * Webflow item ids of the Resources collection
                 */
                resource_cards?: string[] | null;
                /**
                 * Webflow item ids of the Journeys collection
                 */
                journeys?: string[] | null;
                /**
                 * Webflow item ids of the Compatible Apps collection
                 */
                compatible_apps?: string[] | null;
                /**
                 * Not sent to Webflow; cleared when a version goes live
                 */
                release_notes?: string | null;
                status: "draft" | "live" | "archived";
                created_at?: string; // date-time
                updated_at?: string; // date-time
                /**
                 * Snapshot of what is currently live
                 */
                live?: {
                    version_id?: string;
                    version_name?: string | null;
                    published_at?: string; // date-time
                    installation_link?: string | null;
                    content?: Components.Schemas.MarketplaceListingUpdate;
                } | null;
                /**
                 * The newest draft tag of the blueprint; set when a draft is created
                 */
                base_tag_id?: string | null;
                /**
                 * Set on single-listing responses. The listing text differs from the base draft's saved text or, without a
                 * base, from the live version's text.
                 *
                 */
                has_unsaved_changes?: boolean;
                webflow_item_id?: string | null;
                /**
                 * Informational record of the last Webflow push
                 */
                webflow_sync?: {
                    status?: "ok" | "failed" | "skipped";
                    at?: string; // date-time
                    error?: string | null;
                } | null;
                /**
                 * Mode of the Webflow push in this stage: `draft` (draft mode: new items are created as drafts; existing items get staged changes; nothing is published) or `live`
                 */
                marketplace_mode: "draft" | "live";
                /**
                 * The listing text differs from the text of the live version; publish it with publishMarketplaceListingContent
                 */
                has_unpublished_content?: boolean;
            }
            export interface $400 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $413 {
            }
        }
    }
    namespace UpdateMarketplaceListingVersion {
        namespace Parameters {
            export type ListingId = string;
            export type VersionId = string;
        }
        export interface PathParameters {
            listing_id: Parameters.ListingId;
            version_id: Parameters.VersionId;
        }
        export interface RequestBody {
            update_note?: string | null;
            required_features?: string[];
            recommended_apps?: string[];
        }
        namespace Responses {
            export type $200 = Components.Schemas.MarketplaceListingVersion;
            export interface $400 {
            }
            export interface $404 {
            }
        }
    }
    namespace UpdateUseCase {
        namespace Parameters {
            export type UseCaseId = Components.Schemas.UseCaseID /* ^[a-zA-Z0-9_-]+$ */;
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId;
        }
        export type RequestBody = Components.Schemas.UseCaseInput;
        namespace Responses {
            export type $200 = Components.Schemas.UseCase;
            export interface $400 {
            }
            export interface $404 {
            }
        }
    }
    namespace UpdateUseCaseTestCase {
        namespace Parameters {
            export type TestCaseId = string; // uuid
            export type UseCaseId = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            use_case_id: Parameters.UseCaseId /* ^[a-zA-Z0-9_-]+$ */;
            test_case_id: Parameters.TestCaseId /* uuid */;
        }
        export type RequestBody = /* `expectation` is required for schema version 1 and must be absent for schema version 2 (title-only rename). */ Components.Schemas.BlueprintTestCaseUpdate;
        namespace Responses {
            export type $200 = Components.Schemas.BlueprintTestCase;
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
            export interface $503 {
            }
        }
    }
    namespace UploadBlueprintAssistantSkill {
        export type RequestBody = Components.Schemas.BlueprintAssistantSkillUpload;
        namespace Responses {
            export interface $200 {
                name: string;
                description: string;
                /**
                 * Offered to new conversations of the organization.
                 */
                enabled: boolean;
                /**
                 * `SKILL.md` and the reference files, e.g. `references/messart.md`.
                 */
                files: string[];
                /**
                 * Total size of the files in bytes.
                 */
                size: number;
                updated_at: string; // date-time
                updated_by?: string;
                updated_by_name?: string;
                ignored?: string[];
            }
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $409 {
            }
        }
    }
    namespace UploadManifest {
        export type RequestBody = Components.Schemas.UploadFilePayload;
        namespace Responses {
            export interface $201 {
                s3ref?: Components.Schemas.S3Reference;
                /**
                 * example:
                 * https://epilot-dev-blueprints.s3.eu-central-1.amazonaws.com/templates/document.pdf
                 */
                upload_url?: string; // url
            }
        }
    }
    namespace V1BlueprintManifestUniquenessCriteria$ResourceType {
        namespace Parameters {
            export type ResourceType = /* Resource type for which custom uniqueness criteria can be configured. */ Components.Schemas.UniquenessCriteriaResourceType;
        }
        export interface PathParameters {
            resource_type: Parameters.ResourceType;
        }
    }
    namespace VerifyBlueprint {
        namespace Parameters {
            export type BlueprintId = /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
        }
        export interface PathParameters {
            blueprint_id: Parameters.BlueprintId;
        }
        export interface RequestBody {
            /**
             * Organization ID of the source org
             */
            source_org_id: string;
            source_blueprint_id: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            /**
             * Organization ID of the destination org
             */
            destination_org_id: string;
            destination_blueprint_id: /**
             * ID of a blueprint
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            Components.Schemas.BlueprintID;
            /**
             * Auth token with access to the source org (e.g. pipeline token). If not provided, the caller's bearer token is used for both orgs.
             */
            source_auth_token?: string;
            /**
             * Auth token with access to the destination org. Required for cross-org verification when the caller token only has access to the source org. If not provided, the caller's bearer token is used for both orgs.
             */
            destination_auth_token?: string;
            /**
             * Optional install job this verification is checking. If omitted, the latest destination blueprint installation job is used when available.
             * example:
             * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
             */
            installation_job_id?: string;
            /**
             * Optional install engine hint. Usually inferred from installation_job_id.
             */
            sync_engine?: "terraform" | "v3";
        }
        namespace Responses {
            export interface $202 {
                job_id?: /**
                 * ID of a job
                 * example:
                 * c2d6cac8-bdd5-4ea2-8a6c-1cbdbe77b341
                 */
                Components.Schemas.BlueprintJobID;
            }
            export interface $404 {
            }
        }
    }
}


export interface OperationMethods {
  /**
   * getJob - getJob
   * 
   * Get the current status of a blueprint (export or import)
   */
  'getJob'(
    parameters?: Parameters<Paths.GetJob.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJob.Responses.$200>
  /**
   * createExport - createExport
   * 
   * Creates a new Export Job with a list of available resources to export from the passed root resource.
   * 
   * Multiple root resources can be added by calling this multiple times with the same jobId
   * 
   */
  'createExport'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateExport.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateExport.Responses.$200>
  /**
   * exportManifest - exportManifest
   * 
   * Triggers exporting a manifest file using selected resoruce ids for a job created with `createExportJob`
   */
  'exportManifest'(
    parameters?: Parameters<Paths.ExportManifest.PathParameters> | null,
    data?: Paths.ExportManifest.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ExportManifest.Responses.$200>
  /**
   * uploadManifest - uploadManifest
   * 
   * Create pre-signed S3 URL to upload a manifest file.
   * 
   */
  'uploadManifest'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.UploadManifest.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UploadManifest.Responses.$201>
  /**
   * createPlan - createPlan
   * 
   * Creates a new import job from an uploaded manifest file and returns the plan.
   * 
   * Creates an updated plan for an installed manifest when `manifest_id` is passed
   * 
   */
  'createPlan'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreatePlan.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreatePlan.Responses.$200>
  /**
   * applyPlan - applyPlan
   * 
   * Apply a plan returned by `createPlan`.
   */
  'applyPlan'(
    parameters?: Parameters<Paths.ApplyPlan.PathParameters> | null,
    data?: Paths.ApplyPlan.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ApplyPlan.Responses.$200>
  /**
   * listInstalledManifests - listInstalledManifests
   * 
   * List Blueprint Manifests installed to the organization
   */
  'listInstalledManifests'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListInstalledManifests.Responses.$200>
  /**
   * getManifest - getManifest
   * 
   * Get installed Manifest by ID
   */
  'getManifest'(
    parameters?: Parameters<Paths.GetManifest.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetManifest.Responses.$200>
  /**
   * updateManifest - updateManifest
   * 
   * Update an installed manifest
   * 
   */
  'updateManifest'(
    parameters?: Parameters<Paths.UpdateManifest.PathParameters> | null,
    data?: Paths.UpdateManifest.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateManifest.Responses.$200>
  /**
   * deleteManifest - deleteManifest
   * 
   * Remove installed manifest from the org
   * 
   * Note that this does not delete the installed resources of the Manifest!
   * 
   */
  'deleteManifest'(
    parameters?: Parameters<Paths.DeleteManifest.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteManifest.Responses.$200>
  /**
   * listBlueprints - listBlueprints
   * 
   * List Custom and Installed Blueprints
   */
  'listBlueprints'(
    parameters?: Parameters<Paths.ListBlueprints.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListBlueprints.Responses.$200>
  /**
   * createBlueprint - createBlueprint
   * 
   * Create a Blueprint
   */
  'createBlueprint'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateBlueprint.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateBlueprint.Responses.$200>
  /**
   * listInstalledMarketplaceBlueprints - listInstalledMarketplaceBlueprints
   * 
   * List installed Marketplace Blueprints for the organization.
   * When multiple blueprints have the same slug, returns only the most recently created one.
   * 
   */
  'listInstalledMarketplaceBlueprints'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListInstalledMarketplaceBlueprints.Responses.$200>
  /**
   * preInstallBlueprint - preInstallBlueprint
   * 
   * Pre-install a Blueprint based on a blueprint file. Format-agnostic: the engine is detected from the uploaded archive, so this endpoint accepts both Terraform exports and signed V3 packages. The returned preview's `sync_engine` says which install endpoint to call next. An archive that is neither a Terraform export nor a validly signed V3 package is rejected with 400.
   */
  'preInstallBlueprint'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.PreInstallBlueprint.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PreInstallBlueprint.Responses.$200>
  /**
   * getBlueprintPreview - getBlueprintPreview
   * 
   * Get Blueprint Preview by ID
   */
  'getBlueprintPreview'(
    parameters?: Parameters<Paths.GetBlueprintPreview.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintPreview.Responses.$200>
  /**
   * getBlueprint - getBlueprint
   * 
   * Get Blueprint by ID
   */
  'getBlueprint'(
    parameters?: Parameters<Paths.GetBlueprint.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprint.Responses.$200>
  /**
   * updateBlueprint - updateBlueprint
   * 
   * Update a Blueprint
   */
  'updateBlueprint'(
    parameters?: Parameters<Paths.UpdateBlueprint.PathParameters> | null,
    data?: Paths.UpdateBlueprint.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateBlueprint.Responses.$200>
  /**
   * deleteBlueprint - deleteBlueprint
   * 
   * Delete a Blueprint
   */
  'deleteBlueprint'(
    parameters?: Parameters<Paths.DeleteBlueprint.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteBlueprint.Responses.$200>
  /**
   * listBlueprintTestCases - listBlueprintTestCases
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'listBlueprintTestCases'(
    parameters?: Parameters<Paths.ListBlueprintTestCases.QueryParameters & Paths.ListBlueprintTestCases.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListBlueprintTestCases.Responses.$200>
  /**
   * createBlueprintTestCase - createBlueprintTestCase
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'createBlueprintTestCase'(
    parameters?: Parameters<Paths.CreateBlueprintTestCase.PathParameters> | null,
    data?: Paths.CreateBlueprintTestCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateBlueprintTestCase.Responses.$201>
  /**
   * getBlueprintTestCase - getBlueprintTestCase
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'getBlueprintTestCase'(
    parameters?: Parameters<Paths.GetBlueprintTestCase.QueryParameters & Paths.GetBlueprintTestCase.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintTestCase.Responses.$200>
  /**
   * updateBlueprintTestCase - updateBlueprintTestCase
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'updateBlueprintTestCase'(
    parameters?: Parameters<Paths.UpdateBlueprintTestCase.PathParameters> | null,
    data?: Paths.UpdateBlueprintTestCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateBlueprintTestCase.Responses.$200>
  /**
   * deleteBlueprintTestCase - deleteBlueprintTestCase
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'deleteBlueprintTestCase'(
    parameters?: Parameters<Paths.DeleteBlueprintTestCase.QueryParameters & Paths.DeleteBlueprintTestCase.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteBlueprintTestCase.Responses.$204>
  /**
   * addBlueprintNote - addBlueprintNote
   * 
   * Append an internal note to a blueprint. `id`, `created_at` and `created_by`
   * are stamped server-side from the caller, so notes cannot be backdated or
   * attributed to someone else. Existing notes are never modified.
   * 
   */
  'addBlueprintNote'(
    parameters?: Parameters<Paths.AddBlueprintNote.PathParameters> | null,
    data?: Paths.AddBlueprintNote.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AddBlueprintNote.Responses.$201>
  /**
   * updateBlueprintNote - updateBlueprintNote
   * 
   * Rewrite the text of an existing internal note. The note keeps its position in
   * the list along with `created_at` and `created_by`, so an edit cannot reassign
   * authorship; `updated_at` is stamped server-side.
   * 
   */
  'updateBlueprintNote'(
    parameters?: Parameters<Paths.UpdateBlueprintNote.PathParameters> | null,
    data?: Paths.UpdateBlueprintNote.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateBlueprintNote.Responses.$200>
  /**
   * deleteBlueprintNote - deleteBlueprintNote
   * 
   * Remove a single internal note from a blueprint.
   */
  'deleteBlueprintNote'(
    parameters?: Parameters<Paths.DeleteBlueprintNote.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteBlueprintNote.Responses.$200>
  /**
   * updateBlueprintDeploymentNote - updateBlueprintDeploymentNote
   * 
   * Set or clear the note of one install/sync recorded on a blueprint in the caller's org.
   * Writes only that deployment's `note`, so installers can annotate syncs without
   * `blueprint:manage`. Use this instead of `updateBlueprint` for deployment notes.
   * 
   */
  'updateBlueprintDeploymentNote'(
    parameters?: Parameters<Paths.UpdateBlueprintDeploymentNote.PathParameters> | null,
    data?: Paths.UpdateBlueprintDeploymentNote.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateBlueprintDeploymentNote.Responses.$200>
  /**
   * setBlueprintDeploymentPostSyncChecklist - setBlueprintDeploymentPostSyncChecklist
   * 
   * Set or clear the post-sync checklist of one install/sync recorded on a blueprint in the caller's org
   * (written by Luna after the sync, ticked off by users). Only the latest checklist is kept: setting one
   * removes it from every other deployment of the blueprint.
   * 
   */
  'setBlueprintDeploymentPostSyncChecklist'(
    parameters?: Parameters<Paths.SetBlueprintDeploymentPostSyncChecklist.PathParameters> | null,
    data?: Paths.SetBlueprintDeploymentPostSyncChecklist.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetBlueprintDeploymentPostSyncChecklist.Responses.$200>
  /**
   * verifyBlueprint - verifyBlueprint
   * 
   * Start a blueprint verification job. Compares resource configurations between a source org
   * and a destination org to verify that a sync/install was successful.
   * Returns 202 Accepted with job_id. Poll GET /jobs/{job_id} for status, summary, and resource_results.
   * 
   */
  'verifyBlueprint'(
    parameters?: Parameters<Paths.VerifyBlueprint.PathParameters> | null,
    data?: Paths.VerifyBlueprint.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.VerifyBlueprint.Responses.$202>
  /**
   * listMarketplaceSlugs - listMarketplaceSlugs
   * 
   * List all available marketplace blueprint slugs from Webflow CMS.
   * Returns cached results when available.
   * 
   */
  'listMarketplaceSlugs'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListMarketplaceSlugs.Responses.$200>
  /**
   * formatBlueprintDescription - formatBlueprintDescription
   * 
   * Format a blueprint description as markdown using AI.
   * 
   */
  'formatBlueprintDescription'(
    parameters?: Parameters<Paths.FormatBlueprintDescription.PathParameters> | null,
    data?: Paths.FormatBlueprintDescription.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.FormatBlueprintDescription.Responses.$200>
  /**
   * suggestBlueprintResources - suggestBlueprintResources
   * 
   * Suggest resources to add to a blueprint based on a natural-language prompt.
   * 
   * Walks anchor resource types in priority order (journey > workflow_definition >
   * automation_flow > schema > entity-backed types) and returns matches per
   * anchor using each upstream API's text search. Suggestions are marked
   * `is_root: true` so callers can pass `add_dependencies=true` to
   * bulkAddBlueprintResources and have transitive dependencies resolved
   * server-side — which means a single matched journey can stand in for its
   * full product/schema/template bundle.
   * 
   * No side effects on the blueprint — the caller persists the chosen resources
   * via the existing create/bulk-add endpoints.
   * 
   */
  'suggestBlueprintResources'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SuggestBlueprintResources.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SuggestBlueprintResources.Responses.$200>
  /**
   * addBlueprintResource - addBlueprintResource
   * 
   * Add a resource to a Blueprint
   */
  'addBlueprintResource'(
    parameters?: Parameters<Paths.AddBlueprintResource.QueryParameters & Paths.AddBlueprintResource.PathParameters> | null,
    data?: Paths.AddBlueprintResource.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AddBlueprintResource.Responses.$200>
  /**
   * syncDependencies - syncDependencies
   * 
   * Sync dependencies of all root resources in a Blueprint
   */
  'syncDependencies'(
    parameters?: Parameters<Paths.SyncDependencies.QueryParameters & Paths.SyncDependencies.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SyncDependencies.Responses.$202>
  /**
   * setBlueprintResourcesEnabled - setBlueprintResourcesEnabled
   * 
   * Turn resources of a Blueprint off (left out of the package) or back on, by resource id. `disable` excludes a resource from the Blueprint; root resources can't be disabled. `enable` includes a disabled resource again, together with its hidden disabled dependencies. Resources stay in the Blueprint either way. Group the changes into calls the user can review at once (e.g. one call per use case or kind of finding). `type`, `name` and `reason` are only shown to the user on the approval card, who may untick items before the call runs. Ids not in the Blueprint, roots and resources already in the requested state are skipped and reported in `skipped`.
   */
  'setBlueprintResourcesEnabled'(
    parameters?: Parameters<Paths.SetBlueprintResourcesEnabled.PathParameters> | null,
    data?: Paths.SetBlueprintResourcesEnabled.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetBlueprintResourcesEnabled.Responses.$200>
  /**
   * bulkUpdateBlueprintResources - bulkUpdateBlueprintResources
   * 
   * Bulk update resources in a Blueprint
   */
  'bulkUpdateBlueprintResources'(
    parameters?: Parameters<Paths.BulkUpdateBlueprintResources.PathParameters> | null,
    data?: Paths.BulkUpdateBlueprintResources.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.BulkUpdateBlueprintResources.Responses.$200>
  /**
   * bulkAddBlueprintResources - bulkAddBlueprintResources
   * 
   * Bulk Add resources in a Blueprint
   */
  'bulkAddBlueprintResources'(
    parameters?: Parameters<Paths.BulkAddBlueprintResources.QueryParameters & Paths.BulkAddBlueprintResources.PathParameters> | null,
    data?: Paths.BulkAddBlueprintResources.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.BulkAddBlueprintResources.Responses.$200>
  /**
   * bulkDeleteBlueprintResources - bulkDeleteBlueprintResources
   * 
   * Bulk delete resources in a Blueprint
   */
  'bulkDeleteBlueprintResources'(
    parameters?: Parameters<Paths.BulkDeleteBlueprintResources.PathParameters> | null,
    data?: Paths.BulkDeleteBlueprintResources.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.BulkDeleteBlueprintResources.Responses.$200>
  /**
   * updateBlueprintResource - updateBlueprintResource
   * 
   * Update a resource in a Blueprint
   */
  'updateBlueprintResource'(
    parameters?: Parameters<Paths.UpdateBlueprintResource.PathParameters> | null,
    data?: Paths.UpdateBlueprintResource.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateBlueprintResource.Responses.$200>
  /**
   * deleteBlueprintResource - deleteBlueprintResource
   * 
   * Delete a resource from a Blueprint
   */
  'deleteBlueprintResource'(
    parameters?: Parameters<Paths.DeleteBlueprintResource.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteBlueprintResource.Responses.$200>
  /**
   * listBlueprintJobs - listBlueprintJobs
   * 
   * List all blueprint jobs
   */
  'listBlueprintJobs'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListBlueprintJobs.Responses.$200>
  /**
   * getBlueprintJob - getBlueprintJob
   * 
   * Poll the current state of a job. Serves both Terraform (v2) and V3-engine jobs —
   * check `sync_engine` (`terraform` | `v3`) to tell them apart. V3 jobs additionally
   * expose live `resource_progress[]`. V3 single-install and bulk-install child jobs
   * are polled here.
   * 
   */
  'getBlueprintJob'(
    parameters?: Parameters<Paths.GetBlueprintJob.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintJob.Responses.$200>
  /**
   * continueInstallationJob - continueInstallationJob
   * 
   * Resume an installation job that is paused at `status: "WAITING_USER_ACTION"` after
   * planning. Works for both Terraform and V3 jobs. Not needed for V3 installs created
   * with `auto_apply: true` (including all bulk-install child jobs), which apply
   * without pausing.
   * 
   * This call applies the plan. Callers acting for a user — AI agents in particular —
   * must show the user the job's `resource_progress[]` (`impact_on_install` and
   * `impact_on_install_reason`) and call it only once the user has approved.
   * 
   * Also resumes a V3 install paused at `status: "REAUTH_REQUIRED"`, where the
   * caller's credentials could not safely cover another run. The job keeps its
   * `job_id`, so resuming continues from the operation-log checkpoint rather than
   * re-applying completed work. The request's bearer token becomes the destination
   * credential; for a cross-org install whose SOURCE credential also expired, send a
   * freshly scoped source token as `source_auth_token` — the destination bearer is not
   * a valid substitute for it.
   * 
   */
  'continueInstallationJob'(
    parameters?: Parameters<Paths.ContinueInstallationJob.PathParameters> | null,
    data?: Paths.ContinueInstallationJob.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ContinueInstallationJob.Responses.$200>
  /**
   * retryInstallationJob - retryInstallationJob
   * 
   * Retry a finished V3 installation job whose status is `FAILED` or
   * `PARTIAL_SUCCESS`. Starts a fresh install job (new `job_id`) with the same
   * source/destination and `auto_apply: true` — no `:continue` call is needed.
   * For an AI-agent caller the new job instead pauses at the plan
   * (`WAITING_USER_ACTION`) for the user to approve via `:continue`.
   * The plan phase re-resolves every resource: already-synced resources no-op,
   * so effectively only the failed resources are re-applied.
   * 
   * Must be called by a user of the destination org (where the job lives); the
   * caller's bearer token is used as the destination token. The plan reuses the
   * manifest persisted by the original install, but a cross-org job still reads
   * the source org (file contents, a merge job's live source), so a source-org token
   * (e.g. the pipeline token) is required as `source_auth_token` for a cross-org
   * retry: without it the request is rejected with 400, because the destination
   * bearer cannot read the source org. Marketplace-sourced jobs are exempt.
   * The original job's `options` (ignored resources, sync_notes) are
   * reused when present; older jobs without persisted options fall back to the
   * destination blueprint's `ignored_resource_addresses`.
   * 
   */
  'retryInstallationJob'(
    parameters?: Parameters<Paths.RetryInstallationJob.PathParameters> | null,
    data?: Paths.RetryInstallationJob.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RetryInstallationJob.Responses.$202>
  /**
   * cancelBlueprintJob - cancelBlueprintJob
   * 
   * Cancel a blueprint job if it is still running.
   */
  'cancelBlueprintJob'(
    parameters?: Parameters<Paths.CancelBlueprintJob.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CancelBlueprintJob.Responses.$200>
  /**
   * getMarketplaceListing - getMarketplaceListing
   * 
   * Get marketplace listing for a blueprint including all versions
   */
  'getMarketplaceListing'(
    parameters?: Parameters<Paths.GetMarketplaceListing.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMarketplaceListing.Responses.$200>
  /**
   * createMarketplaceListing - createMarketplaceListing
   * 
   * Create a marketplace listing for a blueprint. Returns 409 if one already exists.
   */
  'createMarketplaceListing'(
    parameters?: Parameters<Paths.CreateMarketplaceListing.PathParameters> | null,
    data?: Paths.CreateMarketplaceListing.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateMarketplaceListing.Responses.$201>
  /**
   * listMarketplaceListings - listMarketplaceListings
   * 
   * List all marketplace listings for the authenticated organization
   */
  'listMarketplaceListings'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListMarketplaceListings.Responses.$200>
  /**
   * getMarketplaceListingById - getMarketplaceListingById
   * 
   * Get marketplace listing by listing ID including all versions
   */
  'getMarketplaceListingById'(
    parameters?: Parameters<Paths.GetMarketplaceListingById.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMarketplaceListingById.Responses.$200>
  /**
   * updateMarketplaceListing - updateMarketplaceListing
   * 
   * Update listing-level fields
   */
  'updateMarketplaceListing'(
    parameters?: Parameters<Paths.UpdateMarketplaceListing.PathParameters> | null,
    data?: Paths.UpdateMarketplaceListing.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateMarketplaceListing.Responses.$200>
  /**
   * deleteMarketplaceListing - deleteMarketplaceListing
   * 
   * Delete listing and all versions
   */
  'deleteMarketplaceListing'(
    parameters?: Parameters<Paths.DeleteMarketplaceListing.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteMarketplaceListing.Responses.$204>
  /**
   * listMarketplaceListingVersions - listMarketplaceListingVersions
   * 
   * List all versions for a listing, newest first
   */
  'listMarketplaceListingVersions'(
    parameters?: Parameters<Paths.ListMarketplaceListingVersions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListMarketplaceListingVersions.Responses.$200>
  /**
   * createMarketplaceListingVersion - createMarketplaceListingVersion
   * 
   * Create a draft version that ships a ready release tag of the listing's blueprint. `from_version_id` copies another version's tag and settings for a text-only change.
   */
  'createMarketplaceListingVersion'(
    parameters?: Parameters<Paths.CreateMarketplaceListingVersion.PathParameters> | null,
    data?: Paths.CreateMarketplaceListingVersion.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateMarketplaceListingVersion.Responses.$201>
  /**
   * updateMarketplaceListingVersion - updateMarketplaceListingVersion
   * 
   * Update updateNote, requiredFeatures, or recommendedApps on a draft version
   */
  'updateMarketplaceListingVersion'(
    parameters?: Parameters<Paths.UpdateMarketplaceListingVersion.PathParameters> | null,
    data?: Paths.UpdateMarketplaceListingVersion.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateMarketplaceListingVersion.Responses.$200>
  /**
   * publishMarketplaceListingVersion - publishMarketplaceListingVersion
   * 
   * Publish a draft version: pushes it to the Marketplace (Webflow) first, then makes it live, archives the previous
   * live version and marks its tag published. When the push fails nothing changes. In `draft` marketplace_mode
   * (draft mode: new items are created as drafts; existing items get staged changes; nothing is published).
   * 
   */
  'publishMarketplaceListingVersion'(
    parameters?: Parameters<Paths.PublishMarketplaceListingVersion.PathParameters> | null,
    data?: Paths.PublishMarketplaceListingVersion.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishMarketplaceListingVersion.Responses.$200>
  /**
   * getMarketplaceListingWebflowOptions - getMarketplaceListingWebflowOptions
   * 
   * Pick lists (live Webflow items) for the Listing tab's reference fields, cached for 10 minutes
   */
  'getMarketplaceListingWebflowOptions'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMarketplaceListingWebflowOptions.Responses.$200>
  /**
   * syncMarketplaceListing - syncMarketplaceListing
   * 
   * Re-push the live listing to Webflow, then store the push result
   */
  'syncMarketplaceListing'(
    parameters?: Parameters<Paths.SyncMarketplaceListing.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SyncMarketplaceListing.Responses.$200>
  /**
   * unpublishMarketplaceListing - unpublishMarketplaceListing
   * 
   * Takes the listing off the Marketplace: unpublishes its Webflow item first (skipped in `draft`
   * marketplace_mode, which never made it live), then archives the live version and sets the listing back to
   * `draft` with nothing live. When Webflow fails nothing changes. Installed orgs keep their installation; the
   * tag keeps `published_at`.
   * 
   */
  'unpublishMarketplaceListing'(
    parameters?: Parameters<Paths.UnpublishMarketplaceListing.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UnpublishMarketplaceListing.Responses.$200>
  /**
   * publishMarketplaceListingContent - publishMarketplaceListingContent
   * 
   * Publishes the listing's edited text on the live version: same tag, same zip, same version number, no update
   * for installers. The text it replaces is kept in the version's `content_revisions`. Changed resources need a new
   * tag and a new version instead. The text is pushed to the Marketplace (Webflow) first; when that fails nothing
   * changes.
   * 
   */
  'publishMarketplaceListingContent'(
    parameters?: Parameters<Paths.PublishMarketplaceListingContent.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishMarketplaceListingContent.Responses.$200>
  /**
   * restoreMarketplaceListingContent - restoreMarketplaceListingContent
   * 
   * Replaces the listing's text with the listing text a tag of its blueprint (a draft or a release) saved. Only
   * the listing's content fields change: no resources are touched, nothing is published or pushed to the
   * Marketplace.
   * 
   */
  'restoreMarketplaceListingContent'(
    parameters?: Parameters<Paths.RestoreMarketplaceListingContent.PathParameters> | null,
    data?: Paths.RestoreMarketplaceListingContent.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RestoreMarketplaceListingContent.Responses.$200>
  /**
   * listBlueprintTags - listBlueprintTags
   * 
   * Tags of the blueprint, newest first, with their Marketplace state and whether they are the listing's base
   */
  'listBlueprintTags'(
    parameters?: Parameters<Paths.ListBlueprintTags.QueryParameters & Paths.ListBlueprintTags.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListBlueprintTags.Responses.$200>
  /**
   * createBlueprintTag - createBlueprintTag
   * 
   * Tags the blueprint's current state as a release. The zip is built once in the background
   * (poll the tag until `status` is `ready`) and never changes afterwards. When it is ready, the
   * blueprint's `version` becomes the tag name.
   * 
   * With `kind: draft` it saves a checkpoint instead: the resources are captured in the background
   * into a manifest (no zip, no signing), or copied from the `from_tag_id` sync tag (ready at once).
   * A draft never expires, never changes the blueprint's `version`, cannot be published directly and
   * becomes the base of the blueprint's Marketplace listing (`base_tag_id`).
   * 
   * With `publish` a release is also published once it is ready: a listing version is created from it and
   * published like publishMarketplaceListingVersion; the outcome is the tag's `publish_result`.
   * 
   */
  'createBlueprintTag'(
    parameters?: Parameters<Paths.CreateBlueprintTag.PathParameters> | null,
    data?: Paths.CreateBlueprintTag.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateBlueprintTag.Responses.$202>
  /**
   * getBlueprintTag - getBlueprintTag
   * 
   * A tag of the blueprint, with its build status, Marketplace state and whether it is the listing's base
   */
  'getBlueprintTag'(
    parameters?: Parameters<Paths.GetBlueprintTag.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintTag.Responses.$200>
  /**
   * deleteBlueprintTag - deleteBlueprintTag
   * 
   * Deletes a tag and its zip. Tags that were ever published to the Marketplace are kept. Deleting the
   * listing's base draft moves the base to the newest remaining draft, or clears it.
   * 
   */
  'deleteBlueprintTag'(
    parameters?: Parameters<Paths.DeleteBlueprintTag.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteBlueprintTag.Responses.$204>
  /**
   * downloadBlueprintTag - downloadBlueprintTag
   * 
   * Short-lived download URL for the tag's signed zip. For a sync tag the zip is built on the first download.
   */
  'downloadBlueprintTag'(
    parameters?: Parameters<Paths.DownloadBlueprintTag.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DownloadBlueprintTag.Responses.$200>
  /**
   * getBlueprintTagChanges - getBlueprintTagChanges
   * 
   * What changed in a tag's resources since another tag of the blueprint, payload by payload: resources
   * added, removed and changed (with the changed field paths), and the version bump the changes call for.
   * 
   * Payloads are compared the way installs compare them (timestamps, audit fields and per-type volatile
   * fields ignored), so a resource counts as changed only when installing it would change something.
   * 
   * Without `since_tag_id` the tag is compared with the live Marketplace version's tag, else with the
   * newest ready release (for a release tag: the newest lower release). To see what the blueprint's current
   * state would release, save a draft (createBlueprintTag `kind: draft`), compare the draft, then create the
   * release with `from_tag_id` set to that draft: it releases exactly the compared resources.
   * 
   */
  'getBlueprintTagChanges'(
    parameters?: Parameters<Paths.GetBlueprintTagChanges.QueryParameters & Paths.GetBlueprintTagChanges.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintTagChanges.Responses.$200>
  /**
   * publishBlueprintV3 - publishBlueprintV3
   * 
   * Starts an asynchronous V3 publication. The result is a signed, portable package; poll the existing blueprint job endpoint for completion.
   * 
   * By default this only builds the package and stores it privately for download. Creating or
   * overwriting the public marketplace listing is opt-in via `publish_to_marketplace`.
   * 
   */
  'publishBlueprintV3'(
    parameters?: Parameters<Paths.PublishBlueprintV3.PathParameters> | null,
    data?: Paths.PublishBlueprintV3.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishBlueprintV3.Responses.$202>
  /**
   * sendBlueprintAssistantMessage - sendBlueprintAssistantMessage
   * 
   * Sends a message to the blueprint assistant for a custom blueprint, starting a conversation when
   * `conversation_id` is omitted. The answer is produced asynchronously: poll
   * `getBlueprintAssistantConversation` until `status` is no longer `IN_PROGRESS`.
   * 
   * `proposal_update` records that the user applied or dismissed a proposal from an earlier answer.
   * The assistant never changes the blueprint itself; proposals are applied by the client through the
   * existing resource and publish endpoints. Available when `blueprint-ai-assistant` is on; publish proposals also need `blueprint-marketplace-publishing`.
   * 
   */
  'sendBlueprintAssistantMessage'(
    parameters?: Parameters<Paths.SendBlueprintAssistantMessage.PathParameters> | null,
    data?: Paths.SendBlueprintAssistantMessage.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SendBlueprintAssistantMessage.Responses.$200 | Paths.SendBlueprintAssistantMessage.Responses.$202>
  /**
   * listBlueprintAssistantConversations - listBlueprintAssistantConversations
   * 
   * The blueprint's blueprint assistant conversations in this organization, most recently updated first
   * (at most 20). Conversations expire 30 days after their last update.
   * 
   */
  'listBlueprintAssistantConversations'(
    parameters?: Parameters<Paths.ListBlueprintAssistantConversations.QueryParameters & Paths.ListBlueprintAssistantConversations.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListBlueprintAssistantConversations.Responses.$200>
  /**
   * getBlueprintAssistantConversation - getBlueprintAssistantConversation
   * 
   * A blueprint assistant conversation, including the answer in progress.
   */
  'getBlueprintAssistantConversation'(
    parameters?: Parameters<Paths.GetBlueprintAssistantConversation.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintAssistantConversation.Responses.$200>
  /**
   * listBlueprintAssistantSkills - listBlueprintAssistantSkills
   * 
   * The organization's blueprint assistant skills, the skills epilot ships (`defaults`; an organization
   * skill with the same name replaces one), and the upload limits. Available when `blueprint-ai-assistant` is on.
   * 
   */
  'listBlueprintAssistantSkills'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListBlueprintAssistantSkills.Responses.$200>
  /**
   * uploadBlueprintAssistantSkill - uploadBlueprintAssistantSkill
   * 
   * Uploads a skill for the organization's blueprint assistant, replacing the skill of the same name.
   * The file is a `SKILL.md` or a zip with `SKILL.md` and `references/*.md` (the format claude.ai exports;
   * a single top-level folder is stripped). `SKILL.md` starts with YAML front matter with `name` and
   * `description`. Other files (scripts, assets) are ignored and listed in `ignored`. A new skill is enabled
   * while the organization has fewer than the enabled limit.
   * 
   */
  'uploadBlueprintAssistantSkill'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.UploadBlueprintAssistantSkill.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UploadBlueprintAssistantSkill.Responses.$200>
  /**
   * getBlueprintAssistantSkill - getBlueprintAssistantSkill
   * 
   * A skill of the organization with the text of its files.
   */
  'getBlueprintAssistantSkill'(
    parameters?: Parameters<Paths.GetBlueprintAssistantSkill.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintAssistantSkill.Responses.$200>
  /**
   * updateBlueprintAssistantSkill - updateBlueprintAssistantSkill
   * 
   * Enables or disables a skill. Conversations keep the skills they started with.
   */
  'updateBlueprintAssistantSkill'(
    parameters?: Parameters<Paths.UpdateBlueprintAssistantSkill.PathParameters> | null,
    data?: Paths.UpdateBlueprintAssistantSkill.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateBlueprintAssistantSkill.Responses.$200>
  /**
   * deleteBlueprintAssistantSkill - deleteBlueprintAssistantSkill
   * 
   * Deletes a skill. Running conversations that offered it answer that it was removed.
   */
  'deleteBlueprintAssistantSkill'(
    parameters?: Parameters<Paths.DeleteBlueprintAssistantSkill.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteBlueprintAssistantSkill.Responses.$200>
  /**
   * preInstallBlueprintV3 - preInstallBlueprintV3
   * 
   * Validates a signed V3 package and returns the destination-specific resource plan used by the install UI.
   */
  'preInstallBlueprintV3'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.PreInstallBlueprintV3.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PreInstallBlueprintV3.Responses.$200>
  /**
   * getBlueprintMergePlan - getBlueprintMergePlan
   * 
   * Summary of an update merge plan, with counts, warnings and the revision to send back.
   */
  'getBlueprintMergePlan'(
    parameters?: Parameters<Paths.GetBlueprintMergePlan.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintMergePlan.Responses.$200>
  /**
   * listBlueprintMergePlanResources - listBlueprintMergePlanResources
   * 
   * Journeys of the plan, one page at a time. A cursor is valid only for the revision it was issued for.
   */
  'listBlueprintMergePlanResources'(
    parameters?: Parameters<Paths.ListBlueprintMergePlanResources.QueryParameters & Paths.ListBlueprintMergePlanResources.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListBlueprintMergePlanResources.Responses.$200>
  /**
   * getBlueprintMergePlanResource - getBlueprintMergePlanResource
   * 
   * One journey of the plan with its decision groups and warnings.
   */
  'getBlueprintMergePlanResource'(
    parameters?: Parameters<Paths.GetBlueprintMergePlanResource.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintMergePlanResource.Responses.$200>
  /**
   * updateBlueprintMergePlanResolutions - updateBlueprintMergePlanResolutions
   * 
   * Saves choices for decision groups. Each submitted choice replaces the saved choice of the same group. Allowed while the plan waits for review.
   */
  'updateBlueprintMergePlanResolutions'(
    parameters?: Parameters<Paths.UpdateBlueprintMergePlanResolutions.PathParameters> | null,
    data?: Paths.UpdateBlueprintMergePlanResolutions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateBlueprintMergePlanResolutions.Responses.$200>
  /**
   * discardBlueprintMergePlan - discardBlueprintMergePlan
   * 
   * Discards a plan waiting for review and ends its job. Nothing is written.
   */
  'discardBlueprintMergePlan'(
    parameters?: Parameters<Paths.DiscardBlueprintMergePlan.PathParameters> | null,
    data?: Paths.DiscardBlueprintMergePlan.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DiscardBlueprintMergePlan.Responses.$200>
  /**
   * replanBlueprintMergePlan - replanBlueprintMergePlan
   * 
   * Starts a new update job whose plan is prefilled with this plan's saved choices. A plan still waiting for review, or expired, becomes `superseded`.
   */
  'replanBlueprintMergePlan'(
    parameters?: Parameters<Paths.ReplanBlueprintMergePlan.PathParameters> | null,
    data?: Paths.ReplanBlueprintMergePlan.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ReplanBlueprintMergePlan.Responses.$202>
  /**
   * applyBlueprintMergePlan - applyBlueprintMergePlan
   * 
   * Approves the plan at `expected_plan_revision` with its current choices and resumes the parked update job with the caller's token. Only a `ready` plan whose job waits for this review can be applied. Replaying the same `idempotency_key` returns the approved plan without applying it twice.
   */
  'applyBlueprintMergePlan'(
    parameters?: Parameters<Paths.ApplyBlueprintMergePlan.PathParameters> | null,
    data?: Paths.ApplyBlueprintMergePlan.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ApplyBlueprintMergePlan.Responses.$202>
  /**
   * previewBlueprintMergeRevert - previewBlueprintMergeRevert
   * 
   * Lists what the update wrote, from its own journal, and what reverting each resource would do. Resources changed since the update need an explicit choice (`requires_choice`); `not_restorable` ones can only be kept. The preview is immutable: a new call returns a new `revert_preview_id`. Only an `applied` or `partially_applied` plan inside its revert window has a preview, and only while no later update owns any of its resources.
   */
  'previewBlueprintMergeRevert'(
    parameters?: Parameters<Paths.PreviewBlueprintMergeRevert.PathParameters> | null,
    data?: Paths.PreviewBlueprintMergeRevert.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PreviewBlueprintMergeRevert.Responses.$200>
  /**
   * applyBlueprintMergeRevert - applyBlueprintMergeRevert
   * 
   * Reverts the update as the preview describes it, with an explicit `action` for every preview entry. Starts a `restore` job and moves the plan to `reverting`; the job ends it `reverted`, or `revert_partial` when a resource changed meanwhile or failed. Replaying the same `idempotency_key` returns the same job.
   */
  'applyBlueprintMergeRevert'(
    parameters?: Parameters<Paths.ApplyBlueprintMergeRevert.PathParameters> | null,
    data?: Paths.ApplyBlueprintMergeRevert.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ApplyBlueprintMergeRevert.Responses.$202>
  /**
   * installBlueprintV3 - installBlueprintV3
   * 
   * Install a blueprint into a single destination org using the V3 engine (direct API
   * calls, no Terraform). Creates resources in topological order with global ID
   * replacement and supports checkpoint-based resume on failure.
   * 
   * **Lifecycle (how to drive an install to completion):**
   * 1. `POST /v3/blueprint-manifest/blueprint:install` returns `{ job_id }` (202).
   * 2. Poll the job with `GET /v2/blueprint-manifest/jobs/{job_id}` — V3 jobs are
   *    served by the same v2 jobs endpoints as Terraform jobs and are identified by
   *    `sync_engine: "v3"`. Watch `status` and `resource_progress[]`.
   * 3. If `auto_apply` is `false` (default), the job pauses at
   *    `status: "WAITING_USER_ACTION"` after planning. Review the plan before resuming:
   *    each `resource_progress[]` entry carries `impact_on_install` (`create`, `update`,
   *    `no-op`, `error`) and, where relevant, `impact_on_install_reason`. Resume it with
   *    `POST /v2/blueprint-manifest/jobs/{job_id}:continue` once the plan is approved.
   * 4. If `auto_apply` is `true`, the engine applies automatically after plan +
   *    snapshot — no `:continue` call is needed. This is what the bulk-install worker
   *    uses; to install into many orgs at once prefer `POST .../bulk-installs`.
   * 
   * **AI agents** (tokens such as "Connect ChatGPT to epilot") cannot use
   * `auto_apply` (403). Install without it, show the user the plan, and call
   * `:continue` only after the user approves it. Agent tokens are scoped to
   * their own organization, so a `source_org_id` other than the token's org is
   * rejected with 403; run cross-org deploys from the epilot portal.
   * 
   * **The plan fails instead of pausing** (`status: "FAILED"`, error code
   * `missing_required_reference`) when a resource references something that is
   * neither in the blueprint nor in the destination org and the destination API
   * would reject it — for example a workflow whose automation tasks point at
   * automations the package does not contain. Fix it in the source blueprint: add
   * the missing resources (refreshing the blueprint picks up dependencies) and
   * publish again. Keep resources in the blueprint even when they already exist in
   * the destination; an existing resource is matched and updated, not duplicated,
   * and removing it leaves everything that references it pointing at an id the
   * destination does not have. Alternatively pass the blocked addresses in
   * `options.resources_to_ignore` to install the rest.
   * 
   * For cross-org installs, pass `destination_auth_token` (the destination org's
   * token); reads use the caller's bearer token, writes use that token.
   * 
   */
  'installBlueprintV3'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.InstallBlueprintV3.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.InstallBlueprintV3.Responses.$202>
  /**
   * restoreBlueprintDeploymentV3 - restoreBlueprintDeploymentV3
   * 
   * Roll a deployment back to its pre-install state. Two phases:
   * 
   *   1. Upsert — re-applies the captured payloads via snapshot-api's
   *      `:restore` (server-side; runs config-engine.apply with captured
   *      target ids pre-seeded). Skipped for pure-create deployments
   *      whose snapshot was empty.
   *   2. Delete sweep — for lineage rows of this blueprint instance not
   *      present in the snapshot's captured set, deletes the live
   *      resource via the type's adapter. Co-ownership / drift /
   *      no-delete-capability skip the entry with the corresponding
   *      reason.
   * 
   * Resolves `(blueprint_id, job_id)` to the entry in
   * `Blueprint.deployments[]` and reads its `snapshot_id` and
   * `destination_blueprint_id` — the caller never needs to handle
   * snapshot ids directly.
   * 
   * Async — returns 202 with a job id. Poll the job to track progress.
   * The restore holds its own per-instance lock (`active_restore_job_id`),
   * separate from `installation_status`. Starting a restore is rejected with
   * 409 when another restore already holds that lock, or when an install is
   * running (`installation_status === 'IN_PROGRESS'`). Keeping the two locks
   * distinct keeps installs and reverts decoupled: an in-flight or failed
   * restore never overwrites `installation_status`, which keeps reflecting
   * the actual install outcome (and drives the install badge in the
   * Blueprints overview) throughout the revert.
   * 
   */
  'restoreBlueprintDeploymentV3'(
    parameters?: Parameters<Paths.RestoreBlueprintDeploymentV3.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RestoreBlueprintDeploymentV3.Responses.$202>
  /**
   * getRestorePreview - getRestorePreview
   * 
   * Computes what would happen if the user triggered a restore on this
   * deployment, without performing any writes. The forecast uses the
   * snapshot's captured resources (when present) plus the current lineage
   * state plus per-adapter gates (co-ownership, no-delete-capability,
   * heuristic-match, drift when wired).
   * 
   * Idempotent and side-effect free. Safe to call repeatedly. The result
   * may shift between calls if operators edit destination resources or
   * another blueprint adopts a shared resource in the meantime.
   * 
   */
  'getRestorePreview'(
    parameters?: Parameters<Paths.GetRestorePreview.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetRestorePreview.Responses.$200>
  /**
   * triggerRestorePreview - triggerRestorePreview
   * 
   * Starts computing the same forecast as `getRestorePreview` in the
   * background. Large deployments take longer than the API Gateway
   * timeout to forecast inline, so clients should prefer this endpoint.
   * 
   * Async: returns 202 immediately with a `running` report. Poll the
   * `Location` URL until `status` is `completed` or `failed`. Never
   * mutates any resource.
   * 
   */
  'triggerRestorePreview'(
    parameters?: Parameters<Paths.TriggerRestorePreview.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.TriggerRestorePreview.Responses.$202>
  /**
   * getRestorePreviewReport - getRestorePreviewReport
   * 
   * Returns a restore preview started by `triggerRestorePreview`. The
   * `outcome` is present once `status` is `completed`. A preview whose
   * worker stopped without reporting is returned as `failed`.
   * 
   */
  'getRestorePreviewReport'(
    parameters?: Parameters<Paths.GetRestorePreviewReport.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetRestorePreviewReport.Responses.$200>
  /**
   * triggerDeploymentHealthCheckV3 - triggerDeploymentHealthCheckV3
   * 
   * Starts a read-only health scan of the resources this deployment's
   * blueprint instance tracks in the destination org (see
   * docs/rfcs/RFC-org-health-check.md, Phase 0). Checks:
   * 
   *   - live readability — every lineage-tracked resource is read back
   *     via its adapter; tracked-but-unreadable resources are flagged.
   *   - referential integrity — destination payloads containing
   *     unreplaced source-org ids, or references to tracked resources
   *     that are not readable.
   *   - install completeness — install operations whose final attempt
   *     ended `failed` or `skipped`, with their rejection reasons.
   * 
   * Async — returns 202 immediately with a `running` report stub. Poll
   * the health-report endpoint until `status` is `completed` or
   * `failed`. Never mutates any resource.
   * 
   */
  'triggerDeploymentHealthCheckV3'(
    parameters?: Parameters<Paths.TriggerDeploymentHealthCheckV3.PathParameters> | null,
    data?: Paths.TriggerDeploymentHealthCheckV3.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.TriggerDeploymentHealthCheckV3.Responses.$202>
  /**
   * getDeploymentHealthReportV3 - getDeploymentHealthReportV3
   * 
   * Returns the most recent health report produced for this deployment
   * by the `:health-check` endpoint. Idempotent and side-effect free.
   * 
   */
  'getDeploymentHealthReportV3'(
    parameters?: Parameters<Paths.GetDeploymentHealthReportV3.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetDeploymentHealthReportV3.Responses.$200>
  /**
   * getBlueprintLineageV3 - getBlueprintLineageV3
   * 
   * Returns the lineage registry entries for a blueprint's resources in the current org.
   * Shows the mapping between source lineage IDs and target resource IDs.
   * 
   */
  'getBlueprintLineageV3'(
    parameters?: Parameters<Paths.GetBlueprintLineageV3.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintLineageV3.Responses.$200>
  /**
   * createBulkInstallV3 - createBulkInstallV3
   * 
   * Install one source blueprint into many destination organizations in a single
   * request. The server schedules child V3 installs with `auto_apply=true` and caps
   * active installs at `max_concurrency`. Not available to AI-agent callers (403),
   * since no child install pauses for the user to approve its plan. Per-target failures are isolated and
   * retryable; they do not stop the remaining targets.
   * 
   * Each target carries its own write-only `destination_auth_token` (org-scoped).
   * Tokens are passed to the worker via Step Functions input only — they are never
   * persisted in DynamoDB nor returned by any endpoint.
   * 
   */
  'createBulkInstallV3'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateBulkInstallV3.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateBulkInstallV3.Responses.$202>
  /**
   * getBulkInstallV3 - getBulkInstallV3
   * 
   * Returns the bulk install parent with aggregate status and counts. Scoped by the
   * caller org as `source_org_id`. Target rows are not included — use the targets
   * endpoint to page through them.
   * 
   */
  'getBulkInstallV3'(
    parameters?: Parameters<Paths.GetBulkInstallV3.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBulkInstallV3.Responses.$200>
  /**
   * listBulkInstallTargetsV3 - listBulkInstallTargetsV3
   * 
   * Pages through the bulk install's target rows. Each row hydrates its latest child
   * install job (`job_ids.at(-1)`) with the standard V3 job shape (`events[]`,
   * `resource_progress[]`) so callers can inspect per-resource progress and errors.
   * 
   */
  'listBulkInstallTargetsV3'(
    parameters?: Parameters<Paths.ListBulkInstallTargetsV3.QueryParameters & Paths.ListBulkInstallTargetsV3.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListBulkInstallTargetsV3.Responses.$200>
  /**
   * retryBulkInstallTargetV3 - retryBulkInstallTargetV3
   * 
   * Retries a single failed target. Allowed only for `FAILED` and `PARTIAL_SUCCESS`
   * targets. Starts a new child install with `auto_apply=true`, appends its job id to
   * `job_ids`, and reuses the same target row. Only the destination auth token may be
   * supplied for the new attempt; source/destination identifiers are immutable.
   * Not available to AI-agent callers (403).
   * 
   */
  'retryBulkInstallTargetV3'(
    parameters?: Parameters<Paths.RetryBulkInstallTargetV3.PathParameters> | null,
    data?: Paths.RetryBulkInstallTargetV3.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RetryBulkInstallTargetV3.Responses.$200>
  /**
   * listUniquenessCriteria - listUniquenessCriteria
   * 
   * List all custom uniqueness criteria configured for the caller's organization.
   * These overrides are applied during install (V2 and V3) when matching incoming
   * resources against existing ones in the destination org, replacing the default
   * per-resource-type field set with the caller's chosen fields (AND-combined).
   * 
   */
  'listUniquenessCriteria'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListUniquenessCriteria.Responses.$200>
  /**
   * getUniquenessCriteria - getUniquenessCriteria
   * 
   * Get the configured uniqueness criteria for a specific resource type, if any.
   */
  'getUniquenessCriteria'(
    parameters?: Parameters<Paths.V1BlueprintManifestUniquenessCriteria$ResourceType.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUniquenessCriteria.Responses.$200>
  /**
   * putUniquenessCriteria - putUniquenessCriteria
   * 
   * Set or replace the uniqueness criteria for a resource type. The provided fields
   * must be valid attributes on the resource's schema (the UI typically loads the
   * schema to populate options). All listed fields are AND-combined during matching.
   * 
   */
  'putUniquenessCriteria'(
    parameters?: Parameters<Paths.V1BlueprintManifestUniquenessCriteria$ResourceType.PathParameters> | null,
    data?: Paths.PutUniquenessCriteria.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PutUniquenessCriteria.Responses.$200>
  /**
   * deleteUniquenessCriteria - deleteUniquenessCriteria
   * 
   * Remove the custom criteria for a resource type, reverting to the default fields.
   */
  'deleteUniquenessCriteria'(
    parameters?: Parameters<Paths.V1BlueprintManifestUniquenessCriteria$ResourceType.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteUniquenessCriteria.Responses.$204>
  /**
   * batchDeleteBlueprintTestCases - batchDeleteBlueprintTestCases
   * 
   * Delete up to 100 test cases of the blueprint in one request. Each case is deleted exactly like deleteBlueprintTestCase (own revision check, never all-or-nothing across cases); every requested id is returned in exactly one of deleted, conflicts or not_found. Requires the blueprint-test-cases organization feature flag.
   */
  'batchDeleteBlueprintTestCases'(
    parameters?: Parameters<Paths.BatchDeleteBlueprintTestCases.PathParameters> | null,
    data?: Paths.BatchDeleteBlueprintTestCases.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.BatchDeleteBlueprintTestCases.Responses.$200>
  /**
   * duplicateBlueprintTestCase - duplicateBlueprintTestCase
   * 
   * Copy a v2 test case of the blueprint into a new test case that keeps the source's clauses. Requires the blueprint-test-cases organization feature flag.
   */
  'duplicateBlueprintTestCase'(
    parameters?: Parameters<Paths.DuplicateBlueprintTestCase.PathParameters> | null,
    data?: Paths.DuplicateBlueprintTestCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DuplicateBlueprintTestCase.Responses.$201>
  /**
   * getSourceTestOperation - getSourceTestOperation
   * 
   * Read a source-only generation or manual run. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'getSourceTestOperation'(
    parameters?: Parameters<Paths.GetSourceTestOperation.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetSourceTestOperation.Responses.$200>
  /**
   * createSourceConfirmedRun - createSourceConfirmedRun
   * 
   * Evaluate previously confirmed checks against the source Blueprint only. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'createSourceConfirmedRun'(
    parameters?: Parameters<Paths.CreateSourceConfirmedRun.PathParameters> | null,
    data?: Paths.CreateSourceConfirmedRun.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateSourceConfirmedRun.Responses.$202>
  /**
   * listBlueprintTestRuns - listBlueprintTestRuns
   * 
   * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'listBlueprintTestRuns'(
    parameters?: Parameters<Paths.ListBlueprintTestRuns.QueryParameters & Paths.ListBlueprintTestRuns.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListBlueprintTestRuns.Responses.$200>
  /**
   * createBlueprintTestRun - createBlueprintTestRun
   * 
   * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'createBlueprintTestRun'(
    parameters?: Parameters<Paths.CreateBlueprintTestRun.PathParameters> | null,
    data?: Paths.CreateBlueprintTestRun.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateBlueprintTestRun.Responses.$202>
  /**
   * getBlueprintTestRun - getBlueprintTestRun
   * 
   * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'getBlueprintTestRun'(
    parameters?: Parameters<Paths.GetBlueprintTestRun.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintTestRun.Responses.$200>
  /**
   * getBlueprintTestSuite - getBlueprintTestSuite
   * 
   * The v2 test cases of the blueprint with their current latest suite result (stale results never count as passed) and a summary over all cases. Requires the blueprint-test-cases organization feature flag.
   */
  'getBlueprintTestSuite'(
    parameters?: Parameters<Paths.GetBlueprintTestSuite.QueryParameters & Paths.GetBlueprintTestSuite.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintTestSuite.Responses.$200>
  /**
   * createBlueprintTestSuiteRun - createBlueprintTestSuiteRun
   * 
   * Run every v2 test case of the blueprint against one configuration snapshot. Requires the blueprint-test-cases organization feature flag.
   */
  'createBlueprintTestSuiteRun'(
    parameters?: Parameters<Paths.CreateBlueprintTestSuiteRun.PathParameters> | null,
    data?: Paths.CreateBlueprintTestSuiteRun.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateBlueprintTestSuiteRun.Responses.$202>
  /**
   * getBlueprintTestSuiteRun - getBlueprintTestSuiteRun
   * 
   * Read a suite run. Requires the blueprint-test-cases organization feature flag.
   */
  'getBlueprintTestSuiteRun'(
    parameters?: Parameters<Paths.GetBlueprintTestSuiteRun.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintTestSuiteRun.Responses.$200>
  /**
   * createBlueprintGraphSuggestions - createBlueprintGraphSuggestions
   * 
   * Generate engine-verified test suggestions from the blueprint configuration graph. Without `resource_ids` the generation covers every subject of the blueprint. With `resource_ids` it is focused: only subjects (journeys, automations, workflows, flow templates, products) that are one of the selected resources, or are linked to a selected resource by one graph edge in either direction (e.g. the automation that sends a selected email template), are generated for; per-type subjects are skipped. When none of the selected ids is a resource of the blueprint the request is refused with 400 `no_subjects_in_focus`; when the configuration graph has no subject in focus the generation fails with error code `no_subjects_in_focus` (not retriable), or, for a Luna flow-mode generation, the request is refused with 400 `no_subjects_in_focus`. A focused flow-mode generation skips the flow-grouping session: the subjects in focus form its flows (chunks of at most 12 subjects), and only they are listed, checked, submitted and reported as incomplete. Requires the blueprint-test-cases organization feature flag.
   */
  'createBlueprintGraphSuggestions'(
    parameters?: Parameters<Paths.CreateBlueprintGraphSuggestions.PathParameters> | null,
    data?: Paths.CreateBlueprintGraphSuggestions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateBlueprintGraphSuggestions.Responses.$202>
  /**
   * getBlueprintGraphSuggestions - getBlueprintGraphSuggestions
   * 
   * Read a graph suggestion generation and a page of its suggestions. Requires the blueprint-test-cases organization feature flag.
   */
  'getBlueprintGraphSuggestions'(
    parameters?: Parameters<Paths.GetBlueprintGraphSuggestions.QueryParameters & Paths.GetBlueprintGraphSuggestions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintGraphSuggestions.Responses.$200>
  /**
   * acceptBlueprintGraphSuggestions - acceptBlueprintGraphSuggestions
   * 
   * Accept suggestions as v2 test cases. Idempotent per suggestion id. Requires the blueprint-test-cases organization feature flag.
   */
  'acceptBlueprintGraphSuggestions'(
    parameters?: Parameters<Paths.AcceptBlueprintGraphSuggestions.PathParameters> | null,
    data?: Paths.AcceptBlueprintGraphSuggestions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AcceptBlueprintGraphSuggestions.Responses.$200>
  /**
   * cancelBlueprintGraphSuggestions - cancelBlueprintGraphSuggestions
   * 
   * Stop a pending or running graph suggestion generation; it ends failed with error code cancelled and frees the generation lock. An ended generation is returned unchanged. Requires the blueprint-test-cases organization feature flag.
   */
  'cancelBlueprintGraphSuggestions'(
    parameters?: Parameters<Paths.CancelBlueprintGraphSuggestions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CancelBlueprintGraphSuggestions.Responses.$200>
  /**
   * migrateBlueprintV1TestCases - migrateBlueprintV1TestCases
   * 
   * Migrate v1 test cases to v2 clauses; cases that cannot be mapped are flagged needs_reinterpretation. Requires the blueprint-test-cases organization feature flag.
   */
  'migrateBlueprintV1TestCases'(
    parameters?: Parameters<Paths.MigrateBlueprintV1TestCases.PathParameters> | null,
    data?: Paths.MigrateBlueprintV1TestCases.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MigrateBlueprintV1TestCases.Responses.$200>
  /**
   * createBlueprintTestInterpretation - createBlueprintTestInterpretation
   * 
   * Start interpreting an author's plain-language test against the blueprint configuration. With test_case_id the result rewrites that case. One active interpretation per author and blueprint. Requires the blueprint-test-cases organization feature flag.
   */
  'createBlueprintTestInterpretation'(
    parameters?: Parameters<Paths.CreateBlueprintTestInterpretation.PathParameters> | null,
    data?: Paths.CreateBlueprintTestInterpretation.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateBlueprintTestInterpretation.Responses.$202>
  /**
   * getBlueprintTestInterpretation - getBlueprintTestInterpretation
   * 
   * Read the caller's own text interpretation. Requires the blueprint-test-cases organization feature flag.
   */
  'getBlueprintTestInterpretation'(
    parameters?: Parameters<Paths.GetBlueprintTestInterpretation.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetBlueprintTestInterpretation.Responses.$200>
  /**
   * confirmBlueprintTestInterpretationV2 - confirmBlueprintTestInterpretationV2
   * 
   * Save the author's confirmed selection of a completed interpretation as a v2 test case (201), or as a new revision of the case it rewrites (200, needs expected_revision). Ambiguous parts need a chosen candidate, unsupported parts must be omitted; only engine-verified clauses are saved. An interpretation is confirmed at most once. Requires the blueprint-test-cases organization feature flag.
   */
  'confirmBlueprintTestInterpretationV2'(
    parameters?: Parameters<Paths.ConfirmBlueprintTestInterpretationV2.PathParameters> | null,
    data?: Paths.ConfirmBlueprintTestInterpretationV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ConfirmBlueprintTestInterpretationV2.Responses.$200 | Paths.ConfirmBlueprintTestInterpretationV2.Responses.$201>
  /**
   * queryBlueprintSuggestionGraph - queryBlueprintSuggestionGraph
   * 
   * Read-only graph query for the Luna suggestions agent of a running Luna generation (list_subjects or one of the graph tools). Only a Luna agent token acting for the user who started the generation is accepted. `list_subjects` takes `{ cursor? }` and returns one page `{ subjects, next_cursor?, total, unreadable, unreadable_total }`: pass `next_cursor` back until it is absent to read every subject (pages are sized to the tool result cap; no subject is ever cut). `unreadable` lists up to 20 resources the capture could not read (type, id, reason code), `unreadable_total` counts them all: when it is not 0 the blueprint picture is incomplete. A focused generation (`resource_ids`) lists only its subjects in focus; when there is none, the generation fails as `no_subjects_in_focus` and the tool answers `{ ok: false, error: 'no_subjects_in_focus' }`. Requires the blueprint-test-cases organization feature flag.
   */
  'queryBlueprintSuggestionGraph'(
    parameters?: Parameters<Paths.QueryBlueprintSuggestionGraph.PathParameters> | null,
    data?: Paths.QueryBlueprintSuggestionGraph.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.QueryBlueprintSuggestionGraph.Responses.$200>
  /**
   * checkBlueprintTestSuggestion - checkBlueprintTestSuggestion
   * 
   * Checks one draft suggestion with the engine for a running Luna generation (offered, failed, excluded or invalid) without storing anything. Requires the blueprint-test-cases organization feature flag.
   */
  'checkBlueprintTestSuggestion'(
    parameters?: Parameters<Paths.CheckBlueprintTestSuggestion.PathParameters> | null,
    data?: Paths.CheckBlueprintTestSuggestion.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CheckBlueprintTestSuggestion.Responses.$200>
  /**
   * submitBlueprintTestSuggestions - submitBlueprintTestSuggestions
   * 
   * Final submission of the Luna suggestions agent. Verifies every draft, stores suggestions and problems and completes the generation. Only once per running Luna generation; while a submission is being saved every Luna endpoint of the generation answers 409 generation_submitting. Name every subject from list_subjects: a subject with an empty `suggestions` array counts as covered, every subject not named is stored as incomplete. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
   */
  'submitBlueprintTestSuggestions'(
    parameters?: Parameters<Paths.SubmitBlueprintTestSuggestions.PathParameters> | null,
    data?: Paths.SubmitBlueprintTestSuggestions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SubmitBlueprintTestSuggestions.Responses.$200>
  /**
   * submitBlueprintTestFlowPlan - submitBlueprintTestFlowPlan
   * 
   * The flow plan of a flow-mode Luna generation: groups the blueprint's subjects into business flows. Only the generation's plan session may submit it, once, while the generation is planning (otherwise 409 plan_not_running). A plan that does not pass validation is still accepted and the candidate flows are used instead (`used: fallback`). Afterwards one Luna session per flow writes that flow's tests. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
   */
  'submitBlueprintTestFlowPlan'(
    parameters?: Parameters<Paths.SubmitBlueprintTestFlowPlan.PathParameters> | null,
    data?: Paths.SubmitBlueprintTestFlowPlan.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SubmitBlueprintTestFlowPlan.Responses.$200>
  /**
   * submitBlueprintTestSuggestionPart - submitBlueprintTestSuggestionPart
   * 
   * Submission of one flow (part) of a flow-mode Luna generation, by that part's own session. Name the part's subjects (from list_subjects) with their suggestions; a subject outside the part is refused (400). Stored once: a second submit gets 409 part_submitted. Drafts are verified when every part has finished. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
   */
  'submitBlueprintTestSuggestionPart'(
    parameters?: Parameters<Paths.SubmitBlueprintTestSuggestionPart.PathParameters> | null,
    data?: Paths.SubmitBlueprintTestSuggestionPart.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SubmitBlueprintTestSuggestionPart.Responses.$200>
  /**
   * listUseCaseTestCases - listUseCaseTestCases
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'listUseCaseTestCases'(
    parameters?: Parameters<Paths.ListUseCaseTestCases.QueryParameters & Paths.ListUseCaseTestCases.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListUseCaseTestCases.Responses.$200>
  /**
   * createUseCaseTestCase - createUseCaseTestCase
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'createUseCaseTestCase'(
    parameters?: Parameters<Paths.CreateUseCaseTestCase.PathParameters> | null,
    data?: Paths.CreateUseCaseTestCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateUseCaseTestCase.Responses.$201>
  /**
   * getUseCaseTestCase - getUseCaseTestCase
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'getUseCaseTestCase'(
    parameters?: Parameters<Paths.GetUseCaseTestCase.QueryParameters & Paths.GetUseCaseTestCase.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUseCaseTestCase.Responses.$200>
  /**
   * updateUseCaseTestCase - updateUseCaseTestCase
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'updateUseCaseTestCase'(
    parameters?: Parameters<Paths.UpdateUseCaseTestCase.PathParameters> | null,
    data?: Paths.UpdateUseCaseTestCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateUseCaseTestCase.Responses.$200>
  /**
   * deleteUseCaseTestCase - deleteUseCaseTestCase
   * 
   * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
   */
  'deleteUseCaseTestCase'(
    parameters?: Parameters<Paths.DeleteUseCaseTestCase.QueryParameters & Paths.DeleteUseCaseTestCase.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteUseCaseTestCase.Responses.$204>
  /**
   * batchDeleteUseCaseTestCases - batchDeleteUseCaseTestCases
   * 
   * Delete up to 100 test cases of the blueprint in one request. Each case is deleted exactly like deleteBlueprintTestCase (own revision check, never all-or-nothing across cases); every requested id is returned in exactly one of deleted, conflicts or not_found. Requires the blueprint-test-cases organization feature flag.
   */
  'batchDeleteUseCaseTestCases'(
    parameters?: Parameters<Paths.BatchDeleteUseCaseTestCases.PathParameters> | null,
    data?: Paths.BatchDeleteUseCaseTestCases.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.BatchDeleteUseCaseTestCases.Responses.$200>
  /**
   * duplicateUseCaseTestCase - duplicateUseCaseTestCase
   * 
   * Copy a v2 test case of the blueprint into a new test case that keeps the source's clauses. Requires the blueprint-test-cases organization feature flag.
   */
  'duplicateUseCaseTestCase'(
    parameters?: Parameters<Paths.DuplicateUseCaseTestCase.PathParameters> | null,
    data?: Paths.DuplicateUseCaseTestCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DuplicateUseCaseTestCase.Responses.$201>
  /**
   * getSourceTestOperationForUseCase - getSourceTestOperationForUseCase
   * 
   * Read a source-only generation or manual run. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'getSourceTestOperationForUseCase'(
    parameters?: Parameters<Paths.GetSourceTestOperationForUseCase.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetSourceTestOperationForUseCase.Responses.$200>
  /**
   * createSourceConfirmedRunForUseCase - createSourceConfirmedRunForUseCase
   * 
   * Evaluate previously confirmed checks against the source Blueprint only. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'createSourceConfirmedRunForUseCase'(
    parameters?: Parameters<Paths.CreateSourceConfirmedRunForUseCase.PathParameters> | null,
    data?: Paths.CreateSourceConfirmedRunForUseCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateSourceConfirmedRunForUseCase.Responses.$202>
  /**
   * listUseCaseTestRuns - listUseCaseTestRuns
   * 
   * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'listUseCaseTestRuns'(
    parameters?: Parameters<Paths.ListUseCaseTestRuns.QueryParameters & Paths.ListUseCaseTestRuns.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListUseCaseTestRuns.Responses.$200>
  /**
   * createUseCaseTestRun - createUseCaseTestRun
   * 
   * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'createUseCaseTestRun'(
    parameters?: Parameters<Paths.CreateUseCaseTestRun.PathParameters> | null,
    data?: Paths.CreateUseCaseTestRun.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateUseCaseTestRun.Responses.$202>
  /**
   * getUseCaseTestRun - getUseCaseTestRun
   * 
   * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
   */
  'getUseCaseTestRun'(
    parameters?: Parameters<Paths.GetUseCaseTestRun.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUseCaseTestRun.Responses.$200>
  /**
   * getUseCaseTestSuite - getUseCaseTestSuite
   * 
   * The v2 test cases of the blueprint with their current latest suite result (stale results never count as passed) and a summary over all cases. Requires the blueprint-test-cases organization feature flag.
   */
  'getUseCaseTestSuite'(
    parameters?: Parameters<Paths.GetUseCaseTestSuite.QueryParameters & Paths.GetUseCaseTestSuite.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUseCaseTestSuite.Responses.$200>
  /**
   * createUseCaseTestSuiteRun - createUseCaseTestSuiteRun
   * 
   * Run every v2 test case of the blueprint against one configuration snapshot. Requires the blueprint-test-cases organization feature flag.
   */
  'createUseCaseTestSuiteRun'(
    parameters?: Parameters<Paths.CreateUseCaseTestSuiteRun.PathParameters> | null,
    data?: Paths.CreateUseCaseTestSuiteRun.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateUseCaseTestSuiteRun.Responses.$202>
  /**
   * getUseCaseTestSuiteRun - getUseCaseTestSuiteRun
   * 
   * Read a suite run. Requires the blueprint-test-cases organization feature flag.
   */
  'getUseCaseTestSuiteRun'(
    parameters?: Parameters<Paths.GetUseCaseTestSuiteRun.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUseCaseTestSuiteRun.Responses.$200>
  /**
   * createUseCaseGraphSuggestions - createUseCaseGraphSuggestions
   * 
   * Generate engine-verified test suggestions from the blueprint configuration graph. Requires the blueprint-test-cases organization feature flag.
   */
  'createUseCaseGraphSuggestions'(
    parameters?: Parameters<Paths.CreateUseCaseGraphSuggestions.PathParameters> | null,
    data?: Paths.CreateUseCaseGraphSuggestions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateUseCaseGraphSuggestions.Responses.$202>
  /**
   * getUseCaseGraphSuggestions - getUseCaseGraphSuggestions
   * 
   * Read a graph suggestion generation and a page of its suggestions. Requires the blueprint-test-cases organization feature flag.
   */
  'getUseCaseGraphSuggestions'(
    parameters?: Parameters<Paths.GetUseCaseGraphSuggestions.QueryParameters & Paths.GetUseCaseGraphSuggestions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUseCaseGraphSuggestions.Responses.$200>
  /**
   * acceptUseCaseGraphSuggestions - acceptUseCaseGraphSuggestions
   * 
   * Accept suggestions as v2 test cases. Idempotent per suggestion id. Requires the blueprint-test-cases organization feature flag.
   */
  'acceptUseCaseGraphSuggestions'(
    parameters?: Parameters<Paths.AcceptUseCaseGraphSuggestions.PathParameters> | null,
    data?: Paths.AcceptUseCaseGraphSuggestions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AcceptUseCaseGraphSuggestions.Responses.$200>
  /**
   * cancelUseCaseGraphSuggestions - cancelUseCaseGraphSuggestions
   * 
   * Stop a pending or running graph suggestion generation; it ends failed with error code cancelled and frees the generation lock. An ended generation is returned unchanged. Requires the blueprint-test-cases organization feature flag.
   */
  'cancelUseCaseGraphSuggestions'(
    parameters?: Parameters<Paths.CancelUseCaseGraphSuggestions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CancelUseCaseGraphSuggestions.Responses.$200>
  /**
   * createUseCaseTestInterpretation - createUseCaseTestInterpretation
   * 
   * Start interpreting an author's plain-language test against the blueprint configuration. With test_case_id the result rewrites that case. One active interpretation per author and blueprint. Requires the blueprint-test-cases organization feature flag.
   */
  'createUseCaseTestInterpretation'(
    parameters?: Parameters<Paths.CreateUseCaseTestInterpretation.PathParameters> | null,
    data?: Paths.CreateUseCaseTestInterpretation.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateUseCaseTestInterpretation.Responses.$202>
  /**
   * getUseCaseTestInterpretation - getUseCaseTestInterpretation
   * 
   * Read the caller's own text interpretation. Requires the blueprint-test-cases organization feature flag.
   */
  'getUseCaseTestInterpretation'(
    parameters?: Parameters<Paths.GetUseCaseTestInterpretation.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUseCaseTestInterpretation.Responses.$200>
  /**
   * confirmUseCaseTestInterpretationV2 - confirmUseCaseTestInterpretationV2
   * 
   * Save the author's confirmed selection of a completed interpretation as a v2 test case (201), or as a new revision of the case it rewrites (200, needs expected_revision). Ambiguous parts need a chosen candidate, unsupported parts must be omitted; only engine-verified clauses are saved. An interpretation is confirmed at most once. Requires the blueprint-test-cases organization feature flag.
   */
  'confirmUseCaseTestInterpretationV2'(
    parameters?: Parameters<Paths.ConfirmUseCaseTestInterpretationV2.PathParameters> | null,
    data?: Paths.ConfirmUseCaseTestInterpretationV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ConfirmUseCaseTestInterpretationV2.Responses.$200 | Paths.ConfirmUseCaseTestInterpretationV2.Responses.$201>
  /**
   * queryUseCaseSuggestionGraph - queryUseCaseSuggestionGraph
   * 
   * Read-only graph query for the Luna suggestions agent of a running Luna generation (list_subjects or one of the graph tools). Only a Luna agent token acting for the user who started the generation is accepted. `list_subjects` takes `{ cursor? }` and returns one page `{ subjects, next_cursor?, total, unreadable, unreadable_total }`: pass `next_cursor` back until it is absent to read every subject (pages are sized to the tool result cap; no subject is ever cut). `unreadable` lists up to 20 resources the capture could not read (type, id, reason code), `unreadable_total` counts them all: when it is not 0 the blueprint picture is incomplete. Requires the blueprint-test-cases organization feature flag.
   */
  'queryUseCaseSuggestionGraph'(
    parameters?: Parameters<Paths.QueryUseCaseSuggestionGraph.PathParameters> | null,
    data?: Paths.QueryUseCaseSuggestionGraph.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.QueryUseCaseSuggestionGraph.Responses.$200>
  /**
   * checkUseCaseTestSuggestion - checkUseCaseTestSuggestion
   * 
   * Checks one draft suggestion with the engine for a running Luna generation (offered, failed, excluded or invalid) without storing anything. Requires the blueprint-test-cases organization feature flag.
   */
  'checkUseCaseTestSuggestion'(
    parameters?: Parameters<Paths.CheckUseCaseTestSuggestion.PathParameters> | null,
    data?: Paths.CheckUseCaseTestSuggestion.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CheckUseCaseTestSuggestion.Responses.$200>
  /**
   * submitUseCaseTestSuggestions - submitUseCaseTestSuggestions
   * 
   * Final submission of the Luna suggestions agent. Verifies every draft, stores suggestions and problems and completes the generation. Only once per running Luna generation; while a submission is being saved every Luna endpoint of the generation answers 409 generation_submitting. Name every subject from list_subjects: a subject with an empty `suggestions` array counts as covered, every subject not named is stored as incomplete. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
   */
  'submitUseCaseTestSuggestions'(
    parameters?: Parameters<Paths.SubmitUseCaseTestSuggestions.PathParameters> | null,
    data?: Paths.SubmitUseCaseTestSuggestions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SubmitUseCaseTestSuggestions.Responses.$200>
  /**
   * submitUseCaseTestFlowPlan - submitUseCaseTestFlowPlan
   * 
   * The flow plan of a flow-mode Luna generation: groups the blueprint's subjects into business flows. Only the generation's plan session may submit it, once, while the generation is planning (otherwise 409 plan_not_running). A plan that does not pass validation is still accepted and the candidate flows are used instead (`used: fallback`). Afterwards one Luna session per flow writes that flow's tests. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
   */
  'submitUseCaseTestFlowPlan'(
    parameters?: Parameters<Paths.SubmitUseCaseTestFlowPlan.PathParameters> | null,
    data?: Paths.SubmitUseCaseTestFlowPlan.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SubmitUseCaseTestFlowPlan.Responses.$200>
  /**
   * submitUseCaseTestSuggestionPart - submitUseCaseTestSuggestionPart
   * 
   * Submission of one flow (part) of a flow-mode Luna generation, by that part's own session. Name the part's subjects (from list_subjects) with their suggestions; a subject outside the part is refused (400). Stored once: a second submit gets 409 part_submitted. Drafts are verified when every part has finished. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
   */
  'submitUseCaseTestSuggestionPart'(
    parameters?: Parameters<Paths.SubmitUseCaseTestSuggestionPart.PathParameters> | null,
    data?: Paths.SubmitUseCaseTestSuggestionPart.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SubmitUseCaseTestSuggestionPart.Responses.$200>
  /**
   * listUseCases - listUseCases
   * 
   * The use cases of the organization, newest first. A use case is a saved set of resources that is tested like a Blueprint. Requires the blueprint-test-cases organization feature flag.
   */
  'listUseCases'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListUseCases.Responses.$200>
  /**
   * createUseCase - createUseCase
   * 
   * Create a use case from a selection of resources. Requires the blueprint-test-cases organization feature flag.
   */
  'createUseCase'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateUseCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateUseCase.Responses.$201>
  /**
   * getUseCase - getUseCase
   * 
   * Get a use case with its resources.
   */
  'getUseCase'(
    parameters?: Parameters<Paths.GetUseCase.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUseCase.Responses.$200>
  /**
   * updateUseCase - updateUseCase
   * 
   * Replace the name, description and resources of a use case.
   */
  'updateUseCase'(
    parameters?: Parameters<Paths.UpdateUseCase.PathParameters> | null,
    data?: Paths.UpdateUseCase.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateUseCase.Responses.$200>
  /**
   * deleteUseCase - deleteUseCase
   * 
   * Delete a use case.
   */
  'deleteUseCase'(
    parameters?: Parameters<Paths.DeleteUseCase.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteUseCase.Responses.$204>
}

export interface PathsDictionary {
  ['/v1/blueprint-manifest/jobs/{job_id}']: {
    /**
     * getJob - getJob
     * 
     * Get the current status of a blueprint (export or import)
     */
    'get'(
      parameters?: Parameters<Paths.GetJob.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJob.Responses.$200>
  }
  ['/v1/blueprint-manifest/jobs:createExport']: {
    /**
     * createExport - createExport
     * 
     * Creates a new Export Job with a list of available resources to export from the passed root resource.
     * 
     * Multiple root resources can be added by calling this multiple times with the same jobId
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateExport.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateExport.Responses.$200>
  }
  ['/v1/blueprint-manifest/jobs/{job_id}:exportManifest']: {
    /**
     * exportManifest - exportManifest
     * 
     * Triggers exporting a manifest file using selected resoruce ids for a job created with `createExportJob`
     */
    'post'(
      parameters?: Parameters<Paths.ExportManifest.PathParameters> | null,
      data?: Paths.ExportManifest.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ExportManifest.Responses.$200>
  }
  ['/v1/blueprint-manifest:uploadManifest']: {
    /**
     * uploadManifest - uploadManifest
     * 
     * Create pre-signed S3 URL to upload a manifest file.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.UploadManifest.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UploadManifest.Responses.$201>
  }
  ['/v1/blueprint-manifest/jobs:createPlan']: {
    /**
     * createPlan - createPlan
     * 
     * Creates a new import job from an uploaded manifest file and returns the plan.
     * 
     * Creates an updated plan for an installed manifest when `manifest_id` is passed
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreatePlan.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreatePlan.Responses.$200>
  }
  ['/v1/blueprint-manifest/jobs/{job_id}:applyPlan']: {
    /**
     * applyPlan - applyPlan
     * 
     * Apply a plan returned by `createPlan`.
     */
    'post'(
      parameters?: Parameters<Paths.ApplyPlan.PathParameters> | null,
      data?: Paths.ApplyPlan.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ApplyPlan.Responses.$200>
  }
  ['/v1/blueprint-manifest/manifests']: {
    /**
     * listInstalledManifests - listInstalledManifests
     * 
     * List Blueprint Manifests installed to the organization
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListInstalledManifests.Responses.$200>
  }
  ['/v1/blueprint-manifest/manifests/{manifest_id}']: {
    /**
     * getManifest - getManifest
     * 
     * Get installed Manifest by ID
     */
    'get'(
      parameters?: Parameters<Paths.GetManifest.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetManifest.Responses.$200>
    /**
     * updateManifest - updateManifest
     * 
     * Update an installed manifest
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateManifest.PathParameters> | null,
      data?: Paths.UpdateManifest.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateManifest.Responses.$200>
    /**
     * deleteManifest - deleteManifest
     * 
     * Remove installed manifest from the org
     * 
     * Note that this does not delete the installed resources of the Manifest!
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteManifest.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteManifest.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints']: {
    /**
     * listBlueprints - listBlueprints
     * 
     * List Custom and Installed Blueprints
     */
    'get'(
      parameters?: Parameters<Paths.ListBlueprints.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListBlueprints.Responses.$200>
    /**
     * createBlueprint - createBlueprint
     * 
     * Create a Blueprint
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateBlueprint.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateBlueprint.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints:marketplace']: {
    /**
     * listInstalledMarketplaceBlueprints - listInstalledMarketplaceBlueprints
     * 
     * List installed Marketplace Blueprints for the organization.
     * When multiple blueprints have the same slug, returns only the most recently created one.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListInstalledMarketplaceBlueprints.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints:pre-install']: {
    /**
     * preInstallBlueprint - preInstallBlueprint
     * 
     * Pre-install a Blueprint based on a blueprint file. Format-agnostic: the engine is detected from the uploaded archive, so this endpoint accepts both Terraform exports and signed V3 packages. The returned preview's `sync_engine` says which install endpoint to call next. An archive that is neither a Terraform export nor a validly signed V3 package is rejected with 400.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.PreInstallBlueprint.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PreInstallBlueprint.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints:preview/{preview_id}']: {
    /**
     * getBlueprintPreview - getBlueprintPreview
     * 
     * Get Blueprint Preview by ID
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintPreview.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintPreview.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}']: {
    /**
     * getBlueprint - getBlueprint
     * 
     * Get Blueprint by ID
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprint.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprint.Responses.$200>
    /**
     * updateBlueprint - updateBlueprint
     * 
     * Update a Blueprint
     */
    'put'(
      parameters?: Parameters<Paths.UpdateBlueprint.PathParameters> | null,
      data?: Paths.UpdateBlueprint.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateBlueprint.Responses.$200>
    /**
     * deleteBlueprint - deleteBlueprint
     * 
     * Delete a Blueprint
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteBlueprint.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteBlueprint.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-cases']: {
    /**
     * listBlueprintTestCases - listBlueprintTestCases
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.ListBlueprintTestCases.QueryParameters & Paths.ListBlueprintTestCases.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListBlueprintTestCases.Responses.$200>
    /**
     * createBlueprintTestCase - createBlueprintTestCase
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CreateBlueprintTestCase.PathParameters> | null,
      data?: Paths.CreateBlueprintTestCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateBlueprintTestCase.Responses.$201>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-cases/{test_case_id}']: {
    /**
     * getBlueprintTestCase - getBlueprintTestCase
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintTestCase.QueryParameters & Paths.GetBlueprintTestCase.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintTestCase.Responses.$200>
    /**
     * updateBlueprintTestCase - updateBlueprintTestCase
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'put'(
      parameters?: Parameters<Paths.UpdateBlueprintTestCase.PathParameters> | null,
      data?: Paths.UpdateBlueprintTestCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateBlueprintTestCase.Responses.$200>
    /**
     * deleteBlueprintTestCase - deleteBlueprintTestCase
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteBlueprintTestCase.QueryParameters & Paths.DeleteBlueprintTestCase.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteBlueprintTestCase.Responses.$204>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/notes']: {
    /**
     * addBlueprintNote - addBlueprintNote
     * 
     * Append an internal note to a blueprint. `id`, `created_at` and `created_by`
     * are stamped server-side from the caller, so notes cannot be backdated or
     * attributed to someone else. Existing notes are never modified.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.AddBlueprintNote.PathParameters> | null,
      data?: Paths.AddBlueprintNote.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AddBlueprintNote.Responses.$201>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/notes/{note_id}']: {
    /**
     * updateBlueprintNote - updateBlueprintNote
     * 
     * Rewrite the text of an existing internal note. The note keeps its position in
     * the list along with `created_at` and `created_by`, so an edit cannot reassign
     * authorship; `updated_at` is stamped server-side.
     * 
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateBlueprintNote.PathParameters> | null,
      data?: Paths.UpdateBlueprintNote.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateBlueprintNote.Responses.$200>
    /**
     * deleteBlueprintNote - deleteBlueprintNote
     * 
     * Remove a single internal note from a blueprint.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteBlueprintNote.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteBlueprintNote.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/deployments/{job_id}/note']: {
    /**
     * updateBlueprintDeploymentNote - updateBlueprintDeploymentNote
     * 
     * Set or clear the note of one install/sync recorded on a blueprint in the caller's org.
     * Writes only that deployment's `note`, so installers can annotate syncs without
     * `blueprint:manage`. Use this instead of `updateBlueprint` for deployment notes.
     * 
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateBlueprintDeploymentNote.PathParameters> | null,
      data?: Paths.UpdateBlueprintDeploymentNote.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateBlueprintDeploymentNote.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/deployments/{job_id}/post-sync-checklist']: {
    /**
     * setBlueprintDeploymentPostSyncChecklist - setBlueprintDeploymentPostSyncChecklist
     * 
     * Set or clear the post-sync checklist of one install/sync recorded on a blueprint in the caller's org
     * (written by Luna after the sync, ticked off by users). Only the latest checklist is kept: setting one
     * removes it from every other deployment of the blueprint.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.SetBlueprintDeploymentPostSyncChecklist.PathParameters> | null,
      data?: Paths.SetBlueprintDeploymentPostSyncChecklist.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetBlueprintDeploymentPostSyncChecklist.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}:verify']: {
    /**
     * verifyBlueprint - verifyBlueprint
     * 
     * Start a blueprint verification job. Compares resource configurations between a source org
     * and a destination org to verify that a sync/install was successful.
     * Returns 202 Accepted with job_id. Poll GET /jobs/{job_id} for status, summary, and resource_results.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.VerifyBlueprint.PathParameters> | null,
      data?: Paths.VerifyBlueprint.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.VerifyBlueprint.Responses.$202>
  }
  ['/v2/blueprint-manifest/marketplace/slugs']: {
    /**
     * listMarketplaceSlugs - listMarketplaceSlugs
     * 
     * List all available marketplace blueprint slugs from Webflow CMS.
     * Returns cached results when available.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListMarketplaceSlugs.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}:format-description']: {
    /**
     * formatBlueprintDescription - formatBlueprintDescription
     * 
     * Format a blueprint description as markdown using AI.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.FormatBlueprintDescription.PathParameters> | null,
      data?: Paths.FormatBlueprintDescription.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.FormatBlueprintDescription.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints:suggest-resources']: {
    /**
     * suggestBlueprintResources - suggestBlueprintResources
     * 
     * Suggest resources to add to a blueprint based on a natural-language prompt.
     * 
     * Walks anchor resource types in priority order (journey > workflow_definition >
     * automation_flow > schema > entity-backed types) and returns matches per
     * anchor using each upstream API's text search. Suggestions are marked
     * `is_root: true` so callers can pass `add_dependencies=true` to
     * bulkAddBlueprintResources and have transitive dependencies resolved
     * server-side — which means a single matched journey can stand in for its
     * full product/schema/template bundle.
     * 
     * No side effects on the blueprint — the caller persists the chosen resources
     * via the existing create/bulk-add endpoints.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SuggestBlueprintResources.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SuggestBlueprintResources.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/resources']: {
    /**
     * addBlueprintResource - addBlueprintResource
     * 
     * Add a resource to a Blueprint
     */
    'post'(
      parameters?: Parameters<Paths.AddBlueprintResource.QueryParameters & Paths.AddBlueprintResource.PathParameters> | null,
      data?: Paths.AddBlueprintResource.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AddBlueprintResource.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/resources:syncDependencies']: {
    /**
     * syncDependencies - syncDependencies
     * 
     * Sync dependencies of all root resources in a Blueprint
     */
    'post'(
      parameters?: Parameters<Paths.SyncDependencies.QueryParameters & Paths.SyncDependencies.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SyncDependencies.Responses.$202>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/resources:setEnabled']: {
    /**
     * setBlueprintResourcesEnabled - setBlueprintResourcesEnabled
     * 
     * Turn resources of a Blueprint off (left out of the package) or back on, by resource id. `disable` excludes a resource from the Blueprint; root resources can't be disabled. `enable` includes a disabled resource again, together with its hidden disabled dependencies. Resources stay in the Blueprint either way. Group the changes into calls the user can review at once (e.g. one call per use case or kind of finding). `type`, `name` and `reason` are only shown to the user on the approval card, who may untick items before the call runs. Ids not in the Blueprint, roots and resources already in the requested state are skipped and reported in `skipped`.
     */
    'post'(
      parameters?: Parameters<Paths.SetBlueprintResourcesEnabled.PathParameters> | null,
      data?: Paths.SetBlueprintResourcesEnabled.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetBlueprintResourcesEnabled.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/resources/bulk']: {
    /**
     * bulkAddBlueprintResources - bulkAddBlueprintResources
     * 
     * Bulk Add resources in a Blueprint
     */
    'post'(
      parameters?: Parameters<Paths.BulkAddBlueprintResources.QueryParameters & Paths.BulkAddBlueprintResources.PathParameters> | null,
      data?: Paths.BulkAddBlueprintResources.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.BulkAddBlueprintResources.Responses.$200>
    /**
     * bulkUpdateBlueprintResources - bulkUpdateBlueprintResources
     * 
     * Bulk update resources in a Blueprint
     */
    'put'(
      parameters?: Parameters<Paths.BulkUpdateBlueprintResources.PathParameters> | null,
      data?: Paths.BulkUpdateBlueprintResources.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.BulkUpdateBlueprintResources.Responses.$200>
    /**
     * bulkDeleteBlueprintResources - bulkDeleteBlueprintResources
     * 
     * Bulk delete resources in a Blueprint
     */
    'delete'(
      parameters?: Parameters<Paths.BulkDeleteBlueprintResources.PathParameters> | null,
      data?: Paths.BulkDeleteBlueprintResources.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.BulkDeleteBlueprintResources.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/resources/{resource_id}']: {
    /**
     * updateBlueprintResource - updateBlueprintResource
     * 
     * Update a resource in a Blueprint
     */
    'put'(
      parameters?: Parameters<Paths.UpdateBlueprintResource.PathParameters> | null,
      data?: Paths.UpdateBlueprintResource.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateBlueprintResource.Responses.$200>
    /**
     * deleteBlueprintResource - deleteBlueprintResource
     * 
     * Delete a resource from a Blueprint
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteBlueprintResource.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteBlueprintResource.Responses.$200>
  }
  ['/v2/blueprint-manifest/jobs']: {
    /**
     * listBlueprintJobs - listBlueprintJobs
     * 
     * List all blueprint jobs
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListBlueprintJobs.Responses.$200>
  }
  ['/v2/blueprint-manifest/jobs/{job_id}']: {
    /**
     * getBlueprintJob - getBlueprintJob
     * 
     * Poll the current state of a job. Serves both Terraform (v2) and V3-engine jobs —
     * check `sync_engine` (`terraform` | `v3`) to tell them apart. V3 jobs additionally
     * expose live `resource_progress[]`. V3 single-install and bulk-install child jobs
     * are polled here.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintJob.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintJob.Responses.$200>
  }
  ['/v2/blueprint-manifest/jobs/{job_id}:continue']: {
    /**
     * continueInstallationJob - continueInstallationJob
     * 
     * Resume an installation job that is paused at `status: "WAITING_USER_ACTION"` after
     * planning. Works for both Terraform and V3 jobs. Not needed for V3 installs created
     * with `auto_apply: true` (including all bulk-install child jobs), which apply
     * without pausing.
     * 
     * This call applies the plan. Callers acting for a user — AI agents in particular —
     * must show the user the job's `resource_progress[]` (`impact_on_install` and
     * `impact_on_install_reason`) and call it only once the user has approved.
     * 
     * Also resumes a V3 install paused at `status: "REAUTH_REQUIRED"`, where the
     * caller's credentials could not safely cover another run. The job keeps its
     * `job_id`, so resuming continues from the operation-log checkpoint rather than
     * re-applying completed work. The request's bearer token becomes the destination
     * credential; for a cross-org install whose SOURCE credential also expired, send a
     * freshly scoped source token as `source_auth_token` — the destination bearer is not
     * a valid substitute for it.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.ContinueInstallationJob.PathParameters> | null,
      data?: Paths.ContinueInstallationJob.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ContinueInstallationJob.Responses.$200>
  }
  ['/v2/blueprint-manifest/jobs/{job_id}:retry']: {
    /**
     * retryInstallationJob - retryInstallationJob
     * 
     * Retry a finished V3 installation job whose status is `FAILED` or
     * `PARTIAL_SUCCESS`. Starts a fresh install job (new `job_id`) with the same
     * source/destination and `auto_apply: true` — no `:continue` call is needed.
     * For an AI-agent caller the new job instead pauses at the plan
     * (`WAITING_USER_ACTION`) for the user to approve via `:continue`.
     * The plan phase re-resolves every resource: already-synced resources no-op,
     * so effectively only the failed resources are re-applied.
     * 
     * Must be called by a user of the destination org (where the job lives); the
     * caller's bearer token is used as the destination token. The plan reuses the
     * manifest persisted by the original install, but a cross-org job still reads
     * the source org (file contents, a merge job's live source), so a source-org token
     * (e.g. the pipeline token) is required as `source_auth_token` for a cross-org
     * retry: without it the request is rejected with 400, because the destination
     * bearer cannot read the source org. Marketplace-sourced jobs are exempt.
     * The original job's `options` (ignored resources, sync_notes) are
     * reused when present; older jobs without persisted options fall back to the
     * destination blueprint's `ignored_resource_addresses`.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RetryInstallationJob.PathParameters> | null,
      data?: Paths.RetryInstallationJob.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RetryInstallationJob.Responses.$202>
  }
  ['/v2/blueprint-manifest/jobs/{job_id}:cancel']: {
    /**
     * cancelBlueprintJob - cancelBlueprintJob
     * 
     * Cancel a blueprint job if it is still running.
     */
    'post'(
      parameters?: Parameters<Paths.CancelBlueprintJob.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CancelBlueprintJob.Responses.$200>
  }
  ['/v1/blueprints/{blueprint_id}/marketplace-listing']: {
    /**
     * createMarketplaceListing - createMarketplaceListing
     * 
     * Create a marketplace listing for a blueprint. Returns 409 if one already exists.
     */
    'post'(
      parameters?: Parameters<Paths.CreateMarketplaceListing.PathParameters> | null,
      data?: Paths.CreateMarketplaceListing.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateMarketplaceListing.Responses.$201>
    /**
     * getMarketplaceListing - getMarketplaceListing
     * 
     * Get marketplace listing for a blueprint including all versions
     */
    'get'(
      parameters?: Parameters<Paths.GetMarketplaceListing.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMarketplaceListing.Responses.$200>
  }
  ['/v1/marketplace-listings']: {
    /**
     * listMarketplaceListings - listMarketplaceListings
     * 
     * List all marketplace listings for the authenticated organization
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListMarketplaceListings.Responses.$200>
  }
  ['/v1/marketplace-listings/{listing_id}']: {
    /**
     * getMarketplaceListingById - getMarketplaceListingById
     * 
     * Get marketplace listing by listing ID including all versions
     */
    'get'(
      parameters?: Parameters<Paths.GetMarketplaceListingById.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMarketplaceListingById.Responses.$200>
    /**
     * updateMarketplaceListing - updateMarketplaceListing
     * 
     * Update listing-level fields
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateMarketplaceListing.PathParameters> | null,
      data?: Paths.UpdateMarketplaceListing.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateMarketplaceListing.Responses.$200>
    /**
     * deleteMarketplaceListing - deleteMarketplaceListing
     * 
     * Delete listing and all versions
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteMarketplaceListing.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteMarketplaceListing.Responses.$204>
  }
  ['/v1/marketplace-listings/{listing_id}/versions']: {
    /**
     * createMarketplaceListingVersion - createMarketplaceListingVersion
     * 
     * Create a draft version that ships a ready release tag of the listing's blueprint. `from_version_id` copies another version's tag and settings for a text-only change.
     */
    'post'(
      parameters?: Parameters<Paths.CreateMarketplaceListingVersion.PathParameters> | null,
      data?: Paths.CreateMarketplaceListingVersion.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateMarketplaceListingVersion.Responses.$201>
    /**
     * listMarketplaceListingVersions - listMarketplaceListingVersions
     * 
     * List all versions for a listing, newest first
     */
    'get'(
      parameters?: Parameters<Paths.ListMarketplaceListingVersions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListMarketplaceListingVersions.Responses.$200>
  }
  ['/v1/marketplace-listings/{listing_id}/versions/{version_id}']: {
    /**
     * updateMarketplaceListingVersion - updateMarketplaceListingVersion
     * 
     * Update updateNote, requiredFeatures, or recommendedApps on a draft version
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateMarketplaceListingVersion.PathParameters> | null,
      data?: Paths.UpdateMarketplaceListingVersion.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateMarketplaceListingVersion.Responses.$200>
  }
  ['/v1/marketplace-listings/{listing_id}/versions/{version_id}/publish']: {
    /**
     * publishMarketplaceListingVersion - publishMarketplaceListingVersion
     * 
     * Publish a draft version: pushes it to the Marketplace (Webflow) first, then makes it live, archives the previous
     * live version and marks its tag published. When the push fails nothing changes. In `draft` marketplace_mode
     * (draft mode: new items are created as drafts; existing items get staged changes; nothing is published).
     * 
     */
    'post'(
      parameters?: Parameters<Paths.PublishMarketplaceListingVersion.PathParameters> | null,
      data?: Paths.PublishMarketplaceListingVersion.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishMarketplaceListingVersion.Responses.$200>
  }
  ['/v1/marketplace-listings:webflow-options']: {
    /**
     * getMarketplaceListingWebflowOptions - getMarketplaceListingWebflowOptions
     * 
     * Pick lists (live Webflow items) for the Listing tab's reference fields, cached for 10 minutes
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMarketplaceListingWebflowOptions.Responses.$200>
  }
  ['/v1/marketplace-listings/{listing_id}/sync']: {
    /**
     * syncMarketplaceListing - syncMarketplaceListing
     * 
     * Re-push the live listing to Webflow, then store the push result
     */
    'post'(
      parameters?: Parameters<Paths.SyncMarketplaceListing.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SyncMarketplaceListing.Responses.$200>
  }
  ['/v1/marketplace-listings/{listing_id}/unpublish']: {
    /**
     * unpublishMarketplaceListing - unpublishMarketplaceListing
     * 
     * Takes the listing off the Marketplace: unpublishes its Webflow item first (skipped in `draft`
     * marketplace_mode, which never made it live), then archives the live version and sets the listing back to
     * `draft` with nothing live. When Webflow fails nothing changes. Installed orgs keep their installation; the
     * tag keeps `published_at`.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.UnpublishMarketplaceListing.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UnpublishMarketplaceListing.Responses.$200>
  }
  ['/v1/marketplace-listings/{listing_id}/publish-content']: {
    /**
     * publishMarketplaceListingContent - publishMarketplaceListingContent
     * 
     * Publishes the listing's edited text on the live version: same tag, same zip, same version number, no update
     * for installers. The text it replaces is kept in the version's `content_revisions`. Changed resources need a new
     * tag and a new version instead. The text is pushed to the Marketplace (Webflow) first; when that fails nothing
     * changes.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.PublishMarketplaceListingContent.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishMarketplaceListingContent.Responses.$200>
  }
  ['/v1/marketplace-listings/{listing_id}/restore-content']: {
    /**
     * restoreMarketplaceListingContent - restoreMarketplaceListingContent
     * 
     * Replaces the listing's text with the listing text a tag of its blueprint (a draft or a release) saved. Only
     * the listing's content fields change: no resources are touched, nothing is published or pushed to the
     * Marketplace.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RestoreMarketplaceListingContent.PathParameters> | null,
      data?: Paths.RestoreMarketplaceListingContent.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RestoreMarketplaceListingContent.Responses.$200>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/tags']: {
    /**
     * createBlueprintTag - createBlueprintTag
     * 
     * Tags the blueprint's current state as a release. The zip is built once in the background
     * (poll the tag until `status` is `ready`) and never changes afterwards. When it is ready, the
     * blueprint's `version` becomes the tag name.
     * 
     * With `kind: draft` it saves a checkpoint instead: the resources are captured in the background
     * into a manifest (no zip, no signing), or copied from the `from_tag_id` sync tag (ready at once).
     * A draft never expires, never changes the blueprint's `version`, cannot be published directly and
     * becomes the base of the blueprint's Marketplace listing (`base_tag_id`).
     * 
     * With `publish` a release is also published once it is ready: a listing version is created from it and
     * published like publishMarketplaceListingVersion; the outcome is the tag's `publish_result`.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CreateBlueprintTag.PathParameters> | null,
      data?: Paths.CreateBlueprintTag.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateBlueprintTag.Responses.$202>
    /**
     * listBlueprintTags - listBlueprintTags
     * 
     * Tags of the blueprint, newest first, with their Marketplace state and whether they are the listing's base
     */
    'get'(
      parameters?: Parameters<Paths.ListBlueprintTags.QueryParameters & Paths.ListBlueprintTags.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListBlueprintTags.Responses.$200>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/tags/{tag_id}']: {
    /**
     * getBlueprintTag - getBlueprintTag
     * 
     * A tag of the blueprint, with its build status, Marketplace state and whether it is the listing's base
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintTag.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintTag.Responses.$200>
    /**
     * deleteBlueprintTag - deleteBlueprintTag
     * 
     * Deletes a tag and its zip. Tags that were ever published to the Marketplace are kept. Deleting the
     * listing's base draft moves the base to the newest remaining draft, or clears it.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteBlueprintTag.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteBlueprintTag.Responses.$204>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/tags/{tag_id}/download']: {
    /**
     * downloadBlueprintTag - downloadBlueprintTag
     * 
     * Short-lived download URL for the tag's signed zip. For a sync tag the zip is built on the first download.
     */
    'get'(
      parameters?: Parameters<Paths.DownloadBlueprintTag.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DownloadBlueprintTag.Responses.$200>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/tags/{tag_id}/changes']: {
    /**
     * getBlueprintTagChanges - getBlueprintTagChanges
     * 
     * What changed in a tag's resources since another tag of the blueprint, payload by payload: resources
     * added, removed and changed (with the changed field paths), and the version bump the changes call for.
     * 
     * Payloads are compared the way installs compare them (timestamps, audit fields and per-type volatile
     * fields ignored), so a resource counts as changed only when installing it would change something.
     * 
     * Without `since_tag_id` the tag is compared with the live Marketplace version's tag, else with the
     * newest ready release (for a release tag: the newest lower release). To see what the blueprint's current
     * state would release, save a draft (createBlueprintTag `kind: draft`), compare the draft, then create the
     * release with `from_tag_id` set to that draft: it releases exactly the compared resources.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintTagChanges.QueryParameters & Paths.GetBlueprintTagChanges.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintTagChanges.Responses.$200>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}:publish']: {
    /**
     * publishBlueprintV3 - publishBlueprintV3
     * 
     * Starts an asynchronous V3 publication. The result is a signed, portable package; poll the existing blueprint job endpoint for completion.
     * 
     * By default this only builds the package and stores it privately for download. Creating or
     * overwriting the public marketplace listing is opt-in via `publish_to_marketplace`.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.PublishBlueprintV3.PathParameters> | null,
      data?: Paths.PublishBlueprintV3.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishBlueprintV3.Responses.$202>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/assistant/messages']: {
    /**
     * sendBlueprintAssistantMessage - sendBlueprintAssistantMessage
     * 
     * Sends a message to the blueprint assistant for a custom blueprint, starting a conversation when
     * `conversation_id` is omitted. The answer is produced asynchronously: poll
     * `getBlueprintAssistantConversation` until `status` is no longer `IN_PROGRESS`.
     * 
     * `proposal_update` records that the user applied or dismissed a proposal from an earlier answer.
     * The assistant never changes the blueprint itself; proposals are applied by the client through the
     * existing resource and publish endpoints. Available when `blueprint-ai-assistant` is on; publish proposals also need `blueprint-marketplace-publishing`.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.SendBlueprintAssistantMessage.PathParameters> | null,
      data?: Paths.SendBlueprintAssistantMessage.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SendBlueprintAssistantMessage.Responses.$200 | Paths.SendBlueprintAssistantMessage.Responses.$202>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/assistant/conversations']: {
    /**
     * listBlueprintAssistantConversations - listBlueprintAssistantConversations
     * 
     * The blueprint's blueprint assistant conversations in this organization, most recently updated first
     * (at most 20). Conversations expire 30 days after their last update.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListBlueprintAssistantConversations.QueryParameters & Paths.ListBlueprintAssistantConversations.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListBlueprintAssistantConversations.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/assistant/conversations/{conversation_id}']: {
    /**
     * getBlueprintAssistantConversation - getBlueprintAssistantConversation
     * 
     * A blueprint assistant conversation, including the answer in progress.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintAssistantConversation.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintAssistantConversation.Responses.$200>
  }
  ['/v2/blueprint-manifest/assistant/skills']: {
    /**
     * listBlueprintAssistantSkills - listBlueprintAssistantSkills
     * 
     * The organization's blueprint assistant skills, the skills epilot ships (`defaults`; an organization
     * skill with the same name replaces one), and the upload limits. Available when `blueprint-ai-assistant` is on.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListBlueprintAssistantSkills.Responses.$200>
    /**
     * uploadBlueprintAssistantSkill - uploadBlueprintAssistantSkill
     * 
     * Uploads a skill for the organization's blueprint assistant, replacing the skill of the same name.
     * The file is a `SKILL.md` or a zip with `SKILL.md` and `references/*.md` (the format claude.ai exports;
     * a single top-level folder is stripped). `SKILL.md` starts with YAML front matter with `name` and
     * `description`. Other files (scripts, assets) are ignored and listed in `ignored`. A new skill is enabled
     * while the organization has fewer than the enabled limit.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.UploadBlueprintAssistantSkill.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UploadBlueprintAssistantSkill.Responses.$200>
  }
  ['/v2/blueprint-manifest/assistant/skills/{skill_name}']: {
    /**
     * getBlueprintAssistantSkill - getBlueprintAssistantSkill
     * 
     * A skill of the organization with the text of its files.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintAssistantSkill.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintAssistantSkill.Responses.$200>
    /**
     * updateBlueprintAssistantSkill - updateBlueprintAssistantSkill
     * 
     * Enables or disables a skill. Conversations keep the skills they started with.
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateBlueprintAssistantSkill.PathParameters> | null,
      data?: Paths.UpdateBlueprintAssistantSkill.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateBlueprintAssistantSkill.Responses.$200>
    /**
     * deleteBlueprintAssistantSkill - deleteBlueprintAssistantSkill
     * 
     * Deletes a skill. Running conversations that offered it answer that it was removed.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteBlueprintAssistantSkill.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteBlueprintAssistantSkill.Responses.$200>
  }
  ['/v3/blueprint-manifest/blueprints:pre-install']: {
    /**
     * preInstallBlueprintV3 - preInstallBlueprintV3
     * 
     * Validates a signed V3 package and returns the destination-specific resource plan used by the install UI.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.PreInstallBlueprintV3.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PreInstallBlueprintV3.Responses.$200>
  }
  ['/v3/blueprint-manifest/merge-plans/{merge_plan_id}']: {
    /**
     * getBlueprintMergePlan - getBlueprintMergePlan
     * 
     * Summary of an update merge plan, with counts, warnings and the revision to send back.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintMergePlan.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintMergePlan.Responses.$200>
  }
  ['/v3/blueprint-manifest/merge-plans/{merge_plan_id}/resources']: {
    /**
     * listBlueprintMergePlanResources - listBlueprintMergePlanResources
     * 
     * Journeys of the plan, one page at a time. A cursor is valid only for the revision it was issued for.
     */
    'get'(
      parameters?: Parameters<Paths.ListBlueprintMergePlanResources.QueryParameters & Paths.ListBlueprintMergePlanResources.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListBlueprintMergePlanResources.Responses.$200>
  }
  ['/v3/blueprint-manifest/merge-plans/{merge_plan_id}/resources/{resource_key}']: {
    /**
     * getBlueprintMergePlanResource - getBlueprintMergePlanResource
     * 
     * One journey of the plan with its decision groups and warnings.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintMergePlanResource.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintMergePlanResource.Responses.$200>
  }
  ['/v3/blueprint-manifest/merge-plans/{merge_plan_id}/resolutions']: {
    /**
     * updateBlueprintMergePlanResolutions - updateBlueprintMergePlanResolutions
     * 
     * Saves choices for decision groups. Each submitted choice replaces the saved choice of the same group. Allowed while the plan waits for review.
     */
    'put'(
      parameters?: Parameters<Paths.UpdateBlueprintMergePlanResolutions.PathParameters> | null,
      data?: Paths.UpdateBlueprintMergePlanResolutions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateBlueprintMergePlanResolutions.Responses.$200>
  }
  ['/v3/blueprint-manifest/merge-plans/{merge_plan_id}:discard']: {
    /**
     * discardBlueprintMergePlan - discardBlueprintMergePlan
     * 
     * Discards a plan waiting for review and ends its job. Nothing is written.
     */
    'post'(
      parameters?: Parameters<Paths.DiscardBlueprintMergePlan.PathParameters> | null,
      data?: Paths.DiscardBlueprintMergePlan.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DiscardBlueprintMergePlan.Responses.$200>
  }
  ['/v3/blueprint-manifest/merge-plans/{merge_plan_id}:replan']: {
    /**
     * replanBlueprintMergePlan - replanBlueprintMergePlan
     * 
     * Starts a new update job whose plan is prefilled with this plan's saved choices. A plan still waiting for review, or expired, becomes `superseded`.
     */
    'post'(
      parameters?: Parameters<Paths.ReplanBlueprintMergePlan.PathParameters> | null,
      data?: Paths.ReplanBlueprintMergePlan.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ReplanBlueprintMergePlan.Responses.$202>
  }
  ['/v3/blueprint-manifest/merge-plans/{merge_plan_id}:apply']: {
    /**
     * applyBlueprintMergePlan - applyBlueprintMergePlan
     * 
     * Approves the plan at `expected_plan_revision` with its current choices and resumes the parked update job with the caller's token. Only a `ready` plan whose job waits for this review can be applied. Replaying the same `idempotency_key` returns the approved plan without applying it twice.
     */
    'post'(
      parameters?: Parameters<Paths.ApplyBlueprintMergePlan.PathParameters> | null,
      data?: Paths.ApplyBlueprintMergePlan.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ApplyBlueprintMergePlan.Responses.$202>
  }
  ['/v3/blueprint-manifest/merge-plans/{merge_plan_id}:preview-revert']: {
    /**
     * previewBlueprintMergeRevert - previewBlueprintMergeRevert
     * 
     * Lists what the update wrote, from its own journal, and what reverting each resource would do. Resources changed since the update need an explicit choice (`requires_choice`); `not_restorable` ones can only be kept. The preview is immutable: a new call returns a new `revert_preview_id`. Only an `applied` or `partially_applied` plan inside its revert window has a preview, and only while no later update owns any of its resources.
     */
    'post'(
      parameters?: Parameters<Paths.PreviewBlueprintMergeRevert.PathParameters> | null,
      data?: Paths.PreviewBlueprintMergeRevert.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PreviewBlueprintMergeRevert.Responses.$200>
  }
  ['/v3/blueprint-manifest/merge-plans/{merge_plan_id}:revert']: {
    /**
     * applyBlueprintMergeRevert - applyBlueprintMergeRevert
     * 
     * Reverts the update as the preview describes it, with an explicit `action` for every preview entry. Starts a `restore` job and moves the plan to `reverting`; the job ends it `reverted`, or `revert_partial` when a resource changed meanwhile or failed. Replaying the same `idempotency_key` returns the same job.
     */
    'post'(
      parameters?: Parameters<Paths.ApplyBlueprintMergeRevert.PathParameters> | null,
      data?: Paths.ApplyBlueprintMergeRevert.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ApplyBlueprintMergeRevert.Responses.$202>
  }
  ['/v3/blueprint-manifest/blueprint:install']: {
    /**
     * installBlueprintV3 - installBlueprintV3
     * 
     * Install a blueprint into a single destination org using the V3 engine (direct API
     * calls, no Terraform). Creates resources in topological order with global ID
     * replacement and supports checkpoint-based resume on failure.
     * 
     * **Lifecycle (how to drive an install to completion):**
     * 1. `POST /v3/blueprint-manifest/blueprint:install` returns `{ job_id }` (202).
     * 2. Poll the job with `GET /v2/blueprint-manifest/jobs/{job_id}` — V3 jobs are
     *    served by the same v2 jobs endpoints as Terraform jobs and are identified by
     *    `sync_engine: "v3"`. Watch `status` and `resource_progress[]`.
     * 3. If `auto_apply` is `false` (default), the job pauses at
     *    `status: "WAITING_USER_ACTION"` after planning. Review the plan before resuming:
     *    each `resource_progress[]` entry carries `impact_on_install` (`create`, `update`,
     *    `no-op`, `error`) and, where relevant, `impact_on_install_reason`. Resume it with
     *    `POST /v2/blueprint-manifest/jobs/{job_id}:continue` once the plan is approved.
     * 4. If `auto_apply` is `true`, the engine applies automatically after plan +
     *    snapshot — no `:continue` call is needed. This is what the bulk-install worker
     *    uses; to install into many orgs at once prefer `POST .../bulk-installs`.
     * 
     * **AI agents** (tokens such as "Connect ChatGPT to epilot") cannot use
     * `auto_apply` (403). Install without it, show the user the plan, and call
     * `:continue` only after the user approves it. Agent tokens are scoped to
     * their own organization, so a `source_org_id` other than the token's org is
     * rejected with 403; run cross-org deploys from the epilot portal.
     * 
     * **The plan fails instead of pausing** (`status: "FAILED"`, error code
     * `missing_required_reference`) when a resource references something that is
     * neither in the blueprint nor in the destination org and the destination API
     * would reject it — for example a workflow whose automation tasks point at
     * automations the package does not contain. Fix it in the source blueprint: add
     * the missing resources (refreshing the blueprint picks up dependencies) and
     * publish again. Keep resources in the blueprint even when they already exist in
     * the destination; an existing resource is matched and updated, not duplicated,
     * and removing it leaves everything that references it pointing at an id the
     * destination does not have. Alternatively pass the blocked addresses in
     * `options.resources_to_ignore` to install the rest.
     * 
     * For cross-org installs, pass `destination_auth_token` (the destination org's
     * token); reads use the caller's bearer token, writes use that token.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.InstallBlueprintV3.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.InstallBlueprintV3.Responses.$202>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/deployments/{job_id}:restore']: {
    /**
     * restoreBlueprintDeploymentV3 - restoreBlueprintDeploymentV3
     * 
     * Roll a deployment back to its pre-install state. Two phases:
     * 
     *   1. Upsert — re-applies the captured payloads via snapshot-api's
     *      `:restore` (server-side; runs config-engine.apply with captured
     *      target ids pre-seeded). Skipped for pure-create deployments
     *      whose snapshot was empty.
     *   2. Delete sweep — for lineage rows of this blueprint instance not
     *      present in the snapshot's captured set, deletes the live
     *      resource via the type's adapter. Co-ownership / drift /
     *      no-delete-capability skip the entry with the corresponding
     *      reason.
     * 
     * Resolves `(blueprint_id, job_id)` to the entry in
     * `Blueprint.deployments[]` and reads its `snapshot_id` and
     * `destination_blueprint_id` — the caller never needs to handle
     * snapshot ids directly.
     * 
     * Async — returns 202 with a job id. Poll the job to track progress.
     * The restore holds its own per-instance lock (`active_restore_job_id`),
     * separate from `installation_status`. Starting a restore is rejected with
     * 409 when another restore already holds that lock, or when an install is
     * running (`installation_status === 'IN_PROGRESS'`). Keeping the two locks
     * distinct keeps installs and reverts decoupled: an in-flight or failed
     * restore never overwrites `installation_status`, which keeps reflecting
     * the actual install outcome (and drives the install badge in the
     * Blueprints overview) throughout the revert.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RestoreBlueprintDeploymentV3.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RestoreBlueprintDeploymentV3.Responses.$202>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/deployments/{job_id}/restore-preview']: {
    /**
     * getRestorePreview - getRestorePreview
     * 
     * Computes what would happen if the user triggered a restore on this
     * deployment, without performing any writes. The forecast uses the
     * snapshot's captured resources (when present) plus the current lineage
     * state plus per-adapter gates (co-ownership, no-delete-capability,
     * heuristic-match, drift when wired).
     * 
     * Idempotent and side-effect free. Safe to call repeatedly. The result
     * may shift between calls if operators edit destination resources or
     * another blueprint adopts a shared resource in the meantime.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetRestorePreview.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetRestorePreview.Responses.$200>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/deployments/{job_id}:restore-preview']: {
    /**
     * triggerRestorePreview - triggerRestorePreview
     * 
     * Starts computing the same forecast as `getRestorePreview` in the
     * background. Large deployments take longer than the API Gateway
     * timeout to forecast inline, so clients should prefer this endpoint.
     * 
     * Async: returns 202 immediately with a `running` report. Poll the
     * `Location` URL until `status` is `completed` or `failed`. Never
     * mutates any resource.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.TriggerRestorePreview.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.TriggerRestorePreview.Responses.$202>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/deployments/{job_id}/restore-preview/{preview_id}']: {
    /**
     * getRestorePreviewReport - getRestorePreviewReport
     * 
     * Returns a restore preview started by `triggerRestorePreview`. The
     * `outcome` is present once `status` is `completed`. A preview whose
     * worker stopped without reporting is returned as `failed`.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetRestorePreviewReport.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetRestorePreviewReport.Responses.$200>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/deployments/{job_id}:health-check']: {
    /**
     * triggerDeploymentHealthCheckV3 - triggerDeploymentHealthCheckV3
     * 
     * Starts a read-only health scan of the resources this deployment's
     * blueprint instance tracks in the destination org (see
     * docs/rfcs/RFC-org-health-check.md, Phase 0). Checks:
     * 
     *   - live readability — every lineage-tracked resource is read back
     *     via its adapter; tracked-but-unreadable resources are flagged.
     *   - referential integrity — destination payloads containing
     *     unreplaced source-org ids, or references to tracked resources
     *     that are not readable.
     *   - install completeness — install operations whose final attempt
     *     ended `failed` or `skipped`, with their rejection reasons.
     * 
     * Async — returns 202 immediately with a `running` report stub. Poll
     * the health-report endpoint until `status` is `completed` or
     * `failed`. Never mutates any resource.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.TriggerDeploymentHealthCheckV3.PathParameters> | null,
      data?: Paths.TriggerDeploymentHealthCheckV3.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.TriggerDeploymentHealthCheckV3.Responses.$202>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/deployments/{job_id}/health-report']: {
    /**
     * getDeploymentHealthReportV3 - getDeploymentHealthReportV3
     * 
     * Returns the most recent health report produced for this deployment
     * by the `:health-check` endpoint. Idempotent and side-effect free.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetDeploymentHealthReportV3.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetDeploymentHealthReportV3.Responses.$200>
  }
  ['/v3/blueprint-manifest/blueprints/{blueprint_id}/lineage']: {
    /**
     * getBlueprintLineageV3 - getBlueprintLineageV3
     * 
     * Returns the lineage registry entries for a blueprint's resources in the current org.
     * Shows the mapping between source lineage IDs and target resource IDs.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintLineageV3.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintLineageV3.Responses.$200>
  }
  ['/v3/blueprint-manifest/bulk-installs']: {
    /**
     * createBulkInstallV3 - createBulkInstallV3
     * 
     * Install one source blueprint into many destination organizations in a single
     * request. The server schedules child V3 installs with `auto_apply=true` and caps
     * active installs at `max_concurrency`. Not available to AI-agent callers (403),
     * since no child install pauses for the user to approve its plan. Per-target failures are isolated and
     * retryable; they do not stop the remaining targets.
     * 
     * Each target carries its own write-only `destination_auth_token` (org-scoped).
     * Tokens are passed to the worker via Step Functions input only — they are never
     * persisted in DynamoDB nor returned by any endpoint.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateBulkInstallV3.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateBulkInstallV3.Responses.$202>
  }
  ['/v3/blueprint-manifest/bulk-installs/{bulk_job_id}']: {
    /**
     * getBulkInstallV3 - getBulkInstallV3
     * 
     * Returns the bulk install parent with aggregate status and counts. Scoped by the
     * caller org as `source_org_id`. Target rows are not included — use the targets
     * endpoint to page through them.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetBulkInstallV3.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBulkInstallV3.Responses.$200>
  }
  ['/v3/blueprint-manifest/bulk-installs/{bulk_job_id}/targets']: {
    /**
     * listBulkInstallTargetsV3 - listBulkInstallTargetsV3
     * 
     * Pages through the bulk install's target rows. Each row hydrates its latest child
     * install job (`job_ids.at(-1)`) with the standard V3 job shape (`events[]`,
     * `resource_progress[]`) so callers can inspect per-resource progress and errors.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListBulkInstallTargetsV3.QueryParameters & Paths.ListBulkInstallTargetsV3.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListBulkInstallTargetsV3.Responses.$200>
  }
  ['/v3/blueprint-manifest/bulk-installs/{bulk_job_id}/targets/{destination_org_id}:retry']: {
    /**
     * retryBulkInstallTargetV3 - retryBulkInstallTargetV3
     * 
     * Retries a single failed target. Allowed only for `FAILED` and `PARTIAL_SUCCESS`
     * targets. Starts a new child install with `auto_apply=true`, appends its job id to
     * `job_ids`, and reuses the same target row. Only the destination auth token may be
     * supplied for the new attempt; source/destination identifiers are immutable.
     * Not available to AI-agent callers (403).
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RetryBulkInstallTargetV3.PathParameters> | null,
      data?: Paths.RetryBulkInstallTargetV3.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RetryBulkInstallTargetV3.Responses.$200>
  }
  ['/v1/blueprint-manifest/uniqueness-criteria']: {
    /**
     * listUniquenessCriteria - listUniquenessCriteria
     * 
     * List all custom uniqueness criteria configured for the caller's organization.
     * These overrides are applied during install (V2 and V3) when matching incoming
     * resources against existing ones in the destination org, replacing the default
     * per-resource-type field set with the caller's chosen fields (AND-combined).
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListUniquenessCriteria.Responses.$200>
  }
  ['/v1/blueprint-manifest/uniqueness-criteria/{resource_type}']: {
    /**
     * getUniquenessCriteria - getUniquenessCriteria
     * 
     * Get the configured uniqueness criteria for a specific resource type, if any.
     */
    'get'(
      parameters?: Parameters<Paths.V1BlueprintManifestUniquenessCriteria$ResourceType.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUniquenessCriteria.Responses.$200>
    /**
     * putUniquenessCriteria - putUniquenessCriteria
     * 
     * Set or replace the uniqueness criteria for a resource type. The provided fields
     * must be valid attributes on the resource's schema (the UI typically loads the
     * schema to populate options). All listed fields are AND-combined during matching.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.V1BlueprintManifestUniquenessCriteria$ResourceType.PathParameters> | null,
      data?: Paths.PutUniquenessCriteria.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PutUniquenessCriteria.Responses.$200>
    /**
     * deleteUniquenessCriteria - deleteUniquenessCriteria
     * 
     * Remove the custom criteria for a resource type, reverting to the default fields.
     */
    'delete'(
      parameters?: Parameters<Paths.V1BlueprintManifestUniquenessCriteria$ResourceType.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteUniquenessCriteria.Responses.$204>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-cases:batchDelete']: {
    /**
     * batchDeleteBlueprintTestCases - batchDeleteBlueprintTestCases
     * 
     * Delete up to 100 test cases of the blueprint in one request. Each case is deleted exactly like deleteBlueprintTestCase (own revision check, never all-or-nothing across cases); every requested id is returned in exactly one of deleted, conflicts or not_found. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.BatchDeleteBlueprintTestCases.PathParameters> | null,
      data?: Paths.BatchDeleteBlueprintTestCases.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.BatchDeleteBlueprintTestCases.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-cases/{test_case_id}/duplicate']: {
    /**
     * duplicateBlueprintTestCase - duplicateBlueprintTestCase
     * 
     * Copy a v2 test case of the blueprint into a new test case that keeps the source's clauses. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.DuplicateBlueprintTestCase.PathParameters> | null,
      data?: Paths.DuplicateBlueprintTestCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DuplicateBlueprintTestCase.Responses.$201>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-cases/{test_case_id}/source-operations/{run_id}']: {
    /**
     * getSourceTestOperation - getSourceTestOperation
     * 
     * Read a source-only generation or manual run. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'get'(
      parameters?: Parameters<Paths.GetSourceTestOperation.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetSourceTestOperation.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-cases/{test_case_id}/source-confirmed-runs']: {
    /**
     * createSourceConfirmedRun - createSourceConfirmedRun
     * 
     * Evaluate previously confirmed checks against the source Blueprint only. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'post'(
      parameters?: Parameters<Paths.CreateSourceConfirmedRun.PathParameters> | null,
      data?: Paths.CreateSourceConfirmedRun.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateSourceConfirmedRun.Responses.$202>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-cases/{test_case_id}/runs']: {
    /**
     * createBlueprintTestRun - createBlueprintTestRun
     * 
     * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'post'(
      parameters?: Parameters<Paths.CreateBlueprintTestRun.PathParameters> | null,
      data?: Paths.CreateBlueprintTestRun.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateBlueprintTestRun.Responses.$202>
    /**
     * listBlueprintTestRuns - listBlueprintTestRuns
     * 
     * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'get'(
      parameters?: Parameters<Paths.ListBlueprintTestRuns.QueryParameters & Paths.ListBlueprintTestRuns.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListBlueprintTestRuns.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-cases/{test_case_id}/runs/{run_id}']: {
    /**
     * getBlueprintTestRun - getBlueprintTestRun
     * 
     * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintTestRun.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintTestRun.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite']: {
    /**
     * getBlueprintTestSuite - getBlueprintTestSuite
     * 
     * The v2 test cases of the blueprint with their current latest suite result (stale results never count as passed) and a summary over all cases. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintTestSuite.QueryParameters & Paths.GetBlueprintTestSuite.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintTestSuite.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/runs']: {
    /**
     * createBlueprintTestSuiteRun - createBlueprintTestSuiteRun
     * 
     * Run every v2 test case of the blueprint against one configuration snapshot. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CreateBlueprintTestSuiteRun.PathParameters> | null,
      data?: Paths.CreateBlueprintTestSuiteRun.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateBlueprintTestSuiteRun.Responses.$202>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/runs/{run_id}']: {
    /**
     * getBlueprintTestSuiteRun - getBlueprintTestSuiteRun
     * 
     * Read a suite run. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintTestSuiteRun.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintTestSuiteRun.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/suggestions']: {
    /**
     * createBlueprintGraphSuggestions - createBlueprintGraphSuggestions
     * 
     * Generate engine-verified test suggestions from the blueprint configuration graph. Without `resource_ids` the generation covers every subject of the blueprint. With `resource_ids` it is focused: only subjects (journeys, automations, workflows, flow templates, products) that are one of the selected resources, or are linked to a selected resource by one graph edge in either direction (e.g. the automation that sends a selected email template), are generated for; per-type subjects are skipped. When none of the selected ids is a resource of the blueprint the request is refused with 400 `no_subjects_in_focus`; when the configuration graph has no subject in focus the generation fails with error code `no_subjects_in_focus` (not retriable), or, for a Luna flow-mode generation, the request is refused with 400 `no_subjects_in_focus`. A focused flow-mode generation skips the flow-grouping session: the subjects in focus form its flows (chunks of at most 12 subjects), and only they are listed, checked, submitted and reported as incomplete. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CreateBlueprintGraphSuggestions.PathParameters> | null,
      data?: Paths.CreateBlueprintGraphSuggestions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateBlueprintGraphSuggestions.Responses.$202>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/suggestions/{generation_id}']: {
    /**
     * getBlueprintGraphSuggestions - getBlueprintGraphSuggestions
     * 
     * Read a graph suggestion generation and a page of its suggestions. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintGraphSuggestions.QueryParameters & Paths.GetBlueprintGraphSuggestions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintGraphSuggestions.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/suggestions/{generation_id}/accept']: {
    /**
     * acceptBlueprintGraphSuggestions - acceptBlueprintGraphSuggestions
     * 
     * Accept suggestions as v2 test cases. Idempotent per suggestion id. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.AcceptBlueprintGraphSuggestions.PathParameters> | null,
      data?: Paths.AcceptBlueprintGraphSuggestions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AcceptBlueprintGraphSuggestions.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/suggestions/{generation_id}/cancel']: {
    /**
     * cancelBlueprintGraphSuggestions - cancelBlueprintGraphSuggestions
     * 
     * Stop a pending or running graph suggestion generation; it ends failed with error code cancelled and frees the generation lock. An ended generation is returned unchanged. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CancelBlueprintGraphSuggestions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CancelBlueprintGraphSuggestions.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite:migrate-v1']: {
    /**
     * migrateBlueprintV1TestCases - migrateBlueprintV1TestCases
     * 
     * Migrate v1 test cases to v2 clauses; cases that cannot be mapped are flagged needs_reinterpretation. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.MigrateBlueprintV1TestCases.PathParameters> | null,
      data?: Paths.MigrateBlueprintV1TestCases.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MigrateBlueprintV1TestCases.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/interpretations']: {
    /**
     * createBlueprintTestInterpretation - createBlueprintTestInterpretation
     * 
     * Start interpreting an author's plain-language test against the blueprint configuration. With test_case_id the result rewrites that case. One active interpretation per author and blueprint. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CreateBlueprintTestInterpretation.PathParameters> | null,
      data?: Paths.CreateBlueprintTestInterpretation.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateBlueprintTestInterpretation.Responses.$202>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/interpretations/{interpretation_id}']: {
    /**
     * getBlueprintTestInterpretation - getBlueprintTestInterpretation
     * 
     * Read the caller's own text interpretation. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetBlueprintTestInterpretation.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetBlueprintTestInterpretation.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/interpretations/{interpretation_id}/confirm']: {
    /**
     * confirmBlueprintTestInterpretationV2 - confirmBlueprintTestInterpretationV2
     * 
     * Save the author's confirmed selection of a completed interpretation as a v2 test case (201), or as a new revision of the case it rewrites (200, needs expected_revision). Ambiguous parts need a chosen candidate, unsupported parts must be omitted; only engine-verified clauses are saved. An interpretation is confirmed at most once. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.ConfirmBlueprintTestInterpretationV2.PathParameters> | null,
      data?: Paths.ConfirmBlueprintTestInterpretationV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ConfirmBlueprintTestInterpretationV2.Responses.$200 | Paths.ConfirmBlueprintTestInterpretationV2.Responses.$201>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/suggestions/{generation_id}/graph-query']: {
    /**
     * queryBlueprintSuggestionGraph - queryBlueprintSuggestionGraph
     * 
     * Read-only graph query for the Luna suggestions agent of a running Luna generation (list_subjects or one of the graph tools). Only a Luna agent token acting for the user who started the generation is accepted. `list_subjects` takes `{ cursor? }` and returns one page `{ subjects, next_cursor?, total, unreadable, unreadable_total }`: pass `next_cursor` back until it is absent to read every subject (pages are sized to the tool result cap; no subject is ever cut). `unreadable` lists up to 20 resources the capture could not read (type, id, reason code), `unreadable_total` counts them all: when it is not 0 the blueprint picture is incomplete. A focused generation (`resource_ids`) lists only its subjects in focus; when there is none, the generation fails as `no_subjects_in_focus` and the tool answers `{ ok: false, error: 'no_subjects_in_focus' }`. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.QueryBlueprintSuggestionGraph.PathParameters> | null,
      data?: Paths.QueryBlueprintSuggestionGraph.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.QueryBlueprintSuggestionGraph.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/suggestions/{generation_id}/check']: {
    /**
     * checkBlueprintTestSuggestion - checkBlueprintTestSuggestion
     * 
     * Checks one draft suggestion with the engine for a running Luna generation (offered, failed, excluded or invalid) without storing anything. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CheckBlueprintTestSuggestion.PathParameters> | null,
      data?: Paths.CheckBlueprintTestSuggestion.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CheckBlueprintTestSuggestion.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/suggestions/{generation_id}/submissions']: {
    /**
     * submitBlueprintTestSuggestions - submitBlueprintTestSuggestions
     * 
     * Final submission of the Luna suggestions agent. Verifies every draft, stores suggestions and problems and completes the generation. Only once per running Luna generation; while a submission is being saved every Luna endpoint of the generation answers 409 generation_submitting. Name every subject from list_subjects: a subject with an empty `suggestions` array counts as covered, every subject not named is stored as incomplete. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.SubmitBlueprintTestSuggestions.PathParameters> | null,
      data?: Paths.SubmitBlueprintTestSuggestions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SubmitBlueprintTestSuggestions.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/suggestions/{generation_id}/flow-plan']: {
    /**
     * submitBlueprintTestFlowPlan - submitBlueprintTestFlowPlan
     * 
     * The flow plan of a flow-mode Luna generation: groups the blueprint's subjects into business flows. Only the generation's plan session may submit it, once, while the generation is planning (otherwise 409 plan_not_running). A plan that does not pass validation is still accepted and the candidate flows are used instead (`used: fallback`). Afterwards one Luna session per flow writes that flow's tests. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.SubmitBlueprintTestFlowPlan.PathParameters> | null,
      data?: Paths.SubmitBlueprintTestFlowPlan.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SubmitBlueprintTestFlowPlan.Responses.$200>
  }
  ['/v2/blueprint-manifest/blueprints/{blueprint_id}/test-suite/suggestions/parts/{part_key}/submissions']: {
    /**
     * submitBlueprintTestSuggestionPart - submitBlueprintTestSuggestionPart
     * 
     * Submission of one flow (part) of a flow-mode Luna generation, by that part's own session. Name the part's subjects (from list_subjects) with their suggestions; a subject outside the part is refused (400). Stored once: a second submit gets 409 part_submitted. Drafts are verified when every part has finished. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.SubmitBlueprintTestSuggestionPart.PathParameters> | null,
      data?: Paths.SubmitBlueprintTestSuggestionPart.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SubmitBlueprintTestSuggestionPart.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-cases']: {
    /**
     * listUseCaseTestCases - listUseCaseTestCases
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.ListUseCaseTestCases.QueryParameters & Paths.ListUseCaseTestCases.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListUseCaseTestCases.Responses.$200>
    /**
     * createUseCaseTestCase - createUseCaseTestCase
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CreateUseCaseTestCase.PathParameters> | null,
      data?: Paths.CreateUseCaseTestCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateUseCaseTestCase.Responses.$201>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-cases/{test_case_id}']: {
    /**
     * getUseCaseTestCase - getUseCaseTestCase
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetUseCaseTestCase.QueryParameters & Paths.GetUseCaseTestCase.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUseCaseTestCase.Responses.$200>
    /**
     * updateUseCaseTestCase - updateUseCaseTestCase
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'put'(
      parameters?: Parameters<Paths.UpdateUseCaseTestCase.PathParameters> | null,
      data?: Paths.UpdateUseCaseTestCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateUseCaseTestCase.Responses.$200>
    /**
     * deleteUseCaseTestCase - deleteUseCaseTestCase
     * 
     * Author versioned plain-language expectations. Requires the blueprint-test-cases organization feature flag.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteUseCaseTestCase.QueryParameters & Paths.DeleteUseCaseTestCase.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteUseCaseTestCase.Responses.$204>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-cases:batchDelete']: {
    /**
     * batchDeleteUseCaseTestCases - batchDeleteUseCaseTestCases
     * 
     * Delete up to 100 test cases of the blueprint in one request. Each case is deleted exactly like deleteBlueprintTestCase (own revision check, never all-or-nothing across cases); every requested id is returned in exactly one of deleted, conflicts or not_found. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.BatchDeleteUseCaseTestCases.PathParameters> | null,
      data?: Paths.BatchDeleteUseCaseTestCases.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.BatchDeleteUseCaseTestCases.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-cases/{test_case_id}/duplicate']: {
    /**
     * duplicateUseCaseTestCase - duplicateUseCaseTestCase
     * 
     * Copy a v2 test case of the blueprint into a new test case that keeps the source's clauses. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.DuplicateUseCaseTestCase.PathParameters> | null,
      data?: Paths.DuplicateUseCaseTestCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DuplicateUseCaseTestCase.Responses.$201>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-cases/{test_case_id}/source-operations/{run_id}']: {
    /**
     * getSourceTestOperationForUseCase - getSourceTestOperationForUseCase
     * 
     * Read a source-only generation or manual run. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'get'(
      parameters?: Parameters<Paths.GetSourceTestOperationForUseCase.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetSourceTestOperationForUseCase.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-cases/{test_case_id}/source-confirmed-runs']: {
    /**
     * createSourceConfirmedRunForUseCase - createSourceConfirmedRunForUseCase
     * 
     * Evaluate previously confirmed checks against the source Blueprint only. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'post'(
      parameters?: Parameters<Paths.CreateSourceConfirmedRunForUseCase.PathParameters> | null,
      data?: Paths.CreateSourceConfirmedRunForUseCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateSourceConfirmedRunForUseCase.Responses.$202>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-cases/{test_case_id}/runs']: {
    /**
     * createUseCaseTestRun - createUseCaseTestRun
     * 
     * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'post'(
      parameters?: Parameters<Paths.CreateUseCaseTestRun.PathParameters> | null,
      data?: Paths.CreateUseCaseTestRun.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateUseCaseTestRun.Responses.$202>
    /**
     * listUseCaseTestRuns - listUseCaseTestRuns
     * 
     * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'get'(
      parameters?: Parameters<Paths.ListUseCaseTestRuns.QueryParameters & Paths.ListUseCaseTestRuns.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListUseCaseTestRuns.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-cases/{test_case_id}/runs/{run_id}']: {
    /**
     * getUseCaseTestRun - getUseCaseTestRun
     * 
     * Run read-only configuration acceptance checks or review their interpretation. Requires the blueprint-test-cases organization feature flag and the original caller's organization.
     */
    'get'(
      parameters?: Parameters<Paths.GetUseCaseTestRun.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUseCaseTestRun.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite']: {
    /**
     * getUseCaseTestSuite - getUseCaseTestSuite
     * 
     * The v2 test cases of the blueprint with their current latest suite result (stale results never count as passed) and a summary over all cases. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetUseCaseTestSuite.QueryParameters & Paths.GetUseCaseTestSuite.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUseCaseTestSuite.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/runs']: {
    /**
     * createUseCaseTestSuiteRun - createUseCaseTestSuiteRun
     * 
     * Run every v2 test case of the blueprint against one configuration snapshot. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CreateUseCaseTestSuiteRun.PathParameters> | null,
      data?: Paths.CreateUseCaseTestSuiteRun.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateUseCaseTestSuiteRun.Responses.$202>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/runs/{run_id}']: {
    /**
     * getUseCaseTestSuiteRun - getUseCaseTestSuiteRun
     * 
     * Read a suite run. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetUseCaseTestSuiteRun.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUseCaseTestSuiteRun.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/suggestions']: {
    /**
     * createUseCaseGraphSuggestions - createUseCaseGraphSuggestions
     * 
     * Generate engine-verified test suggestions from the blueprint configuration graph. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CreateUseCaseGraphSuggestions.PathParameters> | null,
      data?: Paths.CreateUseCaseGraphSuggestions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateUseCaseGraphSuggestions.Responses.$202>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/suggestions/{generation_id}']: {
    /**
     * getUseCaseGraphSuggestions - getUseCaseGraphSuggestions
     * 
     * Read a graph suggestion generation and a page of its suggestions. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetUseCaseGraphSuggestions.QueryParameters & Paths.GetUseCaseGraphSuggestions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUseCaseGraphSuggestions.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/suggestions/{generation_id}/accept']: {
    /**
     * acceptUseCaseGraphSuggestions - acceptUseCaseGraphSuggestions
     * 
     * Accept suggestions as v2 test cases. Idempotent per suggestion id. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.AcceptUseCaseGraphSuggestions.PathParameters> | null,
      data?: Paths.AcceptUseCaseGraphSuggestions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AcceptUseCaseGraphSuggestions.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/suggestions/{generation_id}/cancel']: {
    /**
     * cancelUseCaseGraphSuggestions - cancelUseCaseGraphSuggestions
     * 
     * Stop a pending or running graph suggestion generation; it ends failed with error code cancelled and frees the generation lock. An ended generation is returned unchanged. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CancelUseCaseGraphSuggestions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CancelUseCaseGraphSuggestions.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/interpretations']: {
    /**
     * createUseCaseTestInterpretation - createUseCaseTestInterpretation
     * 
     * Start interpreting an author's plain-language test against the blueprint configuration. With test_case_id the result rewrites that case. One active interpretation per author and blueprint. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CreateUseCaseTestInterpretation.PathParameters> | null,
      data?: Paths.CreateUseCaseTestInterpretation.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateUseCaseTestInterpretation.Responses.$202>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/interpretations/{interpretation_id}']: {
    /**
     * getUseCaseTestInterpretation - getUseCaseTestInterpretation
     * 
     * Read the caller's own text interpretation. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<Paths.GetUseCaseTestInterpretation.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUseCaseTestInterpretation.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/interpretations/{interpretation_id}/confirm']: {
    /**
     * confirmUseCaseTestInterpretationV2 - confirmUseCaseTestInterpretationV2
     * 
     * Save the author's confirmed selection of a completed interpretation as a v2 test case (201), or as a new revision of the case it rewrites (200, needs expected_revision). Ambiguous parts need a chosen candidate, unsupported parts must be omitted; only engine-verified clauses are saved. An interpretation is confirmed at most once. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.ConfirmUseCaseTestInterpretationV2.PathParameters> | null,
      data?: Paths.ConfirmUseCaseTestInterpretationV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ConfirmUseCaseTestInterpretationV2.Responses.$200 | Paths.ConfirmUseCaseTestInterpretationV2.Responses.$201>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/suggestions/{generation_id}/graph-query']: {
    /**
     * queryUseCaseSuggestionGraph - queryUseCaseSuggestionGraph
     * 
     * Read-only graph query for the Luna suggestions agent of a running Luna generation (list_subjects or one of the graph tools). Only a Luna agent token acting for the user who started the generation is accepted. `list_subjects` takes `{ cursor? }` and returns one page `{ subjects, next_cursor?, total, unreadable, unreadable_total }`: pass `next_cursor` back until it is absent to read every subject (pages are sized to the tool result cap; no subject is ever cut). `unreadable` lists up to 20 resources the capture could not read (type, id, reason code), `unreadable_total` counts them all: when it is not 0 the blueprint picture is incomplete. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.QueryUseCaseSuggestionGraph.PathParameters> | null,
      data?: Paths.QueryUseCaseSuggestionGraph.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.QueryUseCaseSuggestionGraph.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/suggestions/{generation_id}/check']: {
    /**
     * checkUseCaseTestSuggestion - checkUseCaseTestSuggestion
     * 
     * Checks one draft suggestion with the engine for a running Luna generation (offered, failed, excluded or invalid) without storing anything. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.CheckUseCaseTestSuggestion.PathParameters> | null,
      data?: Paths.CheckUseCaseTestSuggestion.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CheckUseCaseTestSuggestion.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/suggestions/{generation_id}/submissions']: {
    /**
     * submitUseCaseTestSuggestions - submitUseCaseTestSuggestions
     * 
     * Final submission of the Luna suggestions agent. Verifies every draft, stores suggestions and problems and completes the generation. Only once per running Luna generation; while a submission is being saved every Luna endpoint of the generation answers 409 generation_submitting. Name every subject from list_subjects: a subject with an empty `suggestions` array counts as covered, every subject not named is stored as incomplete. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.SubmitUseCaseTestSuggestions.PathParameters> | null,
      data?: Paths.SubmitUseCaseTestSuggestions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SubmitUseCaseTestSuggestions.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/suggestions/{generation_id}/flow-plan']: {
    /**
     * submitUseCaseTestFlowPlan - submitUseCaseTestFlowPlan
     * 
     * The flow plan of a flow-mode Luna generation: groups the blueprint's subjects into business flows. Only the generation's plan session may submit it, once, while the generation is planning (otherwise 409 plan_not_running). A plan that does not pass validation is still accepted and the candidate flows are used instead (`used: fallback`). Afterwards one Luna session per flow writes that flow's tests. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.SubmitUseCaseTestFlowPlan.PathParameters> | null,
      data?: Paths.SubmitUseCaseTestFlowPlan.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SubmitUseCaseTestFlowPlan.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}/test-suite/suggestions/parts/{part_key}/submissions']: {
    /**
     * submitUseCaseTestSuggestionPart - submitUseCaseTestSuggestionPart
     * 
     * Submission of one flow (part) of a flow-mode Luna generation, by that part's own session. Name the part's subjects (from list_subjects) with their suggestions; a subject outside the part is refused (400). Stored once: a second submit gets 409 part_submitted. Drafts are verified when every part has finished. Only a Luna agent token acting for the user who started the generation is accepted. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<Paths.SubmitUseCaseTestSuggestionPart.PathParameters> | null,
      data?: Paths.SubmitUseCaseTestSuggestionPart.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SubmitUseCaseTestSuggestionPart.Responses.$200>
  }
  ['/v2/blueprint-manifest/use-cases']: {
    /**
     * listUseCases - listUseCases
     * 
     * The use cases of the organization, newest first. A use case is a saved set of resources that is tested like a Blueprint. Requires the blueprint-test-cases organization feature flag.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListUseCases.Responses.$200>
    /**
     * createUseCase - createUseCase
     * 
     * Create a use case from a selection of resources. Requires the blueprint-test-cases organization feature flag.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateUseCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateUseCase.Responses.$201>
  }
  ['/v2/blueprint-manifest/use-cases/{use_case_id}']: {
    /**
     * getUseCase - getUseCase
     * 
     * Get a use case with its resources.
     */
    'get'(
      parameters?: Parameters<Paths.GetUseCase.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUseCase.Responses.$200>
    /**
     * updateUseCase - updateUseCase
     * 
     * Replace the name, description and resources of a use case.
     */
    'put'(
      parameters?: Parameters<Paths.UpdateUseCase.PathParameters> | null,
      data?: Paths.UpdateUseCase.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateUseCase.Responses.$200>
    /**
     * deleteUseCase - deleteUseCase
     * 
     * Delete a use case.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteUseCase.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteUseCase.Responses.$204>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type ApiErrorResponse = Components.Schemas.ApiErrorResponse;
export type AppBlueprint = Components.Schemas.AppBlueprint;
export type Blueprint = Components.Schemas.Blueprint;
export type BlueprintAssistantConversation = Components.Schemas.BlueprintAssistantConversation;
export type BlueprintAssistantConversationSummary = Components.Schemas.BlueprintAssistantConversationSummary;
export type BlueprintAssistantDefaultSkill = Components.Schemas.BlueprintAssistantDefaultSkill;
export type BlueprintAssistantMessage = Components.Schemas.BlueprintAssistantMessage;
export type BlueprintAssistantMessageRequest = Components.Schemas.BlueprintAssistantMessageRequest;
export type BlueprintAssistantPart = Components.Schemas.BlueprintAssistantPart;
export type BlueprintAssistantSkill = Components.Schemas.BlueprintAssistantSkill;
export type BlueprintAssistantSkillUpload = Components.Schemas.BlueprintAssistantSkillUpload;
export type BlueprintDependenciesSyncJob = Components.Schemas.BlueprintDependenciesSyncJob;
export type BlueprintDeployment = Components.Schemas.BlueprintDeployment;
export type BlueprintDeploymentPostSyncChecklist = Components.Schemas.BlueprintDeploymentPostSyncChecklist;
export type BlueprintExportJob = Components.Schemas.BlueprintExportJob;
export type BlueprintGraphSuggestionAcceptInput = Components.Schemas.BlueprintGraphSuggestionAcceptInput;
export type BlueprintGraphSuggestionAcceptance = Components.Schemas.BlueprintGraphSuggestionAcceptance;
export type BlueprintGraphSuggestionPage = Components.Schemas.BlueprintGraphSuggestionPage;
export type BlueprintGraphSuggestionProblem = Components.Schemas.BlueprintGraphSuggestionProblem;
export type BlueprintGraphSuggestionsStarted = Components.Schemas.BlueprintGraphSuggestionsStarted;
export type BlueprintID = Components.Schemas.BlueprintID;
export type BlueprintInstallStatus = Components.Schemas.BlueprintInstallStatus;
export type BlueprintInstallationJob = Components.Schemas.BlueprintInstallationJob;
export type BlueprintInstallationJobOptions = Components.Schemas.BlueprintInstallationJobOptions;
export type BlueprintInterpretationSpan = Components.Schemas.BlueprintInterpretationSpan;
export type BlueprintInterpretedCheck = Components.Schemas.BlueprintInterpretedCheck;
export type BlueprintInterpretedPart = Components.Schemas.BlueprintInterpretedPart;
export type BlueprintJob = Components.Schemas.BlueprintJob;
export type BlueprintJobEvent = Components.Schemas.BlueprintJobEvent;
export type BlueprintJobID = Components.Schemas.BlueprintJobID;
export type BlueprintNote = Components.Schemas.BlueprintNote;
export type BlueprintPreview = Components.Schemas.BlueprintPreview;
export type BlueprintResource = Components.Schemas.BlueprintResource;
export type BlueprintResourceEnabledChange = Components.Schemas.BlueprintResourceEnabledChange;
export type BlueprintResourceID = Components.Schemas.BlueprintResourceID;
export type BlueprintRestoreJob = Components.Schemas.BlueprintRestoreJob;
export type BlueprintSourceTestOperation = Components.Schemas.BlueprintSourceTestOperation;
export type BlueprintSuggestionCheck = Components.Schemas.BlueprintSuggestionCheck;
export type BlueprintSuggestionCheckResult = Components.Schemas.BlueprintSuggestionCheckResult;
export type BlueprintSuggestionGraphQuery = Components.Schemas.BlueprintSuggestionGraphQuery;
export type BlueprintSuggestionGraphQueryResult = Components.Schemas.BlueprintSuggestionGraphQueryResult;
export type BlueprintSuggestionPartResult = Components.Schemas.BlueprintSuggestionPartResult;
export type BlueprintSuggestionSubmission = Components.Schemas.BlueprintSuggestionSubmission;
export type BlueprintSuggestionSubmissionResult = Components.Schemas.BlueprintSuggestionSubmissionResult;
export type BlueprintTag = Components.Schemas.BlueprintTag;
export type BlueprintTagChangeBump = Components.Schemas.BlueprintTagChangeBump;
export type BlueprintTagChanges = Components.Schemas.BlueprintTagChanges;
export type BlueprintTagKind = Components.Schemas.BlueprintTagKind;
export type BlueprintTagResourceChange = Components.Schemas.BlueprintTagResourceChange;
export type BlueprintTestCase = Components.Schemas.BlueprintTestCase;
export type BlueprintTestCaseBatchDeleteInput = Components.Schemas.BlueprintTestCaseBatchDeleteInput;
export type BlueprintTestCaseBatchDeleteResult = Components.Schemas.BlueprintTestCaseBatchDeleteResult;
export type BlueprintTestCaseConfirmation = Components.Schemas.BlueprintTestCaseConfirmation;
export type BlueprintTestCaseInput = Components.Schemas.BlueprintTestCaseInput;
export type BlueprintTestCaseOrigin = Components.Schemas.BlueprintTestCaseOrigin;
export type BlueprintTestCasePage = Components.Schemas.BlueprintTestCasePage;
export type BlueprintTestCaseShape = Components.Schemas.BlueprintTestCaseShape;
export type BlueprintTestCaseUpdate = Components.Schemas.BlueprintTestCaseUpdate;
export type BlueprintTestCatalogEntry = Components.Schemas.BlueprintTestCatalogEntry;
export type BlueprintTestCheckResult = Components.Schemas.BlueprintTestCheckResult;
export type BlueprintTestCoverage = Components.Schemas.BlueprintTestCoverage;
export type BlueprintTestDependencyValidation = Components.Schemas.BlueprintTestDependencyValidation;
export type BlueprintTestFlowPlan = Components.Schemas.BlueprintTestFlowPlan;
export type BlueprintTestFlowPlanResult = Components.Schemas.BlueprintTestFlowPlanResult;
export type BlueprintTestInterpretation = Components.Schemas.BlueprintTestInterpretation;
export type BlueprintTestInterpretationConfirmInput = Components.Schemas.BlueprintTestInterpretationConfirmInput;
export type BlueprintTestInterpretationConfirmation = Components.Schemas.BlueprintTestInterpretationConfirmation;
export type BlueprintTestInterpretationInput = Components.Schemas.BlueprintTestInterpretationInput;
export type BlueprintTestInterpretationProposal = Components.Schemas.BlueprintTestInterpretationProposal;
export type BlueprintTestInterpretationResult = Components.Schemas.BlueprintTestInterpretationResult;
export type BlueprintTestInterpretationStarted = Components.Schemas.BlueprintTestInterpretationStarted;
export type BlueprintTestMainResource = Components.Schemas.BlueprintTestMainResource;
export type BlueprintTestPredicate = Components.Schemas.BlueprintTestPredicate;
export type BlueprintTestResourceEvidence = Components.Schemas.BlueprintTestResourceEvidence;
export type BlueprintTestRun = Components.Schemas.BlueprintTestRun;
export type BlueprintTestRunError = Components.Schemas.BlueprintTestRunError;
export type BlueprintTestRunInput = Components.Schemas.BlueprintTestRunInput;
export type BlueprintTestRunPage = Components.Schemas.BlueprintTestRunPage;
export type BlueprintTestRunResult = Components.Schemas.BlueprintTestRunResult;
export type BlueprintTestSuite = Components.Schemas.BlueprintTestSuite;
export type BlueprintTestSuiteError = Components.Schemas.BlueprintTestSuiteError;
export type BlueprintTestSuiteSummary = Components.Schemas.BlueprintTestSuiteSummary;
export type BlueprintTestTitles = Components.Schemas.BlueprintTestTitles;
export type BlueprintTestUnreadableResource = Components.Schemas.BlueprintTestUnreadableResource;
export type BlueprintV1TestCaseMigration = Components.Schemas.BlueprintV1TestCaseMigration;
export type BlueprintVerificationJob = Components.Schemas.BlueprintVerificationJob;
export type BulkInstall = Components.Schemas.BulkInstall;
export type BulkInstallCounts = Components.Schemas.BulkInstallCounts;
export type BulkInstallCreateRequest = Components.Schemas.BulkInstallCreateRequest;
export type BulkInstallStatus = Components.Schemas.BulkInstallStatus;
export type BulkInstallTarget = Components.Schemas.BulkInstallTarget;
export type BulkInstallTargetInput = Components.Schemas.BulkInstallTargetInput;
export type BulkInstallTargetList = Components.Schemas.BulkInstallTargetList;
export type CallerIdentity = Components.Schemas.CallerIdentity;
export type CaseResultRow = Components.Schemas.CaseResultRow;
export type ClauseEvidenceView = Components.Schemas.ClauseEvidenceView;
export type ClauseResultView = Components.Schemas.ClauseResultView;
export type CommonBlueprintFields = Components.Schemas.CommonBlueprintFields;
export type CommonBlueprintJobFields = Components.Schemas.CommonBlueprintJobFields;
export type CommonImportFields = Components.Schemas.CommonImportFields;
export type CommonManifestFields = Components.Schemas.CommonManifestFields;
export type CommonMarkdownFields = Components.Schemas.CommonMarkdownFields;
export type CommonResourceNode = Components.Schemas.CommonResourceNode;
export type ContinueInstallationJobRequest = Components.Schemas.ContinueInstallationJobRequest;
export type CustomBlueprint = Components.Schemas.CustomBlueprint;
export type DeployedBlueprint = Components.Schemas.DeployedBlueprint;
export type DeploymentHealthReport = Components.Schemas.DeploymentHealthReport;
export type ExcludedSourceResource = Components.Schemas.ExcludedSourceResource;
export type FieldDiff = Components.Schemas.FieldDiff;
export type FileBlueprint = Components.Schemas.FileBlueprint;
export type FormattedError = Components.Schemas.FormattedError;
export type FormattedErrorCodes = Components.Schemas.FormattedErrorCodes;
export type FormattedErrorData = Components.Schemas.FormattedErrorData;
export type HealthCheckCoverage = Components.Schemas.HealthCheckCoverage;
export type HealthFinding = Components.Schemas.HealthFinding;
export type HealthResourceTypeCoverage = Components.Schemas.HealthResourceTypeCoverage;
export type HealthScanCoverage = Components.Schemas.HealthScanCoverage;
export type InstalledMarketplaceBlueprintItem = Components.Schemas.InstalledMarketplaceBlueprintItem;
export type Job = Components.Schemas.Job;
export type JobID = Components.Schemas.JobID;
export type JobStatus = Components.Schemas.JobStatus;
export type LatestBlueprintVerification = Components.Schemas.LatestBlueprintVerification;
export type LineageEntry = Components.Schemas.LineageEntry;
export type Manifest = Components.Schemas.Manifest;
export type ManifestID = Components.Schemas.ManifestID;
export type ManifestItem = Components.Schemas.ManifestItem;
export type ManifestSource = Components.Schemas.ManifestSource;
export type ManifestTimestampFields = Components.Schemas.ManifestTimestampFields;
export type MarketplaceBlueprint = Components.Schemas.MarketplaceBlueprint;
export type MarketplaceListing = Components.Schemas.MarketplaceListing;
export type MarketplaceListingUpdate = Components.Schemas.MarketplaceListingUpdate;
export type MarketplaceListingVersion = Components.Schemas.MarketplaceListingVersion;
export type MarketplaceListingVersionPackage = Components.Schemas.MarketplaceListingVersionPackage;
export type MarketplaceWebflowOption = Components.Schemas.MarketplaceWebflowOption;
export type MarketplaceWebflowOptions = Components.Schemas.MarketplaceWebflowOptions;
export type MergeBaseProvenance = Components.Schemas.MergeBaseProvenance;
export type MergeChoice = Components.Schemas.MergeChoice;
export type MergeChoiceInput = Components.Schemas.MergeChoiceInput;
export type MergeDecisionGroup = Components.Schemas.MergeDecisionGroup;
export type MergeOptionId = Components.Schemas.MergeOptionId;
export type MergePlanApplyCounts = Components.Schemas.MergePlanApplyCounts;
export type MergePlanApplyRequest = Components.Schemas.MergePlanApplyRequest;
export type MergePlanError = Components.Schemas.MergePlanError;
export type MergePlanReplanResult = Components.Schemas.MergePlanReplanResult;
export type MergePlanResolutionsUpdate = Components.Schemas.MergePlanResolutionsUpdate;
export type MergePlanResourceDetail = Components.Schemas.MergePlanResourceDetail;
export type MergePlanResourcePage = Components.Schemas.MergePlanResourcePage;
export type MergePlanResourceReview = Components.Schemas.MergePlanResourceReview;
export type MergePlanResourceSummary = Components.Schemas.MergePlanResourceSummary;
export type MergePlanReview = Components.Schemas.MergePlanReview;
export type MergePlanRevisionRequest = Components.Schemas.MergePlanRevisionRequest;
export type MergePlanState = Components.Schemas.MergePlanState;
export type MergePlanWarning = Components.Schemas.MergePlanWarning;
export type MergeResourceAutoCounts = Components.Schemas.MergeResourceAutoCounts;
export type MergeResourceEligibility = Components.Schemas.MergeResourceEligibility;
export type MergeResourceOutcome = Components.Schemas.MergeResourceOutcome;
export type MergeResourceStatus = Components.Schemas.MergeResourceStatus;
export type MergeRevertEntry = Components.Schemas.MergeRevertEntry;
export type MergeRevertPreview = Components.Schemas.MergeRevertPreview;
export type MergeRevertRequest = Components.Schemas.MergeRevertRequest;
export type MergeRevertResult = Components.Schemas.MergeRevertResult;
export type MergeRevertSelection = Components.Schemas.MergeRevertSelection;
export type MergeSectionRef = Components.Schemas.MergeSectionRef;
export type MergeSectionValue = Components.Schemas.MergeSectionValue;
export type PlanChanges = Components.Schemas.PlanChanges;
export type PreInstallRequirements = Components.Schemas.PreInstallRequirements;
export type PutManifestPayload = Components.Schemas.PutManifestPayload;
export type ResourceNode = Components.Schemas.ResourceNode;
export type ResourceNodeType = Components.Schemas.ResourceNodeType;
export type ResourceReplacement = Components.Schemas.ResourceReplacement;
export type ResourceVerificationResult = Components.Schemas.ResourceVerificationResult;
export type RestoreOutcome = Components.Schemas.RestoreOutcome;
export type RestoreOutcomeItem = Components.Schemas.RestoreOutcomeItem;
export type RestorePreviewReport = Components.Schemas.RestorePreviewReport;
export type RootResourceNode = Components.Schemas.RootResourceNode;
export type S3Reference = Components.Schemas.S3Reference;
export type SelectedResources = Components.Schemas.SelectedResources;
export type Sentence = Components.Schemas.Sentence;
export type SentenceParamValue = Components.Schemas.SentenceParamValue;
export type SkippedBlueprintResource = Components.Schemas.SkippedBlueprintResource;
export type SuggestBlueprintResourcesRequest = Components.Schemas.SuggestBlueprintResourcesRequest;
export type SuggestBlueprintResourcesResponse = Components.Schemas.SuggestBlueprintResourcesResponse;
export type Suggestion = Components.Schemas.Suggestion;
export type SuiteRun = Components.Schemas.SuiteRun;
export type UniquenessCriteria = Components.Schemas.UniquenessCriteria;
export type UniquenessCriteriaResourceType = Components.Schemas.UniquenessCriteriaResourceType;
export type UploadFilePayload = Components.Schemas.UploadFilePayload;
export type UseCase = Components.Schemas.UseCase;
export type UseCaseID = Components.Schemas.UseCaseID;
export type UseCaseInput = Components.Schemas.UseCaseInput;
export type UseCaseResource = Components.Schemas.UseCaseResource;
export type UseCaseSummary = Components.Schemas.UseCaseSummary;
export type V3MissingSourceResource = Components.Schemas.V3MissingSourceResource;
export type V3ResourceProgressEntry = Components.Schemas.V3ResourceProgressEntry;
export type V3SourceDrift = Components.Schemas.V3SourceDrift;
export type V3SourceResource = Components.Schemas.V3SourceResource;
export type VerificationSummary = Components.Schemas.VerificationSummary;
export type VirtualResourceNodeGroup = Components.Schemas.VirtualResourceNodeGroup;
