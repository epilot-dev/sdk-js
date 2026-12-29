/* Auto-copied from consent-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Responses {
        export type BadRequest = /* Error returned by the consent definition operations */ Schemas.HttpError;
        export type Forbidden = /* Error returned by the consent definition operations */ Schemas.HttpError;
        export type NotFound = /* Error returned by the consent definition operations */ Schemas.HttpError;
        export type Unauthorized = /* Error returned by the consent definition operations */ Schemas.HttpError;
    }
    namespace Schemas {
        /**
         * One recorded change of a definition consent on a contact. Entries with `event` record something that happened
         * to the consent without changing its status (a double opt-in email was sent or could not be sent); their
         * `old_status` and `new_status` are the same.
         *
         */
        export interface ConsentChange {
            /**
             * Id of the entry
             */
            id: string;
            org_id: string;
            contact_id: string;
            /**
             * The consent definition whose answer changed
             */
            definition_id: string;
            /**
             * The contact attribute of the definition
             * example:
             * consent_pv_newsletter_email
             */
            attribute: string;
            old_status: /* A consent's status. A contact without a value counts as `unknown`. */ ConsentChangeStatus;
            new_status: /* A consent's status. A contact without a value counts as `unknown`. */ ConsentChangeStatus;
            /**
             * The address the new answer was given for, when the writer named one
             */
            identifier?: string;
            /**
             * The address of the previous answer, when it had one
             */
            old_identifier?: string;
            /**
             * Where the answer came from, as stored on the consent value, e.g. `journey`, `epilot`, `api`, `erp` or
             * `import`; `double_opt_in` for entries with `event`; `unsubscribe` when the contact withdrew it with the link
             * in a marketing campaign's email (`source_id` is the campaign)
             *
             * example:
             * journey
             */
            source: string;
            /**
             * A reference within the source, e.g. the submission or the import job; for entries with `event`, the double
             * opt-in request, when there is one
             *
             */
            source_id?: string;
            /**
             * Set on entries that record an event rather than a status change:
             *
             * - `double_opt_in_requested`: the consent's confirmation email was sent to `identifier`
             * - `double_opt_in_not_sent`: no confirmation email was sent, see `reason`
             * - `double_opt_in_reminder_sent`: the reminder email was sent to `identifier`
             *
             */
            event?: "double_opt_in_requested" | "double_opt_in_not_sent" | "double_opt_in_reminder_sent";
            /**
             * Why no confirmation email was sent, on a `double_opt_in_not_sent` entry:
             *
             * - `no_address`: neither the consent nor the contact has an email address
             * - `invalid_address`: the address (in `identifier`) is not a valid email address
             * - `definition_archived`: the consent definition is archived
             * - `template_missing`: the consent definition has no confirmation email template, or it was deleted
             * - `send_failed`: sending failed repeatedly
             *
             */
            reason?: "no_address" | "invalid_address" | "definition_archived" | "template_missing" | "send_failed";
            /**
             * For an answer given in a journey: the consent text as the customer saw it, with environment variables
             * filled in, copied from the journey submission named by `source_id`. Plain text, as the journey app
             * submits it: lines separated by `\n`, list items starting with `- `, links as their URL in brackets. Kept
             * unchanged as evidence; a forged submission can hold anything, so show it as text, never as HTML. Missing
             * for answers that did not come from a journey, and for journey answers whose text could not be found.
             *
             * example:
             * I agree that ACME Energy may send me the PV newsletter by email.
             * Privacy policy (https://www.acme-energy.example/privacy)
             */
            shown_text?: string;
            /**
             * The language of the journey the text in `shown_text` was shown in, as the submission names it; missing when
             * it names none
             *
             * example:
             * de
             */
            language?: string;
            /**
             * The version of the consent definition the answer was given under. Missing when none was found, see
             * `version_match`, and on entries recorded before versions were
             *
             * example:
             * 3
             */
            definition_version?: number;
            /**
             * The contact this entry was recorded on, when that contact was a duplicate that was merged into this one.
             * The entry is history: it does not tell this contact's current answer
             *
             * example:
             * 3fa85f64-5717-4562-b3fc-2c963f66afa6
             */
            copied_from?: string;
            /**
             * The activity of the merge that copied this entry to this contact. Only on entries with `copied_from`;
             * `activity_id` stays that of the original change
             *
             * example:
             * 01F130Q52Q6MWSNS8N2AVXV4JN
             */
            merge_activity_id?: string;
            /**
             * How `definition_version` was found, or why it is missing:
             *
             * - `matched`: the text the customer saw in the journey (`shown_text`) is the text of this version
             * - `unmatched`: the text the customer saw fits no version of the definition
             * - `no_text`: the answer came from a journey, but the text the customer saw could not be read
             * - `confirmed`: a double opt-in confirmation has the version of the pending answer it confirms, if that had one
             * - `active`: any other answer has the version that was active when it was given, if there was one
             *
             * Missing on entries with `event`, on cleared consents and on entries recorded before versions were.
             *
             * example:
             * matched
             */
            version_match?: "matched" | "unmatched" | "no_text" | "confirmed" | "active";
            /**
             * Who made the write, from the entity event
             */
            actor?: {
                /**
                 * example:
                 * user
                 */
                type?: string;
                id?: string;
            };
            /**
             * The entity activity of the write; missing for imports that ran without automations
             */
            activity_id?: string;
            /**
             * When the answer changed
             */
            changed_at: string; // date-time
            /**
             * When consent-api recorded the entry
             */
            recorded_at: string; // date-time
        }
        export interface ConsentChangeListResponse {
            changes: /**
             * One recorded change of a definition consent on a contact. Entries with `event` record something that happened
             * to the consent without changing its status (a double opt-in email was sent or could not be sent); their
             * `old_status` and `new_status` are the same.
             *
             */
            ConsentChange[];
            /**
             * Pass as `cursor` to get the next page; missing on the last page
             */
            next_cursor?: string;
        }
        /**
         * A consent's status. A contact without a value counts as `unknown`.
         */
        export type ConsentChangeStatus = "active" | "pending" | "declined" | "unknown";
        /**
         * The channel a consent covers. The list is fixed by epilot.
         * example:
         * email
         */
        export type ConsentChannel = "email" | "sms" | "phone" | "print";
        /**
         * A consent the organization collects, for one topic on one channel
         */
        export interface ConsentDefinition {
            /**
             * example:
             * 5c1f0a46-4fb4-4e0e-9e9f-3b3f2c1d7a10
             */
            id: string; // uuid
            topic: /**
             * What the customer agrees to, for example "PV newsletter". Definitions of the same topic are shown
             * together. It names the contact attribute, so it cannot change after creation: lowercased, with
             * ä/ö/ü/ß written as ae/oe/ue/ss and every other run of characters outside a-z and 0-9 turned into `_`,
             * it may be at most 40 characters long and must keep at least one letter or digit.
             *
             * example:
             * PV newsletter
             */
            ConsentDefinitionTopic;
            name: /**
             * The label customers see. Defaults to the topic, also when created blank. An update cannot make it blank (`400` with `missing_fields`).
             * example:
             * PV newsletter
             */
            ConsentDefinitionName;
            channel: /**
             * The channel a consent covers. The list is fixed by epilot.
             * example:
             * email
             */
            ConsentChannel;
            legal_text?: /**
             * The consent text customers agree to, as rich text (HTML). May contain environment variables such as
             * `{{env.company_name}}`, which are filled in when the text is shown. Scripts, other active elements (`<iframe>`,
             * `<svg>`, ...), event handler attributes (`onclick`, ...) and addresses (`href`, `src`, ...) that are not http(s),
             * mailto, tel, relative or an environment variable (`{{env.agb.url}}`) answer 400.
             *
             * example:
             * <p>I agree that {{env.company_name}} may send me the PV newsletter by email.</p>
             */
            ConsentDefinitionLegalText;
            /**
             * Whether a consent given in a journey needs to be confirmed by double opt-in
             */
            double_opt_in: boolean;
            confirmation_email_template_id?: /**
             * Id of an email template
             * example:
             * 8d396871-95a0-4c9d-bb4d-9eda9c35776c
             */
            ConsentDefinitionEmailTemplateId;
            reminder_email_template_id?: /**
             * Id of an email template
             * example:
             * 8d396871-95a0-4c9d-bb4d-9eda9c35776c
             */
            ConsentDefinitionEmailTemplateId;
            /**
             * Number of the version customers see, the one published last. `null` when there is none.
             * example:
             * 3
             */
            active_version?: number | null;
            /**
             * The active version's own name, not the consent's
             * example:
             * Legal review Q1
             */
            active_version_name?: string | null;
            /**
             * When the active version was published
             */
            active_version_published_at?: string | null; // date-time
            /**
             * Whether the name or legal text was changed since the active version was published. `false` for a definition that was never published.
             */
            has_unpublished_changes?: boolean;
            /**
             * Name of the contact attribute that holds this consent, generated as `consent_<topic>_<channel>`
             * on creation. Unique in the organization and fixed after creation.
             *
             * example:
             * consent_pv_newsletter_email
             */
            attribute: string;
            status: /**
             * - `draft`: editable and deletable, and not usable in journeys yet
             * - `published`: usable in journeys; stays editable, never goes back to `draft` and is never deleted
             * - `archived`: a published definition taken out of use, hidden from lists and pickers by default and
             *   keeps its text until it is unarchived (only its email templates can change); its attribute and
             *   stored consents stay
             *
             * example:
             * draft
             */
            ConsentDefinitionStatus;
            /**
             * Whether the contact attribute that holds this definition's consents is set up (see
             * `ConsentDefinitionAttributeStatus`). Read from the contact schema on every request; left out when
             * the contact schema could not be read.
             *
             * example:
             * ready
             */
            attribute_status?: "none" | "setting_up" | "ready" | "conflict";
            created_at?: string; // date-time
            /**
             * When anything about the definition last changed, its status included
             */
            updated_at?: string; // date-time
            /**
             * When the definition was first published. `null` for drafts. Archiving and unarchiving do not change it.
             * Definitions published before this field existed have none.
             *
             */
            published_at?: string | null; // date-time
            /**
             * When the draft's legal text was last changed, on creation or by an update that changed it. `null` when it
             * was never set, and for definitions whose text was last changed before this field existed. Customers got to
             * see a text when its version was published (`active_version_published_at`).
             *
             */
            legal_text_updated_at?: string | null; // date-time
            /**
             * Id of the user who last changed the legal text (see `legal_text_updated_at`). `null` when the change came
             * from a service token without a user.
             *
             * example:
             * 10010729
             */
            legal_text_updated_by?: string | null;
        }
        /**
         * Whether the definition's contact attribute is there to hold its consents. consent-api creates it when
         * the definition is first published and keeps its label in line with the name; it is never deleted.
         *
         * - `none`: a draft, which has no contact attribute yet
         * - `setting_up`: published or archived, and the attribute is not on the contact schema yet. It is
         *   set up in the background within seconds of publishing; a failed attempt is retried for a few
         *   minutes, and any later change of the definition tries again.
         * - `ready`: the attribute exists and belongs to this definition
         * - `conflict`: the attribute name is taken on the contact schema by an attribute of another type, or by
         *   another consent definition. Nothing is changed; the attribute needs to be renamed or removed first.
         *
         * example:
         * ready
         */
        export type ConsentDefinitionAttributeStatus = "none" | "setting_up" | "ready" | "conflict";
        /**
         * Error returned by the consent definition operations
         */
        export interface ConsentDefinitionConflictError {
            /**
             * example:
             * 400
             */
            status: number;
            /**
             * example:
             * topic cannot be changed after creation
             */
            error: string;
            /**
             * The definition that already uses the attribute
             */
            existing_definition_id?: string;
            /**
             * example:
             * consent_pv_newsletter_email
             */
            attribute?: string;
        }
        export interface ConsentDefinitionCreateRequest {
            topic: /**
             * What the customer agrees to, for example "PV newsletter". Definitions of the same topic are shown
             * together. It names the contact attribute, so it cannot change after creation: lowercased, with
             * ä/ö/ü/ß written as ae/oe/ue/ss and every other run of characters outside a-z and 0-9 turned into `_`,
             * it may be at most 40 characters long and must keep at least one letter or digit.
             *
             * example:
             * PV newsletter
             */
            ConsentDefinitionTopic;
            channel: /**
             * The channel a consent covers. The list is fixed by epilot.
             * example:
             * email
             */
            ConsentChannel;
            name?: /**
             * The label customers see. Defaults to the topic, also when created blank. An update cannot make it blank (`400` with `missing_fields`).
             * example:
             * PV newsletter
             */
            ConsentDefinitionName;
            legal_text?: /**
             * The consent text customers agree to, as rich text (HTML). May contain environment variables such as
             * `{{env.company_name}}`, which are filled in when the text is shown. Scripts, other active elements (`<iframe>`,
             * `<svg>`, ...), event handler attributes (`onclick`, ...) and addresses (`href`, `src`, ...) that are not http(s),
             * mailto, tel, relative or an environment variable (`{{env.agb.url}}`) answer 400.
             *
             * example:
             * <p>I agree that {{env.company_name}} may send me the PV newsletter by email.</p>
             */
            ConsentDefinitionLegalText;
            /**
             * Only email definitions can turn it on; `true` for another channel answers 400
             */
            double_opt_in?: boolean;
            confirmation_email_template_id?: /**
             * Id of an email template
             * example:
             * 8d396871-95a0-4c9d-bb4d-9eda9c35776c
             */
            ConsentDefinitionEmailTemplateId;
            reminder_email_template_id?: /**
             * Id of an email template
             * example:
             * 8d396871-95a0-4c9d-bb4d-9eda9c35776c
             */
            ConsentDefinitionEmailTemplateId;
        }
        /**
         * Id of an email template
         * example:
         * 8d396871-95a0-4c9d-bb4d-9eda9c35776c
         */
        export type ConsentDefinitionEmailTemplateId = string | null;
        /**
         * The consent text customers agree to, as rich text (HTML). May contain environment variables such as
         * `{{env.company_name}}`, which are filled in when the text is shown. Scripts, other active elements (`<iframe>`,
         * `<svg>`, ...), event handler attributes (`onclick`, ...) and addresses (`href`, `src`, ...) that are not http(s),
         * mailto, tel, relative or an environment variable (`{{env.agb.url}}`) answer 400.
         *
         * example:
         * <p>I agree that {{env.company_name}} may send me the PV newsletter by email.</p>
         */
        export type ConsentDefinitionLegalText = string;
        export interface ConsentDefinitionListResponse {
            results: /* A consent the organization collects, for one topic on one channel */ ConsentDefinition[];
            /**
             * Total number of matching definitions
             * example:
             * 2
             */
            hits: number;
        }
        /**
         * The label customers see. Defaults to the topic, also when created blank. An update cannot make it blank (`400` with `missing_fields`).
         * example:
         * PV newsletter
         */
        export type ConsentDefinitionName = string;
        /**
         * Error returned by the consent definition operations
         */
        export interface ConsentDefinitionNotPublishableError {
            /**
             * example:
             * 400
             */
            status: number;
            /**
             * example:
             * topic cannot be changed after creation
             */
            error: string;
            /**
             * Set when the request is refused for a reason other than a missing field. `marketing_template_not_allowed_for_confirmation`: a double opt-in email is a marketing template, one that names a consent definition (not a partial or a system template). Its fields are in `invalid_fields`.
             */
            code?: "marketing_template_not_allowed_for_confirmation";
            /**
             * The email template fields that hold a marketing template
             * example:
             * [
             *   "confirmation_email_template_id"
             * ]
             */
            invalid_fields?: ("confirmation_email_template_id" | "reminder_email_template_id")[];
            /**
             * The fields that keep the definition from being published, or that an update must keep valid. With double opt-in, `confirmation_email_template_id` is listed when the template is not set or does not exist, and `reminder_email_template_id` when it is set but does not exist.
             * example:
             * [
             *   "legal_text"
             * ]
             */
            missing_fields?: ("name" | "legal_text" | "confirmation_email_template_id" | "reminder_email_template_id")[];
        }
        export type ConsentDefinitionPublishRequest = {
            /**
             * The version's own name, not the consent's. Defaults to "Version n".
             * example:
             * Legal review Q1
             */
            name?: string;
            /**
             * What changed or why, for the version history
             */
            description?: string;
            /**
             * Publish the wording of this earlier version again instead of the current one
             * example:
             * 1
             */
            from_version?: number;
        } | null;
        /**
         * Not an HTTP request body: the payload a service sends when it invokes the consent definition resolver
         * Lambda directly. There is no token: only services allowed by IAM to invoke the function can call it, and
         * they vouch for `orgId`.
         *
         */
        export interface ConsentDefinitionResolveEvent {
            /**
             * The organization the definitions belong to, e.g. the organization of the journey being served
             * example:
             * 123
             */
            orgId: string; // ^[A-Za-z0-9_-]+$
            /**
             * Ids of consent definitions, at most 50 once duplicates are removed (more answers `400`). Duplicates are answered once. Required unless `all_published` is sent; never both.
             * example:
             * [
             *   "5c1f0a46-4fb4-4e0e-9e9f-3b3f2c1d7a10"
             * ]
             */
            ids?: string[];
            /**
             * The language the texts are wanted in, e.g. `de`. A version without a text in it answers its fallback language. For now every version holds one language (texts per language: ER-5685).
             * example:
             * de
             */
            language?: string;
            /**
             * Instead of `ids`: every published definition of the organization, for a Consents block that shows them
             * all (ER-5694). `items` is then ordered by topic, then channel (email, sms, phone, print), then name, and
             * holds at most 200; `errors` is empty.
             *
             */
            all_published?: true;
        }
        /**
         * Not an HTTP response: what the consent definition resolver Lambda returns as its payload. `200` with `body`;
         * `400` when the event is invalid (no `orgId` or one that is not an org id, `ids` not a list of strings, more
         * than 50 ids, neither `ids` nor `all_published`, or both); `500` when the definitions could not be read. On `400` and `500`, `error` says why; it never
         * contains a definition's content. An invoke can still fail without a payload (`FunctionError`), e.g. when
         * the function times out, and callers must handle that too.
         *
         */
        export interface ConsentDefinitionResolveResponse {
            statusCode: 200 | 400 | 500;
            body?: /* The resolved definitions and the ids that did not resolve, each id in one of the two lists */ ConsentDefinitionResolveResult;
            error?: string;
        }
        /**
         * The resolved definitions and the ids that did not resolve, each id in one of the two lists
         */
        export interface ConsentDefinitionResolveResult {
            items: /* A published definition with the wording of its active version. Holds only what a journey needs to show and store the consent, since journeys are served to anonymous visitors. */ ResolvedConsentDefinition[];
            errors: /* An id that does not resolve. Nothing else about the definition is given. */ UnresolvedConsentDefinition[];
        }
        /**
         * - `draft`: editable and deletable, and not usable in journeys yet
         * - `published`: usable in journeys; stays editable, never goes back to `draft` and is never deleted
         * - `archived`: a published definition taken out of use, hidden from lists and pickers by default and
         *   keeps its text until it is unarchived (only its email templates can change); its attribute and
         *   stored consents stay
         *
         * example:
         * draft
         */
        export type ConsentDefinitionStatus = "draft" | "published" | "archived";
        /**
         * What the customer agrees to, for example "PV newsletter". Definitions of the same topic are shown
         * together. It names the contact attribute, so it cannot change after creation: lowercased, with
         * ä/ö/ü/ß written as ae/oe/ue/ss and every other run of characters outside a-z and 0-9 turned into `_`,
         * it may be at most 40 characters long and must keep at least one letter or digit.
         *
         * example:
         * PV newsletter
         */
        export type ConsentDefinitionTopic = string;
        export interface ConsentDefinitionUpdateRequest {
            name?: /**
             * The label customers see. Defaults to the topic, also when created blank. An update cannot make it blank (`400` with `missing_fields`).
             * example:
             * PV newsletter
             */
            ConsentDefinitionName;
            legal_text?: /**
             * The consent text customers agree to, as rich text (HTML). May contain environment variables such as
             * `{{env.company_name}}`, which are filled in when the text is shown. Scripts, other active elements (`<iframe>`,
             * `<svg>`, ...), event handler attributes (`onclick`, ...) and addresses (`href`, `src`, ...) that are not http(s),
             * mailto, tel, relative or an environment variable (`{{env.agb.url}}`) answer 400.
             *
             * example:
             * <p>I agree that {{env.company_name}} may send me the PV newsletter by email.</p>
             */
            ConsentDefinitionLegalText;
            /**
             * Only email definitions can turn it on; `true` answers 400 for another channel unless the definition already has it on
             */
            double_opt_in?: boolean;
            confirmation_email_template_id?: /**
             * Id of an email template
             * example:
             * 8d396871-95a0-4c9d-bb4d-9eda9c35776c
             */
            ConsentDefinitionEmailTemplateId;
            reminder_email_template_id?: /**
             * Id of an email template
             * example:
             * 8d396871-95a0-4c9d-bb4d-9eda9c35776c
             */
            ConsentDefinitionEmailTemplateId;
            /**
             * Accepted only with the current value
             */
            topic?: string;
            channel?: /**
             * The channel a consent covers. The list is fixed by epilot.
             * example:
             * email
             */
            ConsentChannel;
            /**
             * Accepted only with the current value
             */
            attribute?: string;
            status?: /**
             * - `draft`: editable and deletable, and not usable in journeys yet
             * - `published`: usable in journeys; stays editable, never goes back to `draft` and is never deleted
             * - `archived`: a published definition taken out of use, hidden from lists and pickers by default and
             *   keeps its text until it is unarchived (only its email templates can change); its attribute and
             *   stored consents stay
             *
             * example:
             * draft
             */
            ConsentDefinitionStatus;
            /**
             * Accepted only with the current value
             */
            id?: string;
            /**
             * Ignored
             */
            created_at?: string;
            /**
             * Ignored
             */
            updated_at?: string;
            /**
             * Ignored
             */
            attribute_status?: string;
            /**
             * Ignored
             */
            published_at?: string | null;
            /**
             * Ignored
             */
            legal_text_updated_at?: string | null;
            /**
             * Ignored
             */
            legal_text_updated_by?: string | null;
            /**
             * Ignored
             */
            active_version?: number | null;
            /**
             * Ignored
             */
            active_version_name?: string | null;
            /**
             * Ignored
             */
            active_version_published_at?: string | null;
            /**
             * Ignored
             */
            has_unpublished_changes?: boolean;
        }
        /**
         * A published wording of a consent definition. Never changed or deleted.
         */
        export interface ConsentDefinitionVersion {
            /**
             * The publish sequence number, 1 for the first publish. The version's only id.
             * example:
             * 4
             */
            version: number;
            /**
             * The version's own name; the consent's name is in `content`
             * example:
             * Back to launch wording
             */
            name: string;
            description: string | null;
            published_at: string; // date-time
            /**
             * Id of the user who published it. `null` for a service token without a user.
             * example:
             * 10010729
             */
            published_by: string | null;
            /**
             * The earlier version whose wording was published again
             * example:
             * 1
             */
            republished_from: number | null;
            /**
             * Whether customers see this version, the one with the highest number
             */
            is_active: boolean;
            content?: /* The wording of a version, filed by language. Holds one language for now, `de`. */ ConsentDefinitionVersionContent;
        }
        /**
         * The wording of a version, filed by language. Holds one language for now, `de`.
         */
        export interface ConsentDefinitionVersionContent {
            /**
             * The language shown when a customer's language has no text. Always a key of `texts`.
             * example:
             * de
             */
            fallback_language: string;
            /**
             * example:
             * {
             *   "de": {
             *     "name": "PV newsletter",
             *     "legal_text": "<p>I agree that {{env.company_name}} may send me the PV newsletter by email.</p>"
             *   }
             * }
             */
            texts: {
                [name: string]: ConsentDefinitionWording;
            };
        }
        export interface ConsentDefinitionVersionListResponse {
            results: /* A published wording of a consent definition. Never changed or deleted. */ ConsentDefinitionVersion[];
        }
        export interface ConsentDefinitionWording {
            name: /**
             * The label customers see. Defaults to the topic, also when created blank. An update cannot make it blank (`400` with `missing_fields`).
             * example:
             * PV newsletter
             */
            ConsentDefinitionName;
            legal_text: /**
             * The consent text customers agree to, as rich text (HTML). May contain environment variables such as
             * `{{env.company_name}}`, which are filled in when the text is shown. Scripts, other active elements (`<iframe>`,
             * `<svg>`, ...), event handler attributes (`onclick`, ...) and addresses (`href`, `src`, ...) that are not http(s),
             * mailto, tel, relative or an environment variable (`{{env.agb.url}}`) answer 400.
             *
             * example:
             * <p>I agree that {{env.company_name}} may send me the PV newsletter by email.</p>
             */
            ConsentDefinitionLegalText;
        }
        /**
         * A recorded consent event representing a change in customer consent status.
         * Events are immutable once created and form an audit trail of all consent changes.
         *
         */
        export interface ConsentEvent {
            /**
             * The type of consent event:
             * - `OPT_IN`: Customer granted consent directly
             * - `OPT_OUT`: Customer revoked consent
             * - `DOUBLE_OPT_IN_REQUESTED`: Verification email sent, awaiting confirmation
             * - `DOUBLE_OPT_IN`: Customer confirmed consent via verification link
             *
             */
            type: "OPT_IN" | "OPT_OUT" | "DOUBLE_OPT_IN_REQUESTED" | "DOUBLE_OPT_IN";
            /**
             * ISO 8601 timestamp when the consent event was recorded
             * example:
             * 2024-01-15T10:30:00Z
             */
            created_at?: string; // date-time
            topic: /**
             * The specific type of marketing communication the customer is consenting to
             * or revoking consent for. Common topics include:
             * - `EMAIL_MARKETING` - Marketing emails and newsletters
             * - `SMS_MARKETING` - Marketing SMS/text messages
             * - `PHONE_CALL_MARKETING` - Marketing phone calls
             *
             * Custom topics can be defined based on business requirements.
             *
             * example:
             * EMAIL_MARKETING
             */
            ConsentTopic;
            source?: /**
             * Origin of the consent event, indicating where/how the consent was collected.
             * Examples include:
             * - Journey URLs (e.g., `frontend.epilot.cloud`)
             * - Portal identifiers
             * - Manual entry indicators (e.g., `customer service`)
             * - Unsubscribe sources (e.g., `unsubscribe via email`)
             *
             * example:
             * www.frontend.epilot.cloud
             */
            ConsentSource;
            organization_id?: /**
             * The epilot organization ID that owns this consent record
             * example:
             * 123
             */
            OrganizationId;
            identifier: /**
             * Unique identifier for the customer whose consent is being managed.
             * Typically an email address or phone number that matches how the customer
             * is identified in marketing communications.
             *
             * example:
             * exampleuser@epilot.cloud
             */
            ConsentIdentifier;
            meta?: /**
             * Additional metadata associated with the consent event. This flexible object
             * can store any relevant context about how and where consent was collected.
             *
             * **Common fields:**
             * - `double_opt_in` (boolean): When `true`, triggers a double opt-in email
             *   to verify the customer's consent
             * - `source_type` (string): Type of source (e.g., `journey`, `portal`, `api`)
             * - `source_id` (string): UUID of the source (e.g., journey ID)
             * - `ip_address` (string): Customer's IP address for audit purposes
             * - `user_agent` (string): Customer's browser user agent string
             *
             * example:
             * {
             *   "double_opt_in": true,
             *   "source_type": "journey",
             *   "source_id": "0e4f2a26-14f0-4ada-9294-a7d7a0b9b214",
             *   "ip_address": "1.1.1.1",
             *   "user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Safari/537.36"
             * }
             */
            ConsentMeta;
        }
        /**
         * Paginated list of consent events for a customer
         */
        export interface ConsentEventListResponse {
            /**
             * List of consent events, ordered by creation date (newest first)
             */
            events?: /**
             * A recorded consent event representing a change in customer consent status.
             * Events are immutable once created and form an audit trail of all consent changes.
             *
             */
            ConsentEvent[];
            /**
             * Total number of consent events matching the query criteria
             * example:
             * 1
             */
            total?: number;
        }
        /**
         * Request body for publishing a new consent event
         */
        export interface ConsentEventRequestBody {
            /**
             * The type of consent event:
             * - `OPT_IN`: Customer grants consent
             * - `OPT_OUT`: Customer revokes consent
             *
             */
            type: "OPT_IN" | "OPT_OUT";
            topic: /**
             * The specific type of marketing communication the customer is consenting to
             * or revoking consent for. Common topics include:
             * - `EMAIL_MARKETING` - Marketing emails and newsletters
             * - `SMS_MARKETING` - Marketing SMS/text messages
             * - `PHONE_CALL_MARKETING` - Marketing phone calls
             *
             * Custom topics can be defined based on business requirements.
             *
             * example:
             * EMAIL_MARKETING
             */
            ConsentTopic;
            source?: /**
             * Origin of the consent event, indicating where/how the consent was collected.
             * Examples include:
             * - Journey URLs (e.g., `frontend.epilot.cloud`)
             * - Portal identifiers
             * - Manual entry indicators (e.g., `customer service`)
             * - Unsubscribe sources (e.g., `unsubscribe via email`)
             *
             * example:
             * www.frontend.epilot.cloud
             */
            ConsentSource;
            identifier: /**
             * Unique identifier for the customer whose consent is being managed.
             * Typically an email address or phone number that matches how the customer
             * is identified in marketing communications.
             *
             * example:
             * exampleuser@epilot.cloud
             */
            ConsentIdentifier;
            meta?: /**
             * Additional metadata associated with the consent event. This flexible object
             * can store any relevant context about how and where consent was collected.
             *
             * **Common fields:**
             * - `double_opt_in` (boolean): When `true`, triggers a double opt-in email
             *   to verify the customer's consent
             * - `source_type` (string): Type of source (e.g., `journey`, `portal`, `api`)
             * - `source_id` (string): UUID of the source (e.g., journey ID)
             * - `ip_address` (string): Customer's IP address for audit purposes
             * - `user_agent` (string): Customer's browser user agent string
             *
             * example:
             * {
             *   "double_opt_in": true,
             *   "source_type": "journey",
             *   "source_id": "0e4f2a26-14f0-4ada-9294-a7d7a0b9b214",
             *   "ip_address": "1.1.1.1",
             *   "user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Safari/537.36"
             * }
             */
            ConsentMeta;
            /**
             * Timestamp of when the consent was given or revoked. Useful for
             * importing historical consent data. If not provided, the current
             * timestamp is used.
             *
             * example:
             * 2022-01-01T00:00:00Z
             */
            created_at?: string; // date-time
        }
        /**
         * Unique identifier for the customer whose consent is being managed.
         * Typically an email address or phone number that matches how the customer
         * is identified in marketing communications.
         *
         * example:
         * exampleuser@epilot.cloud
         */
        export type ConsentIdentifier = string;
        /**
         * Additional metadata associated with the consent event. This flexible object
         * can store any relevant context about how and where consent was collected.
         *
         * **Common fields:**
         * - `double_opt_in` (boolean): When `true`, triggers a double opt-in email
         *   to verify the customer's consent
         * - `source_type` (string): Type of source (e.g., `journey`, `portal`, `api`)
         * - `source_id` (string): UUID of the source (e.g., journey ID)
         * - `ip_address` (string): Customer's IP address for audit purposes
         * - `user_agent` (string): Customer's browser user agent string
         *
         * example:
         * {
         *   "double_opt_in": true,
         *   "source_type": "journey",
         *   "source_id": "0e4f2a26-14f0-4ada-9294-a7d7a0b9b214",
         *   "ip_address": "1.1.1.1",
         *   "user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Safari/537.36"
         * }
         */
        export interface ConsentMeta {
            [name: string]: any;
        }
        /**
         * Origin of the consent event, indicating where/how the consent was collected.
         * Examples include:
         * - Journey URLs (e.g., `frontend.epilot.cloud`)
         * - Portal identifiers
         * - Manual entry indicators (e.g., `customer service`)
         * - Unsubscribe sources (e.g., `unsubscribe via email`)
         *
         * example:
         * www.frontend.epilot.cloud
         */
        export type ConsentSource = string;
        /**
         * The specific type of marketing communication the customer is consenting to
         * or revoking consent for. Common topics include:
         * - `EMAIL_MARKETING` - Marketing emails and newsletters
         * - `SMS_MARKETING` - Marketing SMS/text messages
         * - `PHONE_CALL_MARKETING` - Marketing phone calls
         *
         * Custom topics can be defined based on business requirements.
         *
         * example:
         * EMAIL_MARKETING
         */
        export type ConsentTopic = string;
        /**
         * Standard error response returned when a request fails
         */
        export interface ErrorResponse {
            /**
             * Human-readable error message describing what went wrong
             * example:
             * Validation error: 'identifier' is required
             */
            message: string;
        }
        /**
         * Error returned by the consent definition operations
         */
        export interface HttpError {
            /**
             * example:
             * 400
             */
            status: number;
            /**
             * example:
             * topic cannot be changed after creation
             */
            error: string;
        }
        /**
         * The epilot organization ID that owns this consent record
         * example:
         * 123
         */
        export type OrganizationId = string;
        /**
         * The answer to a published consent event
         */
        export interface PublishedConsentEvent {
            /**
             * The id of the event on the event bus
             */
            eventId?: string;
            consent?: /**
             * A recorded consent event representing a change in customer consent status.
             * Events are immutable once created and form an audit trail of all consent changes.
             *
             */
            ConsentEvent;
            /**
             * How many contacts have the address of the event now. With `0`, the event is recorded but no contact's
             * consent changes. Only for a topic that belongs to a consent definition, and missing when the contacts
             * could not be counted or the event is not applied to contacts (sent with a journey or portal token).
             *
             * example:
             * 1
             */
            contacts_found?: number;
        }
        /**
         * A published definition with the wording of its active version. Holds only what a journey needs to show and store the consent, since journeys are served to anonymous visitors.
         */
        export interface ResolvedConsentDefinition {
            /**
             * example:
             * 5c1f0a46-4fb4-4e0e-9e9f-3b3f2c1d7a10
             */
            id: string;
            name: /**
             * The label customers see. Defaults to the topic, also when created blank. An update cannot make it blank (`400` with `missing_fields`).
             * example:
             * PV newsletter
             */
            ConsentDefinitionName;
            topic: /**
             * What the customer agrees to, for example "PV newsletter". Definitions of the same topic are shown
             * together. It names the contact attribute, so it cannot change after creation: lowercased, with
             * ä/ö/ü/ß written as ae/oe/ue/ss and every other run of characters outside a-z and 0-9 turned into `_`,
             * it may be at most 40 characters long and must keep at least one letter or digit.
             *
             * example:
             * PV newsletter
             */
            ConsentDefinitionTopic;
            channel: /**
             * The channel a consent covers. The list is fixed by epilot.
             * example:
             * email
             */
            ConsentChannel;
            /**
             * The active version's consent text as rich text (HTML), as stored. Environment variables such as `{{env.company_name}}` are left in place for the caller's templating to fill in.
             * example:
             * <p>I agree that {{env.company_name}} may send me the PV newsletter by email.</p>
             */
            legal_text: string;
            /**
             * Whether a consent given in a journey needs to be confirmed by double opt-in
             */
            double_opt_in: boolean;
            /**
             * The contact attribute that holds this consent
             * example:
             * consent_pv_newsletter_email
             */
            attribute: string;
            /**
             * Always `published`, since only published definitions resolve
             */
            status: "published";
            /**
             * The active version, which `name` and `legal_text` come from
             * example:
             * 3
             */
            version: number;
            /**
             * The language `name` and `legal_text` are in
             * example:
             * de
             */
            language: string;
        }
        /**
         * An id that does not resolve. Nothing else about the definition is given.
         */
        export interface UnresolvedConsentDefinition {
            /**
             * example:
             * 5c1f0a46-4fb4-4e0e-9e9f-3b3f2c1d7a10
             */
            id: string;
            /**
             * - `not_found`: no definition with this id in the organization, also when it is in entity-api's trash
             * - `draft`: not published yet
             * - `archived`: taken out of use
             *
             */
            reason: "not_found" | "draft" | "archived";
        }
    }
}
export declare namespace Paths {
    namespace ArchiveConsentDefinition {
        namespace Responses {
            export type $200 = /* A consent the organization collects, for one topic on one channel */ Components.Schemas.ConsentDefinition;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = /* Error returned by the consent definition operations */ Components.Schemas.HttpError;
        }
    }
    namespace CreateConsentDefinition {
        export type RequestBody = Components.Schemas.ConsentDefinitionCreateRequest;
        namespace Responses {
            export type $201 = /* A consent the organization collects, for one topic on one channel */ Components.Schemas.ConsentDefinition;
            export type $400 = /* Error returned by the consent definition operations */ Components.Schemas.ConsentDefinitionNotPublishableError;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = /* Error returned by the consent definition operations */ Components.Schemas.ConsentDefinitionConflictError;
        }
    }
    namespace DeleteConsentDefinition {
        namespace Responses {
            export type $200 = /* A consent the organization collects, for one topic on one channel */ Components.Schemas.ConsentDefinition;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = /* Error returned by the consent definition operations */ Components.Schemas.HttpError;
        }
    }
    namespace GetConsentDefinition {
        namespace Responses {
            export type $200 = /* A consent the organization collects, for one topic on one channel */ Components.Schemas.ConsentDefinition;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace GetConsentDefinitionVersion {
        namespace Responses {
            export type $200 = /* A published wording of a consent definition. Never changed or deleted. */ Components.Schemas.ConsentDefinitionVersion;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace HandleOptInWithToken {
        namespace Parameters {
            export type Lang = string;
            export type Token = string;
        }
        export interface PathParameters {
            token: Parameters.Token;
        }
        export interface QueryParameters {
            lang?: Parameters.Lang;
        }
    }
    namespace HandleOptInWithTokenConfirmation {
        namespace Parameters {
            export type Lang = string;
            export type Token = string;
        }
        export interface PathParameters {
            token: Parameters.Token;
        }
        export interface QueryParameters {
            lang?: Parameters.Lang;
        }
    }
    namespace HandleOptOutWithToken {
        namespace Parameters {
            export type Lang = string;
            export type Token = string;
        }
        export interface PathParameters {
            token: Parameters.Token;
        }
        export interface QueryParameters {
            lang?: Parameters.Lang;
        }
    }
    namespace HandleOptOutWithTokenConfirmation {
        namespace Parameters {
            export type Lang = string;
            export type Token = string;
        }
        export interface PathParameters {
            token: Parameters.Token;
        }
        export interface QueryParameters {
            lang?: Parameters.Lang;
        }
    }
    namespace ListConsentDefinitionVersions {
        namespace Responses {
            export type $200 = Components.Schemas.ConsentDefinitionVersionListResponse;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace ListConsentDefinitions {
        namespace Parameters {
            export type Content = "draft" | "active";
            export type From = number;
            export type IncludeArchived = boolean;
            export type Size = number;
            export type Status = /**
             * - `draft`: editable and deletable, and not usable in journeys yet
             * - `published`: usable in journeys; stays editable, never goes back to `draft` and is never deleted
             * - `archived`: a published definition taken out of use, hidden from lists and pickers by default and
             *   keeps its text until it is unarchived (only its email templates can change); its attribute and
             *   stored consents stay
             *
             * example:
             * draft
             */
            Components.Schemas.ConsentDefinitionStatus;
            export type Topic = string;
        }
        export interface QueryParameters {
            topic?: Parameters.Topic;
            status?: Parameters.Status;
            include_archived?: Parameters.IncludeArchived;
            from?: Parameters.From;
            size?: Parameters.Size;
            content?: Parameters.Content;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ConsentDefinitionListResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace ListConsentEvents {
        namespace Parameters {
            export type From = number;
            export type Identifier = /**
             * Unique identifier for the customer whose consent is being managed.
             * Typically an email address or phone number that matches how the customer
             * is identified in marketing communications.
             *
             * example:
             * exampleuser@epilot.cloud
             */
            Components.Schemas.ConsentIdentifier;
            export type Limit = number;
            export type Topic = /**
             * The specific type of marketing communication the customer is consenting to
             * or revoking consent for. Common topics include:
             * - `EMAIL_MARKETING` - Marketing emails and newsletters
             * - `SMS_MARKETING` - Marketing SMS/text messages
             * - `PHONE_CALL_MARKETING` - Marketing phone calls
             *
             * Custom topics can be defined based on business requirements.
             *
             * example:
             * EMAIL_MARKETING
             */
            Components.Schemas.ConsentTopic;
        }
        export interface PathParameters {
            identifier: Parameters.Identifier;
        }
        export interface QueryParameters {
            topic?: Parameters.Topic;
            limit?: Parameters.Limit;
            from?: Parameters.From;
        }
        namespace Responses {
            export type $200 = /* Paginated list of consent events for a customer */ Components.Schemas.ConsentEventListResponse;
            export type $400 = /* Standard error response returned when a request fails */ Components.Schemas.ErrorResponse;
            export type $401 = /* Standard error response returned when a request fails */ Components.Schemas.ErrorResponse;
            export type $500 = /* Standard error response returned when a request fails */ Components.Schemas.ErrorResponse;
        }
    }
    namespace ListContactConsentChanges {
        namespace Parameters {
            export type Cursor = string;
            export type DefinitionId = string;
            export type Limit = number;
        }
        export interface QueryParameters {
            definition_id?: Parameters.DefinitionId;
            limit?: Parameters.Limit;
            cursor?: Parameters.Cursor;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ConsentChangeListResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $404 = Components.Responses.NotFound;
            export type $502 = /* Error returned by the consent definition operations */ Components.Schemas.HttpError;
        }
    }
    namespace PublishConsentDefinition {
        export type RequestBody = Components.Schemas.ConsentDefinitionPublishRequest;
        namespace Responses {
            export type $200 = /* A consent the organization collects, for one topic on one channel */ Components.Schemas.ConsentDefinition;
            export type $400 = /* Error returned by the consent definition operations */ Components.Schemas.ConsentDefinitionNotPublishableError;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = /* Error returned by the consent definition operations */ Components.Schemas.HttpError;
        }
    }
    namespace PublishConsentEvent {
        export type RequestBody = /* Request body for publishing a new consent event */ Components.Schemas.ConsentEventRequestBody;
        namespace Responses {
            export type $201 = /* The answer to a published consent event */ Components.Schemas.PublishedConsentEvent;
            export type $400 = /* Standard error response returned when a request fails */ Components.Schemas.ErrorResponse;
            export type $401 = /* Standard error response returned when a request fails */ Components.Schemas.ErrorResponse;
            export type $500 = /* Standard error response returned when a request fails */ Components.Schemas.ErrorResponse;
        }
    }
    namespace UnarchiveConsentDefinition {
        namespace Responses {
            export type $200 = /* A consent the organization collects, for one topic on one channel */ Components.Schemas.ConsentDefinition;
            export type $400 = /* Error returned by the consent definition operations */ Components.Schemas.ConsentDefinitionNotPublishableError;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = /* Error returned by the consent definition operations */ Components.Schemas.HttpError;
        }
    }
    namespace UpdateConsentDefinition {
        export type RequestBody = Components.Schemas.ConsentDefinitionUpdateRequest;
        namespace Responses {
            export type $200 = /* A consent the organization collects, for one topic on one channel */ Components.Schemas.ConsentDefinition;
            export type $400 = /* Error returned by the consent definition operations */ Components.Schemas.ConsentDefinitionNotPublishableError;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = /* Error returned by the consent definition operations */ Components.Schemas.HttpError;
        }
    }
    namespace V1ConsentContacts$ContactIdChanges {
        namespace Parameters {
            export type ContactId = string; // uuid
        }
        export interface PathParameters {
            contact_id: Parameters.ContactId /* uuid */;
        }
    }
    namespace V1ConsentDefinitions$DefinitionId {
        namespace Parameters {
            export type DefinitionId = string; // uuid
        }
        export interface PathParameters {
            definition_id: Parameters.DefinitionId /* uuid */;
        }
    }
    namespace V1ConsentDefinitions$DefinitionIdArchive {
        namespace Parameters {
            export type DefinitionId = string; // uuid
        }
        export interface PathParameters {
            definition_id: Parameters.DefinitionId /* uuid */;
        }
    }
    namespace V1ConsentDefinitions$DefinitionIdPublish {
        namespace Parameters {
            export type DefinitionId = string; // uuid
        }
        export interface PathParameters {
            definition_id: Parameters.DefinitionId /* uuid */;
        }
    }
    namespace V1ConsentDefinitions$DefinitionIdUnarchive {
        namespace Parameters {
            export type DefinitionId = string; // uuid
        }
        export interface PathParameters {
            definition_id: Parameters.DefinitionId /* uuid */;
        }
    }
    namespace V1ConsentDefinitions$DefinitionIdVersions {
        namespace Parameters {
            export type DefinitionId = string; // uuid
        }
        export interface PathParameters {
            definition_id: Parameters.DefinitionId /* uuid */;
        }
    }
    namespace V1ConsentDefinitions$DefinitionIdVersions$Version {
        namespace Parameters {
            export type DefinitionId = string; // uuid
            export type Version = number;
        }
        export interface PathParameters {
            definition_id: Parameters.DefinitionId /* uuid */;
            version: Parameters.Version;
        }
    }
}


export interface OperationMethods {
  /**
   * publishConsentEvent - publishConsentEvent
   * 
   * **Deprecated.** Where the consent attribute of the contact has a `definition_id` in the contact schema, write
   * the consent with the Entity API instead: `PATCH /v1/entity/contact/{id}` with the attribute, e.g.
   * `{ "consent_email_marketing": { "status": "declined", "source": "api" } }`. It needs the contact's id, not an
   * address.
   * 
   * For an attribute without a `definition_id`, keep using this endpoint: its value is calculated from the consent
   * events, so a value written with the Entity API is overwritten.
   * 
   * Publishes a consent event (opt-in or opt-out) to the event bus, which appends
   * the event to the immutable consent store. This endpoint is used to record
   * customer consent decisions from various sources such as journeys, portals,
   * or manual entry.
   * 
   * When `meta.double_opt_in: true` is set, a double opt-in email will be sent
   * to the customer to verify their consent. The consent will only be fully
   * activated after the customer clicks the verification link.
   * 
   * **Topics that belong to a consent definition:** where the contact attribute of the topic has a
   * `definition_id`, the event is applied once, to every contact that has the address at that moment. Contacts
   * created later don't get it. `contacts_found` in the answer says how many there are; with `0`, no consent was
   * changed. An opt-out is always applied, an opt-in only while the definition is published. An opt-in is saved
   * as stated (`active`); with `meta.double_opt_in: true` it is saved as `pending`, and the definition's email is
   * sent, if the definition requires double opt-in. Events sent with a journey or portal token are recorded, but
   * change no contact.
   * 
   * **Use Cases:**
   * - Recording consent from journey submissions
   * - Processing opt-out requests from customer service
   * - Syncing consent from external systems
   * 
   */
  'publishConsentEvent'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.PublishConsentEvent.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishConsentEvent.Responses.$201>
  /**
   * listConsentEvents - listConsentEvents
   * 
   * Retrieves the complete consent history for a customer identified by their
   * email address or phone number. Returns all opt-in and opt-out events in
   * chronological order, providing a full audit trail for compliance purposes.
   * 
   * **Use Cases:**
   * - Displaying consent history on contact entity detail pages
   * - Verifying current consent status before sending marketing communications
   * - Generating compliance reports for GDPR audits
   * 
   */
  'listConsentEvents'(
    parameters?: Parameters<Paths.ListConsentEvents.QueryParameters & Paths.ListConsentEvents.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListConsentEvents.Responses.$200>
  /**
   * listConsentDefinitions - listConsentDefinitions
   * 
   * Lists the organization's consent definitions, sorted by topic.
   * 
   * Archived definitions are left out unless `status=archived` or `include_archived=true` asks for them,
   * so pickers only offer definitions that are still in use. An archived definition can still be read by id.
   * 
   * Requires the `consent:definition:view` grant. Not available until the consent definitions release.
   * 
   */
  'listConsentDefinitions'(
    parameters?: Parameters<Paths.ListConsentDefinitions.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListConsentDefinitions.Responses.$200>
  /**
   * createConsentDefinition - createConsentDefinition
   * 
   * Creates a consent definition: one topic on one channel, for example "PV newsletter" by email.
   * 
   * A new definition starts as `draft`. Its contact attribute name is generated from the topic and
   * channel as `consent_<topic>_<channel>` and is unique in the organization: a second definition for
   * the same topic and channel is rejected with `409`. `topic`, `channel` and `attribute` cannot change
   * after creation.
   * 
   * A confirmation or reminder email template that is a marketing template (one that names a consent
   * definition) is rejected with `400` and `code: marketing_template_not_allowed_for_confirmation`: those emails
   * go to contacts who have not confirmed yet.
   * 
   * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
   * 
   */
  'createConsentDefinition'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateConsentDefinition.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateConsentDefinition.Responses.$201>
  /**
   * getConsentDefinition - getConsentDefinition
   * 
   * Reads one consent definition by id. `name` and `legal_text` are the draft being edited; what customers see is the
   * active version (`active_version`), read with `getConsentDefinitionVersion`.
   * 
   * Requires the `consent:definition:view` grant. Not available until the consent definitions release.
   * 
   */
  'getConsentDefinition'(
    parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetConsentDefinition.Responses.$200>
  /**
   * updateConsentDefinition - updateConsentDefinition
   * 
   * Updates a consent definition's name, legal text and double opt-in settings. Only the fields sent
   * are changed; send `null` to clear an email template.
   * 
   * `topic`, `channel`, `attribute` and `status` may be sent with their current value, for clients that
   * send the whole definition back, but changing them is rejected with `400`. The status changes through
   * its own operations (publish, archive, unarchive).
   * 
   * A blank `name` is rejected with `400` and `missing_fields`, for drafts and published definitions alike.
   * 
   * A new `name` or `legal_text` of a published definition is a draft: customers keep seeing the active version
   * until the definition is published again, and `has_unpublished_changes` says so. A draft may be saved
   * incomplete.
   * 
   * The double opt-in settings are not part of a version: on a published definition they take effect at once. A
   * change that leaves it with double opt-in and a confirmation or reminder email template that does not exist
   * is rejected with `400` and `missing_fields`. The templates are looked up on every change, since they can be
   * deleted after publishing.
   * 
   * A confirmation or reminder email template that is a marketing template (one that names a consent
   * definition) is rejected with `400` and `code: marketing_template_not_allowed_for_confirmation`: when the
   * request sets it, and for published definitions with double opt-in on every change.
   * 
   * An archived definition keeps its name, legal text and double opt-in setting until it is unarchived:
   * changing them answers `409`. Only its email templates can be changed, without the publish checks, so a
   * template deleted while it was archived can be replaced before unarchiving. A definition in the trash
   * cannot be changed (`409`).
   * 
   * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
   * 
   */
  'updateConsentDefinition'(
    parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionId.PathParameters> | null,
    data?: Paths.UpdateConsentDefinition.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateConsentDefinition.Responses.$200>
  /**
   * deleteConsentDefinition - deleteConsentDefinition
   * 
   * Deletes a draft consent definition for good. A draft has collected no consents, so nothing is kept:
   * the entity is purged (it does not go to the trash) and its topic and channel can be used again by a new
   * definition. A draft that is already in the trash is purged too.
   * 
   * A definition that has been published is never deleted, since its consents are proof and its contact
   * attribute is referenced elsewhere: deleting a published or archived definition is rejected with `409`.
   * Archive it instead.
   * 
   * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
   * 
   */
  'deleteConsentDefinition'(
    parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteConsentDefinition.Responses.$200>
  /**
   * publishConsentDefinition - publishConsentDefinition
   * 
   * Publishes the definition's current name and legal text as a new version. Customers see it from then on: the
   * next journey that loads shows it, and its name becomes the label of the contact attribute within seconds.
   * Versions are numbered 1, 2, 3, … per definition and never change; the last one published is the active one.
   * 
   * With `from_version`, the wording of that earlier version is published again, as a new version with the next
   * number, and replaces the definition's current name and legal text.
   * 
   * When the wording equals the active version's, no new version is stored and the request answers `200`, so it
   * can be repeated safely. `from_version` with the active version discards the unpublished changes.
   * 
   * A definition is published only when it has a name and a legal text, and, with double opt-in, a
   * confirmation email template that exists and, when one is set, a reminder email template that exists.
   * Otherwise the request is rejected with `400` and `missing_fields`. Neither may be a marketing template (one
   * that names a consent definition): `400` with `code: marketing_template_not_allowed_for_confirmation`.
   * 
   * Publishing is one-way: a published definition never goes back to `draft`. It stays editable through
   * `updateConsentDefinition`.
   * 
   * The first publish also sets up the contact attribute that holds the definition's consents (`attribute`,
   * labelled with the name and channel). This happens in the background within seconds, so the response
   * usually says `attribute_status: setting_up`; read the definition again until it is `ready`. An
   * existing consent attribute of that name that belongs to no definition is adopted. A name taken by an
   * attribute of another type, or by another consent definition, is rejected with `409` before anything
   * changes.
   * 
   * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
   * 
   */
  'publishConsentDefinition'(
    parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdPublish.PathParameters> | null,
    data?: Paths.PublishConsentDefinition.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PublishConsentDefinition.Responses.$200>
  /**
   * listConsentDefinitionVersions - listConsentDefinitionVersions
   * 
   * Lists the published versions of a consent definition, newest first, without their `content`. Empty for a
   * definition that was never published.
   * 
   * Requires the `consent:definition:view` grant. Not available until the consent definitions release.
   * 
   */
  'listConsentDefinitionVersions'(
    parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdVersions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListConsentDefinitionVersions.Responses.$200>
  /**
   * getConsentDefinitionVersion - getConsentDefinitionVersion
   * 
   * Reads one published version of a consent definition with its `content`.
   * 
   * Requires the `consent:definition:view` grant. Not available until the consent definitions release.
   * 
   */
  'getConsentDefinitionVersion'(
    parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdVersions$Version.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetConsentDefinitionVersion.Responses.$200>
  /**
   * archiveConsentDefinition - archiveConsentDefinition
   * 
   * Archives a published consent definition that is no longer in use. It is left out of lists and pickers
   * by default but can still be read by id. Its contact attribute, the consents stored on contacts and the
   * ledger stay as they are. An archived definition keeps its text until it is unarchived; only its email
   * templates can be changed.
   * 
   * Archiving a definition that is already archived changes nothing and answers `200`. A draft cannot be
   * archived (`409`); delete it instead.
   * 
   * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
   * 
   */
  'archiveConsentDefinition'(
    parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdArchive.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ArchiveConsentDefinition.Responses.$200>
  /**
   * unarchiveConsentDefinition - unarchiveConsentDefinition
   * 
   * Brings an archived consent definition back into use: its status becomes `published` again.
   * 
   * It must still be publishable, with the same checks as publishing, since its email templates may have
   * been deleted while it was archived; otherwise the request is rejected with `400` and `missing_fields`, or
   * with `code: marketing_template_not_allowed_for_confirmation` when one has become a marketing template.
   * Its attribute name must also still be its own, as when publishing; otherwise `409`.
   * Unarchiving a published definition changes nothing and answers `200`. A draft cannot be unarchived
   * (`409`). Like publishing, it sets up the contact attribute in the background if it is missing.
   * 
   * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
   * 
   */
  'unarchiveConsentDefinition'(
    parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdUnarchive.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UnarchiveConsentDefinition.Responses.$200>
  /**
   * listContactConsentChanges - listContactConsentChanges
   * 
   * Lists the recorded changes of a contact's consents, newest first: the contact-keyed ledger of consent
   * definitions. consent-api records an entry whenever the answer of a definition consent on the contact
   * changes, whatever made the change (a journey, the Entity API, a CSV import, a 360 user, consent-api
   * itself). Repeating a stored answer records nothing. Entries are append-only.
   * 
   * Consents of today's model (the four built-in attributes of an organization that has not switched) are
   * not recorded here; their history stays in `GET /v1/consent/{identifier}`.
   * 
   * The caller must be allowed to read the contact; otherwise, and for an unknown contact, the answer is
   * `404`. Not available until the consent definitions release.
   * 
   */
  'listContactConsentChanges'(
    parameters?: Parameters<Paths.ListContactConsentChanges.QueryParameters & Paths.V1ConsentContacts$ContactIdChanges.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListContactConsentChanges.Responses.$200>
  /**
   * handleOptInWithToken - handleOptInWithToken
   * 
   * Public endpoint for customers to confirm their opt-in by clicking a
   * verification link sent via email (double opt-in flow). This endpoint
   * validates the token and records a `DOUBLE_OPT_IN` event if valid.
   * 
   * **Flow:**
   * 1. Customer submits a journey/form with marketing consent
   * 2. System sends verification email with opt-in link containing a secure token
   * 3. Customer clicks the link, which calls this endpoint
   * 4. System validates token and records confirmed consent
   * 
   * This endpoint returns an HTML page to provide visual feedback to the customer.
   * 
   * **Consent definitions:** opening a link of a definition consent's double opt-in request (a token of the other
   * format) changes nothing, so a mail scanner or a link preview can't confirm. While the request is open and the
   * consent `pending`, the page names the consent and the address and has one button, a form that POSTs to the
   * same link (`handleOptInWithTokenConfirmation`), which confirms. Once confirmed, the page shows the confirmation
   * without a button. The page is in the org's branding (the confirmation template's design, else the org's
   * default design) and the email's language. A link that doesn't hold, or no longer does (tampered, replaced by a
   * newer email, consent changed since, contact deleted), gets one neutral page with status 404, which tells
   * nothing about the contact. Today's links (UUID tokens) still confirm on opening.
   * 
   */
  'handleOptInWithToken'(
    parameters?: Parameters<Paths.HandleOptInWithToken.QueryParameters & Paths.HandleOptInWithToken.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<any>
  /**
   * handleOptInWithTokenConfirmation - handleOptInWithTokenConfirmation
   * 
   * Public endpoint behind the button on the page of a definition consent's double opt-in link (ER-5882). The
   * customer opens the link (`handleOptInWithToken`), which only shows the page, and presses the button, a plain
   * form that POSTs to the same link. Any body is accepted and ignored.
   * 
   * Sets the consent on the contact to `active` for the address the email went to, with source `double_opt_in`
   * and the request as `source_id`, and closes the request. The consent ledger records the change like any other.
   * Pressing again changes nothing and shows the confirmation while the consent still stands. A link that doesn't
   * hold, or no longer does, gets the same neutral page with status 404 as opening it does. Tokens of today's
   * links (UUIDs) are not looked up here: they get the neutral page too.
   * 
   */
  'handleOptInWithTokenConfirmation'(
    parameters?: Parameters<Paths.HandleOptInWithTokenConfirmation.QueryParameters & Paths.HandleOptInWithTokenConfirmation.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<any>
  /**
   * handleOptOutWithToken - handleOptOutWithToken
   * 
   * Public endpoint that displays the opt-out confirmation page when a customer
   * clicks an unsubscribe link in an email. The page allows the customer to
   * confirm their decision to opt-out.
   * 
   * The GET method displays the confirmation page without processing the opt-out.
   * The actual opt-out is processed when the customer submits the form (POST).
   * 
   * **Flow:**
   * 1. Customer clicks unsubscribe link in marketing email
   * 2. GET request displays confirmation page asking "Are you sure?"
   * 3. Customer clicks "Unsubscribe" button
   * 4. POST request processes the opt-out and shows success message
   * 
   * For a consent unsubscribe link (token claim `v: 2`, ER-5684), the page names the consent and its button POSTs
   * to the same link; when the consent is already `declined`, the page says so instead.
   * 
   */
  'handleOptOutWithToken'(
    parameters?: Parameters<Paths.HandleOptOutWithToken.QueryParameters & Paths.HandleOptOutWithToken.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<any>
  /**
   * handleOptOutWithTokenConfirmation - handleOptOutWithTokenConfirmation
   * 
   * Public endpoint for customers to confirm their opt-out request. This is
   * typically called when a customer submits an unsubscribe confirmation form.
   * 
   * The POST method is used when the opt-out requires explicit confirmation
   * (e.g., clicking an "Unsubscribe" button on a confirmation page) to prevent
   * accidental unsubscribes from email preview features.
   * 
   * Records an `OPT_OUT` event for the customer and topic specified in the token.
   * 
   * **Consent unsubscribe link (ER-5684):** a token with the claim `v: 2` comes from an email that a marketing
   * campaign sent under an email consent definition, and names the contact and the definition. Confirming it sets
   * only that consent on the contact to `declined` (source `unsubscribe`, `source_id` the campaign) and records no
   * `OPT_OUT` event; the address keeps its other consents. Already `declined`: nothing is written. Any body is
   * accepted, so the button's form and a mail client's one-click `List-Unsubscribe=One-Click` both confirm.
   * The page is in the token's language, else `lang`, else German.
   * 
   */
  'handleOptOutWithTokenConfirmation'(
    parameters?: Parameters<Paths.HandleOptOutWithTokenConfirmation.QueryParameters & Paths.HandleOptOutWithTokenConfirmation.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<any>
}

export interface PathsDictionary {
  ['/v1/consent/publish']: {
    /**
     * publishConsentEvent - publishConsentEvent
     * 
     * **Deprecated.** Where the consent attribute of the contact has a `definition_id` in the contact schema, write
     * the consent with the Entity API instead: `PATCH /v1/entity/contact/{id}` with the attribute, e.g.
     * `{ "consent_email_marketing": { "status": "declined", "source": "api" } }`. It needs the contact's id, not an
     * address.
     * 
     * For an attribute without a `definition_id`, keep using this endpoint: its value is calculated from the consent
     * events, so a value written with the Entity API is overwritten.
     * 
     * Publishes a consent event (opt-in or opt-out) to the event bus, which appends
     * the event to the immutable consent store. This endpoint is used to record
     * customer consent decisions from various sources such as journeys, portals,
     * or manual entry.
     * 
     * When `meta.double_opt_in: true` is set, a double opt-in email will be sent
     * to the customer to verify their consent. The consent will only be fully
     * activated after the customer clicks the verification link.
     * 
     * **Topics that belong to a consent definition:** where the contact attribute of the topic has a
     * `definition_id`, the event is applied once, to every contact that has the address at that moment. Contacts
     * created later don't get it. `contacts_found` in the answer says how many there are; with `0`, no consent was
     * changed. An opt-out is always applied, an opt-in only while the definition is published. An opt-in is saved
     * as stated (`active`); with `meta.double_opt_in: true` it is saved as `pending`, and the definition's email is
     * sent, if the definition requires double opt-in. Events sent with a journey or portal token are recorded, but
     * change no contact.
     * 
     * **Use Cases:**
     * - Recording consent from journey submissions
     * - Processing opt-out requests from customer service
     * - Syncing consent from external systems
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.PublishConsentEvent.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishConsentEvent.Responses.$201>
  }
  ['/v1/consent/{identifier}']: {
    /**
     * listConsentEvents - listConsentEvents
     * 
     * Retrieves the complete consent history for a customer identified by their
     * email address or phone number. Returns all opt-in and opt-out events in
     * chronological order, providing a full audit trail for compliance purposes.
     * 
     * **Use Cases:**
     * - Displaying consent history on contact entity detail pages
     * - Verifying current consent status before sending marketing communications
     * - Generating compliance reports for GDPR audits
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListConsentEvents.QueryParameters & Paths.ListConsentEvents.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListConsentEvents.Responses.$200>
  }
  ['/v1/consent/definitions']: {
    /**
     * createConsentDefinition - createConsentDefinition
     * 
     * Creates a consent definition: one topic on one channel, for example "PV newsletter" by email.
     * 
     * A new definition starts as `draft`. Its contact attribute name is generated from the topic and
     * channel as `consent_<topic>_<channel>` and is unique in the organization: a second definition for
     * the same topic and channel is rejected with `409`. `topic`, `channel` and `attribute` cannot change
     * after creation.
     * 
     * A confirmation or reminder email template that is a marketing template (one that names a consent
     * definition) is rejected with `400` and `code: marketing_template_not_allowed_for_confirmation`: those emails
     * go to contacts who have not confirmed yet.
     * 
     * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateConsentDefinition.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateConsentDefinition.Responses.$201>
    /**
     * listConsentDefinitions - listConsentDefinitions
     * 
     * Lists the organization's consent definitions, sorted by topic.
     * 
     * Archived definitions are left out unless `status=archived` or `include_archived=true` asks for them,
     * so pickers only offer definitions that are still in use. An archived definition can still be read by id.
     * 
     * Requires the `consent:definition:view` grant. Not available until the consent definitions release.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListConsentDefinitions.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListConsentDefinitions.Responses.$200>
  }
  ['/v1/consent/definitions/{definition_id}']: {
    /**
     * getConsentDefinition - getConsentDefinition
     * 
     * Reads one consent definition by id. `name` and `legal_text` are the draft being edited; what customers see is the
     * active version (`active_version`), read with `getConsentDefinitionVersion`.
     * 
     * Requires the `consent:definition:view` grant. Not available until the consent definitions release.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetConsentDefinition.Responses.$200>
    /**
     * updateConsentDefinition - updateConsentDefinition
     * 
     * Updates a consent definition's name, legal text and double opt-in settings. Only the fields sent
     * are changed; send `null` to clear an email template.
     * 
     * `topic`, `channel`, `attribute` and `status` may be sent with their current value, for clients that
     * send the whole definition back, but changing them is rejected with `400`. The status changes through
     * its own operations (publish, archive, unarchive).
     * 
     * A blank `name` is rejected with `400` and `missing_fields`, for drafts and published definitions alike.
     * 
     * A new `name` or `legal_text` of a published definition is a draft: customers keep seeing the active version
     * until the definition is published again, and `has_unpublished_changes` says so. A draft may be saved
     * incomplete.
     * 
     * The double opt-in settings are not part of a version: on a published definition they take effect at once. A
     * change that leaves it with double opt-in and a confirmation or reminder email template that does not exist
     * is rejected with `400` and `missing_fields`. The templates are looked up on every change, since they can be
     * deleted after publishing.
     * 
     * A confirmation or reminder email template that is a marketing template (one that names a consent
     * definition) is rejected with `400` and `code: marketing_template_not_allowed_for_confirmation`: when the
     * request sets it, and for published definitions with double opt-in on every change.
     * 
     * An archived definition keeps its name, legal text and double opt-in setting until it is unarchived:
     * changing them answers `409`. Only its email templates can be changed, without the publish checks, so a
     * template deleted while it was archived can be replaced before unarchiving. A definition in the trash
     * cannot be changed (`409`).
     * 
     * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
     * 
     */
    'patch'(
      parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionId.PathParameters> | null,
      data?: Paths.UpdateConsentDefinition.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateConsentDefinition.Responses.$200>
    /**
     * deleteConsentDefinition - deleteConsentDefinition
     * 
     * Deletes a draft consent definition for good. A draft has collected no consents, so nothing is kept:
     * the entity is purged (it does not go to the trash) and its topic and channel can be used again by a new
     * definition. A draft that is already in the trash is purged too.
     * 
     * A definition that has been published is never deleted, since its consents are proof and its contact
     * attribute is referenced elsewhere: deleting a published or archived definition is rejected with `409`.
     * Archive it instead.
     * 
     * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteConsentDefinition.Responses.$200>
  }
  ['/v1/consent/definitions/{definition_id}/publish']: {
    /**
     * publishConsentDefinition - publishConsentDefinition
     * 
     * Publishes the definition's current name and legal text as a new version. Customers see it from then on: the
     * next journey that loads shows it, and its name becomes the label of the contact attribute within seconds.
     * Versions are numbered 1, 2, 3, … per definition and never change; the last one published is the active one.
     * 
     * With `from_version`, the wording of that earlier version is published again, as a new version with the next
     * number, and replaces the definition's current name and legal text.
     * 
     * When the wording equals the active version's, no new version is stored and the request answers `200`, so it
     * can be repeated safely. `from_version` with the active version discards the unpublished changes.
     * 
     * A definition is published only when it has a name and a legal text, and, with double opt-in, a
     * confirmation email template that exists and, when one is set, a reminder email template that exists.
     * Otherwise the request is rejected with `400` and `missing_fields`. Neither may be a marketing template (one
     * that names a consent definition): `400` with `code: marketing_template_not_allowed_for_confirmation`.
     * 
     * Publishing is one-way: a published definition never goes back to `draft`. It stays editable through
     * `updateConsentDefinition`.
     * 
     * The first publish also sets up the contact attribute that holds the definition's consents (`attribute`,
     * labelled with the name and channel). This happens in the background within seconds, so the response
     * usually says `attribute_status: setting_up`; read the definition again until it is `ready`. An
     * existing consent attribute of that name that belongs to no definition is adopted. A name taken by an
     * attribute of another type, or by another consent definition, is rejected with `409` before anything
     * changes.
     * 
     * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdPublish.PathParameters> | null,
      data?: Paths.PublishConsentDefinition.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PublishConsentDefinition.Responses.$200>
  }
  ['/v1/consent/definitions/{definition_id}/versions']: {
    /**
     * listConsentDefinitionVersions - listConsentDefinitionVersions
     * 
     * Lists the published versions of a consent definition, newest first, without their `content`. Empty for a
     * definition that was never published.
     * 
     * Requires the `consent:definition:view` grant. Not available until the consent definitions release.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdVersions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListConsentDefinitionVersions.Responses.$200>
  }
  ['/v1/consent/definitions/{definition_id}/versions/{version}']: {
    /**
     * getConsentDefinitionVersion - getConsentDefinitionVersion
     * 
     * Reads one published version of a consent definition with its `content`.
     * 
     * Requires the `consent:definition:view` grant. Not available until the consent definitions release.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdVersions$Version.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetConsentDefinitionVersion.Responses.$200>
  }
  ['/v1/consent/definitions/{definition_id}/archive']: {
    /**
     * archiveConsentDefinition - archiveConsentDefinition
     * 
     * Archives a published consent definition that is no longer in use. It is left out of lists and pickers
     * by default but can still be read by id. Its contact attribute, the consents stored on contacts and the
     * ledger stay as they are. An archived definition keeps its text until it is unarchived; only its email
     * templates can be changed.
     * 
     * Archiving a definition that is already archived changes nothing and answers `200`. A draft cannot be
     * archived (`409`); delete it instead.
     * 
     * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdArchive.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ArchiveConsentDefinition.Responses.$200>
  }
  ['/v1/consent/definitions/{definition_id}/unarchive']: {
    /**
     * unarchiveConsentDefinition - unarchiveConsentDefinition
     * 
     * Brings an archived consent definition back into use: its status becomes `published` again.
     * 
     * It must still be publishable, with the same checks as publishing, since its email templates may have
     * been deleted while it was archived; otherwise the request is rejected with `400` and `missing_fields`, or
     * with `code: marketing_template_not_allowed_for_confirmation` when one has become a marketing template.
     * Its attribute name must also still be its own, as when publishing; otherwise `409`.
     * Unarchiving a published definition changes nothing and answers `200`. A draft cannot be unarchived
     * (`409`). Like publishing, it sets up the contact attribute in the background if it is missing.
     * 
     * Requires the `consent:definition:edit` grant. Not available until the consent definitions release.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.V1ConsentDefinitions$DefinitionIdUnarchive.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UnarchiveConsentDefinition.Responses.$200>
  }
  ['/v1/consent/contacts/{contact_id}/changes']: {
    /**
     * listContactConsentChanges - listContactConsentChanges
     * 
     * Lists the recorded changes of a contact's consents, newest first: the contact-keyed ledger of consent
     * definitions. consent-api records an entry whenever the answer of a definition consent on the contact
     * changes, whatever made the change (a journey, the Entity API, a CSV import, a 360 user, consent-api
     * itself). Repeating a stored answer records nothing. Entries are append-only.
     * 
     * Consents of today's model (the four built-in attributes of an organization that has not switched) are
     * not recorded here; their history stays in `GET /v1/consent/{identifier}`.
     * 
     * The caller must be allowed to read the contact; otherwise, and for an unknown contact, the answer is
     * `404`. Not available until the consent definitions release.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListContactConsentChanges.QueryParameters & Paths.V1ConsentContacts$ContactIdChanges.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListContactConsentChanges.Responses.$200>
  }
  ['/v1/opt-in/{token}']: {
    /**
     * handleOptInWithToken - handleOptInWithToken
     * 
     * Public endpoint for customers to confirm their opt-in by clicking a
     * verification link sent via email (double opt-in flow). This endpoint
     * validates the token and records a `DOUBLE_OPT_IN` event if valid.
     * 
     * **Flow:**
     * 1. Customer submits a journey/form with marketing consent
     * 2. System sends verification email with opt-in link containing a secure token
     * 3. Customer clicks the link, which calls this endpoint
     * 4. System validates token and records confirmed consent
     * 
     * This endpoint returns an HTML page to provide visual feedback to the customer.
     * 
     * **Consent definitions:** opening a link of a definition consent's double opt-in request (a token of the other
     * format) changes nothing, so a mail scanner or a link preview can't confirm. While the request is open and the
     * consent `pending`, the page names the consent and the address and has one button, a form that POSTs to the
     * same link (`handleOptInWithTokenConfirmation`), which confirms. Once confirmed, the page shows the confirmation
     * without a button. The page is in the org's branding (the confirmation template's design, else the org's
     * default design) and the email's language. A link that doesn't hold, or no longer does (tampered, replaced by a
     * newer email, consent changed since, contact deleted), gets one neutral page with status 404, which tells
     * nothing about the contact. Today's links (UUID tokens) still confirm on opening.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.HandleOptInWithToken.QueryParameters & Paths.HandleOptInWithToken.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<any>
    /**
     * handleOptInWithTokenConfirmation - handleOptInWithTokenConfirmation
     * 
     * Public endpoint behind the button on the page of a definition consent's double opt-in link (ER-5882). The
     * customer opens the link (`handleOptInWithToken`), which only shows the page, and presses the button, a plain
     * form that POSTs to the same link. Any body is accepted and ignored.
     * 
     * Sets the consent on the contact to `active` for the address the email went to, with source `double_opt_in`
     * and the request as `source_id`, and closes the request. The consent ledger records the change like any other.
     * Pressing again changes nothing and shows the confirmation while the consent still stands. A link that doesn't
     * hold, or no longer does, gets the same neutral page with status 404 as opening it does. Tokens of today's
     * links (UUIDs) are not looked up here: they get the neutral page too.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.HandleOptInWithTokenConfirmation.QueryParameters & Paths.HandleOptInWithTokenConfirmation.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<any>
  }
  ['/v1/opt-out/{token}']: {
    /**
     * handleOptOutWithTokenConfirmation - handleOptOutWithTokenConfirmation
     * 
     * Public endpoint for customers to confirm their opt-out request. This is
     * typically called when a customer submits an unsubscribe confirmation form.
     * 
     * The POST method is used when the opt-out requires explicit confirmation
     * (e.g., clicking an "Unsubscribe" button on a confirmation page) to prevent
     * accidental unsubscribes from email preview features.
     * 
     * Records an `OPT_OUT` event for the customer and topic specified in the token.
     * 
     * **Consent unsubscribe link (ER-5684):** a token with the claim `v: 2` comes from an email that a marketing
     * campaign sent under an email consent definition, and names the contact and the definition. Confirming it sets
     * only that consent on the contact to `declined` (source `unsubscribe`, `source_id` the campaign) and records no
     * `OPT_OUT` event; the address keeps its other consents. Already `declined`: nothing is written. Any body is
     * accepted, so the button's form and a mail client's one-click `List-Unsubscribe=One-Click` both confirm.
     * The page is in the token's language, else `lang`, else German.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.HandleOptOutWithTokenConfirmation.QueryParameters & Paths.HandleOptOutWithTokenConfirmation.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<any>
    /**
     * handleOptOutWithToken - handleOptOutWithToken
     * 
     * Public endpoint that displays the opt-out confirmation page when a customer
     * clicks an unsubscribe link in an email. The page allows the customer to
     * confirm their decision to opt-out.
     * 
     * The GET method displays the confirmation page without processing the opt-out.
     * The actual opt-out is processed when the customer submits the form (POST).
     * 
     * **Flow:**
     * 1. Customer clicks unsubscribe link in marketing email
     * 2. GET request displays confirmation page asking "Are you sure?"
     * 3. Customer clicks "Unsubscribe" button
     * 4. POST request processes the opt-out and shows success message
     * 
     * For a consent unsubscribe link (token claim `v: 2`, ER-5684), the page names the consent and its button POSTs
     * to the same link; when the consent is already `declined`, the page says so instead.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.HandleOptOutWithToken.QueryParameters & Paths.HandleOptOutWithToken.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<any>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type ConsentChange = Components.Schemas.ConsentChange;
export type ConsentChangeListResponse = Components.Schemas.ConsentChangeListResponse;
export type ConsentChangeStatus = Components.Schemas.ConsentChangeStatus;
export type ConsentChannel = Components.Schemas.ConsentChannel;
export type ConsentDefinition = Components.Schemas.ConsentDefinition;
export type ConsentDefinitionAttributeStatus = Components.Schemas.ConsentDefinitionAttributeStatus;
export type ConsentDefinitionConflictError = Components.Schemas.ConsentDefinitionConflictError;
export type ConsentDefinitionCreateRequest = Components.Schemas.ConsentDefinitionCreateRequest;
export type ConsentDefinitionEmailTemplateId = Components.Schemas.ConsentDefinitionEmailTemplateId;
export type ConsentDefinitionLegalText = Components.Schemas.ConsentDefinitionLegalText;
export type ConsentDefinitionListResponse = Components.Schemas.ConsentDefinitionListResponse;
export type ConsentDefinitionName = Components.Schemas.ConsentDefinitionName;
export type ConsentDefinitionNotPublishableError = Components.Schemas.ConsentDefinitionNotPublishableError;
export type ConsentDefinitionPublishRequest = Components.Schemas.ConsentDefinitionPublishRequest;
export type ConsentDefinitionResolveEvent = Components.Schemas.ConsentDefinitionResolveEvent;
export type ConsentDefinitionResolveResponse = Components.Schemas.ConsentDefinitionResolveResponse;
export type ConsentDefinitionResolveResult = Components.Schemas.ConsentDefinitionResolveResult;
export type ConsentDefinitionStatus = Components.Schemas.ConsentDefinitionStatus;
export type ConsentDefinitionTopic = Components.Schemas.ConsentDefinitionTopic;
export type ConsentDefinitionUpdateRequest = Components.Schemas.ConsentDefinitionUpdateRequest;
export type ConsentDefinitionVersion = Components.Schemas.ConsentDefinitionVersion;
export type ConsentDefinitionVersionContent = Components.Schemas.ConsentDefinitionVersionContent;
export type ConsentDefinitionVersionListResponse = Components.Schemas.ConsentDefinitionVersionListResponse;
export type ConsentDefinitionWording = Components.Schemas.ConsentDefinitionWording;
export type ConsentEvent = Components.Schemas.ConsentEvent;
export type ConsentEventListResponse = Components.Schemas.ConsentEventListResponse;
export type ConsentEventRequestBody = Components.Schemas.ConsentEventRequestBody;
export type ConsentIdentifier = Components.Schemas.ConsentIdentifier;
export type ConsentMeta = Components.Schemas.ConsentMeta;
export type ConsentSource = Components.Schemas.ConsentSource;
export type ConsentTopic = Components.Schemas.ConsentTopic;
export type ErrorResponse = Components.Schemas.ErrorResponse;
export type HttpError = Components.Schemas.HttpError;
export type OrganizationId = Components.Schemas.OrganizationId;
export type PublishedConsentEvent = Components.Schemas.PublishedConsentEvent;
export type ResolvedConsentDefinition = Components.Schemas.ResolvedConsentDefinition;
export type UnresolvedConsentDefinition = Components.Schemas.UnresolvedConsentDefinition;
