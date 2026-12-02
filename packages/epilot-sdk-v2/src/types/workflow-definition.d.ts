/* Auto-copied from workflow-definition-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Parameters {
        export type ClientSupportsAdvLoopsParam = boolean;
        export type EnforceLimitsParam = boolean;
        export type FlowRevisionIdParam = string;
        export type IncludeRevisionParam = boolean;
        export type ScheduledRunsParam = "keep" | "cancel";
        export type SkipHealParam = boolean;
    }
    export interface PathParameters {
        FlowRevisionIdParam?: Parameters.FlowRevisionIdParam;
    }
    export interface QueryParameters {
        ClientSupportsAdvLoopsParam?: Parameters.ClientSupportsAdvLoopsParam;
        ScheduledRunsParam?: Parameters.ScheduledRunsParam;
        EnforceLimitsParam?: Parameters.EnforceLimitsParam;
        IncludeRevisionParam?: Parameters.IncludeRevisionParam;
        SkipHealParam?: Parameters.SkipHealParam;
    }
    namespace Schemas {
        export type ActionSchedule = ImmediateSchedule | DelayedSchedule | RelativeSchedule;
        /**
         * Configuration for AI Agent to run
         */
        export interface AgentConfig {
            [name: string]: any;
            /**
             * Id of the configured AI Agent to run
             */
            agent_id: string;
        }
        export interface AiAgentTask {
            id: string;
            name: string;
            description?: /* Longer information regarding Task */ StepDescription;
            journey?: StepJourney;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            /**
             * Fixed start date of the task (AL-3678): an ISO 8601 instant with an offset or `Z`. Until it is reached the running task is upcoming — visible, but no person may work on it. Only a manual task, an automation a person runs and a manual decision may carry either start date field; a template that sets one on any other kind is refused. A task with a delayed or relative schedule may carry neither: its timer runs it whatever the start date. `start_date_config` wins over it when both are set.
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            start_date?: string;
            start_date_config?: /* Relative start date of a task (AL-3678): `duration` `unit` after the most recent occurrence of the reference event. `THIS_TASK_LAST_COMPLETED` is the task's own previous completion (a loop's earlier pass); there is no wait while the reference event has not happened. Durations are positive whole numbers and are added as exact calendar time (no business days); `years` is not accepted. `TASK_FINISHED` must name another task that comes before this one in the flow: one reached by following the edges back from it, never a loop back edge, where the edge leaving a phase stands for every task in the phase. A task after it, on a parallel branch or later in its own loop is refused. Only a manual task, an automation a person runs and a manual decision may carry one. */ StartDateConfig;
            on_hold_config?: /* What happens when a person puts the running task on hold (AL-3320). `resume_after` is how long after that the task resumes in progress on its own and its assignees are notified; an absent one never resumes it. `reason` is why it is on hold: `disabled` (not asked), `optional` or `required`, and absent is `disabled`, so a task without the config asks for nothing and resumes only by hand, as before. A reason is typed (`text`), picked from `reason_options` (`options`) or either (`options_and_text`); an absent input is `text`. An input that offers options needs at least one while the reason is asked for. Only a manual task, a manual decision and an automation or AI task a person runs may carry it, and never a scheduled manual task. The config is stored as sent. */ OnHoldConfig;
            /**
             * requirements that need to be fulfilled in order to enable the task while flow instances are running
             */
            requirements?: /* describe the requirement for a task to be enabled */ EnableRequirement[];
            /**
             * When true, the task is required and users cannot skip it while the flow is running. Unrelated to `requirements`, which gate when a task becomes enabled. System-driven skips are unaffected — tasks on a not-taken decision branch, and automation tasks whose automation execution itself reports a skipped verdict (e.g. unmet trigger conditions). Only a manual task, or an automation or AI task whose `trigger_mode` is `manual` or absent, can carry it: on a decision or an automatic kind it is normalised to false on create, update and load.
             */
            required?: boolean;
            /**
             * When true, only the task's assignees may change its status while the flow is running, or choose its branch on a manual decision: a user named in `assigned_to`, a member of a group or partner organisation named there, or a user a variable assignment resolves to. Everyone else, org admins included, can see and reassign the task but not change its status. A task left without an assignee keeps its status until someone is assigned. Only a manual task or a decision with `trigger_mode: manual` can carry it: a create or update that sets it on any other kind, or on a scheduled manual task, is rejected.
             */
            only_assignee_can_complete?: boolean;
            /**
             * Checklist items from the task's party descriptions, derived by the server from the checklist markup (`ul[__lexicallisttype="check"] > li[data-subtask-id]`, nearest list ancestor) on every create, update and load — a client-supplied array is replaced. Parties are read in the order description, ecp, installer, partner and the first occurrence of an id wins; an id occurring twice in one task is rejected. An item is required only when it is marked `data-subtask-required="true"` in the markup, the task kind has a person action (a manual task, a decision with `trigger_mode: manual`, or an automation or AI task whose `trigger_mode` is `manual` or absent) and it lives in the co-worker or partner description. Required items gate task completion while the flow is running.
             */
            subtasks?: /* One checklist item of a task, derived from the checklist markup in the party descriptions. Identity is the stable data-subtask-id the editor mints into the markup. */ Subtask[];
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            ecp?: /* Details regarding ECP for the workflow step */ ECPDetails;
            installer?: /* Details regarding ECP for the workflow step */ ECPDetails;
            partner?: /* Details regarding partner for the workflow step */ PartnerDetails;
            /**
             * Order of the task's audience description tabs in the builder and during execution; the first tab shown opens by default. Keys not listed follow in the default order description, ecp, installer, partner, and audiences that are not enabled are skipped.
             */
            audience_order?: [
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?
            ];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            phase_id?: string;
            task_type: TaskType;
            agent_config?: /* Configuration for AI Agent to run */ AgentConfig;
            input_context?: /**
             * Optional. Source of the entity fed into this automation task. If omitted, the run's current main context is used.
             *
             */
            AutomationInputContext;
            /**
             * How the agent run is started. `automatic` starts it as soon as the task becomes current; `manual` waits for a person to run it and to approve the result. An absent value is read as `manual` everywhere: the engine dispatches only an explicit `automatic`, the builder shows the task as manual, and the task may carry the skip gate and required subtasks.
             */
            trigger_mode?: "manual" | "automatic";
        }
        /**
         * AI extraction + prefill configuration for the attached journey (Flows v2 only)
         */
        export interface AiPrefillConfig {
            enabled?: boolean;
            source?: {
                type?: "flow_context";
                input_entity?: "thread" | "first_email" | "last_email";
            };
            extraction_fields?: AiPrefillExtractionField[];
            mappings?: AiPrefillMapping[];
            min_confidence?: number;
            /**
             * Free-text, cross-field context for the extractor (e.g. "amounts are always in euros")
             */
            instructions?: string;
        }
        export interface AiPrefillExtractionField {
            key: string;
            type: "string" | "number" | "boolean" | "date" | "enum";
            description?: string;
            /**
             * Set when the author replaced the derived description with their own; the builder preserves flagged descriptions across re-derivations
             */
            description_overridden?: boolean;
            enum?: string[];
        }
        export interface AiPrefillMapping {
            source: string;
            block_id: string;
            block_type: "text-input" | "number-input" | "personal-information" | "meter-reading" | "contact" | "single-choice" | "date-input" | "binary-input" | "address" | "payment-method" | "multiple-choice" | "availability-check";
            block_field?: string;
            /**
             * The country an address or availability-check block is configured for, used when the extraction names none
             */
            country_code?: string;
        }
        /**
         * Narrows one placeholder (the `filter` of a VariableAssignment, AL-3730). Values within a condition match any value; `match` combines the conditions.
         */
        export interface AssigneeFilter {
            /**
             * Stable identifier of this configured placeholder, unique within the template.
             */
            id: string;
            match: "all" | "any";
            conditions: [
                /* One condition of an AssigneeFilter. `relation_tags`, `partner_tags` and `partner_purposes` take `any_of` and at least one value. `contact_attribute` (Installer / End customer only) and `partner_attribute` (Shared with only) compare the respective Contact or Partner attribute named in `attribute` as a decision-task statement does: `values` are strings as decision tasks store them, none for `is_empty` / `is_not_empty`, one for `equals`, `not_equals`, `starts_with`, `ends_with` and the four comparisons, at least one otherwise. */ AssigneeFilterCondition,
                .../* One condition of an AssigneeFilter. `relation_tags`, `partner_tags` and `partner_purposes` take `any_of` and at least one value. `contact_attribute` (Installer / End customer only) and `partner_attribute` (Shared with only) compare the respective Contact or Partner attribute named in `attribute` as a decision-task statement does: `values` are strings as decision tasks store them, none for `is_empty` / `is_not_empty`, one for `equals`, `not_equals`, `starts_with`, `ends_with` and the four comparisons, at least one otherwise. */ AssigneeFilterCondition[]
            ];
        }
        /**
         * One condition of an AssigneeFilter. `relation_tags`, `partner_tags` and `partner_purposes` take `any_of` and at least one value. `contact_attribute` (Installer / End customer only) and `partner_attribute` (Shared with only) compare the respective Contact or Partner attribute named in `attribute` as a decision-task statement does: `values` are strings as decision tasks store them, none for `is_empty` / `is_not_empty`, one for `equals`, `not_equals`, `starts_with`, `ends_with` and the four comparisons, at least one otherwise.
         */
        export interface AssigneeFilterCondition {
            field: "relation_tags" | "partner_tags" | "partner_purposes" | "contact_attribute" | "partner_attribute";
            /**
             * The schema attribute, for `contact_attribute` or `partner_attribute`.
             */
            attribute?: string;
            operator: "equals" | "not_equals" | "any_of" | "none_of" | "contains" | "not_contains" | "starts_with" | "ends_with" | "greater_than" | "less_than" | "greater_than_or_equals" | "less_than_or_equals" | "is_empty" | "is_not_empty";
            values: string[];
            /**
             * How `values` are read, as on a decision-task statement. `static` (default, also when absent) reads them literally. `relative_date` takes `values: [today]` on a `contact_attribute` / `partner_attribute` condition with a one-value operator, and compares against today, resolved each time the placeholder is resolved (the UTC day for a `date` attribute, now for a `datetime`).
             */
            value_type?: "static" | "relative_date";
            /**
             * Only with `value_type: relative_date`: the compared value is today plus this offset, in calendar units (a month added to the 31st ends on the last day of the shorter month). E.g. `{ amount: 2, unit: weeks }` with `greater_than_or_equals` matches a licence still valid two weeks from today.
             */
            value_offset?: {
                amount: number;
                unit: "days" | "weeks" | "months" | "years";
            };
        }
        /**
         * `fill_empty` (also when absent) only resolves a variable that has no
         * value yet. `follow_attribute` re-resolves a variable whenever its
         * entity attribute changes, and clears it when the attribute is
         * emptied or the entity is unshared from every partner. Only the
         * variable's own entries change; other assignees are kept. The server
         * never sets a default.
         *
         */
        export type AssigneeSync = "follow_attribute" | "fill_empty";
        /**
         * Configuration for automation execution to run
         */
        export interface AutomationConfig {
            /**
             * Id of the configured automation to run
             */
            flow_id?: string;
            /**
             * Transient field. The full automation action configuration following the automation API action schema. Processed by the backend during create/update and stripped before storage. When present without a flow_id, a new automation flow is created. When present with a flow_id, the existing automation flow is updated.
             *
             */
            action_config?: {
                [name: string]: any;
                /**
                 * The action type (e.g. send-email, trigger-workflow)
                 */
                type: string;
                /**
                 * Action-specific configuration
                 */
                config?: {
                    [name: string]: any;
                };
            };
            /**
             * Transient field. When present, the backend clones the automation flow referenced by this ID and assigns the new flow_id to the task. Used when duplicating an automation task to give it an independent automation. When the referenced automation is not one the stored flow already uses (always the case on create, e.g. tasks copied from flows merged into a new flow), the clone is born like a new task automation of this flow (see keep_task_automations_in_sync) and without the source's disable_details, blueprint membership (_manifest), protection or run count; a copy within the flow keeps the source's state. Stripped before storage.
             *
             */
            duplicated_flow_id?: string;
            /**
             * The task's automation action, in the shape of `action_config`, when the automation `flow_id` points to is one action without a condition, schedule or loop. Set from that automation on every save. In a request, a definition that differs from the stored one is written to the task's automation, which is created from it when the task has none or it no longer exists. One equal to the stored definition is ignored. `action_config` has priority.
             */
            action_definition?: {
                [name: string]: any;
                /**
                 * The action type (e.g. send-email, trigger-workflow)
                 */
                type: string;
                /**
                 * Action-specific configuration
                 */
                config?: {
                    [name: string]: any;
                };
            };
            legacy_definition?: /* The task's automation when it is more than one plain action: several actions, or conditions, schedules or loops. Set from the automation `flow_id` points to on every save. Read from a request as described on `action_definition`. */ LegacyAutomationDefinition;
            input_context?: /**
             * Optional. Source of the entity fed into this automation task. If omitted, the run's current main context is used.
             *
             */
            AutomationInputContext;
            output_context?: /**
             * Optional. What happens to the entity produced by this automation task (the last successful entity-producing action of its automation).
             *
             */
            AutomationOutputContext;
            /**
             * The closing reasons a person may choose from when running this task, making a `cancel-flow-execution` automation semi-automated: the step is configured here, the reason is picked at execution time. Every id must also appear in the flow template's `closing_reasons` — the step narrows the flow's vocabulary rather than introducing its own, which is what keeps the chosen reason a member of the execution's `configured_reasons` and what lets blueprints export the reasons a step depends on. Only a task whose `trigger_mode` is `manual` or absent can carry it; the template healer clears it from an `automatic` task, which has no assignee moment to choose in. Empty or absent means the automation runs with the reasons fixed in its own action config.
             */
            eligible_closing_reason_ids?: string[];
            email_review?: /* Whether the person running a semi-automated send-email step may adjust the email before it goes out, and what they may adjust. Meaningful only on a task a person triggers — the engine's own dispatch has nobody to review — so the template healer clears it from an `automatic` task. With `enabled` false the email is sent exactly as configured and the person only triggers it. */ EmailReviewConfig;
            /**
             * Whether the person running a semi-automated cancel step may add a free-text note alongside the reason they choose. Only meaningful with `eligible_closing_reason_ids`, since the note is written in the same prompt; the template healer clears it from a step that asks nothing.
             */
            allow_execution_note?: boolean;
        }
        /**
         * What the flow does when this automation ends in a failed state. `stop` waits on the failed task until it is retried or skipped. `continue` proceeds to the next task. An absent value means `stop`.
         */
        export type AutomationFailurePolicy = "stop" | "continue";
        /**
         * Optional. Source of the entity fed into this automation task. If omitted, the run's current main context is used.
         *
         */
        export interface AutomationInputContext {
            /**
             * `main_context` = the run's current main context (same as omitting `input_context`). It moves when a task promotes its output to main context. `task` = entity produced by an upstream task in the graph. `trigger` with `trigger_id` = that configured trigger's entity. The Flow Builder offers it while the task is in that one trigger's own sub-flow, before it merges with another trigger's path. Without `trigger_id` it is legacy and resolves like `main_context`. `linked_entity` with `rule_id` and `schema` = an additional entity: the entity a display rule of the flow's Contexts settings finds by relation, a rule the workflow uses (`context_settings.displays[].id` with `attach_to_contexts`), like an `EvaluationSource` with `origin_type: linked_entity`. Resolved from the run's main context when the task runs. It needs exactly one entity: a rule matching none or several leaves the task without an input entity, so it fails; it never falls back to the main context, an entity of another schema.
             *
             */
            source: "main_context" | "task" | "trigger" | "linked_entity";
            /**
             * Required when source is `task`. The id of the upstream task whose output entity should feed this task.
             */
            task_id?: string;
            /**
             * Only read when source is `trigger`. Pins the input to one specific configured trigger (primary or additional) by its id. When absent, the input resolves like `main_context`.
             *
             */
            trigger_id?: string;
            /**
             * Required when source is `linked_entity`. The id of a display rule of the flow's Contexts settings (`context_settings.displays[].id`) that has `attach_to_contexts`.
             *
             */
            rule_id?: string;
            /**
             * Required when source is `linked_entity`. The rule's `entity_schema`.
             *
             */
            schema?: string;
            /**
             * Whether the input entity brings its direct relations along. Every action honours it. When neither `with_relations` nor `also_pass` is set, the automation receives the legacy payload, unchanged.
             *
             */
            with_relations?: boolean;
            /**
             * Extra entities passed to the automation alongside the input entity, combined into one list (in order, de-duplicated, without the input entity itself). When neither `with_relations` nor `also_pass` is set, the automation receives the legacy payload, unchanged. Only the start-workflow (trigger-workflow) action uses it in this version.
             *
             */
            also_pass?: (/**
             * One of the run's own entities. `main_context` = the run's current main context.
             *
             */
            AutomationInputExtraContextRef | /* Every entity produced by an upstream task. */ AutomationInputExtraTaskRef | /**
             * Every entity a display rule of the flow's Contexts settings finds by relation (an additional entity), resolved from the run's main context when the task runs. The rule must be one the workflow uses (`attach_to_contexts`). A rule matching nothing passes nothing.
             *
             */
            AutomationInputExtraLinkedEntityRef)[];
        }
        /**
         * One of the run's own entities. `main_context` = the run's current main context.
         *
         */
        export interface AutomationInputExtraContextRef {
            source: "main_context";
        }
        /**
         * Every entity a display rule of the flow's Contexts settings finds by relation (an additional entity), resolved from the run's main context when the task runs. The rule must be one the workflow uses (`attach_to_contexts`). A rule matching nothing passes nothing.
         *
         */
        export interface AutomationInputExtraLinkedEntityRef {
            source: "linked_entity";
            /**
             * The id of the display rule (`context_settings.displays[].id`).
             */
            rule_id: string;
            /**
             * The rule's `entity_schema`.
             */
            schema: string;
        }
        /**
         * Every entity produced by an upstream task.
         */
        export interface AutomationInputExtraTaskRef {
            source: "task";
            /**
             * The id of the upstream task whose output entities are passed along.
             */
            task_id: string;
        }
        /**
         * Optional. What happens to the entity produced by this automation task (the last successful entity-producing action of its automation).
         *
         */
        export interface AutomationOutputContext {
            /**
             * When true, the entity this task's automation produces becomes the run's primary context ("main context") when the task completes. Downstream tasks and decisions configured with the default input context then act on that entity. When the task is reverted or reset, the previous primary context is restored.
             *
             */
            set_as_primary?: boolean;
            /**
             * When true, the entity this task's automation produces is added to the run's contexts without becoming the main one. `set_as_primary` implies this: an entity cannot be the primary context without being a context. Contexts are unique by entity id, so a task that re-produces an entity already on the run adds nothing.
             *
             */
            attach_to_contexts?: boolean;
        }
        export interface AutomationTask {
            id: string;
            name: string;
            description?: /* Longer information regarding Task */ StepDescription;
            journey?: StepJourney;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            /**
             * Fixed start date of the task (AL-3678): an ISO 8601 instant with an offset or `Z`. Until it is reached the running task is upcoming — visible, but no person may work on it. Only a manual task, an automation a person runs and a manual decision may carry either start date field; a template that sets one on any other kind is refused. A task with a delayed or relative schedule may carry neither: its timer runs it whatever the start date. `start_date_config` wins over it when both are set.
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            start_date?: string;
            start_date_config?: /* Relative start date of a task (AL-3678): `duration` `unit` after the most recent occurrence of the reference event. `THIS_TASK_LAST_COMPLETED` is the task's own previous completion (a loop's earlier pass); there is no wait while the reference event has not happened. Durations are positive whole numbers and are added as exact calendar time (no business days); `years` is not accepted. `TASK_FINISHED` must name another task that comes before this one in the flow: one reached by following the edges back from it, never a loop back edge, where the edge leaving a phase stands for every task in the phase. A task after it, on a parallel branch or later in its own loop is refused. Only a manual task, an automation a person runs and a manual decision may carry one. */ StartDateConfig;
            on_hold_config?: /* What happens when a person puts the running task on hold (AL-3320). `resume_after` is how long after that the task resumes in progress on its own and its assignees are notified; an absent one never resumes it. `reason` is why it is on hold: `disabled` (not asked), `optional` or `required`, and absent is `disabled`, so a task without the config asks for nothing and resumes only by hand, as before. A reason is typed (`text`), picked from `reason_options` (`options`) or either (`options_and_text`); an absent input is `text`. An input that offers options needs at least one while the reason is asked for. Only a manual task, a manual decision and an automation or AI task a person runs may carry it, and never a scheduled manual task. The config is stored as sent. */ OnHoldConfig;
            /**
             * requirements that need to be fulfilled in order to enable the task while flow instances are running
             */
            requirements?: /* describe the requirement for a task to be enabled */ EnableRequirement[];
            /**
             * When true, the task is required and users cannot skip it while the flow is running. Unrelated to `requirements`, which gate when a task becomes enabled. System-driven skips are unaffected — tasks on a not-taken decision branch, and automation tasks whose automation execution itself reports a skipped verdict (e.g. unmet trigger conditions). Only a manual task, or an automation or AI task whose `trigger_mode` is `manual` or absent, can carry it: on a decision or an automatic kind it is normalised to false on create, update and load.
             */
            required?: boolean;
            /**
             * When true, only the task's assignees may change its status while the flow is running, or choose its branch on a manual decision: a user named in `assigned_to`, a member of a group or partner organisation named there, or a user a variable assignment resolves to. Everyone else, org admins included, can see and reassign the task but not change its status. A task left without an assignee keeps its status until someone is assigned. Only a manual task or a decision with `trigger_mode: manual` can carry it: a create or update that sets it on any other kind, or on a scheduled manual task, is rejected.
             */
            only_assignee_can_complete?: boolean;
            /**
             * Checklist items from the task's party descriptions, derived by the server from the checklist markup (`ul[__lexicallisttype="check"] > li[data-subtask-id]`, nearest list ancestor) on every create, update and load — a client-supplied array is replaced. Parties are read in the order description, ecp, installer, partner and the first occurrence of an id wins; an id occurring twice in one task is rejected. An item is required only when it is marked `data-subtask-required="true"` in the markup, the task kind has a person action (a manual task, a decision with `trigger_mode: manual`, or an automation or AI task whose `trigger_mode` is `manual` or absent) and it lives in the co-worker or partner description. Required items gate task completion while the flow is running.
             */
            subtasks?: /* One checklist item of a task, derived from the checklist markup in the party descriptions. Identity is the stable data-subtask-id the editor mints into the markup. */ Subtask[];
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            ecp?: /* Details regarding ECP for the workflow step */ ECPDetails;
            installer?: /* Details regarding ECP for the workflow step */ ECPDetails;
            partner?: /* Details regarding partner for the workflow step */ PartnerDetails;
            /**
             * Order of the task's audience description tabs in the builder and during execution; the first tab shown opens by default. Keys not listed follow in the default order description, ecp, installer, partner, and audiences that are not enabled are skipped.
             */
            audience_order?: [
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?
            ];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            phase_id?: string;
            task_type: TaskType;
            automation_config: /* Configuration for automation execution to run */ AutomationConfig;
            on_failure?: /* What the flow does when this automation ends in a failed state. `stop` waits on the failed task until it is retried or skipped. `continue` proceeds to the next task. An absent value means `stop`. */ AutomationFailurePolicy;
            trigger_mode?: TriggerMode;
            schedule?: ActionSchedule;
            /**
             * Indicates whether this task was created automatically by journeys or manually by an user
             */
            created_automatically?: boolean;
        }
        export interface AutomationTrigger {
            id?: string;
            type: "automation";
            /**
             * Id of the automation config that triggers this workflow
             */
            automation_id?: string;
            /**
             * For email thread triggers, specifies which entity from the triggered email thread to use as the primary input for automation and decision tasks. Defaults to `thread` when not specified.
             *
             */
            input_entity?: "thread" | "first_email" | "last_email";
            /**
             * Trigger configurations for creating or updating the trigger automation flow. Each item follows the automation API trigger schema. Processed by the backend during create/update. Stored on the trigger, on the flow and in its revisions, while flow versioning is on for the organization, otherwise stripped before storage. Only the `flow` of a flow revision returns it.
             *
             */
            trigger_config?: {
                [name: string]: any;
                /**
                 * The trigger type (e.g. entity_operation, activity)
                 */
                type: string;
                /**
                 * Trigger-specific configuration
                 */
                configuration?: {
                    [name: string]: any;
                };
            }[];
            /**
             * Transient field. Sent together with trigger_config on a trigger that has no automation yet: the backend creates the trigger's automation as a copy of the automation with this id (its trigger conditions, action conditions, schedules and trigger-workflow configuration), pointed at this flow, stamped with this trigger's id and with its triggers taken from trigger_config. When that automation no longer exists or is not a workflow trigger automation, a new automation is created from trigger_config. Ignored without trigger_config or when the trigger already has an automation. Used when flows are merged into a new flow. Stripped before storage.
             *
             */
            duplicated_automation_id?: string;
        }
        export interface ChangeReasonStatusReq {
            status: ClosingReasonsStatus;
        }
        /**
         * One Closing reason for a workflow
         */
        export interface ClosingReason {
            id?: string;
            title?: string;
            status?: ClosingReasonsStatus;
            /**
             * Id of the category the reason is grouped under. Omit or send null for a reason without a category.
             * example:
             * c9wq81x
             */
            categoryId?: string | null;
            category?: /* The reason's category, resolved when a flow template is read. Ignored on writes. */ ClosingReasonCategoryRef;
            lastUpdateTime?: string;
            creationTime?: string;
        }
        export interface ClosingReasonCategories {
            categories: /* A category that groups closing reasons, e.g. "Wirtschaftlichkeit" for several economic reasons */ ClosingReasonCategory[];
        }
        /**
         * A category that groups closing reasons, e.g. "Wirtschaftlichkeit" for several economic reasons
         */
        export interface ClosingReasonCategory {
            id?: string;
            /**
             * example:
             * Wirtschaftlichkeit
             */
            title?: string;
            lastUpdateTime?: string;
            creationTime?: string;
        }
        /**
         * Error response returned when a closing reason category is not found.
         */
        export interface ClosingReasonCategoryNotFoundResp {
            /**
             * example:
             * Closing reason category not found
             */
            message?: string;
        }
        export interface ClosingReasonCategoryPayload {
            /**
             * example:
             * Wirtschaftlichkeit
             */
            title: string;
        }
        /**
         * The reason's category, resolved when a flow template is read. Ignored on writes.
         */
        export interface ClosingReasonCategoryRef {
            id: string;
            title: string;
        }
        export interface ClosingReasonId {
            /**
             * example:
             * x739cew
             */
            id: string;
        }
        /**
         * Error response returned when a closing reason is not found.
         */
        export interface ClosingReasonNotFoundResp {
            /**
             * Human-readable message indicating the closing reason was not found.
             * example:
             * Closing reason with id 'xyz789' not found
             */
            message?: string;
        }
        export interface ClosingReasons {
            reasons: /* One Closing reason for a workflow */ ClosingReason[];
        }
        export interface ClosingReasonsIds {
            reasons: ClosingReasonId[];
        }
        export type ClosingReasonsStatus = "ACTIVE" | "INACTIVE";
        export interface Condition {
            id: string;
            /**
             * The name of the branch
             * example:
             * Branch 1
             */
            branch_name: string;
            logical_operator: "AND" | "OR";
            statements: Statement[] | null;
        }
        /**
         * Base schema for V2 flow templates. A flow template defines the structure of a workflow
         * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
         * as blueprints that can be instantiated as flow executions.
         *
         */
        export interface CreateFlowRevisionReq {
            /**
             * Unique identifier for the flow template, generated by the system.
             */
            id?: string;
            /**
             * Organization identifier that owns this flow template.
             */
            org_id?: string;
            /**
             * Display name for the workflow, shown to users in the UI.
             */
            name: string;
            /**
             * Optional detailed description of the workflow's purpose and behavior.
             */
            description?: string;
            /**
             * Portal-facing overrides of the flow name. Portal surfaces (the End Customer and Installer portals, and the builder's portal views) show the matching override instead of `name`; an absent key falls back to `name`. Has no effect on execution behaviour.
             */
            portal_titles?: {
                /**
                 * Flow title shown to end customers.
                 */
                ecp?: string;
                /**
                 * Flow title shown to installers.
                 */
                installer?: string;
            };
            trigger?: /**
             * example:
             * {
             *   "type": "automation",
             *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
             * }
             */
            Trigger;
            /**
             * Whether the workflow is enabled or not
             */
            enabled?: boolean;
            version?: /**
             * Version of the workflow schema.
             *
             * - `v1` – *Deprecated*. The initial version of workflows with limited structure and automation capabilities.
             * - `v2` – Linear workflows. Supports sequential task execution with basic automation triggers.
             * - `v3` – Advanced workflows. Adds support for branching logic (conditions), parallel paths, and enhanced automation features such as dynamic triggers and flow control.
             *
             * example:
             * 2
             */
            Version;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            created_at?: string;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            updated_at?: string;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            /**
             * Indicates whether this workflow is available for End Customer Portal or not. By default it's not.
             */
            available_in_ecp?: boolean;
            /**
             * Additional trigger configurations that can also start this flow.
             * Useful for flows that should be startable via multiple methods
             * (e.g., both automation AND manual). Each additional trigger may
             * target its own entity and may carry its own entry edge (an edge
             * whose `from_id` is the trigger's `id`); without an entry edge of
             * its own it starts the flow at the primary entry. Triggers must be
             * complementary — no two triggers on a flow may cover the same
             * entity and event.
             *
             */
            additional_triggers?: /**
             * example:
             * {
             *   "type": "automation",
             *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
             * }
             */
            Trigger[];
            phases?: Phase[];
            /**
             * Customer-facing progress segments layered on top of the flow graph. Stages are strictly ordered boundaries: the first is anchored at the trigger, every later one is an edge cut (or a legacy entry-node anchor whose in-edges form the cut). The array order is the boundary order and must match the graph. Per-node stage membership is always computed from the graph, never stored, and a run may end in any stage.
             */
            stages?: /* A customer-facing progress segment layered on top of the flow graph. Unlike phases (internal task grouping), stages exist to communicate progress to outside users (e.g. end customers) with a title and description. Stages form a strict total order; the array order is the boundary order and must match the graph. The first stage's entry node is always the trigger node. */ Stage[];
            tasks: Task[];
            edges: Edge[];
            closing_reasons?: /* One Closing reason for a workflow */ ClosingReason[];
            entity_sync?: /**
             * example:
             * {
             *   "trigger": {
             *     "event": "FlowStarted"
             *   },
             *   "target": {
             *     "entitySchema": "opportunity",
             *     "entityAttribute": "title"
             *   },
             *   "value": {
             *     "source": "workflow_name"
             *   }
             * }
             */
            EntitySync[];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            /**
             * Whether only a single closing reason can be selected
             */
            singleClosingReasonSelection?: boolean;
            /**
             * The manifest IDs associated with this workflow
             */
            _manifest?: string[];
            /**
             * When true, this is a linear flow: task enablement is computed at runtime from the graph — a task is enabled only when all of its direct predecessor tasks in its branch are done. This fully overrides any explicit per-task requirements.
             */
            linear?: boolean;
            context_settings?: /**
             * Where a flow runs, and where people see it.
             * A run is ALWAYS visible on the entities it runs on — the entity its trigger supplied and every context it picks up. That is not configurable: it is what running there means, and hiding a run from its own entity is what `visibility: background` is for.
             * `displays` lists ADDITIONAL entity kinds, reached by relation. It is written once and holds for every trigger: which entry point started a run says how it began, not who the process concerns. A flow that finance must see on the Account must be seen there whether it started from a web form or an inbound email.
             *
             */
            FlowContextSettings;
            /**
             * Non-blocking warnings for configuration limits the flow exceeds. Returned on read (get-flow) and on create/update responses. Size/count limits are soft: a flow exceeding them is still accepted and stored, and the violations are reported here so the UI can surface an informational banner. The flow is still fully editable and usable.
             */
            limit_warnings?: /* A configuration limit that the flow currently exceeds. Returned by the get-flow endpoint and by create/update responses so the UI can show a non-blocking banner. Size/count limit violations never cause a 400 — only structural errors do. The flow remains fully usable; users are encouraged to bring values within the limits. */ FlowLimitWarning[];
            /**
             * Non-blocking warnings about the flow's structure. Returned on read (get-flow) and on create/update responses, whether or not the client sends `client_supports_adv_loops`. A flow with structural warnings is still accepted and stored; the warnings are reported here so the UI can point the user at the part of the flow to fix. Ignored on write and never stored.
             */
            structural_warnings?: /* A structural problem the flow has that does not block a save. Returned by the get-flow endpoint and by create/update responses. Today the only one is errors.loop_id_after_exit: a loop connection can be reached from its loop's exit branch, so leaving the loop leads back into it. */ FlowStructuralWarning[];
            /**
             * Persisted preference for how the flow's task automations relate to the flow's `enabled` state. When `true`, task automations always mirror the flow: their enabled state is re-synced on every update and new task automations are created with the flow's current enabled state. When `false`, task automations are managed independently: updates never change their enabled state and new task automations are always created enabled, so a flow that is built or edited while disabled does not accumulate automations that stay off after the flow is re-enabled. When unset, legacy behavior applies: new task automations inherit the flow's enabled state and updates leave existing ones untouched. Safety: on updates that do NOT change `enabled`, the in-sync mode never re-enables automations that were disabled by the system (e.g. infinite-loop protection) — only a deliberate `enabled` flip on the flow re-arms those.
             */
            keep_task_automations_in_sync?: boolean;
            /**
             * If true, the flow is displayed in read-only mode in the UI
             */
            protected?: boolean;
            /**
             * Maximum number of executions of this flow that may start within one minute before the flow is disabled as a hot flow. When absent, the default of 60 applies (the default is not stored or returned). Bulk starts do not count.
             */
            max_starts_per_minute?: number;
            /**
             * The revision this content was published from. Returned only with `include_revision=true`. Ignored in requests.
             */
            revision_id?: string;
            /**
             * ISO timestamp of when the content was published. Returned only with `include_revision=true`. Ignored in requests.
             */
            published_at?: string;
            /**
             * User id of who published it, or `system`. Returned only with `include_revision=true`. Ignored in requests.
             */
            published_by?: string;
            disable_details?: /* Why and when the system disabled the flow. Written only by the system when it disables the flow (hot-flow protection), removed as soon as the flow is enabled again, and kept while the flow stays disabled. Ignored in requests: create, update, duplicate, draft saves and publishes never set it, and create and duplicate never carry it. */ FlowDisableDetails;
            /**
             * The latest revision the client knows. May be left out while the latest revision is the base revision. The save is refused with 409 when another revision is the latest.
             */
            parent_revision_id?: string;
            publish?: /* Publishes the saved revision in the same request. */ PublishSavedRevisionReq;
        }
        /**
         * Base schema for V2 flow templates. A flow template defines the structure of a workflow
         * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
         * as blueprints that can be instantiated as flow executions.
         *
         */
        export interface CreateFlowTemplate {
            /**
             * Unique identifier for the flow template, generated by the system.
             */
            id?: string;
            /**
             * Organization identifier that owns this flow template.
             */
            org_id?: string;
            /**
             * Display name for the workflow, shown to users in the UI.
             */
            name: string;
            /**
             * Optional detailed description of the workflow's purpose and behavior.
             */
            description?: string;
            /**
             * Portal-facing overrides of the flow name. Portal surfaces (the End Customer and Installer portals, and the builder's portal views) show the matching override instead of `name`; an absent key falls back to `name`. Has no effect on execution behaviour.
             */
            portal_titles?: {
                /**
                 * Flow title shown to end customers.
                 */
                ecp?: string;
                /**
                 * Flow title shown to installers.
                 */
                installer?: string;
            };
            trigger?: /**
             * example:
             * {
             *   "type": "automation",
             *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
             * }
             */
            Trigger;
            /**
             * Whether the workflow is enabled or not
             */
            enabled?: boolean;
            version?: /**
             * Version of the workflow schema.
             *
             * - `v1` – *Deprecated*. The initial version of workflows with limited structure and automation capabilities.
             * - `v2` – Linear workflows. Supports sequential task execution with basic automation triggers.
             * - `v3` – Advanced workflows. Adds support for branching logic (conditions), parallel paths, and enhanced automation features such as dynamic triggers and flow control.
             *
             * example:
             * 2
             */
            Version;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            created_at?: string;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            updated_at?: string;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            /**
             * Indicates whether this workflow is available for End Customer Portal or not. By default it's not.
             */
            available_in_ecp?: boolean;
            /**
             * Additional trigger configurations that can also start this flow.
             * Useful for flows that should be startable via multiple methods
             * (e.g., both automation AND manual). Each additional trigger may
             * target its own entity and may carry its own entry edge (an edge
             * whose `from_id` is the trigger's `id`); without an entry edge of
             * its own it starts the flow at the primary entry. Triggers must be
             * complementary — no two triggers on a flow may cover the same
             * entity and event.
             *
             */
            additional_triggers?: /**
             * example:
             * {
             *   "type": "automation",
             *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
             * }
             */
            Trigger[];
            phases?: Phase[];
            /**
             * Customer-facing progress segments layered on top of the flow graph. Stages are strictly ordered boundaries: the first is anchored at the trigger, every later one is an edge cut (or a legacy entry-node anchor whose in-edges form the cut). The array order is the boundary order and must match the graph. Per-node stage membership is always computed from the graph, never stored, and a run may end in any stage.
             */
            stages?: /* A customer-facing progress segment layered on top of the flow graph. Unlike phases (internal task grouping), stages exist to communicate progress to outside users (e.g. end customers) with a title and description. Stages form a strict total order; the array order is the boundary order and must match the graph. The first stage's entry node is always the trigger node. */ Stage[];
            tasks: Task[];
            edges: Edge[];
            closing_reasons?: /* One Closing reason for a workflow */ ClosingReason[];
            entity_sync?: /**
             * example:
             * {
             *   "trigger": {
             *     "event": "FlowStarted"
             *   },
             *   "target": {
             *     "entitySchema": "opportunity",
             *     "entityAttribute": "title"
             *   },
             *   "value": {
             *     "source": "workflow_name"
             *   }
             * }
             */
            EntitySync[];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            /**
             * Whether only a single closing reason can be selected
             */
            singleClosingReasonSelection?: boolean;
            /**
             * The manifest IDs associated with this workflow
             */
            _manifest?: string[];
            /**
             * When true, this is a linear flow: task enablement is computed at runtime from the graph — a task is enabled only when all of its direct predecessor tasks in its branch are done. This fully overrides any explicit per-task requirements.
             */
            linear?: boolean;
            context_settings?: /**
             * Where a flow runs, and where people see it.
             * A run is ALWAYS visible on the entities it runs on — the entity its trigger supplied and every context it picks up. That is not configurable: it is what running there means, and hiding a run from its own entity is what `visibility: background` is for.
             * `displays` lists ADDITIONAL entity kinds, reached by relation. It is written once and holds for every trigger: which entry point started a run says how it began, not who the process concerns. A flow that finance must see on the Account must be seen there whether it started from a web form or an inbound email.
             *
             */
            FlowContextSettings;
            /**
             * Non-blocking warnings for configuration limits the flow exceeds. Returned on read (get-flow) and on create/update responses. Size/count limits are soft: a flow exceeding them is still accepted and stored, and the violations are reported here so the UI can surface an informational banner. The flow is still fully editable and usable.
             */
            limit_warnings?: /* A configuration limit that the flow currently exceeds. Returned by the get-flow endpoint and by create/update responses so the UI can show a non-blocking banner. Size/count limit violations never cause a 400 — only structural errors do. The flow remains fully usable; users are encouraged to bring values within the limits. */ FlowLimitWarning[];
            /**
             * Non-blocking warnings about the flow's structure. Returned on read (get-flow) and on create/update responses, whether or not the client sends `client_supports_adv_loops`. A flow with structural warnings is still accepted and stored; the warnings are reported here so the UI can point the user at the part of the flow to fix. Ignored on write and never stored.
             */
            structural_warnings?: /* A structural problem the flow has that does not block a save. Returned by the get-flow endpoint and by create/update responses. Today the only one is errors.loop_id_after_exit: a loop connection can be reached from its loop's exit branch, so leaving the loop leads back into it. */ FlowStructuralWarning[];
            /**
             * Persisted preference for how the flow's task automations relate to the flow's `enabled` state. When `true`, task automations always mirror the flow: their enabled state is re-synced on every update and new task automations are created with the flow's current enabled state. When `false`, task automations are managed independently: updates never change their enabled state and new task automations are always created enabled, so a flow that is built or edited while disabled does not accumulate automations that stay off after the flow is re-enabled. When unset, legacy behavior applies: new task automations inherit the flow's enabled state and updates leave existing ones untouched. Safety: on updates that do NOT change `enabled`, the in-sync mode never re-enables automations that were disabled by the system (e.g. infinite-loop protection) — only a deliberate `enabled` flip on the flow re-arms those.
             */
            keep_task_automations_in_sync?: boolean;
            /**
             * If true, the flow is displayed in read-only mode in the UI
             */
            protected?: boolean;
            /**
             * Maximum number of executions of this flow that may start within one minute before the flow is disabled as a hot flow. When absent, the default of 60 applies (the default is not stored or returned). Bulk starts do not count.
             */
            max_starts_per_minute?: number;
        }
        export interface DecisionTask {
            id: string;
            name: string;
            description?: /* Longer information regarding Task */ StepDescription;
            journey?: StepJourney;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            /**
             * Fixed start date of the task (AL-3678): an ISO 8601 instant with an offset or `Z`. Until it is reached the running task is upcoming — visible, but no person may work on it. Only a manual task, an automation a person runs and a manual decision may carry either start date field; a template that sets one on any other kind is refused. A task with a delayed or relative schedule may carry neither: its timer runs it whatever the start date. `start_date_config` wins over it when both are set.
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            start_date?: string;
            start_date_config?: /* Relative start date of a task (AL-3678): `duration` `unit` after the most recent occurrence of the reference event. `THIS_TASK_LAST_COMPLETED` is the task's own previous completion (a loop's earlier pass); there is no wait while the reference event has not happened. Durations are positive whole numbers and are added as exact calendar time (no business days); `years` is not accepted. `TASK_FINISHED` must name another task that comes before this one in the flow: one reached by following the edges back from it, never a loop back edge, where the edge leaving a phase stands for every task in the phase. A task after it, on a parallel branch or later in its own loop is refused. Only a manual task, an automation a person runs and a manual decision may carry one. */ StartDateConfig;
            on_hold_config?: /* What happens when a person puts the running task on hold (AL-3320). `resume_after` is how long after that the task resumes in progress on its own and its assignees are notified; an absent one never resumes it. `reason` is why it is on hold: `disabled` (not asked), `optional` or `required`, and absent is `disabled`, so a task without the config asks for nothing and resumes only by hand, as before. A reason is typed (`text`), picked from `reason_options` (`options`) or either (`options_and_text`); an absent input is `text`. An input that offers options needs at least one while the reason is asked for. Only a manual task, a manual decision and an automation or AI task a person runs may carry it, and never a scheduled manual task. The config is stored as sent. */ OnHoldConfig;
            /**
             * requirements that need to be fulfilled in order to enable the task while flow instances are running
             */
            requirements?: /* describe the requirement for a task to be enabled */ EnableRequirement[];
            /**
             * When true, the task is required and users cannot skip it while the flow is running. Unrelated to `requirements`, which gate when a task becomes enabled. System-driven skips are unaffected — tasks on a not-taken decision branch, and automation tasks whose automation execution itself reports a skipped verdict (e.g. unmet trigger conditions). Only a manual task, or an automation or AI task whose `trigger_mode` is `manual` or absent, can carry it: on a decision or an automatic kind it is normalised to false on create, update and load.
             */
            required?: boolean;
            /**
             * When true, only the task's assignees may change its status while the flow is running, or choose its branch on a manual decision: a user named in `assigned_to`, a member of a group or partner organisation named there, or a user a variable assignment resolves to. Everyone else, org admins included, can see and reassign the task but not change its status. A task left without an assignee keeps its status until someone is assigned. Only a manual task or a decision with `trigger_mode: manual` can carry it: a create or update that sets it on any other kind, or on a scheduled manual task, is rejected.
             */
            only_assignee_can_complete?: boolean;
            /**
             * Checklist items from the task's party descriptions, derived by the server from the checklist markup (`ul[__lexicallisttype="check"] > li[data-subtask-id]`, nearest list ancestor) on every create, update and load — a client-supplied array is replaced. Parties are read in the order description, ecp, installer, partner and the first occurrence of an id wins; an id occurring twice in one task is rejected. An item is required only when it is marked `data-subtask-required="true"` in the markup, the task kind has a person action (a manual task, a decision with `trigger_mode: manual`, or an automation or AI task whose `trigger_mode` is `manual` or absent) and it lives in the co-worker or partner description. Required items gate task completion while the flow is running.
             */
            subtasks?: /* One checklist item of a task, derived from the checklist markup in the party descriptions. Identity is the stable data-subtask-id the editor mints into the markup. */ Subtask[];
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            ecp?: /* Details regarding ECP for the workflow step */ ECPDetails;
            installer?: /* Details regarding ECP for the workflow step */ ECPDetails;
            partner?: /* Details regarding partner for the workflow step */ PartnerDetails;
            /**
             * Order of the task's audience description tabs in the builder and during execution; the first tab shown opens by default. Keys not listed follow in the default order description, ecp, installer, partner, and audiences that are not enabled are skipped.
             */
            audience_order?: [
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?
            ];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            phase_id?: string;
            task_type: TaskType;
            trigger_mode: TriggerMode;
            conditions: Condition[];
            /**
             * When true, all branches with met conditions execute in parallel. When false, only the first branch with a met condition is executed. The default depends on the trigger mode: automatic decisions treat an absent field as true (backwards compatibility), while manual decisions require an explicit true before multiple branches can be selected at execution time (absent = single-select).
             */
            allow_parallel_execution?: boolean;
            schedule?: DelayedSchedule | RelativeSchedule;
            /**
             * The loops this decision owns, keyed by loop id. A loop id is unique in the template. A decision owns at most one loop.
             */
            loops?: {
                [name: string]: LoopDefinition;
            };
            /**
             * Superseded by `loops`.
             */
            loop_config?: {
                /**
                 * The id of the branch that will be looped
                 */
                loop_branch_id: string;
                /**
                 * The id of the branch that will be used to exit the loop
                 */
                exit_branch_id: string;
                /**
                 * Maximum number of iterations for the loop branch
                 */
                max_iterations: number;
            };
        }
        /**
         * Error response returned when a workflow definition or flow template is not found.
         */
        export interface DefinitionNotFoundResp {
            /**
             * Human-readable message indicating the resource was not found.
             * example:
             * Definition with id 'abc123' not found
             */
            message?: string;
        }
        export interface DelayedSchedule {
            mode: "delayed";
            duration: number;
            unit: TimeUnit;
        }
        /**
         * Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date.
         */
        export interface DueDateConfig {
            duration: number;
            unit: TimeUnit;
            type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE";
            task_id?: string;
            phase_id?: string;
        }
        /**
         * Configuration for calculating a due date dynamically based on workflow events.
         * The due date is computed by adding a duration (numberOfUnits + timePeriod) to
         * a reference point defined by actionTypeCondition (e.g., when workflow started,
         * when a step closed, or when a phase finished).
         *
         */
        export interface DynamicDueDate {
            /**
             * Number of time units to add to the reference point.
             */
            numberOfUnits: number;
            timePeriod: TimeUnit;
            actionTypeCondition: "WORKFLOW_STARTED" | "STEP_CLOSED" | "PHASE_FINISHED";
            stepId?: string;
            phaseId?: string;
        }
        /**
         * Details regarding ECP for the workflow step
         */
        export interface ECPDetails {
            enabled?: boolean;
            label?: string;
            description?: string;
            journey?: StepJourney;
        }
        export interface Edge {
            id: string;
            /**
             * Source node of the edge: a task id, a phase id, the literal `trigger`
             * (the primary trigger's entry edge), or an additional trigger's `id`
             * (that trigger's own entry edge — allowing the flow to start at a
             * different node depending on which trigger fired).
             *
             */
            from_id: string;
            to_id?: string | null;
            condition_id?: string;
            /**
             * The loop this edge loops back in. Set on loop back edges only.
             */
            loop_id?: string;
            /**
             * Indicates a default case for a decision task. Only decision task edges can have this field and the flow advances using this edge if no conditions are met.
             */
            none_met?: boolean;
        }
        /**
         * Whether the person running a semi-automated send-email step may adjust the email before it goes out, and what they may adjust. Meaningful only on a task a person triggers — the engine's own dispatch has nobody to review — so the template healer clears it from an `automatic` task. With `enabled` false the email is sent exactly as configured and the person only triggers it.
         */
        export interface EmailReviewConfig {
            enabled?: boolean;
            /**
             * The assignee may attach documents from the task's entity at execution, in addition to whatever the configured rules match.
             */
            allow_document_selection?: boolean;
            /**
             * The assignee may rewrite the rendered subject and body. They edit the rendered text, not the template, so the template is unchanged and other flows using it are unaffected.
             */
            allow_subject_and_body_edit?: boolean;
        }
        /**
         * describe the requirement for a task to be enabled
         */
        export interface EnableRequirement {
            /**
             * The id of the task that it points to
             */
            task_id?: string;
            /**
             * The id of the phase that it points to
             */
            phase_id?: string;
            when: "TASK_FINISHED" | "PHASE_FINISHED";
        }
        /**
         * example:
         * {
         *   "trigger": {
         *     "event": "FlowStarted"
         *   },
         *   "target": {
         *     "entitySchema": "opportunity",
         *     "entityAttribute": "title"
         *   },
         *   "value": {
         *     "source": "workflow_name"
         *   }
         * }
         */
        export interface EntitySync {
            /**
             * Trigger configuration that determines when entity sync occurs.
             * Contains the event type and optional filter to target specific tasks/phases.
             *
             */
            trigger: {
                /**
                 * Event or condition that triggers the entity sync.
                 * Direct triggers match EventBridge event names (PascalCase).
                 * Status triggers are deduced from event + entity status combination.
                 *
                 */
                event: "FlowStarted" | "FlowCompleted" | "FlowCancelled" | "FlowReopened" | "FlowDeleted" | "FlowAssigned" | "FlowDueDateChanged" | "FlowContextsChanged" | "TaskUpdated" | "CurrTaskChanged" | "TaskCompleted" | "TaskSkipped" | "TaskMarkedInProgress" | "TaskMarkedOnHold" | "PhaseUpdated" | "PhaseCompleted" | "PhaseSkipped" | "PhaseMarkedInProgress";
                /**
                 * Optional filter to target specific tasks or phases.
                 * Specify either task_template_id OR phase_template_id (mutually exclusive).
                 * If omitted, trigger applies to all tasks/phases.
                 *
                 */
                filter?: {
                    /**
                     * Target a specific task by its template ID (stable across executions)
                     */
                    task_template_id?: string;
                    /**
                     * Target a specific phase by its template ID (stable across executions)
                     */
                    phase_template_id?: string;
                };
            };
            value: {
                source: "workflow_name" | "workflow_status" | "workflow_assigned_to" | "task_name" | "task_status" | "task_assigned_to" | "phase_name" | "phase_status" | "phase_assigned_to" | "custom_value";
                value?: string;
            };
            target: {
                /**
                 * example:
                 * opportunity
                 */
                entitySchema: string;
                /**
                 * example:
                 * title
                 */
                entityAttribute: string;
            };
        }
        /**
         * Standard error response returned when an API request fails.
         */
        export interface ErrorResp {
            /**
             * Human-readable error message describing what went wrong.
             * example:
             * Invalid request body: name is required
             */
            message?: string;
        }
        export interface EvaluationSource {
            /**
             * The id of the action or trigger, or of the decision owning the loop a flow trait reads
             */
            id?: string;
            /**
             * Where the subject comes from: the run's trigger, an upstream action, or the running flow itself (`flow_runtime`, flow traits).
             *
             */
            origin?: "trigger" | "action" | "flow_runtime";
            /**
             * `trigger_source` (with origin `trigger`) marks a "started by" statement: the run's fired trigger is compared against the configured trigger ids in `values` — no entity attribute is involved.
             * `main_context` (with origin `trigger`, no `id`) marks a statement evaluated against the run's PRIMARY context: the fired trigger's entity, re-bound by any completed task that promotes its output to main context (`output_context.set_as_primary`). `schema` carries the subject's schema for attribute selection only — resolution is by the primary flag, never by schema.
             * `flow_trait` (with origin `flow_runtime`) marks a statement on a value of the running flow: `attribute` is the trait key, `id` and `attribute_sub_field` name its subject. `loop.iteration` is the lap a loop is in (1 on the first pass); `id` is the decision that owns the loop and `attribute_sub_field` the loop's id, a loop the evaluating decision is inside.
             * `linked_entity` (with origin `trigger`) marks a statement on an entity the flow's Contexts settings find by relation: `id` is a display rule the workflow uses (`context_settings.displays[].id` with `attach_to_contexts`) and `schema` its `entity_schema`. The engine resolves the rule from the run's main context when the decision runs. A rule matching no entity, or several, leaves the statement without an entity; it never falls back to the main context.
             *
             */
            origin_type?: "entity" | "workflow" | "journey_block" | "trigger_source" | "main_context" | "flow_trait" | "linked_entity";
            schema?: string;
            attribute?: string;
            attribute_type?: "string" | "text" | "number" | "boolean" | "date" | "datetime" | "tags" | "country" | "email" | "phone" | "product" | "price" | "status" | "relation" | "multiselect" | "select" | "radio" | "relation_user" | "purpose" | "label" | "message_email_address" | "consent";
            attribute_repeatable?: boolean;
            attribute_operation?: "all" | "updated" | "added" | "deleted";
            /**
             * Multi-attribute mode. When present and length > 1, the statement is
             * evaluated against every listed attribute and combined via
             * `attributes_match`. All listed attributes must share the same
             * `attribute_type`. Mutually exclusive with `attribute_sub_field`,
             * `date_offset`, and `attribute_operation`. When absent or length === 1,
             * the legacy `attribute` field is used.
             *
             */
            attributes?: [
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
             * Inner connector across `attributes`. `any` (default) means at least
             * one attribute must satisfy the operator; `all` means every attribute
             * must satisfy it. Ignored when `attributes` is absent or has length < 2.
             *
             */
            attributes_match?: "any" | "all";
            /**
             * For complex attribute types, specifies which sub-field to extract (e.g., "address", "name", "email_type"); for the flow trait `loop.iteration`, the loop id
             */
            attribute_sub_field?: string;
            /**
             * Offset to apply to the source date value before comparison (e.g., +18 years for age check, +30 days for expiry)
             */
            date_offset?: {
                /**
                 * Number of units to offset
                 */
                amount?: number;
                /**
                 * Unit of the offset
                 */
                unit?: "days" | "months" | "years";
            };
        }
        /**
         * Where a flow runs, and where people see it.
         * A run is ALWAYS visible on the entities it runs on — the entity its trigger supplied and every context it picks up. That is not configurable: it is what running there means, and hiding a run from its own entity is what `visibility: background` is for.
         * `displays` lists ADDITIONAL entity kinds, reached by relation. It is written once and holds for every trigger: which entry point started a run says how it began, not who the process concerns. A flow that finance must see on the Account must be seen there whether it started from a web form or an inbound email.
         *
         */
        export interface FlowContextSettings {
            /**
             * `entity_views` — the flow appears on entity pages, table views and the portal, as decided by `displays`.
             * `background` — the flow is hidden from every entity view. It runs and records exactly the same way; only the surfaces are suppressed.
             *
             */
            visibility?: "entity_views" | "background";
            main_context?: /**
             * Which of a flow's contexts owns the run: the entity conditions, automations and entity sync resolve against by default.
             * ABSENT means the default — the primary trigger's entity. A flow has ONE main context, not one per trigger (STABLE360-13503): a run started by another trigger resolves the default among the starting entity's relations, first match, falling back to the starting entity — exactly as a configured schema would be. Setting it explicitly is for when the primary trigger's entity is not the one the flow is about.
             * This decides the STARTING main context only. A task with `output_context.set_as_primary` still moves it mid-run; the setting seeds the run and the graph moves it from there.
             *
             */
            MainContextSetting;
            /**
             * Additional entity kinds this flow is visible on, beyond the entities it runs on. Empty or absent means it is seen only where it runs.
             * ORDERED. An entry may anchor (`from`) only on the main context or on an EARLIER entry. That ordering is what makes a cycle (contact anchored on account anchored on contact) unrepresentable rather than something to detect at runtime.
             *
             */
            displays?: /**
             * One additional entity kind the flow should be visible on, found by relation from the main context or from an earlier entry.
             * An entity reached this way has no context of its own: it shows the main context's run, and acting on it acts on the main context. Nothing is copied and no second run starts.
             * There is no `enabled` flag and no entry for an entity the flow already runs on. An entry exists because someone wants the flow seen there; remove it to stop. Whether an entity is a context at all is decided by the trigger, by a task's `output_context`, or by `attach_to_contexts` below — never by a display setting.
             *
             */
            FlowDisplayRule[];
        }
        /**
         * Why and when the system disabled the flow. Written only by the system when it disables the flow (hot-flow protection), removed as soon as the flow is enabled again, and kept while the flow stays disabled. Ignored in requests: create, update, duplicate, draft saves and publishes never set it, and create and duplicate never carry it.
         */
        export interface FlowDisableDetails {
            /**
             * Who disabled the flow.
             */
            disabled_by: "system";
            /**
             * Why the flow was disabled. `hot_flow`: more executions started within one minute than `max_starts_per_minute` allows. More reasons may be added.
             */
            reason: "hot_flow";
            /**
             * ISO timestamp of when the flow was disabled.
             * example:
             * 2026-11-24T12:01:13.000Z
             */
            disabled_at: string; // date-time
            /**
             * The limit of starts within one minute that applied when the flow was disabled.
             */
            max_starts_per_minute: number;
        }
        /**
         * One additional entity kind the flow should be visible on, found by relation from the main context or from an earlier entry.
         * An entity reached this way has no context of its own: it shows the main context's run, and acting on it acts on the main context. Nothing is copied and no second run starts.
         * There is no `enabled` flag and no entry for an entity the flow already runs on. An entry exists because someone wants the flow seen there; remove it to stop. Whether an entity is a context at all is decided by the trigger, by a task's `output_context`, or by `attach_to_contexts` below — never by a display setting.
         *
         */
        export interface FlowDisplayRule {
            id: string;
            /**
             * The schema of the entity this rule is about.
             */
            entity_schema: string;
            from?: /**
             * Where an entry starts looking. Absent means `main_context`.
             * A ROLE, not a schema: an entry anchored on `main_context` follows the primary when a task promotes another entity, where naming a schema would freeze it on the old one.
             *
             */
            FlowRuleAnchor;
            /**
             * Relation `_tags` to match (`family:label` form supported). Absent or empty matches every relation of `entity_schema`.
             *
             */
            relation_labels?: string[];
            /**
             * Governs CONTEXT. When true the matched entity is added to the run's contexts, so later rules can anchor on it and conditions, entity sync and task automations can address it. Resolved by the ENGINE — at start and whenever the contexts change — never as a side effect of rendering, which would make a run's context set depend on who opened which page.
             * A context must resolve to one entity: when several match, none is attached. Display is unaffected and still shows all of them.
             *
             */
            attach_to_contexts?: boolean;
        }
        /**
         * A configuration limit that the flow currently exceeds. Returned by the get-flow endpoint and by create/update responses so the UI can show a non-blocking banner. Size/count limit violations never cause a 400 — only structural errors do. The flow remains fully usable; users are encouraged to bring values within the limits.
         */
        export interface FlowLimitWarning {
            /**
             * i18n key identifying the exceeded limit (e.g. errors.task_max_incoming_edges).
             */
            i18nKey: string;
            /**
             * Human-readable description of the exceeded limit.
             */
            message: string;
            /**
             * The configured maximum for this limit.
             */
            max: number;
            /**
             * The actual value the flow currently has for this limit (e.g. the actual number of incoming connections).
             */
            current?: number;
            /**
             * ID of the task/node the limit applies to, when applicable.
             */
            node_id?: string;
            task_name?: string;
            branch_name?: string;
            /**
             * Name of the AI-agent parameter the limit applies to, when applicable.
             */
            param_name?: string;
            /**
             * JSON path within the flow to the offending value.
             */
            path: any[];
        }
        /**
         * A revision of a flow, without its content.
         */
        export interface FlowRevision {
            revision_id: string;
            created_at: string; // date-time
            /**
             * User id, or `system`.
             */
            created_by: string;
            /**
             * What saved the revision.
             */
            source: "builder" | "api" | "blueprint_sync" | "system";
            /**
             * The latest revision when this one was saved.
             */
            parent_revision_id?: string;
            /**
             * The revision that recorded the flow as it was before it had revisions.
             */
            is_base: boolean;
            name?: string;
            description?: string;
            /**
             * Set once the revision was published. The time of its last publish.
             */
            published_at?: string; // date-time
            /**
             * User id, or `system`.
             */
            published_by?: string;
            flow: /**
             * Base schema for V2 flow templates. A flow template defines the structure of a workflow
             * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
             * as blueprints that can be instantiated as flow executions.
             *
             */
            FlowTemplate;
        }
        export interface FlowRevisionList {
            results: /* A revision of a flow, without its content. */ FlowRevisionMetadata[];
            /**
             * Present when there are older revisions.
             */
            next_cursor?: string;
            /**
             * The revisions the flow points to. Empty for a flow without revisions.
             */
            meta: {
                latest_revision_id?: string;
                /**
                 * Left out while the flow was saved without a publish since.
                 */
                published_revision_id?: string;
                /**
                 * The revision that was published before the current one.
                 */
                previous_published_revision_id?: string;
                base_revision_id?: string;
            };
        }
        /**
         * A revision of a flow, without its content.
         */
        export interface FlowRevisionMetadata {
            revision_id: string;
            created_at: string; // date-time
            /**
             * User id, or `system`.
             */
            created_by: string;
            /**
             * What saved the revision.
             */
            source: "builder" | "api" | "blueprint_sync" | "system";
            /**
             * The latest revision when this one was saved.
             */
            parent_revision_id?: string;
            /**
             * The revision that recorded the flow as it was before it had revisions.
             */
            is_base: boolean;
            name?: string;
            description?: string;
            /**
             * Set once the revision was published. The time of its last publish.
             */
            published_at?: string; // date-time
            /**
             * User id, or `system`.
             */
            published_by?: string;
        }
        /**
         * Where an entry starts looking. Absent means `main_context`.
         * A ROLE, not a schema: an entry anchored on `main_context` follows the primary when a task promotes another entity, where naming a schema would freeze it on the old one.
         *
         */
        export type FlowRuleAnchor = /**
         * Where an entry starts looking. Absent means `main_context`.
         * A ROLE, not a schema: an entry anchored on `main_context` follows the primary when a task promotes another entity, where naming a schema would freeze it on the old one.
         *
         */
        /* The run's primary context, whatever it currently is. */ MainContextAnchor | /**
         * An earlier entry in `displays`, by its id: this entry searches from whatever that one matched. Chaining ticket -> contact -> account this way keeps both hops DISPLAY-only; making the contact a real context first is a separate decision (`attach_to_contexts`), not a prerequisite for reaching the account.
         *
         */
        RuleAnchor;
        /**
         * A structural problem the flow has that does not block a save. Returned by the get-flow endpoint and by create/update responses. Today the only one is errors.loop_id_after_exit: a loop connection can be reached from its loop's exit branch, so leaving the loop leads back into it.
         */
        export interface FlowStructuralWarning {
            /**
             * i18n key identifying the warning (e.g. errors.loop_id_after_exit).
             */
            i18nKey: string;
            /**
             * Human-readable description of the warning.
             */
            message: string;
            /**
             * ID of the task or phase the warning points at, when applicable.
             */
            node_id?: string;
            /**
             * ID of the edge the warning points at, when applicable.
             */
            edge_id?: string;
            /**
             * JSON path within the flow to the offending element.
             */
            path: any[];
        }
        /**
         * Base schema for V2 flow templates. A flow template defines the structure of a workflow
         * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
         * as blueprints that can be instantiated as flow executions.
         *
         */
        export interface FlowTemplate {
            /**
             * Unique identifier for the flow template, generated by the system.
             */
            id?: string;
            /**
             * Organization identifier that owns this flow template.
             */
            org_id?: string;
            /**
             * Display name for the workflow, shown to users in the UI.
             */
            name: string;
            /**
             * Optional detailed description of the workflow's purpose and behavior.
             */
            description?: string;
            /**
             * Portal-facing overrides of the flow name. Portal surfaces (the End Customer and Installer portals, and the builder's portal views) show the matching override instead of `name`; an absent key falls back to `name`. Has no effect on execution behaviour.
             */
            portal_titles?: {
                /**
                 * Flow title shown to end customers.
                 */
                ecp?: string;
                /**
                 * Flow title shown to installers.
                 */
                installer?: string;
            };
            trigger?: /**
             * example:
             * {
             *   "type": "automation",
             *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
             * }
             */
            Trigger;
            /**
             * Whether the workflow is enabled or not
             */
            enabled?: boolean;
            version?: /**
             * Version of the workflow schema.
             *
             * - `v1` – *Deprecated*. The initial version of workflows with limited structure and automation capabilities.
             * - `v2` – Linear workflows. Supports sequential task execution with basic automation triggers.
             * - `v3` – Advanced workflows. Adds support for branching logic (conditions), parallel paths, and enhanced automation features such as dynamic triggers and flow control.
             *
             * example:
             * 2
             */
            Version;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            created_at?: string;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            updated_at?: string;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            /**
             * Indicates whether this workflow is available for End Customer Portal or not. By default it's not.
             */
            available_in_ecp?: boolean;
            /**
             * Additional trigger configurations that can also start this flow.
             * Useful for flows that should be startable via multiple methods
             * (e.g., both automation AND manual). Each additional trigger may
             * target its own entity and may carry its own entry edge (an edge
             * whose `from_id` is the trigger's `id`); without an entry edge of
             * its own it starts the flow at the primary entry. Triggers must be
             * complementary — no two triggers on a flow may cover the same
             * entity and event.
             *
             */
            additional_triggers?: /**
             * example:
             * {
             *   "type": "automation",
             *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
             * }
             */
            Trigger[];
            phases?: Phase[];
            /**
             * Customer-facing progress segments layered on top of the flow graph. Stages are strictly ordered boundaries: the first is anchored at the trigger, every later one is an edge cut (or a legacy entry-node anchor whose in-edges form the cut). The array order is the boundary order and must match the graph. Per-node stage membership is always computed from the graph, never stored, and a run may end in any stage.
             */
            stages?: /* A customer-facing progress segment layered on top of the flow graph. Unlike phases (internal task grouping), stages exist to communicate progress to outside users (e.g. end customers) with a title and description. Stages form a strict total order; the array order is the boundary order and must match the graph. The first stage's entry node is always the trigger node. */ Stage[];
            tasks: Task[];
            edges: Edge[];
            closing_reasons?: /* One Closing reason for a workflow */ ClosingReason[];
            entity_sync?: /**
             * example:
             * {
             *   "trigger": {
             *     "event": "FlowStarted"
             *   },
             *   "target": {
             *     "entitySchema": "opportunity",
             *     "entityAttribute": "title"
             *   },
             *   "value": {
             *     "source": "workflow_name"
             *   }
             * }
             */
            EntitySync[];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            /**
             * Whether only a single closing reason can be selected
             */
            singleClosingReasonSelection?: boolean;
            /**
             * The manifest IDs associated with this workflow
             */
            _manifest?: string[];
            /**
             * When true, this is a linear flow: task enablement is computed at runtime from the graph — a task is enabled only when all of its direct predecessor tasks in its branch are done. This fully overrides any explicit per-task requirements.
             */
            linear?: boolean;
            context_settings?: /**
             * Where a flow runs, and where people see it.
             * A run is ALWAYS visible on the entities it runs on — the entity its trigger supplied and every context it picks up. That is not configurable: it is what running there means, and hiding a run from its own entity is what `visibility: background` is for.
             * `displays` lists ADDITIONAL entity kinds, reached by relation. It is written once and holds for every trigger: which entry point started a run says how it began, not who the process concerns. A flow that finance must see on the Account must be seen there whether it started from a web form or an inbound email.
             *
             */
            FlowContextSettings;
            /**
             * Non-blocking warnings for configuration limits the flow exceeds. Returned on read (get-flow) and on create/update responses. Size/count limits are soft: a flow exceeding them is still accepted and stored, and the violations are reported here so the UI can surface an informational banner. The flow is still fully editable and usable.
             */
            limit_warnings?: /* A configuration limit that the flow currently exceeds. Returned by the get-flow endpoint and by create/update responses so the UI can show a non-blocking banner. Size/count limit violations never cause a 400 — only structural errors do. The flow remains fully usable; users are encouraged to bring values within the limits. */ FlowLimitWarning[];
            /**
             * Non-blocking warnings about the flow's structure. Returned on read (get-flow) and on create/update responses, whether or not the client sends `client_supports_adv_loops`. A flow with structural warnings is still accepted and stored; the warnings are reported here so the UI can point the user at the part of the flow to fix. Ignored on write and never stored.
             */
            structural_warnings?: /* A structural problem the flow has that does not block a save. Returned by the get-flow endpoint and by create/update responses. Today the only one is errors.loop_id_after_exit: a loop connection can be reached from its loop's exit branch, so leaving the loop leads back into it. */ FlowStructuralWarning[];
            /**
             * Persisted preference for how the flow's task automations relate to the flow's `enabled` state. When `true`, task automations always mirror the flow: their enabled state is re-synced on every update and new task automations are created with the flow's current enabled state. When `false`, task automations are managed independently: updates never change their enabled state and new task automations are always created enabled, so a flow that is built or edited while disabled does not accumulate automations that stay off after the flow is re-enabled. When unset, legacy behavior applies: new task automations inherit the flow's enabled state and updates leave existing ones untouched. Safety: on updates that do NOT change `enabled`, the in-sync mode never re-enables automations that were disabled by the system (e.g. infinite-loop protection) — only a deliberate `enabled` flip on the flow re-arms those.
             */
            keep_task_automations_in_sync?: boolean;
            /**
             * If true, the flow is displayed in read-only mode in the UI
             */
            protected?: boolean;
            /**
             * Maximum number of executions of this flow that may start within one minute before the flow is disabled as a hot flow. When absent, the default of 60 applies (the default is not stored or returned). Bulk starts do not count.
             */
            max_starts_per_minute?: number;
            /**
             * The revision this content was published from. Returned only with `include_revision=true`. Ignored in requests.
             */
            revision_id?: string;
            /**
             * ISO timestamp of when the content was published. Returned only with `include_revision=true`. Ignored in requests.
             */
            published_at?: string;
            /**
             * User id of who published it, or `system`. Returned only with `include_revision=true`. Ignored in requests.
             */
            published_by?: string;
            disable_details?: /* Why and when the system disabled the flow. Written only by the system when it disables the flow (hot-flow protection), removed as soon as the flow is enabled again, and kept while the flow stays disabled. Ignored in requests: create, update, duplicate, draft saves and publishes never set it, and create and duplicate never carry it. */ FlowDisableDetails;
        }
        /**
         * Base schema for V2 flow templates. A flow template defines the structure of a workflow
         * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
         * as blueprints that can be instantiated as flow executions.
         *
         */
        export interface FlowTemplateBase {
            /**
             * Unique identifier for the flow template, generated by the system.
             */
            id?: string;
            /**
             * Organization identifier that owns this flow template.
             */
            org_id?: string;
            /**
             * Display name for the workflow, shown to users in the UI.
             */
            name: string;
            /**
             * Optional detailed description of the workflow's purpose and behavior.
             */
            description?: string;
            /**
             * Portal-facing overrides of the flow name. Portal surfaces (the End Customer and Installer portals, and the builder's portal views) show the matching override instead of `name`; an absent key falls back to `name`. Has no effect on execution behaviour.
             */
            portal_titles?: {
                /**
                 * Flow title shown to end customers.
                 */
                ecp?: string;
                /**
                 * Flow title shown to installers.
                 */
                installer?: string;
            };
            trigger?: /**
             * example:
             * {
             *   "type": "automation",
             *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
             * }
             */
            Trigger;
            /**
             * Whether the workflow is enabled or not
             */
            enabled?: boolean;
            version?: /**
             * Version of the workflow schema.
             *
             * - `v1` – *Deprecated*. The initial version of workflows with limited structure and automation capabilities.
             * - `v2` – Linear workflows. Supports sequential task execution with basic automation triggers.
             * - `v3` – Advanced workflows. Adds support for branching logic (conditions), parallel paths, and enhanced automation features such as dynamic triggers and flow control.
             *
             * example:
             * 2
             */
            Version;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            created_at?: string;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            updated_at?: string;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            /**
             * Indicates whether this workflow is available for End Customer Portal or not. By default it's not.
             */
            available_in_ecp?: boolean;
            /**
             * Additional trigger configurations that can also start this flow.
             * Useful for flows that should be startable via multiple methods
             * (e.g., both automation AND manual). Each additional trigger may
             * target its own entity and may carry its own entry edge (an edge
             * whose `from_id` is the trigger's `id`); without an entry edge of
             * its own it starts the flow at the primary entry. Triggers must be
             * complementary — no two triggers on a flow may cover the same
             * entity and event.
             *
             */
            additional_triggers?: /**
             * example:
             * {
             *   "type": "automation",
             *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
             * }
             */
            Trigger[];
            phases?: Phase[];
            /**
             * Customer-facing progress segments layered on top of the flow graph. Stages are strictly ordered boundaries: the first is anchored at the trigger, every later one is an edge cut (or a legacy entry-node anchor whose in-edges form the cut). The array order is the boundary order and must match the graph. Per-node stage membership is always computed from the graph, never stored, and a run may end in any stage.
             */
            stages?: /* A customer-facing progress segment layered on top of the flow graph. Unlike phases (internal task grouping), stages exist to communicate progress to outside users (e.g. end customers) with a title and description. Stages form a strict total order; the array order is the boundary order and must match the graph. The first stage's entry node is always the trigger node. */ Stage[];
            tasks: Task[];
            edges: Edge[];
            closing_reasons?: /* One Closing reason for a workflow */ ClosingReason[];
            entity_sync?: /**
             * example:
             * {
             *   "trigger": {
             *     "event": "FlowStarted"
             *   },
             *   "target": {
             *     "entitySchema": "opportunity",
             *     "entityAttribute": "title"
             *   },
             *   "value": {
             *     "source": "workflow_name"
             *   }
             * }
             */
            EntitySync[];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            /**
             * Whether only a single closing reason can be selected
             */
            singleClosingReasonSelection?: boolean;
            /**
             * The manifest IDs associated with this workflow
             */
            _manifest?: string[];
            /**
             * When true, this is a linear flow: task enablement is computed at runtime from the graph — a task is enabled only when all of its direct predecessor tasks in its branch are done. This fully overrides any explicit per-task requirements.
             */
            linear?: boolean;
            context_settings?: /**
             * Where a flow runs, and where people see it.
             * A run is ALWAYS visible on the entities it runs on — the entity its trigger supplied and every context it picks up. That is not configurable: it is what running there means, and hiding a run from its own entity is what `visibility: background` is for.
             * `displays` lists ADDITIONAL entity kinds, reached by relation. It is written once and holds for every trigger: which entry point started a run says how it began, not who the process concerns. A flow that finance must see on the Account must be seen there whether it started from a web form or an inbound email.
             *
             */
            FlowContextSettings;
            /**
             * Non-blocking warnings for configuration limits the flow exceeds. Returned on read (get-flow) and on create/update responses. Size/count limits are soft: a flow exceeding them is still accepted and stored, and the violations are reported here so the UI can surface an informational banner. The flow is still fully editable and usable.
             */
            limit_warnings?: /* A configuration limit that the flow currently exceeds. Returned by the get-flow endpoint and by create/update responses so the UI can show a non-blocking banner. Size/count limit violations never cause a 400 — only structural errors do. The flow remains fully usable; users are encouraged to bring values within the limits. */ FlowLimitWarning[];
            /**
             * Non-blocking warnings about the flow's structure. Returned on read (get-flow) and on create/update responses, whether or not the client sends `client_supports_adv_loops`. A flow with structural warnings is still accepted and stored; the warnings are reported here so the UI can point the user at the part of the flow to fix. Ignored on write and never stored.
             */
            structural_warnings?: /* A structural problem the flow has that does not block a save. Returned by the get-flow endpoint and by create/update responses. Today the only one is errors.loop_id_after_exit: a loop connection can be reached from its loop's exit branch, so leaving the loop leads back into it. */ FlowStructuralWarning[];
            /**
             * Persisted preference for how the flow's task automations relate to the flow's `enabled` state. When `true`, task automations always mirror the flow: their enabled state is re-synced on every update and new task automations are created with the flow's current enabled state. When `false`, task automations are managed independently: updates never change their enabled state and new task automations are always created enabled, so a flow that is built or edited while disabled does not accumulate automations that stay off after the flow is re-enabled. When unset, legacy behavior applies: new task automations inherit the flow's enabled state and updates leave existing ones untouched. Safety: on updates that do NOT change `enabled`, the in-sync mode never re-enables automations that were disabled by the system (e.g. infinite-loop protection) — only a deliberate `enabled` flip on the flow re-arms those.
             */
            keep_task_automations_in_sync?: boolean;
            /**
             * If true, the flow is displayed in read-only mode in the UI
             */
            protected?: boolean;
            /**
             * Maximum number of executions of this flow that may start within one minute before the flow is disabled as a hot flow. When absent, the default of 60 applies (the default is not stored or returned). Bulk starts do not count.
             */
            max_starts_per_minute?: number;
        }
        /**
         * Short unique id (length 8) to identify the Flow Template.
         * example:
         * 7hj28akg
         */
        export type FlowTemplateId = string;
        export interface FlowTemplatesList {
            results: /**
             * Base schema for V2 flow templates. A flow template defines the structure of a workflow
             * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
             * as blueprints that can be instantiated as flow executions.
             *
             */
            FlowTemplate[];
        }
        /**
         * One kind of change a save would make to a flow template before storing it.
         */
        export interface FlowValidationChange {
            /**
             * What is changed, e.g. a repaired defect such as `missing_on_failure` or `orphaned_target_edge`, or a normalization such as `decision_schedule_without_timer`.
             * example:
             * missing_on_failure
             */
            code: string;
            /**
             * How many times the save would make this change.
             */
            count: number;
        }
        /**
         * One problem found in a flow template.
         */
        export interface FlowValidationIssue {
            /**
             * Stable identifier of the problem, e.g. a validation rule id such as `every_task_reachable`, or `automation_reference_missing`. Clients should branch on it, not on `message`.
             * example:
             * automation_reference_missing
             */
            code: string;
            /**
             * `error` in `issues`: the save would be refused. `warning` in `warnings`: it would not.
             */
            severity: "error" | "warning";
            /**
             * Human-readable description of the problem.
             */
            message: string;
            /**
             * JSON path within the flow to the offending element, when known.
             */
            path: any[];
            /**
             * ID of the task or phase the problem is on, when applicable.
             */
            node_id?: string;
            /**
             * ID of the edge the problem is on, when applicable.
             */
            edge_id?: string;
            /**
             * How to fix the problem, for the problems that have a known fix.
             */
            suggestion?: string;
        }
        /**
         * What a save of a flow template would do with it, from `validateFlowTemplate`.
         */
        export interface FlowValidationResult {
            /**
             * Whether a save of the template would be accepted. False exactly when `issues` is not empty.
             */
            valid: boolean;
            /**
             * What a save would refuse the template for.
             */
            issues: /* One problem found in a flow template. */ FlowValidationIssue[];
            /**
             * Problems that do not block a save: limits a save without `enforce_limits` lets through, structural warnings, problems the stored flow already has, and save checks that are only logged for now and may refuse a save later. Empty when the template is refused.
             */
            warnings: /* One problem found in a flow template. */ FlowValidationIssue[];
            /**
             * What the save would change in the template before storing it: repairs of its structure and normalizations. Empty when the template is refused.
             */
            changes: /* One kind of change a save would make to a flow template before storing it. */ FlowValidationChange[];
        }
        export interface ImmediateSchedule {
            mode?: "immediate";
        }
        export type ItemType = "STEP" | "SECTION";
        export interface JourneyAutomationTrigger {
            id?: string;
            type: "journey_automation";
            /**
             * Schema of the main entity where flow will be triggered. The entity will be picked from automation context.
             */
            entity_schema?: string;
        }
        export interface JourneyContextParameter {
            /**
             * The journey context parameter key (paramKey in the journey's contextSchema)
             */
            key: string;
            /**
             * The value to pass for the parameter when launching the journey
             */
            value: string;
        }
        /**
         * One place a flow template task presets one of the requested context parameters.
         */
        export interface JourneyContextUsage {
            kind: "workflow-task";
            resource: {
                type: "workflow_template";
                /**
                 * Flow template id.
                 */
                id: string;
                /**
                 * Flow template name, when the template has one.
                 */
                name?: string;
            };
            /**
             * Present only when the matching task carries an id and/or a name.
             */
            location?: {
                task_id?: string;
                task_name?: string;
            };
            matched_as: {
                dialect: "name";
                /**
                 * The bare parameter key, e.g. `origin` — never a `journey_context.origin`-style prefixed token. Unlike every sibling adapter, this service stores the reference structurally in a typed field (`tasks[].journey.context_parameters[].key`), so the prefixed path string never appears in the stored record; `dialect: name` already tells the caller how to interpret `token`.
                 */
                token: string;
                /**
                 * Debugging path into the flow template where the match was found, e.g. `tasks[0].journey.context_parameters[1].key`. Not stable across edits to the template.
                 */
                at: string;
            };
            /**
             * Omitted when the underlying flow template has no id: a link built from an empty id could not resolve, so none is included. The usage row itself is still reported.
             */
            link_hint?: {
                route: "workflows-hub-flow";
                params: {
                    template_id: string;
                };
            };
        }
        /**
         * Request payload for getJourneyContextUsages.
         */
        export interface JourneyContextUsagesReq {
            /**
             * Journey whose context parameters are being checked for usage.
             */
            journey_id: string;
            /**
             * Context parameter keys to look for, as plain strings.
             */
            param_keys: string[];
            /**
             * Accepted and ignored. This service stores context references by name only; the field keeps one request shape across every adapter in this feature.
             */
            param_ids?: string[];
        }
        /**
         * Response payload for getJourneyContextUsages.
         */
        export interface JourneyContextUsagesResp {
            usages: /* One place a flow template task presets one of the requested context parameters. */ JourneyContextUsage[];
            /**
             * `partial` means the usages list hit its cap and the scan stopped there, before every scannable flow template in the org was examined. `ok` means the scan reached the end of the scannable population and returned every match found there — it does NOT mean every flow template in the org was examined: the underlying query only returns `version = v3` records, so legacy v1/v2 templates never enter the scan, and any record that fails to normalize is silently skipped and logged rather than failing the whole lookup.
             */
            status: "ok" | "partial";
            /**
             * Count of flow templates examined. This is every scannable flow template in the org, not only templates bound to this journey: the underlying query has no server-side journey filter, so it counts the org's whole scannable flow-template population, up to wherever the scan stopped if `status` is `partial`. "Scannable" excludes legacy v1/v2 records (the query filters to `version = v3`) and any record that fails to normalize (skipped and logged rather than failing the lookup), so this can be lower than the org's true total flow-template count.
             */
            scanned: number;
        }
        export interface JourneySubmissionTrigger {
            id?: string;
            type: "journey_submission";
            /**
             * ID of the journey that will trigger this flow
             */
            journey_id: string;
            /**
             * Name of the journey that will trigger this flow
             */
            journey_name?: string;
            automation_id?: string;
        }
        /**
         * The task's automation when it is more than one plain action: several actions, or conditions, schedules or loops. Set from the automation `flow_id` points to on every save. Read from a request as described on `action_definition`.
         */
        export interface LegacyAutomationDefinition {
            /**
             * The automation's actions (automation API `AnyAction`).
             */
            actions?: {
                [name: string]: any;
            }[];
            /**
             * The automation's conditions (automation API `ActionCondition`).
             */
            conditions?: {
                [name: string]: any;
            }[];
            /**
             * The automation's schedules (automation API `ActionSchedule`).
             */
            schedules?: {
                [name: string]: any;
            }[];
            /**
             * The automation's loops (automation API `AutomationLoop`).
             */
            loops?: {
                [name: string]: any;
            }[];
        }
        export interface LoopDefinition {
            /**
             * The decision's branches that enter the loop. The first is the `loop_config` loop branch, the others follow in condition order.
             */
            entry_branch_ids: [
                string,
                ...string[]
            ];
            /**
             * The decision's branch that exits the loop.
             */
            exit_branch_id: string;
            /**
             * Maximum number of iterations of the loop.
             */
            max_iterations: number;
        }
        /**
         * The run's primary context, whatever it currently is.
         */
        export interface MainContextAnchor {
            role: "main_context";
        }
        /**
         * Which of a flow's contexts owns the run: the entity conditions, automations and entity sync resolve against by default.
         * ABSENT means the default — the primary trigger's entity. A flow has ONE main context, not one per trigger (STABLE360-13503): a run started by another trigger resolves the default among the starting entity's relations, first match, falling back to the starting entity — exactly as a configured schema would be. Setting it explicitly is for when the primary trigger's entity is not the one the flow is about.
         * This decides the STARTING main context only. A task with `output_context.set_as_primary` still moves it mid-run; the setting seeds the run and the graph moves it from there.
         *
         */
        export interface MainContextSetting {
            /**
             * Entity schema of the main context. It need not be a schema any trigger provides: a run started on another context resolves it from that entity's relations.
             */
            schema: string;
            /**
             * Optional narrowing for that resolution. A run started on a context of another schema looks through the starting entity's relations for one of `schema`; these `_tags` narrow which relations count, for when schema alone is ambiguous.
             * Several matches: the FIRST is taken. Unlike an attaching display rule — which attaches nothing when several match, since binding an arbitrary entity as a surface has no justification — a run needs a primary to function at all, so a deterministic pick beats none.
             * No match: the run starts with the entity it was started on as primary, and records that the configured main context did not resolve. A manual start is never blocked because a relation happens to be missing.
             *
             */
            relation_labels?: string[];
        }
        export interface ManualTask {
            id: string;
            name: string;
            description?: /* Longer information regarding Task */ StepDescription;
            journey?: StepJourney;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            /**
             * Fixed start date of the task (AL-3678): an ISO 8601 instant with an offset or `Z`. Until it is reached the running task is upcoming — visible, but no person may work on it. Only a manual task, an automation a person runs and a manual decision may carry either start date field; a template that sets one on any other kind is refused. A task with a delayed or relative schedule may carry neither: its timer runs it whatever the start date. `start_date_config` wins over it when both are set.
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            start_date?: string;
            start_date_config?: /* Relative start date of a task (AL-3678): `duration` `unit` after the most recent occurrence of the reference event. `THIS_TASK_LAST_COMPLETED` is the task's own previous completion (a loop's earlier pass); there is no wait while the reference event has not happened. Durations are positive whole numbers and are added as exact calendar time (no business days); `years` is not accepted. `TASK_FINISHED` must name another task that comes before this one in the flow: one reached by following the edges back from it, never a loop back edge, where the edge leaving a phase stands for every task in the phase. A task after it, on a parallel branch or later in its own loop is refused. Only a manual task, an automation a person runs and a manual decision may carry one. */ StartDateConfig;
            on_hold_config?: /* What happens when a person puts the running task on hold (AL-3320). `resume_after` is how long after that the task resumes in progress on its own and its assignees are notified; an absent one never resumes it. `reason` is why it is on hold: `disabled` (not asked), `optional` or `required`, and absent is `disabled`, so a task without the config asks for nothing and resumes only by hand, as before. A reason is typed (`text`), picked from `reason_options` (`options`) or either (`options_and_text`); an absent input is `text`. An input that offers options needs at least one while the reason is asked for. Only a manual task, a manual decision and an automation or AI task a person runs may carry it, and never a scheduled manual task. The config is stored as sent. */ OnHoldConfig;
            /**
             * requirements that need to be fulfilled in order to enable the task while flow instances are running
             */
            requirements?: /* describe the requirement for a task to be enabled */ EnableRequirement[];
            /**
             * When true, the task is required and users cannot skip it while the flow is running. Unrelated to `requirements`, which gate when a task becomes enabled. System-driven skips are unaffected — tasks on a not-taken decision branch, and automation tasks whose automation execution itself reports a skipped verdict (e.g. unmet trigger conditions). Only a manual task, or an automation or AI task whose `trigger_mode` is `manual` or absent, can carry it: on a decision or an automatic kind it is normalised to false on create, update and load.
             */
            required?: boolean;
            /**
             * When true, only the task's assignees may change its status while the flow is running, or choose its branch on a manual decision: a user named in `assigned_to`, a member of a group or partner organisation named there, or a user a variable assignment resolves to. Everyone else, org admins included, can see and reassign the task but not change its status. A task left without an assignee keeps its status until someone is assigned. Only a manual task or a decision with `trigger_mode: manual` can carry it: a create or update that sets it on any other kind, or on a scheduled manual task, is rejected.
             */
            only_assignee_can_complete?: boolean;
            /**
             * Checklist items from the task's party descriptions, derived by the server from the checklist markup (`ul[__lexicallisttype="check"] > li[data-subtask-id]`, nearest list ancestor) on every create, update and load — a client-supplied array is replaced. Parties are read in the order description, ecp, installer, partner and the first occurrence of an id wins; an id occurring twice in one task is rejected. An item is required only when it is marked `data-subtask-required="true"` in the markup, the task kind has a person action (a manual task, a decision with `trigger_mode: manual`, or an automation or AI task whose `trigger_mode` is `manual` or absent) and it lives in the co-worker or partner description. Required items gate task completion while the flow is running.
             */
            subtasks?: /* One checklist item of a task, derived from the checklist markup in the party descriptions. Identity is the stable data-subtask-id the editor mints into the markup. */ Subtask[];
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            ecp?: /* Details regarding ECP for the workflow step */ ECPDetails;
            installer?: /* Details regarding ECP for the workflow step */ ECPDetails;
            partner?: /* Details regarding partner for the workflow step */ PartnerDetails;
            /**
             * Order of the task's audience description tabs in the builder and during execution; the first tab shown opens by default. Keys not listed follow in the default order description, ecp, installer, partner, and audiences that are not enabled are skipped.
             */
            audience_order?: [
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?
            ];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            phase_id?: string;
            task_type: TaskType;
        }
        export interface ManualTrigger {
            id?: string;
            type: "manual";
            entity_schema?: string;
        }
        export interface MaxAllowedLimit {
            currentNoOfWorkflows?: number;
            maxAllowed?: number;
        }
        /**
         * What happens when a person puts the running task on hold (AL-3320). `resume_after` is how long after that the task resumes in progress on its own and its assignees are notified; an absent one never resumes it. `reason` is why it is on hold: `disabled` (not asked), `optional` or `required`, and absent is `disabled`, so a task without the config asks for nothing and resumes only by hand, as before. A reason is typed (`text`), picked from `reason_options` (`options`) or either (`options_and_text`); an absent input is `text`. An input that offers options needs at least one while the reason is asked for. Only a manual task, a manual decision and an automation or AI task a person runs may carry it, and never a scheduled manual task. The config is stored as sent.
         */
        export interface OnHoldConfig {
            resume_after?: /* How long after a task is put on hold it resumes in progress on its own (AL-3320), counted from the moment it is put on hold. A day is 24 hours and a week 7 days. */ OnHoldResumeAfter;
            reason?: OnHoldFieldMode;
            reason_input?: "text" | "options" | "options_and_text";
            reason_options?: [
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?,
                OnHoldReasonOption?
            ];
        }
        export type OnHoldFieldMode = "disabled" | "optional" | "required";
        export interface OnHoldReasonOption {
            /**
             * Stable id the execution records the picked option under
             */
            id: string;
            label: string;
        }
        /**
         * How long after a task is put on hold it resumes in progress on its own (AL-3320), counted from the moment it is put on hold. A day is 24 hours and a week 7 days.
         */
        export interface OnHoldResumeAfter {
            duration: number;
            unit: "hours" | "days" | "weeks";
        }
        export type Operator = "equals" | "not_equals" | "any_of" | "none_of" | "contains" | "not_contains" | "starts_with" | "ends_with" | "greater_than" | "less_than" | "greater_than_or_equals" | "less_than_or_equals" | "is_empty" | "is_not_empty";
        /**
         * Details regarding partner for the workflow step
         */
        export interface PartnerDetails {
            enabled?: boolean;
            label?: string;
            description?: string;
        }
        export interface Phase {
            id: string;
            name: string;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
        }
        export interface PublishFlowRevisionReq {
            revision_id: string;
            /**
             * When left out, the revision keeps its name. An unnamed one is named after the time of the publish.
             */
            name?: string;
            description?: string;
            /**
             * The revision the client believes is published. The publish is refused with 409 when it is another one.
             */
            expected_published_revision_id?: string;
            /**
             * Publish also when `expected_published_revision_id` is not the published revision.
             */
            force?: boolean;
        }
        /**
         * Publishes the saved revision in the same request.
         */
        export interface PublishSavedRevisionReq {
            /**
             * When left out, a new revision is named after the time of the publish.
             */
            name?: string;
            description?: string;
            /**
             * The revision the client believes is published. The save is refused with 409 when it is another one.
             */
            expected_published_revision_id?: string;
            /**
             * Publish also when `expected_published_revision_id` is not the published revision.
             */
            force?: boolean;
        }
        export interface RelativeSchedule {
            mode: "relative";
            direction: "before" | "after";
            duration: number;
            unit: TimeUnit;
            reference: {
                /**
                 * The id of the entity / workflow / task, based on the origin of the schedule. For all_preceding_tasks_completed, use the sentinel value "all_preceding_tasks_completed".
                 */
                id: string;
                origin: "flow_started" | "task_completed" | "trigger_entity_attribute" | "all_preceding_tasks_completed";
                /**
                 * The schema of the entity
                 */
                schema?: string;
                /**
                 * An entity attribute that identifies a date / datetime
                 */
                attribute?: string;
            };
        }
        /**
         * An earlier entry in `displays`, by its id: this entry searches from whatever that one matched. Chaining ticket -> contact -> account this way keeps both hops DISPLAY-only; making the contact a real context first is a separate decision (`attach_to_contexts`), not a prerequisite for reaching the account.
         *
         */
        export interface RuleAnchor {
            role: "rule";
            /**
             * Id of an entry that appears earlier in `displays`.
             */
            rule_id: string;
        }
        /**
         * Starts the flow for a record of `entity_schema` on a date attribute of that record, or a number of days, weeks or months before or after it (AL-3800). Only the published version of a flow is scheduled: when a revision goes live its schedule triggers are registered with the execution service, and a record gets a run the first time its date is set or changed after that (no backfill). Creates no automation. Needs the `flows-schedule-trigger` feature and flow versioning for the organization.
         *
         */
        export interface ScheduleTrigger {
            id?: string;
            type: "schedule";
            /**
             * Schema of the records the flow is started for. Must not contain `#`.
             * example:
             * contract
             */
            entity_schema: string; // ^[^#]+$
            schedule: TriggerSchedule;
        }
        export interface ScheduledRunsSummary {
            /**
             * Planned runs that start when they are due
             */
            pending: number;
            /**
             * Planned runs held while the flow is disabled
             */
            paused: number;
            /**
             * When the next pending run starts, null when there is none
             */
            next_start_at: string | null; // date-time
        }
        export interface SearchFlowTemplates {
            name?: string;
            definition_id?: string;
            trigger_type?: "journey_submission" | "manual" | "automation" | "schedule";
            enabled?: boolean;
            /**
             * Only flows that can be started by hand on entities of this schema:
             * a manual trigger, primary or additional, whose entity_schema is this
             * slug (the rule the flows sidebar and the bulk start list flows by).
             *
             * example:
             * opportunity
             */
            manual_trigger_entity_schema?: string;
            from?: number;
            size?: number;
            sort_by?: "created_at" | "updated_at" | "name" | "enabled" | "id";
            sort_order?: "asc" | "desc";
        }
        /**
         * A group of Steps that define the progress of the Workflow
         */
        export interface Section {
            id?: string;
            name: string;
            order: number;
            type: ItemType;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            dueDate?: string;
            dynamicDueDate?: /**
             * Configuration for calculating a due date dynamically based on workflow events.
             * The due date is computed by adding a duration (numberOfUnits + timePeriod) to
             * a reference point defined by actionTypeCondition (e.g., when workflow started,
             * when a step closed, or when a phase finished).
             *
             */
            DynamicDueDate;
            assignedTo?: string[];
            steps: /* Action that needs to be done in a Workflow */ Step[];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
        }
        /**
         * A customer-facing progress segment layered on top of the flow graph. Unlike phases (internal task grouping), stages exist to communicate progress to outside users (e.g. end customers) with a title and description. Stages form a strict total order; the array order is the boundary order and must match the graph. The first stage's entry node is always the trigger node.
         */
        export interface Stage {
            /**
             * Stable unique identifier for the stage.
             */
            id: string;
            /**
             * User-facing stage title.
             */
            name: string;
            /**
             * Customer-facing description of what happens in this stage.
             */
            description?: string;
            /**
             * Id of the graph node (task, phase, or the trigger sentinel) at which this stage begins; its incoming edges form the stage boundary, so no path may reach the node's successors without passing it. The first stage's entry_node_id is the trigger sentinel. Exactly one of entry_node_id / cut_edge_ids per stage; when both are present, cut_edge_ids wins.
             */
            entry_node_id?: string;
            /**
             * Edge-cut boundary, for stages that begin inside branching regions: the stage begins where these edges are crossed — one cut edge per branch that continues past the boundary, so that no path crosses it twice and none bypasses it. Branches that end before the boundary need no cut; a run may end in any stage. Cut edges may not be loop edges, end edges, or phase-internal edges. Node membership is derived by counting crossed boundaries, never stored.
             */
            cut_edge_ids?: string[];
            /**
             * Optional stage accent color, a key from a fixed palette.
             */
            color?: string;
            /**
             * Portal-facing overrides of the stage name. Portal surfaces show the matching override instead of `name`; an absent key falls back to `name`.
             */
            portal_names?: {
                /**
                 * Stage name shown to end customers.
                 */
                ecp?: string;
                /**
                 * Stage name shown to installers.
                 */
                installer?: string;
            };
            /**
             * Portal-facing overrides of the stage description. Portal surfaces show the matching override instead of `description`; an absent key falls back to `description`.
             */
            portal_descriptions?: {
                /**
                 * Stage description shown to end customers.
                 */
                ecp?: string;
                /**
                 * Stage description shown to installers.
                 */
                installer?: string;
            };
        }
        /**
         * Relative start date of a task (AL-3678): `duration` `unit` after the most recent occurrence of the reference event. `THIS_TASK_LAST_COMPLETED` is the task's own previous completion (a loop's earlier pass); there is no wait while the reference event has not happened. Durations are positive whole numbers and are added as exact calendar time (no business days); `years` is not accepted. `TASK_FINISHED` must name another task that comes before this one in the flow: one reached by following the edges back from it, never a loop back edge, where the edge leaving a phase stands for every task in the phase. A task after it, on a parallel branch or later in its own loop is refused. Only a manual task, an automation a person runs and a manual decision may carry one.
         */
        export interface StartDateConfig {
            duration: number;
            unit: TimeUnit;
            type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "THIS_TASK_LAST_COMPLETED";
            /**
             * The task whose completion `TASK_FINISHED` counts from; it must come before this task in the flow
             */
            task_id?: string;
        }
        export interface Statement {
            id: string;
            source: EvaluationSource;
            operator: Operator;
            values: string[];
            /**
             * How to interpret values. "static" (default) means literal values. "relative_date" means values[0] is a dynamic date token like "today".
             */
            value_type?: "static" | "relative_date";
        }
        /**
         * Action that needs to be done in a Workflow
         */
        export interface Step {
            id?: string;
            name: string;
            description?: /* Longer information regarding Task */ StepDescription;
            executionType?: StepType;
            automationConfig?: {
                /**
                 * Id of the configured automation to run
                 */
                flowId: string;
            };
            journey?: StepJourney;
            order: number;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            dueDate?: string;
            dynamicDueDate?: /**
             * Configuration for calculating a due date dynamically based on workflow events.
             * The due date is computed by adding a duration (numberOfUnits + timePeriod) to
             * a reference point defined by actionTypeCondition (e.g., when workflow started,
             * when a step closed, or when a phase finished).
             *
             */
            DynamicDueDate;
            /**
             * This field is deprecated. Please use assignedTo
             */
            userIds?: number[];
            /**
             * requirements that need to be fulfilled in order to enable the step execution
             */
            requirements?: /* describe the requirement for step enablement */ StepRequirement[];
            assignedTo?: string[];
            type: ItemType;
            ecp?: /* Details regarding ECP for the workflow step */ ECPDetails;
            installer?: /* Details regarding ECP for the workflow step */ ECPDetails;
            /**
             * Partner-specific task details shown to partner org users viewing shared resources
             */
            partner?: /* Details regarding partner for the workflow step */ PartnerDetails;
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
        }
        /**
         * Longer information regarding Task
         */
        export interface StepDescription {
            enabled?: boolean;
            value?: string;
        }
        export interface StepJourney {
            id?: string;
            journeyId?: string;
            name?: string;
            /**
             * Portal-facing label that replaces the default "Start now" button shown for this task's linked journey in the End Customer Portal / Installer Portal. Blank or absent means the portal keeps its own translated default.
             */
            portal_button_label?: string;
            /**
             * If true, the task be auto completed when the journey is completed. By default it is true.
             */
            complete_task_automatically?: boolean;
            /**
             * When true, the task cannot be completed while the flow is running until the linked journey was actually submitted. The execution service verifies the submission server-side via the correlation claims in the submission entity's journey_context. Manual tasks only: on any other task kind, or on a manual task with a delayed or relative schedule, the template is rejected (400); when no journey is linked the flag is dropped on create, update and load.
             */
            journey_submission_required?: boolean;
            /**
             * Values preset by the flow author for context parameters the journey declares in its contextSchema. A value is either a literal or an entity variable over the run's context, which the launcher resolves when the journey is opened from the task. Overrides the parameter's default value and the launcher's own entity ids.
             */
            context_parameters?: JourneyContextParameter[];
            ai_prefill?: /* AI extraction + prefill configuration for the attached journey (Flows v2 only) */ AiPrefillConfig;
        }
        /**
         * describe the requirement for step enablement
         */
        export interface StepRequirement {
            definitionId: string;
            type: ItemType;
            condition: "CLOSED";
        }
        export type StepType = "MANUAL" | "AUTOMATION";
        /**
         * One checklist item of a task, derived from the checklist markup in the party descriptions. Identity is the stable data-subtask-id the editor mints into the markup.
         */
        export interface Subtask {
            /**
             * Stable id, mirrored as data-subtask-id in the description markup
             */
            id: string;
            /**
             * Plain-text snapshot of the checklist item label
             */
            name?: string;
            /**
             * Which description field the item lives in
             */
            party: "description" | "ecp" | "installer" | "partner";
            /**
             * When true, the task cannot be completed while the flow is running until this item is checked
             */
            required?: boolean;
        }
        export type Task = ManualTask | AutomationTask | DecisionTask | AiAgentTask;
        /**
         * A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners.
         */
        export type TaskAudience = "description" | "ecp" | "installer" | "partner";
        export interface TaskBase {
            id: string;
            name: string;
            description?: /* Longer information regarding Task */ StepDescription;
            journey?: StepJourney;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            due_date?: string;
            due_date_config?: /* Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date. */ DueDateConfig;
            /**
             * Fixed start date of the task (AL-3678): an ISO 8601 instant with an offset or `Z`. Until it is reached the running task is upcoming — visible, but no person may work on it. Only a manual task, an automation a person runs and a manual decision may carry either start date field; a template that sets one on any other kind is refused. A task with a delayed or relative schedule may carry neither: its timer runs it whatever the start date. `start_date_config` wins over it when both are set.
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            start_date?: string;
            start_date_config?: /* Relative start date of a task (AL-3678): `duration` `unit` after the most recent occurrence of the reference event. `THIS_TASK_LAST_COMPLETED` is the task's own previous completion (a loop's earlier pass); there is no wait while the reference event has not happened. Durations are positive whole numbers and are added as exact calendar time (no business days); `years` is not accepted. `TASK_FINISHED` must name another task that comes before this one in the flow: one reached by following the edges back from it, never a loop back edge, where the edge leaving a phase stands for every task in the phase. A task after it, on a parallel branch or later in its own loop is refused. Only a manual task, an automation a person runs and a manual decision may carry one. */ StartDateConfig;
            on_hold_config?: /* What happens when a person puts the running task on hold (AL-3320). `resume_after` is how long after that the task resumes in progress on its own and its assignees are notified; an absent one never resumes it. `reason` is why it is on hold: `disabled` (not asked), `optional` or `required`, and absent is `disabled`, so a task without the config asks for nothing and resumes only by hand, as before. A reason is typed (`text`), picked from `reason_options` (`options`) or either (`options_and_text`); an absent input is `text`. An input that offers options needs at least one while the reason is asked for. Only a manual task, a manual decision and an automation or AI task a person runs may carry it, and never a scheduled manual task. The config is stored as sent. */ OnHoldConfig;
            /**
             * requirements that need to be fulfilled in order to enable the task while flow instances are running
             */
            requirements?: /* describe the requirement for a task to be enabled */ EnableRequirement[];
            /**
             * When true, the task is required and users cannot skip it while the flow is running. Unrelated to `requirements`, which gate when a task becomes enabled. System-driven skips are unaffected — tasks on a not-taken decision branch, and automation tasks whose automation execution itself reports a skipped verdict (e.g. unmet trigger conditions). Only a manual task, or an automation or AI task whose `trigger_mode` is `manual` or absent, can carry it: on a decision or an automatic kind it is normalised to false on create, update and load.
             */
            required?: boolean;
            /**
             * When true, only the task's assignees may change its status while the flow is running, or choose its branch on a manual decision: a user named in `assigned_to`, a member of a group or partner organisation named there, or a user a variable assignment resolves to. Everyone else, org admins included, can see and reassign the task but not change its status. A task left without an assignee keeps its status until someone is assigned. Only a manual task or a decision with `trigger_mode: manual` can carry it: a create or update that sets it on any other kind, or on a scheduled manual task, is rejected.
             */
            only_assignee_can_complete?: boolean;
            /**
             * Checklist items from the task's party descriptions, derived by the server from the checklist markup (`ul[__lexicallisttype="check"] > li[data-subtask-id]`, nearest list ancestor) on every create, update and load — a client-supplied array is replaced. Parties are read in the order description, ecp, installer, partner and the first occurrence of an id wins; an id occurring twice in one task is rejected. An item is required only when it is marked `data-subtask-required="true"` in the markup, the task kind has a person action (a manual task, a decision with `trigger_mode: manual`, or an automation or AI task whose `trigger_mode` is `manual` or absent) and it lives in the co-worker or partner description. Required items gate task completion while the flow is running.
             */
            subtasks?: /* One checklist item of a task, derived from the checklist markup in the party descriptions. Identity is the stable data-subtask-id the editor mints into the markup. */ Subtask[];
            assigned_to?: (string | /* Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored. */ VariableAssignment)[];
            assignee_sync?: /**
             * `fill_empty` (also when absent) only resolves a variable that has no
             * value yet. `follow_attribute` re-resolves a variable whenever its
             * entity attribute changes, and clears it when the attribute is
             * emptied or the entity is unshared from every partner. Only the
             * variable's own entries change; other assignees are kept. The server
             * never sets a default.
             *
             */
            AssigneeSync;
            ecp?: /* Details regarding ECP for the workflow step */ ECPDetails;
            installer?: /* Details regarding ECP for the workflow step */ ECPDetails;
            /**
             * Partner-specific task details shown to partner org users viewing shared resources
             */
            partner?: /* Details regarding partner for the workflow step */ PartnerDetails;
            /**
             * Order of the task's audience description tabs in the builder and during execution; the first tab shown opens by default. Keys not listed follow in the default order description, ecp, installer, partner, and audiences that are not enabled are skipped.
             */
            audience_order?: [
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?,
                /* A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners. */ TaskAudience?
            ];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            phase_id?: string;
            task_type: TaskType;
        }
        export type TaskType = "MANUAL" | "AUTOMATION" | "DECISION" | "AI_AGENT";
        export type TimeUnit = "minutes" | "hours" | "days" | "weeks" | "months" | "years";
        /**
         * example:
         * {
         *   "type": "automation",
         *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
         * }
         */
        export type Trigger = /**
         * example:
         * {
         *   "type": "automation",
         *   "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
         * }
         */
        ManualTrigger | AutomationTrigger | JourneySubmissionTrigger | JourneyAutomationTrigger | /**
         * Starts the flow for a record of `entity_schema` on a date attribute of that record, or a number of days, weeks or months before or after it (AL-3800). Only the published version of a flow is scheduled: when a revision goes live its schedule triggers are registered with the execution service, and a record gets a run the first time its date is set or changed after that (no backfill). Creates no automation. Needs the `flows-schedule-trigger` feature and flow versioning for the organization.
         *
         */
        ScheduleTrigger;
        export type TriggerMode = "manual" | "automatic";
        export interface TriggerSchedule {
            /**
             * A `date` or `datetime` attribute of the trigger's `entity_schema`. Checked against the schema when the flow is published. Must not contain `#`.
             *
             * example:
             * end_date
             */
            attribute: string; // ^[^#]+$
            offset: /* When the flow starts, relative to the date. `value` 0 starts it on the date. */ TriggerScheduleOffset;
        }
        /**
         * When the flow starts, relative to the date. `value` 0 starts it on the date.
         */
        export interface TriggerScheduleOffset {
            /**
             * At most 3650 for days, 520 for weeks and 120 for months (about ten years). The limit of the unit is checked when a new or changed schedule trigger is saved (400).
             *
             * example:
             * 3
             */
            value: number;
            unit: "days" | "weeks" | "months";
            direction: "before" | "after";
        }
        export type TriggerType = "MANUAL" | "AUTOMATIC";
        export interface UpdateEntityAttributes {
            source: "workflow_status" | "current_section" | "current_step";
            target: {
                /**
                 * example:
                 * opportunity
                 */
                entitySchema: string;
                /**
                 * example:
                 * my_status
                 */
                entityAttribute: string;
            };
        }
        /**
         * Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{<schema>._acl.view}}`; any other `filter` value is kept as sent and ignored.
         */
        export interface VariableAssignment {
            /**
             * The variable expression, e.g., "{{entity.owner}}"
             * example:
             * {{entity.owner}}
             */
            variable: string;
            /**
             * The resolved values after variable evaluation (populated during execution)
             * example:
             * [
             *   "user_12345"
             * ]
             */
            value?: string[];
        }
        /**
         * Version of the workflow schema.
         *
         * - `v1` – *Deprecated*. The initial version of workflows with limited structure and automation capabilities.
         * - `v2` – Linear workflows. Supports sequential task execution with basic automation triggers.
         * - `v3` – Advanced workflows. Adds support for branching logic (conditions), parallel paths, and enhanced automation features such as dynamic triggers and flow control.
         *
         * example:
         * 2
         */
        export type Version = "v1" | "v2" | "v3";
        /**
         * V1 workflow definition schema. Defines a linear workflow structure with sections
         * and steps. Sections group related steps together, and steps represent individual
         * tasks that need to be completed. This is the legacy workflow model; for new
         * implementations, consider using V2 flow templates instead.
         *
         */
        export interface WorkflowDefinition {
            /**
             * Unique identifier for the workflow definition, generated by the system.
             */
            id?: string;
            /**
             * Display name for the workflow, shown to users in the UI.
             */
            name: string;
            /**
             * Optional detailed description of the workflow's purpose and behavior.
             */
            description?: string;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            creationTime?: string;
            /**
             * Whether the workflow is enabled or not
             */
            enabled?: boolean;
            /**
             * ISO String Date & Time
             * example:
             * 2021-04-27T12:01:13.000Z
             */
            lastUpdateTime?: string;
            /**
             * example:
             * 2021-04-27T12:00:00.000Z
             */
            dueDate?: string;
            dynamicDueDate?: /**
             * Configuration for calculating a due date dynamically based on workflow events.
             * The due date is computed by adding a duration (numberOfUnits + timePeriod) to
             * a reference point defined by actionTypeCondition (e.g., when workflow started,
             * when a step closed, or when a phase finished).
             *
             */
            DynamicDueDate;
            /**
             * This field is deprecated. Please use assignedTo
             */
            userIds?: number[];
            assignedTo?: string[];
            /**
             * Indicates whether this workflow is available for End Customer Portal or not. By default it's not.
             */
            enableECPWorkflow?: boolean;
            flow: (/* A group of Steps that define the progress of the Workflow */ Section | /* Action that needs to be done in a Workflow */ Step)[];
            closingReasons?: ClosingReasonId[];
            updateEntityAttributes?: UpdateEntityAttributes[];
            /**
             * Taxonomy ids that are associated with this workflow and used for filtering
             */
            taxonomies?: string[];
            /**
             * Whether only a single closing reason can be selected
             */
            singleClosingReasonSelection?: boolean;
            /**
             * The manifest IDs associated with this workflow
             */
            _manifest?: string[];
        }
    }
}
export declare namespace Paths {
    namespace ChangeReasonStatus {
        namespace Parameters {
            export type ReasonId = string;
        }
        export interface PathParameters {
            reasonId: Parameters.ReasonId;
        }
        export type RequestBody = Components.Schemas.ChangeReasonStatusReq;
        namespace Responses {
            export interface $202 {
            }
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace CreateClosingReason {
        export type RequestBody = /* One Closing reason for a workflow */ Components.Schemas.ClosingReason;
        namespace Responses {
            export type $201 = /* One Closing reason for a workflow */ Components.Schemas.ClosingReason;
        }
    }
    namespace CreateClosingReasonCategory {
        export type RequestBody = Components.Schemas.ClosingReasonCategoryPayload;
        namespace Responses {
            export type $201 = /* A category that groups closing reasons, e.g. "Wirtschaftlichkeit" for several economic reasons */ Components.Schemas.ClosingReasonCategory;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $409 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace CreateDefinition {
        export type RequestBody = /**
         * V1 workflow definition schema. Defines a linear workflow structure with sections
         * and steps. Sections group related steps together, and steps represent individual
         * tasks that need to be completed. This is the legacy workflow model; for new
         * implementations, consider using V2 flow templates instead.
         *
         */
        Components.Schemas.WorkflowDefinition;
        namespace Responses {
            export type $201 = /**
             * V1 workflow definition schema. Defines a linear workflow structure with sections
             * and steps. Sections group related steps together, and steps represent individual
             * tasks that need to be completed. This is the legacy workflow model; for new
             * implementations, consider using V2 flow templates instead.
             *
             */
            Components.Schemas.WorkflowDefinition;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $409 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace CreateFlowRevision {
        namespace Parameters {
            export type ClientSupportsAdvLoops = boolean;
            export type EnforceLimits = boolean;
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        export interface QueryParameters {
            enforce_limits?: Parameters.EnforceLimits;
            client_supports_adv_loops?: Parameters.ClientSupportsAdvLoops;
        }
        export type RequestBody = /**
         * Base schema for V2 flow templates. A flow template defines the structure of a workflow
         * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
         * as blueprints that can be instantiated as flow executions.
         *
         */
        Components.Schemas.CreateFlowRevisionReq;
        namespace Responses {
            export type $200 = /* A revision of a flow, without its content. */ Components.Schemas.FlowRevision;
            export type $201 = /* A revision of a flow, without its content. */ Components.Schemas.FlowRevision;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $409 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $413 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $503 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace CreateFlowTemplate {
        namespace Parameters {
            export type ClientSupportsAdvLoops = boolean;
            export type EnforceLimits = boolean;
        }
        export interface QueryParameters {
            enforce_limits?: Parameters.EnforceLimits;
            client_supports_adv_loops?: Parameters.ClientSupportsAdvLoops;
        }
        export type RequestBody = /**
         * Base schema for V2 flow templates. A flow template defines the structure of a workflow
         * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
         * as blueprints that can be instantiated as flow executions.
         *
         */
        Components.Schemas.CreateFlowTemplate;
        namespace Responses {
            export type $201 = /**
             * Base schema for V2 flow templates. A flow template defines the structure of a workflow
             * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
             * as blueprints that can be instantiated as flow executions.
             *
             */
            Components.Schemas.FlowTemplate;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $413 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $503 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace DeleteClosingReason {
        namespace Parameters {
            /**
             * example:
             * x739cew
             */
            export type ReasonId = string;
        }
        export interface PathParameters {
            reasonId: /**
             * example:
             * x739cew
             */
            Parameters.ReasonId;
        }
        namespace Responses {
            export interface $204 {
            }
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a closing reason is not found. */ Components.Schemas.ClosingReasonNotFoundResp;
        }
    }
    namespace DeleteClosingReasonCategory {
        namespace Responses {
            export interface $204 {
            }
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a closing reason category is not found. */ Components.Schemas.ClosingReasonCategoryNotFoundResp;
        }
    }
    namespace DeleteDefinition {
        namespace Parameters {
            export type DefinitionId = string;
        }
        export interface PathParameters {
            definitionId: Parameters.DefinitionId;
        }
        namespace Responses {
            export interface $204 {
            }
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export interface $404 {
            }
        }
    }
    namespace DeleteFlowTemplate {
        namespace Parameters {
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        namespace Responses {
            export interface $204 {
            }
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a workflow definition or flow template is not found. */ Components.Schemas.DefinitionNotFoundResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $503 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace DuplicateFlowTemplate {
        namespace Parameters {
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        namespace Responses {
            export type $201 = /**
             * Base schema for V2 flow templates. A flow template defines the structure of a workflow
             * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
             * as blueprints that can be instantiated as flow executions.
             *
             */
            Components.Schemas.FlowTemplate;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a workflow definition or flow template is not found. */ Components.Schemas.DefinitionNotFoundResp;
            export type $413 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace GetAllClosingReasonCategories {
        namespace Responses {
            export type $200 = Components.Schemas.ClosingReasonCategories;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace GetAllClosingReasons {
        namespace Parameters {
            export type IncludeInactive = boolean;
        }
        export interface QueryParameters {
            includeInactive?: Parameters.IncludeInactive;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ClosingReasons;
        }
    }
    namespace GetClosingReason {
        namespace Parameters {
            /**
             * example:
             * x739cew
             */
            export type ReasonId = string;
        }
        export interface PathParameters {
            reasonId: /**
             * example:
             * x739cew
             */
            Parameters.ReasonId;
        }
        namespace Responses {
            export type $200 = /* One Closing reason for a workflow */ Components.Schemas.ClosingReason;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a closing reason is not found. */ Components.Schemas.ClosingReasonNotFoundResp;
        }
    }
    namespace GetClosingReasonCategory {
        namespace Responses {
            export type $200 = /* A category that groups closing reasons, e.g. "Wirtschaftlichkeit" for several economic reasons */ Components.Schemas.ClosingReasonCategory;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a closing reason category is not found. */ Components.Schemas.ClosingReasonCategoryNotFoundResp;
        }
    }
    namespace GetClosingReasonV1 {
        namespace Parameters {
            export type ReasonId = string;
        }
        export interface PathParameters {
            reasonId: Parameters.ReasonId;
        }
        namespace Responses {
            export type $200 = /* One Closing reason for a workflow */ Components.Schemas.ClosingReason;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a closing reason is not found. */ Components.Schemas.ClosingReasonNotFoundResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace GetDefinition {
        namespace Parameters {
            export type DefinitionId = string;
        }
        export interface PathParameters {
            definitionId: Parameters.DefinitionId;
        }
        namespace Responses {
            export type $200 = /**
             * V1 workflow definition schema. Defines a linear workflow structure with sections
             * and steps. Sections group related steps together, and steps represent individual
             * tasks that need to be completed. This is the legacy workflow model; for new
             * implementations, consider using V2 flow templates instead.
             *
             */
            Components.Schemas.WorkflowDefinition;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a workflow definition or flow template is not found. */ Components.Schemas.DefinitionNotFoundResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace GetDefinitions {
        namespace Responses {
            export type $200 = /**
             * V1 workflow definition schema. Defines a linear workflow structure with sections
             * and steps. Sections group related steps together, and steps represent individual
             * tasks that need to be completed. This is the legacy workflow model; for new
             * implementations, consider using V2 flow templates instead.
             *
             */
            Components.Schemas.WorkflowDefinition[];
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace GetFlowRevision {
        namespace Parameters {
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
            export type RevisionId = string;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
            revisionId: Parameters.RevisionId;
        }
        namespace Responses {
            export type $200 = /* A revision of a flow, without its content. */ Components.Schemas.FlowRevision;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace GetFlowScheduledRunsSummary {
        namespace Parameters {
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ScheduledRunsSummary;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $503 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace GetFlowTemplate {
        namespace Parameters {
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
            export type IncludeRevision = boolean;
            export type SkipHeal = boolean;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        export interface QueryParameters {
            skip_heal?: Parameters.SkipHeal;
            include_revision?: Parameters.IncludeRevision;
        }
        namespace Responses {
            export type $200 = /**
             * Base schema for V2 flow templates. A flow template defines the structure of a workflow
             * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
             * as blueprints that can be instantiated as flow executions.
             *
             */
            Components.Schemas.FlowTemplate;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a workflow definition or flow template is not found. */ Components.Schemas.DefinitionNotFoundResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace GetMaxAllowedLimit {
        namespace Responses {
            export type $200 = Components.Schemas.MaxAllowedLimit;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace GetWorkflowClosingReasons {
        namespace Parameters {
            export type DefinitionId = string;
        }
        export interface PathParameters {
            definitionId: Parameters.DefinitionId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ClosingReasonsIds;
        }
    }
    namespace ListFlowRevisions {
        namespace Parameters {
            export type Cursor = string;
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
            export type Limit = number;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FlowRevisionList;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace ListFlowTemplates {
        namespace Parameters {
            export type TriggerSchema = string;
            export type TriggerSourceId = string;
            export type TriggerType = "automation" | "manual" | "journey_submission" | "schedule";
        }
        export interface QueryParameters {
            trigger_type?: Parameters.TriggerType;
            trigger_source_id?: Parameters.TriggerSourceId;
            trigger_schema?: Parameters.TriggerSchema;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FlowTemplatesList;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace PublishFlowRevision {
        namespace Parameters {
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
            export type ScheduledRuns = "keep" | "cancel";
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        export interface QueryParameters {
            scheduled_runs?: Parameters.ScheduledRuns;
        }
        export type RequestBody = Components.Schemas.PublishFlowRevisionReq;
        namespace Responses {
            export type $200 = /* A revision of a flow, without its content. */ Components.Schemas.FlowRevision;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $409 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $413 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $503 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace SearchFlowTemplates {
        export type RequestBody = Components.Schemas.SearchFlowTemplates;
        namespace Responses {
            export interface $200 {
                hits?: number;
                results?: /**
                 * Base schema for V2 flow templates. A flow template defines the structure of a workflow
                 * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
                 * as blueprints that can be instantiated as flow executions.
                 *
                 */
                Components.Schemas.FlowTemplate[];
            }
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace SetWorkflowClosingReasons {
        namespace Parameters {
            export type DefinitionId = string;
        }
        export interface PathParameters {
            definitionId: Parameters.DefinitionId;
        }
        export type RequestBody = Components.Schemas.ClosingReasonsIds;
        namespace Responses {
            export interface $201 {
            }
            export type $409 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace UpdateClosingReason {
        namespace Parameters {
            /**
             * example:
             * x739cew
             */
            export type ReasonId = string;
        }
        export interface PathParameters {
            reasonId: /**
             * example:
             * x739cew
             */
            Parameters.ReasonId;
        }
        export type RequestBody = /* One Closing reason for a workflow */ Components.Schemas.ClosingReason;
        namespace Responses {
            export type $200 = /* One Closing reason for a workflow */ Components.Schemas.ClosingReason;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a closing reason is not found. */ Components.Schemas.ClosingReasonNotFoundResp;
        }
    }
    namespace UpdateClosingReasonCategory {
        export type RequestBody = Components.Schemas.ClosingReasonCategoryPayload;
        namespace Responses {
            export type $200 = /* A category that groups closing reasons, e.g. "Wirtschaftlichkeit" for several economic reasons */ Components.Schemas.ClosingReasonCategory;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a closing reason category is not found. */ Components.Schemas.ClosingReasonCategoryNotFoundResp;
            export type $409 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace UpdateDefinition {
        namespace Parameters {
            export type DefinitionId = string;
        }
        export interface PathParameters {
            definitionId: Parameters.DefinitionId;
        }
        export type RequestBody = /**
         * V1 workflow definition schema. Defines a linear workflow structure with sections
         * and steps. Sections group related steps together, and steps represent individual
         * tasks that need to be completed. This is the legacy workflow model; for new
         * implementations, consider using V2 flow templates instead.
         *
         */
        Components.Schemas.WorkflowDefinition;
        namespace Responses {
            export type $200 = /**
             * V1 workflow definition schema. Defines a linear workflow structure with sections
             * and steps. Sections group related steps together, and steps represent individual
             * tasks that need to be completed. This is the legacy workflow model; for new
             * implementations, consider using V2 flow templates instead.
             *
             */
            Components.Schemas.WorkflowDefinition;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace UpdateFlowTemplate {
        namespace Parameters {
            export type ClientSupportsAdvLoops = boolean;
            export type EnforceLimits = boolean;
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
            export type ScheduledRuns = "keep" | "cancel";
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        export interface QueryParameters {
            enforce_limits?: Parameters.EnforceLimits;
            client_supports_adv_loops?: Parameters.ClientSupportsAdvLoops;
            scheduled_runs?: Parameters.ScheduledRuns;
        }
        export type RequestBody = /**
         * Base schema for V2 flow templates. A flow template defines the structure of a workflow
         * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
         * as blueprints that can be instantiated as flow executions.
         *
         */
        Components.Schemas.FlowTemplate;
        namespace Responses {
            export type $200 = /**
             * Base schema for V2 flow templates. A flow template defines the structure of a workflow
             * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
             * as blueprints that can be instantiated as flow executions.
             *
             */
            Components.Schemas.FlowTemplate;
            export type $400 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Error response returned when a workflow definition or flow template is not found. */ Components.Schemas.DefinitionNotFoundResp;
            export type $409 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $413 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $503 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
    namespace V1WorkflowsClosingReasonCategories$CategoryId {
        namespace Parameters {
            /**
             * example:
             * c9wq81x
             */
            export type CategoryId = string;
        }
        export interface PathParameters {
            categoryId: /**
             * example:
             * c9wq81x
             */
            Parameters.CategoryId;
        }
    }
    namespace ValidateFlowTemplate {
        namespace Parameters {
            export type ClientSupportsAdvLoops = boolean;
            export type EnforceLimits = boolean;
            export type FlowId = /**
             * Short unique id (length 8) to identify the Flow Template.
             * example:
             * 7hj28akg
             */
            Components.Schemas.FlowTemplateId;
            export type ScheduledRuns = "keep" | "cancel";
        }
        export interface QueryParameters {
            flow_id?: Parameters.FlowId;
            enforce_limits?: Parameters.EnforceLimits;
            client_supports_adv_loops?: Parameters.ClientSupportsAdvLoops;
            scheduled_runs?: Parameters.ScheduledRuns;
        }
        export type RequestBody = /**
         * Base schema for V2 flow templates. A flow template defines the structure of a workflow
         * including phases, tasks, edges, triggers, and other configuration. Flow templates serve
         * as blueprints that can be instantiated as flow executions.
         *
         */
        Components.Schemas.FlowTemplate;
        namespace Responses {
            export type $200 = /* What a save of a flow template would do with it, from `validateFlowTemplate`. */ Components.Schemas.FlowValidationResult;
            export type $401 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $403 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $404 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
            export type $500 = /* Standard error response returned when an API request fails. */ Components.Schemas.ErrorResp;
        }
    }
}


export interface OperationMethods {
  /**
   * getMaxAllowedLimit - getMaxAllowedLimit
   * 
   * Get limits and number of created executions for an Organization.
   */
  'getMaxAllowedLimit'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMaxAllowedLimit.Responses.$200>
  /**
   * getDefinitions - getDefinitions
   * 
   * Retrieve all V1 workflow definitions belonging to the authenticated organization.
   */
  'getDefinitions'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetDefinitions.Responses.$200>
  /**
   * createDefinition - createDefinition
   * 
   * Create a new V1 workflow definition. The definition consists of sections and steps
   * that define the structure of the workflow. Once created, the definition can be used
   * to start workflow executions.
   * 
   * Deprecated: from 17 October 2026 00:00 Europe/Berlin this endpoint answers 409 —
   * create a flow via `POST /v2/flows/templates` instead.
   * 
   */
  'createDefinition'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateDefinition.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateDefinition.Responses.$201>
  /**
   * listFlowTemplates - listFlowTemplates
   * 
   * List all Flow Templates for a customer. Optionally, you can filter flow templates by trigger values. A stored template that cannot be read is left out and logged.
   */
  'listFlowTemplates'(
    parameters?: Parameters<Paths.ListFlowTemplates.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListFlowTemplates.Responses.$200>
  /**
   * createFlowTemplate - createFlowTemplate
   * 
   * Create a new Flow Template (V2 workflow definition).
   * 
   * A flow template defines the structure of a workflow including its phases, tasks,
   * edges (connections between tasks), and trigger configuration. Once created, the
   * template can be used to start workflow executions.
   * 
   */
  'createFlowTemplate'(
    parameters?: Parameters<Paths.CreateFlowTemplate.QueryParameters> | null,
    data?: Paths.CreateFlowTemplate.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateFlowTemplate.Responses.$201>
  /**
   * validateFlowTemplate - validateFlowTemplate
   * 
   * Checks a flow template the way a save checks it, without saving anything.
   * 
   * Without `flow_id`, the body is checked as `createFlowTemplate` would check it. With `flow_id`, it is
   * checked as `updateFlowTemplate` would check an update of that flow, against the flow as stored.
   * The same query parameters apply as on those endpoints.
   * 
   * Every check a save makes before it writes runs, in the same order, including that every automation
   * task names an automation that exists. Nothing is stored, no automation is created or changed, and no
   * save metric is published. A save can still fail where this cannot look: while it writes, e.g. when
   * automation-api refuses the configuration of an automation the save creates, or when another save
   * changed the flow in between.
   * 
   * A refused body answers 200 with `valid: false` and the `issues` a save would refuse it with. A body that
   * passes also gets the `warnings` that do not block a save, and the `changes` the save would make to it.
   * 
   */
  'validateFlowTemplate'(
    parameters?: Parameters<Paths.ValidateFlowTemplate.QueryParameters> | null,
    data?: Paths.ValidateFlowTemplate.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ValidateFlowTemplate.Responses.$200>
  /**
   * searchFlowTemplates - searchFlowTemplates
   * 
   * Search for flow templates by name, trigger type, enabled status, and more. A stored template that cannot be read is left out and logged.
   */
  'searchFlowTemplates'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SearchFlowTemplates.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SearchFlowTemplates.Responses.$200>
  /**
   * getFlowTemplate - getFlowTemplate
   * 
   * Retrieve a specific flow template by its unique identifier.
   */
  'getFlowTemplate'(
    parameters?: Parameters<Paths.GetFlowTemplate.QueryParameters & Paths.GetFlowTemplate.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFlowTemplate.Responses.$200>
  /**
   * updateFlowTemplate - updateFlowTemplate
   * 
   * Update Flow Template.
   */
  'updateFlowTemplate'(
    parameters?: Parameters<Paths.UpdateFlowTemplate.QueryParameters & Paths.UpdateFlowTemplate.PathParameters> | null,
    data?: Paths.UpdateFlowTemplate.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateFlowTemplate.Responses.$200>
  /**
   * deleteFlowTemplate - deleteFlowTemplate
   * 
   * Delete Flow Template.
   */
  'deleteFlowTemplate'(
    parameters?: Parameters<Paths.DeleteFlowTemplate.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteFlowTemplate.Responses.$204>
  /**
   * listFlowRevisions - listFlowRevisions
   * 
   * List the revisions of a flow, newest first, without their content.
   * Answers 404 while flow versioning is off for the organization.
   * 
   */
  'listFlowRevisions'(
    parameters?: Parameters<Paths.ListFlowRevisions.QueryParameters & Paths.ListFlowRevisions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListFlowRevisions.Responses.$200>
  /**
   * createFlowRevision - createFlowRevision
   * 
   * Save a flow as a new revision on top of its latest one. The published flow does not change.
   * The revision holds `enabled` and `keep_task_automations_in_sync` like every other field of the flow.
   * The body is checked like an update. A save that changes nothing returns the latest revision with 200.
   * With `publish`, the revision is published in the same request, as `publishFlowRevision` publishes
   * one. It is stored and published in one write: a publish that is refused stores no revision.
   * Answers 404 while flow versioning is off for the organization.
   * 
   */
  'createFlowRevision'(
    parameters?: Parameters<Paths.CreateFlowRevision.QueryParameters & Paths.CreateFlowRevision.PathParameters> | null,
    data?: Paths.CreateFlowRevision.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateFlowRevision.Responses.$200 | Paths.CreateFlowRevision.Responses.$201>
  /**
   * getFlowRevision - getFlowRevision
   * 
   * Get one revision of a flow with its content. `base` in place of the id returns the base revision,
   * also after the flow was deleted.
   * Answers 404 while flow versioning is off for the organization.
   * 
   */
  'getFlowRevision'(
    parameters?: Parameters<Paths.GetFlowRevision.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFlowRevision.Responses.$200>
  /**
   * publishFlowRevision - publishFlowRevision
   * 
   * Make a revision the published flow. Publishing an older revision rolls the flow back to it.
   * The flow takes `enabled` and `keep_task_automations_in_sync` of the revision, and its automations
   * follow `enabled` as on an update.
   * Answers 404 while flow versioning is off for the organization.
   * 
   */
  'publishFlowRevision'(
    parameters?: Parameters<Paths.PublishFlowRevision.QueryParameters & Paths.PublishFlowRevision.PathParameters> | null,
    data?: Paths.PublishFlowRevision.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishFlowRevision.Responses.$200>
  /**
   * getFlowScheduledRunsSummary - getFlowScheduledRunsSummary
   * 
   * Scheduled flows (AL-3800): the planned runs of the flow's schedule triggers, for the Flow Builder's question on disable (keep or cancel them, `scheduled_runs` of `updateFlowTemplate`). Needs the permission of reading the flow. A flow without schedule triggers has none.
   */
  'getFlowScheduledRunsSummary'(
    parameters?: Parameters<Paths.GetFlowScheduledRunsSummary.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFlowScheduledRunsSummary.Responses.$200>
  /**
   * duplicateFlowTemplate - duplicateFlowTemplate
   * 
   * Create a copy of an existing flow template. The duplicated template will have a new
   * unique identifier and can be modified independently of the original. This is useful
   * for creating variations of existing workflows without starting from scratch.
   * A copy of a flow with a schedule trigger is created disabled and schedules nothing until it is
   * enabled (AL-3800). Its schedule triggers need flow versioning and the `flows-schedule-trigger` feature
   * (400 otherwise, nothing copied), and their attributes must be date or datetime attributes of their
   * schemas (400, or 503 when the schema cannot be read).
   * 
   */
  'duplicateFlowTemplate'(
    parameters?: Parameters<Paths.DuplicateFlowTemplate.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DuplicateFlowTemplate.Responses.$201>
  /**
   * getDefinition - getDefinition
   * 
   * Get specific Definition by id from the Organization.
   */
  'getDefinition'(
    parameters?: Parameters<Paths.GetDefinition.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetDefinition.Responses.$200>
  /**
   * updateDefinition - updateDefinition
   * 
   * Update Workflow Definition.
   */
  'updateDefinition'(
    parameters?: Parameters<Paths.UpdateDefinition.PathParameters> | null,
    data?: Paths.UpdateDefinition.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateDefinition.Responses.$200>
  /**
   * deleteDefinition - deleteDefinition
   * 
   * Delete Workflow Definition.
   */
  'deleteDefinition'(
    parameters?: Parameters<Paths.DeleteDefinition.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteDefinition.Responses.$204>
  /**
   * getAllClosingReasons - getAllClosingReasons
   * 
   * Get all Closing Reasons defined in the organization by default all Active.
   */
  'getAllClosingReasons'(
    parameters?: Parameters<Paths.GetAllClosingReasons.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetAllClosingReasons.Responses.$200>
  /**
   * createClosingReason - createClosingReason
   * 
   * A created Closing Reason is stored for the organization and will be displayed in the library of reasons.
   */
  'createClosingReason'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateClosingReason.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateClosingReason.Responses.$201>
  /**
   * getClosingReason - getClosingReason
   * 
   * Get specific closing reason by id from the organisation.
   */
  'getClosingReason'(
    parameters?: Parameters<Paths.GetClosingReason.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetClosingReason.Responses.$200>
  /**
   * updateClosingReason - updateClosingReason
   * 
   * Update an existing closing reason
   */
  'updateClosingReason'(
    parameters?: Parameters<Paths.UpdateClosingReason.PathParameters> | null,
    data?: Paths.UpdateClosingReason.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateClosingReason.Responses.$200>
  /**
   * deleteClosingReason - deleteClosingReason
   * 
   * Permanently delete a closing reason (Using INACTIVE status is recommended instead)
   */
  'deleteClosingReason'(
    parameters?: Parameters<Paths.DeleteClosingReason.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteClosingReason.Responses.$204>
  /**
   * getClosingReasonV1 - getClosingReasonV1
   * 
   * Get specific closing reason by id from the organisation.
   */
  'getClosingReasonV1'(
    parameters?: Parameters<Paths.GetClosingReasonV1.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetClosingReasonV1.Responses.$200>
  /**
   * changeReasonStatus - changeReasonStatus
   * 
   * Change the status of a Closing Reason (eg. ACTIVE to INACTIVE).
   */
  'changeReasonStatus'(
    parameters?: Parameters<Paths.ChangeReasonStatus.PathParameters> | null,
    data?: Paths.ChangeReasonStatus.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ChangeReasonStatus.Responses.$202>
  /**
   * getAllClosingReasonCategories - getAllClosingReasonCategories
   * 
   * Get all closing reason categories defined in the organization.
   */
  'getAllClosingReasonCategories'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetAllClosingReasonCategories.Responses.$200>
  /**
   * createClosingReasonCategory - createClosingReasonCategory
   * 
   * Create a category that closing reasons can be grouped under. Titles are unique per organization, ignoring case and surrounding whitespace.
   */
  'createClosingReasonCategory'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateClosingReasonCategory.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateClosingReasonCategory.Responses.$201>
  /**
   * getClosingReasonCategory - getClosingReasonCategory
   * 
   * Get a closing reason category by id.
   */
  'getClosingReasonCategory'(
    parameters?: Parameters<Paths.V1WorkflowsClosingReasonCategories$CategoryId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetClosingReasonCategory.Responses.$200>
  /**
   * updateClosingReasonCategory - updateClosingReasonCategory
   * 
   * Rename a closing reason category. Running flows keep the title they started with.
   */
  'updateClosingReasonCategory'(
    parameters?: Parameters<Paths.V1WorkflowsClosingReasonCategories$CategoryId.PathParameters> | null,
    data?: Paths.UpdateClosingReasonCategory.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateClosingReasonCategory.Responses.$200>
  /**
   * deleteClosingReasonCategory - deleteClosingReasonCategory
   * 
   * Delete a closing reason category. Its reasons are kept and lose their category.
   */
  'deleteClosingReasonCategory'(
    parameters?: Parameters<Paths.V1WorkflowsClosingReasonCategories$CategoryId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteClosingReasonCategory.Responses.$204>
  /**
   * getWorkflowClosingReasons - getWorkflowClosingReasons
   * 
   * Returns all closing reasons defined for the workflow.
   */
  'getWorkflowClosingReasons'(
    parameters?: Parameters<Paths.GetWorkflowClosingReasons.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetWorkflowClosingReasons.Responses.$200>
  /**
   * setWorkflowClosingReasons - setWorkflowClosingReasons
   * 
   * Sets which closing reasons are defined for this workflow, based on the entire closing reasons catalog.
   */
  'setWorkflowClosingReasons'(
    parameters?: Parameters<Paths.SetWorkflowClosingReasons.PathParameters> | null,
    data?: Paths.SetWorkflowClosingReasons.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetWorkflowClosingReasons.Responses.$201>
}

export interface PathsDictionary {
  ['/v1/workflows/limits/max-allowed']: {
    /**
     * getMaxAllowedLimit - getMaxAllowedLimit
     * 
     * Get limits and number of created executions for an Organization.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMaxAllowedLimit.Responses.$200>
  }
  ['/v1/workflows/definitions']: {
    /**
     * getDefinitions - getDefinitions
     * 
     * Retrieve all V1 workflow definitions belonging to the authenticated organization.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetDefinitions.Responses.$200>
    /**
     * createDefinition - createDefinition
     * 
     * Create a new V1 workflow definition. The definition consists of sections and steps
     * that define the structure of the workflow. Once created, the definition can be used
     * to start workflow executions.
     * 
     * Deprecated: from 17 October 2026 00:00 Europe/Berlin this endpoint answers 409 —
     * create a flow via `POST /v2/flows/templates` instead.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateDefinition.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateDefinition.Responses.$201>
  }
  ['/v2/flows/templates']: {
    /**
     * listFlowTemplates - listFlowTemplates
     * 
     * List all Flow Templates for a customer. Optionally, you can filter flow templates by trigger values. A stored template that cannot be read is left out and logged.
     */
    'get'(
      parameters?: Parameters<Paths.ListFlowTemplates.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListFlowTemplates.Responses.$200>
    /**
     * createFlowTemplate - createFlowTemplate
     * 
     * Create a new Flow Template (V2 workflow definition).
     * 
     * A flow template defines the structure of a workflow including its phases, tasks,
     * edges (connections between tasks), and trigger configuration. Once created, the
     * template can be used to start workflow executions.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CreateFlowTemplate.QueryParameters> | null,
      data?: Paths.CreateFlowTemplate.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateFlowTemplate.Responses.$201>
  }
  ['/v2/flows/templates:validate']: {
    /**
     * validateFlowTemplate - validateFlowTemplate
     * 
     * Checks a flow template the way a save checks it, without saving anything.
     * 
     * Without `flow_id`, the body is checked as `createFlowTemplate` would check it. With `flow_id`, it is
     * checked as `updateFlowTemplate` would check an update of that flow, against the flow as stored.
     * The same query parameters apply as on those endpoints.
     * 
     * Every check a save makes before it writes runs, in the same order, including that every automation
     * task names an automation that exists. Nothing is stored, no automation is created or changed, and no
     * save metric is published. A save can still fail where this cannot look: while it writes, e.g. when
     * automation-api refuses the configuration of an automation the save creates, or when another save
     * changed the flow in between.
     * 
     * A refused body answers 200 with `valid: false` and the `issues` a save would refuse it with. A body that
     * passes also gets the `warnings` that do not block a save, and the `changes` the save would make to it.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.ValidateFlowTemplate.QueryParameters> | null,
      data?: Paths.ValidateFlowTemplate.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ValidateFlowTemplate.Responses.$200>
  }
  ['/v2/flows/templates:search']: {
    /**
     * searchFlowTemplates - searchFlowTemplates
     * 
     * Search for flow templates by name, trigger type, enabled status, and more. A stored template that cannot be read is left out and logged.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SearchFlowTemplates.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SearchFlowTemplates.Responses.$200>
  }
  ['/v2/flows/templates/{flowId}']: {
    /**
     * getFlowTemplate - getFlowTemplate
     * 
     * Retrieve a specific flow template by its unique identifier.
     */
    'get'(
      parameters?: Parameters<Paths.GetFlowTemplate.QueryParameters & Paths.GetFlowTemplate.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFlowTemplate.Responses.$200>
    /**
     * updateFlowTemplate - updateFlowTemplate
     * 
     * Update Flow Template.
     */
    'put'(
      parameters?: Parameters<Paths.UpdateFlowTemplate.QueryParameters & Paths.UpdateFlowTemplate.PathParameters> | null,
      data?: Paths.UpdateFlowTemplate.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateFlowTemplate.Responses.$200>
    /**
     * deleteFlowTemplate - deleteFlowTemplate
     * 
     * Delete Flow Template.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteFlowTemplate.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteFlowTemplate.Responses.$204>
  }
  ['/v2/flows/templates/{flowId}/revisions']: {
    /**
     * createFlowRevision - createFlowRevision
     * 
     * Save a flow as a new revision on top of its latest one. The published flow does not change.
     * The revision holds `enabled` and `keep_task_automations_in_sync` like every other field of the flow.
     * The body is checked like an update. A save that changes nothing returns the latest revision with 200.
     * With `publish`, the revision is published in the same request, as `publishFlowRevision` publishes
     * one. It is stored and published in one write: a publish that is refused stores no revision.
     * Answers 404 while flow versioning is off for the organization.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CreateFlowRevision.QueryParameters & Paths.CreateFlowRevision.PathParameters> | null,
      data?: Paths.CreateFlowRevision.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateFlowRevision.Responses.$200 | Paths.CreateFlowRevision.Responses.$201>
    /**
     * listFlowRevisions - listFlowRevisions
     * 
     * List the revisions of a flow, newest first, without their content.
     * Answers 404 while flow versioning is off for the organization.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListFlowRevisions.QueryParameters & Paths.ListFlowRevisions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListFlowRevisions.Responses.$200>
  }
  ['/v2/flows/templates/{flowId}/revisions/{revisionId}']: {
    /**
     * getFlowRevision - getFlowRevision
     * 
     * Get one revision of a flow with its content. `base` in place of the id returns the base revision,
     * also after the flow was deleted.
     * Answers 404 while flow versioning is off for the organization.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetFlowRevision.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFlowRevision.Responses.$200>
  }
  ['/v2/flows/templates/{flowId}/publish']: {
    /**
     * publishFlowRevision - publishFlowRevision
     * 
     * Make a revision the published flow. Publishing an older revision rolls the flow back to it.
     * The flow takes `enabled` and `keep_task_automations_in_sync` of the revision, and its automations
     * follow `enabled` as on an update.
     * Answers 404 while flow versioning is off for the organization.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.PublishFlowRevision.QueryParameters & Paths.PublishFlowRevision.PathParameters> | null,
      data?: Paths.PublishFlowRevision.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishFlowRevision.Responses.$200>
  }
  ['/v2/flows/{flowId}/scheduled-runs/summary']: {
    /**
     * getFlowScheduledRunsSummary - getFlowScheduledRunsSummary
     * 
     * Scheduled flows (AL-3800): the planned runs of the flow's schedule triggers, for the Flow Builder's question on disable (keep or cancel them, `scheduled_runs` of `updateFlowTemplate`). Needs the permission of reading the flow. A flow without schedule triggers has none.
     */
    'get'(
      parameters?: Parameters<Paths.GetFlowScheduledRunsSummary.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFlowScheduledRunsSummary.Responses.$200>
  }
  ['/v2/flows/templates/{flowId}/duplicate']: {
    /**
     * duplicateFlowTemplate - duplicateFlowTemplate
     * 
     * Create a copy of an existing flow template. The duplicated template will have a new
     * unique identifier and can be modified independently of the original. This is useful
     * for creating variations of existing workflows without starting from scratch.
     * A copy of a flow with a schedule trigger is created disabled and schedules nothing until it is
     * enabled (AL-3800). Its schedule triggers need flow versioning and the `flows-schedule-trigger` feature
     * (400 otherwise, nothing copied), and their attributes must be date or datetime attributes of their
     * schemas (400, or 503 when the schema cannot be read).
     * 
     */
    'post'(
      parameters?: Parameters<Paths.DuplicateFlowTemplate.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DuplicateFlowTemplate.Responses.$201>
  }
  ['/v1/workflows/definitions/{definitionId}']: {
    /**
     * getDefinition - getDefinition
     * 
     * Get specific Definition by id from the Organization.
     */
    'get'(
      parameters?: Parameters<Paths.GetDefinition.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetDefinition.Responses.$200>
    /**
     * updateDefinition - updateDefinition
     * 
     * Update Workflow Definition.
     */
    'put'(
      parameters?: Parameters<Paths.UpdateDefinition.PathParameters> | null,
      data?: Paths.UpdateDefinition.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateDefinition.Responses.$200>
    /**
     * deleteDefinition - deleteDefinition
     * 
     * Delete Workflow Definition.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteDefinition.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteDefinition.Responses.$204>
  }
  ['/v1/workflows/closing-reasons']: {
    /**
     * getAllClosingReasons - getAllClosingReasons
     * 
     * Get all Closing Reasons defined in the organization by default all Active.
     */
    'get'(
      parameters?: Parameters<Paths.GetAllClosingReasons.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetAllClosingReasons.Responses.$200>
    /**
     * createClosingReason - createClosingReason
     * 
     * A created Closing Reason is stored for the organization and will be displayed in the library of reasons.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateClosingReason.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateClosingReason.Responses.$201>
  }
  ['/v2/workflows/closing-reasons/{reasonId}']: {
    /**
     * getClosingReason - getClosingReason
     * 
     * Get specific closing reason by id from the organisation.
     */
    'get'(
      parameters?: Parameters<Paths.GetClosingReason.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetClosingReason.Responses.$200>
    /**
     * updateClosingReason - updateClosingReason
     * 
     * Update an existing closing reason
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateClosingReason.PathParameters> | null,
      data?: Paths.UpdateClosingReason.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateClosingReason.Responses.$200>
    /**
     * deleteClosingReason - deleteClosingReason
     * 
     * Permanently delete a closing reason (Using INACTIVE status is recommended instead)
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteClosingReason.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteClosingReason.Responses.$204>
  }
  ['/v1/workflows/closing-reasons/{reasonId}']: {
    /**
     * getClosingReasonV1 - getClosingReasonV1
     * 
     * Get specific closing reason by id from the organisation.
     */
    'get'(
      parameters?: Parameters<Paths.GetClosingReasonV1.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetClosingReasonV1.Responses.$200>
    /**
     * changeReasonStatus - changeReasonStatus
     * 
     * Change the status of a Closing Reason (eg. ACTIVE to INACTIVE).
     */
    'patch'(
      parameters?: Parameters<Paths.ChangeReasonStatus.PathParameters> | null,
      data?: Paths.ChangeReasonStatus.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ChangeReasonStatus.Responses.$202>
  }
  ['/v1/workflows/closing-reason-categories']: {
    /**
     * getAllClosingReasonCategories - getAllClosingReasonCategories
     * 
     * Get all closing reason categories defined in the organization.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetAllClosingReasonCategories.Responses.$200>
    /**
     * createClosingReasonCategory - createClosingReasonCategory
     * 
     * Create a category that closing reasons can be grouped under. Titles are unique per organization, ignoring case and surrounding whitespace.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateClosingReasonCategory.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateClosingReasonCategory.Responses.$201>
  }
  ['/v1/workflows/closing-reason-categories/{categoryId}']: {
    /**
     * getClosingReasonCategory - getClosingReasonCategory
     * 
     * Get a closing reason category by id.
     */
    'get'(
      parameters?: Parameters<Paths.V1WorkflowsClosingReasonCategories$CategoryId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetClosingReasonCategory.Responses.$200>
    /**
     * updateClosingReasonCategory - updateClosingReasonCategory
     * 
     * Rename a closing reason category. Running flows keep the title they started with.
     */
    'patch'(
      parameters?: Parameters<Paths.V1WorkflowsClosingReasonCategories$CategoryId.PathParameters> | null,
      data?: Paths.UpdateClosingReasonCategory.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateClosingReasonCategory.Responses.$200>
    /**
     * deleteClosingReasonCategory - deleteClosingReasonCategory
     * 
     * Delete a closing reason category. Its reasons are kept and lose their category.
     */
    'delete'(
      parameters?: Parameters<Paths.V1WorkflowsClosingReasonCategories$CategoryId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteClosingReasonCategory.Responses.$204>
  }
  ['/v1/workflows/definitions/{definitionId}/closing-reasons']: {
    /**
     * getWorkflowClosingReasons - getWorkflowClosingReasons
     * 
     * Returns all closing reasons defined for the workflow.
     */
    'get'(
      parameters?: Parameters<Paths.GetWorkflowClosingReasons.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetWorkflowClosingReasons.Responses.$200>
    /**
     * setWorkflowClosingReasons - setWorkflowClosingReasons
     * 
     * Sets which closing reasons are defined for this workflow, based on the entire closing reasons catalog.
     */
    'patch'(
      parameters?: Parameters<Paths.SetWorkflowClosingReasons.PathParameters> | null,
      data?: Paths.SetWorkflowClosingReasons.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetWorkflowClosingReasons.Responses.$201>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type ActionSchedule = Components.Schemas.ActionSchedule;
export type AgentConfig = Components.Schemas.AgentConfig;
export type AiAgentTask = Components.Schemas.AiAgentTask;
export type AiPrefillConfig = Components.Schemas.AiPrefillConfig;
export type AiPrefillExtractionField = Components.Schemas.AiPrefillExtractionField;
export type AiPrefillMapping = Components.Schemas.AiPrefillMapping;
export type AssigneeFilter = Components.Schemas.AssigneeFilter;
export type AssigneeFilterCondition = Components.Schemas.AssigneeFilterCondition;
export type AssigneeSync = Components.Schemas.AssigneeSync;
export type AutomationConfig = Components.Schemas.AutomationConfig;
export type AutomationFailurePolicy = Components.Schemas.AutomationFailurePolicy;
export type AutomationInputContext = Components.Schemas.AutomationInputContext;
export type AutomationInputExtraContextRef = Components.Schemas.AutomationInputExtraContextRef;
export type AutomationInputExtraLinkedEntityRef = Components.Schemas.AutomationInputExtraLinkedEntityRef;
export type AutomationInputExtraTaskRef = Components.Schemas.AutomationInputExtraTaskRef;
export type AutomationOutputContext = Components.Schemas.AutomationOutputContext;
export type AutomationTask = Components.Schemas.AutomationTask;
export type AutomationTrigger = Components.Schemas.AutomationTrigger;
export type ChangeReasonStatusReq = Components.Schemas.ChangeReasonStatusReq;
export type ClosingReason = Components.Schemas.ClosingReason;
export type ClosingReasonCategories = Components.Schemas.ClosingReasonCategories;
export type ClosingReasonCategory = Components.Schemas.ClosingReasonCategory;
export type ClosingReasonCategoryNotFoundResp = Components.Schemas.ClosingReasonCategoryNotFoundResp;
export type ClosingReasonCategoryPayload = Components.Schemas.ClosingReasonCategoryPayload;
export type ClosingReasonCategoryRef = Components.Schemas.ClosingReasonCategoryRef;
export type ClosingReasonId = Components.Schemas.ClosingReasonId;
export type ClosingReasonNotFoundResp = Components.Schemas.ClosingReasonNotFoundResp;
export type ClosingReasons = Components.Schemas.ClosingReasons;
export type ClosingReasonsIds = Components.Schemas.ClosingReasonsIds;
export type ClosingReasonsStatus = Components.Schemas.ClosingReasonsStatus;
export type Condition = Components.Schemas.Condition;
export type CreateFlowRevisionReq = Components.Schemas.CreateFlowRevisionReq;
export type CreateFlowTemplate = Components.Schemas.CreateFlowTemplate;
export type DecisionTask = Components.Schemas.DecisionTask;
export type DefinitionNotFoundResp = Components.Schemas.DefinitionNotFoundResp;
export type DelayedSchedule = Components.Schemas.DelayedSchedule;
export type DueDateConfig = Components.Schemas.DueDateConfig;
export type DynamicDueDate = Components.Schemas.DynamicDueDate;
export type ECPDetails = Components.Schemas.ECPDetails;
export type Edge = Components.Schemas.Edge;
export type EmailReviewConfig = Components.Schemas.EmailReviewConfig;
export type EnableRequirement = Components.Schemas.EnableRequirement;
export type EntitySync = Components.Schemas.EntitySync;
export type ErrorResp = Components.Schemas.ErrorResp;
export type EvaluationSource = Components.Schemas.EvaluationSource;
export type FlowContextSettings = Components.Schemas.FlowContextSettings;
export type FlowDisableDetails = Components.Schemas.FlowDisableDetails;
export type FlowDisplayRule = Components.Schemas.FlowDisplayRule;
export type FlowLimitWarning = Components.Schemas.FlowLimitWarning;
export type FlowRevision = Components.Schemas.FlowRevision;
export type FlowRevisionList = Components.Schemas.FlowRevisionList;
export type FlowRevisionMetadata = Components.Schemas.FlowRevisionMetadata;
export type FlowRuleAnchor = Components.Schemas.FlowRuleAnchor;
export type FlowStructuralWarning = Components.Schemas.FlowStructuralWarning;
export type FlowTemplate = Components.Schemas.FlowTemplate;
export type FlowTemplateBase = Components.Schemas.FlowTemplateBase;
export type FlowTemplateId = Components.Schemas.FlowTemplateId;
export type FlowTemplatesList = Components.Schemas.FlowTemplatesList;
export type FlowValidationChange = Components.Schemas.FlowValidationChange;
export type FlowValidationIssue = Components.Schemas.FlowValidationIssue;
export type FlowValidationResult = Components.Schemas.FlowValidationResult;
export type ImmediateSchedule = Components.Schemas.ImmediateSchedule;
export type ItemType = Components.Schemas.ItemType;
export type JourneyAutomationTrigger = Components.Schemas.JourneyAutomationTrigger;
export type JourneyContextParameter = Components.Schemas.JourneyContextParameter;
export type JourneyContextUsage = Components.Schemas.JourneyContextUsage;
export type JourneyContextUsagesReq = Components.Schemas.JourneyContextUsagesReq;
export type JourneyContextUsagesResp = Components.Schemas.JourneyContextUsagesResp;
export type JourneySubmissionTrigger = Components.Schemas.JourneySubmissionTrigger;
export type LegacyAutomationDefinition = Components.Schemas.LegacyAutomationDefinition;
export type LoopDefinition = Components.Schemas.LoopDefinition;
export type MainContextAnchor = Components.Schemas.MainContextAnchor;
export type MainContextSetting = Components.Schemas.MainContextSetting;
export type ManualTask = Components.Schemas.ManualTask;
export type ManualTrigger = Components.Schemas.ManualTrigger;
export type MaxAllowedLimit = Components.Schemas.MaxAllowedLimit;
export type OnHoldConfig = Components.Schemas.OnHoldConfig;
export type OnHoldFieldMode = Components.Schemas.OnHoldFieldMode;
export type OnHoldReasonOption = Components.Schemas.OnHoldReasonOption;
export type OnHoldResumeAfter = Components.Schemas.OnHoldResumeAfter;
export type Operator = Components.Schemas.Operator;
export type PartnerDetails = Components.Schemas.PartnerDetails;
export type Phase = Components.Schemas.Phase;
export type PublishFlowRevisionReq = Components.Schemas.PublishFlowRevisionReq;
export type PublishSavedRevisionReq = Components.Schemas.PublishSavedRevisionReq;
export type RelativeSchedule = Components.Schemas.RelativeSchedule;
export type RuleAnchor = Components.Schemas.RuleAnchor;
export type ScheduleTrigger = Components.Schemas.ScheduleTrigger;
export type ScheduledRunsSummary = Components.Schemas.ScheduledRunsSummary;
export type SearchFlowTemplates = Components.Schemas.SearchFlowTemplates;
export type Section = Components.Schemas.Section;
export type Stage = Components.Schemas.Stage;
export type StartDateConfig = Components.Schemas.StartDateConfig;
export type Statement = Components.Schemas.Statement;
export type Step = Components.Schemas.Step;
export type StepDescription = Components.Schemas.StepDescription;
export type StepJourney = Components.Schemas.StepJourney;
export type StepRequirement = Components.Schemas.StepRequirement;
export type StepType = Components.Schemas.StepType;
export type Subtask = Components.Schemas.Subtask;
export type Task = Components.Schemas.Task;
export type TaskAudience = Components.Schemas.TaskAudience;
export type TaskBase = Components.Schemas.TaskBase;
export type TaskType = Components.Schemas.TaskType;
export type TimeUnit = Components.Schemas.TimeUnit;
export type Trigger = Components.Schemas.Trigger;
export type TriggerMode = Components.Schemas.TriggerMode;
export type TriggerSchedule = Components.Schemas.TriggerSchedule;
export type TriggerScheduleOffset = Components.Schemas.TriggerScheduleOffset;
export type TriggerType = Components.Schemas.TriggerType;
export type UpdateEntityAttributes = Components.Schemas.UpdateEntityAttributes;
export type VariableAssignment = Components.Schemas.VariableAssignment;
export type Version = Components.Schemas.Version;
export type WorkflowDefinition = Components.Schemas.WorkflowDefinition;
