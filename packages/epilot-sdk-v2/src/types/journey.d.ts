/* Auto-copied from journey-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Parameters {
        export type DryRunV4 = boolean;
        /**
         * example:
         * true
         */
        export type JourneyDryRun = string; // Yn
        /**
         * example:
         * 509cdffe-424f-457a-95c2-9708c304ce77
         */
        export type JourneyIdV4 = string; // uuid
        /**
         * example:
         * 42
         */
        export type RevisionIdV4 = string;
    }
    export interface PathParameters {
        JourneyIdV4?: /**
         * example:
         * 509cdffe-424f-457a-95c2-9708c304ce77
         */
        Parameters.JourneyIdV4 /* uuid */;
        RevisionIdV4?: /**
         * example:
         * 42
         */
        Parameters.RevisionIdV4;
    }
    export interface QueryParameters {
        JourneyDryRun?: /**
         * example:
         * true
         */
        Parameters.JourneyDryRun /* Yn */;
        DryRunV4?: Parameters.DryRunV4;
    }
    namespace Responses {
        export type ConflictV4 = Schemas.ErrorV4;
        export type ForbiddenV4 = Schemas.ErrorV4;
        export type InvalidRequestV4 = Schemas.ErrorV4;
        export type NotEnabledV4 = Schemas.ErrorV4;
        export type NotFoundV4 = Schemas.ErrorV4;
        export type UnauthorizedV4 = Schemas.ErrorV4;
    }
    namespace Schemas {
        /**
         * A single button option data
         */
        export interface ButtonOption {
            /**
             * The value of the button
             * example:
             * Button Hidden Value
             */
            value?: string;
            /**
             * The label of the button
             * example:
             * Button Label
             */
            label?: string;
        }
        /**
         * One link a customer clicks. `label` and `description` are each either a
         * plain string or one string per language, deciding that independently.
         * Mirrors environments-api's `LinkFields`.
         *
         */
        export interface EnvironmentLink {
            url: string;
            label: string | {
                [name: string]: string;
            };
            description?: string | {
                [name: string]: string;
            };
        }
        /**
         * A list of links, served under this service's own `List<Link>` type
         * token. environments-api types the variable `List` and declares the
         * element type inside the value; journey-api composes the two so a
         * consumer needs only one discriminant.
         *
         */
        export interface EnvironmentLinkList {
            itemType: "Link";
            fallbackLanguage?: string;
            items: /**
             * One link a customer clicks. `label` and `description` are each either a
             * plain string or one string per language, deciding that independently.
             * Mirrors environments-api's `LinkFields`.
             *
             */
            EnvironmentLink[];
        }
        export interface EnvironmentMap {
            fallbackLanguage?: string;
            options: EnvironmentMapEntry[];
        }
        export interface EnvironmentMapEntry {
            key: string;
            value: string | {
                [name: string]: string;
            };
        }
        /**
         * A list of scalars, served under this service's own `List<Text>`,
         * `List<Number>` or `List<Boolean>` token (ER-5455). Read by logic
         * conditions; flattened to `items` by the journey runtime.
         *
         */
        export interface EnvironmentScalarList {
            itemType: "Text" | "Number" | "Boolean";
            items: (string | number | boolean)[];
        }
        export interface ErrorV4 {
            /**
             * The HTTP status code
             * example:
             * 404
             */
            status: number;
            /**
             * What went wrong; for an invalid request, the list of validation errors
             * example:
             * journey not found
             */
            error: /**
             * What went wrong; for an invalid request, the list of validation errors
             * example:
             * journey not found
             */
            string | {
                [name: string]: any;
            }[];
        }
        export interface ExternalValueError {
            /**
             * Absent for hook-level failures, when no result was produced.
             */
            result_id?: string;
            code: string;
            message?: string;
        }
        export interface ExtractedPartialResult {
            /**
             * ID of the new partial journey.
             */
            partialId: string;
            /**
             * The partial's first revision.
             * example:
             * 1
             */
            revisionId: string;
            /**
             * Whether the partial was published as version 1.
             */
            published: boolean;
            /**
             * The published version, when `published` is true.
             * example:
             * 1
             */
            version?: number;
            /**
             * The partial's issues. Any issue with severity `error` kept the partial from being published; the author fixes it in the partial. Besides the partial's own codes, `SUGGESTED_MAPPINGS_NOT_COPIED` (severity `warning`) says the source journey's mappings could not be read, so the partial has no suggested mappings, and `PARTIAL_NOT_PUBLISHED` (severity `warning`) says the partial had no errors but its data sources could not be saved or publishing it failed; its revision is saved and can be published later.
             *
             */
            issues: PartialIssue[];
        }
        export interface GenerateDocumentRequest {
            /**
             * Entity id for the template being used
             * example:
             * 1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p
             */
            file_id: string;
            /**
             * Custom values for variables in the template. Takes the higher precedence than others.
             */
            context_data: {
                additionalProperties?: string;
            };
            /**
             * Entity id used to resolve entity and relational template variables
             */
            context_entity_id?: string; // uuid
            /**
             * Language code for the document
             * example:
             * de
             */
            language?: string;
        }
        export interface GenerateDocumentResponse {
            job_id?: string; // uuid
            /**
             * Status of the job
             */
            job_status?: "STARTED" | "PROCESSING" | "SUCCESS" | "FAILED";
            /**
             * A message explaining the progress
             */
            message?: string;
            pdf_output?: {
                /**
                 * Pre-signed S3 GET URL for PDF preview
                 * example:
                 * https://document-api-prod.s3.eu-central-1.amazonaws.com/preview/my-template-OR-001.pdf
                 */
                preview_url?: string;
                /**
                 * example:
                 * {
                 *   "s3ref": {
                 *     "bucket": "document-api-preview-prod",
                 *     "key": "preview/my-template.pdf"
                 *   }
                 * }
                 */
                output_document?: {
                    /**
                     * Generated document filename for PDF
                     * example:
                     * my-template-OR-001.pdf
                     */
                    filename?: string;
                    s3ref?: S3Reference;
                };
            };
            docx_output?: {
                /**
                 * Pre-signed S3 GET URL for DOCX preview
                 * example:
                 * https://document-api-prod.s3.eu-central-1.amazonaws.com/preview/my-template-OR-001.docx
                 */
                preview_url?: string;
                /**
                 * example:
                 * {
                 *   "s3ref": {
                 *     "bucket": "document-api-preview-prod",
                 *     "key": "preview/my-template.docx"
                 *   }
                 * }
                 */
                output_document?: {
                    /**
                     * Generated document filename for DOCX
                     * example:
                     * my-template-OR-001.docx
                     */
                    filename?: string;
                    s3ref?: S3Reference;
                };
            };
            /**
             * List of variables and its corresponding replaced values from the document template
             */
            variable_payload?: {
                additionalProperties?: string;
            };
            template_settings?: /* Template Settings for document generation */ TemplateSettings;
        }
        export interface GetJourneysResponse {
        }
        export interface GetSettingsForJourney {
            /**
             * ID of an organization in epilot platform
             * example:
             * 739224
             */
            organizationId?: string;
            /**
             * The canary flag controls update frequency of epilot application: when true, customers receive continuous updates; when false, they only get updates with new version releases.
             * example:
             * true
             */
            canary?: boolean;
            /**
             * When set to false, third-party cookies and resources should be completely disabled to comply with GDPR regulations.
             * example:
             * true
             */
            thirdPartyCookies?: boolean;
            /**
             * Offline journeys (ER-5432): whether the published revision has settings.offline.enabled. Absent when the setting was never set.
             * example:
             * true
             */
            offline?: boolean;
        }
        /**
         * The current texts of the consent definitions the journey's Consents blocks use (`definitionId` on an entry of a ConsentsControl's `uischema.options.configs`), looked up from consent-api each time the journey is served. Present when the journey has such items. Read-only: like `templating`, it is dropped from any write, so a client that sends the configuration back never stores it.
         *
         */
        export interface Journey {
            [name: string]: any;
            journeyId?: string;
            organizationId: string;
            brandId?: string;
            name: string;
            steps: {
                showStepName?: boolean | null;
                displayName?: (string | null) | {
                    [name: string]: string;
                };
                title?: (string | null) | {
                    [name: string]: string;
                };
                subTitle?: (string | null) | {
                    [name: string]: string;
                };
                showStepSubtitle?: boolean | null;
                showStepper?: boolean | null;
                showStepperLabels?: boolean | null;
                stepperType?: "numbers" | "progress bar";
                hideNextButton?: boolean | null;
                guestVisible?: boolean | null;
                name: string;
                stepId?: string;
                schema: any;
                uischema: any;
                partialOrigin?: PartialOrigin;
                maxWidth?: "small" | "medium" | "large" | "extra large";
            }[];
            partialContract?: PartialContract;
            partials?: {
                [name: string]: PartialInstance;
            };
            design?: {
                logoUrl?: string | null;
                theme?: {
                    [name: string]: any;
                };
                designTokens?: {
                    [key: string]: any;
                };
            };
            rules?: {
                type: "inject" | "injectWithKey";
                sourceType: "journey" | "step" | "block";
                source: string;
                target: string;
            }[];
            logics?: {
                autoGeneratedId?: string;
                conditions: string[];
                actions: string[];
            }[];
            logicsV4?: {
                [name: string]: {
                    /**
                     * Unique identifier for logic. Use uuidv7
                     */
                    id?: string; // uuid
                    /**
                     * If true, logic can't be manipulated by the configuring user
                     */
                    protected?: boolean;
                    /**
                     * Indicates which action to take in case logic evaluates to true
                     */
                    action?: string;
                    /**
                     * Indicates when the logic should be evaluated
                     */
                    triggeredOn?: string;
                    conditions?: {
                        /**
                         * Operator to be applied between the fact value and the value
                         */
                        operator?: string;
                        /**
                         * If operator is a custom function, this needs to be provided
                         */
                        functionName?: string;
                        fact?: {
                            /**
                             * Unique identifier for a fact
                             */
                            id?: string; // uuid
                            /**
                             * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                             */
                            referenceType?: string;
                            /**
                             * Id of the reference
                             */
                            referenceId?: string;
                            /**
                             * Path to a property. Used if only part of the value is needed
                             */
                            path?: string;
                            /**
                             * If path is a reference, indicates the intention of it
                             */
                            meaning?: string;
                        };
                        value?: string | number | boolean | {
                            [key: string]: any;
                        } | any[];
                        args?: {
                            [key: string]: any;
                        };
                    }[][];
                    /**
                     * Logic specific settings. Will vary by type of logic
                     */
                    settings?: {
                        [key: string]: any;
                    };
                };
            };
            contextSchema?: {
                /**
                 * Unique identifier for the context schema item
                 */
                id?: string; // uuid
                /**
                 * Type of the parameter. It could be either an entity slug, or a text
                 */
                type: string;
                /**
                 * Expected key to be received in the context
                 */
                paramKey: string;
                /**
                 * Indicates if a value is expected to be provided
                 */
                isRequired?: boolean;
                /**
                 * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                 */
                shouldLoadEntity?: boolean;
                /**
                 * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                 */
                description?: string | null;
            }[];
            /**
             * Journey Template
             * example:
             * Sales template (Premium)
             */
            journey_type?: string;
            /**
             * If true, journey is displayed in read-only mode
             */
            protected?: boolean;
            /**
             * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
             */
            protectedEditable?: string[];
            settings?: {
                embedOptions?: {
                    mode?: "full-screen" | "inline";
                    /**
                     * example:
                     * de
                     */
                    lang?: string;
                    width?: string;
                    topBar?: boolean;
                    scrollToTop?: boolean;
                    button?: {
                        text?: string | null;
                        align?: "left" | "center" | "right";
                    };
                };
                safeModeAutomation?: boolean;
                /**
                 * DEPRECATED - This API will return hardcoded value of false. Please note that this field is internal to epilot and should not be used by external clients. If you wish to get the canary flag, please use the /v1/journey/{id}/settings API.
                 */
                canary?: boolean;
                designId: string;
                templateId?: string | null;
                entityId?: string | null;
                /**
                 * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                 */
                mappingsAutomationId?: string;
                /**
                 * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                 */
                newMappings?: boolean;
                /**
                 * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                 */
                flowId?: string | null;
                targetedCustomer?: string;
                description?: string | null;
                organizationSettings?: {
                    [name: string]: boolean;
                } | null;
                publicToken?: string | null;
                runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                filePurposes?: string[];
                entityTags?: string[];
                /**
                 * @deprecated Use addressSuggestionsFileId instead
                 */
                addressSuggestionsFileUrl?: string | null;
                addressSuggestionsFileId?: string | null;
                /**
                 * Country code for address format (e.g. DE, AT, CH, LU)
                 */
                addressSuggestionsCountryCode?: string | null;
                /**
                 * Whether address auto-complete is enabled
                 */
                addressSuggestionsEnableAutoComplete?: boolean;
                /**
                 * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                 */
                addressSuggestionsSource?: string[];
                /**
                 * Whether free text input is allowed when auto-complete is on
                 */
                addressSuggestionsEnableFreeText?: boolean;
                /**
                 * This property is deprecated and will be removed in a future version
                 */
                useNewDesign?: boolean;
                /**
                 * If true, some journey input labels are in Austrian format
                 */
                useAustrianLabels?: boolean;
                /**
                 * If true, the journey shows an icon to toggle dark mode
                 */
                enableDarkMode?: boolean;
                accessMode?: "PUBLIC" | "PRIVATE";
                /**
                 * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                 * example:
                 * [
                 *   "de",
                 *   "en"
                 * ]
                 */
                available_languages?: ("de" | "en" | "fr")[];
                /**
                 * Steps after this step require an authenticated session (auth gate)
                 */
                authGate?: {
                    /**
                     * The step containing the Login & Registration block
                     */
                    stepId: string;
                };
                /**
                 * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                 */
                sessionAttachment?: {
                    /**
                     * The paramKey of an entity context parameter
                     */
                    contextParameter: string;
                };
                isPublished?: boolean;
                status?: string;
                isActive?: boolean;
                savingProgress?: {
                    mode?: "auto" | "local" | "remote" | "none";
                    supportedRevision?: number;
                };
                /**
                 * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                 */
                thirdPartyCookies?: boolean;
                /**
                 * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                 *
                 */
                betaFeatures?: {
                    /**
                     * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                     *
                     */
                    modernProducts?: boolean;
                    /**
                     * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                     *
                     */
                    modernLauncher?: boolean;
                    /**
                     * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                     *
                     */
                    sparkDesign?: boolean;
                };
                /**
                 * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                 *
                 */
                offline?: {
                    /**
                     * Prepare this journey for offline use on devices that open it online first.
                     */
                    enabled: boolean;
                    /**
                     * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                     * example:
                     * 24
                     */
                    packTtlHours?: number;
                } | null;
            };
            validationRules?: /**
             * References to validation rules organized by blocks and fields.
             * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
             * or rule references (for field-level rules).
             *
             * example:
             * {
             *   "block1": "rule123",
             *   "block2": [
             *     "rule456",
             *     "rule789"
             *   ],
             *   "block3": {
             *     "field1": "rule101",
             *     "field2": [
             *       "rule102",
             *       "rule103"
             *     ]
             *   }
             * }
             */
            ValidationRuleRef;
            /**
             * Manifest/Blueprint ID used to create/update the entity
             */
            _manifest?: string /* uuid */[];
            createdBy?: string;
            updatedBy?: string | null;
            /**
             * If passed with value of null, the API won't modify the lastModifiedAt field on updating the journey
             */
            __lastModifiedAt?: string | null;
            createdAt: string;
            lastModifiedAt: string;
            deletedAt?: string;
            /**
             * Revision row number of this item. `0` is the journey record, the published version.
             *
             */
            version: number;
            /**
             * Legacy change counter of the published version, kept for compatibility: bumped whenever the published version changes and used for optimistic concurrency on `PUT`, by submissions (`journey_context.journey_revision`) and by save-and-continue. Saving a revision never changes it. Versioning metadata is only available via `publish-state`.
             *
             */
            revisions: number;
            featureFlags?: {
                [name: string]: any;
            };
            templating?: JourneyTemplating;
            /**
             * Keyed by consent definition id; every id the journey uses has an entry
             */
            consentDefinitions?: {
                [name: string]: /**
                 * `published`: offered, with its current text. `not_offered`: archived, a draft or unknown, so the customer does not see it. `unavailable`: it could not be loaded now (consent-api failed or timed out, or an environment variable its text uses could not be resolved), so the checkbox is shown disabled.
                 *
                 */
                JourneyConsentDefinition;
            };
            /**
             * Every consent definition the organization has published, in the order a Consents block that shows them all shows them (by topic, then channel, then name); each also has an entry in `consentDefinitions`. Present when a Consents block for the signed-in customer has `showAllPublished`, and left out when they could not be loaded. Read-only like `consentDefinitions`.
             *
             */
            publishedConsentDefinitionIds?: string[];
        }
        /**
         * Journeys read from the API always carry an explicit `settings.isActive`. The flag remains optional in request bodies.
         *
         */
        export interface JourneyActivationGuarantee {
            settings: {
                /**
                 * Whether the journey is active (accessible to end customers)
                 */
                isActive: boolean;
            };
        }
        export interface JourneyAuditInfo {
            createdAt: string;
            lastModifiedAt: string;
            deletedAt?: string;
            /**
             * Revision row number of this item. `0` is the journey record, the published version.
             *
             */
            version: number;
            /**
             * Legacy change counter of the published version, kept for compatibility: bumped whenever the published version changes and used for optimistic concurrency on `PUT`, by submissions (`journey_context.journey_revision`) and by save-and-continue. Saving a revision never changes it. Versioning metadata is only available via `publish-state`.
             *
             */
            revisions: number;
        }
        export interface JourneyBlockV4 {
            [name: string]: any;
            id: string;
            stepId: string;
            type: string;
            name: string;
            orderIndex: number;
            /**
             * The group block this block sits in
             */
            parent?: string;
            settings?: {
                [name: string]: any;
            };
        }
        /**
         * Config v4 as it is stored: steps, blocks, logics and context parameters keyed by their ids, and the settings a person configures. Property names inside are camelCase, as in the builder and the journey app. The settings of each block type are not described here.
         *
         */
        export interface JourneyConfigV4 {
            __schemaVersion: "v4";
            type: "regular" | "launcher" | "post-qualification";
            status: "published" | "draft";
            name: string;
            protected?: boolean;
            protectedEditable?: string[];
            /**
             * Journey settings; never holds the public token, the entity tags or the active flag
             */
            settings: {
                [name: string]: any;
                language: string;
            };
            firstStepId?: string;
            steps?: {
                [name: string]: JourneyStepV4;
            };
            blocks?: {
                [name: string]: JourneyBlockV4;
            };
            logics?: {
                [name: string]: JourneyLogicV4;
            };
            contextParameters?: {
                [name: string]: JourneyContextParameterV4;
            };
            /**
             * The journeys a launcher offers, keyed by journey id
             */
            journeys?: {
                [name: string]: {
                    [name: string]: any;
                    journeyId: string;
                    orderIndex: number;
                };
            };
            datasources?: {
                [name: string]: any;
            }[];
        }
        /**
         * `published`: offered, with its current text. `not_offered`: archived, a draft or unknown, so the customer does not see it. `unavailable`: it could not be loaded now (consent-api failed or timed out, or an environment variable its text uses could not be resolved), so the checkbox is shown disabled.
         *
         */
        export type JourneyConsentDefinition = /**
         * `published`: offered, with its current text. `not_offered`: archived, a draft or unknown, so the customer does not see it. `unavailable`: it could not be loaded now (consent-api failed or timed out, or an environment variable its text uses could not be resolved), so the checkbox is shown disabled.
         *
         */
        JourneyPublishedConsentDefinition | JourneyUnresolvedConsentDefinition;
        /**
         * The current texts of the consent definitions the journey's Consents blocks use (`definitionId` on an entry of a ConsentsControl's `uischema.options.configs`), looked up from consent-api each time the journey is served. Present when the journey has such items. Read-only: like `templating`, it is dropped from any write, so a client that sends the configuration back never stores it.
         *
         */
        export interface JourneyConsentDefinitionsContext {
            /**
             * Keyed by consent definition id; every id the journey uses has an entry
             */
            consentDefinitions?: {
                [name: string]: /**
                 * `published`: offered, with its current text. `not_offered`: archived, a draft or unknown, so the customer does not see it. `unavailable`: it could not be loaded now (consent-api failed or timed out, or an environment variable its text uses could not be resolved), so the checkbox is shown disabled.
                 *
                 */
                JourneyConsentDefinition;
            };
            /**
             * Every consent definition the organization has published, in the order a Consents block that shows them all shows them (by topic, then channel, then name); each also has an entry in `consentDefinitions`. Present when a Consents block for the signed-in customer has `showAllPublished`, and left out when they could not be loaded. Read-only like `consentDefinitions`.
             *
             */
            publishedConsentDefinitionIds?: string[];
        }
        export interface JourneyContextParameterV4 {
            [name: string]: any;
            id: string;
            type: string;
            paramKey: string;
        }
        export interface JourneyCreationRequest {
            [name: string]: any;
            journeyId?: string;
            organizationId: string;
            brandId?: string;
            name: string;
            steps: {
                showStepName?: boolean | null;
                displayName?: (string | null) | {
                    [name: string]: string;
                };
                title?: (string | null) | {
                    [name: string]: string;
                };
                subTitle?: (string | null) | {
                    [name: string]: string;
                };
                showStepSubtitle?: boolean | null;
                showStepper?: boolean | null;
                showStepperLabels?: boolean | null;
                stepperType?: "numbers" | "progress bar";
                hideNextButton?: boolean | null;
                guestVisible?: boolean | null;
                name: string;
                stepId?: string;
                schema: any;
                uischema: any;
                partialOrigin?: PartialOrigin;
                maxWidth?: "small" | "medium" | "large" | "extra large";
            }[];
            partialContract?: PartialContract;
            partials?: {
                [name: string]: PartialInstance;
            };
            design?: {
                logoUrl?: string | null;
                theme?: {
                    [name: string]: any;
                };
                designTokens?: {
                    [key: string]: any;
                };
            };
            rules?: {
                type: "inject" | "injectWithKey";
                sourceType: "journey" | "step" | "block";
                source: string;
                target: string;
            }[];
            logics?: {
                autoGeneratedId?: string;
                conditions: string[];
                actions: string[];
            }[];
            logicsV4?: {
                [name: string]: {
                    /**
                     * Unique identifier for logic. Use uuidv7
                     */
                    id?: string; // uuid
                    /**
                     * If true, logic can't be manipulated by the configuring user
                     */
                    protected?: boolean;
                    /**
                     * Indicates which action to take in case logic evaluates to true
                     */
                    action?: string;
                    /**
                     * Indicates when the logic should be evaluated
                     */
                    triggeredOn?: string;
                    conditions?: {
                        /**
                         * Operator to be applied between the fact value and the value
                         */
                        operator?: string;
                        /**
                         * If operator is a custom function, this needs to be provided
                         */
                        functionName?: string;
                        fact?: {
                            /**
                             * Unique identifier for a fact
                             */
                            id?: string; // uuid
                            /**
                             * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                             */
                            referenceType?: string;
                            /**
                             * Id of the reference
                             */
                            referenceId?: string;
                            /**
                             * Path to a property. Used if only part of the value is needed
                             */
                            path?: string;
                            /**
                             * If path is a reference, indicates the intention of it
                             */
                            meaning?: string;
                        };
                        value?: string | number | boolean | {
                            [key: string]: any;
                        } | any[];
                        args?: {
                            [key: string]: any;
                        };
                    }[][];
                    /**
                     * Logic specific settings. Will vary by type of logic
                     */
                    settings?: {
                        [key: string]: any;
                    };
                };
            };
            contextSchema?: {
                /**
                 * Unique identifier for the context schema item
                 */
                id?: string; // uuid
                /**
                 * Type of the parameter. It could be either an entity slug, or a text
                 */
                type: string;
                /**
                 * Expected key to be received in the context
                 */
                paramKey: string;
                /**
                 * Indicates if a value is expected to be provided
                 */
                isRequired?: boolean;
                /**
                 * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                 */
                shouldLoadEntity?: boolean;
                /**
                 * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                 */
                description?: string | null;
            }[];
            /**
             * Journey Template
             * example:
             * Sales template (Premium)
             */
            journey_type?: string;
            /**
             * If true, journey is displayed in read-only mode
             */
            protected?: boolean;
            /**
             * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
             */
            protectedEditable?: string[];
            settings?: {
                embedOptions?: {
                    mode?: "full-screen" | "inline";
                    /**
                     * example:
                     * de
                     */
                    lang?: string;
                    width?: string;
                    topBar?: boolean;
                    scrollToTop?: boolean;
                    button?: {
                        text?: string | null;
                        align?: "left" | "center" | "right";
                    };
                };
                safeModeAutomation?: boolean;
                /**
                 * DEPRECATED - This API will return hardcoded value of false. Please note that this field is internal to epilot and should not be used by external clients. If you wish to get the canary flag, please use the /v1/journey/{id}/settings API.
                 */
                canary?: boolean;
                designId: string;
                templateId?: string | null;
                entityId?: string | null;
                /**
                 * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                 */
                mappingsAutomationId?: string;
                /**
                 * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                 */
                newMappings?: boolean;
                /**
                 * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                 */
                flowId?: string | null;
                targetedCustomer?: string;
                description?: string | null;
                organizationSettings?: {
                    [name: string]: boolean;
                } | null;
                publicToken?: string | null;
                runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                filePurposes?: string[];
                entityTags?: string[];
                /**
                 * @deprecated Use addressSuggestionsFileId instead
                 */
                addressSuggestionsFileUrl?: string | null;
                addressSuggestionsFileId?: string | null;
                /**
                 * Country code for address format (e.g. DE, AT, CH, LU)
                 */
                addressSuggestionsCountryCode?: string | null;
                /**
                 * Whether address auto-complete is enabled
                 */
                addressSuggestionsEnableAutoComplete?: boolean;
                /**
                 * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                 */
                addressSuggestionsSource?: string[];
                /**
                 * Whether free text input is allowed when auto-complete is on
                 */
                addressSuggestionsEnableFreeText?: boolean;
                /**
                 * This property is deprecated and will be removed in a future version
                 */
                useNewDesign?: boolean;
                /**
                 * If true, some journey input labels are in Austrian format
                 */
                useAustrianLabels?: boolean;
                /**
                 * If true, the journey shows an icon to toggle dark mode
                 */
                enableDarkMode?: boolean;
                accessMode?: "PUBLIC" | "PRIVATE";
                /**
                 * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                 * example:
                 * [
                 *   "de",
                 *   "en"
                 * ]
                 */
                available_languages?: ("de" | "en" | "fr")[];
                /**
                 * Steps after this step require an authenticated session (auth gate)
                 */
                authGate?: {
                    /**
                     * The step containing the Login & Registration block
                     */
                    stepId: string;
                };
                /**
                 * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                 */
                sessionAttachment?: {
                    /**
                     * The paramKey of an entity context parameter
                     */
                    contextParameter: string;
                };
                isPublished?: boolean;
                status?: string;
                isActive?: boolean;
                savingProgress?: {
                    mode?: "auto" | "local" | "remote" | "none";
                    supportedRevision?: number;
                };
                /**
                 * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                 */
                thirdPartyCookies?: boolean;
                /**
                 * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                 *
                 */
                betaFeatures?: {
                    /**
                     * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                     *
                     */
                    modernProducts?: boolean;
                    /**
                     * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                     *
                     */
                    modernLauncher?: boolean;
                    /**
                     * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                     *
                     */
                    sparkDesign?: boolean;
                };
                /**
                 * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                 *
                 */
                offline?: {
                    /**
                     * Prepare this journey for offline use on devices that open it online first.
                     */
                    enabled: boolean;
                    /**
                     * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                     * example:
                     * 24
                     */
                    packTtlHours?: number;
                } | null;
            };
            validationRules?: /**
             * References to validation rules organized by blocks and fields.
             * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
             * or rule references (for field-level rules).
             *
             * example:
             * {
             *   "block1": "rule123",
             *   "block2": [
             *     "rule456",
             *     "rule789"
             *   ],
             *   "block3": {
             *     "field1": "rule101",
             *     "field2": [
             *       "rule102",
             *       "rule103"
             *     ]
             *   }
             * }
             */
            ValidationRuleRef;
            /**
             * Manifest/Blueprint ID used to create/update the entity
             */
            _manifest?: string /* uuid */[];
            createdBy?: string;
            updatedBy?: string | null;
            /**
             * If passed with value of null, the API won't modify the lastModifiedAt field on updating the journey
             */
            __lastModifiedAt?: string | null;
        }
        export interface JourneyCreationRequestV2 {
            journeyId?: string;
            brandId?: string;
            name: string;
            steps: {
                showStepName?: boolean | null;
                displayName?: (string | null) | {
                    [name: string]: string;
                };
                title?: (string | null) | {
                    [name: string]: string;
                };
                subTitle?: (string | null) | {
                    [name: string]: string;
                };
                showStepSubtitle?: boolean | null;
                showStepper?: boolean | null;
                showStepperLabels?: boolean | null;
                stepperType?: "numbers" | "progress bar";
                hideNextButton?: boolean | null;
                guestVisible?: boolean | null;
                name: string;
                stepId?: string;
                schema: any;
                uischema: any;
                partialOrigin?: PartialOrigin;
                maxWidth?: "small" | "medium" | "large" | "extra large";
            }[];
            partialContract?: PartialContract;
            partials?: {
                [name: string]: PartialInstance;
            };
            design?: {
                logoUrl?: string | null;
                theme?: {
                    [name: string]: any;
                };
                designTokens?: {
                    [key: string]: any;
                };
            };
            rules?: {
                type: "inject" | "injectWithKey";
                sourceType: "journey" | "step" | "block";
                source: string;
                target: string;
            }[];
            logics?: {
                autoGeneratedId?: string;
                conditions: string[];
                actions: string[];
            }[];
            logicsV4?: {
                [name: string]: {
                    /**
                     * Unique identifier for logic. Use uuidv7
                     */
                    id?: string; // uuid
                    /**
                     * If true, logic can't be manipulated by the configuring user
                     */
                    protected?: boolean;
                    /**
                     * Indicates which action to take in case logic evaluates to true
                     */
                    action?: string;
                    /**
                     * Indicates when the logic should be evaluated
                     */
                    triggeredOn?: string;
                    conditions?: {
                        /**
                         * Operator to be applied between the fact value and the value
                         */
                        operator?: string;
                        /**
                         * If operator is a custom function, this needs to be provided
                         */
                        functionName?: string;
                        fact?: {
                            /**
                             * Unique identifier for a fact
                             */
                            id?: string; // uuid
                            /**
                             * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                             */
                            referenceType?: string;
                            /**
                             * Id of the reference
                             */
                            referenceId?: string;
                            /**
                             * Path to a property. Used if only part of the value is needed
                             */
                            path?: string;
                            /**
                             * If path is a reference, indicates the intention of it
                             */
                            meaning?: string;
                        };
                        value?: string | number | boolean | {
                            [key: string]: any;
                        } | any[];
                        args?: {
                            [key: string]: any;
                        };
                    }[][];
                    /**
                     * Logic specific settings. Will vary by type of logic
                     */
                    settings?: {
                        [key: string]: any;
                    };
                };
            };
            contextSchema?: {
                /**
                 * Unique identifier for the context schema item
                 */
                id?: string; // uuid
                /**
                 * Type of the parameter. It could be either an entity slug, or a text
                 */
                type: string;
                /**
                 * Expected key to be received in the context
                 */
                paramKey: string;
                /**
                 * Indicates if a value is expected to be provided
                 */
                isRequired?: boolean;
                /**
                 * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                 */
                shouldLoadEntity?: boolean;
                /**
                 * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                 */
                description?: string | null;
            }[];
            /**
             * Journey Template
             * example:
             * Sales template (Premium)
             */
            journey_type?: string;
            /**
             * If true, journey is displayed in read-only mode
             */
            protected?: boolean;
            /**
             * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
             */
            protectedEditable?: string[];
            settings?: {
                embedOptions?: {
                    mode?: "full-screen" | "inline";
                    /**
                     * example:
                     * de
                     */
                    lang?: string;
                    width?: string;
                    topBar?: boolean;
                    scrollToTop?: boolean;
                    button?: {
                        text?: string | null;
                        align?: "left" | "center" | "right";
                    };
                };
                safeModeAutomation?: boolean;
                designId?: string;
                entityId?: string | null;
                /**
                 * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                 */
                mappingsAutomationId?: string;
                /**
                 * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                 */
                newMappings?: boolean;
                /**
                 * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                 */
                flowId?: string | null;
                templateId?: string | null;
                targetedCustomer?: string;
                description?: string | null;
                publicToken?: string | null;
                runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                filePurposes?: string[];
                entityTags?: string[];
                /**
                 * @deprecated Use addressSuggestionsFileId instead
                 */
                addressSuggestionsFileUrl?: string | null;
                addressSuggestionsFileId?: string | null;
                /**
                 * Country code for address format (e.g. DE, AT, CH, LU)
                 */
                addressSuggestionsCountryCode?: string | null;
                /**
                 * Whether address auto-complete is enabled
                 */
                addressSuggestionsEnableAutoComplete?: boolean;
                /**
                 * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                 */
                addressSuggestionsSource?: string[];
                /**
                 * Whether free text input is allowed when auto-complete is on
                 */
                addressSuggestionsEnableFreeText?: boolean;
                /**
                 * This property is deprecated and will be removed in a future version
                 */
                useNewDesign?: boolean;
                /**
                 * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                 */
                thirdPartyCookies?: boolean;
                accessMode?: "PUBLIC" | "PRIVATE";
                /**
                 * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                 * example:
                 * [
                 *   "de",
                 *   "en"
                 * ]
                 */
                available_languages?: ("de" | "en" | "fr")[];
                /**
                 * Steps after this step require an authenticated session (auth gate)
                 */
                authGate?: {
                    /**
                     * The step containing the Login & Registration block
                     */
                    stepId: string;
                };
                /**
                 * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                 */
                sessionAttachment?: {
                    /**
                     * The paramKey of an entity context parameter
                     */
                    contextParameter: string;
                };
                /**
                 * If true, the journey shows an icon to toggle dark mode
                 */
                enableDarkMode?: boolean;
                /**
                 * If true, some journey input labels are in Austrian format
                 */
                useAustrianLabels?: boolean;
                isActive?: boolean;
                savingProgress?: {
                    mode?: "auto" | "local" | "remote" | "none";
                    supportedRevision?: number;
                };
                /**
                 * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                 *
                 */
                betaFeatures?: {
                    /**
                     * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                     *
                     */
                    modernProducts?: boolean;
                    /**
                     * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                     *
                     */
                    modernLauncher?: boolean;
                    /**
                     * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                     *
                     */
                    sparkDesign?: boolean;
                };
                /**
                 * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                 *
                 */
                offline?: {
                    /**
                     * Prepare this journey for offline use on devices that open it online first.
                     */
                    enabled: boolean;
                    /**
                     * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                     * example:
                     * 24
                     */
                    packTtlHours?: number;
                } | null;
            };
            validationRules?: /**
             * References to validation rules organized by blocks and fields.
             * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
             * or rule references (for field-level rules).
             *
             * example:
             * {
             *   "block1": "rule123",
             *   "block2": [
             *     "rule456",
             *     "rule789"
             *   ],
             *   "block3": {
             *     "field1": "rule101",
             *     "field2": [
             *       "rule102",
             *       "rule103"
             *     ]
             *   }
             * }
             */
            ValidationRuleRef;
            /**
             * Manifest/Blueprint ID used to create/update the entity
             */
            _manifest?: string /* uuid */[];
        }
        /**
         * What a save would report, from a dry run (`dryRun=true`). Nothing was written. Where the id rules or the context parameter rules answer a save with `400`, the dry run answers `200` and lists that `400` in `rejections`. Permissions (`403`), an update of a journey that is not stored (`404`) and partials still answer with their error. Not checked: the write itself (e.g. a concurrent save), creating or updating the journey entity, storing the generated mappings and the automation, and datasources created after the dry run.
         *
         */
        export interface JourneyDryRunResult {
            dryRun: true;
            /**
             * The journey checked. On create only when the request set one.
             */
            journeyId?: string;
            /**
             * False when the save is rejected with one of `rejections`, or when validation in STRICT mode would reject it with `errors`. In the default WARN mode a save with `errors` still succeeds and only logs them; a save with `rejections` never does.
             *
             */
            valid: boolean;
            /**
             * The `400` answers the save is rejected with, from the id rules (steps, blocks, groups or context parameters without an id; v3 `logics`) and the context parameter rules (`paramKey`). A save stops at the first one; the dry run lists them all. Empty when the save is not rejected. Fix them before saving.
             *
             */
            rejections: {
                /**
                 * The message of the `400`, word for word.
                 * example:
                 * steps[0] "Kontakt": block has no id. Send an id (uuid) for every step, block, group and context parameter; keep the stored ids on update.
                 */
                message: string;
                /**
                 * The `details` of the `400`: `errors` (one entry per problem) and, for v3 `logics`, `logicsV4` with the same rules converted, ready to resend next to `logics: []`.
                 *
                 */
                details?: {
                    [name: string]: any;
                    errors?: string[];
                    logicsV4?: {
                        [name: string]: any;
                    };
                };
            }[];
            /**
             * The details a STRICT mode save is rejected with (see `JourneyValidationError`).
             */
            errors: {
                /**
                 * example:
                 * DUPLICATE_IDS
                 */
                pattern: string;
                message: string;
                count?: number;
                /**
                 * Whether the save introduces it: always true on create; on update, false when the stored journey already has it.
                 *
                 */
                introduced: boolean;
            }[];
            /**
             * The advisory findings the save would return (see `JourneyFindings`): on create every finding, on update only those the stored journey does not already have. Empty when there are none.
             *
             */
            findings: /**
             * An advisory note on a saved journey. A finding never blocks or rejects the save; it tells the client what to do differently next time.
             *
             */
            JourneyFinding[];
            /**
             * On update, the partial warnings the save would return.
             */
            partial_warnings?: PartialIssue[];
        }
        export interface JourneyEnvironmentResponse {
            items: {
                datasourceId: string;
                type: "Text" | "Number" | "Boolean" | "Map" | "List<Link>";
                value: string | number | boolean | EnvironmentMap | /**
                 * A list of links, served under this service's own `List<Link>` type
                 * token. environments-api types the variable `List` and declares the
                 * element type inside the value; journey-api composes the two so a
                 * consumer needs only one discriminant.
                 *
                 */
                EnvironmentLinkList;
            }[];
            errors: {
                datasourceId: string;
                code: "not_found" | "unsupported_type" | "not_set" | "invalid_value" | "incompatible_consumer";
            }[];
            /**
             * Values read by logic conditions, keyed by variable key.
             */
            variables?: {
                key: string;
                type: "Text" | "Number" | "Boolean" | "List<Text>" | "List<Number>" | "List<Boolean>";
                value: string | number | boolean | /**
                 * A list of scalars, served under this service's own `List<Text>`,
                 * `List<Number>` or `List<Boolean>` token (ER-5455). Read by logic
                 * conditions; flattened to `items` by the journey runtime.
                 *
                 */
                EnvironmentScalarList;
            }[];
            /**
             * Logic-condition keys that did not resolve, keyed by variable key.
             */
            variableErrors?: {
                key: string;
                code: "not_found" | "unsupported_type" | "not_set" | "invalid_value";
            }[];
        }
        export interface JourneyEnvironmentVariablesResponse {
            items: {
                key: string;
                type: "Text" | "Number" | "Boolean" | "Map" | "List<Link>" | "List<Text>" | "List<Number>" | "List<Boolean>";
                value: string | number | boolean | EnvironmentMap | /**
                 * A list of links, served under this service's own `List<Link>` type
                 * token. environments-api types the variable `List` and declares the
                 * element type inside the value; journey-api composes the two so a
                 * consumer needs only one discriminant.
                 *
                 */
                EnvironmentLinkList | /**
                 * A list of scalars, served under this service's own `List<Text>`,
                 * `List<Number>` or `List<Boolean>` token (ER-5455). Read by logic
                 * conditions; flattened to `items` by the journey runtime.
                 *
                 */
                EnvironmentScalarList;
                description?: string;
            }[];
        }
        export interface JourneyExternalValuesRequest {
            /**
             * The External Values datasources to resolve. A datasource is named by the id the journey config declares; the app and hook it points at are read from that config, never from this request.
             */
            items: [
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                },
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                }?,
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                }?,
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                }?,
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                }?,
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                }?,
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                }?,
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                }?,
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                }?,
                {
                    datasourceId: string;
                    /**
                     * Everything the hook reads, as one named map passed to it as `Context`: the validated value under `input`, plus each configured context binding under the name it was bound as.
                     */
                    context: {
                        [name: string]: any;
                    };
                }?
            ];
        }
        export interface JourneyExternalValuesResponse {
            items: {
                datasourceId: string;
                /**
                 * Successfully extracted and coerced results, keyed by `result_id` and narrowed to the results the journey declares.
                 */
                values: {
                    [name: string]: any;
                };
                errors?: ExternalValueError[];
                policy?: {
                    on_unavailable?: "skip" | "block";
                };
            }[];
            /**
             * Datasources that produced no result at all.
             */
            errors: {
                datasourceId: string;
                code: "unknown_datasource" | "resolver_unavailable";
            }[];
        }
        export interface JourneyFeatureFlags {
            featureFlags?: {
                [name: string]: any;
            };
        }
        /**
         * An advisory note on a saved journey. A finding never blocks or rejects the save; it tells the client what to do differently next time.
         *
         */
        export interface JourneyFinding {
            /**
             * What the finding is about.
             *
             * - `DEPRECATED_BLOCK`: the journey uses a block of a deprecated type. The block still saves and runs; `replacedBy` and `hint` say what to use instead.
             * - `DATASOURCE_NOT_FOUND`: a block references a datasource (`datasourceId`) that the journey does not have when it is saved, so the block gets no data. Datasources are not part of the journey: create it with the datasources API, as `hint` says, or remove the reference. A client that creates the datasource after saving the journey gets this finding too.
             * - `DATASOURCE_FIELD_NOT_FETCHED`: a logic (`logicId`) or a block prefill reads an attribute (`datasourcePath`, e.g. `anlage.title`) from a datasource (`datasourceId`) whose `fields` do not include it, so the value is always empty. Add the path to the datasource's `fields` with the datasources API, as `hint` says, or read an attribute it already fetches.
             * - `VALIDATION_RULE_NOT_FOUND`: the journey references a validation rule (`validationRuleId`) that does not exist in the organization, so the input is not validated. The reference is an entry of `validationRules` (keyed by block id; `blockId` is that key) or a `validation-rule` reference on the block. Reuse an existing rule or create one with the validation rules API, as `hint` says, or remove the reference.
             * example:
             * DEPRECATED_BLOCK
             */
            code: string;
            severity: "warning";
            /**
             * The finding as text. It names the block or logic it is about and ends with the hint.
             */
            message: string;
            /**
             * Id of the block the finding is about. Absent when the block has none.
             */
            blockId?: string;
            /**
             * Name of the block the finding is about. Absent when the block has none.
             */
            blockName?: string;
            /**
             * Type of the block the finding is about. Only with `DEPRECATED_BLOCK`.
             * example:
             * personal-information
             */
            blockType?: string;
            /**
             * Id of the step that holds the block.
             */
            stepId?: string;
            /**
             * Name of the step that holds the block.
             */
            stepName?: string;
            /**
             * Id of the datasource the block or logic references. Only with `DATASOURCE_NOT_FOUND` and `DATASOURCE_FIELD_NOT_FETCHED`.
             */
            datasourceId?: string;
            /**
             * The datasource attribute read, without runtime tokens. Only with `DATASOURCE_FIELD_NOT_FETCHED`.
             * example:
             * anlage.title
             */
            datasourcePath?: string;
            /**
             * Id of the logic the finding is about. Only with `DATASOURCE_FIELD_NOT_FETCHED` when a logic reads the attribute.
             */
            logicId?: string;
            /**
             * Id of the validation rule the block references. Only with `VALIDATION_RULE_NOT_FOUND`.
             */
            validationRuleId?: string;
            /**
             * The block types to use instead. Empty when the replacement is a feature rather than a block; `hint` then says which. Only with `DEPRECATED_BLOCK`.
             *
             * example:
             * [
             *   "contact",
             *   "account"
             * ]
             */
            replacedBy?: string[];
            /**
             * What to do about it, in English, for an AI agent or a developer.
             */
            hint?: string;
        }
        export interface JourneyFindings {
            /**
             * Advisory findings this save introduced: on create every finding of the journey, on update only those the stored journey did not already have. Never blocks the save. Absent when the save introduced none. Not a journey field: it is not stored, and it is ignored when sent back in a save.
             *
             */
            findings?: /**
             * An advisory note on a saved journey. A finding never blocks or rejects the save; it tells the client what to do differently next time.
             *
             */
            JourneyFinding[];
        }
        export interface JourneyLayoutZoneV4 {
            /**
             * Ids of the blocks shown in this zone, in order
             */
            children: string[];
        }
        export interface JourneyLogicV4 {
            [name: string]: any;
            id: string;
            action: string;
            orderIndex?: number;
        }
        export type JourneyProductsResponse = {
            type?: string;
            _schema?: string;
            _title?: string;
            name?: string;
            _id?: string;
            _org?: string;
            code?: string;
            description?: string;
            feature?: any[];
            product_images?: any[];
            legal_footnote?: string;
            product_downloads?: any[];
            price?: {
                [key: string]: any;
            };
        }[];
        export interface JourneyPublishState {
            journey_id: string; // uuid
            /**
             * An explicit `null` means the journey has not adopted versioning yet: it exists, customers receive its journey record, and no revision is the published version.
             *
             * example:
             * 42
             */
            published_revision_id: string | null;
            /**
             * The revision the editor works on: the newest saved revision of the journey's own revision chain, and the one a new save must name as its `parent_revision_id`. It is not always the highest revision number in the history: a partial journey roll-out can publish a revision past a draft in progress without replacing the draft. `null` until the journey adopts versioning.
             *
             * example:
             * 41
             */
            latest_revision_id?: string | null;
            published_at?: string; // date-time
            published_by?: string;
        }
        export interface JourneyPublishedConsentDefinition {
            status: "published";
            /**
             * The label customers see
             */
            name: string;
            topic: string;
            channel: "email" | "sms" | "phone" | "print";
            /**
             * Rich text (HTML) as stored in consent-api, not sanitised by journey-api. Its `{{env.*}}` variables are left in place; their values are in `templating.env`. The journey app fills them in and sanitises the result before showing it.
             *
             */
            legal_text: string;
            /**
             * Whether giving this consent asks the customer to confirm it by email first: the contact's consent is stored as `pending` and consent-api sends the confirmation email. The journey app tells the customer so.
             *
             */
            double_opt_in: boolean;
        }
        export interface JourneyResponse {
            createdJourney?: /**
             * The current texts of the consent definitions the journey's Consents blocks use (`definitionId` on an entry of a ConsentsControl's `uischema.options.configs`), looked up from consent-api each time the journey is served. Present when the journey has such items. Read-only: like `templating`, it is dropped from any write, so a client that sends the configuration back never stores it.
             *
             */
            Journey;
        }
        export interface JourneyRevision {
            /**
             * Opaque identifier of the revision. Moves on every save.
             * example:
             * 42
             */
            revision_id: string;
            created_at: string; // date-time
            /**
             * User id of the author. Absent for revisions recorded from writes without a user, e.g. blueprint installs.
             *
             */
            created_by?: string;
            /**
             * Set at publish time only, so present if and only if this revision has been published at least once.
             *
             * example:
             * Summer campaign
             */
            name?: string;
            description?: string;
            /**
             * The last time this revision was published. Not the same question as `is_published`: a revision that was the published version yesterday still carries a `published_at`.
             *
             */
            published_at?: string; // date-time
            /**
             * Whether this revision is the published version right now.
             */
            is_published: boolean;
            /**
             * The last time the name or description was corrected after publishing. Absent when they are as the publish stamped them.
             *
             */
            metadata_updated_at?: string; // date-time
            /**
             * User id of whoever last corrected the name or description.
             */
            metadata_updated_by?: string;
            /**
             * Version of the entity-mapping config stored alongside this revision.
             * example:
             * 12
             */
            mapping_config_version?: number;
            /**
             * The published revision this revision's changes started from. Absent for revisions saved before it was recorded.
             *
             * example:
             * 40
             */
            base_published_revision_id?: string;
            /**
             * Number of errors in this revision's partials; a revision with errors cannot be published until it is saved without them. Absent when the revision has none.
             *
             * example:
             * 2
             */
            partial_error_count?: number;
            partial_warnings?: PartialIssue[];
            /**
             * The journey configuration as it was saved in this revision, in the shape the builder holds a journey in.
             *
             */
            configuration: {
                [name: string]: any;
                journeyId?: string;
                organizationId: string;
                brandId?: string;
                name: string;
                steps: {
                    showStepName?: boolean | null;
                    displayName?: (string | null) | {
                        [name: string]: string;
                    };
                    title?: (string | null) | {
                        [name: string]: string;
                    };
                    subTitle?: (string | null) | {
                        [name: string]: string;
                    };
                    showStepSubtitle?: boolean | null;
                    showStepper?: boolean | null;
                    showStepperLabels?: boolean | null;
                    stepperType?: "numbers" | "progress bar";
                    hideNextButton?: boolean | null;
                    guestVisible?: boolean | null;
                    name: string;
                    stepId?: string;
                    schema: any;
                    uischema: any;
                    partialOrigin?: PartialOrigin;
                    maxWidth?: "small" | "medium" | "large" | "extra large";
                }[];
                partialContract?: PartialContract;
                partials?: {
                    [name: string]: PartialInstance;
                };
                design?: {
                    logoUrl?: string | null;
                    theme?: {
                        [name: string]: any;
                    };
                    designTokens?: {
                        [key: string]: any;
                    };
                };
                rules?: {
                    type: "inject" | "injectWithKey";
                    sourceType: "journey" | "step" | "block";
                    source: string;
                    target: string;
                }[];
                logics?: {
                    autoGeneratedId?: string;
                    conditions: string[];
                    actions: string[];
                }[];
                logicsV4?: {
                    [name: string]: {
                        /**
                         * Unique identifier for logic. Use uuidv7
                         */
                        id?: string; // uuid
                        /**
                         * If true, logic can't be manipulated by the configuring user
                         */
                        protected?: boolean;
                        /**
                         * Indicates which action to take in case logic evaluates to true
                         */
                        action?: string;
                        /**
                         * Indicates when the logic should be evaluated
                         */
                        triggeredOn?: string;
                        conditions?: {
                            /**
                             * Operator to be applied between the fact value and the value
                             */
                            operator?: string;
                            /**
                             * If operator is a custom function, this needs to be provided
                             */
                            functionName?: string;
                            fact?: {
                                /**
                                 * Unique identifier for a fact
                                 */
                                id?: string; // uuid
                                /**
                                 * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                                 */
                                referenceType?: string;
                                /**
                                 * Id of the reference
                                 */
                                referenceId?: string;
                                /**
                                 * Path to a property. Used if only part of the value is needed
                                 */
                                path?: string;
                                /**
                                 * If path is a reference, indicates the intention of it
                                 */
                                meaning?: string;
                            };
                            value?: string | number | boolean | {
                                [key: string]: any;
                            } | any[];
                            args?: {
                                [key: string]: any;
                            };
                        }[][];
                        /**
                         * Logic specific settings. Will vary by type of logic
                         */
                        settings?: {
                            [key: string]: any;
                        };
                    };
                };
                contextSchema?: {
                    /**
                     * Unique identifier for the context schema item
                     */
                    id?: string; // uuid
                    /**
                     * Type of the parameter. It could be either an entity slug, or a text
                     */
                    type: string;
                    /**
                     * Expected key to be received in the context
                     */
                    paramKey: string;
                    /**
                     * Indicates if a value is expected to be provided
                     */
                    isRequired?: boolean;
                    /**
                     * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                     */
                    shouldLoadEntity?: boolean;
                    /**
                     * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                     */
                    description?: string | null;
                }[];
                /**
                 * Journey Template
                 * example:
                 * Sales template (Premium)
                 */
                journey_type?: string;
                /**
                 * If true, journey is displayed in read-only mode
                 */
                protected?: boolean;
                /**
                 * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
                 */
                protectedEditable?: string[];
                settings?: {
                    embedOptions?: {
                        mode?: "full-screen" | "inline";
                        /**
                         * example:
                         * de
                         */
                        lang?: string;
                        width?: string;
                        topBar?: boolean;
                        scrollToTop?: boolean;
                        button?: {
                            text?: string | null;
                            align?: "left" | "center" | "right";
                        };
                    };
                    safeModeAutomation?: boolean;
                    /**
                     * DEPRECATED - This API will return hardcoded value of false. Please note that this field is internal to epilot and should not be used by external clients. If you wish to get the canary flag, please use the /v1/journey/{id}/settings API.
                     */
                    canary?: boolean;
                    designId: string;
                    templateId?: string | null;
                    entityId?: string | null;
                    /**
                     * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                     */
                    mappingsAutomationId?: string;
                    /**
                     * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                     */
                    newMappings?: boolean;
                    /**
                     * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                     */
                    flowId?: string | null;
                    targetedCustomer?: string;
                    description?: string | null;
                    organizationSettings?: {
                        [name: string]: boolean;
                    } | null;
                    publicToken?: string | null;
                    runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                    filePurposes?: string[];
                    entityTags?: string[];
                    /**
                     * @deprecated Use addressSuggestionsFileId instead
                     */
                    addressSuggestionsFileUrl?: string | null;
                    addressSuggestionsFileId?: string | null;
                    /**
                     * Country code for address format (e.g. DE, AT, CH, LU)
                     */
                    addressSuggestionsCountryCode?: string | null;
                    /**
                     * Whether address auto-complete is enabled
                     */
                    addressSuggestionsEnableAutoComplete?: boolean;
                    /**
                     * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                     */
                    addressSuggestionsSource?: string[];
                    /**
                     * Whether free text input is allowed when auto-complete is on
                     */
                    addressSuggestionsEnableFreeText?: boolean;
                    /**
                     * This property is deprecated and will be removed in a future version
                     */
                    useNewDesign?: boolean;
                    /**
                     * If true, some journey input labels are in Austrian format
                     */
                    useAustrianLabels?: boolean;
                    /**
                     * If true, the journey shows an icon to toggle dark mode
                     */
                    enableDarkMode?: boolean;
                    accessMode?: "PUBLIC" | "PRIVATE";
                    /**
                     * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                     * example:
                     * [
                     *   "de",
                     *   "en"
                     * ]
                     */
                    available_languages?: ("de" | "en" | "fr")[];
                    /**
                     * Steps after this step require an authenticated session (auth gate)
                     */
                    authGate?: {
                        /**
                         * The step containing the Login & Registration block
                         */
                        stepId: string;
                    };
                    /**
                     * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                     */
                    sessionAttachment?: {
                        /**
                         * The paramKey of an entity context parameter
                         */
                        contextParameter: string;
                    };
                    isPublished?: boolean;
                    status?: string;
                    isActive?: boolean;
                    savingProgress?: {
                        mode?: "auto" | "local" | "remote" | "none";
                        supportedRevision?: number;
                    };
                    /**
                     * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                     */
                    thirdPartyCookies?: boolean;
                    /**
                     * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                     *
                     */
                    betaFeatures?: {
                        /**
                         * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                         *
                         */
                        modernProducts?: boolean;
                        /**
                         * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                         *
                         */
                        modernLauncher?: boolean;
                        /**
                         * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                         *
                         */
                        sparkDesign?: boolean;
                    };
                    /**
                     * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                     *
                     */
                    offline?: {
                        /**
                         * Prepare this journey for offline use on devices that open it online first.
                         */
                        enabled: boolean;
                        /**
                         * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                         * example:
                         * 24
                         */
                        packTtlHours?: number;
                    } | null;
                };
                validationRules?: /**
                 * References to validation rules organized by blocks and fields.
                 * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
                 * or rule references (for field-level rules).
                 *
                 * example:
                 * {
                 *   "block1": "rule123",
                 *   "block2": [
                 *     "rule456",
                 *     "rule789"
                 *   ],
                 *   "block3": {
                 *     "field1": "rule101",
                 *     "field2": [
                 *       "rule102",
                 *       "rule103"
                 *     ]
                 *   }
                 * }
                 */
                ValidationRuleRef;
                /**
                 * Manifest/Blueprint ID used to create/update the entity
                 */
                _manifest?: string /* uuid */[];
                createdBy?: string;
                updatedBy?: string | null;
                /**
                 * If passed with value of null, the API won't modify the lastModifiedAt field on updating the journey
                 */
                __lastModifiedAt?: string | null;
                createdAt: string;
                lastModifiedAt: string;
                deletedAt?: string;
                /**
                 * Revision row number of this item. `0` is the journey record, the published version.
                 *
                 */
                version: number;
                /**
                 * Legacy change counter of the published version, kept for compatibility: bumped whenever the published version changes and used for optimistic concurrency on `PUT`, by submissions (`journey_context.journey_revision`) and by save-and-continue. Saving a revision never changes it. Versioning metadata is only available via `publish-state`.
                 *
                 */
                revisions: number;
                featureFlags?: {
                    [name: string]: any;
                };
                templating?: JourneyTemplating;
                /**
                 * Keyed by consent definition id; every id the journey uses has an entry
                 */
                consentDefinitions?: {
                    [name: string]: /**
                     * `published`: offered, with its current text. `not_offered`: archived, a draft or unknown, so the customer does not see it. `unavailable`: it could not be loaded now (consent-api failed or timed out, or an environment variable its text uses could not be resolved), so the checkbox is shown disabled.
                     *
                     */
                    JourneyConsentDefinition;
                };
                /**
                 * Every consent definition the organization has published, in the order a Consents block that shows them all shows them (by topic, then channel, then name); each also has an entry in `consentDefinitions`. Present when a Consents block for the signed-in customer has `showAllPublished`, and left out when they could not be loaded. Read-only like `consentDefinitions`.
                 *
                 */
                publishedConsentDefinitionIds?: string[];
            };
        }
        export interface JourneyRevisionConflict {
            /**
             * example:
             * The journey has been saved since your editor loaded it
             */
            message: string;
            latest_revision: JourneyRevisionSummary;
        }
        export interface JourneyRevisionList {
            results: JourneyRevisionSummary[];
            /**
             * Opaque cursor to pass back as `cursor` to fetch the next page. Absent when the client has reached the end of the history.
             *
             */
            next_cursor?: string;
        }
        /**
         * The complete journey configuration a revision is created from, same shape as the `PUT` body. Server-managed attributes of the journey record (`revisions`, `version`, publish metadata) are ignored.
         *
         */
        export interface JourneyRevisionRequest {
            [name: string]: any;
            journeyId?: string;
            organizationId: string;
            brandId?: string;
            name: string;
            steps: {
                showStepName?: boolean | null;
                displayName?: (string | null) | {
                    [name: string]: string;
                };
                title?: (string | null) | {
                    [name: string]: string;
                };
                subTitle?: (string | null) | {
                    [name: string]: string;
                };
                showStepSubtitle?: boolean | null;
                showStepper?: boolean | null;
                showStepperLabels?: boolean | null;
                stepperType?: "numbers" | "progress bar";
                hideNextButton?: boolean | null;
                guestVisible?: boolean | null;
                name: string;
                stepId?: string;
                schema: any;
                uischema: any;
                partialOrigin?: PartialOrigin;
                maxWidth?: "small" | "medium" | "large" | "extra large";
            }[];
            partialContract?: PartialContract;
            partials?: {
                [name: string]: PartialInstance;
            };
            design?: {
                logoUrl?: string | null;
                theme?: {
                    [name: string]: any;
                };
                designTokens?: {
                    [key: string]: any;
                };
            };
            rules?: {
                type: "inject" | "injectWithKey";
                sourceType: "journey" | "step" | "block";
                source: string;
                target: string;
            }[];
            logics?: {
                autoGeneratedId?: string;
                conditions: string[];
                actions: string[];
            }[];
            logicsV4?: {
                [name: string]: {
                    /**
                     * Unique identifier for logic. Use uuidv7
                     */
                    id?: string; // uuid
                    /**
                     * If true, logic can't be manipulated by the configuring user
                     */
                    protected?: boolean;
                    /**
                     * Indicates which action to take in case logic evaluates to true
                     */
                    action?: string;
                    /**
                     * Indicates when the logic should be evaluated
                     */
                    triggeredOn?: string;
                    conditions?: {
                        /**
                         * Operator to be applied between the fact value and the value
                         */
                        operator?: string;
                        /**
                         * If operator is a custom function, this needs to be provided
                         */
                        functionName?: string;
                        fact?: {
                            /**
                             * Unique identifier for a fact
                             */
                            id?: string; // uuid
                            /**
                             * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                             */
                            referenceType?: string;
                            /**
                             * Id of the reference
                             */
                            referenceId?: string;
                            /**
                             * Path to a property. Used if only part of the value is needed
                             */
                            path?: string;
                            /**
                             * If path is a reference, indicates the intention of it
                             */
                            meaning?: string;
                        };
                        value?: string | number | boolean | {
                            [key: string]: any;
                        } | any[];
                        args?: {
                            [key: string]: any;
                        };
                    }[][];
                    /**
                     * Logic specific settings. Will vary by type of logic
                     */
                    settings?: {
                        [key: string]: any;
                    };
                };
            };
            contextSchema?: {
                /**
                 * Unique identifier for the context schema item
                 */
                id?: string; // uuid
                /**
                 * Type of the parameter. It could be either an entity slug, or a text
                 */
                type: string;
                /**
                 * Expected key to be received in the context
                 */
                paramKey: string;
                /**
                 * Indicates if a value is expected to be provided
                 */
                isRequired?: boolean;
                /**
                 * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                 */
                shouldLoadEntity?: boolean;
                /**
                 * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                 */
                description?: string | null;
            }[];
            /**
             * Journey Template
             * example:
             * Sales template (Premium)
             */
            journey_type?: string;
            /**
             * If true, journey is displayed in read-only mode
             */
            protected?: boolean;
            /**
             * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
             */
            protectedEditable?: string[];
            settings?: {
                embedOptions?: {
                    mode?: "full-screen" | "inline";
                    /**
                     * example:
                     * de
                     */
                    lang?: string;
                    width?: string;
                    topBar?: boolean;
                    scrollToTop?: boolean;
                    button?: {
                        text?: string | null;
                        align?: "left" | "center" | "right";
                    };
                };
                safeModeAutomation?: boolean;
                /**
                 * DEPRECATED - This API will return hardcoded value of false. Please note that this field is internal to epilot and should not be used by external clients. If you wish to get the canary flag, please use the /v1/journey/{id}/settings API.
                 */
                canary?: boolean;
                designId: string;
                templateId?: string | null;
                entityId?: string | null;
                /**
                 * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                 */
                mappingsAutomationId?: string;
                /**
                 * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                 */
                newMappings?: boolean;
                /**
                 * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                 */
                flowId?: string | null;
                targetedCustomer?: string;
                description?: string | null;
                organizationSettings?: {
                    [name: string]: boolean;
                } | null;
                publicToken?: string | null;
                runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                filePurposes?: string[];
                entityTags?: string[];
                /**
                 * @deprecated Use addressSuggestionsFileId instead
                 */
                addressSuggestionsFileUrl?: string | null;
                addressSuggestionsFileId?: string | null;
                /**
                 * Country code for address format (e.g. DE, AT, CH, LU)
                 */
                addressSuggestionsCountryCode?: string | null;
                /**
                 * Whether address auto-complete is enabled
                 */
                addressSuggestionsEnableAutoComplete?: boolean;
                /**
                 * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                 */
                addressSuggestionsSource?: string[];
                /**
                 * Whether free text input is allowed when auto-complete is on
                 */
                addressSuggestionsEnableFreeText?: boolean;
                /**
                 * This property is deprecated and will be removed in a future version
                 */
                useNewDesign?: boolean;
                /**
                 * If true, some journey input labels are in Austrian format
                 */
                useAustrianLabels?: boolean;
                /**
                 * If true, the journey shows an icon to toggle dark mode
                 */
                enableDarkMode?: boolean;
                accessMode?: "PUBLIC" | "PRIVATE";
                /**
                 * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                 * example:
                 * [
                 *   "de",
                 *   "en"
                 * ]
                 */
                available_languages?: ("de" | "en" | "fr")[];
                /**
                 * Steps after this step require an authenticated session (auth gate)
                 */
                authGate?: {
                    /**
                     * The step containing the Login & Registration block
                     */
                    stepId: string;
                };
                /**
                 * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                 */
                sessionAttachment?: {
                    /**
                     * The paramKey of an entity context parameter
                     */
                    contextParameter: string;
                };
                isPublished?: boolean;
                status?: string;
                isActive?: boolean;
                savingProgress?: {
                    mode?: "auto" | "local" | "remote" | "none";
                    supportedRevision?: number;
                };
                /**
                 * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                 */
                thirdPartyCookies?: boolean;
                /**
                 * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                 *
                 */
                betaFeatures?: {
                    /**
                     * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                     *
                     */
                    modernProducts?: boolean;
                    /**
                     * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                     *
                     */
                    modernLauncher?: boolean;
                    /**
                     * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                     *
                     */
                    sparkDesign?: boolean;
                };
                /**
                 * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                 *
                 */
                offline?: {
                    /**
                     * Prepare this journey for offline use on devices that open it online first.
                     */
                    enabled: boolean;
                    /**
                     * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                     * example:
                     * 24
                     */
                    packTtlHours?: number;
                } | null;
            };
            validationRules?: /**
             * References to validation rules organized by blocks and fields.
             * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
             * or rule references (for field-level rules).
             *
             * example:
             * {
             *   "block1": "rule123",
             *   "block2": [
             *     "rule456",
             *     "rule789"
             *   ],
             *   "block3": {
             *     "field1": "rule101",
             *     "field2": [
             *       "rule102",
             *       "rule103"
             *     ]
             *   }
             * }
             */
            ValidationRuleRef;
            /**
             * Manifest/Blueprint ID used to create/update the entity
             */
            _manifest?: string /* uuid */[];
            createdBy?: string;
            updatedBy?: string | null;
            /**
             * If passed with value of null, the API won't modify the lastModifiedAt field on updating the journey
             */
            __lastModifiedAt?: string | null;
            /**
             * The revision the editor started from. When present and not the latest revision the save is rejected with `409`; absent skips the check.
             *
             * example:
             * 41
             */
            parent_revision_id?: string;
            /**
             * Provenance, not configuration: the revision that was loaded into the editor before this save, when it was an older one.
             *
             * example:
             * 37
             */
            based_on_revision_id?: string;
            /**
             * Version of the entity-mapping config stored alongside this revision. Publishing the revision points the journey's automation at it.
             *
             * example:
             * 12
             */
            mapping_config_version?: number;
            /**
             * What this save changed, for the revision history to list. Distinct from `name`, which is the journey's own name. A publish replaces it with the version name.
             *
             * example:
             * Changes to Steps and Logic
             */
            revision_name?: string;
        }
        export interface JourneyRevisionSummary {
            /**
             * Opaque identifier of the revision. Moves on every save.
             * example:
             * 42
             */
            revision_id: string;
            created_at: string; // date-time
            /**
             * User id of the author. Absent for revisions recorded from writes without a user, e.g. blueprint installs.
             *
             */
            created_by?: string;
            /**
             * Set at publish time only, so present if and only if this revision has been published at least once.
             *
             * example:
             * Summer campaign
             */
            name?: string;
            description?: string;
            /**
             * The last time this revision was published. Not the same question as `is_published`: a revision that was the published version yesterday still carries a `published_at`.
             *
             */
            published_at?: string; // date-time
            /**
             * Whether this revision is the published version right now.
             */
            is_published: boolean;
            /**
             * The last time the name or description was corrected after publishing. Absent when they are as the publish stamped them.
             *
             */
            metadata_updated_at?: string; // date-time
            /**
             * User id of whoever last corrected the name or description.
             */
            metadata_updated_by?: string;
            /**
             * Version of the entity-mapping config stored alongside this revision.
             * example:
             * 12
             */
            mapping_config_version?: number;
            /**
             * The published revision this revision's changes started from. Absent for revisions saved before it was recorded.
             *
             * example:
             * 40
             */
            base_published_revision_id?: string;
            /**
             * Number of errors in this revision's partials; a revision with errors cannot be published until it is saved without them. Absent when the revision has none.
             *
             * example:
             * 2
             */
            partial_error_count?: number;
            partial_warnings?: PartialIssue[];
        }
        /**
         * Which revision the runtime read served: the requested one, or the published version when no revision was requested. Absent while the journey has not adopted versioning and on legacy `version` reads.
         *
         */
        export interface JourneyServedRevision {
            /**
             * example:
             * 42
             */
            revision_id?: string;
        }
        export interface JourneyStepV4 {
            [name: string]: any;
            id: string;
            name: string;
            /**
             * Position among the steps; the only source of step order
             */
            orderIndex: number;
            settings: {
                [name: string]: any;
            };
            layout: {
                [name: string]: any;
                type: string;
                content: JourneyLayoutZoneV4;
                header?: JourneyLayoutZoneV4;
                sidebar?: JourneyLayoutZoneV4;
                footer?: JourneyLayoutZoneV4;
            };
        }
        export interface JourneyTemplateVariablesResponse {
            /**
             * Custom Variables a template can expand as `{{key}}`
             */
            customVariables: {
                key: string;
                name: string;
            }[];
            /**
             * Environment variables a template can read as `{{env.key}}`; a Link as `{{env.key.url}}` and `{{env.key.label}}`
             */
            environment: {
                key: string;
                type: "String" | "Text" | "Number" | "Boolean" | "Link";
                description?: string;
                /**
                 * The environment group the variable belongs to, when it has one
                 */
                group?: string;
            }[];
        }
        export interface JourneyTemplating {
            /**
             * Custom Variables the journey's templates reference, expanded transitively
             */
            customVariables: {
                key: string;
                template: string;
            }[];
            /**
             * Browser-safe environment values the templates read, keyed by variable key; scalars, or a Link's fields
             */
            env: {
                [name: string]: string | number | boolean | /* A Link variable; label and description are a string or per-language strings, resolved by the runtime */ JourneyTemplatingLink;
            };
        }
        /**
         * What the journey's Handlebars templates need from the organization, derived from the served configuration only. Present when the journey contains templates and templating is enabled for the organization, or when a consent definition's text reads an environment variable (then only those variables, whatever the templating flag says). Read-only: like `featureFlags`, it is dropped from any write, so a client that sends the configuration back never stores it.
         *
         */
        export interface JourneyTemplatingContext {
            templating?: JourneyTemplating;
        }
        /**
         * A Link variable; label and description are a string or per-language strings, resolved by the runtime
         */
        export interface JourneyTemplatingLink {
            url: string;
            label: JourneyTemplatingTranslatable;
            description?: JourneyTemplatingTranslatable;
        }
        export type JourneyTemplatingTranslatable = string | {
            [name: string]: string;
        };
        export interface JourneyUnresolvedConsentDefinition {
            status: "not_offered" | "unavailable";
        }
        /**
         * A journey in config v4. Everything outside `config` is owned by journey-api and read-only; `config` is what a person configures, and the only part a write carries.
         *
         */
        export interface JourneyV4 {
            id: string; // uuid
            organization_id: string;
            /**
             * The journey's entity, once it exists
             */
            entity_id?: string;
            created_at: string; // date-time
            created_by?: string;
            updated_at: string; // date-time
            updated_by?: string;
            /**
             * The revision `config` is; absent until the journey has revisions
             * example:
             * 42
             */
            revision_id?: string;
            /**
             * The revision customers receive
             * example:
             * 42
             */
            published_revision_id?: string;
            /**
             * The newest revision, published or not
             * example:
             * 43
             */
            latest_revision_id?: string;
            /**
             * Whether customers can use the journey
             */
            is_active: boolean;
            /**
             * How the journey can be reached right now. For a revision read this is the journey's current setting, not the revision's.
             *
             */
            access_mode: "public" | "private";
            /**
             * Token the running journey calls other APIs with
             */
            public_token?: string;
            tags: string[];
            config: /**
             * Config v4 as it is stored: steps, blocks, logics and context parameters keyed by their ids, and the settings a person configures. Property names inside are camelCase, as in the builder and the journey app. The settings of each block type are not described here.
             *
             */
            JourneyConfigV4;
        }
        export interface JourneyV4CreateRequest {
            config: /**
             * Config v4 as it is stored: steps, blocks, logics and context parameters keyed by their ids, and the settings a person configures. Property names inside are camelCase, as in the builder and the journey app. The settings of each block type are not described here.
             *
             */
            JourneyConfigV4;
            /**
             * What to set up besides the journey; everything is off unless asked for
             */
            options?: {
                /**
                 * Also create the automation that processes the journey's submissions
                 */
                create_automation?: boolean;
                /**
                 * Use the organization's default design when `config.settings.designId` is absent
                 */
                use_default_design?: boolean;
            };
        }
        export interface JourneyV4ReplaceRequest {
            config: /**
             * Config v4 as it is stored: steps, blocks, logics and context parameters keyed by their ids, and the settings a person configures. Property names inside are camelCase, as in the builder and the journey app. The settings of each block type are not described here.
             *
             */
            JourneyConfigV4;
            /**
             * The revision the change was made on; when given, the write only succeeds if it is still the latest
             * example:
             * 42
             */
            parent_revision_id?: string;
        }
        export interface JourneyValidationError {
            /**
             * Error type identifier
             * example:
             * ValidationError
             */
            error: string;
            /**
             * High-level error message
             * example:
             * Journey configuration validation failed
             */
            message: string;
            /**
             * Detailed validation errors for each pattern that failed
             */
            details: {
                /**
                 * Validation pattern that failed
                 */
                pattern?: string;
                severity?: "critical" | "high" | "medium" | "low";
                /**
                 * Detailed error message
                 */
                message?: string;
                /**
                 * Number of issues found
                 */
                count?: number;
            }[];
        }
        export interface JourneyValidationResponse {
            /**
             * Whether the journey configuration is valid
             */
            valid: boolean;
            /**
             * List of detected validation errors
             */
            errors: {
                /**
                 * Pattern type (e.g. PatternA_DotsInStepId)
                 */
                type?: string;
                severity?: "critical" | "high" | "medium" | "low";
                message?: string;
                affectedStepIds?: string[];
                count?: number;
                autoFix?: {
                    feasible?: boolean;
                    confidence?: "high" | "medium" | "low";
                    reason?: string;
                    details?: string;
                };
            }[];
            /**
             * List of warnings (non-critical issues)
             */
            warnings?: {
                type?: string;
                message?: string;
            }[];
        }
        export interface PartialBlockException {
            /**
             * The control the partial block binds.
             */
            controlName: string;
            /**
             * The overridden settings of the partial block, keyed by setting. They cover the block's text, its layout (for example showing the block on a card, half width and sticking to the screen bottom on mobile) and its prefill. Settings that are not listed follow the partial.
             */
            values: {
                [name: string]: any;
            };
            /**
             * The partial's values of the overridden settings when the override was made or last kept. When the partial's values differ from these, the journey's author is told that the partial changed a setting the journey overrides.
             */
            bases?: {
                [name: string]: any;
            };
        }
        export interface PartialContract {
            /**
             * Ignored; accepted from older clients.
             */
            exits?: {
                [name: string]: {
                    label: string;
                };
            };
            requiresLogin: boolean;
            description?: string;
            /**
             * Values the partial reads from the journey that uses it. Each journey connects every input to one of its own blocks on an earlier step, in the instance's `wires`.
             */
            inputs?: PartialInput[];
        }
        export interface PartialInput {
            id: string;
            /**
             * Name of the input, shown where a journey connects it.
             */
            name: string;
            /**
             * The kind of block the input accepts, such as `PersonalInformationControl`, or `text` for a Text input. A journey gives a Text input a value instead of connecting a block, and the partial uses that value in `{{ }}` templates.
             */
            expects: string;
            /**
             * Guidance shown where a journey connects the input.
             */
            hint?: string;
            /**
             * Text inputs only. The value used when a journey gives the input no value, as a string or as an object of language code to string. It cannot read blocks or other inputs.
             */
            defaultValue?: /* Text inputs only. The value used when a journey gives the input no value, as a string or as an object of language code to string. It cannot read blocks or other inputs. */ string | {
                [name: string]: string;
            };
        }
        export interface PartialInstance {
            partialId: string;
            afterStepId?: string;
            /**
             * The published version of the partial this instance uses. Set to the partial's latest version when omitted.
             */
            version?: number;
            /**
             * Ignored; accepted from older clients.
             */
            exits?: {
                [name: string]: string;
            };
            produced?: PartialProduced;
            /**
             * Journey-owned overrides of a partial block's text, layout and prefill settings, keyed by the partial's block id. The partial's other settings stay as the partial defines them.
             */
            exceptions?: {
                [name: string]: PartialBlockException;
            };
            /**
             * Set when the journey's author keeps this version on purpose although the live journey uses `liveVersion`; publishing then does not ask to apply the live version.
             */
            keptVersion?: {
                version: number;
                liveVersion: number;
                /**
                 * When the version was kept.
                 */
                keptAt?: string; // date-time
            };
            /**
             * The journey block connected to each input of the partial, keyed by input ID. An input without a fitting connected block is reported as `PARTIAL_INPUT_NOT_CONNECTED` and blocks publishing. A connection to a block that was deleted, moved after the instance or no longer fits is kept, and reported the same way. When a later partial version expects a different kind of block for an input, its connection is replaced by a fitting block on an earlier step and reported as `PARTIAL_INPUT_RECONNECTED`; if no block fits, the input is reported as `PARTIAL_INPUT_NOT_CONNECTED`.
             */
            wires?: {
                [name: string]: {
                    /**
                     * The journey block the input reads.
                     */
                    blockId: string;
                    /**
                     * The step that holds the block.
                     */
                    stepId: string;
                    /**
                     * The kind of block the input expected when this connection was saved.
                     */
                    expects?: string;
                };
            };
            /**
             * The value of each Text input of the partial, keyed by input ID, used when the journey is assembled. A value is a string or an object of language code to string, and is a template text that may read blocks on steps before the partial. An input without a value uses its default value; one with neither is reported as `PARTIAL_INPUT_NOT_CONNECTED`.
             */
            values?: {
                [name: string]: string | {
                    [name: string]: string;
                };
            };
            /**
             * References in this journey that the instance's partial version broke, by removing or renaming the block they point to. Publishing is refused while any are listed. An entry clears once the journey no longer refers to the block, or a later partial version has it again.
             */
            brokenReferences?: {
                /**
                 * Whether the referenced block was removed, or renamed or moved to another step.
                 */
                code: "PARTIAL_BLOCK_REFERENCE_REMOVED" | "PARTIAL_BLOCK_REFERENCE_RENAMED";
                /**
                 * Whether the reference names the block by its id or by its name.
                 */
                by: "id" | "name";
                /**
                 * The block id, or `<stepId>/<blockName>` for a reference by name.
                 */
                key: string;
                /**
                 * The field of the block the reference reads, when it reads one.
                 */
                field?: string;
                /**
                 * The option of the block the reference reads, when it reads one.
                 */
                option?: string;
                /**
                 * Where in the referring element the reference is made, such as `options.defaultValue`.
                 */
                site: string;
                /**
                 * The journey step that holds the reference.
                 */
                stepId?: string;
                /**
                 * The journey block that holds the reference, or the block a prefill override belongs to.
                 */
                sourceBlockId?: string;
                /**
                 * The logic that holds the reference, when it is made in a logic.
                 */
                logicId?: string;
                /**
                 * The partial block the reference points to.
                 */
                blockId: string;
                /**
                 * The name the partial block had when the reference was made.
                 */
                blockName?: string;
                /**
                 * The control the partial block bound when the reference was made.
                 */
                controlName?: string;
            }[];
        }
        export interface PartialIssue {
            severity: "error" | "warning" | "info";
            /**
             * What the issue is about. Besides the codes that report a partial that cannot be used in the journey, these report journey references that a partial version breaks:
             *
             * - `PARTIAL_BLOCK_REFERENCE_REMOVED`, `PARTIAL_BLOCK_REFERENCE_RENAMED` and `PARTIAL_BLOCK_REFERENCE_TYPE_CHANGED` (severity `error`): the journey refers to a partial block the version removed, renamed or gave another type. The journey saves, but the revision cannot be published until the reference is fixed.
             * - `PARTIAL_BLOCK_OPTION_REMOVED` (severity `warning`): the journey refers to an option or field the version removed.
             * - `PARTIAL_CONTEXT_PARAMETER_REQUIRED` (severity `warning`): the version now requires a context parameter the journey does not pass.
             * - `PARTIAL_CONTEXT_PARAMETER_REMOVED` (severity `warning`): the version dropped a context parameter the journey uses.
             * - `PARTIAL_INPUT_NOT_CONNECTED` (severity `error`): an input of the partial, given in `inputId`, is connected to no fitting block on an earlier step of the journey, or is a Text input without a valid value. `detail.reason` says which: `no_value` (a Text input has no value and no default value), `value_reads_later_block` (the value reads blocks that are not on a step before the partial; `detail.blockIds` lists them), or a reason for a block input such as `unwired`. The journey saves, but the revision cannot be published until the input is connected or given a value.
             * - `PARTIAL_INPUT_RECONNECTED` (severity `warning`): the partial version expects a different kind of block for an input, given in `inputId`, so it is now connected to the journey block in `stepId` and `blockId`. Check the connection. Publishing is not blocked.
             * - `PARTIAL_LANGUAGES_MISSING` (severity `warning`): the partial does not offer some languages the journey offers; visitors who pick them see the partial in its default language. Publishing is not blocked.
             *
             * These report journey overrides of a partial block:
             *
             * - `OVERRIDE_PARTIAL_CHANGED` (severity `info`): the partial changed a setting the journey overrides. The override stays in effect. Publishing is not blocked.
             * - `OVERRIDE_TARGET_MISSING` (severity `warning`): the journey overrides a setting of a partial block that the partial version no longer has, so the override has no effect.
             *
             * These report a partial that refers to content outside itself:
             *
             * - `PARTIAL_LINKS_OUTSIDE` and `PARTIAL_REFERENCES_OUTSIDE` (severity `error`): a block or logic of the partial leads to a step, or refers to a block, the partial does not contain. A revision of the partial saves, but cannot be published until the reference is removed. Creating or updating the journey directly rejects such a partial with `400`.
             * - `PARTIAL_TEXT_INPUT_UNSUPPORTED_USE` (severity `error`, on the partial): a Text input is used in a form that cannot be filled in, or the input's default value reads a block. Only plain `{{block.<inputId>}}` placeholders work. The partial cannot be published until the use is fixed.
             */
            code: string;
            message: string;
            instanceId?: string;
            partialId?: string;
            stepId?: string;
            /**
             * The block the issue is about.
             */
            blockId?: string;
            /**
             * The journey block that holds the broken reference, or the block a prefill override belongs to.
             */
            sourceBlockId?: string;
            logicId?: string;
            paramKey?: string;
            targetStepId?: string;
            /**
             * The partial input the issue is about.
             */
            inputId?: string;
            /**
             * Machine-readable details of the issue. For issues about a partial input, `kind` is `input`; for `PARTIAL_LANGUAGES_MISSING`, it is `languages`.
             */
            detail?: {
                [name: string]: any;
                /**
                 * What the details describe, such as `input` or `languages`.
                 */
                kind?: string;
                inputId?: string;
                /**
                 * Why an input is reported, such as `unwired`, `no_value`, `value_reads_later_block` or `unsupported_use`.
                 */
                reason?: string;
                /**
                 * The blocks a Text input's value reads that are not on a step before the partial. For `PARTIAL_TEXT_INPUT_UNSUPPORTED_USE` on a default value, the blocks and inputs the default reads.
                 */
                blockIds?: string[];
                /**
                 * Where a Text input is used in a form that cannot be filled in, or `defaultValue` for the input's own default value.
                 */
                site?: string;
                /**
                 * For `PARTIAL_LANGUAGES_MISSING`, the journey languages the partial does not offer.
                 */
                missing?: string[];
                /**
                 * For `PARTIAL_LANGUAGES_MISSING`, the languages from `missing` that the previously used version of the partial still offered. All of `missing` when there is no previous version.
                 */
                newlyMissing?: string[];
            };
        }
        export interface PartialOrigin {
            instanceId: string;
            partialId: string;
            originalStepId: string;
        }
        export interface PartialProduced {
            stepIds: string[];
            logicIds: string[];
            datasourceIds: string[];
            contextParameterIds: string[];
            raisedRequiredParameterIds: string[];
        }
        export interface PartialRollout {
            rollout: {
                rollout_id: string; // uuid
                /**
                 * The partial journey being rolled out.
                 */
                partial_id: string;
                /**
                 * Deprecated: set only on roll-outs where every journey had the same target. Read `target_version` per item.
                 */
                version?: number;
                /**
                 * The partial versions this roll-out tests or rolls out.
                 */
                target_versions?: number[];
                /**
                 * User id of whoever started the roll-out.
                 */
                created_by: string;
                created_at: string; // date-time
                /**
                 * Where the roll-out is. `testing` while the journeys are being tested, `tested` once all tests are done, `running` while the version is applied, then `completed`, `completed_with_errors` or `cancelled`.
                 */
                status: "testing" | "tested" | "running" | "completed" | "completed_with_errors" | "cancelled";
                /**
                 * Number of journeys per item status.
                 */
                counts: {
                    [name: string]: number;
                };
                /**
                 * Whether cancelling the roll-out was requested.
                 */
                cancel_requested?: boolean;
                /**
                 * The roll-out this one retries.
                 */
                retry_of?: string; // uuid
                finished_at?: string; // date-time
            };
            items: PartialRolloutItem[];
        }
        export interface PartialRolloutItem {
            journey_id: string;
            name: string;
            /**
             * The partial version the journey uses in its published version. Absent when the journey does not pin a version.
             */
            pinned_version?: number;
            /**
             * The partial version this journey is tested and rolled out with.
             */
            target_version?: number;
            /**
             * Whether the target is older than the version the journey used when the roll-out started.
             */
            is_rollback?: boolean;
            /**
             * Whether the caller who started the roll-out may edit the journey.
             */
            can_edit: boolean;
            status: "pending" | "testing" | "tested" | "applying" | "published" | "revision_saved" | "skipped" | "failed";
            /**
             * The worst finding of the test.
             */
            level?: "ok" | "warn" | "err";
            /**
             * The issues the test found in the journey.
             */
            findings?: PartialIssue[];
            /**
             * The revision that was tested.
             */
            tested_revision_id?: string;
            /**
             * Why the journey was skipped.
             */
            skip_reason?: "up_to_date" | "no_permission" | "draft_in_progress" | "cancelled" | "not_selected";
            /**
             * The revision created or published for the journey.
             */
            revision_id?: string;
            /**
             * Why the journey failed, as English text. Prefer `error_code` for programmatic handling.
             */
            error?: string;
            /**
             * Machine-readable reason the journey failed. Absent on items that failed before codes were introduced. `PARTIALS_NOT_ENABLED`: journey partials are not enabled for the organization. `JOURNEY_NOT_FOUND`: the journey has no published version. `NOT_TESTED`: the journey could not be tested. `JOURNEY_CHANGED`: the journey was changed while the roll-out ran. `NOT_PUBLISHED`: the update was saved as a revision but could not be published. `NOT_APPLIED`: the update could not be applied. `NOT_QUEUED`: the journey could not be queued for processing. `NOT_PROCESSED`: processing the journey did not complete.
             */
            error_code?: "PARTIALS_NOT_ENABLED" | "JOURNEY_NOT_FOUND" | "NOT_TESTED" | "JOURNEY_CHANGED" | "NOT_PUBLISHED" | "NOT_APPLIED" | "NOT_QUEUED" | "NOT_PROCESSED";
        }
        export interface PartialUsages {
            usages: {
                journeyId: string;
                name: string;
                instanceIds: string[];
                /**
                 * The partial version this journey's published version uses. Missing when the journey doesn't pin a version.
                 */
                pinnedVersion?: number;
                /**
                 * Whether the journey's instances of the partial use different versions; `pinnedVersion` is then the lowest.
                 */
                mixedVersions?: boolean;
                /**
                 * Whether the caller may edit this journey, and so include it in a roll-out.
                 */
                canEdit?: boolean;
                /**
                 * The journey's published revision and when it was published. Absent when the journey was never published.
                 */
                published?: {
                    /**
                     * The journey's published revision.
                     */
                    revisionId: string;
                    /**
                     * When the journey was last published.
                     */
                    publishedAt: string; // date-time
                };
                /**
                 * The last roll-out result applied to this journey: published, saved as an unpublished revision, skipped because of a draft in progress, or failed.
                 */
                lastRollout?: {
                    status: "published" | "revision_saved" | "draft_in_progress" | "failed";
                    /**
                     * The partial version the roll-out applied to this journey.
                     */
                    targetVersion: number;
                    /**
                     * Whether that version was older than the one the journey used when the roll-out started.
                     */
                    isRollback?: boolean;
                    /**
                     * The revision the roll-out created or published for this journey.
                     */
                    revisionId?: string;
                    /**
                     * Why the roll-out failed for this journey; the same codes as `error_code` on a roll-out item.
                     */
                    errorCode?: "PARTIALS_NOT_ENABLED" | "JOURNEY_NOT_FOUND" | "NOT_TESTED" | "JOURNEY_CHANGED" | "NOT_PUBLISHED" | "NOT_APPLIED" | "NOT_QUEUED" | "NOT_PROCESSED";
                    /**
                     * The roll-out that applied this result.
                     */
                    rolloutId: string;
                    /**
                     * When the roll-out finished with this journey.
                     */
                    finishedAt: string; // date-time
                };
            }[];
        }
        export interface PartialVersion {
            /**
             * example:
             * 3
             */
            version: number;
            journey: /**
             * The current texts of the consent definitions the journey's Consents blocks use (`definitionId` on an entry of a ConsentsControl's `uischema.options.configs`), looked up from consent-api each time the journey is served. Present when the journey has such items. Read-only: like `templating`, it is dropped from any write, so a client that sends the configuration back never stores it.
             *
             */
            Journey;
            /**
             * The entity datasources of the partial as they were when this version was published.
             */
            datasources: {
                [name: string]: any;
            }[];
        }
        export interface PartialVersionList {
            /**
             * Newest version first.
             */
            versions: {
                /**
                 * example:
                 * 3
                 */
                version: number;
                /**
                 * The revision of the partial published as this version.
                 * example:
                 * 42
                 */
                revision_id: string;
                /**
                 * The last time the revision was published. A revision published several times carries the time of its latest publish on each of its versions.
                 *
                 */
                published_at: string; // date-time
                /**
                 * User id of whoever last published the revision.
                 */
                published_by?: string;
            }[];
        }
        export interface PartialWarnings {
            partial_warnings?: PartialIssue[];
        }
        /**
         * Patch request to update a journey (journey id is required) Support for nested properties (e.g. steps[0].uischema.elements[0].products) is supported.
         *
         */
        export interface PatchUpdateJourneyRequest {
            [name: string]: any;
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            journeyId: string; // uuid
            /**
             * If passed with value of null, the API won't modify the lastModifiedAt field on updating the journey
             */
            __lastModifiedAt?: string | null;
        }
        /**
         * A journey in config v4. Everything outside `config` is owned by journey-api and read-only; `config` is what a person configures, and the only part a write carries.
         *
         */
        export interface PublicJourneyV4 {
            id: string; // uuid
            organization_id: string;
            /**
             * The journey's entity, once it exists
             */
            entity_id?: string;
            created_at: string; // date-time
            created_by?: string;
            updated_at: string; // date-time
            updated_by?: string;
            /**
             * The revision `config` is; absent until the journey has revisions
             * example:
             * 42
             */
            revision_id?: string;
            /**
             * The revision customers receive
             * example:
             * 42
             */
            published_revision_id?: string;
            /**
             * The newest revision, published or not
             * example:
             * 43
             */
            latest_revision_id?: string;
            /**
             * Whether customers can use the journey
             */
            is_active: boolean;
            /**
             * How the journey can be reached right now. For a revision read this is the journey's current setting, not the revision's.
             *
             */
            access_mode: "public" | "private";
            /**
             * Token the running journey calls other APIs with
             */
            public_token?: string;
            tags: string[];
            config: /**
             * Config v4 as it is stored: steps, blocks, logics and context parameters keyed by their ids, and the settings a person configures. Property names inside are camelCase, as in the builder and the journey app. The settings of each block type are not described here.
             *
             */
            JourneyConfigV4;
            /**
             * Feature flags of the journey's organization that the running journey reads
             */
            feature_flags: {
                [name: string]: boolean;
            };
        }
        export interface PublishResult {
            /**
             * example:
             * 42
             */
            revision_id: string;
            /**
             * The name now on the revision: the one sent in the request, the one a previous publish set when this request omitted `name`, or the server-generated default.
             *
             * example:
             * Summer campaign
             */
            name: string;
            published_at: string; // date-time
            published_by?: string;
            /**
             * Names any best-effort side effect that failed after the publish itself succeeded, e.g. the journey entity sync, so a caller can say "published, but the entity did not update".
             *
             */
            post_publish_warnings: string[];
        }
        export interface PublishRevisionConflict {
            message?: string;
            details?: {
                /**
                 * `PARTIAL_VERSION_BEHIND_LIVE`: No longer returned; replaced by `PARTIAL_VERSION_DIFFERS_FROM_LIVE`.
                 *
                 */
                error_code?: "PARTIAL_HAS_ERRORS" | "PARTIAL_VERSION_DIFFERS_FROM_LIVE" | "PARTIAL_VERSION_BEHIND_LIVE";
                /**
                 * The number of partial errors the revision was saved with.
                 */
                partial_error_count?: number;
                stale_instances?: StaleInstance[];
            };
        }
        export interface PublishRevisionRequest {
            /**
             * example:
             * 42
             */
            revision_id: string;
            /**
             * Name stamped onto the revision being published. Optional: when omitted the server generates one, so every revision that has ever been published carries a name. An omitted name never replaces a name a previous publish already set; an explicit one does.
             *
             * example:
             * Summer campaign
             */
            name?: string;
            /**
             * Optional description stamped onto the revision at publish time
             */
            description?: string;
        }
        export interface RevisionMetadataUpdate {
            /**
             * New version name. Cannot be emptied, every published revision carries one.
             * example:
             * Summer campaign
             */
            name?: string;
            /**
             * New description; an empty string removes it.
             */
            description?: string;
        }
        /**
         * Field-level rule references within a block.
         * Maps field names to one or more ordered rule IDs.
         *
         * example:
         * {
         *   "firstName": "rule123",
         *   "lastName": [
         *     "rule456",
         *     "rule789"
         *   ]
         * }
         */
        export interface RuleRef {
            [name: string]: string | [
                string,
                ...string[]
            ];
        }
        export interface S3Reference {
            /**
             * example:
             * document-api-prod
             */
            bucket: string;
            /**
             * example:
             * uploads/my-template.pdf
             */
            key: string;
        }
        export interface SearchJourneysQueryRequest {
            /**
             * Lucene query syntax
             * See https://lucene.apache.org/core/2_9_4/queryparsersyntax.html ; https://www.elastic.co/guide/en/kibana/current/lucene-query.html
             *
             * example:
             * _tags:*Flex*
             */
            q?: string;
            /**
             * The offset of the first result to return.
             * See https://www.elastic.co/guide/en/elasticsearch/reference/current/search-request-from-size.html
             *
             * example:
             * 0
             */
            from?: number;
            /**
             * The maximum number of results to return.
             * See https://www.elastic.co/guide/en/elasticsearch/reference/current/search-request-from-size.html
             *
             * example:
             * 25
             */
            size?: number;
            /**
             * The sort order. Follows Lucene syntax.
             *
             * example:
             * _created_at:desc
             */
            sort?: string;
        }
        export interface SearchJourneysResponse {
            /**
             * The total number of hits.
             *
             * example:
             * 1
             */
            hits?: number;
            /**
             * The results.
             *
             */
            results?: {
                /**
                 * Journey Entity ID
                 * example:
                 * e0f8f8f8-f8f8-f8f8-f8f8-f8f8f8f8f8f8
                 */
                _id?: string; // uuid
                /**
                 * Entity Schema (journey always in this case)
                 * example:
                 * journey
                 */
                _schema?: string;
                /**
                 * Journey Entity Title
                 * example:
                 * Journey Entity Title
                 */
                _title?: string;
                /**
                 * Organization ID
                 * example:
                 * 739224
                 */
                _org?: string;
                /**
                 * example:
                 * 2020-01-01T00:00:00.000Z
                 */
                _created_at?: string; // date-time
                /**
                 * example:
                 * 2020-01-01T00:00:00.000Z
                 */
                _updated_at?: string; // date-time
                _tags?: string[];
                /**
                 * Manifest ID used to create/update the entity
                 */
                _manifest?: string /* uuid */[];
                /**
                 * Journey Name
                 * example:
                 * Journey Name
                 */
                journey_name?: string;
                /**
                 * Journey config ID
                 * example:
                 * de7df470-253e-11ed-9174-116b8a718c0a
                 */
                journey_id?: string; // uuid
                /**
                 * Journey Template
                 * example:
                 * Sales template
                 */
                journey_type?: string;
                /**
                 * Journey Design Name
                 * example:
                 * Design EPILOT
                 */
                design?: string;
                created_by?: {
                    /**
                     * User ID
                     * example:
                     * 12345
                     */
                    id?: string;
                }[];
                /**
                 * Journey Version
                 */
                journey_version?: "Flex";
            }[];
        }
        export interface StaleInstance {
            instanceId: string;
            partialId: string;
            /**
             * The partial version the revision uses.
             */
            draftVersion: number;
            /**
             * The partial version the published journey uses.
             */
            liveVersion: number;
        }
        /**
         * Template Settings for document generation
         */
        export interface TemplateSettings {
            /**
             * Custom margins for the document
             */
            custom_margins?: {
                /**
                 * Top margin in cm
                 * example:
                 * 2.54
                 */
                top?: number;
                /**
                 * Bottom margin in cm
                 * example:
                 * 2.54
                 */
                bottom?: number;
            };
            /**
             * Suggested margins for the document
             */
            suggested_margins?: {
                /**
                 * Top margin in cm
                 * example:
                 * 2.54
                 */
                top?: number;
                /**
                 * Bottom margin in cm
                 * example:
                 * 2.54
                 */
                bottom?: number;
            };
            /**
             * Display margin guidelines (applicable to partial generation only)
             * example:
             * true
             */
            display_margin_guidelines?: boolean;
            /**
             * Enable data table margin autofix
             * example:
             * false
             */
            enable_data_table_margin_autofix?: boolean;
            /**
             * A flag that indicates whether the template has 1 or more data tables in it
             * example:
             * false
             */
            template_with_datatable?: boolean;
            /**
             * Enables the persistance of template settings
             * example:
             * false
             */
            enabled_template_settings_persistence?: boolean;
            /**
             * An indication that the page margins are misconfigured
             * example:
             * false
             */
            misconfigured_margins?: boolean;
            /**
             * The file entity id, used when persisting a new template version with updated settings
             * example:
             * 1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d
             */
            file_entity_id?: string; // uuid
        }
        /**
         * References to validation rules organized by blocks and fields.
         * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
         * or rule references (for field-level rules).
         *
         * example:
         * {
         *   "block1": "rule123",
         *   "block2": [
         *     "rule456",
         *     "rule789"
         *   ],
         *   "block3": {
         *     "field1": "rule101",
         *     "field2": [
         *       "rule102",
         *       "rule103"
         *     ]
         *   }
         * }
         */
        export interface ValidationRuleRef {
            [name: string]: string | [
                string,
                ...string[]
            ] | /**
             * Field-level rule references within a block.
             * Maps field names to one or more ordered rule IDs.
             *
             * example:
             * {
             *   "firstName": "rule123",
             *   "lastName": [
             *     "rule456",
             *     "rule789"
             *   ]
             * }
             */
            RuleRef;
        }
    }
}
export declare namespace Paths {
    namespace ApplyPartialRollout {
        namespace Parameters {
            export type RolloutId = string; // uuid
        }
        export interface PathParameters {
            rolloutId: Parameters.RolloutId /* uuid */;
        }
        export interface RequestBody {
            /**
             * The journeys to roll out to, from the journeys the roll-out tested.
             */
            journey_ids: [
                string,
                ...string[]
            ];
        }
        namespace Responses {
            export type $202 = Components.Schemas.PartialRollout;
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
    namespace CancelPartialRollout {
        namespace Parameters {
            export type RolloutId = string; // uuid
        }
        export interface PathParameters {
            rolloutId: Parameters.RolloutId /* uuid */;
        }
        namespace Responses {
            export type $202 = Components.Schemas.PartialRollout;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace CreateJourney {
        namespace Parameters {
            /**
             * example:
             * true
             */
            export type SkipAutomation = string; // Yn
        }
        export interface QueryParameters {
            skipAutomation?: /**
             * example:
             * true
             */
            Parameters.SkipAutomation /* Yn */;
        }
        export type RequestBody = Components.Schemas.JourneyCreationRequest;
        namespace Responses {
            /**
             * The current texts of the consent definitions the journey's Consents blocks use (`definitionId` on an entry of a ConsentsControl's `uischema.options.configs`), looked up from consent-api each time the journey is served. Present when the journey has such items. Read-only: like `templating`, it is dropped from any write, so a client that sends the configuration back never stores it.
             *
             */
            export interface $201 {
                [name: string]: any;
                journeyId?: string;
                organizationId: string;
                brandId?: string;
                name: string;
                steps: {
                    showStepName?: boolean | null;
                    displayName?: (string | null) | {
                        [name: string]: string;
                    };
                    title?: (string | null) | {
                        [name: string]: string;
                    };
                    subTitle?: (string | null) | {
                        [name: string]: string;
                    };
                    showStepSubtitle?: boolean | null;
                    showStepper?: boolean | null;
                    showStepperLabels?: boolean | null;
                    stepperType?: "numbers" | "progress bar";
                    hideNextButton?: boolean | null;
                    guestVisible?: boolean | null;
                    name: string;
                    stepId?: string;
                    schema: any;
                    uischema: any;
                    partialOrigin?: Components.Schemas.PartialOrigin;
                    maxWidth?: "small" | "medium" | "large" | "extra large";
                }[];
                partialContract?: Components.Schemas.PartialContract;
                partials?: {
                    [name: string]: Components.Schemas.PartialInstance;
                };
                design?: {
                    logoUrl?: string | null;
                    theme?: {
                        [name: string]: any;
                    };
                    designTokens?: {
                        [key: string]: any;
                    };
                };
                rules?: {
                    type: "inject" | "injectWithKey";
                    sourceType: "journey" | "step" | "block";
                    source: string;
                    target: string;
                }[];
                logics?: {
                    autoGeneratedId?: string;
                    conditions: string[];
                    actions: string[];
                }[];
                logicsV4?: {
                    [name: string]: {
                        /**
                         * Unique identifier for logic. Use uuidv7
                         */
                        id?: string; // uuid
                        /**
                         * If true, logic can't be manipulated by the configuring user
                         */
                        protected?: boolean;
                        /**
                         * Indicates which action to take in case logic evaluates to true
                         */
                        action?: string;
                        /**
                         * Indicates when the logic should be evaluated
                         */
                        triggeredOn?: string;
                        conditions?: {
                            /**
                             * Operator to be applied between the fact value and the value
                             */
                            operator?: string;
                            /**
                             * If operator is a custom function, this needs to be provided
                             */
                            functionName?: string;
                            fact?: {
                                /**
                                 * Unique identifier for a fact
                                 */
                                id?: string; // uuid
                                /**
                                 * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                                 */
                                referenceType?: string;
                                /**
                                 * Id of the reference
                                 */
                                referenceId?: string;
                                /**
                                 * Path to a property. Used if only part of the value is needed
                                 */
                                path?: string;
                                /**
                                 * If path is a reference, indicates the intention of it
                                 */
                                meaning?: string;
                            };
                            value?: string | number | boolean | {
                                [key: string]: any;
                            } | any[];
                            args?: {
                                [key: string]: any;
                            };
                        }[][];
                        /**
                         * Logic specific settings. Will vary by type of logic
                         */
                        settings?: {
                            [key: string]: any;
                        };
                    };
                };
                contextSchema?: {
                    /**
                     * Unique identifier for the context schema item
                     */
                    id?: string; // uuid
                    /**
                     * Type of the parameter. It could be either an entity slug, or a text
                     */
                    type: string;
                    /**
                     * Expected key to be received in the context
                     */
                    paramKey: string;
                    /**
                     * Indicates if a value is expected to be provided
                     */
                    isRequired?: boolean;
                    /**
                     * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                     */
                    shouldLoadEntity?: boolean;
                    /**
                     * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                     */
                    description?: string | null;
                }[];
                /**
                 * Journey Template
                 * example:
                 * Sales template (Premium)
                 */
                journey_type?: string;
                /**
                 * If true, journey is displayed in read-only mode
                 */
                protected?: boolean;
                /**
                 * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
                 */
                protectedEditable?: string[];
                settings?: {
                    embedOptions?: {
                        mode?: "full-screen" | "inline";
                        /**
                         * example:
                         * de
                         */
                        lang?: string;
                        width?: string;
                        topBar?: boolean;
                        scrollToTop?: boolean;
                        button?: {
                            text?: string | null;
                            align?: "left" | "center" | "right";
                        };
                    };
                    safeModeAutomation?: boolean;
                    /**
                     * DEPRECATED - This API will return hardcoded value of false. Please note that this field is internal to epilot and should not be used by external clients. If you wish to get the canary flag, please use the /v1/journey/{id}/settings API.
                     */
                    canary?: boolean;
                    designId: string;
                    templateId?: string | null;
                    entityId?: string | null;
                    /**
                     * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                     */
                    mappingsAutomationId?: string;
                    /**
                     * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                     */
                    newMappings?: boolean;
                    /**
                     * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                     */
                    flowId?: string | null;
                    targetedCustomer?: string;
                    description?: string | null;
                    organizationSettings?: {
                        [name: string]: boolean;
                    } | null;
                    publicToken?: string | null;
                    runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                    filePurposes?: string[];
                    entityTags?: string[];
                    /**
                     * @deprecated Use addressSuggestionsFileId instead
                     */
                    addressSuggestionsFileUrl?: string | null;
                    addressSuggestionsFileId?: string | null;
                    /**
                     * Country code for address format (e.g. DE, AT, CH, LU)
                     */
                    addressSuggestionsCountryCode?: string | null;
                    /**
                     * Whether address auto-complete is enabled
                     */
                    addressSuggestionsEnableAutoComplete?: boolean;
                    /**
                     * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                     */
                    addressSuggestionsSource?: string[];
                    /**
                     * Whether free text input is allowed when auto-complete is on
                     */
                    addressSuggestionsEnableFreeText?: boolean;
                    /**
                     * This property is deprecated and will be removed in a future version
                     */
                    useNewDesign?: boolean;
                    /**
                     * If true, some journey input labels are in Austrian format
                     */
                    useAustrianLabels?: boolean;
                    /**
                     * If true, the journey shows an icon to toggle dark mode
                     */
                    enableDarkMode?: boolean;
                    accessMode?: "PUBLIC" | "PRIVATE";
                    /**
                     * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                     * example:
                     * [
                     *   "de",
                     *   "en"
                     * ]
                     */
                    available_languages?: ("de" | "en" | "fr")[];
                    /**
                     * Steps after this step require an authenticated session (auth gate)
                     */
                    authGate?: {
                        /**
                         * The step containing the Login & Registration block
                         */
                        stepId: string;
                    };
                    /**
                     * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                     */
                    sessionAttachment?: {
                        /**
                         * The paramKey of an entity context parameter
                         */
                        contextParameter: string;
                    };
                    isPublished?: boolean;
                    status?: string;
                    isActive?: boolean;
                    savingProgress?: {
                        mode?: "auto" | "local" | "remote" | "none";
                        supportedRevision?: number;
                    };
                    /**
                     * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                     */
                    thirdPartyCookies?: boolean;
                    /**
                     * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                     *
                     */
                    betaFeatures?: {
                        /**
                         * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                         *
                         */
                        modernProducts?: boolean;
                        /**
                         * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                         *
                         */
                        modernLauncher?: boolean;
                        /**
                         * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                         *
                         */
                        sparkDesign?: boolean;
                    };
                    /**
                     * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                     *
                     */
                    offline?: {
                        /**
                         * Prepare this journey for offline use on devices that open it online first.
                         */
                        enabled: boolean;
                        /**
                         * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                         * example:
                         * 24
                         */
                        packTtlHours?: number;
                    } | null;
                };
                validationRules?: /**
                 * References to validation rules organized by blocks and fields.
                 * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
                 * or rule references (for field-level rules).
                 *
                 * example:
                 * {
                 *   "block1": "rule123",
                 *   "block2": [
                 *     "rule456",
                 *     "rule789"
                 *   ],
                 *   "block3": {
                 *     "field1": "rule101",
                 *     "field2": [
                 *       "rule102",
                 *       "rule103"
                 *     ]
                 *   }
                 * }
                 */
                Components.Schemas.ValidationRuleRef;
                /**
                 * Manifest/Blueprint ID used to create/update the entity
                 */
                _manifest?: string /* uuid */[];
                createdBy?: string;
                updatedBy?: string | null;
                /**
                 * If passed with value of null, the API won't modify the lastModifiedAt field on updating the journey
                 */
                __lastModifiedAt?: string | null;
                createdAt: string;
                lastModifiedAt: string;
                deletedAt?: string;
                /**
                 * Revision row number of this item. `0` is the journey record, the published version.
                 *
                 */
                version: number;
                /**
                 * Legacy change counter of the published version, kept for compatibility: bumped whenever the published version changes and used for optimistic concurrency on `PUT`, by submissions (`journey_context.journey_revision`) and by save-and-continue. Saving a revision never changes it. Versioning metadata is only available via `publish-state`.
                 *
                 */
                revisions: number;
                featureFlags?: {
                    [name: string]: any;
                };
                templating?: Components.Schemas.JourneyTemplating;
                /**
                 * Keyed by consent definition id; every id the journey uses has an entry
                 */
                consentDefinitions?: {
                    [name: string]: /**
                     * `published`: offered, with its current text. `not_offered`: archived, a draft or unknown, so the customer does not see it. `unavailable`: it could not be loaded now (consent-api failed or timed out, or an environment variable its text uses could not be resolved), so the checkbox is shown disabled.
                     *
                     */
                    Components.Schemas.JourneyConsentDefinition;
                };
                /**
                 * Every consent definition the organization has published, in the order a Consents block that shows them all shows them (by topic, then channel, then name); each also has an entry in `consentDefinitions`. Present when a Consents block for the signed-in customer has `showAllPublished`, and left out when they could not be loaded. Read-only like `consentDefinitions`.
                 *
                 */
                publishedConsentDefinitionIds?: string[];
                /**
                 * Advisory findings this save introduced: on create every finding of the journey, on update only those the stored journey did not already have. Never blocks the save. Absent when the save introduced none. Not a journey field: it is not stored, and it is ignored when sent back in a save.
                 *
                 */
                findings?: /**
                 * An advisory note on a saved journey. A finding never blocks or rejects the save; it tells the client what to do differently next time.
                 *
                 */
                Components.Schemas.JourneyFinding[];
            }
            export type $400 = Components.Schemas.JourneyValidationError;
        }
    }
    namespace CreateJourneyRevision {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        export type RequestBody = /**
         * The complete journey configuration a revision is created from, same shape as the `PUT` body. Server-managed attributes of the journey record (`revisions`, `version`, publish metadata) are ignored.
         *
         */
        Components.Schemas.JourneyRevisionRequest;
        namespace Responses {
            export type $201 = Components.Schemas.JourneyRevisionSummary;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export type $409 = Components.Schemas.JourneyRevisionConflict;
        }
    }
    namespace CreateJourneyV2 {
        namespace Parameters {
            /**
             * example:
             * true
             */
            export type DryRun = string; // Yn
            /**
             * example:
             * true
             */
            export type SkipAutomation = string; // Yn
        }
        export interface QueryParameters {
            dryRun?: /**
             * example:
             * true
             */
            Parameters.DryRun /* Yn */;
            skipAutomation?: /**
             * example:
             * true
             */
            Parameters.SkipAutomation /* Yn */;
        }
        export type RequestBody = Components.Schemas.JourneyCreationRequestV2;
        namespace Responses {
            export interface $201 {
                journeyId?: string;
                brandId?: string;
                name: string;
                steps: {
                    showStepName?: boolean | null;
                    displayName?: (string | null) | {
                        [name: string]: string;
                    };
                    title?: (string | null) | {
                        [name: string]: string;
                    };
                    subTitle?: (string | null) | {
                        [name: string]: string;
                    };
                    showStepSubtitle?: boolean | null;
                    showStepper?: boolean | null;
                    showStepperLabels?: boolean | null;
                    stepperType?: "numbers" | "progress bar";
                    hideNextButton?: boolean | null;
                    guestVisible?: boolean | null;
                    name: string;
                    stepId?: string;
                    schema: any;
                    uischema: any;
                    partialOrigin?: Components.Schemas.PartialOrigin;
                    maxWidth?: "small" | "medium" | "large" | "extra large";
                }[];
                partialContract?: Components.Schemas.PartialContract;
                partials?: {
                    [name: string]: Components.Schemas.PartialInstance;
                };
                design?: {
                    logoUrl?: string | null;
                    theme?: {
                        [name: string]: any;
                    };
                    designTokens?: {
                        [key: string]: any;
                    };
                };
                rules?: {
                    type: "inject" | "injectWithKey";
                    sourceType: "journey" | "step" | "block";
                    source: string;
                    target: string;
                }[];
                logics?: {
                    autoGeneratedId?: string;
                    conditions: string[];
                    actions: string[];
                }[];
                logicsV4?: {
                    [name: string]: {
                        /**
                         * Unique identifier for logic. Use uuidv7
                         */
                        id?: string; // uuid
                        /**
                         * If true, logic can't be manipulated by the configuring user
                         */
                        protected?: boolean;
                        /**
                         * Indicates which action to take in case logic evaluates to true
                         */
                        action?: string;
                        /**
                         * Indicates when the logic should be evaluated
                         */
                        triggeredOn?: string;
                        conditions?: {
                            /**
                             * Operator to be applied between the fact value and the value
                             */
                            operator?: string;
                            /**
                             * If operator is a custom function, this needs to be provided
                             */
                            functionName?: string;
                            fact?: {
                                /**
                                 * Unique identifier for a fact
                                 */
                                id?: string; // uuid
                                /**
                                 * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                                 */
                                referenceType?: string;
                                /**
                                 * Id of the reference
                                 */
                                referenceId?: string;
                                /**
                                 * Path to a property. Used if only part of the value is needed
                                 */
                                path?: string;
                                /**
                                 * If path is a reference, indicates the intention of it
                                 */
                                meaning?: string;
                            };
                            value?: string | number | boolean | {
                                [key: string]: any;
                            } | any[];
                            args?: {
                                [key: string]: any;
                            };
                        }[][];
                        /**
                         * Logic specific settings. Will vary by type of logic
                         */
                        settings?: {
                            [key: string]: any;
                        };
                    };
                };
                contextSchema?: {
                    /**
                     * Unique identifier for the context schema item
                     */
                    id?: string; // uuid
                    /**
                     * Type of the parameter. It could be either an entity slug, or a text
                     */
                    type: string;
                    /**
                     * Expected key to be received in the context
                     */
                    paramKey: string;
                    /**
                     * Indicates if a value is expected to be provided
                     */
                    isRequired?: boolean;
                    /**
                     * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                     */
                    shouldLoadEntity?: boolean;
                    /**
                     * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                     */
                    description?: string | null;
                }[];
                /**
                 * Journey Template
                 * example:
                 * Sales template (Premium)
                 */
                journey_type?: string;
                /**
                 * If true, journey is displayed in read-only mode
                 */
                protected?: boolean;
                /**
                 * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
                 */
                protectedEditable?: string[];
                settings?: {
                    embedOptions?: {
                        mode?: "full-screen" | "inline";
                        /**
                         * example:
                         * de
                         */
                        lang?: string;
                        width?: string;
                        topBar?: boolean;
                        scrollToTop?: boolean;
                        button?: {
                            text?: string | null;
                            align?: "left" | "center" | "right";
                        };
                    };
                    safeModeAutomation?: boolean;
                    designId?: string;
                    entityId?: string | null;
                    /**
                     * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                     */
                    mappingsAutomationId?: string;
                    /**
                     * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                     */
                    newMappings?: boolean;
                    /**
                     * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                     */
                    flowId?: string | null;
                    templateId?: string | null;
                    targetedCustomer?: string;
                    description?: string | null;
                    publicToken?: string | null;
                    runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                    filePurposes?: string[];
                    entityTags?: string[];
                    /**
                     * @deprecated Use addressSuggestionsFileId instead
                     */
                    addressSuggestionsFileUrl?: string | null;
                    addressSuggestionsFileId?: string | null;
                    /**
                     * Country code for address format (e.g. DE, AT, CH, LU)
                     */
                    addressSuggestionsCountryCode?: string | null;
                    /**
                     * Whether address auto-complete is enabled
                     */
                    addressSuggestionsEnableAutoComplete?: boolean;
                    /**
                     * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                     */
                    addressSuggestionsSource?: string[];
                    /**
                     * Whether free text input is allowed when auto-complete is on
                     */
                    addressSuggestionsEnableFreeText?: boolean;
                    /**
                     * This property is deprecated and will be removed in a future version
                     */
                    useNewDesign?: boolean;
                    /**
                     * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                     */
                    thirdPartyCookies?: boolean;
                    accessMode?: "PUBLIC" | "PRIVATE";
                    /**
                     * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                     * example:
                     * [
                     *   "de",
                     *   "en"
                     * ]
                     */
                    available_languages?: ("de" | "en" | "fr")[];
                    /**
                     * Steps after this step require an authenticated session (auth gate)
                     */
                    authGate?: {
                        /**
                         * The step containing the Login & Registration block
                         */
                        stepId: string;
                    };
                    /**
                     * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                     */
                    sessionAttachment?: {
                        /**
                         * The paramKey of an entity context parameter
                         */
                        contextParameter: string;
                    };
                    /**
                     * If true, the journey shows an icon to toggle dark mode
                     */
                    enableDarkMode?: boolean;
                    /**
                     * If true, some journey input labels are in Austrian format
                     */
                    useAustrianLabels?: boolean;
                    isActive?: boolean;
                    savingProgress?: {
                        mode?: "auto" | "local" | "remote" | "none";
                        supportedRevision?: number;
                    };
                    /**
                     * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                     *
                     */
                    betaFeatures?: {
                        /**
                         * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                         *
                         */
                        modernProducts?: boolean;
                        /**
                         * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                         *
                         */
                        modernLauncher?: boolean;
                        /**
                         * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                         *
                         */
                        sparkDesign?: boolean;
                    };
                    /**
                     * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                     *
                     */
                    offline?: {
                        /**
                         * Prepare this journey for offline use on devices that open it online first.
                         */
                        enabled: boolean;
                        /**
                         * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                         * example:
                         * 24
                         */
                        packTtlHours?: number;
                    } | null;
                };
                validationRules?: /**
                 * References to validation rules organized by blocks and fields.
                 * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
                 * or rule references (for field-level rules).
                 *
                 * example:
                 * {
                 *   "block1": "rule123",
                 *   "block2": [
                 *     "rule456",
                 *     "rule789"
                 *   ],
                 *   "block3": {
                 *     "field1": "rule101",
                 *     "field2": [
                 *       "rule102",
                 *       "rule103"
                 *     ]
                 *   }
                 * }
                 */
                Components.Schemas.ValidationRuleRef;
                /**
                 * Manifest/Blueprint ID used to create/update the entity
                 */
                _manifest?: string /* uuid */[];
                /**
                 * Advisory findings this save introduced: on create every finding of the journey, on update only those the stored journey did not already have. Never blocks the save. Absent when the save introduced none. Not a journey field: it is not stored, and it is ignored when sent back in a save.
                 *
                 */
                findings?: /**
                 * An advisory note on a saved journey. A finding never blocks or rejects the save; it tells the client what to do differently next time.
                 *
                 */
                Components.Schemas.JourneyFinding[];
            }
            export type $400 = Components.Schemas.JourneyValidationError;
        }
    }
    namespace ExtractPartial {
        export interface RequestBody {
            /**
             * The journey to copy the steps from.
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            sourceJourneyId: string;
            /**
             * The steps to copy, consecutive in the journey. Steps that belong to a partial cannot be selected.
             *
             */
            stepIds: string[];
            /**
             * Name of the new partial. Must not be blank.
             * example:
             * Customer details
             */
            name: string;
            /**
             * Description of the new partial, shown to the journeys that use it.
             */
            description?: string;
            /**
             * Names for the partial's inputs: the values the copied steps read from earlier steps of the journey, which each journey using the partial connects to one of its own blocks. Keyed by input ID, as the created partial lists its inputs in `partialContract.inputs`. An input left out, or given a blank name, keeps the name derived from the block it reads. Names for IDs that are not inputs of the partial are ignored.
             *
             * example:
             * {
             *   "5f0c2a8e-8a5e-4d2b-9a0e-3f1b6c7d8e9f": "Customer"
             * }
             */
            inputNames?: {
                [name: string]: string;
            };
            /**
             * For a journey with saved revisions: the revision the steps were picked in. When the journey has been saved since, the request is answered with `409` and nothing is created. Leave it out for a journey without saved revisions.
             *
             * example:
             * 4
             */
            sourceRevisionId?: string;
        }
        namespace Responses {
            export type $201 = Components.Schemas.ExtractedPartialResult;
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
    namespace GenerateDocument {
        export type RequestBody = Components.Schemas.GenerateDocumentRequest;
        namespace Responses {
            export type $200 = Components.Schemas.GenerateDocumentResponse;
        }
    }
    namespace GetButtonOptions {
        namespace Parameters {
            /**
             * example:
             * 535ef74a-dd66-4d01-94a9-725016e70d1c
             */
            export type FileId = string;
        }
        export interface QueryParameters {
            fileId: /**
             * example:
             * 535ef74a-dd66-4d01-94a9-725016e70d1c
             */
            Parameters.FileId;
        }
        namespace Responses {
            export type $200 = /* A single button option data */ Components.Schemas.ButtonOption[];
            export interface $400 {
                /**
                 * example:
                 * UTF-8 encoding error while processing CSV content
                 */
                message?: string;
                /**
                 * example:
                 * Please ensure your CSV file is properly encoded in UTF-8 format
                 */
                details?: string;
            }
            export interface $404 {
                /**
                 * example:
                 * File with ID 535ef74a-dd66-4d01-94a9-725016e70d1c not found.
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
    namespace GetJourney {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
            export type OrgId = string;
            /**
             * example:
             * 42
             */
            export type RevisionId = string;
            export type Source = string;
            export type Version = number;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        export interface QueryParameters {
            version?: Parameters.Version;
            revision_id?: /**
             * example:
             * 42
             */
            Parameters.RevisionId;
            source?: Parameters.Source;
            orgId?: Parameters.OrgId;
        }
        namespace Responses {
            /**
             * Which revision the runtime read served: the requested one, or the published version when no revision was requested. Absent while the journey has not adopted versioning and on legacy `version` reads.
             *
             */
            export interface $200 {
                [name: string]: any;
                journeyId?: string;
                organizationId: string;
                brandId?: string;
                name: string;
                steps: {
                    showStepName?: boolean | null;
                    displayName?: (string | null) | {
                        [name: string]: string;
                    };
                    title?: (string | null) | {
                        [name: string]: string;
                    };
                    subTitle?: (string | null) | {
                        [name: string]: string;
                    };
                    showStepSubtitle?: boolean | null;
                    showStepper?: boolean | null;
                    showStepperLabels?: boolean | null;
                    stepperType?: "numbers" | "progress bar";
                    hideNextButton?: boolean | null;
                    guestVisible?: boolean | null;
                    name: string;
                    stepId?: string;
                    schema: any;
                    uischema: any;
                    partialOrigin?: Components.Schemas.PartialOrigin;
                    maxWidth?: "small" | "medium" | "large" | "extra large";
                }[];
                partialContract?: Components.Schemas.PartialContract;
                partials?: {
                    [name: string]: Components.Schemas.PartialInstance;
                };
                design?: {
                    logoUrl?: string | null;
                    theme?: {
                        [name: string]: any;
                    };
                    designTokens?: {
                        [key: string]: any;
                    };
                };
                rules?: {
                    type: "inject" | "injectWithKey";
                    sourceType: "journey" | "step" | "block";
                    source: string;
                    target: string;
                }[];
                logics?: {
                    autoGeneratedId?: string;
                    conditions: string[];
                    actions: string[];
                }[];
                logicsV4?: {
                    [name: string]: {
                        /**
                         * Unique identifier for logic. Use uuidv7
                         */
                        id?: string; // uuid
                        /**
                         * If true, logic can't be manipulated by the configuring user
                         */
                        protected?: boolean;
                        /**
                         * Indicates which action to take in case logic evaluates to true
                         */
                        action?: string;
                        /**
                         * Indicates when the logic should be evaluated
                         */
                        triggeredOn?: string;
                        conditions?: {
                            /**
                             * Operator to be applied between the fact value and the value
                             */
                            operator?: string;
                            /**
                             * If operator is a custom function, this needs to be provided
                             */
                            functionName?: string;
                            fact?: {
                                /**
                                 * Unique identifier for a fact
                                 */
                                id?: string; // uuid
                                /**
                                 * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                                 */
                                referenceType?: string;
                                /**
                                 * Id of the reference
                                 */
                                referenceId?: string;
                                /**
                                 * Path to a property. Used if only part of the value is needed
                                 */
                                path?: string;
                                /**
                                 * If path is a reference, indicates the intention of it
                                 */
                                meaning?: string;
                            };
                            value?: string | number | boolean | {
                                [key: string]: any;
                            } | any[];
                            args?: {
                                [key: string]: any;
                            };
                        }[][];
                        /**
                         * Logic specific settings. Will vary by type of logic
                         */
                        settings?: {
                            [key: string]: any;
                        };
                    };
                };
                contextSchema?: {
                    /**
                     * Unique identifier for the context schema item
                     */
                    id?: string; // uuid
                    /**
                     * Type of the parameter. It could be either an entity slug, or a text
                     */
                    type: string;
                    /**
                     * Expected key to be received in the context
                     */
                    paramKey: string;
                    /**
                     * Indicates if a value is expected to be provided
                     */
                    isRequired?: boolean;
                    /**
                     * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                     */
                    shouldLoadEntity?: boolean;
                    /**
                     * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                     */
                    description?: string | null;
                }[];
                /**
                 * Journey Template
                 * example:
                 * Sales template (Premium)
                 */
                journey_type?: string;
                /**
                 * If true, journey is displayed in read-only mode
                 */
                protected?: boolean;
                /**
                 * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
                 */
                protectedEditable?: string[];
                settings: {
                    embedOptions?: {
                        mode?: "full-screen" | "inline";
                        /**
                         * example:
                         * de
                         */
                        lang?: string;
                        width?: string;
                        topBar?: boolean;
                        scrollToTop?: boolean;
                        button?: {
                            text?: string | null;
                            align?: "left" | "center" | "right";
                        };
                    };
                    safeModeAutomation?: boolean;
                    /**
                     * DEPRECATED - This API will return hardcoded value of false. Please note that this field is internal to epilot and should not be used by external clients. If you wish to get the canary flag, please use the /v1/journey/{id}/settings API.
                     */
                    canary?: boolean;
                    designId: string;
                    templateId?: string | null;
                    entityId?: string | null;
                    /**
                     * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                     */
                    mappingsAutomationId?: string;
                    /**
                     * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                     */
                    newMappings?: boolean;
                    /**
                     * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                     */
                    flowId?: string | null;
                    targetedCustomer?: string;
                    description?: string | null;
                    organizationSettings?: {
                        [name: string]: boolean;
                    } | null;
                    publicToken?: string | null;
                    runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                    filePurposes?: string[];
                    entityTags?: string[];
                    /**
                     * @deprecated Use addressSuggestionsFileId instead
                     */
                    addressSuggestionsFileUrl?: string | null;
                    addressSuggestionsFileId?: string | null;
                    /**
                     * Country code for address format (e.g. DE, AT, CH, LU)
                     */
                    addressSuggestionsCountryCode?: string | null;
                    /**
                     * Whether address auto-complete is enabled
                     */
                    addressSuggestionsEnableAutoComplete?: boolean;
                    /**
                     * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                     */
                    addressSuggestionsSource?: string[];
                    /**
                     * Whether free text input is allowed when auto-complete is on
                     */
                    addressSuggestionsEnableFreeText?: boolean;
                    /**
                     * This property is deprecated and will be removed in a future version
                     */
                    useNewDesign?: boolean;
                    /**
                     * If true, some journey input labels are in Austrian format
                     */
                    useAustrianLabels?: boolean;
                    /**
                     * If true, the journey shows an icon to toggle dark mode
                     */
                    enableDarkMode?: boolean;
                    accessMode?: "PUBLIC" | "PRIVATE";
                    /**
                     * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                     * example:
                     * [
                     *   "de",
                     *   "en"
                     * ]
                     */
                    available_languages?: ("de" | "en" | "fr")[];
                    /**
                     * Steps after this step require an authenticated session (auth gate)
                     */
                    authGate?: {
                        /**
                         * The step containing the Login & Registration block
                         */
                        stepId: string;
                    };
                    /**
                     * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                     */
                    sessionAttachment?: {
                        /**
                         * The paramKey of an entity context parameter
                         */
                        contextParameter: string;
                    };
                    isPublished?: boolean;
                    status?: string;
                    /**
                     * Whether the journey is active (accessible to end customers)
                     */
                    isActive: boolean;
                    savingProgress?: {
                        mode?: "auto" | "local" | "remote" | "none";
                        supportedRevision?: number;
                    };
                    /**
                     * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                     */
                    thirdPartyCookies?: boolean;
                    /**
                     * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                     *
                     */
                    betaFeatures?: {
                        /**
                         * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                         *
                         */
                        modernProducts?: boolean;
                        /**
                         * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                         *
                         */
                        modernLauncher?: boolean;
                        /**
                         * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                         *
                         */
                        sparkDesign?: boolean;
                    };
                    /**
                     * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                     *
                     */
                    offline?: {
                        /**
                         * Prepare this journey for offline use on devices that open it online first.
                         */
                        enabled: boolean;
                        /**
                         * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                         * example:
                         * 24
                         */
                        packTtlHours?: number;
                    } | null;
                };
                validationRules?: /**
                 * References to validation rules organized by blocks and fields.
                 * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
                 * or rule references (for field-level rules).
                 *
                 * example:
                 * {
                 *   "block1": "rule123",
                 *   "block2": [
                 *     "rule456",
                 *     "rule789"
                 *   ],
                 *   "block3": {
                 *     "field1": "rule101",
                 *     "field2": [
                 *       "rule102",
                 *       "rule103"
                 *     ]
                 *   }
                 * }
                 */
                Components.Schemas.ValidationRuleRef;
                /**
                 * Manifest/Blueprint ID used to create/update the entity
                 */
                _manifest?: string /* uuid */[];
                createdBy?: string;
                updatedBy?: string | null;
                /**
                 * If passed with value of null, the API won't modify the lastModifiedAt field on updating the journey
                 */
                __lastModifiedAt?: string | null;
                createdAt: string;
                lastModifiedAt: string;
                deletedAt?: string;
                /**
                 * Revision row number of this item. `0` is the journey record, the published version.
                 *
                 */
                version: number;
                /**
                 * Legacy change counter of the published version, kept for compatibility: bumped whenever the published version changes and used for optimistic concurrency on `PUT`, by submissions (`journey_context.journey_revision`) and by save-and-continue. Saving a revision never changes it. Versioning metadata is only available via `publish-state`.
                 *
                 */
                revisions: number;
                featureFlags?: {
                    [name: string]: any;
                };
                templating?: Components.Schemas.JourneyTemplating;
                /**
                 * Keyed by consent definition id; every id the journey uses has an entry
                 */
                consentDefinitions?: {
                    [name: string]: /**
                     * `published`: offered, with its current text. `not_offered`: archived, a draft or unknown, so the customer does not see it. `unavailable`: it could not be loaded now (consent-api failed or timed out, or an environment variable its text uses could not be resolved), so the checkbox is shown disabled.
                     *
                     */
                    Components.Schemas.JourneyConsentDefinition;
                };
                /**
                 * Every consent definition the organization has published, in the order a Consents block that shows them all shows them (by topic, then channel, then name); each also has an entry in `consentDefinitions`. Present when a Consents block for the signed-in customer has `showAllPublished`, and left out when they could not be loaded. Read-only like `consentDefinitions`.
                 *
                 */
                publishedConsentDefinitionIds?: string[];
                /**
                 * example:
                 * 42
                 */
                revision_id?: string;
            }
        }
    }
    namespace GetJourneyConfigRevisionV4 {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type JourneyId = string; // uuid
            /**
             * example:
             * 42
             */
            export type RevisionId = string;
        }
        export interface PathParameters {
            journey_id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.JourneyId /* uuid */;
            revision_id: /**
             * example:
             * 42
             */
            Parameters.RevisionId;
        }
        namespace Responses {
            export type $200 = /**
             * A journey in config v4. Everything outside `config` is owned by journey-api and read-only; `config` is what a person configures, and the only part a write carries.
             *
             */
            Components.Schemas.JourneyV4;
            export type $401 = Components.Responses.UnauthorizedV4;
            export type $403 = Components.Responses.ForbiddenV4;
            export type $404 = Components.Responses.NotFoundV4;
        }
    }
    namespace GetJourneyConfigV4 {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type JourneyId = string; // uuid
        }
        export interface PathParameters {
            journey_id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.JourneyId /* uuid */;
        }
        namespace Responses {
            export type $200 = /**
             * A journey in config v4. Everything outside `config` is owned by journey-api and read-only; `config` is what a person configures, and the only part a write carries.
             *
             */
            Components.Schemas.JourneyV4;
            export type $401 = Components.Responses.UnauthorizedV4;
            export type $403 = Components.Responses.ForbiddenV4;
            export type $404 = Components.Responses.NotFoundV4;
        }
    }
    namespace GetJourneyEnvironment {
        namespace Parameters {
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: Parameters.Id /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.JourneyEnvironmentResponse;
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $502 {
            }
        }
    }
    namespace GetJourneyEnvironmentVariables {
        namespace Responses {
            export type $200 = Components.Schemas.JourneyEnvironmentVariablesResponse;
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $502 {
            }
        }
    }
    namespace GetJourneyProducts {
        namespace Parameters {
            export type City = string;
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
            export type PostalCode = string;
            export type Source = string;
            export type Street = string;
            export type StreetNumber = string;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        export interface QueryParameters {
            source?: Parameters.Source;
            postal_code?: Parameters.PostalCode;
            city?: Parameters.City;
            street?: Parameters.Street;
            street_number?: Parameters.StreetNumber;
        }
        namespace Responses {
            export type $200 = Components.Schemas.JourneyProductsResponse;
        }
    }
    namespace GetJourneyPublishState {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.JourneyPublishState;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetJourneyRevision {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
            /**
             * example:
             * 42
             */
            export type RevisionId = string;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
            revision_id: /**
             * example:
             * 42
             */
            Parameters.RevisionId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.JourneyRevision;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetJourneyTemplateVariables {
        namespace Responses {
            export type $200 = Components.Schemas.JourneyTemplateVariablesResponse;
            export interface $401 {
            }
            export interface $403 {
            }
        }
    }
    namespace GetJourneyV2 {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
            export type Version = number;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        export interface QueryParameters {
            version?: Parameters.Version;
        }
        namespace Responses {
            /**
             * Journeys read from the API always carry an explicit `settings.isActive`. The flag remains optional in request bodies.
             *
             */
            export interface $200 {
                journeyId?: string;
                brandId?: string;
                name: string;
                steps: {
                    showStepName?: boolean | null;
                    displayName?: (string | null) | {
                        [name: string]: string;
                    };
                    title?: (string | null) | {
                        [name: string]: string;
                    };
                    subTitle?: (string | null) | {
                        [name: string]: string;
                    };
                    showStepSubtitle?: boolean | null;
                    showStepper?: boolean | null;
                    showStepperLabels?: boolean | null;
                    stepperType?: "numbers" | "progress bar";
                    hideNextButton?: boolean | null;
                    guestVisible?: boolean | null;
                    name: string;
                    stepId?: string;
                    schema: any;
                    uischema: any;
                    partialOrigin?: Components.Schemas.PartialOrigin;
                    maxWidth?: "small" | "medium" | "large" | "extra large";
                }[];
                partialContract?: Components.Schemas.PartialContract;
                partials?: {
                    [name: string]: Components.Schemas.PartialInstance;
                };
                design?: {
                    logoUrl?: string | null;
                    theme?: {
                        [name: string]: any;
                    };
                    designTokens?: {
                        [key: string]: any;
                    };
                };
                rules?: {
                    type: "inject" | "injectWithKey";
                    sourceType: "journey" | "step" | "block";
                    source: string;
                    target: string;
                }[];
                logics?: {
                    autoGeneratedId?: string;
                    conditions: string[];
                    actions: string[];
                }[];
                logicsV4?: {
                    [name: string]: {
                        /**
                         * Unique identifier for logic. Use uuidv7
                         */
                        id?: string; // uuid
                        /**
                         * If true, logic can't be manipulated by the configuring user
                         */
                        protected?: boolean;
                        /**
                         * Indicates which action to take in case logic evaluates to true
                         */
                        action?: string;
                        /**
                         * Indicates when the logic should be evaluated
                         */
                        triggeredOn?: string;
                        conditions?: {
                            /**
                             * Operator to be applied between the fact value and the value
                             */
                            operator?: string;
                            /**
                             * If operator is a custom function, this needs to be provided
                             */
                            functionName?: string;
                            fact?: {
                                /**
                                 * Unique identifier for a fact
                                 */
                                id?: string; // uuid
                                /**
                                 * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                                 */
                                referenceType?: string;
                                /**
                                 * Id of the reference
                                 */
                                referenceId?: string;
                                /**
                                 * Path to a property. Used if only part of the value is needed
                                 */
                                path?: string;
                                /**
                                 * If path is a reference, indicates the intention of it
                                 */
                                meaning?: string;
                            };
                            value?: string | number | boolean | {
                                [key: string]: any;
                            } | any[];
                            args?: {
                                [key: string]: any;
                            };
                        }[][];
                        /**
                         * Logic specific settings. Will vary by type of logic
                         */
                        settings?: {
                            [key: string]: any;
                        };
                    };
                };
                contextSchema?: {
                    /**
                     * Unique identifier for the context schema item
                     */
                    id?: string; // uuid
                    /**
                     * Type of the parameter. It could be either an entity slug, or a text
                     */
                    type: string;
                    /**
                     * Expected key to be received in the context
                     */
                    paramKey: string;
                    /**
                     * Indicates if a value is expected to be provided
                     */
                    isRequired?: boolean;
                    /**
                     * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                     */
                    shouldLoadEntity?: boolean;
                    /**
                     * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                     */
                    description?: string | null;
                }[];
                /**
                 * Journey Template
                 * example:
                 * Sales template (Premium)
                 */
                journey_type?: string;
                /**
                 * If true, journey is displayed in read-only mode
                 */
                protected?: boolean;
                /**
                 * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
                 */
                protectedEditable?: string[];
                settings: {
                    embedOptions?: {
                        mode?: "full-screen" | "inline";
                        /**
                         * example:
                         * de
                         */
                        lang?: string;
                        width?: string;
                        topBar?: boolean;
                        scrollToTop?: boolean;
                        button?: {
                            text?: string | null;
                            align?: "left" | "center" | "right";
                        };
                    };
                    safeModeAutomation?: boolean;
                    designId?: string;
                    entityId?: string | null;
                    /**
                     * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                     */
                    mappingsAutomationId?: string;
                    /**
                     * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                     */
                    newMappings?: boolean;
                    /**
                     * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                     */
                    flowId?: string | null;
                    templateId?: string | null;
                    targetedCustomer?: string;
                    description?: string | null;
                    publicToken?: string | null;
                    runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                    filePurposes?: string[];
                    entityTags?: string[];
                    /**
                     * @deprecated Use addressSuggestionsFileId instead
                     */
                    addressSuggestionsFileUrl?: string | null;
                    addressSuggestionsFileId?: string | null;
                    /**
                     * Country code for address format (e.g. DE, AT, CH, LU)
                     */
                    addressSuggestionsCountryCode?: string | null;
                    /**
                     * Whether address auto-complete is enabled
                     */
                    addressSuggestionsEnableAutoComplete?: boolean;
                    /**
                     * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                     */
                    addressSuggestionsSource?: string[];
                    /**
                     * Whether free text input is allowed when auto-complete is on
                     */
                    addressSuggestionsEnableFreeText?: boolean;
                    /**
                     * This property is deprecated and will be removed in a future version
                     */
                    useNewDesign?: boolean;
                    /**
                     * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                     */
                    thirdPartyCookies?: boolean;
                    accessMode?: "PUBLIC" | "PRIVATE";
                    /**
                     * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                     * example:
                     * [
                     *   "de",
                     *   "en"
                     * ]
                     */
                    available_languages?: ("de" | "en" | "fr")[];
                    /**
                     * Steps after this step require an authenticated session (auth gate)
                     */
                    authGate?: {
                        /**
                         * The step containing the Login & Registration block
                         */
                        stepId: string;
                    };
                    /**
                     * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                     */
                    sessionAttachment?: {
                        /**
                         * The paramKey of an entity context parameter
                         */
                        contextParameter: string;
                    };
                    /**
                     * If true, the journey shows an icon to toggle dark mode
                     */
                    enableDarkMode?: boolean;
                    /**
                     * If true, some journey input labels are in Austrian format
                     */
                    useAustrianLabels?: boolean;
                    /**
                     * Whether the journey is active (accessible to end customers)
                     */
                    isActive: boolean;
                    savingProgress?: {
                        mode?: "auto" | "local" | "remote" | "none";
                        supportedRevision?: number;
                    };
                    /**
                     * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                     *
                     */
                    betaFeatures?: {
                        /**
                         * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                         *
                         */
                        modernProducts?: boolean;
                        /**
                         * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                         *
                         */
                        modernLauncher?: boolean;
                        /**
                         * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                         *
                         */
                        sparkDesign?: boolean;
                    };
                    /**
                     * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                     *
                     */
                    offline?: {
                        /**
                         * Prepare this journey for offline use on devices that open it online first.
                         */
                        enabled: boolean;
                        /**
                         * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                         * example:
                         * 24
                         */
                        packTtlHours?: number;
                    } | null;
                };
                validationRules?: /**
                 * References to validation rules organized by blocks and fields.
                 * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
                 * or rule references (for field-level rules).
                 *
                 * example:
                 * {
                 *   "block1": "rule123",
                 *   "block2": [
                 *     "rule456",
                 *     "rule789"
                 *   ],
                 *   "block3": {
                 *     "field1": "rule101",
                 *     "field2": [
                 *       "rule102",
                 *       "rule103"
                 *     ]
                 *   }
                 * }
                 */
                Components.Schemas.ValidationRuleRef;
                /**
                 * Manifest/Blueprint ID used to create/update the entity
                 */
                _manifest?: string /* uuid */[];
            }
        }
    }
    namespace GetJourneysByOrgId {
        namespace Parameters {
            /**
             * example:
             * true
             */
            export type Hydrate = string;
            /**
             * example:
             * 123
             */
            export type Id = string;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 123
             */
            Parameters.Id;
        }
        export interface QueryParameters {
            hydrate?: /**
             * example:
             * true
             */
            Parameters.Hydrate;
        }
        namespace Responses {
            export type $200 = Components.Schemas.GetJourneysResponse;
        }
    }
    namespace GetLatestPartialRollout {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.PartialRollout;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetPartialRollout {
        namespace Parameters {
            export type RolloutId = string; // uuid
        }
        export interface PathParameters {
            rolloutId: Parameters.RolloutId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.PartialRollout;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetPartialUsages {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.PartialUsages;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetPartialVersion {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
            /**
             * example:
             * 3
             */
            export type Version = number;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
            version: /**
             * example:
             * 3
             */
            Parameters.Version;
        }
        namespace Responses {
            export type $200 = Components.Schemas.PartialVersion;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetPublicJourneyConfigV4 {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type JourneyId = string; // uuid
            /**
             * example:
             * 42
             */
            export type RevisionId = string;
        }
        export interface PathParameters {
            journey_id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.JourneyId /* uuid */;
        }
        export interface QueryParameters {
            revision_id?: /**
             * example:
             * 42
             */
            Parameters.RevisionId;
        }
        namespace Responses {
            export type $200 = /**
             * A journey in config v4. Everything outside `config` is owned by journey-api and read-only; `config` is what a person configures, and the only part a write carries.
             *
             */
            Components.Schemas.PublicJourneyV4;
            export type $403 = Components.Responses.ForbiddenV4;
            export type $404 = Components.Responses.NotFoundV4;
        }
    }
    namespace GetSettingsForJourney {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.GetSettingsForJourney;
            export interface $404 {
                /**
                 * example:
                 * journey not found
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
    namespace ListJourneyRevisions {
        namespace Parameters {
            export type Cursor = string;
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
            export type Limit = number;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        export interface QueryParameters {
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.JourneyRevisionList;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace ListPartialVersions {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.PartialVersionList;
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace PatchUpdateJourney {
        export type RequestBody = /**
         * Patch request to update a journey (journey id is required) Support for nested properties (e.g. steps[0].uischema.elements[0].products) is supported.
         *
         */
        Components.Schemas.PatchUpdateJourneyRequest;
        namespace Responses {
            export interface $200 {
                createdJourney?: /**
                 * The current texts of the consent definitions the journey's Consents blocks use (`definitionId` on an entry of a ConsentsControl's `uischema.options.configs`), looked up from consent-api each time the journey is served. Present when the journey has such items. Read-only: like `templating`, it is dropped from any write, so a client that sends the configuration back never stores it.
                 *
                 */
                Components.Schemas.Journey;
                /**
                 * Advisory findings this save introduced: on create every finding of the journey, on update only those the stored journey did not already have. Never blocks the save. Absent when the save introduced none. Not a journey field: it is not stored, and it is ignored when sent back in a save.
                 *
                 */
                findings?: /**
                 * An advisory note on a saved journey. A finding never blocks or rejects the save; it tells the client what to do differently next time.
                 *
                 */
                Components.Schemas.JourneyFinding[];
            }
            export type $400 = Components.Schemas.JourneyValidationError;
            export interface $404 {
                /**
                 * example:
                 * journey not found
                 */
                message?: string;
            }
        }
    }
    namespace PatchUpdateJourneyV2 {
        export type RequestBody = /**
         * Patch request to update a journey (journey id is required) Support for nested properties (e.g. steps[0].uischema.elements[0].products) is supported.
         *
         */
        Components.Schemas.PatchUpdateJourneyRequest;
        namespace Responses {
            export interface $200 {
                journeyId?: string;
                brandId?: string;
                name: string;
                steps: {
                    showStepName?: boolean | null;
                    displayName?: (string | null) | {
                        [name: string]: string;
                    };
                    title?: (string | null) | {
                        [name: string]: string;
                    };
                    subTitle?: (string | null) | {
                        [name: string]: string;
                    };
                    showStepSubtitle?: boolean | null;
                    showStepper?: boolean | null;
                    showStepperLabels?: boolean | null;
                    stepperType?: "numbers" | "progress bar";
                    hideNextButton?: boolean | null;
                    guestVisible?: boolean | null;
                    name: string;
                    stepId?: string;
                    schema: any;
                    uischema: any;
                    partialOrigin?: Components.Schemas.PartialOrigin;
                    maxWidth?: "small" | "medium" | "large" | "extra large";
                }[];
                partialContract?: Components.Schemas.PartialContract;
                partials?: {
                    [name: string]: Components.Schemas.PartialInstance;
                };
                design?: {
                    logoUrl?: string | null;
                    theme?: {
                        [name: string]: any;
                    };
                    designTokens?: {
                        [key: string]: any;
                    };
                };
                rules?: {
                    type: "inject" | "injectWithKey";
                    sourceType: "journey" | "step" | "block";
                    source: string;
                    target: string;
                }[];
                logics?: {
                    autoGeneratedId?: string;
                    conditions: string[];
                    actions: string[];
                }[];
                logicsV4?: {
                    [name: string]: {
                        /**
                         * Unique identifier for logic. Use uuidv7
                         */
                        id?: string; // uuid
                        /**
                         * If true, logic can't be manipulated by the configuring user
                         */
                        protected?: boolean;
                        /**
                         * Indicates which action to take in case logic evaluates to true
                         */
                        action?: string;
                        /**
                         * Indicates when the logic should be evaluated
                         */
                        triggeredOn?: string;
                        conditions?: {
                            /**
                             * Operator to be applied between the fact value and the value
                             */
                            operator?: string;
                            /**
                             * If operator is a custom function, this needs to be provided
                             */
                            functionName?: string;
                            fact?: {
                                /**
                                 * Unique identifier for a fact
                                 */
                                id?: string; // uuid
                                /**
                                 * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                                 */
                                referenceType?: string;
                                /**
                                 * Id of the reference
                                 */
                                referenceId?: string;
                                /**
                                 * Path to a property. Used if only part of the value is needed
                                 */
                                path?: string;
                                /**
                                 * If path is a reference, indicates the intention of it
                                 */
                                meaning?: string;
                            };
                            value?: string | number | boolean | {
                                [key: string]: any;
                            } | any[];
                            args?: {
                                [key: string]: any;
                            };
                        }[][];
                        /**
                         * Logic specific settings. Will vary by type of logic
                         */
                        settings?: {
                            [key: string]: any;
                        };
                    };
                };
                contextSchema?: {
                    /**
                     * Unique identifier for the context schema item
                     */
                    id?: string; // uuid
                    /**
                     * Type of the parameter. It could be either an entity slug, or a text
                     */
                    type: string;
                    /**
                     * Expected key to be received in the context
                     */
                    paramKey: string;
                    /**
                     * Indicates if a value is expected to be provided
                     */
                    isRequired?: boolean;
                    /**
                     * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                     */
                    shouldLoadEntity?: boolean;
                    /**
                     * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                     */
                    description?: string | null;
                }[];
                /**
                 * Journey Template
                 * example:
                 * Sales template (Premium)
                 */
                journey_type?: string;
                /**
                 * If true, journey is displayed in read-only mode
                 */
                protected?: boolean;
                /**
                 * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
                 */
                protectedEditable?: string[];
                settings?: {
                    embedOptions?: {
                        mode?: "full-screen" | "inline";
                        /**
                         * example:
                         * de
                         */
                        lang?: string;
                        width?: string;
                        topBar?: boolean;
                        scrollToTop?: boolean;
                        button?: {
                            text?: string | null;
                            align?: "left" | "center" | "right";
                        };
                    };
                    safeModeAutomation?: boolean;
                    designId?: string;
                    entityId?: string | null;
                    /**
                     * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                     */
                    mappingsAutomationId?: string;
                    /**
                     * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                     */
                    newMappings?: boolean;
                    /**
                     * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                     */
                    flowId?: string | null;
                    templateId?: string | null;
                    targetedCustomer?: string;
                    description?: string | null;
                    publicToken?: string | null;
                    runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                    filePurposes?: string[];
                    entityTags?: string[];
                    /**
                     * @deprecated Use addressSuggestionsFileId instead
                     */
                    addressSuggestionsFileUrl?: string | null;
                    addressSuggestionsFileId?: string | null;
                    /**
                     * Country code for address format (e.g. DE, AT, CH, LU)
                     */
                    addressSuggestionsCountryCode?: string | null;
                    /**
                     * Whether address auto-complete is enabled
                     */
                    addressSuggestionsEnableAutoComplete?: boolean;
                    /**
                     * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                     */
                    addressSuggestionsSource?: string[];
                    /**
                     * Whether free text input is allowed when auto-complete is on
                     */
                    addressSuggestionsEnableFreeText?: boolean;
                    /**
                     * This property is deprecated and will be removed in a future version
                     */
                    useNewDesign?: boolean;
                    /**
                     * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                     */
                    thirdPartyCookies?: boolean;
                    accessMode?: "PUBLIC" | "PRIVATE";
                    /**
                     * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                     * example:
                     * [
                     *   "de",
                     *   "en"
                     * ]
                     */
                    available_languages?: ("de" | "en" | "fr")[];
                    /**
                     * Steps after this step require an authenticated session (auth gate)
                     */
                    authGate?: {
                        /**
                         * The step containing the Login & Registration block
                         */
                        stepId: string;
                    };
                    /**
                     * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                     */
                    sessionAttachment?: {
                        /**
                         * The paramKey of an entity context parameter
                         */
                        contextParameter: string;
                    };
                    /**
                     * If true, the journey shows an icon to toggle dark mode
                     */
                    enableDarkMode?: boolean;
                    /**
                     * If true, some journey input labels are in Austrian format
                     */
                    useAustrianLabels?: boolean;
                    isActive?: boolean;
                    savingProgress?: {
                        mode?: "auto" | "local" | "remote" | "none";
                        supportedRevision?: number;
                    };
                    /**
                     * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                     *
                     */
                    betaFeatures?: {
                        /**
                         * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                         *
                         */
                        modernProducts?: boolean;
                        /**
                         * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                         *
                         */
                        modernLauncher?: boolean;
                        /**
                         * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                         *
                         */
                        sparkDesign?: boolean;
                    };
                    /**
                     * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                     *
                     */
                    offline?: {
                        /**
                         * Prepare this journey for offline use on devices that open it online first.
                         */
                        enabled: boolean;
                        /**
                         * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                         * example:
                         * 24
                         */
                        packTtlHours?: number;
                    } | null;
                };
                validationRules?: /**
                 * References to validation rules organized by blocks and fields.
                 * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
                 * or rule references (for field-level rules).
                 *
                 * example:
                 * {
                 *   "block1": "rule123",
                 *   "block2": [
                 *     "rule456",
                 *     "rule789"
                 *   ],
                 *   "block3": {
                 *     "field1": "rule101",
                 *     "field2": [
                 *       "rule102",
                 *       "rule103"
                 *     ]
                 *   }
                 * }
                 */
                Components.Schemas.ValidationRuleRef;
                /**
                 * Manifest/Blueprint ID used to create/update the entity
                 */
                _manifest?: string /* uuid */[];
                partial_warnings?: Components.Schemas.PartialIssue[];
                /**
                 * Advisory findings this save introduced: on create every finding of the journey, on update only those the stored journey did not already have. Never blocks the save. Absent when the save introduced none. Not a journey field: it is not stored, and it is ignored when sent back in a save.
                 *
                 */
                findings?: /**
                 * An advisory note on a saved journey. A finding never blocks or rejects the save; it tells the client what to do differently next time.
                 *
                 */
                Components.Schemas.JourneyFinding[];
            }
            export type $400 = Components.Schemas.JourneyValidationError;
            export interface $404 {
                /**
                 * example:
                 * journey not found
                 */
                message?: string;
            }
        }
    }
    namespace PublishJourneyRevision {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        export type RequestBody = Components.Schemas.PublishRevisionRequest;
        namespace Responses {
            export type $200 = Components.Schemas.PublishResult;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
            export type $409 = Components.Schemas.PublishRevisionConflict;
        }
    }
    namespace RemoveJourney {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
            export type Purge = boolean;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        export interface QueryParameters {
            purge?: Parameters.Purge;
        }
        namespace Responses {
            export interface $404 {
                /**
                 * example:
                 * journey not found
                 */
                message?: string;
            }
            export interface $409 {
                /**
                 * example:
                 * This partial is used in 2 journeys
                 */
                message?: string;
                details?: Components.Schemas.PartialUsages;
            }
        }
    }
    namespace RemoveJourneyV2 {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
            export type Purge = boolean;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        export interface QueryParameters {
            purge?: Parameters.Purge;
        }
        namespace Responses {
            export interface $409 {
                /**
                 * example:
                 * This partial is used in 2 journeys
                 */
                message?: string;
                details?: Components.Schemas.PartialUsages;
            }
        }
    }
    namespace ResolveJourneyExternalValues {
        namespace Parameters {
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: Parameters.Id /* uuid */;
        }
        export type RequestBody = Components.Schemas.JourneyExternalValuesRequest;
        namespace Responses {
            export type $200 = Components.Schemas.JourneyExternalValuesResponse;
            export interface $400 {
            }
            export interface $403 {
            }
        }
    }
    namespace RetryPartialRollout {
        namespace Parameters {
            export type RolloutId = string; // uuid
        }
        export interface PathParameters {
            rolloutId: Parameters.RolloutId /* uuid */;
        }
        namespace Responses {
            export type $202 = Components.Schemas.PartialRollout;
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
    namespace SearchJourneys {
        export type RequestBody = Components.Schemas.SearchJourneysQueryRequest;
        namespace Responses {
            export type $200 = Components.Schemas.SearchJourneysResponse;
        }
    }
    namespace StartPartialRollout {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
        }
        /**
         * Send exactly one of `items` and `version`.
         */
        export interface RequestBody {
            /**
             * The journeys to test, each with its target version. A journey may be listed only once.
             *
             */
            items?: [
                {
                    /**
                     * A journey that uses the partial.
                     */
                    journey_id: string;
                    /**
                     * The published version of the partial to test in this journey. May be older than the version the journey uses.
                     *
                     * example:
                     * 3
                     */
                    target_version: number;
                },
                ...{
                    /**
                     * A journey that uses the partial.
                     */
                    journey_id: string;
                    /**
                     * The published version of the partial to test in this journey. May be older than the version the journey uses.
                     *
                     * example:
                     * 3
                     */
                    target_version: number;
                }[]
            ];
            /**
             * Deprecated, use `items`. The published version of the partial to test in every journey that uses it.
             *
             * example:
             * 3
             */
            version?: number;
        }
        namespace Responses {
            export type $202 = Components.Schemas.PartialRollout;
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
    namespace UpdateJourney {
        export type RequestBody = Components.Schemas.JourneyCreationRequest;
        namespace Responses {
            export interface $204 {
            }
            export type $400 = Components.Schemas.JourneyValidationError;
            export interface $409 {
            }
        }
    }
    namespace UpdateJourneyRevisionMetadata {
        namespace Parameters {
            /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            export type Id = string; // uuid
            /**
             * example:
             * 42
             */
            export type RevisionId = string;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 509cdffe-424f-457a-95c2-9708c304ce77
             */
            Parameters.Id /* uuid */;
            revision_id: /**
             * example:
             * 42
             */
            Parameters.RevisionId;
        }
        export type RequestBody = Components.Schemas.RevisionMetadataUpdate;
        namespace Responses {
            export type $200 = Components.Schemas.JourneyRevisionSummary;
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
    namespace UpdateJourneyV2 {
        namespace Parameters {
            /**
             * example:
             * true
             */
            export type DryRun = string; // Yn
        }
        export interface QueryParameters {
            dryRun?: /**
             * example:
             * true
             */
            Parameters.DryRun /* Yn */;
        }
        export type RequestBody = Components.Schemas.JourneyCreationRequestV2;
        namespace Responses {
            export interface $200 {
                journeyId?: string;
                brandId?: string;
                name: string;
                steps: {
                    showStepName?: boolean | null;
                    displayName?: (string | null) | {
                        [name: string]: string;
                    };
                    title?: (string | null) | {
                        [name: string]: string;
                    };
                    subTitle?: (string | null) | {
                        [name: string]: string;
                    };
                    showStepSubtitle?: boolean | null;
                    showStepper?: boolean | null;
                    showStepperLabels?: boolean | null;
                    stepperType?: "numbers" | "progress bar";
                    hideNextButton?: boolean | null;
                    guestVisible?: boolean | null;
                    name: string;
                    stepId?: string;
                    schema: any;
                    uischema: any;
                    partialOrigin?: Components.Schemas.PartialOrigin;
                    maxWidth?: "small" | "medium" | "large" | "extra large";
                }[];
                partialContract?: Components.Schemas.PartialContract;
                partials?: {
                    [name: string]: Components.Schemas.PartialInstance;
                };
                design?: {
                    logoUrl?: string | null;
                    theme?: {
                        [name: string]: any;
                    };
                    designTokens?: {
                        [key: string]: any;
                    };
                };
                rules?: {
                    type: "inject" | "injectWithKey";
                    sourceType: "journey" | "step" | "block";
                    source: string;
                    target: string;
                }[];
                logics?: {
                    autoGeneratedId?: string;
                    conditions: string[];
                    actions: string[];
                }[];
                logicsV4?: {
                    [name: string]: {
                        /**
                         * Unique identifier for logic. Use uuidv7
                         */
                        id?: string; // uuid
                        /**
                         * If true, logic can't be manipulated by the configuring user
                         */
                        protected?: boolean;
                        /**
                         * Indicates which action to take in case logic evaluates to true
                         */
                        action?: string;
                        /**
                         * Indicates when the logic should be evaluated
                         */
                        triggeredOn?: string;
                        conditions?: {
                            /**
                             * Operator to be applied between the fact value and the value
                             */
                            operator?: string;
                            /**
                             * If operator is a custom function, this needs to be provided
                             */
                            functionName?: string;
                            fact?: {
                                /**
                                 * Unique identifier for a fact
                                 */
                                id?: string; // uuid
                                /**
                                 * Indicates reference type: block, context-parameter, datasource, global or environment (an organization environment variable, by key; ER-5455)
                                 */
                                referenceType?: string;
                                /**
                                 * Id of the reference
                                 */
                                referenceId?: string;
                                /**
                                 * Path to a property. Used if only part of the value is needed
                                 */
                                path?: string;
                                /**
                                 * If path is a reference, indicates the intention of it
                                 */
                                meaning?: string;
                            };
                            value?: string | number | boolean | {
                                [key: string]: any;
                            } | any[];
                            args?: {
                                [key: string]: any;
                            };
                        }[][];
                        /**
                         * Logic specific settings. Will vary by type of logic
                         */
                        settings?: {
                            [key: string]: any;
                        };
                    };
                };
                contextSchema?: {
                    /**
                     * Unique identifier for the context schema item
                     */
                    id?: string; // uuid
                    /**
                     * Type of the parameter. It could be either an entity slug, or a text
                     */
                    type: string;
                    /**
                     * Expected key to be received in the context
                     */
                    paramKey: string;
                    /**
                     * Indicates if a value is expected to be provided
                     */
                    isRequired?: boolean;
                    /**
                     * If type is not text, we can instruct the journey to fetch the entity id we receive as value
                     */
                    shouldLoadEntity?: boolean;
                    /**
                     * Human-readable note describing the parameter's purpose. Free text; may contain newlines.
                     */
                    description?: string | null;
                }[];
                /**
                 * Journey Template
                 * example:
                 * Sales template (Premium)
                 */
                journey_type?: string;
                /**
                 * If true, journey is displayed in read-only mode
                 */
                protected?: boolean;
                /**
                 * Whitelist of paths that remain editable when the journey is protected. Supports wildcard patterns (e.g. steps/*​/blocks/**).
                 */
                protectedEditable?: string[];
                settings?: {
                    embedOptions?: {
                        mode?: "full-screen" | "inline";
                        /**
                         * example:
                         * de
                         */
                        lang?: string;
                        width?: string;
                        topBar?: boolean;
                        scrollToTop?: boolean;
                        button?: {
                            text?: string | null;
                            align?: "left" | "center" | "right";
                        };
                    };
                    safeModeAutomation?: boolean;
                    designId?: string;
                    entityId?: string | null;
                    /**
                     * Where this journey's submission mappings are stored. Without `newMappings`: the id of its entity mapping config (entity-mapping-api `/v2/mappings/{id}`). With `newMappings`: the id of the automation flow whose map-entity actions hold the mappings (automation-api `/v1/automation/flows/{flow_id}`). Before saving changed mappings, check them with entity-mapping-api `POST /v1/mappings:validate-flow` (`{ source: { journey_id }, actions }`) and fix every `blocking` issue.
                     */
                    mappingsAutomationId?: string;
                    /**
                     * When true, the journey is created without a mapping config or automation; mappings are managed as advanced mappings on a lazily created automation. Write each mapping line as a map-entity action of that automation, reading `submission._block_values['<block id>']['<field>']` (the block id is the `id` of the block in `steps[].uischema`), and check the actions with entity-mapping-api `POST /v1/mappings:validate-flow` before saving the automation.
                     */
                    newMappings?: boolean;
                    /**
                     * Flow template that processes this journey's submissions. Managed by the Journey Builder, which sets it when the journey is saved (in rollout behind the feature flag journey-mappings-flows). API clients and agents must not set or change it: the builder would then show a flow that does not process this journey's submissions. null unlinks the flow.
                     */
                    flowId?: string | null;
                    templateId?: string | null;
                    targetedCustomer?: string;
                    description?: string | null;
                    publicToken?: string | null;
                    runtimeEntities?: ("ORDER" | "OPPORTUNITY")[];
                    filePurposes?: string[];
                    entityTags?: string[];
                    /**
                     * @deprecated Use addressSuggestionsFileId instead
                     */
                    addressSuggestionsFileUrl?: string | null;
                    addressSuggestionsFileId?: string | null;
                    /**
                     * Country code for address format (e.g. DE, AT, CH, LU)
                     */
                    addressSuggestionsCountryCode?: string | null;
                    /**
                     * Whether address auto-complete is enabled
                     */
                    addressSuggestionsEnableAutoComplete?: boolean;
                    /**
                     * Sources for address auto-complete (e.g. deutschePostService, customAddressesFile)
                     */
                    addressSuggestionsSource?: string[];
                    /**
                     * Whether free text input is allowed when auto-complete is on
                     */
                    addressSuggestionsEnableFreeText?: boolean;
                    /**
                     * This property is deprecated and will be removed in a future version
                     */
                    useNewDesign?: boolean;
                    /**
                     * If false, third-party cookies are disabled to comply with GDPR regulations without asking for consent.
                     */
                    thirdPartyCookies?: boolean;
                    accessMode?: "PUBLIC" | "PRIVATE";
                    /**
                     * Languages the journey is offered in. Absent means the journey's single language embedOptions.lang, defaulting to de.
                     * example:
                     * [
                     *   "de",
                     *   "en"
                     * ]
                     */
                    available_languages?: ("de" | "en" | "fr")[];
                    /**
                     * Steps after this step require an authenticated session (auth gate)
                     */
                    authGate?: {
                        /**
                         * The step containing the Login & Registration block
                         */
                        stepId: string;
                    };
                    /**
                     * The entity context parameter whose entity the journey's sessions are attached to; absent attaches them to the contact
                     */
                    sessionAttachment?: {
                        /**
                         * The paramKey of an entity context parameter
                         */
                        contextParameter: string;
                    };
                    /**
                     * If true, the journey shows an icon to toggle dark mode
                     */
                    enableDarkMode?: boolean;
                    /**
                     * If true, some journey input labels are in Austrian format
                     */
                    useAustrianLabels?: boolean;
                    isActive?: boolean;
                    savingProgress?: {
                        mode?: "auto" | "local" | "remote" | "none";
                        supportedRevision?: number;
                    };
                    /**
                     * Per-journey opt-ins to beta features. One named boolean per feature (no free-form map), so a mistyped key is rejected with 400 and generated client types stay explicit. Additive: a feature is on when its key is true OR the organization-wide PostHog flag for that feature is on.
                     *
                     */
                    betaFeatures?: {
                        /**
                         * Opt this journey into the modern product presentation (product tiles and details modal). Effective when true OR the organization flag `journey-modern-products` is on.
                         *
                         */
                        modernProducts?: boolean;
                        /**
                         * Opt this launcher journey into the modern Journey Launcher (picker, card and hero shells). Launcher journeys only. Effective when true OR the organization flag `journey-modern-launcher` is on.
                         *
                         */
                        modernLauncher?: boolean;
                        /**
                         * Opt this journey into the Spark design (Spark UI renderers, branded by the journey's design). Effective when true OR the organization flag `journey-spark-design` is on.
                         *
                         */
                        sparkDesign?: boolean;
                    };
                    /**
                     * Offline journeys (ER-5432). Revision-owned like every other setting: effective on publish. The runtime prepares an offline pack for this journey only when the organization flag `journey-offline` is on AND `enabled` is true.
                     *
                     */
                    offline?: {
                        /**
                         * Prepare this journey for offline use on devices that open it online first.
                         */
                        enabled: boolean;
                        /**
                         * How long a prepared pack stays fresh before the next online open refreshes it. Default 24.
                         * example:
                         * 24
                         */
                        packTtlHours?: number;
                    } | null;
                };
                validationRules?: /**
                 * References to validation rules organized by blocks and fields.
                 * Maps block IDs to either one or more ordered rule IDs (for block-level rules)
                 * or rule references (for field-level rules).
                 *
                 * example:
                 * {
                 *   "block1": "rule123",
                 *   "block2": [
                 *     "rule456",
                 *     "rule789"
                 *   ],
                 *   "block3": {
                 *     "field1": "rule101",
                 *     "field2": [
                 *       "rule102",
                 *       "rule103"
                 *     ]
                 *   }
                 * }
                 */
                Components.Schemas.ValidationRuleRef;
                /**
                 * Manifest/Blueprint ID used to create/update the entity
                 */
                _manifest?: string /* uuid */[];
                partial_warnings?: Components.Schemas.PartialIssue[];
                /**
                 * Advisory findings this save introduced: on create every finding of the journey, on update only those the stored journey did not already have. Never blocks the save. Absent when the save introduced none. Not a journey field: it is not stored, and it is ignored when sent back in a save.
                 *
                 */
                findings?: /**
                 * An advisory note on a saved journey. A finding never blocks or rejects the save; it tells the client what to do differently next time.
                 *
                 */
                Components.Schemas.JourneyFinding[];
            }
            export type $400 = Components.Schemas.JourneyValidationError;
            export interface $404 {
                /**
                 * example:
                 * journey not found
                 */
                message?: string;
            }
        }
    }
}


export interface OperationMethods {
  /**
   * getJourneysByOrgId - getJourneysByOrgId
   * 
   * Get all journeys by organization id
   */
  'getJourneysByOrgId'(
    parameters?: Parameters<Paths.GetJourneysByOrgId.QueryParameters & Paths.GetJourneysByOrgId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneysByOrgId.Responses.$200>
  /**
   * getJourney - getJourney
   * 
   * Get journey by id. Private journeys requires valid private token to be passed
   */
  'getJourney'(
    parameters?: Parameters<Paths.GetJourney.QueryParameters & Paths.GetJourney.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourney.Responses.$200>
  /**
   * removeJourney - removeJourney
   * 
   * Remove journey by id.
   * 
   * Deletes the journey configuration and its linked journey entity. The entity is soft
   * deleted (moved to the trash) by default; pass `purge=true` to delete it permanently.
   * A linked entity that no longer exists does not fail the delete: the configuration is
   * removed and the operation succeeds.
   * 
   */
  'removeJourney'(
    parameters?: Parameters<Paths.RemoveJourney.QueryParameters & Paths.RemoveJourney.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<any>
  /**
   * extractPartial - extractPartial
   * 
   * Creates a partial journey from consecutive steps of a journey, as the journey is saved, including changes not published yet. The partial gets copies of the selected steps with new IDs, together with the logic, data sources and context parameters those steps use. Blocks on earlier steps that the selected steps read become inputs of the partial, which each journey using it connects to one of its own blocks. The source journey is not changed. Mapping rules of a journey on new mappings that read only the selected blocks are stored with the partial as suggested mappings; a journey on legacy mappings gives none. When the partial has no errors, it is published as version 1. Otherwise its first revision is saved, not published, and `issues` says why. Requires the permission to create journeys and to edit the source journey. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'extractPartial'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ExtractPartial.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ExtractPartial.Responses.$201>
  /**
   * getPartialUsages - getPartialUsages
   * 
   * Lists the journeys of the organization that use the partial journey, with the IDs of their partial instances, whether the caller may edit each, and the last roll-out result applied to each. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'getPartialUsages'(
    parameters?: Parameters<Paths.GetPartialUsages.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetPartialUsages.Responses.$200>
  /**
   * listPartialVersions - listPartialVersions
   * 
   * Lists the published versions of a partial, newest first. Every publish of a partial journey creates a new version, including publishing an older revision again. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'listPartialVersions'(
    parameters?: Parameters<Paths.ListPartialVersions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListPartialVersions.Responses.$200>
  /**
   * getPartialVersion - getPartialVersion
   * 
   * Returns one published version of a partial with its datasources, as they were when the version was published. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'getPartialVersion'(
    parameters?: Parameters<Paths.GetPartialVersion.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetPartialVersion.Responses.$200>
  /**
   * startPartialRollout - startPartialRollout
   * 
   * Starts testing the selected journeys that use a partial, each with its own published target version, which may be older than the version it uses (a rollback). Journeys already on their target, and journeys the caller may not edit, are skipped. Nothing changes until the tested journeys are rolled out. `version` instead of `items` is deprecated and starts the test for every journey that uses the partial. Send exactly one of `items` and `version`. Returns `202` with the roll-out. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'startPartialRollout'(
    parameters?: Parameters<Paths.StartPartialRollout.PathParameters> | null,
    data?: Paths.StartPartialRollout.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.StartPartialRollout.Responses.$202>
  /**
   * getLatestPartialRollout - getLatestPartialRollout
   * 
   * Returns the most recent roll-out of the partial with the state of each journey. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'getLatestPartialRollout'(
    parameters?: Parameters<Paths.GetLatestPartialRollout.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetLatestPartialRollout.Responses.$200>
  /**
   * getPartialRollout - getPartialRollout
   * 
   * Returns a roll-out with the state of each journey. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'getPartialRollout'(
    parameters?: Parameters<Paths.GetPartialRollout.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetPartialRollout.Responses.$200>
  /**
   * applyPartialRollout - applyPartialRollout
   * 
   * Rolls out the partial version to the selected journeys of a tested roll-out. Each journey is tested again against its current published version. Journeys without problems are published with the new version; a draft in progress stays the journey's draft. Journeys with problems and no draft in progress get the new version as an unpublished revision; journeys with problems and a draft in progress are skipped. The other journeys of the roll-out are skipped. Returns `202` with the roll-out, which runs in the background. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'applyPartialRollout'(
    parameters?: Parameters<Paths.ApplyPartialRollout.PathParameters> | null,
    data?: Paths.ApplyPartialRollout.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ApplyPartialRollout.Responses.$202>
  /**
   * cancelPartialRollout - cancelPartialRollout
   * 
   * Stops a roll-out. Journeys it has not reached yet are skipped; journeys it already saved or published stay as they are. A roll-out that has finished testing and was not started is cancelled at once; a finished roll-out is returned unchanged. Returns `202` with the roll-out. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'cancelPartialRollout'(
    parameters?: Parameters<Paths.CancelPartialRollout.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CancelPartialRollout.Responses.$202>
  /**
   * retryPartialRollout - retryPartialRollout
   * 
   * Starts a new roll-out of the same partial version to the journeys that failed in a finished roll-out, beginning with a test, as when a roll-out is started. Journeys that no longer use the partial are left out. Returns `202` with the new roll-out, which refers to the one it retries. Only available for organizations with journey partials enabled; returns `404` otherwise.
   * 
   */
  'retryPartialRollout'(
    parameters?: Parameters<Paths.RetryPartialRollout.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RetryPartialRollout.Responses.$202>
  /**
   * listJourneyRevisions - listJourneyRevisions
   * 
   * Lists the journey's revision history, newest first. Metadata only, no configuration payload. `is_published` says whether a revision is the published version right now, which is a different question from `published_at`, which records the last time it was published.
   * 
   * Only available for organizations with journey versioning enabled; returns `404` otherwise.
   * 
   */
  'listJourneyRevisions'(
    parameters?: Parameters<Paths.ListJourneyRevisions.QueryParameters & Paths.ListJourneyRevisions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListJourneyRevisions.Responses.$200>
  /**
   * createJourneyRevision - createJourneyRevision
   * 
   * Creates a revision: an immutable copy of the complete journey configuration, identified by `revision_id`. Nothing customers receive changes; the revision only becomes the published version when it is published. The payload is complete and is not merged against the journey record or the previous revision. The entity datasource set of the revision is stored separately through the datasources API under the same `revision_id`.
   * 
   * Partial instances that cannot be expanded do not prevent the save: their errors are returned in `partial_warnings`, and the revision cannot be published until a later revision resolves them. The same holds for a partial that refers to steps or blocks it does not contain (`PARTIAL_LINKS_OUTSIDE`, `PARTIAL_REFERENCES_OUTSIDE`); a partial's other errors reject the save with `400`.
   * 
   * Only available for organizations with journey versioning enabled; returns `404` otherwise.
   * 
   */
  'createJourneyRevision'(
    parameters?: Parameters<Paths.CreateJourneyRevision.PathParameters> | null,
    data?: Paths.CreateJourneyRevision.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateJourneyRevision.Responses.$201>
  /**
   * getJourneyRevision - getJourneyRevision
   * 
   * Returns one revision with its full configuration, in the shape the builder holds a journey in, so it can be loaded straight into the editor as unsaved changes. Reading a revision changes nothing; a client persists it, if at all, by posting it back to `POST .../revisions`.
   * 
   * Only available for organizations with journey versioning enabled; returns `404` otherwise.
   * 
   */
  'getJourneyRevision'(
    parameters?: Parameters<Paths.GetJourneyRevision.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyRevision.Responses.$200>
  /**
   * updateJourneyRevisionMetadata - updateJourneyRevisionMetadata
   * 
   * Corrects the name and description of a revision that has been published, e.g. to fix a typo or add context after the fact. Metadata only: the revision's configuration, the journey record customers receive, the published version pointer and `published_at` / `published_by` never change, and nothing is republished.
   * 
   * Only revisions that have been published at least once carry a name and description, so any other revision answers `409`. An omitted field is left as it is; an empty `description` clears it.
   * 
   * Only available for organizations with journey versioning enabled; returns `404` otherwise.
   * 
   */
  'updateJourneyRevisionMetadata'(
    parameters?: Parameters<Paths.UpdateJourneyRevisionMetadata.PathParameters> | null,
    data?: Paths.UpdateJourneyRevisionMetadata.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateJourneyRevisionMetadata.Responses.$200>
  /**
   * publishJourneyRevision - publishJourneyRevision
   * 
   * Makes one revision the published version, the one customers receive, in a single transaction: the revision's configuration is copied onto the journey record, its datasource set onto the published datasources, and `name`, `description`, `published_at` and `published_by` are stamped onto the revision. Any revision can be published, old or new, so publishing an older revision is the rollback.
   * 
   * `name` is generated server-side when omitted, so every published revision carries one; an omitted name never replaces a name a previous publish already set. `settings.isActive` is never changed by a publish.
   * 
   * Only available for organizations with journey versioning enabled; returns `404` otherwise.
   * 
   */
  'publishJourneyRevision'(
    parameters?: Parameters<Paths.PublishJourneyRevision.PathParameters> | null,
    data?: Paths.PublishJourneyRevision.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishJourneyRevision.Responses.$200>
  /**
   * getJourneyPublishState - getJourneyPublishState
   * 
   * Answers which revision is the published version without paging through the history. A journey that has not adopted versioning yet returns `200` with `published_revision_id: null`, not `404`.
   * 
   * Only available for organizations with journey versioning enabled; returns `404` otherwise.
   * 
   */
  'getJourneyPublishState'(
    parameters?: Parameters<Paths.GetJourneyPublishState.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyPublishState.Responses.$200>
  /**
   * getJourneyEnvironment - getJourneyEnvironment
   * 
   * Resolve the environment variables referenced by this journey: the environment-backed datasources declared in its steps, whether they source a block's options or supply the value an attached validation rule compares against, answered per datasource id; and the variables its logic conditions read, keyed by variable key (`variables` / `variableErrors`). Only browser-safe value types are returned; validation-rule values additionally exclude `Map`. Accepts either the public journey access token bound to this journey, or the caller's own portal (ECP) or epilot user token. A PRIVATE journey is served only to a portal or user token permitted to view it, the same rule getJourney applies.
   */
  'getJourneyEnvironment'(
    parameters?: Parameters<Paths.GetJourneyEnvironment.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyEnvironment.Responses.$200>
  /**
   * resolveJourneyExternalValues - resolveJourneyExternalValues
   * 
   * Resolve the External Values hooks this journey's validation rules compare against.
   * 
   * The journey runtime never calls external-values-api itself. A request names a datasource
   * id declared by the saved journey config; the app and hook it resolves are read from that
   * config, so a visitor cannot aim an installed app's integration at an arbitrary hook.
   * 
   * Requires a portal token, the contact identification token of a contact identified by
   * registration identifiers, or the token of a 360 user, an API token or an epilot service of
   * the journey's organization. The organization is read from the verified token; only an
   * internal-auth service token that names none may name it in `x-epilot-org-id`. A hook call
   * reaches the organization's third-party system, so a public journey's visitor is refused. A
   * PRIVATE journey is served only to a token permitted to view it, the same rule getJourney
   * applies.
   * 
   * Answers 200 whenever the request itself was valid, including when a hook failed — per
   * datasource, so one unreachable system never fails the rules that did resolve.
   * 
   */
  'resolveJourneyExternalValues'(
    parameters?: Parameters<Paths.ResolveJourneyExternalValues.PathParameters> | null,
    data?: Paths.ResolveJourneyExternalValues.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ResolveJourneyExternalValues.Responses.$200>
  /**
   * getJourneyEnvironmentVariables - getJourneyEnvironmentVariables
   * 
   * List the organization's client-safe environment variables a journey may use: Map and List<Link> as an options source; Text, Number, Boolean and lists of them in logic conditions. Only variables that currently hold a valid value are returned. Intended for the journey builder's authoring UI; requires a journey authoring token, not an environments token.
   */
  'getJourneyEnvironmentVariables'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyEnvironmentVariables.Responses.$200>
  /**
   * getJourneyTemplateVariables - getJourneyTemplateVariables
   * 
   * List what a journey template can reference beyond the entity's own attributes: the organization's Custom Variables and its scalar environment variables (`String`, `Text`, `Number`, `Boolean`). Names only, never values. Intended for the journey builder's variable picker; requires a journey authoring token, not an environments token.
   */
  'getJourneyTemplateVariables'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyTemplateVariables.Responses.$200>
  /**
   * getJourneyProducts - getJourneyProducts
   * 
   * Get products available in the journey by id. requires public journey token to be passed.
   */
  'getJourneyProducts'(
    parameters?: Parameters<Paths.GetJourneyProducts.QueryParameters & Paths.GetJourneyProducts.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyProducts.Responses.$200>
  /**
   * updateJourney - updateJourney
   * 
   * Update a Journey
   */
  'updateJourney'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.UpdateJourney.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateJourney.Responses.$204>
  /**
   * createJourney - createJourney
   * 
   * Create a Journey
   */
  'createJourney'(
    parameters?: Parameters<Paths.CreateJourney.QueryParameters> | null,
    data?: Paths.CreateJourney.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateJourney.Responses.$201>
  /**
   * patchUpdateJourney - patchUpdateJourney
   * 
   * Update a Journey (partially / patch). Support for nested properties updates (e.g. "property[0].name").
   */
  'patchUpdateJourney'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.PatchUpdateJourney.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PatchUpdateJourney.Responses.$200>
  /**
   * searchJourneys - searchJourneys
   * 
   * Search Journeys
   */
  'searchJourneys'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SearchJourneys.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SearchJourneys.Responses.$200>
  /**
   * generateDocument - generateDocument
   * 
   * Builds document generated from a template with journey values."
   * 
   * Supported input document types:
   * - .docx
   * 
   * Supported output document types:
   * - .pdf
   * - .docx but limited to only text based variables
   * 
   * Uses [Document API](https://gitlab.com/e-pilot/product/file-management/document-api) to generate the document.
   * Uses [Template Variables API](https://docs.epilot.io/api/template-variables) to replace variables in the document.
   * 
   */
  'generateDocument'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.GenerateDocument.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GenerateDocument.Responses.$200>
  /**
   * updateJourneyV2 - updateJourneyV2
   * 
   * Update a Journey. With `dryRun=true`, runs every check of the update against the stored journey and answers `200` with a `JourneyDryRunResult` instead, writing nothing (see the `dryRun` parameter).
   * 
   */
  'updateJourneyV2'(
    parameters?: Parameters<Paths.UpdateJourneyV2.QueryParameters> | null,
    data?: Paths.UpdateJourneyV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateJourneyV2.Responses.$200>
  /**
   * createJourneyV2 - createJourneyV2
   * 
   * Create a Journey. With `dryRun=true`, runs every check of the create and answers `200` with a `JourneyDryRunResult` instead, creating nothing (see the `dryRun` parameter).
   * 
   */
  'createJourneyV2'(
    parameters?: Parameters<Paths.CreateJourneyV2.QueryParameters> | null,
    data?: Paths.CreateJourneyV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateJourneyV2.Responses.$201>
  /**
   * patchUpdateJourneyV2 - patchUpdateJourneyV2
   * 
   * Update a Journey (partially / patch). Support for nested properties updates (e.g. "property[0].name").
   */
  'patchUpdateJourneyV2'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.PatchUpdateJourneyV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PatchUpdateJourneyV2.Responses.$200>
  /**
   * getJourneyV2 - getJourneyV2
   * 
   * Get journey by id
   */
  'getJourneyV2'(
    parameters?: Parameters<Paths.GetJourneyV2.QueryParameters & Paths.GetJourneyV2.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyV2.Responses.$200>
  /**
   * removeJourneyV2 - removeJourneyV2
   * 
   * Remove journey by id.
   * 
   * Deletes the journey configuration and its linked journey entity. The entity is soft
   * deleted (moved to the trash) by default; pass `purge=true` to delete it permanently.
   * A linked entity that no longer exists does not fail the delete: the configuration is
   * removed and the operation succeeds.
   * 
   */
  'removeJourneyV2'(
    parameters?: Parameters<Paths.RemoveJourneyV2.QueryParameters & Paths.RemoveJourneyV2.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<any>
  /**
   * getSettingsForJourney - getSettingsForJourney
   * 
   * Get settings related to the journey using journey ID.
   */
  'getSettingsForJourney'(
    parameters?: Parameters<Paths.GetSettingsForJourney.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetSettingsForJourney.Responses.$200>
  /**
   * getButtonOptions - getButtonOptions
   * 
   * Get button options from a csv file.
   */
  'getButtonOptions'(
    parameters?: Parameters<Paths.GetButtonOptions.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetButtonOptions.Responses.$200>
  /**
   * getJourneyConfigV4 - getJourneyConfigV4
   * 
   * The published journey of the caller's organization in config v4: the fields journey-api owns, and under `config` exactly what a write accepts. Nothing is added at read time and nothing is written. Answers `404` for a journey of another organization, and for a journey that has no config v4 yet.
   * 
   */
  'getJourneyConfigV4'(
    parameters?: Parameters<Paths.GetJourneyConfigV4.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyConfigV4.Responses.$200>
  /**
   * getJourneyConfigRevisionV4 - getJourneyConfigRevisionV4
   * 
   * One revision of a journey of the caller's organization in config v4. A revision that was never published is only served to callers who may edit the journey. The fields outside `config` are the journey's own and current; `config` is the revision's.
   * 
   */
  'getJourneyConfigRevisionV4'(
    parameters?: Parameters<Paths.GetJourneyConfigRevisionV4.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneyConfigRevisionV4.Responses.$200>
  /**
   * getPublicJourneyConfigV4 - getPublicJourneyConfigV4
   * 
   * The journey as a customer runs it, in config v4. Needs no token for a public journey; a private journey needs a portal token of its organization or a user token that may view it. `revision_id` serves a revision other than the published one, so a session can stay on the revision it started on; a revision that was never published is only served to callers who may edit the journey.
   * 
   */
  'getPublicJourneyConfigV4'(
    parameters?: Parameters<Paths.GetPublicJourneyConfigV4.QueryParameters & Paths.GetPublicJourneyConfigV4.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetPublicJourneyConfigV4.Responses.$200>
}

export interface PathsDictionary {
  ['/v1/journey/organization/{id}']: {
    /**
     * getJourneysByOrgId - getJourneysByOrgId
     * 
     * Get all journeys by organization id
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneysByOrgId.QueryParameters & Paths.GetJourneysByOrgId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneysByOrgId.Responses.$200>
  }
  ['/v1/journey/configuration/{id}']: {
    /**
     * getJourney - getJourney
     * 
     * Get journey by id. Private journeys requires valid private token to be passed
     */
    'get'(
      parameters?: Parameters<Paths.GetJourney.QueryParameters & Paths.GetJourney.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourney.Responses.$200>
    /**
     * removeJourney - removeJourney
     * 
     * Remove journey by id.
     * 
     * Deletes the journey configuration and its linked journey entity. The entity is soft
     * deleted (moved to the trash) by default; pass `purge=true` to delete it permanently.
     * A linked entity that no longer exists does not fail the delete: the configuration is
     * removed and the operation succeeds.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.RemoveJourney.QueryParameters & Paths.RemoveJourney.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<any>
  }
  ['/v1/journey/partials:extract']: {
    /**
     * extractPartial - extractPartial
     * 
     * Creates a partial journey from consecutive steps of a journey, as the journey is saved, including changes not published yet. The partial gets copies of the selected steps with new IDs, together with the logic, data sources and context parameters those steps use. Blocks on earlier steps that the selected steps read become inputs of the partial, which each journey using it connects to one of its own blocks. The source journey is not changed. Mapping rules of a journey on new mappings that read only the selected blocks are stored with the partial as suggested mappings; a journey on legacy mappings gives none. When the partial has no errors, it is published as version 1. Otherwise its first revision is saved, not published, and `issues` says why. Requires the permission to create journeys and to edit the source journey. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ExtractPartial.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ExtractPartial.Responses.$201>
  }
  ['/v1/journey/partials/{id}/usages']: {
    /**
     * getPartialUsages - getPartialUsages
     * 
     * Lists the journeys of the organization that use the partial journey, with the IDs of their partial instances, whether the caller may edit each, and the last roll-out result applied to each. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetPartialUsages.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetPartialUsages.Responses.$200>
  }
  ['/v1/journey/partials/{id}/versions']: {
    /**
     * listPartialVersions - listPartialVersions
     * 
     * Lists the published versions of a partial, newest first. Every publish of a partial journey creates a new version, including publishing an older revision again. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListPartialVersions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListPartialVersions.Responses.$200>
  }
  ['/v1/journey/partials/{id}/versions/{version}']: {
    /**
     * getPartialVersion - getPartialVersion
     * 
     * Returns one published version of a partial with its datasources, as they were when the version was published. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetPartialVersion.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetPartialVersion.Responses.$200>
  }
  ['/v1/journey/partials/{id}/rollouts']: {
    /**
     * startPartialRollout - startPartialRollout
     * 
     * Starts testing the selected journeys that use a partial, each with its own published target version, which may be older than the version it uses (a rollback). Journeys already on their target, and journeys the caller may not edit, are skipped. Nothing changes until the tested journeys are rolled out. `version` instead of `items` is deprecated and starts the test for every journey that uses the partial. Send exactly one of `items` and `version`. Returns `202` with the roll-out. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.StartPartialRollout.PathParameters> | null,
      data?: Paths.StartPartialRollout.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.StartPartialRollout.Responses.$202>
  }
  ['/v1/journey/partials/{id}/rollouts:latest']: {
    /**
     * getLatestPartialRollout - getLatestPartialRollout
     * 
     * Returns the most recent roll-out of the partial with the state of each journey. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetLatestPartialRollout.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetLatestPartialRollout.Responses.$200>
  }
  ['/v1/journey/partials/rollouts/{rolloutId}']: {
    /**
     * getPartialRollout - getPartialRollout
     * 
     * Returns a roll-out with the state of each journey. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetPartialRollout.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetPartialRollout.Responses.$200>
  }
  ['/v1/journey/partials/rollouts/{rolloutId}:apply']: {
    /**
     * applyPartialRollout - applyPartialRollout
     * 
     * Rolls out the partial version to the selected journeys of a tested roll-out. Each journey is tested again against its current published version. Journeys without problems are published with the new version; a draft in progress stays the journey's draft. Journeys with problems and no draft in progress get the new version as an unpublished revision; journeys with problems and a draft in progress are skipped. The other journeys of the roll-out are skipped. Returns `202` with the roll-out, which runs in the background. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.ApplyPartialRollout.PathParameters> | null,
      data?: Paths.ApplyPartialRollout.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ApplyPartialRollout.Responses.$202>
  }
  ['/v1/journey/partials/rollouts/{rolloutId}:cancel']: {
    /**
     * cancelPartialRollout - cancelPartialRollout
     * 
     * Stops a roll-out. Journeys it has not reached yet are skipped; journeys it already saved or published stay as they are. A roll-out that has finished testing and was not started is cancelled at once; a finished roll-out is returned unchanged. Returns `202` with the roll-out. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CancelPartialRollout.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CancelPartialRollout.Responses.$202>
  }
  ['/v1/journey/partials/rollouts/{rolloutId}:retry']: {
    /**
     * retryPartialRollout - retryPartialRollout
     * 
     * Starts a new roll-out of the same partial version to the journeys that failed in a finished roll-out, beginning with a test, as when a roll-out is started. Journeys that no longer use the partial are left out. Returns `202` with the new roll-out, which refers to the one it retries. Only available for organizations with journey partials enabled; returns `404` otherwise.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RetryPartialRollout.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RetryPartialRollout.Responses.$202>
  }
  ['/v1/journey/configuration/{id}/revisions']: {
    /**
     * createJourneyRevision - createJourneyRevision
     * 
     * Creates a revision: an immutable copy of the complete journey configuration, identified by `revision_id`. Nothing customers receive changes; the revision only becomes the published version when it is published. The payload is complete and is not merged against the journey record or the previous revision. The entity datasource set of the revision is stored separately through the datasources API under the same `revision_id`.
     * 
     * Partial instances that cannot be expanded do not prevent the save: their errors are returned in `partial_warnings`, and the revision cannot be published until a later revision resolves them. The same holds for a partial that refers to steps or blocks it does not contain (`PARTIAL_LINKS_OUTSIDE`, `PARTIAL_REFERENCES_OUTSIDE`); a partial's other errors reject the save with `400`.
     * 
     * Only available for organizations with journey versioning enabled; returns `404` otherwise.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CreateJourneyRevision.PathParameters> | null,
      data?: Paths.CreateJourneyRevision.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateJourneyRevision.Responses.$201>
    /**
     * listJourneyRevisions - listJourneyRevisions
     * 
     * Lists the journey's revision history, newest first. Metadata only, no configuration payload. `is_published` says whether a revision is the published version right now, which is a different question from `published_at`, which records the last time it was published.
     * 
     * Only available for organizations with journey versioning enabled; returns `404` otherwise.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListJourneyRevisions.QueryParameters & Paths.ListJourneyRevisions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListJourneyRevisions.Responses.$200>
  }
  ['/v1/journey/configuration/{id}/revisions/{revision_id}']: {
    /**
     * getJourneyRevision - getJourneyRevision
     * 
     * Returns one revision with its full configuration, in the shape the builder holds a journey in, so it can be loaded straight into the editor as unsaved changes. Reading a revision changes nothing; a client persists it, if at all, by posting it back to `POST .../revisions`.
     * 
     * Only available for organizations with journey versioning enabled; returns `404` otherwise.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyRevision.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyRevision.Responses.$200>
    /**
     * updateJourneyRevisionMetadata - updateJourneyRevisionMetadata
     * 
     * Corrects the name and description of a revision that has been published, e.g. to fix a typo or add context after the fact. Metadata only: the revision's configuration, the journey record customers receive, the published version pointer and `published_at` / `published_by` never change, and nothing is republished.
     * 
     * Only revisions that have been published at least once carry a name and description, so any other revision answers `409`. An omitted field is left as it is; an empty `description` clears it.
     * 
     * Only available for organizations with journey versioning enabled; returns `404` otherwise.
     * 
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateJourneyRevisionMetadata.PathParameters> | null,
      data?: Paths.UpdateJourneyRevisionMetadata.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateJourneyRevisionMetadata.Responses.$200>
  }
  ['/v1/journey/configuration/{id}/publish']: {
    /**
     * publishJourneyRevision - publishJourneyRevision
     * 
     * Makes one revision the published version, the one customers receive, in a single transaction: the revision's configuration is copied onto the journey record, its datasource set onto the published datasources, and `name`, `description`, `published_at` and `published_by` are stamped onto the revision. Any revision can be published, old or new, so publishing an older revision is the rollback.
     * 
     * `name` is generated server-side when omitted, so every published revision carries one; an omitted name never replaces a name a previous publish already set. `settings.isActive` is never changed by a publish.
     * 
     * Only available for organizations with journey versioning enabled; returns `404` otherwise.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.PublishJourneyRevision.PathParameters> | null,
      data?: Paths.PublishJourneyRevision.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishJourneyRevision.Responses.$200>
  }
  ['/v1/journey/configuration/{id}/publish-state']: {
    /**
     * getJourneyPublishState - getJourneyPublishState
     * 
     * Answers which revision is the published version without paging through the history. A journey that has not adopted versioning yet returns `200` with `published_revision_id: null`, not `404`.
     * 
     * Only available for organizations with journey versioning enabled; returns `404` otherwise.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyPublishState.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyPublishState.Responses.$200>
  }
  ['/v1/journey/configuration/{id}/environment']: {
    /**
     * getJourneyEnvironment - getJourneyEnvironment
     * 
     * Resolve the environment variables referenced by this journey: the environment-backed datasources declared in its steps, whether they source a block's options or supply the value an attached validation rule compares against, answered per datasource id; and the variables its logic conditions read, keyed by variable key (`variables` / `variableErrors`). Only browser-safe value types are returned; validation-rule values additionally exclude `Map`. Accepts either the public journey access token bound to this journey, or the caller's own portal (ECP) or epilot user token. A PRIVATE journey is served only to a portal or user token permitted to view it, the same rule getJourney applies.
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyEnvironment.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyEnvironment.Responses.$200>
  }
  ['/v1/journey/configuration/{id}/external-values']: {
    /**
     * resolveJourneyExternalValues - resolveJourneyExternalValues
     * 
     * Resolve the External Values hooks this journey's validation rules compare against.
     * 
     * The journey runtime never calls external-values-api itself. A request names a datasource
     * id declared by the saved journey config; the app and hook it resolves are read from that
     * config, so a visitor cannot aim an installed app's integration at an arbitrary hook.
     * 
     * Requires a portal token, the contact identification token of a contact identified by
     * registration identifiers, or the token of a 360 user, an API token or an epilot service of
     * the journey's organization. The organization is read from the verified token; only an
     * internal-auth service token that names none may name it in `x-epilot-org-id`. A hook call
     * reaches the organization's third-party system, so a public journey's visitor is refused. A
     * PRIVATE journey is served only to a token permitted to view it, the same rule getJourney
     * applies.
     * 
     * Answers 200 whenever the request itself was valid, including when a hook failed — per
     * datasource, so one unreachable system never fails the rules that did resolve.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.ResolveJourneyExternalValues.PathParameters> | null,
      data?: Paths.ResolveJourneyExternalValues.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ResolveJourneyExternalValues.Responses.$200>
  }
  ['/v1/journey/environment-variables']: {
    /**
     * getJourneyEnvironmentVariables - getJourneyEnvironmentVariables
     * 
     * List the organization's client-safe environment variables a journey may use: Map and List<Link> as an options source; Text, Number, Boolean and lists of them in logic conditions. Only variables that currently hold a valid value are returned. Intended for the journey builder's authoring UI; requires a journey authoring token, not an environments token.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyEnvironmentVariables.Responses.$200>
  }
  ['/v1/journey/template-variables']: {
    /**
     * getJourneyTemplateVariables - getJourneyTemplateVariables
     * 
     * List what a journey template can reference beyond the entity's own attributes: the organization's Custom Variables and its scalar environment variables (`String`, `Text`, `Number`, `Boolean`). Names only, never values. Intended for the journey builder's variable picker; requires a journey authoring token, not an environments token.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyTemplateVariables.Responses.$200>
  }
  ['/v1/journey/products/{id}']: {
    /**
     * getJourneyProducts - getJourneyProducts
     * 
     * Get products available in the journey by id. requires public journey token to be passed.
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyProducts.QueryParameters & Paths.GetJourneyProducts.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyProducts.Responses.$200>
  }
  ['/v1/journey/configuration']: {
    /**
     * createJourney - createJourney
     * 
     * Create a Journey
     */
    'post'(
      parameters?: Parameters<Paths.CreateJourney.QueryParameters> | null,
      data?: Paths.CreateJourney.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateJourney.Responses.$201>
    /**
     * updateJourney - updateJourney
     * 
     * Update a Journey
     */
    'put'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.UpdateJourney.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateJourney.Responses.$204>
    /**
     * patchUpdateJourney - patchUpdateJourney
     * 
     * Update a Journey (partially / patch). Support for nested properties updates (e.g. "property[0].name").
     */
    'patch'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.PatchUpdateJourney.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PatchUpdateJourney.Responses.$200>
  }
  ['/v1/journey/configuration/search']: {
    /**
     * searchJourneys - searchJourneys
     * 
     * Search Journeys
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SearchJourneys.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SearchJourneys.Responses.$200>
  }
  ['/v1/journey/document:generate']: {
    /**
     * generateDocument - generateDocument
     * 
     * Builds document generated from a template with journey values."
     * 
     * Supported input document types:
     * - .docx
     * 
     * Supported output document types:
     * - .pdf
     * - .docx but limited to only text based variables
     * 
     * Uses [Document API](https://gitlab.com/e-pilot/product/file-management/document-api) to generate the document.
     * Uses [Template Variables API](https://docs.epilot.io/api/template-variables) to replace variables in the document.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.GenerateDocument.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GenerateDocument.Responses.$200>
  }
  ['/v2/journey/configuration']: {
    /**
     * createJourneyV2 - createJourneyV2
     * 
     * Create a Journey. With `dryRun=true`, runs every check of the create and answers `200` with a `JourneyDryRunResult` instead, creating nothing (see the `dryRun` parameter).
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CreateJourneyV2.QueryParameters> | null,
      data?: Paths.CreateJourneyV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateJourneyV2.Responses.$201>
    /**
     * updateJourneyV2 - updateJourneyV2
     * 
     * Update a Journey. With `dryRun=true`, runs every check of the update against the stored journey and answers `200` with a `JourneyDryRunResult` instead, writing nothing (see the `dryRun` parameter).
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateJourneyV2.QueryParameters> | null,
      data?: Paths.UpdateJourneyV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateJourneyV2.Responses.$200>
    /**
     * patchUpdateJourneyV2 - patchUpdateJourneyV2
     * 
     * Update a Journey (partially / patch). Support for nested properties updates (e.g. "property[0].name").
     */
    'patch'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.PatchUpdateJourneyV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PatchUpdateJourneyV2.Responses.$200>
  }
  ['/v2/journey/configuration/{id}']: {
    /**
     * getJourneyV2 - getJourneyV2
     * 
     * Get journey by id
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyV2.QueryParameters & Paths.GetJourneyV2.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyV2.Responses.$200>
    /**
     * removeJourneyV2 - removeJourneyV2
     * 
     * Remove journey by id.
     * 
     * Deletes the journey configuration and its linked journey entity. The entity is soft
     * deleted (moved to the trash) by default; pass `purge=true` to delete it permanently.
     * A linked entity that no longer exists does not fail the delete: the configuration is
     * removed and the operation succeeds.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.RemoveJourneyV2.QueryParameters & Paths.RemoveJourneyV2.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<any>
  }
  ['/v1/journey/{id}/settings']: {
    /**
     * getSettingsForJourney - getSettingsForJourney
     * 
     * Get settings related to the journey using journey ID.
     */
    'get'(
      parameters?: Parameters<Paths.GetSettingsForJourney.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetSettingsForJourney.Responses.$200>
  }
  ['/v1/journey/button-options']: {
    /**
     * getButtonOptions - getButtonOptions
     * 
     * Get button options from a csv file.
     */
    'get'(
      parameters?: Parameters<Paths.GetButtonOptions.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetButtonOptions.Responses.$200>
  }
  ['/v4/journey/configuration/{journey_id}']: {
    /**
     * getJourneyConfigV4 - getJourneyConfigV4
     * 
     * The published journey of the caller's organization in config v4: the fields journey-api owns, and under `config` exactly what a write accepts. Nothing is added at read time and nothing is written. Answers `404` for a journey of another organization, and for a journey that has no config v4 yet.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyConfigV4.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyConfigV4.Responses.$200>
  }
  ['/v4/journey/configuration/{journey_id}/revisions/{revision_id}']: {
    /**
     * getJourneyConfigRevisionV4 - getJourneyConfigRevisionV4
     * 
     * One revision of a journey of the caller's organization in config v4. A revision that was never published is only served to callers who may edit the journey. The fields outside `config` are the journey's own and current; `config` is the revision's.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneyConfigRevisionV4.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneyConfigRevisionV4.Responses.$200>
  }
  ['/v4/journey/public/configuration/{journey_id}']: {
    /**
     * getPublicJourneyConfigV4 - getPublicJourneyConfigV4
     * 
     * The journey as a customer runs it, in config v4. Needs no token for a public journey; a private journey needs a portal token of its organization or a user token that may view it. `revision_id` serves a revision other than the published one, so a session can stay on the revision it started on; a revision that was never published is only served to callers who may edit the journey.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetPublicJourneyConfigV4.QueryParameters & Paths.GetPublicJourneyConfigV4.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetPublicJourneyConfigV4.Responses.$200>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type ButtonOption = Components.Schemas.ButtonOption;
export type EnvironmentLink = Components.Schemas.EnvironmentLink;
export type EnvironmentLinkList = Components.Schemas.EnvironmentLinkList;
export type EnvironmentMap = Components.Schemas.EnvironmentMap;
export type EnvironmentMapEntry = Components.Schemas.EnvironmentMapEntry;
export type EnvironmentScalarList = Components.Schemas.EnvironmentScalarList;
export type ErrorV4 = Components.Schemas.ErrorV4;
export type ExternalValueError = Components.Schemas.ExternalValueError;
export type ExtractedPartialResult = Components.Schemas.ExtractedPartialResult;
export type GenerateDocumentRequest = Components.Schemas.GenerateDocumentRequest;
export type GenerateDocumentResponse = Components.Schemas.GenerateDocumentResponse;
export type GetJourneysResponse = Components.Schemas.GetJourneysResponse;
export type GetSettingsForJourney = Components.Schemas.GetSettingsForJourney;
export type Journey = Components.Schemas.Journey;
export type JourneyActivationGuarantee = Components.Schemas.JourneyActivationGuarantee;
export type JourneyAuditInfo = Components.Schemas.JourneyAuditInfo;
export type JourneyBlockV4 = Components.Schemas.JourneyBlockV4;
export type JourneyConfigV4 = Components.Schemas.JourneyConfigV4;
export type JourneyConsentDefinition = Components.Schemas.JourneyConsentDefinition;
export type JourneyConsentDefinitionsContext = Components.Schemas.JourneyConsentDefinitionsContext;
export type JourneyContextParameterV4 = Components.Schemas.JourneyContextParameterV4;
export type JourneyCreationRequest = Components.Schemas.JourneyCreationRequest;
export type JourneyCreationRequestV2 = Components.Schemas.JourneyCreationRequestV2;
export type JourneyDryRunResult = Components.Schemas.JourneyDryRunResult;
export type JourneyEnvironmentResponse = Components.Schemas.JourneyEnvironmentResponse;
export type JourneyEnvironmentVariablesResponse = Components.Schemas.JourneyEnvironmentVariablesResponse;
export type JourneyExternalValuesRequest = Components.Schemas.JourneyExternalValuesRequest;
export type JourneyExternalValuesResponse = Components.Schemas.JourneyExternalValuesResponse;
export type JourneyFeatureFlags = Components.Schemas.JourneyFeatureFlags;
export type JourneyFinding = Components.Schemas.JourneyFinding;
export type JourneyFindings = Components.Schemas.JourneyFindings;
export type JourneyLayoutZoneV4 = Components.Schemas.JourneyLayoutZoneV4;
export type JourneyLogicV4 = Components.Schemas.JourneyLogicV4;
export type JourneyProductsResponse = Components.Schemas.JourneyProductsResponse;
export type JourneyPublishState = Components.Schemas.JourneyPublishState;
export type JourneyPublishedConsentDefinition = Components.Schemas.JourneyPublishedConsentDefinition;
export type JourneyResponse = Components.Schemas.JourneyResponse;
export type JourneyRevision = Components.Schemas.JourneyRevision;
export type JourneyRevisionConflict = Components.Schemas.JourneyRevisionConflict;
export type JourneyRevisionList = Components.Schemas.JourneyRevisionList;
export type JourneyRevisionRequest = Components.Schemas.JourneyRevisionRequest;
export type JourneyRevisionSummary = Components.Schemas.JourneyRevisionSummary;
export type JourneyServedRevision = Components.Schemas.JourneyServedRevision;
export type JourneyStepV4 = Components.Schemas.JourneyStepV4;
export type JourneyTemplateVariablesResponse = Components.Schemas.JourneyTemplateVariablesResponse;
export type JourneyTemplating = Components.Schemas.JourneyTemplating;
export type JourneyTemplatingContext = Components.Schemas.JourneyTemplatingContext;
export type JourneyTemplatingLink = Components.Schemas.JourneyTemplatingLink;
export type JourneyTemplatingTranslatable = Components.Schemas.JourneyTemplatingTranslatable;
export type JourneyUnresolvedConsentDefinition = Components.Schemas.JourneyUnresolvedConsentDefinition;
export type JourneyV4 = Components.Schemas.JourneyV4;
export type JourneyV4CreateRequest = Components.Schemas.JourneyV4CreateRequest;
export type JourneyV4ReplaceRequest = Components.Schemas.JourneyV4ReplaceRequest;
export type JourneyValidationError = Components.Schemas.JourneyValidationError;
export type JourneyValidationResponse = Components.Schemas.JourneyValidationResponse;
export type PartialBlockException = Components.Schemas.PartialBlockException;
export type PartialContract = Components.Schemas.PartialContract;
export type PartialInput = Components.Schemas.PartialInput;
export type PartialInstance = Components.Schemas.PartialInstance;
export type PartialIssue = Components.Schemas.PartialIssue;
export type PartialOrigin = Components.Schemas.PartialOrigin;
export type PartialProduced = Components.Schemas.PartialProduced;
export type PartialRollout = Components.Schemas.PartialRollout;
export type PartialRolloutItem = Components.Schemas.PartialRolloutItem;
export type PartialUsages = Components.Schemas.PartialUsages;
export type PartialVersion = Components.Schemas.PartialVersion;
export type PartialVersionList = Components.Schemas.PartialVersionList;
export type PartialWarnings = Components.Schemas.PartialWarnings;
export type PatchUpdateJourneyRequest = Components.Schemas.PatchUpdateJourneyRequest;
export type PublicJourneyV4 = Components.Schemas.PublicJourneyV4;
export type PublishResult = Components.Schemas.PublishResult;
export type PublishRevisionConflict = Components.Schemas.PublishRevisionConflict;
export type PublishRevisionRequest = Components.Schemas.PublishRevisionRequest;
export type RevisionMetadataUpdate = Components.Schemas.RevisionMetadataUpdate;
export type RuleRef = Components.Schemas.RuleRef;
export type S3Reference = Components.Schemas.S3Reference;
export type SearchJourneysQueryRequest = Components.Schemas.SearchJourneysQueryRequest;
export type SearchJourneysResponse = Components.Schemas.SearchJourneysResponse;
export type StaleInstance = Components.Schemas.StaleInstance;
export type TemplateSettings = Components.Schemas.TemplateSettings;
export type ValidationRuleRef = Components.Schemas.ValidationRuleRef;
