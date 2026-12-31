/* Auto-copied from message-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Responses {
        export type BadRequest = Schemas.ErrorResponse;
        export type Conflict = Schemas.ErrorResponse;
        export type Forbidden = Schemas.ErrorResponse;
        export type InternalServerError = Schemas.ErrorResponse;
        export type NotFound = Schemas.ErrorResponse;
    }
    namespace Schemas {
        export interface Address {
            /**
             * Email address alias
             * example:
             * epilot
             */
            name?: string;
            /**
             * Email address
             * example:
             * messaging@epilot.cloud
             */
            address: string;
            /**
             * Type of the email, Internal (360 Agents), Partners, External users(Customers)
             *
             */
            email_type?: "INTERNAL" | "EXTERNAL" | "PARTNER";
            /**
             * Sent message status regarding to this recipient.            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
             * `skipped_no_consent`: not sent to this recipient, because the email is from a marketing template and
             * the recipient's contact has not given its consent (or the address belongs to no contact), or the
             * address is on the org's suppression list (`send_error.reason` tells which).
             *
             */
            send_status?: "SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent";
            /**
             * Information about reject, complaint or bounce event. Only available if `send_status` is REJECT, COMPLAINT, BOUNCE or ERROR.            JSON object is defined by AWS SES. Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notification-contents.html>
             * For `skipped_no_consent` it is `{ reason, consent_definition_id, contact_ids?, overridable }`, with
             * `reason` one of `no_contact`, `consent_pending`, `consent_declined`, `consent_unknown`,
             * `consent_definition_unavailable`, `too_many_contacts`, `search_incomplete`, `several_contacts`,
             * `suppressed_hard_bounce`, `suppressed_complaint` (the address is on the org's suppression list after a
             * permanent bounce or a complaint). `overridable` is true for `consent_pending` and `consent_unknown`: a
             * manual send with `marketing_consent_confirmed` would send to the recipient.
             *
             */
            send_error?: {
                [key: string]: any;
            };
        }
        export interface AssigneeWorkload {
            /**
             * The user id.
             * example:
             * 11000902
             */
            user_id: string;
            /**
             * Number of open threads assigned directly to the user.
             * example:
             * 2
             */
            open_threads: number;
        }
        export interface AssigneeWorkloadParams {
            /**
             * User ids to compute the open-thread workload for. At most 100 per request; larger requests are rejected with 422.
             * example:
             * [
             *   "11000902",
             *   "11001053"
             * ]
             */
            user_ids: [
                string,
                ...string[]
            ];
        }
        export interface AssigneeWorkloadResults {
            /**
             * Open-thread workload per requested user id, in request order.
             */
            workloads: AssigneeWorkload[];
        }
        /**
         * Message attachments
         */
        export interface AttachmentsRelation {
            /**
             * It's normal entity relation with some additional properties for sending message attachment.
             */
            $relation?: File[];
        }
        export interface BaseEntity {
            /**
             * Entity ID
             * example:
             * 3fa85f64-5717-4562-b3fc-2c963f66afa6
             */
            _id: string;
            /**
             * Entity title
             */
            _title: string;
            /**
             * Organization ID the entity belongs to
             * example:
             * 206801
             */
            _org: string;
            /**
             * URL-friendly identifier for the entity schema
             * example:
             * message
             */
            _schema: string;
            /**
             * Entity tags
             * example:
             * [
             *   "pricing",
             *   "INBOX"
             * ]
             */
            _tags?: string[];
            /**
             * Created date
             * example:
             * 2021-02-09T12:41:43.662Z
             */
            _created_at: string; // date-time
            /**
             * Updated date
             * example:
             * 2021-02-10T09:14:31.990Z
             */
            _updated_at: string; // date-time
        }
        export interface BulkActionsPayload {
            /**
             * Array of threads you wish to perform bulk actions on
             * example:
             * [
             *   "6b299eda-4018-4554-8965-c4b5598e6531"
             * ]
             */
            ids: string[];
        }
        export interface BulkActionsPayloadWithScopes {
            /**
             * Array of threads you wish to perform bulk actions on
             * example:
             * [
             *   "6b299eda-4018-4554-8965-c4b5598e6531"
             * ]
             */
            ids: string[];
            /**
             * Assignable IDs to assign the threads to
             */
            assign_to?: string[];
            /**
             * Inbox ID to move the threads to
             * example:
             * 3f34ce73-089c-4d45-a5ee-c161234e41c3
             */
            inbox_id?: string;
            /**
             * The scopes to be used when marking an item as read or unread. The read status will be synced for all provided scopes.
             * example:
             * [
             *   "organization",
             *   "user"
             * ]
             */
            scopes?: /* Who is marking an item as read or unread. */ ReadingScope[];
        }
        export interface BulkActionsResponse {
            /**
             * Number of threads the action was applied to
             * example:
             * 2
             */
            success: number;
            /**
             * Number of threads the action failed for. Only present when at least one thread failed.
             * example:
             * 1
             */
            failed?: number;
            /**
             * Ids of the threads the action failed for. Only present when at least one thread failed.
             * example:
             * [
             *   "6b299eda-4018-4554-8965-c4b5598e6531"
             * ]
             */
            failedIds?: string[];
            /**
             * Why each thread failed, one entry per id in `failedIds`. Only present when at least one thread failed.
             */
            failures?: {
                /**
                 * example:
                 * 6b299eda-4018-4554-8965-c4b5598e6531
                 */
                id: string;
                /**
                 * example:
                 * Thread 6b299eda-4018-4554-8965-c4b5598e6531 was changed at the same time
                 */
                message: string;
                /**
                 * HTTP status of the failure, when there is one
                 * example:
                 * 409
                 */
                status?: number;
            }[];
            /**
             * Per-thread outcomes (settled promises) or a message, for debugging. Only present when at least one thread failed.
             */
            error?: any;
        }
        export interface ConsentCheckRecipient {
            /**
             * Email address of the recipient
             * example:
             * anna@example.com
             */
            address: string;
            /**
             * The contact the email is for (the send's context contact). Its own consent decides the address unless
             * another contact there declined, and it counts even when it is not searchable yet (e.g. created moments
             * ago). Added to the contacts found at the address; it never replaces them.
             *
             */
            contact_id?: string;
        }
        export interface ConsentCheckRequest {
            /**
             * The email template of the send. Exactly one of `template_id` and `consent_definition_id`.
             * example:
             * 3fa85f64-5717-4562-b3fc-2c963f66afa6
             */
            template_id?: string;
            /**
             * The consent definition to check directly. Exactly one of `template_id` and `consent_definition_id`.
             * example:
             * 7c9e6679-7425-40de-944b-e07fc1f90ae7
             */
            consent_definition_id?: string;
            /**
             * 1 to 100 recipients
             */
            recipients: ConsentCheckRecipient[];
            single_email?: /**
             * Set it when the recipients get one email together, as from the composer. An email to several contacts then
             * reads `several_contacts` for every recipient, as the send decides it. So do the remaining recipients when the
             * contact whose unsubscribe link the email carries (the main entity, or the only contact in To) will not get it.
             * Leave it out when each recipient gets an email of its own (a bulk send).
             *
             */
            ConsentCheckSingleEmail;
        }
        export interface ConsentCheckResponse {
            /**
             * False when the consent is not checked (template names no consent, partial or system template, template
             * gone): every recipient is then sendable.
             *
             */
            marketing: boolean;
            /**
             * The consent definition checked; null when `marketing` is false.
             */
            consent_definition_id: string | null;
            /**
             * One per requested recipient, in request order (duplicates included)
             */
            results: ConsentCheckResult[];
        }
        export interface ConsentCheckResult {
            /**
             * The address as requested
             */
            address: string;
            sendable: boolean;
            /**
             * True when the recipient is not sendable only for `consent_pending` or `consent_unknown`: a manual send by
             * a signed-in user with `marketing_consent_confirmed: true` sends to it. False when it is sendable, and for
             * every other reason: an opted-out contact (`consent_declined`) or an address of no contact (`no_contact`)
             * needs the consent recorded on the contact first.
             *
             */
            overridable: boolean;
            /**
             * Why the recipient is not sendable; null when it is. The values the send stores in a skipped recipient's
             * `send_error.reason`, plus `lookup_failed`. More values may be added.
             * - `suppressed_hard_bounce`, `suppressed_complaint`: the address is on the suppression list
             * - `consent_declined`: a contact at the address declined
             * - `consent_pending`, `consent_unknown`: the given contact's own status, or, without one at the address,
             *   the strongest status among the contacts there (none is active)
             * - `no_contact`: no contact has the address
             * - `several_contacts`: one email (`single_email`) whose To addresses belong to different contacts, and
             *   for none of them in particular, or whose main contact will not get it: its one unsubscribe link could
             *   not work for each recipient
             * - `too_many_contacts`: more than 20 contacts have the address
             * - `search_incomplete`: the contact search had too many near matches to rule a contact out
             * - `consent_definition_unavailable`: the consent definition is deleted or has no usable attribute
             * - `lookup_failed`: a lookup for this recipient failed; not decided
             *
             * example:
             * consent_declined
             */
            reason: string | null;
            /**
             * The contacts at the address the decision was made on (for too_many_contacts, the first 20)
             */
            contact_ids: string[];
        }
        /**
         * Set it when the recipients get one email together, as from the composer. An email to several contacts then
         * reads `several_contacts` for every recipient, as the send decides it. So do the remaining recipients when the
         * contact whose unsubscribe link the email carries (the main entity, or the only contact in To) will not get it.
         * Leave it out when each recipient gets an email of its own (a bulk send).
         *
         */
        export interface ConsentCheckSingleEmail {
            /**
             * The To addresses of the email, each also in `recipients`
             */
            to: string[];
            /**
             * The email's main entity. When it is a contact at one of the To addresses, the email is for it.
             */
            main_entity_id?: string;
        }
        export interface ErrorResponse {
            /**
             * Error message
             * example:
             * Thread not found
             */
            error?: string;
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
        export interface File {
            /**
             * File entity ID
             * example:
             * f820ce3b-07b0-45ae-bcc6-babb2f53f79f
             */
            entity_id: string;
            /**
             * File name
             * example:
             * Produktinformationen_epilot360_Double_Opt_in.pdf
             */
            filename?: string;
            /**
             * To indicate this file relation is message attachment. If false then this file will not be sent and simply kept as a file relation.
             */
            is_message_attachment?: boolean;
            /**
             * To indicate this file relation may be signature attachment. If true then this file will be sent as signature attachment and not related to any entity.
             */
            may_be_signature_attachment?: boolean;
            /**
             * Content ID (for inline)
             * example:
             * fb222496-a1a5-4639-94f2-07b5e35e4068
             */
            cid?: string;
            /**
             * If true then this attachment should not be offered for download (at least not in the main attachments list).            The usecase is CID embedded image (aka inline image).
             *
             */
            inline?: boolean;
            /**
             * If true then this attachment is sent via link. The link have to be inserted to email body by API caller.            In this case, service doesn't process this attachment.
             *
             */
            send_as_link?: boolean;
            /**
             * If false, this file relation is kept on the message (e.g. for CID/inline rendering) but is NOT propagated to the entity the email is sent from. Used for inline images such as logos, signatures and social icons. Defaults to true.
             *
             */
            save_to_entity?: boolean;
        }
        export interface LinkSuggestion {
            /**
             * Stable id of the suggestion (identifier + candidate set), shared across a thread's messages
             */
            id: string;
            /**
             * The identifier found in the message, as written there
             */
            identifier: string;
            /**
             * Where the identifier was found: "subject", "text" (the email body, or a reply's new part above the quoted earlier mail) or "quoted" (only in the earlier mail quoted below a reply); for an email address shared by several records, the address field: "from", "to", "cc" or "bcc"
             */
            found_in?: string;
            /**
             * Why it was suggested instead of linked. ambiguous (also when absent): the identifier matched several records. other_record: it matched one record, but the thread is already linked to a different record of that type (e.g. another opportunity). quoted_only: it matched one record (an opportunity, order, contract, request, ticket or lead), but only in the earlier mail quoted below the reply.
             */
            reason?: "ambiguous" | "other_record" | "quoted_only";
            /**
             * pending while any candidate is pending; once all are resolved, accepted if any candidate was linked, otherwise dismissed
             */
            status: "pending" | "accepted" | "dismissed";
            candidates: LinkSuggestionCandidate[];
            /**
             * Candidates that were linked from this suggestion
             */
            accepted_entity_ids?: string[];
            resolved_by?: TimelineActor;
            resolved_at?: string; // date-time
            created_at?: string; // date-time
        }
        export interface LinkSuggestionCandidate {
            entity_id: string;
            /**
             * Entity schema slug, e.g. "contract"
             */
            schema: string;
            /**
             * The identifier attribute that matched, e.g. "contract_number", or "email" for an email address
             */
            attribute?: string;
            /**
             * The stored value that matched
             */
            attribute_value?: string;
            /**
             * Entity title when the suggestion was recorded
             */
            title?: string;
            /**
             * Resolution of this candidate. Absent on suggestions recorded before candidates were resolved individually.
             */
            status?: "pending" | "linked" | "dismissed";
            resolved_by?: TimelineActor;
            resolved_at?: string; // date-time
        }
        /**
         * A draft send of a marketing template refused because no recipient may receive it.
         */
        export interface MarketingConsentRefusal {
            /**
             * example:
             * 422
             */
            status: number;
            /**
             * example:
             * Not sent: no recipient has the consent this marketing template requires. The email was kept as a draft.
             */
            error: string;
            /**
             * Set when at least one skipped recipient is `overridable`: sending again with
             * `marketing_consent_confirmed: true` sends to those recipients. Absent otherwise.
             *
             */
            code?: "marketing_consent_missing";
            /**
             * Each skipped recipient once, in the order to, cc, bcc
             */
            skipped_recipients: SkippedRecipient[];
        }
        export interface Message {
            /**
             * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
             * example:
             * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
             */
            message_id?: string;
            /**
             * User ID of user sends the message.
             * example:
             * 206801
             */
            sender?: string;
            /**
             * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
             *
             */
            sent_by?: "ai_agent" | "visitor" | "agent" | "system";
            /**
             * User ID of the user who last updated (edited) the message. Set for drafts on each save.
             * example:
             * 206801
             */
            updated_by?: string;
            /**
             * Subject
             * example:
             * Request for solar panel price
             */
            subject: string;
            /**
             * HTML body
             * example:
             * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
             */
            html?: string;
            /**
             * Text body
             * example:
             * We at ABC GmbH would like to request a price quote for the solar panel.
             */
            text?: string;
            from: Address;
            reply_to?: Address;
            /**
             * To email addresses
             */
            to?: Address[];
            /**
             * Cc email addresses
             */
            cc?: Address[];
            /**
             * Bcc email addresses
             */
            bcc?: Address[];
            file?: /* Message attachments */ AttachmentsRelation;
            /**
             * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
             *
             * example:
             * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
             */
            references?: string;
            /**
             * In-Reply-To header. Value is the `message_id` of parent message.
             *
             * example:
             * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
             */
            in_reply_to?: string;
            /**
             * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
             */
            whatsapp_template?: {
                id?: string;
                name?: string;
                version?: number;
                /**
                 * Quick replies the customer can tap.
                 */
                buttons?: string[];
            };
            /**
             * User ID of user read the message.
             * example:
             * [
             *   "206801",
             *   "200109"
             * ]
             */
            user_read_message?: string[];
            /**
             * Organization ID of organization read the message.
             * example:
             * [
             *   "789372",
             *   "210291"
             * ]
             */
            org_read_message?: string[];
            /**
             * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
             * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
             * not given the consent the template names. When it is the only status, the email was not sent at all.
             *
             */
            send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
            /**
             * Message type
             */
            type?: "SENT" | "RECEIVED";
            /**
             * Template ID used for sending message.
             * example:
             * 3f34ce73-089c-4d45-a5ee-c161234e41c3
             */
            template_id?: string;
            /**
             * The targeting campaign a campaign send (`source` campaign) belongs to.
             * example:
             * 5da0a718-c822-403d-9f5d-20d4584e0528
             */
            campaign_id?: string;
            /**
             * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
             * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
             *
             * example:
             * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
             */
            list_unsubscribe_url?: string;
        }
        export interface MessageAutoReplySentEvent {
            type: "MESSAGE_AUTO_REPLY_SENT";
            /**
             * ID of the message that was sent as the automatic reply
             */
            reply_message_id?: string;
            /**
             * ID of the message the automatic reply responded to
             */
            parent_message_id?: string;
        }
        export interface MessageEntityLinkSuggestedEvent {
            type: "MESSAGE_ENTITY_LINK_SUGGESTED";
            suggestions?: TimelineLinkSuggestion[];
        }
        export interface MessageEntityLinkSuggestionDismissedEvent {
            type: "MESSAGE_ENTITY_LINK_SUGGESTION_DISMISSED";
            suggestions?: TimelineLinkSuggestion[];
        }
        export interface MessageEntityLinkedEvent {
            type: "MESSAGE_ENTITY_LINKED";
            entities?: TimelineLinkedEntity[];
            link_kind?: "manual" | "auto";
            /**
             * The link accepted a pending entity-link suggestion
             */
            from_suggestion?: boolean;
        }
        export interface MessageEntityUnlinkedEvent {
            type: "MESSAGE_ENTITY_UNLINKED";
            entities?: TimelineLinkedEntity[];
            link_kind?: "manual" | "auto";
        }
        export interface MessageLabelAddedEvent {
            type: "MESSAGE_LABEL_ADDED";
            /**
             * The label that was added (raw tag slug, e.g. `sentiments:angry`)
             */
            label: string;
            /**
             * Resolved taxonomy classification display name (e.g. `Verärgert`), when the label is a classification. Absent for free-form tags.
             */
            label_name?: string;
        }
        export interface MessageLabelRemovedEvent {
            type: "MESSAGE_LABEL_REMOVED";
            /**
             * The label that was removed (raw tag slug, e.g. `sentiments:angry`)
             */
            label: string;
            /**
             * Resolved taxonomy classification display name (e.g. `Verärgert`), when the label is a classification. Absent for free-form tags.
             */
            label_name?: string;
        }
        export interface MessageRequestParams {
            [name: string]: any;
            /**
             * Whether the thread is marked as Done immediately after sending the message
             */
            complete_thread?: boolean;
            /**
             * When true (default), replying marks the whole thread read for the sender: every message on the
             * thread is marked read, so the thread is read without leaving any message unread under it. When
             * false, no message is marked and the thread's read-state reflects its messages — a message still
             * unread keeps the thread unread (e.g. an automated reply-in-thread stays unread for a human to
             * pick up). Only applies to replies (`parent_id` set); a new thread always reflects its single
             * message. Defaults to true.
             *
             */
            mark_thread_as_read?: boolean;
            /**
             * Type of email, either transactional or promotional.
             */
            category?: "transactional" | "promotional";
            /**
             * Open new thread when sending the very first message in conversation. Thread should contains context related to all messages in it (eg. topic, brand_id, opportunity_id, assigned_to,...).            Thread properties depend on API caller as it's not pre-defined. We do recommend having at least `topic` property for categorizing.            `thread` or `parent_id` must be provided either.
             *
             * example:
             * {
             *   "topic": "CUSTOMER_MESSAGE",
             *   "assigned_to": [
             *     "206801",
             *     "200109"
             *   ],
             *   "opportunity_id": 829072
             * }
             */
            thread?: {
                /**
                 * Message topic (e.g. which service sends the message or message category)
                 */
                topic: string;
                /**
                 * User ID of who the message is assigned to. Default is the user who sends message.
                 */
                assigned_to?: string[];
            };
            /**
             * Entity ID of parent message which this message replies to or forwards from.            If both `parent_id` and `thread` are provided, `thread` is discarded.
             *
             * example:
             * 44d7a3eb-0cce-4bd3-a7cd-0b3e652de0c2
             */
            parent_id?: string;
            /**
             * Subject
             * example:
             * Request for solar panel price
             */
            subject: string;
            /**
             * HTML body
             * example:
             * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
             */
            html?: string;
            /**
             * Text body. If not provided, text body is converted from HTML body using [html-to-text](https://www.npmjs.com/package/html-to-text)
             * example:
             * We at ABC GmbH would like to request a price quote for the solar panel.
             */
            text?: string;
            from: Address;
            reply_to?: Address;
            /**
             * To email addresses
             */
            to?: Address[];
            /**
             * Cc email addresses
             */
            cc?: Address[];
            /**
             * Bcc email addresses
             */
            bcc?: Address[];
            file?: /* Message attachments */ AttachmentsRelation;
            /**
             * Template ID used for sending message.
             * example:
             * 3f34ce73-089c-4d45-a5ee-c161234e41c3
             */
            template_id?: string;
            /**
             * Identifies who triggered the send so server-side policy can branch on it.
             * For `manual` sends, the caller's curated `_tags` are trusted as-is and no
             * server-side enrichment from the referenced `template_id` (e.g. merging the
             * template's `email_tags`) is performed. Any non-manual value (or omitting the
             * field) opts into template-derived enrichment.
             * `campaign` marks a send of a targeting campaign (set by the automation run the
             * campaign started). Only campaign sends get open and click tracking, and only for
             * orgs with campaign email results enabled; otherwise it behaves like `automation`.
             *
             * example:
             * manual
             */
            source?: "manual" | "automation" | "workflow" | "partner" | "bulk" | "system" | "campaign";
            /**
             * The targeting campaign this send belongs to. Stored on the sent message.
             * example:
             * 5da0a718-c822-403d-9f5d-20d4584e0528
             */
            campaign_id?: string;
            /**
             * One-click unsubscribe URL for a marketing send (RFC 8058). When it is a valid https URL, the
             * email is sent with `List-Unsubscribe: <url>` and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`,
             * so mail clients can show their own unsubscribe button. Any other value is ignored. Stored on the
             * sent message.
             *
             * example:
             * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
             */
            list_unsubscribe_url?: string;
            /**
             * The sender confirms having the explicit consent of the recipients to this marketing email (a template
             * that names a consent definition), e.g. given by the customer on the phone. The recipients that would
             * be skipped for `consent_pending` or `consent_unknown` are then sent to, and each of their contacts gets a
             * `MarketingEmailSentConsentConfirmed` activity naming the sender. Every other skip reason still skips:
             * a contact who opted out, an address of no contact, a suppressed address, one email to several contacts.
             *
             * Honoured only for a manual send (`source: manual`; on `sendDraft` an absent source counts as manual)
             * by a signed-in user, with entities created. Ignored for every other caller (internal, API or org
             * tokens, automations, Flows, campaigns, bulk sends). Never stored on the message.
             *
             */
            marketing_consent_confirmed?: boolean;
            /**
             * The Flow execution that sends this email, set by the Flow send-email task together with `task_id`.
             * Applies to marketing sends (non-manual, from a template that names a consent) and campaign sends
             * (`source: campaign`) only; every other send ignores the ids and goes out again when its task runs again.
             * With both set, the send is idempotent per recipient for 30 days: a recipient a request with the same
             * execution, task and `action_id` was already accepted for (address compared case-insensitively) is not sent to
             * again; when that leaves no recipient, the request is answered 201 and nothing is sent. While another
             * request of the same task is still being accepted for a recipient, the request is refused with 503 and
             * nothing is sent. Accepted means queued, not delivered. A non-manual send from a marketing template (one
             * that names a consent) that carries both is also exempt from the block on emails similar to recently
             * sent ones. Ignored unless `task_id` is set too.
             *
             * example:
             * 7c0b1d7e-3f8a-4d43-9a0b-6f1f6c2f0a11
             */
            flow_execution_id?: string;
            /**
             * The Flow task that sends this email. See `flow_execution_id`; ignored without it.
             * example:
             * send_email_1
             */
            task_id?: string;
            /**
             * The send-email action within the Flow task that sends this email; a task can run several. Part of the
             * idempotency key when set (see `flow_execution_id`); ignored without `flow_execution_id` and `task_id`.
             *
             * example:
             * 3f2a9c1e-send-email
             */
            action_id?: string;
        }
        export interface MessageV2 {
            /**
             * Entity ID
             * example:
             * 3fa85f64-5717-4562-b3fc-2c963f66afa6
             */
            _id: string;
            /**
             * Entity title
             */
            _title: string;
            /**
             * Organization ID the entity belongs to
             * example:
             * 206801
             */
            _org: string;
            /**
             * URL-friendly identifier for the entity schema
             * example:
             * message
             */
            _schema: string;
            /**
             * Entity tags
             * example:
             * [
             *   "pricing",
             *   "INBOX"
             * ]
             */
            _tags?: string[];
            /**
             * Created date
             * example:
             * 2021-02-09T12:41:43.662Z
             */
            _created_at: string; // date-time
            /**
             * Updated date
             * example:
             * 2021-02-10T09:14:31.990Z
             */
            _updated_at: string; // date-time
            /**
             * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
             * example:
             * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
             */
            message_id?: string;
            /**
             * User ID of user sends the message.
             * example:
             * 206801
             */
            sender?: string;
            /**
             * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
             *
             */
            sent_by?: "ai_agent" | "visitor" | "agent" | "system";
            /**
             * User ID of the user who last updated (edited) the message. Set for drafts on each save.
             * example:
             * 206801
             */
            updated_by?: string;
            /**
             * Subject
             * example:
             * Request for solar panel price
             */
            subject: string;
            /**
             * HTML body
             * example:
             * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
             */
            html?: string;
            /**
             * Text body
             * example:
             * We at ABC GmbH would like to request a price quote for the solar panel.
             */
            text?: string;
            from: Address;
            reply_to?: Address;
            /**
             * To email addresses
             */
            to?: Address[];
            /**
             * Cc email addresses
             */
            cc?: Address[];
            /**
             * Bcc email addresses
             */
            bcc?: Address[];
            file?: /* Message attachments */ AttachmentsRelation;
            /**
             * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
             *
             * example:
             * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
             */
            references?: string;
            /**
             * In-Reply-To header. Value is the `message_id` of parent message.
             *
             * example:
             * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
             */
            in_reply_to?: string;
            /**
             * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
             */
            whatsapp_template?: {
                id?: string;
                name?: string;
                version?: number;
                /**
                 * Quick replies the customer can tap.
                 */
                buttons?: string[];
            };
            /**
             * User ID of user read the message.
             * example:
             * [
             *   "206801",
             *   "200109"
             * ]
             */
            user_read_message?: string[];
            /**
             * Organization ID of organization read the message.
             * example:
             * [
             *   "789372",
             *   "210291"
             * ]
             */
            org_read_message?: string[];
            /**
             * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
             * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
             * not given the consent the template names. When it is the only status, the email was not sent at all.
             *
             */
            send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
            /**
             * Message type
             */
            type?: "SENT" | "RECEIVED";
            /**
             * Template ID used for sending message.
             * example:
             * 3f34ce73-089c-4d45-a5ee-c161234e41c3
             */
            template_id?: string;
            /**
             * The targeting campaign a campaign send (`source` campaign) belongs to.
             * example:
             * 5da0a718-c822-403d-9f5d-20d4584e0528
             */
            campaign_id?: string;
            /**
             * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
             * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
             *
             * example:
             * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
             */
            list_unsubscribe_url?: string;
            /**
             * Entity-link suggestions recorded when the message arrived: identifiers that matched entities of different customers, so none was linked automatically.
             */
            link_suggestions?: LinkSuggestion[];
            /**
             * The identifier fields this message was auto-linked by, as `<entity schema>:<attribute>` (e.g. `contact:customer_number`). Recorded once linking ran with expanded identifiers, so the settings can show how often each field links emails.
             * example:
             * [
             *   "contact:customer_number",
             *   "contract:lima_contract_ref"
             * ]
             */
            auto_link_fields?: string[];
            /**
             * If true then html is not provided and must be downloaded using the html_download_url
             */
            html_omitted?: boolean;
            /**
             * HTML body download URL
             * example:
             * https://s3.eu-central-1.amazonaws.com/epilot-attachments/3f34ce73-089c-4d45-a5ee-c161234e41c3/3f34ce73-089c-4d45-a5ee-c161234e41c3.html
             */
            html_download_url?: string;
        }
        export interface MoveThreadPayload {
            /**
             * Inbox ID
             * example:
             * 3f34ce73-089c-4d45-a5ee-c161234e41c3
             */
            inbox_id: string;
            reason?: /**
             * Why the thread is being moved, recorded on its "moved to inbox" activity. Only accepted from
             * internal callers (the inbox deletion job); ignored for user requests.
             *
             */
            ThreadMoveReason;
        }
        export interface ReadMessagePayload {
            /**
             * The scopes to be used when marking an item as read or unread. The read status will be synced for all provided scopes.
             * example:
             * [
             *   "organization",
             *   "user"
             * ]
             */
            scopes: /* Who is marking an item as read or unread. */ ReadingScope[];
        }
        /**
         * Who is marking an item as read or unread.
         */
        export type ReadingScope = "organization" | "user";
        export interface ReplyContextEntityRef {
            _id: string;
            _schema: string;
        }
        export interface ReplyContextMessage {
            id: string;
            created_at?: string; // date-time
            type: "RECEIVED" | "SENT";
            /**
             * Who wrote the message from the organization's point of view
             */
            role: "customer" | "agent" | "partner";
            subject?: string;
            from?: {
                address?: string;
                name?: string;
            };
            /**
             * Plain text body with quotes, forwarded content, reply headers and links removed
             */
            text: string;
        }
        export interface SearchIDParams {
            /**
             * The view to compile, with the same meaning as on `threads:search`. Present here because
             * this endpoint returns the ordered id set *for that list*: if one compiled its view and the
             * other ran an authored `q`, the two would disagree inside a single feature, which is the
             * drift this replaces.
             *
             */
            view?: {
                [name: string]: any;
                /**
                 * Which sidebar folder's membership predicate to apply. `recent` is the caller's Recently viewed
                 * list (see `recordThreadView`): one page, newest view first, with no unread count.
                 *
                 * `recent` is not scoped by the sidebar. `email_filter` is ignored, and `mailbox` and `inbox_id`
                 * pick the inbox instead:
                 *   - All inboxes: no `mailbox` (or `organization`) and no `inbox_id`. Every inbox the caller
                 *     can reach (agent, organization and shared inboxes); threads in inboxes or on addresses
                 *     the caller cannot reach are left out.
                 *   - My inbox: `mailbox: agent` and no `inbox_id`. Threads assigned to the caller or their
                 *     groups.
                 *   - One shared inbox: `inbox_id: <inbox id>` and no `mailbox`. An inbox the caller cannot
                 *     reach returns nothing.
                 * Trash and spam are always left out. The `unread` filter, `labels` and `text` still apply. The
                 * Open/Resolved status (`resolved` in `filters`) is ignored: the folder lists every thread that was
                 * opened, open or done. The request `sort` is ignored too: the order is always the newest view
                 * first. A text search returns one row per matching thread with its matched email (`matched_message`, highlight) where one matched.
                 *
                 */
                folder?: "inbox" | "favorite" | "sent" | "trash" | "spam" | "unassignable" | "draft" | "recent";
                /**
                 * Whose mailbox this is. `agent` scopes to threads assigned to the caller or their groups;
                 * `organization` scopes to the org and is the only mailbox that carries address filtering.
                 *
                 */
                mailbox?: "organization" | "agent";
                /**
                 * Saved-filter labels, joined by `labels_operator`. Matched exactly against the tag rather than
                 * against its tokens, so a label whose words overlap a folder tag no longer lands in that folder.
                 *
                 */
                labels?: string[];
                /**
                 * How `labels` combine. `and`: the email carries every label. `or`: it carries at least one.
                 * Absent means `and`, which is how every view matched before this field existed.
                 *
                 */
                labels_operator?: "and" | "or";
                /**
                 * Purpose ids on linked entities, ANDed.
                 */
                purposes?: string[];
                /**
                 * State filters, independent of the folder. `resolved` and `trash` reach the Inbox folder
                 * only and are mutually exclusive there; `unread` applies anywhere.
                 *
                 */
                filters?: ("unread" | "resolved" | "trash")[];
                /**
                 * Sender addresses to filter on.
                 */
                from?: string[];
                /**
                 * Recipient addresses to filter on.
                 */
                to?: string[];
                /**
                 * Assignee user ids.
                 */
                assigned_to?: string[];
                /**
                 * Whether threads with no assignee join the `assigned_to` set. A separate flag rather than a
                 * sentinel entry in that list, so `assigned_to` holds user ids and nothing else.
                 *
                 */
                include_unassigned?: boolean;
                /**
                 * Lower bound of the date range, in days before now. Omitted means the epoch.
                 */
                date_from_days_ago?: number;
                /**
                 * Upper bound of the date range, in days before now. Omitted means now.
                 */
                date_to_days_ago?: number;
                /**
                 * Addresses the user selected in the address filter. Absent and empty differ, and the
                 * difference is a real UI state: absent is "not filtering by address", empty is "every
                 * address deselected", which matches nothing.
                 *
                 * Distinct from the permission restriction, which the server derives and a caller cannot
                 * author.
                 *
                 */
                email_filter?: string[];
                /**
                 * The user's search string, as typed. Expanded across the searched fields server-side and
                 * never interpreted as query syntax, so a typed operator or a stray bracket cannot
                 * re-associate the predicate around it.
                 *
                 */
                text?: string;
                /**
                 * Restrict the view to these threads. Exists because "would this thread appear in the view
                 * the user is looking at?" is a real question the inbox asks when a new thread arrives, and
                 * it is a membership test against the view rather than a different view.
                 *
                 */
                thread_ids?: string[];
                /**
                 * Restrict the view to threads this user pinned. The pinned strip above the list is the same
                 * view with this one extra condition.
                 *
                 */
                pinned_by?: string;
                /**
                 * Restrict the view to threads with a message whose auto-link suggestion still waits for a
                 * decision. Omitted or false adds no condition.
                 *
                 * Like every other condition, it is matched per message: a thread is included when one of
                 * its messages has a pending suggestion and also meets the rest of the view.
                 *
                 */
                has_link_suggestion?: boolean;
                /**
                 * Only threads on these channels. Email threads that predate the channel field count as email.
                 * Naming every channel, or none, adds no condition.
                 *
                 */
                channels?: ("email" | "whatsapp" | "website_chat")[];
                /**
                 * Only the WhatsApp chats an AI agent answers now. Without it, a view leaves those chats out until a
                 * person is needed, except when `text` is set, and in Favorites, Drafts, Spam, Trash and
                 * what is done.
                 *
                 */
                handled_by_ai?: boolean;
            };
            /**
             * The caller's group ids, with the same meaning and caveats as on `threads:search`.
             */
            user_groups?: string[];
            inbox_id?: string | string[];
            /**
             * Lucene query syntax
             * example:
             * subject:"Request for solar panel price" AND _tags:INBOX
             */
            q?: string;
        }
        export interface SearchParams {
            /**
             * Lucene query syntax
             * example:
             * subject:"Request for solar panel price" AND _tags:INBOX
             */
            q: string;
            from?: number;
            size?: number;
            hydrate?: boolean;
        }
        export interface SearchParamsV2 {
            inbox_id?: string | string[];
            /**
             * Lucene query syntax.
             *
             * Send this or `view`, not both. At least one is required; a request with neither is refused
             * with a 400. An empty string is accepted and returns no hits.
             *
             * example:
             * subject:"Request for solar panel price" AND _tags:INBOX
             */
            q?: string;
            /**
             * A view for the server to compile into the query, instead of supplying `q`. When present, `q`
             * is ignored.
             *
             * Read by `threads:search` and `threads:searchIds` only. This schema is shared with
             * `messages:search`, which compiles no view and ignores the field, so a request there must
             * supply `q`.
             *
             */
            view?: {
                [name: string]: any;
                /**
                 * Which sidebar folder's membership predicate to apply. `recent` is the caller's Recently viewed
                 * list (see `recordThreadView`): one page, newest view first, with no unread count.
                 *
                 * `recent` is not scoped by the sidebar. `email_filter` is ignored, and `mailbox` and `inbox_id`
                 * pick the inbox instead:
                 *   - All inboxes: no `mailbox` (or `organization`) and no `inbox_id`. Every inbox the caller
                 *     can reach (agent, organization and shared inboxes); threads in inboxes or on addresses
                 *     the caller cannot reach are left out.
                 *   - My inbox: `mailbox: agent` and no `inbox_id`. Threads assigned to the caller or their
                 *     groups.
                 *   - One shared inbox: `inbox_id: <inbox id>` and no `mailbox`. An inbox the caller cannot
                 *     reach returns nothing.
                 * Trash and spam are always left out. The `unread` filter, `labels` and `text` still apply. The
                 * Open/Resolved status (`resolved` in `filters`) is ignored: the folder lists every thread that was
                 * opened, open or done. The request `sort` is ignored too: the order is always the newest view
                 * first. A text search returns one row per matching thread with its matched email (`matched_message`, highlight) where one matched.
                 *
                 */
                folder?: "inbox" | "favorite" | "sent" | "trash" | "spam" | "unassignable" | "draft" | "recent";
                /**
                 * Whose mailbox this is. `agent` scopes to threads assigned to the caller or their groups;
                 * `organization` scopes to the org and is the only mailbox that carries address filtering.
                 *
                 */
                mailbox?: "organization" | "agent";
                /**
                 * Saved-filter labels, joined by `labels_operator`. Matched exactly against the tag rather than
                 * against its tokens, so a label whose words overlap a folder tag no longer lands in that folder.
                 *
                 */
                labels?: string[];
                /**
                 * How `labels` combine. `and`: the email carries every label. `or`: it carries at least one.
                 * Absent means `and`, which is how every view matched before this field existed.
                 *
                 */
                labels_operator?: "and" | "or";
                /**
                 * Purpose ids on linked entities, ANDed.
                 */
                purposes?: string[];
                /**
                 * State filters, independent of the folder. `resolved` and `trash` reach the Inbox folder
                 * only and are mutually exclusive there; `unread` applies anywhere.
                 *
                 */
                filters?: ("unread" | "resolved" | "trash")[];
                /**
                 * Sender addresses to filter on.
                 */
                from?: string[];
                /**
                 * Recipient addresses to filter on.
                 */
                to?: string[];
                /**
                 * Assignee user ids.
                 */
                assigned_to?: string[];
                /**
                 * Whether threads with no assignee join the `assigned_to` set. A separate flag rather than a
                 * sentinel entry in that list, so `assigned_to` holds user ids and nothing else.
                 *
                 */
                include_unassigned?: boolean;
                /**
                 * Lower bound of the date range, in days before now. Omitted means the epoch.
                 */
                date_from_days_ago?: number;
                /**
                 * Upper bound of the date range, in days before now. Omitted means now.
                 */
                date_to_days_ago?: number;
                /**
                 * Addresses the user selected in the address filter. Absent and empty differ, and the
                 * difference is a real UI state: absent is "not filtering by address", empty is "every
                 * address deselected", which matches nothing.
                 *
                 * Distinct from the permission restriction, which the server derives and a caller cannot
                 * author.
                 *
                 */
                email_filter?: string[];
                /**
                 * The user's search string, as typed. Expanded across the searched fields server-side and
                 * never interpreted as query syntax, so a typed operator or a stray bracket cannot
                 * re-associate the predicate around it.
                 *
                 */
                text?: string;
                /**
                 * Restrict the view to these threads. Exists because "would this thread appear in the view
                 * the user is looking at?" is a real question the inbox asks when a new thread arrives, and
                 * it is a membership test against the view rather than a different view.
                 *
                 */
                thread_ids?: string[];
                /**
                 * Restrict the view to threads this user pinned. The pinned strip above the list is the same
                 * view with this one extra condition.
                 *
                 */
                pinned_by?: string;
                /**
                 * Restrict the view to threads with a message whose auto-link suggestion still waits for a
                 * decision. Omitted or false adds no condition.
                 *
                 * Like every other condition, it is matched per message: a thread is included when one of
                 * its messages has a pending suggestion and also meets the rest of the view.
                 *
                 */
                has_link_suggestion?: boolean;
                /**
                 * Only threads on these channels. Email threads that predate the channel field count as email.
                 * Naming every channel, or none, adds no condition.
                 *
                 */
                channels?: ("email" | "whatsapp" | "website_chat")[];
                /**
                 * Only the WhatsApp chats an AI agent answers now. Without it, a view leaves those chats out until a
                 * person is needed, except when `text` is set, and in Favorites, Drafts, Spam, Trash and
                 * what is done.
                 *
                 */
                handled_by_ai?: boolean;
            };
            /**
             * The caller's group ids, as `group_<id>`. Read only when a `view` is compiled, where they
             * determine the agent mailbox's assignee condition and which shared inboxes, and therefore
             * which addresses, are reachable. Required for those conditions to be correct, because group
             * membership is not present on the id token this service parses.
             *
             * Entries not matching `group_<id>` are dropped.
             *
             * Not an authorization input, and not treated as one: naming groups the caller is not in
             * widens what the response includes, exactly as supplying a broader `q` does. Access control
             * is enforced elsewhere.
             *
             */
            user_groups?: string[];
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
            from?: number;
            size?: number;
            hydrate?: boolean;
            include_scores?: boolean;
            sort?: string;
            highlight?: any;
        }
        export interface SimilarSentMessage {
            message_id: string;
            thread_id?: string;
            subject?: string;
            /**
             * Anonymized plain text of the sent message
             */
            text: string;
            created_at?: string;
            /**
             * Similarity in 0-1, higher is more similar
             */
            score: number;
        }
        export interface SimilarSentMessagesRequest {
            /**
             * Texts to search with. Results are merged across queries, best score per message wins.
             */
            queries: [
                string,
                string?,
                string?,
                string?,
                string?
            ];
            /**
             * Maximum number of messages to return
             */
            limit?: number;
            /**
             * Minimum similarity (0-1, cosine certainty) a message must reach to be returned
             */
            min_score?: number;
        }
        export interface SimilarSentMessagesResponse {
            results: SimilarSentMessage[];
        }
        export interface SkippedRecipient {
            /**
             * The address as on the draft
             * example:
             * anna@example.com
             */
            address: string;
            /**
             * The skip reason, as in a skipped recipient's `send_error.reason`
             * example:
             * consent_declined
             */
            reason: string;
            /**
             * Whether `marketing_consent_confirmed` would send to this recipient
             */
            overridable: boolean;
        }
        /**
         * Thread properties depend on API caller as it's not pre-defined. We do recommend having at least `topic` property for categorizing.
         */
        export interface Thread {
            /**
             * Message topic (e.g. which service sends the message or message category)
             * example:
             * CUSTOMER_MESSAGE
             */
            topic: string;
            /**
             * User ID of who the message is assigned to. Default is the user who sends message.
             * example:
             * [
             *   "206801",
             *   "200109"
             * ]
             */
            assigned_to?: string[];
            /**
             * Organization ID of organization read the message.
             * example:
             * [
             *   "789372",
             *   "210291"
             * ]
             */
            org_read_message?: string[];
            /**
             * Whether the thread is marked as Done
             * example:
             * false
             */
            done?: boolean;
            latest_message?: Message;
            latest_trash_message?: Message;
            /**
             * The date of the latest message time in the thread
             * example:
             * 2024-02-10T09:14:31.990Z
             */
            latest_message_at?: string;
            /**
             * WhatsApp only. Until when replies other than templates are allowed, 24 hours after the customer's last message.
             * example:
             * 2026-11-26T20:00:00.000Z
             */
            customer_window_expires_at?: string;
            /**
             * WhatsApp only. When a template was last sent. The customer has not answered it while this is later than
             * their last message (`customer_window_expires_at` minus 24 hours).
             *
             * example:
             * 2026-11-28T09:30:00.000Z
             */
            whatsapp_template_sent_at?: string | null;
            /**
             * Set to `website_chat` on the thread of a website chat
             */
            channel?: string;
            chat_state?: /**
             * `waiting` until a person accepts the chat, then `person`, and `ended` once either side ended it or the visitor
             * stopped answering.
             *
             */
            WebsiteChatStateValue;
            /**
             * Website chat only. Opaque reference to the chat
             */
            chat_session_ref?: string;
            /**
             * Website chat only. When the visitor asked for a person
             */
            chat_waiting_since?: string; // date-time
            /**
             * Website chat only. When the visitor was last in the chat, to the minute
             */
            chat_last_seen_at?: string; // date-time
            /**
             * Website chat only. User ID of who accepted the chat
             */
            chat_accepted_by?: string;
            /**
             * Website chat only. When the chat was accepted
             */
            chat_accepted_at?: string; // date-time
            /**
             * Website chat only. Why the AI handed the chat over, in its words. Absent when it gave no reason
             */
            chat_handover_reason?: string;
            /**
             * Website chat only. Why the chat ended when neither side ended it: `visitor_silent` when the visitor did not
             * answer the agent for 2 minutes, `visitor_left` when their page was gone for longer than the AI agent allows.
             *
             */
            chat_ended_reason?: "visitor_silent" | "visitor_left";
            responder?: /**
             * WhatsApp only. Who answers the conversation. Absent when the AI agent never had it: people answer. Read only: it
             * shows what the service decides, and writing it changes nothing.
             *
             */
            ThreadResponder;
            view_latest_message?: Message;
        }
        export interface ThreadDoneEvent {
            type: "THREAD_DONE";
            /**
             * User ID of the user who marked the thread as done
             * example:
             * 123
             */
            user_id: string;
            /**
             * Organization ID of the organization who marked the thread as done
             * example:
             * 456
             */
            organization_id: string;
        }
        /**
         * Why the thread is being moved, recorded on its "moved to inbox" activity. Only accepted from
         * internal callers (the inbox deletion job); ignored for user requests.
         *
         */
        export interface ThreadMoveReason {
            type: "inbox_deleted";
            /**
             * ID of the deleted inbox the thread was in
             */
            source_inbox_id: string;
            /**
             * Name of the deleted inbox the thread was in
             */
            source_inbox_name?: string;
        }
        export interface ThreadMovedToInboxEvent {
            type: "THREAD_MOVED_TO_INBOX";
            /**
             * ID of the shared inbox the thread was moved to
             */
            target_inbox_id?: string;
            /**
             * Name of the shared inbox the thread was moved to
             */
            target_inbox_name?: string;
            /**
             * Set when the move happened because the thread's inbox was deleted
             */
            reason?: "inbox_deleted";
            /**
             * ID of the deleted inbox, when `reason` is `inbox_deleted`
             */
            source_inbox_id?: string;
            /**
             * Name of the deleted inbox, when `reason` is `inbox_deleted`
             */
            source_inbox_name?: string;
        }
        export interface ThreadOpenEvent {
            type: "THREAD_OPEN";
            /**
             * User ID of the user who marked the thread as open
             * example:
             * 123
             */
            user_id: string;
            /**
             * Organization ID of the organization who marked the thread as open
             * example:
             * 456
             */
            organization_id: string;
        }
        export interface ThreadReplyContext {
            thread_id: string;
            topic?: string;
            /**
             * ID of the latest received message, i.e. the one a reply would answer. Absent if none.
             */
            reply_to_message_id?: string;
            /**
             * Conversation oldest first, cleaned for prompting
             */
            messages: ReplyContextMessage[];
            /**
             * Entities linked to the conversation (recipients, message relations), not hydrated
             */
            related_entities: ReplyContextEntityRef[];
        }
        /**
         * WhatsApp only. Who answers the conversation. Absent when the AI agent never had it: people answer. Read only: it
         * shows what the service decides, and writing it changes nothing.
         *
         */
        export interface ThreadResponder {
            /**
             * `ai`: the AI agent answers. `waiting`: it handed the conversation over and nobody has replied yet.
             * `person`: a person has it. The AI agent answers again when the thread was marked as done and the customer
             * writes.
             *
             */
            answering: "ai" | "waiting" | "person";
            /**
             * Why the AI agent handed over. In its own words, or one of these codes: `NOT_READABLE` (a photo, voice
             * message, file, location or very long text), `AI_UNAVAILABLE`, `DAILY_LIMIT_REACHED` (the organisation has
             * used up its AI answers for the day), `SWITCHED_OFF`, `NOT_ACTIVATED` (WhatsApp is not part of the plan), `NOT_CONNECTED`, `TOO_OLD` (the message arrived too late), `WINDOW_CLOSED`,
             * `SEND_FAILED` (the customer did not get the answer), `SEND_UNKNOWN` (nobody knows whether the customer got
             * the answer), `THREAD_CHANGED`. Absent when it gave no reason.
             *
             */
            reason?: string;
            /**
             * When `answering` changed
             */
            updated_at: string; // date-time
        }
        export interface ThreadRestoredEvent {
            type: "THREAD_RESTORED";
        }
        export interface ThreadSummary {
            orgId: string;
            /**
             * Opaque ID of the summary job
             */
            jobId: string;
            /**
             * ID of the AI agent execution generating the summary. Absent until generation has started.
             */
            executionId?: string;
            jobStatus: {
                status: "INITIATED" | "IN_PROGRESS" | "COMPLETED" | "FAILED";
                /**
                 * Error message if the job failed
                 */
                error?: string;
            };
            payload?: /* Present once the summary is generated */ ThreadSummaryPayload;
            createdAt: string; // date-time
            updatedAt: string; // date-time
        }
        export interface ThreadSummaryContext {
            thread_id: string;
            /**
             * Message the summary is generated for
             */
            message_id: string;
            /**
             * Subject of the first message, "No subject" if empty
             */
            subject: string;
            /**
             * Messages formatted as <Message> blocks, ready to insert into the prompt
             */
            conversation: string;
            /**
             * Entities of the conversation formatted as <Entity> lines, ready to insert into the prompt
             */
            entity_context: string;
        }
        export interface ThreadSummaryEntityRef {
            id: string;
            /**
             * example:
             * Raven GmbH
             */
            displayText: string;
            /**
             * Entity schema, or `internal` for a user of the organization
             * example:
             * contact
             */
            schema: string;
        }
        /**
         * Present once the summary is generated
         */
        export interface ThreadSummaryPayload {
            /**
             * Bullet points summarizing the thread
             */
            summary?: string[] | null;
            /**
             * Main topics of the thread
             */
            topics?: string[] | null;
            /**
             * Recommended next steps for the agent
             */
            next_steps?: string[] | null;
            /**
             * Entities whose IDs can appear in the summary, topics and next steps
             */
            refs?: ThreadSummaryEntityRef[];
        }
        export interface ThreadTimeline {
            events: TimelineEvent[];
        }
        export interface ThreadTrashedEvent {
            type: "THREAD_TRASHED";
        }
        export interface ThreadUserAssignedEvent {
            type: "THREAD_USER_ASSIGNED";
            /**
             * User IDs assigned to the thread
             */
            added?: string[];
            /**
             * User IDs unassigned from the thread
             */
            removed?: string[];
        }
        export interface ThreadValidationAttachment {
            file_id: string;
            filename?: string;
            /**
             * Latest message the file is attached to
             */
            message_id: string;
            sent_at: string; // date-time
            /**
             * Embedded in the email body (CID image)
             */
            inline: boolean;
            /**
             * Ingestion marked it as a probable signature image
             */
            likely_signature: boolean;
            /**
             * Worth reading for validation; false when inline, a signature, or beyond max_attachments
             */
            eligible: boolean;
            /**
             * Why the file is not eligible
             */
            reason?: "inline" | "signature" | "limit";
        }
        export interface ThreadValidationContext {
            thread_id: string;
            /**
             * The triggering message
             */
            message_id: string;
            /**
             * Subject of the triggering message, or of the first one
             */
            subject: string;
            message: ThreadValidationMessage;
            /**
             * Messages before the triggering one, oldest first; drafts, trashed, spam and empty messages left out
             */
            earlier_messages: ThreadValidationMessage[];
            /**
             * Attachments of the messages up to the triggering one, newest first, each file once
             */
            attachments: ThreadValidationAttachment[];
            /**
             * Entities linked to the thread or the triggering message, main entity first; suggestions left out
             */
            entities: ThreadValidationEntity[];
        }
        export interface ThreadValidationEntity {
            entity_id: string;
            schema: string;
            title?: string;
            is_main_entity: boolean;
            /**
             * Where the link was found first
             */
            source: "thread" | "message";
        }
        export interface ThreadValidationMessage {
            message_id: string;
            type: "RECEIVED" | "SENT" | "DRAFT";
            sent_at: string; // date-time
            subject?: string;
            from?: {
                address: string;
                name?: string;
                email_type?: "INTERNAL" | "EXTERNAL" | "PARTNER";
            };
            /**
             * Plain text with quoted history, reply headers and links removed (the thread summary's cleaning). Earlier
             * messages also lose text that repeats an earlier message; the triggering message keeps all of its own text.
             *
             */
            text: string;
        }
        /**
         * A central-inbox view, described structurally so the server compiles the query for it. Both the
         * thread list and the unread count for a view are compiled from the same description, so the two
         * cannot disagree about what the view means.
         *
         * Every field is optional and an omitted field adds no condition, so a view narrows the whole
         * mailbox rather than being a template with required holes. Unknown fields are ignored.
         *
         */
        export interface ThreadView {
            [name: string]: any;
            /**
             * Which sidebar folder's membership predicate to apply. `recent` is the caller's Recently viewed
             * list (see `recordThreadView`): one page, newest view first, with no unread count.
             *
             * `recent` is not scoped by the sidebar. `email_filter` is ignored, and `mailbox` and `inbox_id`
             * pick the inbox instead:
             *   - All inboxes: no `mailbox` (or `organization`) and no `inbox_id`. Every inbox the caller
             *     can reach (agent, organization and shared inboxes); threads in inboxes or on addresses
             *     the caller cannot reach are left out.
             *   - My inbox: `mailbox: agent` and no `inbox_id`. Threads assigned to the caller or their
             *     groups.
             *   - One shared inbox: `inbox_id: <inbox id>` and no `mailbox`. An inbox the caller cannot
             *     reach returns nothing.
             * Trash and spam are always left out. The `unread` filter, `labels` and `text` still apply. The
             * Open/Resolved status (`resolved` in `filters`) is ignored: the folder lists every thread that was
             * opened, open or done. The request `sort` is ignored too: the order is always the newest view
             * first. A text search returns one row per matching thread with its matched email (`matched_message`, highlight) where one matched.
             *
             */
            folder?: "inbox" | "favorite" | "sent" | "trash" | "spam" | "unassignable" | "draft" | "recent";
            /**
             * Whose mailbox this is. `agent` scopes to threads assigned to the caller or their groups;
             * `organization` scopes to the org and is the only mailbox that carries address filtering.
             *
             */
            mailbox?: "organization" | "agent";
            /**
             * Saved-filter labels, joined by `labels_operator`. Matched exactly against the tag rather than
             * against its tokens, so a label whose words overlap a folder tag no longer lands in that folder.
             *
             */
            labels?: string[];
            /**
             * How `labels` combine. `and`: the email carries every label. `or`: it carries at least one.
             * Absent means `and`, which is how every view matched before this field existed.
             *
             */
            labels_operator?: "and" | "or";
            /**
             * Purpose ids on linked entities, ANDed.
             */
            purposes?: string[];
            /**
             * State filters, independent of the folder. `resolved` and `trash` reach the Inbox folder
             * only and are mutually exclusive there; `unread` applies anywhere.
             *
             */
            filters?: ("unread" | "resolved" | "trash")[];
            /**
             * Sender addresses to filter on.
             */
            from?: string[];
            /**
             * Recipient addresses to filter on.
             */
            to?: string[];
            /**
             * Assignee user ids.
             */
            assigned_to?: string[];
            /**
             * Whether threads with no assignee join the `assigned_to` set. A separate flag rather than a
             * sentinel entry in that list, so `assigned_to` holds user ids and nothing else.
             *
             */
            include_unassigned?: boolean;
            /**
             * Lower bound of the date range, in days before now. Omitted means the epoch.
             */
            date_from_days_ago?: number;
            /**
             * Upper bound of the date range, in days before now. Omitted means now.
             */
            date_to_days_ago?: number;
            /**
             * Addresses the user selected in the address filter. Absent and empty differ, and the
             * difference is a real UI state: absent is "not filtering by address", empty is "every
             * address deselected", which matches nothing.
             *
             * Distinct from the permission restriction, which the server derives and a caller cannot
             * author.
             *
             */
            email_filter?: string[];
            /**
             * The user's search string, as typed. Expanded across the searched fields server-side and
             * never interpreted as query syntax, so a typed operator or a stray bracket cannot
             * re-associate the predicate around it.
             *
             */
            text?: string;
            /**
             * Restrict the view to these threads. Exists because "would this thread appear in the view
             * the user is looking at?" is a real question the inbox asks when a new thread arrives, and
             * it is a membership test against the view rather than a different view.
             *
             */
            thread_ids?: string[];
            /**
             * Restrict the view to threads this user pinned. The pinned strip above the list is the same
             * view with this one extra condition.
             *
             */
            pinned_by?: string;
            /**
             * Restrict the view to threads with a message whose auto-link suggestion still waits for a
             * decision. Omitted or false adds no condition.
             *
             * Like every other condition, it is matched per message: a thread is included when one of
             * its messages has a pending suggestion and also meets the rest of the view.
             *
             */
            has_link_suggestion?: boolean;
            /**
             * Only threads on these channels. Email threads that predate the channel field count as email.
             * Naming every channel, or none, adds no condition.
             *
             */
            channels?: ("email" | "whatsapp" | "website_chat")[];
            /**
             * Only the WhatsApp chats an AI agent answers now. Without it, a view leaves those chats out until a
             * person is needed, except when `text` is set, and in Favorites, Drafts, Spam, Trash and
             * what is done.
             *
             */
            handled_by_ai?: boolean;
        }
        export interface TimelineActor {
            user_id?: string;
            email?: string;
        }
        export interface TimelineEvent {
            /**
             * Activity id (ActivityItem._id), for deep-linking to the item in the activity feed
             */
            id?: string;
            data: TimelineEventData;
            /**
             * Timestamp of the event
             * example:
             * 2024-01-01T00:00:00Z
             */
            timestamp: string;
            /**
             * For message-level events, the message the activity is anchored to
             */
            message_id?: string;
            source?: "user" | "automation" | "system";
            /**
             * Whether the activity was performed automatically (automation/system)
             */
            automated?: boolean;
            actor?: TimelineActor;
            automation?: {
                id?: string;
                name?: string;
            };
        }
        export type TimelineEventData = ThreadDoneEvent | ThreadOpenEvent | WorkflowStartedEvent | ThreadUserAssignedEvent | MessageLabelAddedEvent | MessageLabelRemovedEvent | MessageEntityLinkedEvent | MessageEntityUnlinkedEvent | MessageEntityLinkSuggestedEvent | MessageEntityLinkSuggestionDismissedEvent | MessageAutoReplySentEvent | ThreadMovedToInboxEvent | ThreadTrashedEvent | ThreadRestoredEvent;
        export interface TimelineLinkSuggestion {
            id?: string;
            identifier: string;
            candidates?: TimelineLinkedEntity[];
        }
        export interface TimelineLinkedEntity {
            entity_id: string;
            /**
             * Entity schema slug, e.g. "opportunity"
             */
            schema?: string;
        }
        export interface UnreadCountBuckets {
            /**
             * example:
             * 14
             */
            unread: number;
            /**
             * Organization scope only.
             * example:
             * 12
             */
            drafts?: number;
            /**
             * Organization scope only.
             * example:
             * 1
             */
            unassigned?: number;
            /**
             * Organization scope only.
             * example:
             * 3
             */
            spam?: number;
            /**
             * Organization scope with actor `user` only. Threads in the caller's Recently viewed list that the
             * caller has not read, counted the way that folder lists them under "All inboxes" with the Unread
             * filter on (the sidebar address selection does not apply). 0 when `inbox-recently-viewed` is off
             * for the org or the list is empty. Absent for actor `organization`.
             *
             * example:
             * 2
             */
            recent?: number;
        }
        export interface UnreadCountScope {
            /**
             * Caller-chosen key for this scope. Echoed back as the key in `counts`, so it is how the
             * caller matches a number to the sidebar row it belongs to. Must be unique within the
             * request; duplicates are refused rather than silently collapsed.
             *
             * example:
             * inbox-support
             */
            name: string;
            /**
             * Decides which buckets come back, and whether `q` is required. `organization` returns all
             * four buckets, each compiled from its folder, and takes no `q`. `shared_inbox` and `saved_view`
             * return `unread` alone. A `saved_view` scope names its view with `view_id`;
             * a `shared_inbox` scope needs only its `inbox_id`, since the query follows from the type.
             *
             * A `shared_inbox` scope additionally requires `actor: organization` and is refused with a
             * 400 otherwise. A shared inbox is an organization-level construct — selecting one always
             * switches the mailbox to the organization — so it has no per-user read state and the
             * combination would compute a number no surface renders. `saved_view` accepts either actor,
             * because a view's own configuration names its mailbox.
             *
             */
            type: "organization" | "shared_inbox" | "saved_view";
            /**
             * The scope's query, in Lucene syntax, as passed to `threads:search` for the same scope. The
             * server adds the read-state condition and nothing else, so the count matches that list.
             *
             * Accepted for `shared_inbox` and `saved_view`; rejected for `organization`.
             *
             * Ignored for `shared_inbox`, and for a `saved_view` whose `view_id` resolves.
             *
             * example:
             * _tags.keyword:inbox AND !_tags.keyword:trash
             */
            q?: string;
            /**
             * The id of the saved view this scope counts. The server reads that view and compiles the same
             * query the thread list runs for it, so the count and the list cannot describe the view
             * differently.
             *
             * Required for `saved_view` scopes unless `q` is supplied instead; rejected for the other two
             * types. A `shared_inbox` scope needs no predicate field at all, because its query follows from
             * the type and its `inbox_id`. An `organization` scope compiles from its folders.
             *
             * The view's own shared-inbox filter is read from the stored view, so `inbox_id` need not be
             * sent alongside this.
             *
             * A view that is missing or unreadable, sent without a `q`, puts the scope in `omitted`.
             *
             * example:
             * 3f34ce73-089c-4d45-a5ee-c161234e41c3
             */
            view_id?: string;
            /**
             * Shared inbox ids, resolved to bucket ids the same way `threads:search` resolves them.
             */
            inbox_id?: /* Shared inbox ids, resolved to bucket ids the same way `threads:search` resolves them. */ string | string[];
        }
        export interface UnreadCountsPayload {
            /**
             * Which read state to count against — the org's or the calling user's. Same meaning as
             * `getUnread`'s path parameter, and unrelated to a scope's `type`.
             *
             */
            actor: "organization" | "user";
            /**
             * The addresses selected in the address filter, applied to the `organization` scope only.
             *
             * Not a request-level restriction, despite arriving at request level. A `shared_inbox`
             * scope's badge belongs to the sidebar inbox, whose list sends no address filter, and a
             * `saved_view` ignores the address lens entirely. Applying this to
             * either would make the badge answer a narrower question than the list beneath it.
             *
             */
            email_filter?: string[];
            /**
             * The caller's group ids, as `group_<id>`, with the same meaning and constraints as on
             * `threads:search`. Read when a scope carries a `view` or an organization scope is present. Entries not matching
             * `group_<id>` are dropped. Not an authorization input.
             *
             */
            user_groups?: string[];
            scopes: [
                UnreadCountScope,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?,
                UnreadCountScope?
            ];
        }
        export interface UnreadCountsResult {
            /**
             * Always `true`; kept because older clients hide every badge when it is false or missing.
             *
             * example:
             * true
             */
            enabled: boolean;
            /**
             * One entry per scope, keyed by the scope's `name`. A scope whose predicate could not be
             * built is **absent** rather than zero, because a zero badge is a claim about the mailbox
             * and an absent one is a claim about the request.
             *
             */
            counts: {
                [name: string]: UnreadCountBuckets;
            };
            /**
             * Names of scopes that were accepted but could not be counted. Each appears here and is
             * absent from `counts`, so an omission is distinguishable from a mis-spelled scope name.
             *
             * Causes, not distinguishable from this field: a `shared_inbox` scope whose ids matched no
             * bucket, or a missing or unreadable `view_id` sent without a `q`.
             *
             */
            omitted?: string[];
        }
        export interface WebsiteChatErrorResponse {
            /**
             * example:
             * 409
             */
            status?: number;
            /**
             * example:
             * Another person has already accepted the chat
             */
            error?: string;
            code?: "CHAT_INVALID_REQUEST" | "NOT_A_WEBSITE_CHAT" | "CHAT_ALREADY_ACCEPTED" | "CHAT_ENDED" | "CHAT_USER_REQUIRED" | "CHAT_UNAVAILABLE";
            /**
             * With `CHAT_ALREADY_ACCEPTED`, the user ID of the person who has the chat
             * example:
             * 206801
             */
            accepted_by?: string;
        }
        /**
         * A plain-text answer on a website chat. Subject, html, from and to are ignored; attachments, cc and bcc are
         * refused.
         *
         */
        export type WebsiteChatMessageRequestParams = /**
         * A plain-text answer on a website chat. Subject, html, from and to are ignored; attachments, cc and bcc are
         * refused.
         *
         */
        {
            [name: string]: any;
            /**
             * Optional when `thread` is given.
             */
            channel: "website_chat";
            /**
             * Entity ID of the chat's thread. `thread` or `parent_id` must be provided.
             * example:
             * 1c1a2bd0-6ee5-4f1e-9d6f-0d3e7c7c1a11
             */
            thread?: string;
            /**
             * Entity ID of a message of the chat. Its thread is used when `thread` is omitted, and must be `thread` when both are given.
             * example:
             * 44d7a3eb-0cce-4bd3-a7cd-0b3e652de0c2
             */
            parent_id?: string;
            /**
             * example:
             * Guten Tag, ich helfe dir gerne weiter.
             */
            text: string;
            /**
             * Chosen by the client for each message and sent again on a retry: the message is then stored once, and the
             * answer is the stored one.
             *
             * example:
             * 0b9c1f52-5a35-4b57-9a1e-0f8d2f1c7a66
             */
            client_message_id?: string;
        } | {
            [name: string]: any;
            /**
             * Optional when `thread` is given.
             */
            channel?: "website_chat";
            /**
             * Entity ID of the chat's thread. `thread` or `parent_id` must be provided.
             * example:
             * 1c1a2bd0-6ee5-4f1e-9d6f-0d3e7c7c1a11
             */
            thread: string;
            /**
             * Entity ID of a message of the chat. Its thread is used when `thread` is omitted, and must be `thread` when both are given.
             * example:
             * 44d7a3eb-0cce-4bd3-a7cd-0b3e652de0c2
             */
            parent_id?: string;
            /**
             * example:
             * Guten Tag, ich helfe dir gerne weiter.
             */
            text: string;
            /**
             * Chosen by the client for each message and sent again on a retry: the message is then stored once, and the
             * answer is the stored one.
             *
             * example:
             * 0b9c1f52-5a35-4b57-9a1e-0f8d2f1c7a66
             */
            client_message_id?: string;
        };
        export interface WebsiteChatState {
            chat_state: /**
             * `waiting` until a person accepts the chat, then `person`, and `ended` once either side ended it or the visitor
             * stopped answering.
             *
             */
            WebsiteChatStateValue;
            /**
             * When the visitor asked for a person
             */
            chat_waiting_since?: string; // date-time
            /**
             * User ID of who accepted the chat
             * example:
             * 206801
             */
            chat_accepted_by?: string;
            /**
             * When the chat was accepted
             */
            chat_accepted_at?: string; // date-time
        }
        /**
         * `waiting` until a person accepts the chat, then `person`, and `ended` once either side ended it or the visitor
         * stopped answering.
         *
         */
        export type WebsiteChatStateValue = "waiting" | "person" | "ended";
        export interface WhatsAppErrorResponse {
            /**
             * example:
             * 409
             */
            status?: number;
            /**
             * example:
             * The 24-hour reply window has closed. WhatsApp only allows replies within 24 hours of the customer's last message.
             */
            error?: string;
            code?: "WHATSAPP_INVALID_REQUEST" | "WHATSAPP_THREAD_MISMATCH" | "WHATSAPP_NOT_A_WHATSAPP_THREAD" | "WHATSAPP_NOT_ACTIVATED" | "WHATSAPP_WINDOW_CLOSED" | "WHATSAPP_NOT_CONNECTED" | "WHATSAPP_FILE_NOT_SUPPORTED" | "WHATSAPP_FILE_NOT_SENT" | "WHATSAPP_SEND_FAILED" | "WHATSAPP_SEND_UNKNOWN" | "WHATSAPP_CONFLICT" | "WHATSAPP_TEMPLATE_UNAVAILABLE" | "WHATSAPP_TEMPLATE_CHANGED" | "WHATSAPP_TEMPLATE_VARIABLES" | "WHATSAPP_TEMPLATE_UNANSWERED" | "WHATSAPP_TEMPLATE_STORE_FAILED" | "WHATSAPP_PAYMENT_REQUIRED";
            /**
             * Meta's error code, only with `WHATSAPP_SEND_FAILED` and only when Meta itself refused the message.
             * example:
             * 131037
             */
            meta_code?: number;
            /**
             * Only with `WHATSAPP_TEMPLATE_VARIABLES`. The keys of the variables to correct.
             * example:
             * [
             *   "last_name"
             * ]
             */
            variables?: string[];
            /**
             * Only with `WHATSAPP_TEMPLATE_UNANSWERED`. When the unanswered template was sent, for `confirm_repeat_of`.
             * example:
             * 2026-11-27T10:00:00.000Z
             */
            whatsapp_template_sent_at?: string;
        }
        /**
         * A text, or one photo or PDF with an optional caption, or an approved `template`, on a WhatsApp thread. The business number and the customer come from the thread, never
         * from the request; subject, html, from and to are ignored. Allowed only within 24 hours of the customer's
         * last message (`customer_window_expires_at` on the thread), else 409 `WHATSAPP_WINDOW_CLOSED`;
         * a template at any time.
         *
         */
        export interface WhatsAppMessageRequestParams {
            [name: string]: any;
            channel: "whatsapp";
            /**
             * Entity ID of the WhatsApp thread to reply on. `thread` or `parent_id` must be provided.
             * example:
             * 1c1a2bd0-6ee5-4f1e-9d6f-0d3e7c7c1a11
             */
            thread?: string;
            /**
             * Entity ID of the message replied to. Its thread is used when `thread` is omitted, and must be `thread` when both are given (else 400 `WHATSAPP_THREAD_MISMATCH`).
             * example:
             * 44d7a3eb-0cce-4bd3-a7cd-0b3e652de0c2
             */
            parent_id?: string;
            /**
             * The message, or the caption (up to 1024 characters) of `file`. Required without `file`. No cc or bcc.
             * example:
             * Hallo Erika, dein Zählerstand ist angekommen.
             */
            text?: string;
            /**
             * One file entity to send: a JPEG or PNG of up to 5 MB or a PDF of up to 25 MB, else 400
             * `WHATSAPP_FILE_NOT_SUPPORTED`. The caller must be able to view it. It stays private: its content is
             * handed to WhatsApp, never a link.
             *
             */
            file?: {
                /**
                 * Exactly one file, else 400 `WHATSAPP_INVALID_REQUEST`.
                 */
                $relation?: {
                    /**
                     * example:
                     * 8f0a1c52-0c3e-4a0e-9a51-1f0c5f0b7f11
                     */
                    entity_id?: string;
                }[];
            };
            /**
             * The client's own ID of this message, unique within the thread. A request with an ID that was used before
             * sends nothing: it returns the message sent then, or 502 `WHATSAPP_SEND_UNKNOWN` while that one's outcome is
             * open. An ID is free again when the message was certainly not sent. Kept for 7 days.
             *
             * example:
             * 0b7f2a0e-5b1c-4a53-9a43-3f6f0c8f7a10
             */
            send_id?: string;
            template?: {
                /**
                 * ID of the template.
                 * example:
                 * 7b0f6c1e-3f0e-4a56-9f0c-2f4f7f0a9d11
                 */
                id: string;
                /**
                 * The version the user saw. Refused with 409 `WHATSAPP_TEMPLATE_CHANGED` when another one is approved now.
                 * example:
                 * 3
                 */
                version: number;
                /**
                 * A value for each variable of the template, by its key; empty when it has none. Values are trimmed and
                 * must not be empty, have more than 1024 characters or contain line breaks, tabs or 4 spaces in a row,
                 * and the filled-in body has at most 1024 characters. Else 400 `WHATSAPP_TEMPLATE_VARIABLES` with the keys to correct in `variables`.
                 *
                 * example:
                 * {
                 *   "last_name": "Musterfrau"
                 * }
                 */
                variables: {
                    [name: string]: string;
                };
                /**
                 * Send the template although the customer has not answered the last one (else 409
                 * `WHATSAPP_TEMPLATE_UNANSWERED`). The thread's `whatsapp_template_sent_at` as the user saw it: it does
                 * not confirm a repeat of a template somebody else has sent since.
                 *
                 * example:
                 * 2026-11-27T10:00:00.000Z
                 */
                confirm_repeat_of?: string;
            };
        }
        export interface WhatsAppUsage {
            /**
             * example:
             * 2026-12
             */
            month: string;
            /**
             * Start of the month, included.
             */
            from: string; // date-time
            /**
             * End of the month, not included.
             */
            to: string; // date-time
            /**
             * example:
             * Europe/Berlin
             */
            time_zone: string;
            totals: WhatsAppUsageCounts;
            /**
             * Per business number with messages in the month, also numbers that are no longer connected.
             */
            numbers: {
                /**
                 * The business number as it is stored on the messages.
                 * example:
                 * +49 221 1234567
                 */
                address: string;
                /**
                 * Messages customers sent, by the time WhatsApp gives them.
                 */
                received: number;
                /**
                 * Messages WhatsApp accepted from epilot. The sum of `sent_by_people`, `sent_by_ai` and `sent_automatically`. A reply that was refused at once is not stored and not counted.
                 */
                sent: number;
                /**
                 * Of `sent`, those stored with a user, also when a service sent them in the name of one.
                 */
                sent_by_people: number;
                /**
                 * Of `sent`, those an AI agent sent.
                 */
                sent_by_ai: number;
                /**
                 * Of `sent`, those with neither a user nor an AI agent, for example through the API.
                 */
                sent_automatically: number;
                /**
                 * Of `sent`, the approved templates, whoever sent them.
                 */
                templates: number;
                /**
                 * Of `sent`, those WhatsApp reported as failed later.
                 */
                not_delivered: number;
            }[];
        }
        export interface WhatsAppUsageCounts {
            /**
             * Messages customers sent, by the time WhatsApp gives them.
             */
            received: number;
            /**
             * Messages WhatsApp accepted from epilot. The sum of `sent_by_people`, `sent_by_ai` and `sent_automatically`. A reply that was refused at once is not stored and not counted.
             */
            sent: number;
            /**
             * Of `sent`, those stored with a user, also when a service sent them in the name of one.
             */
            sent_by_people: number;
            /**
             * Of `sent`, those an AI agent sent.
             */
            sent_by_ai: number;
            /**
             * Of `sent`, those with neither a user nor an AI agent, for example through the API.
             */
            sent_automatically: number;
            /**
             * Of `sent`, the approved templates, whoever sent them.
             */
            templates: number;
            /**
             * Of `sent`, those WhatsApp reported as failed later.
             */
            not_delivered: number;
        }
        export interface WhatsAppUsagePerPerson {
            /**
             * example:
             * 2026-12
             */
            month: string;
            /**
             * - `on`: the organization has switched the numbers on
             * - `off`: it has not
             * - `unavailable`: the setting could not be read
             *
             */
            state: "on" | "off" | "unavailable";
            /**
             * Users with sent messages, in the order of their ids. Only with `on`, and missing when the messages could not be counted. Users can belong to another organization that answers for this one.
             */
            items?: {
                /**
                 * example:
                 * 11000902
                 */
                user_id: string;
                sent: number;
            }[];
        }
        export interface WorkflowStartedEvent {
            type: "WORKFLOW_STARTED";
            /**
             * ID of the workflow/flow execution that was started
             */
            workflow_id?: string;
            /**
             * Name of the workflow that was started
             */
            workflow_name?: string;
        }
    }
}
export declare namespace Paths {
    namespace AcceptChat {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Schemas.WebsiteChatState;
            export type $400 = Components.Schemas.WebsiteChatErrorResponse;
            export interface $403 {
            }
            export type $409 = Components.Schemas.WebsiteChatErrorResponse;
            export type $503 = Components.Schemas.WebsiteChatErrorResponse;
        }
    }
    namespace AssignThread {
        namespace Parameters {
            export type ConfirmedWarning = boolean;
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            confirmed_warning?: Parameters.ConfirmedWarning;
        }
        /**
         * Entities which thread is assigned to
         */
        export type RequestBody = {
            /**
             * Entity slug
             * example:
             * contact
             */
            slug?: string;
            /**
             * Entity ID
             * example:
             * 3f34ce73-089c-4d45-a5ee-c161234e41c3
             */
            entity_id?: string;
            /**
             * Organization ID
             * example:
             * 206801
             */
            org_id?: string;
            /**
             * To indicate this is main entity
             * example:
             * true
             */
            is_main_entity?: boolean;
        }[];
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace AssignUsers {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        /**
         * User IDs of users assigned to thread
         */
        export interface RequestBody {
            /**
             * IDs of users assigned to thread
             */
            assigned_to?: string[];
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace AssignUsersV2 {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface RequestBody {
            /**
             * User IDs of users to add to thread
             */
            add: string[];
            /**
             * User IDs of users to remove from thread
             */
            remove: string[];
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace BulkAssignThreads {
        export type RequestBody = Components.Schemas.BulkActionsPayloadWithScopes;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace BulkMoveThreads {
        export type RequestBody = Components.Schemas.BulkActionsPayloadWithScopes;
        namespace Responses {
            export type $200 = Components.Schemas.BulkActionsResponse;
            export interface $403 {
            }
            export type $422 = Components.Schemas.BulkActionsResponse;
        }
    }
    namespace CreateDraft {
        export type RequestBody = Components.Schemas.MessageRequestParams;
        namespace Responses {
            export interface $201 {
                /**
                 * Entity ID
                 * example:
                 * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                 */
                _id: string;
                /**
                 * Entity title
                 */
                _title: string;
                /**
                 * Organization ID the entity belongs to
                 * example:
                 * 206801
                 */
                _org: string;
                /**
                 * URL-friendly identifier for the entity schema
                 * example:
                 * message
                 */
                _schema: string;
                /**
                 * Entity tags
                 * example:
                 * [
                 *   "pricing",
                 *   "INBOX"
                 * ]
                 */
                _tags?: string[];
                /**
                 * Created date
                 * example:
                 * 2021-02-09T12:41:43.662Z
                 */
                _created_at: string; // date-time
                /**
                 * Updated date
                 * example:
                 * 2021-02-10T09:14:31.990Z
                 */
                _updated_at: string; // date-time
                /**
                 * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
                 */
                message_id?: string;
                /**
                 * User ID of user sends the message.
                 * example:
                 * 206801
                 */
                sender?: string;
                /**
                 * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
                 *
                 */
                sent_by?: "ai_agent" | "visitor" | "agent" | "system";
                /**
                 * User ID of the user who last updated (edited) the message. Set for drafts on each save.
                 * example:
                 * 206801
                 */
                updated_by?: string;
                /**
                 * Subject
                 * example:
                 * Request for solar panel price
                 */
                subject: string;
                /**
                 * HTML body
                 * example:
                 * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
                 */
                html?: string;
                /**
                 * Text body
                 * example:
                 * We at ABC GmbH would like to request a price quote for the solar panel.
                 */
                text?: string;
                from: Components.Schemas.Address;
                reply_to?: Components.Schemas.Address;
                /**
                 * To email addresses
                 */
                to?: Components.Schemas.Address[];
                /**
                 * Cc email addresses
                 */
                cc?: Components.Schemas.Address[];
                /**
                 * Bcc email addresses
                 */
                bcc?: Components.Schemas.Address[];
                file?: /* Message attachments */ Components.Schemas.AttachmentsRelation;
                /**
                 * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
                 *
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                references?: string;
                /**
                 * In-Reply-To header. Value is the `message_id` of parent message.
                 *
                 * example:
                 * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                in_reply_to?: string;
                /**
                 * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
                 */
                whatsapp_template?: {
                    id?: string;
                    name?: string;
                    version?: number;
                    /**
                     * Quick replies the customer can tap.
                     */
                    buttons?: string[];
                };
                /**
                 * User ID of user read the message.
                 * example:
                 * [
                 *   "206801",
                 *   "200109"
                 * ]
                 */
                user_read_message?: string[];
                /**
                 * Organization ID of organization read the message.
                 * example:
                 * [
                 *   "789372",
                 *   "210291"
                 * ]
                 */
                org_read_message?: string[];
                /**
                 * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
                 * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
                 * not given the consent the template names. When it is the only status, the email was not sent at all.
                 *
                 */
                send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
                /**
                 * Message type
                 */
                type?: "SENT" | "RECEIVED";
                /**
                 * Template ID used for sending message.
                 * example:
                 * 3f34ce73-089c-4d45-a5ee-c161234e41c3
                 */
                template_id?: string;
                /**
                 * The targeting campaign a campaign send (`source` campaign) belongs to.
                 * example:
                 * 5da0a718-c822-403d-9f5d-20d4584e0528
                 */
                campaign_id?: string;
                /**
                 * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
                 * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
                 *
                 * example:
                 * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
                 */
                list_unsubscribe_url?: string;
            }
            export interface $403 {
            }
        }
    }
    namespace DeleteMessage {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace DeleteThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace DismissThreadLinkSuggestions {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface RequestBody {
            /**
             * Suggestions to dismiss candidates of. Omit for every pending suggestion on the thread.
             */
            suggestion_ids?: string[];
            /**
             * Candidates to dismiss. Omit to dismiss every pending candidate of the selected suggestions.
             */
            entity_ids?: string[];
        }
        namespace Responses {
            export interface $200 {
                /**
                 * IDs of the suggestions that had at least one candidate dismissed
                 */
                dismissed: string[];
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace EndChat {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Schemas.WebsiteChatState;
            export type $400 = Components.Schemas.WebsiteChatErrorResponse;
            export interface $403 {
            }
            export type $503 = Components.Schemas.WebsiteChatErrorResponse;
        }
    }
    namespace GetAssigneeWorkload {
        export type RequestBody = Components.Schemas.AssigneeWorkloadParams;
        namespace Responses {
            export type $200 = Components.Schemas.AssigneeWorkloadResults;
            export interface $403 {
            }
        }
    }
    namespace GetMessage {
        namespace Parameters {
            /**
             * example:
             * 4d74976d-fb64-47fd-85e2-65eea140f5eb
             */
            export type Id = string;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 4d74976d-fb64-47fd-85e2-65eea140f5eb
             */
            Parameters.Id;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * Entity ID
                 * example:
                 * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                 */
                _id: string;
                /**
                 * Entity title
                 */
                _title: string;
                /**
                 * Organization ID the entity belongs to
                 * example:
                 * 206801
                 */
                _org: string;
                /**
                 * URL-friendly identifier for the entity schema
                 * example:
                 * message
                 */
                _schema: string;
                /**
                 * Entity tags
                 * example:
                 * [
                 *   "pricing",
                 *   "INBOX"
                 * ]
                 */
                _tags?: string[];
                /**
                 * Created date
                 * example:
                 * 2021-02-09T12:41:43.662Z
                 */
                _created_at: string; // date-time
                /**
                 * Updated date
                 * example:
                 * 2021-02-10T09:14:31.990Z
                 */
                _updated_at: string; // date-time
                /**
                 * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
                 */
                message_id?: string;
                /**
                 * User ID of user sends the message.
                 * example:
                 * 206801
                 */
                sender?: string;
                /**
                 * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
                 *
                 */
                sent_by?: "ai_agent" | "visitor" | "agent" | "system";
                /**
                 * User ID of the user who last updated (edited) the message. Set for drafts on each save.
                 * example:
                 * 206801
                 */
                updated_by?: string;
                /**
                 * Subject
                 * example:
                 * Request for solar panel price
                 */
                subject: string;
                /**
                 * HTML body
                 * example:
                 * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
                 */
                html?: string;
                /**
                 * Text body
                 * example:
                 * We at ABC GmbH would like to request a price quote for the solar panel.
                 */
                text?: string;
                from: Components.Schemas.Address;
                reply_to?: Components.Schemas.Address;
                /**
                 * To email addresses
                 */
                to?: Components.Schemas.Address[];
                /**
                 * Cc email addresses
                 */
                cc?: Components.Schemas.Address[];
                /**
                 * Bcc email addresses
                 */
                bcc?: Components.Schemas.Address[];
                file?: /* Message attachments */ Components.Schemas.AttachmentsRelation;
                /**
                 * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
                 *
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                references?: string;
                /**
                 * In-Reply-To header. Value is the `message_id` of parent message.
                 *
                 * example:
                 * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                in_reply_to?: string;
                /**
                 * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
                 */
                whatsapp_template?: {
                    id?: string;
                    name?: string;
                    version?: number;
                    /**
                     * Quick replies the customer can tap.
                     */
                    buttons?: string[];
                };
                /**
                 * User ID of user read the message.
                 * example:
                 * [
                 *   "206801",
                 *   "200109"
                 * ]
                 */
                user_read_message?: string[];
                /**
                 * Organization ID of organization read the message.
                 * example:
                 * [
                 *   "789372",
                 *   "210291"
                 * ]
                 */
                org_read_message?: string[];
                /**
                 * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
                 * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
                 * not given the consent the template names. When it is the only status, the email was not sent at all.
                 *
                 */
                send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
                /**
                 * Message type
                 */
                type?: "SENT" | "RECEIVED";
                /**
                 * Template ID used for sending message.
                 * example:
                 * 3f34ce73-089c-4d45-a5ee-c161234e41c3
                 */
                template_id?: string;
                /**
                 * The targeting campaign a campaign send (`source` campaign) belongs to.
                 * example:
                 * 5da0a718-c822-403d-9f5d-20d4584e0528
                 */
                campaign_id?: string;
                /**
                 * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
                 * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
                 *
                 * example:
                 * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
                 */
                list_unsubscribe_url?: string;
            }
            export interface $302 {
            }
            export interface $403 {
            }
        }
    }
    namespace GetMessageEml {
        namespace Parameters {
            /**
             * example:
             * 4d74976d-fb64-47fd-85e2-65eea140f5eb
             */
            export type Id = string;
            export type Redirect = boolean;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 4d74976d-fb64-47fd-85e2-65eea140f5eb
             */
            Parameters.Id;
        }
        export interface QueryParameters {
            redirect?: Parameters.Redirect;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * Temporary link to download the EML file (expires in 15 minutes)
                 */
                download_url: string;
            }
            export interface $302 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetMessageV2 {
        namespace Parameters {
            /**
             * example:
             * 4d74976d-fb64-47fd-85e2-65eea140f5eb
             */
            export type Id = string;
        }
        export interface PathParameters {
            id: /**
             * example:
             * 4d74976d-fb64-47fd-85e2-65eea140f5eb
             */
            Parameters.Id;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * Entity ID
                 * example:
                 * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                 */
                _id: string;
                /**
                 * Entity title
                 */
                _title: string;
                /**
                 * Organization ID the entity belongs to
                 * example:
                 * 206801
                 */
                _org: string;
                /**
                 * URL-friendly identifier for the entity schema
                 * example:
                 * message
                 */
                _schema: string;
                /**
                 * Entity tags
                 * example:
                 * [
                 *   "pricing",
                 *   "INBOX"
                 * ]
                 */
                _tags?: string[];
                /**
                 * Created date
                 * example:
                 * 2021-02-09T12:41:43.662Z
                 */
                _created_at: string; // date-time
                /**
                 * Updated date
                 * example:
                 * 2021-02-10T09:14:31.990Z
                 */
                _updated_at: string; // date-time
                /**
                 * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
                 */
                message_id?: string;
                /**
                 * User ID of user sends the message.
                 * example:
                 * 206801
                 */
                sender?: string;
                /**
                 * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
                 *
                 */
                sent_by?: "ai_agent" | "visitor" | "agent" | "system";
                /**
                 * User ID of the user who last updated (edited) the message. Set for drafts on each save.
                 * example:
                 * 206801
                 */
                updated_by?: string;
                /**
                 * Subject
                 * example:
                 * Request for solar panel price
                 */
                subject: string;
                /**
                 * HTML body
                 * example:
                 * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
                 */
                html?: string;
                /**
                 * Text body
                 * example:
                 * We at ABC GmbH would like to request a price quote for the solar panel.
                 */
                text?: string;
                from: Components.Schemas.Address;
                reply_to?: Components.Schemas.Address;
                /**
                 * To email addresses
                 */
                to?: Components.Schemas.Address[];
                /**
                 * Cc email addresses
                 */
                cc?: Components.Schemas.Address[];
                /**
                 * Bcc email addresses
                 */
                bcc?: Components.Schemas.Address[];
                file?: /* Message attachments */ Components.Schemas.AttachmentsRelation;
                /**
                 * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
                 *
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                references?: string;
                /**
                 * In-Reply-To header. Value is the `message_id` of parent message.
                 *
                 * example:
                 * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                in_reply_to?: string;
                /**
                 * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
                 */
                whatsapp_template?: {
                    id?: string;
                    name?: string;
                    version?: number;
                    /**
                     * Quick replies the customer can tap.
                     */
                    buttons?: string[];
                };
                /**
                 * User ID of user read the message.
                 * example:
                 * [
                 *   "206801",
                 *   "200109"
                 * ]
                 */
                user_read_message?: string[];
                /**
                 * Organization ID of organization read the message.
                 * example:
                 * [
                 *   "789372",
                 *   "210291"
                 * ]
                 */
                org_read_message?: string[];
                /**
                 * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
                 * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
                 * not given the consent the template names. When it is the only status, the email was not sent at all.
                 *
                 */
                send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
                /**
                 * Message type
                 */
                type?: "SENT" | "RECEIVED";
                /**
                 * Template ID used for sending message.
                 * example:
                 * 3f34ce73-089c-4d45-a5ee-c161234e41c3
                 */
                template_id?: string;
                /**
                 * The targeting campaign a campaign send (`source` campaign) belongs to.
                 * example:
                 * 5da0a718-c822-403d-9f5d-20d4584e0528
                 */
                campaign_id?: string;
                /**
                 * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
                 * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
                 *
                 * example:
                 * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
                 */
                list_unsubscribe_url?: string;
                /**
                 * Entity-link suggestions recorded when the message arrived: identifiers that matched entities of different customers, so none was linked automatically.
                 */
                link_suggestions?: Components.Schemas.LinkSuggestion[];
                /**
                 * The identifier fields this message was auto-linked by, as `<entity schema>:<attribute>` (e.g. `contact:customer_number`). Recorded once linking ran with expanded identifiers, so the settings can show how often each field links emails.
                 * example:
                 * [
                 *   "contact:customer_number",
                 *   "contract:lima_contract_ref"
                 * ]
                 */
                auto_link_fields?: string[];
                /**
                 * If true then html is not provided and must be downloaded using the html_download_url
                 */
                html_omitted?: boolean;
                /**
                 * HTML body download URL
                 * example:
                 * https://s3.eu-central-1.amazonaws.com/epilot-attachments/3f34ce73-089c-4d45-a5ee-c161234e41c3/3f34ce73-089c-4d45-a5ee-c161234e41c3.html
                 */
                html_download_url?: string;
            }
            export interface $403 {
            }
        }
    }
    namespace GetThreadSummary {
        namespace Parameters {
            export type Id = string;
            export type MessageId = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            message_id?: Parameters.MessageId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ThreadSummary;
            export type $202 = Components.Schemas.ThreadSummary;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace GetThreadTimeline {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ThreadTimeline;
            export interface $403 {
            }
        }
    }
    namespace GetUnread {
        namespace Parameters {
            export type Actor = "organization" | "user";
            export type EmailFilter = string[] | string;
        }
        export interface PathParameters {
            actor: Parameters.Actor;
        }
        export interface QueryParameters {
            email_filter?: Parameters.EmailFilter;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * Total of unread messages
                 * example:
                 * 14
                 */
                count: number;
                /**
                 * Total of unread messages
                 * example:
                 * 0
                 */
                unread?: number;
                /**
                 * Total of drafts messages
                 * example:
                 * 12
                 */
                drafts?: number;
                /**
                 * Total of unassigned messages
                 * example:
                 * 1
                 */
                unassigned?: number;
                /**
                 * Total of spam messages
                 * example:
                 * 3
                 */
                spam?: number;
            }
            export interface $403 {
            }
        }
    }
    namespace GetUnreadCounts {
        export type RequestBody = Components.Schemas.UnreadCountsPayload;
        namespace Responses {
            export type $200 = Components.Schemas.UnreadCountsResult;
            export interface $400 {
            }
            export interface $403 {
            }
        }
    }
    namespace GetWhatsAppUsage {
        namespace Parameters {
            /**
             * example:
             * 2026-12
             */
            export type Month = string; // ^20\d{2}-(0[1-9]|1[0-2])$
        }
        export interface QueryParameters {
            month: /**
             * example:
             * 2026-12
             */
            Parameters.Month /* ^20\d{2}-(0[1-9]|1[0-2])$ */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppUsage;
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $502 {
            }
        }
    }
    namespace GetWhatsAppUsagePerPerson {
        namespace Parameters {
            /**
             * example:
             * 2026-12
             */
            export type Month = string; // ^20\d{2}-(0[1-9]|1[0-2])$
        }
        export interface QueryParameters {
            month: /**
             * example:
             * 2026-12
             */
            Parameters.Month /* ^20\d{2}-(0[1-9]|1[0-2])$ */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppUsagePerPerson;
            export interface $400 {
            }
            export interface $403 {
            }
        }
    }
    namespace MarkReadMessage {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace MarkReadMessageV2 {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = Components.Schemas.ReadMessagePayload;
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace MarkReadThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace MarkReadThreadV2 {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = Components.Schemas.ReadMessagePayload;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace MarkThreadAsDone {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $400 {
            }
        }
    }
    namespace MarkThreadAsOpen {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $400 {
            }
        }
    }
    namespace MarkUnreadMessage {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace MarkUnreadMessageV2 {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = Components.Schemas.ReadMessagePayload;
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace MarkUnreadThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace MarkUnreadThreadV2 {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = Components.Schemas.ReadMessagePayload;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace MoveThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = Components.Schemas.MoveThreadPayload;
        namespace Responses {
            export interface $204 {
            }
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace PinThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $400 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
        }
    }
    namespace RecordThreadView {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $400 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace RestoreThreadLinkSuggestions {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface RequestBody {
            /**
             * Suggestions to restore candidates of. Omit for every suggestion on the thread.
             */
            suggestion_ids?: string[];
            /**
             * Candidates to restore. Omit to restore every dismissed candidate of the selected suggestions.
             */
            entity_ids?: string[];
        }
        namespace Responses {
            export interface $200 {
                /**
                 * IDs of the suggestions that had at least one candidate restored
                 */
                restored: string[];
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace SearchIds {
        export type RequestBody = Components.Schemas.SearchIDParams;
        namespace Responses {
            export interface $200 {
                /**
                 * Total of matched threads
                 * example:
                 * 14
                 */
                hits: number;
                /**
                 * Matched threads ids
                 */
                results: string[];
            }
            export interface $403 {
            }
        }
    }
    namespace SearchMessages {
        export type RequestBody = Components.Schemas.SearchParamsV2;
        namespace Responses {
            export interface $200 {
                /**
                 * Total of matched messages
                 * example:
                 * 14
                 */
                hits: number;
                /**
                 * Matched messages
                 */
                results: {
                    /**
                     * Entity ID
                     * example:
                     * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                     */
                    _id: string;
                    /**
                     * Entity title
                     */
                    _title: string;
                    /**
                     * Organization ID the entity belongs to
                     * example:
                     * 206801
                     */
                    _org: string;
                    /**
                     * URL-friendly identifier for the entity schema
                     * example:
                     * message
                     */
                    _schema: string;
                    /**
                     * Entity tags
                     * example:
                     * [
                     *   "pricing",
                     *   "INBOX"
                     * ]
                     */
                    _tags?: string[];
                    /**
                     * Created date
                     * example:
                     * 2021-02-09T12:41:43.662Z
                     */
                    _created_at: string; // date-time
                    /**
                     * Updated date
                     * example:
                     * 2021-02-10T09:14:31.990Z
                     */
                    _updated_at: string; // date-time
                    /**
                     * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
                     * example:
                     * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
                     */
                    message_id?: string;
                    /**
                     * User ID of user sends the message.
                     * example:
                     * 206801
                     */
                    sender?: string;
                    /**
                     * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
                     *
                     */
                    sent_by?: "ai_agent" | "visitor" | "agent" | "system";
                    /**
                     * User ID of the user who last updated (edited) the message. Set for drafts on each save.
                     * example:
                     * 206801
                     */
                    updated_by?: string;
                    /**
                     * Subject
                     * example:
                     * Request for solar panel price
                     */
                    subject: string;
                    /**
                     * HTML body
                     * example:
                     * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
                     */
                    html?: string;
                    /**
                     * Text body
                     * example:
                     * We at ABC GmbH would like to request a price quote for the solar panel.
                     */
                    text?: string;
                    from: Components.Schemas.Address;
                    reply_to?: Components.Schemas.Address;
                    /**
                     * To email addresses
                     */
                    to?: Components.Schemas.Address[];
                    /**
                     * Cc email addresses
                     */
                    cc?: Components.Schemas.Address[];
                    /**
                     * Bcc email addresses
                     */
                    bcc?: Components.Schemas.Address[];
                    file?: /* Message attachments */ Components.Schemas.AttachmentsRelation;
                    /**
                     * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
                     *
                     * example:
                     * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                     */
                    references?: string;
                    /**
                     * In-Reply-To header. Value is the `message_id` of parent message.
                     *
                     * example:
                     * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                     */
                    in_reply_to?: string;
                    /**
                     * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
                     */
                    whatsapp_template?: {
                        id?: string;
                        name?: string;
                        version?: number;
                        /**
                         * Quick replies the customer can tap.
                         */
                        buttons?: string[];
                    };
                    /**
                     * User ID of user read the message.
                     * example:
                     * [
                     *   "206801",
                     *   "200109"
                     * ]
                     */
                    user_read_message?: string[];
                    /**
                     * Organization ID of organization read the message.
                     * example:
                     * [
                     *   "789372",
                     *   "210291"
                     * ]
                     */
                    org_read_message?: string[];
                    /**
                     * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
                     * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
                     * not given the consent the template names. When it is the only status, the email was not sent at all.
                     *
                     */
                    send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
                    /**
                     * Message type
                     */
                    type?: "SENT" | "RECEIVED";
                    /**
                     * Template ID used for sending message.
                     * example:
                     * 3f34ce73-089c-4d45-a5ee-c161234e41c3
                     */
                    template_id?: string;
                    /**
                     * The targeting campaign a campaign send (`source` campaign) belongs to.
                     * example:
                     * 5da0a718-c822-403d-9f5d-20d4584e0528
                     */
                    campaign_id?: string;
                    /**
                     * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
                     * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
                     *
                     * example:
                     * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
                     */
                    list_unsubscribe_url?: string;
                }[];
            }
            export interface $403 {
            }
        }
    }
    namespace SearchThreads {
        export type RequestBody = Components.Schemas.SearchParams;
        namespace Responses {
            export interface $200 {
                /**
                 * Total of matched threads
                 * example:
                 * 14
                 */
                hits: number;
                /**
                 * Matched threads
                 */
                results: {
                    /**
                     * Entity ID
                     * example:
                     * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                     */
                    _id: string;
                    /**
                     * Entity title
                     */
                    _title: string;
                    /**
                     * Organization ID the entity belongs to
                     * example:
                     * 206801
                     */
                    _org: string;
                    /**
                     * URL-friendly identifier for the entity schema
                     * example:
                     * message
                     */
                    _schema: string;
                    /**
                     * Entity tags
                     * example:
                     * [
                     *   "pricing",
                     *   "INBOX"
                     * ]
                     */
                    _tags?: string[];
                    /**
                     * Created date
                     * example:
                     * 2021-02-09T12:41:43.662Z
                     */
                    _created_at: string; // date-time
                    /**
                     * Updated date
                     * example:
                     * 2021-02-10T09:14:31.990Z
                     */
                    _updated_at: string; // date-time
                    /**
                     * Message topic (e.g. which service sends the message or message category)
                     * example:
                     * CUSTOMER_MESSAGE
                     */
                    topic: string;
                    /**
                     * User ID of who the message is assigned to. Default is the user who sends message.
                     * example:
                     * [
                     *   "206801",
                     *   "200109"
                     * ]
                     */
                    assigned_to?: string[];
                    /**
                     * Organization ID of organization read the message.
                     * example:
                     * [
                     *   "789372",
                     *   "210291"
                     * ]
                     */
                    org_read_message?: string[];
                    /**
                     * Whether the thread is marked as Done
                     * example:
                     * false
                     */
                    done?: boolean;
                    latest_message?: Components.Schemas.Message;
                    latest_trash_message?: Components.Schemas.Message;
                    /**
                     * The date of the latest message time in the thread
                     * example:
                     * 2024-02-10T09:14:31.990Z
                     */
                    latest_message_at?: string;
                    /**
                     * WhatsApp only. Until when replies other than templates are allowed, 24 hours after the customer's last message.
                     * example:
                     * 2026-11-26T20:00:00.000Z
                     */
                    customer_window_expires_at?: string;
                    /**
                     * WhatsApp only. When a template was last sent. The customer has not answered it while this is later than
                     * their last message (`customer_window_expires_at` minus 24 hours).
                     *
                     * example:
                     * 2026-11-28T09:30:00.000Z
                     */
                    whatsapp_template_sent_at?: string | null;
                    /**
                     * Set to `website_chat` on the thread of a website chat
                     */
                    channel?: string;
                    chat_state?: /**
                     * `waiting` until a person accepts the chat, then `person`, and `ended` once either side ended it or the visitor
                     * stopped answering.
                     *
                     */
                    Components.Schemas.WebsiteChatStateValue;
                    /**
                     * Website chat only. Opaque reference to the chat
                     */
                    chat_session_ref?: string;
                    /**
                     * Website chat only. When the visitor asked for a person
                     */
                    chat_waiting_since?: string; // date-time
                    /**
                     * Website chat only. When the visitor was last in the chat, to the minute
                     */
                    chat_last_seen_at?: string; // date-time
                    /**
                     * Website chat only. User ID of who accepted the chat
                     */
                    chat_accepted_by?: string;
                    /**
                     * Website chat only. When the chat was accepted
                     */
                    chat_accepted_at?: string; // date-time
                    /**
                     * Website chat only. Why the AI handed the chat over, in its words. Absent when it gave no reason
                     */
                    chat_handover_reason?: string;
                    /**
                     * Website chat only. Why the chat ended when neither side ended it: `visitor_silent` when the visitor did not
                     * answer the agent for 2 minutes, `visitor_left` when their page was gone for longer than the AI agent allows.
                     *
                     */
                    chat_ended_reason?: "visitor_silent" | "visitor_left";
                    responder?: /**
                     * WhatsApp only. Who answers the conversation. Absent when the AI agent never had it: people answer. Read only: it
                     * shows what the service decides, and writing it changes nothing.
                     *
                     */
                    Components.Schemas.ThreadResponder;
                    view_latest_message?: Components.Schemas.Message;
                }[];
            }
            export interface $403 {
            }
        }
    }
    namespace SearchThreadsV2 {
        export type RequestBody = Components.Schemas.SearchParamsV2;
        namespace Responses {
            export interface $200 {
                /**
                 * Total of matched threads
                 * example:
                 * 14
                 */
                hits: number;
                /**
                 * Matched threads
                 */
                results: {
                    /**
                     * Entity ID
                     * example:
                     * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                     */
                    _id: string;
                    /**
                     * Entity title
                     */
                    _title: string;
                    /**
                     * Organization ID the entity belongs to
                     * example:
                     * 206801
                     */
                    _org: string;
                    /**
                     * URL-friendly identifier for the entity schema
                     * example:
                     * message
                     */
                    _schema: string;
                    /**
                     * Entity tags
                     * example:
                     * [
                     *   "pricing",
                     *   "INBOX"
                     * ]
                     */
                    _tags?: string[];
                    /**
                     * Created date
                     * example:
                     * 2021-02-09T12:41:43.662Z
                     */
                    _created_at: string; // date-time
                    /**
                     * Updated date
                     * example:
                     * 2021-02-10T09:14:31.990Z
                     */
                    _updated_at: string; // date-time
                    /**
                     * Message topic (e.g. which service sends the message or message category)
                     * example:
                     * CUSTOMER_MESSAGE
                     */
                    topic: string;
                    /**
                     * User ID of who the message is assigned to. Default is the user who sends message.
                     * example:
                     * [
                     *   "206801",
                     *   "200109"
                     * ]
                     */
                    assigned_to?: string[];
                    /**
                     * Organization ID of organization read the message.
                     * example:
                     * [
                     *   "789372",
                     *   "210291"
                     * ]
                     */
                    org_read_message?: string[];
                    /**
                     * Whether the thread is marked as Done
                     * example:
                     * false
                     */
                    done?: boolean;
                    latest_message?: Components.Schemas.Message;
                    latest_trash_message?: Components.Schemas.Message;
                    /**
                     * The date of the latest message time in the thread
                     * example:
                     * 2024-02-10T09:14:31.990Z
                     */
                    latest_message_at?: string;
                    /**
                     * WhatsApp only. Until when replies other than templates are allowed, 24 hours after the customer's last message.
                     * example:
                     * 2026-11-26T20:00:00.000Z
                     */
                    customer_window_expires_at?: string;
                    /**
                     * WhatsApp only. When a template was last sent. The customer has not answered it while this is later than
                     * their last message (`customer_window_expires_at` minus 24 hours).
                     *
                     * example:
                     * 2026-11-28T09:30:00.000Z
                     */
                    whatsapp_template_sent_at?: string | null;
                    /**
                     * Set to `website_chat` on the thread of a website chat
                     */
                    channel?: string;
                    chat_state?: /**
                     * `waiting` until a person accepts the chat, then `person`, and `ended` once either side ended it or the visitor
                     * stopped answering.
                     *
                     */
                    Components.Schemas.WebsiteChatStateValue;
                    /**
                     * Website chat only. Opaque reference to the chat
                     */
                    chat_session_ref?: string;
                    /**
                     * Website chat only. When the visitor asked for a person
                     */
                    chat_waiting_since?: string; // date-time
                    /**
                     * Website chat only. When the visitor was last in the chat, to the minute
                     */
                    chat_last_seen_at?: string; // date-time
                    /**
                     * Website chat only. User ID of who accepted the chat
                     */
                    chat_accepted_by?: string;
                    /**
                     * Website chat only. When the chat was accepted
                     */
                    chat_accepted_at?: string; // date-time
                    /**
                     * Website chat only. Why the AI handed the chat over, in its words. Absent when it gave no reason
                     */
                    chat_handover_reason?: string;
                    /**
                     * Website chat only. Why the chat ended when neither side ended it: `visitor_silent` when the visitor did not
                     * answer the agent for 2 minutes, `visitor_left` when their page was gone for longer than the AI agent allows.
                     *
                     */
                    chat_ended_reason?: "visitor_silent" | "visitor_left";
                    responder?: /**
                     * WhatsApp only. Who answers the conversation. Absent when the AI agent never had it: people answer. Read only: it
                     * shows what the service decides, and writing it changes nothing.
                     *
                     */
                    Components.Schemas.ThreadResponder;
                    view_latest_message?: Components.Schemas.Message;
                }[];
            }
            export interface $403 {
            }
        }
    }
    namespace SendDraft {
        namespace Responses {
            export interface $201 {
                /**
                 * Entity ID
                 * example:
                 * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                 */
                _id: string;
                /**
                 * Entity title
                 */
                _title: string;
                /**
                 * Organization ID the entity belongs to
                 * example:
                 * 206801
                 */
                _org: string;
                /**
                 * URL-friendly identifier for the entity schema
                 * example:
                 * message
                 */
                _schema: string;
                /**
                 * Entity tags
                 * example:
                 * [
                 *   "pricing",
                 *   "INBOX"
                 * ]
                 */
                _tags?: string[];
                /**
                 * Created date
                 * example:
                 * 2021-02-09T12:41:43.662Z
                 */
                _created_at: string; // date-time
                /**
                 * Updated date
                 * example:
                 * 2021-02-10T09:14:31.990Z
                 */
                _updated_at: string; // date-time
                /**
                 * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
                 */
                message_id?: string;
                /**
                 * User ID of user sends the message.
                 * example:
                 * 206801
                 */
                sender?: string;
                /**
                 * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
                 *
                 */
                sent_by?: "ai_agent" | "visitor" | "agent" | "system";
                /**
                 * User ID of the user who last updated (edited) the message. Set for drafts on each save.
                 * example:
                 * 206801
                 */
                updated_by?: string;
                /**
                 * Subject
                 * example:
                 * Request for solar panel price
                 */
                subject: string;
                /**
                 * HTML body
                 * example:
                 * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
                 */
                html?: string;
                /**
                 * Text body
                 * example:
                 * We at ABC GmbH would like to request a price quote for the solar panel.
                 */
                text?: string;
                from: Components.Schemas.Address;
                reply_to?: Components.Schemas.Address;
                /**
                 * To email addresses
                 */
                to?: Components.Schemas.Address[];
                /**
                 * Cc email addresses
                 */
                cc?: Components.Schemas.Address[];
                /**
                 * Bcc email addresses
                 */
                bcc?: Components.Schemas.Address[];
                file?: /* Message attachments */ Components.Schemas.AttachmentsRelation;
                /**
                 * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
                 *
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                references?: string;
                /**
                 * In-Reply-To header. Value is the `message_id` of parent message.
                 *
                 * example:
                 * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                in_reply_to?: string;
                /**
                 * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
                 */
                whatsapp_template?: {
                    id?: string;
                    name?: string;
                    version?: number;
                    /**
                     * Quick replies the customer can tap.
                     */
                    buttons?: string[];
                };
                /**
                 * User ID of user read the message.
                 * example:
                 * [
                 *   "206801",
                 *   "200109"
                 * ]
                 */
                user_read_message?: string[];
                /**
                 * Organization ID of organization read the message.
                 * example:
                 * [
                 *   "789372",
                 *   "210291"
                 * ]
                 */
                org_read_message?: string[];
                /**
                 * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
                 * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
                 * not given the consent the template names. When it is the only status, the email was not sent at all.
                 *
                 */
                send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
                /**
                 * Message type
                 */
                type?: "SENT" | "RECEIVED";
                /**
                 * Template ID used for sending message.
                 * example:
                 * 3f34ce73-089c-4d45-a5ee-c161234e41c3
                 */
                template_id?: string;
                /**
                 * The targeting campaign a campaign send (`source` campaign) belongs to.
                 * example:
                 * 5da0a718-c822-403d-9f5d-20d4584e0528
                 */
                campaign_id?: string;
                /**
                 * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
                 * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
                 *
                 * example:
                 * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
                 */
                list_unsubscribe_url?: string;
            }
            export interface $403 {
            }
            export interface $409 {
            }
            export type $422 = /* A draft send of a marketing template refused because no recipient may receive it. */ Components.Schemas.MarketingConsentRefusal;
            export interface $503 {
            }
        }
    }
    namespace SendMessage {
        namespace Parameters {
            export type DoNotCreateEntities = boolean;
        }
        export interface QueryParameters {
            do_not_create_entities?: Parameters.DoNotCreateEntities;
        }
        export type RequestBody = Components.Schemas.MessageRequestParams | /**
         * A text, or one photo or PDF with an optional caption, or an approved `template`, on a WhatsApp thread. The business number and the customer come from the thread, never
         * from the request; subject, html, from and to are ignored. Allowed only within 24 hours of the customer's
         * last message (`customer_window_expires_at` on the thread), else 409 `WHATSAPP_WINDOW_CLOSED`;
         * a template at any time.
         *
         */
        Components.Schemas.WhatsAppMessageRequestParams | /**
         * A plain-text answer on a website chat. Subject, html, from and to are ignored; attachments, cc and bcc are
         * refused.
         *
         */
        Components.Schemas.WebsiteChatMessageRequestParams;
        namespace Responses {
            export type $201 = Components.Schemas.MessageRequestParams | {
                /**
                 * Entity ID
                 * example:
                 * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                 */
                _id: string;
                /**
                 * Entity title
                 */
                _title: string;
                /**
                 * Organization ID the entity belongs to
                 * example:
                 * 206801
                 */
                _org: string;
                /**
                 * URL-friendly identifier for the entity schema
                 * example:
                 * message
                 */
                _schema: string;
                /**
                 * Entity tags
                 * example:
                 * [
                 *   "pricing",
                 *   "INBOX"
                 * ]
                 */
                _tags?: string[];
                /**
                 * Created date
                 * example:
                 * 2021-02-09T12:41:43.662Z
                 */
                _created_at: string; // date-time
                /**
                 * Updated date
                 * example:
                 * 2021-02-10T09:14:31.990Z
                 */
                _updated_at: string; // date-time
                /**
                 * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
                 */
                message_id?: string;
                /**
                 * User ID of user sends the message.
                 * example:
                 * 206801
                 */
                sender?: string;
                /**
                 * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
                 *
                 */
                sent_by?: "ai_agent" | "visitor" | "agent" | "system";
                /**
                 * User ID of the user who last updated (edited) the message. Set for drafts on each save.
                 * example:
                 * 206801
                 */
                updated_by?: string;
                /**
                 * Subject
                 * example:
                 * Request for solar panel price
                 */
                subject: string;
                /**
                 * HTML body
                 * example:
                 * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
                 */
                html?: string;
                /**
                 * Text body
                 * example:
                 * We at ABC GmbH would like to request a price quote for the solar panel.
                 */
                text?: string;
                from: Components.Schemas.Address;
                reply_to?: Components.Schemas.Address;
                /**
                 * To email addresses
                 */
                to?: Components.Schemas.Address[];
                /**
                 * Cc email addresses
                 */
                cc?: Components.Schemas.Address[];
                /**
                 * Bcc email addresses
                 */
                bcc?: Components.Schemas.Address[];
                file?: /* Message attachments */ Components.Schemas.AttachmentsRelation;
                /**
                 * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
                 *
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                references?: string;
                /**
                 * In-Reply-To header. Value is the `message_id` of parent message.
                 *
                 * example:
                 * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                in_reply_to?: string;
                /**
                 * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
                 */
                whatsapp_template?: {
                    id?: string;
                    name?: string;
                    version?: number;
                    /**
                     * Quick replies the customer can tap.
                     */
                    buttons?: string[];
                };
                /**
                 * User ID of user read the message.
                 * example:
                 * [
                 *   "206801",
                 *   "200109"
                 * ]
                 */
                user_read_message?: string[];
                /**
                 * Organization ID of organization read the message.
                 * example:
                 * [
                 *   "789372",
                 *   "210291"
                 * ]
                 */
                org_read_message?: string[];
                /**
                 * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
                 * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
                 * not given the consent the template names. When it is the only status, the email was not sent at all.
                 *
                 */
                send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
                /**
                 * Message type
                 */
                type?: "SENT" | "RECEIVED";
                /**
                 * Template ID used for sending message.
                 * example:
                 * 3f34ce73-089c-4d45-a5ee-c161234e41c3
                 */
                template_id?: string;
                /**
                 * The targeting campaign a campaign send (`source` campaign) belongs to.
                 * example:
                 * 5da0a718-c822-403d-9f5d-20d4584e0528
                 */
                campaign_id?: string;
                /**
                 * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
                 * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
                 *
                 * example:
                 * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
                 */
                list_unsubscribe_url?: string;
            };
            export type $403 = Components.Schemas.WhatsAppErrorResponse | Components.Schemas.WebsiteChatErrorResponse | Components.Schemas.ErrorResponse;
            export type $409 = Components.Schemas.WhatsAppErrorResponse | Components.Schemas.WebsiteChatErrorResponse;
            export type $502 = Components.Schemas.WhatsAppErrorResponse;
            export type $503 = Components.Schemas.WebsiteChatErrorResponse;
        }
    }
    namespace SpamMessage {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace SpamThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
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
    namespace TakeOverThreadFromAi {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = /**
             * WhatsApp only. Who answers the conversation. Absent when the AI agent never had it: people answer. Read only: it
             * shows what the service decides, and writing it changes nothing.
             *
             */
            Components.Schemas.ThreadResponder;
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
    namespace ThreadBulkActionsDelete {
        export type RequestBody = Components.Schemas.BulkActionsPayload;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace ThreadBulkActionsDone {
        export type RequestBody = Components.Schemas.BulkActionsPayload;
        namespace Responses {
            export type $200 = Components.Schemas.BulkActionsResponse;
            export interface $403 {
            }
            export type $422 = Components.Schemas.BulkActionsResponse;
        }
    }
    namespace ThreadBulkActionsFavorite {
        export type RequestBody = Components.Schemas.BulkActionsPayload;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace ThreadBulkActionsOpen {
        export type RequestBody = Components.Schemas.BulkActionsPayload;
        namespace Responses {
            export type $200 = Components.Schemas.BulkActionsResponse;
            export interface $403 {
            }
            export type $422 = Components.Schemas.BulkActionsResponse;
        }
    }
    namespace ThreadBulkActionsRead {
        export type RequestBody = Components.Schemas.BulkActionsPayloadWithScopes;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace ThreadBulkActionsTrash {
        export type RequestBody = Components.Schemas.BulkActionsPayload;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace ThreadBulkActionsUnfavorite {
        export type RequestBody = Components.Schemas.BulkActionsPayload;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace ThreadBulkActionsUnread {
        export type RequestBody = Components.Schemas.BulkActionsPayloadWithScopes;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace ThreadBulkActionsUntrash {
        export type RequestBody = Components.Schemas.BulkActionsPayload;
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace TrashMessage {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace TrashThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace UnassignThread {
        namespace Parameters {
            export type Id = string;
            export type UnlinkMappedEntities = boolean;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            unlink_mapped_entities?: Parameters.UnlinkMappedEntities;
        }
        /**
         * Entities which thread is unassigned from
         */
        export type RequestBody = {
            /**
             * Entity slug
             * example:
             * contact
             */
            slug?: string;
            /**
             * Entity ID
             * example:
             * 3f34ce73-089c-4d45-a5ee-c161234e41c3
             */
            entity_id?: string;
        }[];
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace UnpinThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $400 {
            }
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
        }
    }
    namespace UnspamMessage {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
            export interface $404 {
            }
        }
    }
    namespace UnspamThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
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
    namespace UntrashMessage {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $403 {
            }
        }
    }
    namespace UntrashThread {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $200 {
            }
            export interface $403 {
            }
        }
    }
    namespace UpdateMessage {
        namespace Responses {
            export interface $201 {
                /**
                 * Entity ID
                 * example:
                 * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                 */
                _id: string;
                /**
                 * Entity title
                 */
                _title: string;
                /**
                 * Organization ID the entity belongs to
                 * example:
                 * 206801
                 */
                _org: string;
                /**
                 * URL-friendly identifier for the entity schema
                 * example:
                 * message
                 */
                _schema: string;
                /**
                 * Entity tags
                 * example:
                 * [
                 *   "pricing",
                 *   "INBOX"
                 * ]
                 */
                _tags?: string[];
                /**
                 * Created date
                 * example:
                 * 2021-02-09T12:41:43.662Z
                 */
                _created_at: string; // date-time
                /**
                 * Updated date
                 * example:
                 * 2021-02-10T09:14:31.990Z
                 */
                _updated_at: string; // date-time
                /**
                 * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
                 */
                message_id?: string;
                /**
                 * User ID of user sends the message.
                 * example:
                 * 206801
                 */
                sender?: string;
                /**
                 * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
                 *
                 */
                sent_by?: "ai_agent" | "visitor" | "agent" | "system";
                /**
                 * User ID of the user who last updated (edited) the message. Set for drafts on each save.
                 * example:
                 * 206801
                 */
                updated_by?: string;
                /**
                 * Subject
                 * example:
                 * Request for solar panel price
                 */
                subject: string;
                /**
                 * HTML body
                 * example:
                 * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
                 */
                html?: string;
                /**
                 * Text body
                 * example:
                 * We at ABC GmbH would like to request a price quote for the solar panel.
                 */
                text?: string;
                from: Components.Schemas.Address;
                reply_to?: Components.Schemas.Address;
                /**
                 * To email addresses
                 */
                to?: Components.Schemas.Address[];
                /**
                 * Cc email addresses
                 */
                cc?: Components.Schemas.Address[];
                /**
                 * Bcc email addresses
                 */
                bcc?: Components.Schemas.Address[];
                file?: /* Message attachments */ Components.Schemas.AttachmentsRelation;
                /**
                 * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
                 *
                 * example:
                 * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                references?: string;
                /**
                 * In-Reply-To header. Value is the `message_id` of parent message.
                 *
                 * example:
                 * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                 */
                in_reply_to?: string;
                /**
                 * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
                 */
                whatsapp_template?: {
                    id?: string;
                    name?: string;
                    version?: number;
                    /**
                     * Quick replies the customer can tap.
                     */
                    buttons?: string[];
                };
                /**
                 * User ID of user read the message.
                 * example:
                 * [
                 *   "206801",
                 *   "200109"
                 * ]
                 */
                user_read_message?: string[];
                /**
                 * Organization ID of organization read the message.
                 * example:
                 * [
                 *   "789372",
                 *   "210291"
                 * ]
                 */
                org_read_message?: string[];
                /**
                 * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
                 * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
                 * not given the consent the template names. When it is the only status, the email was not sent at all.
                 *
                 */
                send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
                /**
                 * Message type
                 */
                type?: "SENT" | "RECEIVED";
                /**
                 * Template ID used for sending message.
                 * example:
                 * 3f34ce73-089c-4d45-a5ee-c161234e41c3
                 */
                template_id?: string;
                /**
                 * The targeting campaign a campaign send (`source` campaign) belongs to.
                 * example:
                 * 5da0a718-c822-403d-9f5d-20d4584e0528
                 */
                campaign_id?: string;
                /**
                 * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
                 * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
                 *
                 * example:
                 * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
                 */
                list_unsubscribe_url?: string;
            }
            export interface $403 {
            }
            export interface $409 {
                /**
                 * Human-readable conflict message
                 * example:
                 * This draft was edited by someone else. Please reload and try again.
                 */
                error?: string;
                /**
                 * The current server version of the message (includes updated_by / _updated_at)
                 */
                current_message?: {
                    /**
                     * Entity ID
                     * example:
                     * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                     */
                    _id: string;
                    /**
                     * Entity title
                     */
                    _title: string;
                    /**
                     * Organization ID the entity belongs to
                     * example:
                     * 206801
                     */
                    _org: string;
                    /**
                     * URL-friendly identifier for the entity schema
                     * example:
                     * message
                     */
                    _schema: string;
                    /**
                     * Entity tags
                     * example:
                     * [
                     *   "pricing",
                     *   "INBOX"
                     * ]
                     */
                    _tags?: string[];
                    /**
                     * Created date
                     * example:
                     * 2021-02-09T12:41:43.662Z
                     */
                    _created_at: string; // date-time
                    /**
                     * Updated date
                     * example:
                     * 2021-02-10T09:14:31.990Z
                     */
                    _updated_at: string; // date-time
                    /**
                     * Message ID which is from email provider. If you provide `message-id`, API overrides by its own value.
                     * example:
                     * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com>
                     */
                    message_id?: string;
                    /**
                     * User ID of user sends the message.
                     * example:
                     * 206801
                     */
                    sender?: string;
                    /**
                     * Website chat: who wrote the message. WhatsApp: `ai_agent` on what the AI agent wrote, otherwise absent.
                     *
                     */
                    sent_by?: "ai_agent" | "visitor" | "agent" | "system";
                    /**
                     * User ID of the user who last updated (edited) the message. Set for drafts on each save.
                     * example:
                     * 206801
                     */
                    updated_by?: string;
                    /**
                     * Subject
                     * example:
                     * Request for solar panel price
                     */
                    subject: string;
                    /**
                     * HTML body
                     * example:
                     * <div>We at ABC GmbH would like to request a price quote for the solar panel.</div>
                     */
                    html?: string;
                    /**
                     * Text body
                     * example:
                     * We at ABC GmbH would like to request a price quote for the solar panel.
                     */
                    text?: string;
                    from: Components.Schemas.Address;
                    reply_to?: Components.Schemas.Address;
                    /**
                     * To email addresses
                     */
                    to?: Components.Schemas.Address[];
                    /**
                     * Cc email addresses
                     */
                    cc?: Components.Schemas.Address[];
                    /**
                     * Bcc email addresses
                     */
                    bcc?: Components.Schemas.Address[];
                    file?: /* Message attachments */ Components.Schemas.AttachmentsRelation;
                    /**
                     * References header. Value is the series of `message_id` which is reparated by space to indicate that message has parent.            The last message ID in references identifies the parent. The first message ID in references identifies the first message in the thread.            The basic idea is that sender should copy `references` from the parent and append the parent's `message_id` when replying.
                     *
                     * example:
                     * <0102017b97a502f8-a67f01c2-68cc-4928-b91b-45853f34e259-000000@eu-west-1.amazonses.com> <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                     */
                    references?: string;
                    /**
                     * In-Reply-To header. Value is the `message_id` of parent message.
                     *
                     * example:
                     * <CALHgQpziyxW9NaFUs+nRMykzr6Ljq6vjq4WO9SaihAuMasuDyg@mail.gmail.com>
                     */
                    in_reply_to?: string;
                    /**
                     * WhatsApp only. The template the message was sent from; `text` is its body with the variables filled in.
                     */
                    whatsapp_template?: {
                        id?: string;
                        name?: string;
                        version?: number;
                        /**
                         * Quick replies the customer can tap.
                         */
                        buttons?: string[];
                    };
                    /**
                     * User ID of user read the message.
                     * example:
                     * [
                     *   "206801",
                     *   "200109"
                     * ]
                     */
                    user_read_message?: string[];
                    /**
                     * Organization ID of organization read the message.
                     * example:
                     * [
                     *   "789372",
                     *   "210291"
                     * ]
                     */
                    org_read_message?: string[];
                    /**
                     * Sent message status. The array contains sending message status corresponding to all recipients. For more detail, check `send_status` of each recipient in `to`, `cc`, `bcc`            Reference at <https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html>
                     * `skipped_no_consent`: a recipient of a marketing template was not sent to, because their contact has
                     * not given the consent the template names. When it is the only status, the email was not sent at all.
                     *
                     */
                    send_status?: ("SEND" | "DELIVERY" | "REJECT" | "COMPLAINT" | "BOUNCE" | "ERROR" | "skipped_no_consent")[];
                    /**
                     * Message type
                     */
                    type?: "SENT" | "RECEIVED";
                    /**
                     * Template ID used for sending message.
                     * example:
                     * 3f34ce73-089c-4d45-a5ee-c161234e41c3
                     */
                    template_id?: string;
                    /**
                     * The targeting campaign a campaign send (`source` campaign) belongs to.
                     * example:
                     * 5da0a718-c822-403d-9f5d-20d4584e0528
                     */
                    campaign_id?: string;
                    /**
                     * One-click unsubscribe URL of a marketing send (RFC 8058), from the send request. When it is a
                     * valid https URL, the email carries `List-Unsubscribe` and `List-Unsubscribe-Post` headers.
                     *
                     * example:
                     * https://consent.sls.epilot.io/v1/opt-out/eyJhbGciOiJIUzI1NiJ9.e30.signature
                     */
                    list_unsubscribe_url?: string;
                };
            }
        }
    }
    namespace UpdateThread {
        namespace Responses {
            /**
             * Thread properties depend on API caller as it's not pre-defined. We do recommend having at least `topic` property for categorizing.
             */
            export interface $201 {
                /**
                 * Entity ID
                 * example:
                 * 3fa85f64-5717-4562-b3fc-2c963f66afa6
                 */
                _id: string;
                /**
                 * Entity title
                 */
                _title: string;
                /**
                 * Organization ID the entity belongs to
                 * example:
                 * 206801
                 */
                _org: string;
                /**
                 * URL-friendly identifier for the entity schema
                 * example:
                 * message
                 */
                _schema: string;
                /**
                 * Entity tags
                 * example:
                 * [
                 *   "pricing",
                 *   "INBOX"
                 * ]
                 */
                _tags?: string[];
                /**
                 * Created date
                 * example:
                 * 2021-02-09T12:41:43.662Z
                 */
                _created_at: string; // date-time
                /**
                 * Updated date
                 * example:
                 * 2021-02-10T09:14:31.990Z
                 */
                _updated_at: string; // date-time
                /**
                 * Message topic (e.g. which service sends the message or message category)
                 * example:
                 * CUSTOMER_MESSAGE
                 */
                topic: string;
                /**
                 * User ID of who the message is assigned to. Default is the user who sends message.
                 * example:
                 * [
                 *   "206801",
                 *   "200109"
                 * ]
                 */
                assigned_to?: string[];
                /**
                 * Organization ID of organization read the message.
                 * example:
                 * [
                 *   "789372",
                 *   "210291"
                 * ]
                 */
                org_read_message?: string[];
                /**
                 * Whether the thread is marked as Done
                 * example:
                 * false
                 */
                done?: boolean;
                latest_message?: Components.Schemas.Message;
                latest_trash_message?: Components.Schemas.Message;
                /**
                 * The date of the latest message time in the thread
                 * example:
                 * 2024-02-10T09:14:31.990Z
                 */
                latest_message_at?: string;
                /**
                 * WhatsApp only. Until when replies other than templates are allowed, 24 hours after the customer's last message.
                 * example:
                 * 2026-11-26T20:00:00.000Z
                 */
                customer_window_expires_at?: string;
                /**
                 * WhatsApp only. When a template was last sent. The customer has not answered it while this is later than
                 * their last message (`customer_window_expires_at` minus 24 hours).
                 *
                 * example:
                 * 2026-11-28T09:30:00.000Z
                 */
                whatsapp_template_sent_at?: string | null;
                /**
                 * Set to `website_chat` on the thread of a website chat
                 */
                channel?: string;
                chat_state?: /**
                 * `waiting` until a person accepts the chat, then `person`, and `ended` once either side ended it or the visitor
                 * stopped answering.
                 *
                 */
                Components.Schemas.WebsiteChatStateValue;
                /**
                 * Website chat only. Opaque reference to the chat
                 */
                chat_session_ref?: string;
                /**
                 * Website chat only. When the visitor asked for a person
                 */
                chat_waiting_since?: string; // date-time
                /**
                 * Website chat only. When the visitor was last in the chat, to the minute
                 */
                chat_last_seen_at?: string; // date-time
                /**
                 * Website chat only. User ID of who accepted the chat
                 */
                chat_accepted_by?: string;
                /**
                 * Website chat only. When the chat was accepted
                 */
                chat_accepted_at?: string; // date-time
                /**
                 * Website chat only. Why the AI handed the chat over, in its words. Absent when it gave no reason
                 */
                chat_handover_reason?: string;
                /**
                 * Website chat only. Why the chat ended when neither side ended it: `visitor_silent` when the visitor did not
                 * answer the agent for 2 minutes, `visitor_left` when their page was gone for longer than the AI agent allows.
                 *
                 */
                chat_ended_reason?: "visitor_silent" | "visitor_left";
                responder?: /**
                 * WhatsApp only. Who answers the conversation. Absent when the AI agent never had it: people answer. Read only: it
                 * shows what the service decides, and writing it changes nothing.
                 *
                 */
                Components.Schemas.ThreadResponder;
                view_latest_message?: Components.Schemas.Message;
            }
            export interface $403 {
            }
        }
    }
}


export interface OperationMethods {
  /**
   * updateMessage - Update a message
   * 
   * Update message metadata
   */
  'updateMessage'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateMessage.Responses.$201>
  /**
   * sendMessage - Send a message
   * 
   * Send a message by email, on WhatsApp or in a website chat.
   * 
   * Requires `message:send` and `entity:create` on `message`; `entity:create` on `thread` only when the
   * request starts a new thread (a `thread` and no `parent_id`). With `do_not_create_entities=true` only
   * `message:send` is required. Checked with the caller's token before the send is queued (403).
   * 
   * With `channel: whatsapp` the body is a `WhatsAppMessageRequestParams`: a text or file reply or a template
   * on a WhatsApp thread, sent synchronously; the response is the stored SENT message.
   * 
   * On a website chat (`channel: website_chat`, or only `thread` and `text`) the body is a
   * `WebsiteChatMessageRequestParams`: a plain-text answer the visitor reads in the chat. The first answer on
   * a waiting chat also accepts it for the caller.
   * 
   */
  'sendMessage'(
    parameters?: Parameters<Paths.SendMessage.QueryParameters> | null,
    data?: Paths.SendMessage.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SendMessage.Responses.$201>
  /**
   * getMessage - Get a message
   * 
   * Get a message by id
   */
  'getMessage'(
    parameters?: Parameters<Paths.GetMessage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMessage.Responses.$200>
  /**
   * deleteMessage - Delete a message permanently
   * 
   * Immediately and permanently delete a message. This operation cannot be undone.
   */
  'deleteMessage'(
    parameters?: Parameters<Paths.DeleteMessage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteMessage.Responses.$204>
  /**
   * getMessageEml - Download a message as an EML file
   * 
   * Download a message as an EML file.
   * Returns a 302 redirect to a temporary link from which the EML file can be downloaded.
   * Browsers cannot read the target of a redirect, so pass `redirect=false` to get the same URL
   * as JSON instead (200).
   * 
   */
  'getMessageEml'(
    parameters?: Parameters<Paths.GetMessageEml.QueryParameters & Paths.GetMessageEml.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMessageEml.Responses.$200>
  /**
   * searchMessages - Search messages
   * 
   * Search Messages
   */
  'searchMessages'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SearchMessages.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SearchMessages.Responses.$200>
  /**
   * trashMessage - Move a message to the trash
   * 
   * Move a message to the trash
   */
  'trashMessage'(
    parameters?: Parameters<Paths.TrashMessage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.TrashMessage.Responses.$204>
  /**
   * untrashMessage - Restore a message from the trash
   * 
   * Restore a trashed message
   */
  'untrashMessage'(
    parameters?: Parameters<Paths.UntrashMessage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UntrashMessage.Responses.$204>
  /**
   * markReadMessage - Mark a message as read (v1)
   * 
   * Mark message as read
   */
  'markReadMessage'(
    parameters?: Parameters<Paths.MarkReadMessage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkReadMessage.Responses.$204>
  /**
   * markReadMessageV2 - Mark a message as read
   * 
   * Mark a message as read for the user who calls, for the whole organization, or for both.
   */
  'markReadMessageV2'(
    parameters?: Parameters<Paths.MarkReadMessageV2.PathParameters> | null,
    data?: Paths.MarkReadMessageV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkReadMessageV2.Responses.$204>
  /**
   * markUnreadMessage - Mark a message as unread (v1)
   * 
   * Mark message as unread
   */
  'markUnreadMessage'(
    parameters?: Parameters<Paths.MarkUnreadMessage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkUnreadMessage.Responses.$204>
  /**
   * getUnread - Get the unread messages
   * 
   * Get all unread messages by actor
   */
  'getUnread'(
    parameters?: Parameters<Paths.GetUnread.QueryParameters & Paths.GetUnread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUnread.Responses.$200>
  /**
   * getUnreadCounts - Count unread messages for several scopes
   * 
   * Unread counts for several named scopes in one request.
   * 
   * A scope names a saved view (`view_id`), a shared inbox (`inbox_id`), or the organization's
   * folders. Each compiles to the query its thread list runs, plus the read-state condition, so a
   * count matches the list beneath it. A `saved_view` scope may send its own `q` instead.
   * 
   * The `organization` scope takes no `q`; each bucket compiles from the folder it badges.
   * 
   * Which buckets come back varies by scope type and actor. Every scope other than `organization`
   * returns `unread` alone. An `organization` scope returns all four (`unread`, `drafts`,
   * `unassigned`, `spam`) for `actor: organization`, and `unread` and `drafts` only for
   * `actor: user`. `getUnread` returns all four for both actors; this endpoint omits the two that
   * no per-user surface renders, since each costs an aggregation.
   * 
   */
  'getUnreadCounts'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.GetUnreadCounts.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUnreadCounts.Responses.$200>
  /**
   * markUnreadMessageV2 - Mark a message as unread
   * 
   * Mark a message as unread for the user who calls, for the whole organization, or for both.
   */
  'markUnreadMessageV2'(
    parameters?: Parameters<Paths.MarkUnreadMessageV2.PathParameters> | null,
    data?: Paths.MarkUnreadMessageV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkUnreadMessageV2.Responses.$204>
  /**
   * searchThreads - Search threads (v1)
   * 
   * Search threads of all channels.
   * 
   * A message without a reply is a thread with one message.
   * 
   * Lucene syntax supported.
   * 
   */
  'searchThreads'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SearchThreads.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SearchThreads.Responses.$200>
  /**
   * searchThreadsV2 - Search threads
   * 
   * Search threads of all channels.
   * 
   * A message without a reply is a thread with one message.
   * 
   * Lucene syntax supported.
   * 
   */
  'searchThreadsV2'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SearchThreadsV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SearchThreadsV2.Responses.$200>
  /**
   * searchIds - Search threads, ids only
   * 
   * Return all thread id's that match a criteria
   * 
   * Lucene syntax supported.
   * 
   */
  'searchIds'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SearchIds.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SearchIds.Responses.$200>
  /**
   * getAssigneeWorkload - Get the open threads per user
   * 
   * Return the open-thread workload for a set of user ids.
   * 
   * For each requested user id, returns the number of *open* threads assigned
   * directly to that user — matching what the user sees in their central-inbox
   * open view: in inbox, not trashed, not done, and excluding notification-only
   * and spam threads.
   * 
   * Only threads assigned directly to a user are counted; threads assigned to a
   * group the user belongs to are not. Intended for assignment load-balancing
   * (e.g. even-distribution automations) that need a consistent, inbox-aligned
   * workload per user.
   * 
   */
  'getAssigneeWorkload'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.GetAssigneeWorkload.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetAssigneeWorkload.Responses.$200>
  /**
   * updateThread - Update a thread
   * 
   * Modify thread metadata
   */
  'updateThread'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateThread.Responses.$201>
  /**
   * deleteThread - Delete a thread permanently
   * 
   * Immediately and permanently delete a thread. This operation cannot be undone.
   */
  'deleteThread'(
    parameters?: Parameters<Paths.DeleteThread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteThread.Responses.$204>
  /**
   * moveThread - Move a thread to another inbox
   * 
   * Move thread to a different Inbox
   */
  'moveThread'(
    parameters?: Parameters<Paths.MoveThread.PathParameters> | null,
    data?: Paths.MoveThread.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MoveThread.Responses.$204>
  /**
   * markThreadAsDone - Mark a thread as done
   * 
   * Mark thread as done
   */
  'markThreadAsDone'(
    parameters?: Parameters<Paths.MarkThreadAsDone.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkThreadAsDone.Responses.$204>
  /**
   * markThreadAsOpen - Mark a thread as open
   * 
   * Mark thread as open
   */
  'markThreadAsOpen'(
    parameters?: Parameters<Paths.MarkThreadAsOpen.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkThreadAsOpen.Responses.$204>
  /**
   * takeOverThreadFromAi - Take over from the AI agent
   * 
   * Take over a WhatsApp conversation from the AI agent. The AI agent sends nothing more, and the caller is
   * assigned to the thread. Taking over a conversation that a person already has succeeds and changes nothing.
   * Replying to the customer takes over as well; it assigns the thread only to a user who may edit it.
   * 
   */
  'takeOverThreadFromAi'(
    parameters?: Parameters<Paths.TakeOverThreadFromAi.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.TakeOverThreadFromAi.Responses.$200>
  /**
   * acceptChat - Accept a waiting chat
   * 
   * Accept a website chat whose visitor waits for a person. The caller becomes the person in the chat and is
   * assigned to the thread. Accepting a chat the caller already has succeeds.
   * 
   */
  'acceptChat'(
    parameters?: Parameters<Paths.AcceptChat.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AcceptChat.Responses.$200>
  /**
   * endChat - End a chat
   * 
   * End a website chat. The visitor sees that it ended, and nobody can write in it any more; the thread stays.
   * Ending a chat that already ended succeeds. Marking a thread as done does not end its chat.
   * 
   */
  'endChat'(
    parameters?: Parameters<Paths.EndChat.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.EndChat.Responses.$200>
  /**
   * getThreadTimeline - Get the timeline of a thread
   * 
   * Get thread timeline
   */
  'getThreadTimeline'(
    parameters?: Parameters<Paths.GetThreadTimeline.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetThreadTimeline.Responses.$200>
  /**
   * getThreadSummary - Get the AI summary of a thread
   * 
   * AI summary of a thread. Returns `202` while it is generated; poll until `jobStatus.status` is `COMPLETED` or `FAILED`.
   * 
   */
  'getThreadSummary'(
    parameters?: Parameters<Paths.GetThreadSummary.QueryParameters & Paths.GetThreadSummary.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetThreadSummary.Responses.$200 | Paths.GetThreadSummary.Responses.$202>
  /**
   * trashThread - Move a thread to the trash
   * 
   * Move a thread to trash
   */
  'trashThread'(
    parameters?: Parameters<Paths.TrashThread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.TrashThread.Responses.$200>
  /**
   * untrashThread - Restore a thread from the trash
   * 
   * Restore a trashed thread
   */
  'untrashThread'(
    parameters?: Parameters<Paths.UntrashThread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UntrashThread.Responses.$200>
  /**
   * spamThread - Mark a thread as spam
   * 
   * Mark a thread as spam
   */
  'spamThread'(
    parameters?: Parameters<Paths.SpamThread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SpamThread.Responses.$200>
  /**
   * unspamThread - Mark a thread as not spam
   * 
   * Remove spam marking from a thread
   */
  'unspamThread'(
    parameters?: Parameters<Paths.UnspamThread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UnspamThread.Responses.$200>
  /**
   * spamMessage - Mark a message as spam
   * 
   * Mark a single message as spam. Also marks the parent thread as spam if all messages in the thread are spam.
   */
  'spamMessage'(
    parameters?: Parameters<Paths.SpamMessage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SpamMessage.Responses.$204>
  /**
   * unspamMessage - Mark a message as not spam
   * 
   * Remove spam marking from a single message. Also removes spam from the parent thread if no other messages are spam.
   */
  'unspamMessage'(
    parameters?: Parameters<Paths.UnspamMessage.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UnspamMessage.Responses.$204>
  /**
   * bulkMoveThreads - Move threads to another inbox
   * 
   * Move many threads to a different inbox
   */
  'bulkMoveThreads'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.BulkMoveThreads.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.BulkMoveThreads.Responses.$200>
  /**
   * bulkAssignThreads - Assign threads
   * 
   * Assign many threads
   */
  'bulkAssignThreads'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.BulkAssignThreads.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.BulkAssignThreads.Responses.$200>
  /**
   * threadBulkActionsRead - Mark threads as read
   * 
   * Perform a bulk action of marking an array of thread ids as read
   */
  'threadBulkActionsRead'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ThreadBulkActionsRead.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ThreadBulkActionsRead.Responses.$200>
  /**
   * threadBulkActionsUnread - Mark threads as unread
   * 
   * Perform a bulk action of marking an array of thread ids as unread
   */
  'threadBulkActionsUnread'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ThreadBulkActionsUnread.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ThreadBulkActionsUnread.Responses.$200>
  /**
   * threadBulkActionsFavorite - Add threads to the favorites
   * 
   * Perform a bulk action of marking an array of thread ids favorite
   */
  'threadBulkActionsFavorite'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ThreadBulkActionsFavorite.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ThreadBulkActionsFavorite.Responses.$200>
  /**
   * threadBulkActionsUnfavorite - Remove threads from the favorites
   * 
   * Perform a bulk action of marking an array of thread ids unfavorited
   */
  'threadBulkActionsUnfavorite'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ThreadBulkActionsUnfavorite.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ThreadBulkActionsUnfavorite.Responses.$200>
  /**
   * threadBulkActionsTrash - Move threads to the trash
   * 
   * Perform a bulk action of trashing an array of threads
   */
  'threadBulkActionsTrash'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ThreadBulkActionsTrash.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ThreadBulkActionsTrash.Responses.$200>
  /**
   * threadBulkActionsUntrash - Restore threads from the trash
   * 
   * Perform a bulk action of untrashing an array of threads
   */
  'threadBulkActionsUntrash'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ThreadBulkActionsUntrash.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ThreadBulkActionsUntrash.Responses.$200>
  /**
   * threadBulkActionsDelete - Delete threads permanently
   * 
   * Performs a bulk permanent delete for all threads
   */
  'threadBulkActionsDelete'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ThreadBulkActionsDelete.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ThreadBulkActionsDelete.Responses.$200>
  /**
   * threadBulkActionsDone - Mark threads as done
   * 
   * Perform a bulk action of marking an array of threads as done
   */
  'threadBulkActionsDone'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ThreadBulkActionsDone.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ThreadBulkActionsDone.Responses.$200>
  /**
   * threadBulkActionsOpen - Mark threads as open
   * 
   * Perform a bulk action of marking an array of threads as open
   */
  'threadBulkActionsOpen'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ThreadBulkActionsOpen.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ThreadBulkActionsOpen.Responses.$200>
  /**
   * markReadThread - Mark a thread as read (v1)
   * 
   * Mark thread as read
   */
  'markReadThread'(
    parameters?: Parameters<Paths.MarkReadThread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkReadThread.Responses.$200>
  /**
   * markReadThreadV2 - Mark a thread as read
   * 
   * Mark a thread as read for the user who calls, for the whole organization, or for both.
   */
  'markReadThreadV2'(
    parameters?: Parameters<Paths.MarkReadThreadV2.PathParameters> | null,
    data?: Paths.MarkReadThreadV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkReadThreadV2.Responses.$200>
  /**
   * recordThreadView - Record that a thread was opened
   * 
   * Record that the calling user opened the thread, for their Recently viewed folder (`folder: recent`
   * in a ThreadView). Writes only the caller's own list, never the thread. Repeating the call only moves
   * the thread to the top of the list. The list keeps the 50 most recently opened threads from the last
   * 30 days.
   * 
   */
  'recordThreadView'(
    parameters?: Parameters<Paths.RecordThreadView.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RecordThreadView.Responses.$204>
  /**
   * markUnreadThread - Mark a thread as unread (v1)
   * 
   * Mark thread as unread
   */
  'markUnreadThread'(
    parameters?: Parameters<Paths.MarkUnreadThread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkUnreadThread.Responses.$200>
  /**
   * markUnreadThreadV2 - Mark a thread as unread
   * 
   * Mark a thread as unread for the user who calls, for the whole organization, or for both.
   */
  'markUnreadThreadV2'(
    parameters?: Parameters<Paths.MarkUnreadThreadV2.PathParameters> | null,
    data?: Paths.MarkUnreadThreadV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.MarkUnreadThreadV2.Responses.$200>
  /**
   * assignThread - Link records to a thread
   * 
   * Assign thread to entities
   */
  'assignThread'(
    parameters?: Parameters<Paths.AssignThread.QueryParameters & Paths.AssignThread.PathParameters> | null,
    data?: Paths.AssignThread.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AssignThread.Responses.$204>
  /**
   * dismissThreadLinkSuggestions - Dismiss suggested links
   * 
   * Dismiss pending candidates of entity-link suggestions on a thread. A suggestion is recorded on a message when an identifier in it matched entities of different customers, so nothing was linked automatically. Each candidate is resolved on its own: linking one (assignThread) leaves the others suggested until they are linked or dismissed. A suggestion whose candidates are all resolved is not suggested again for the thread.
   */
  'dismissThreadLinkSuggestions'(
    parameters?: Parameters<Paths.DismissThreadLinkSuggestions.PathParameters> | null,
    data?: Paths.DismissThreadLinkSuggestions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DismissThreadLinkSuggestions.Responses.$200>
  /**
   * restoreThreadLinkSuggestions - Restore dismissed links
   * 
   * Restore dismissed candidates of entity-link suggestions on a thread, e.g. to undo a dismissal. Their suggestions are pending again. Unlinking an entity that was linked from a suggestion (unassignThread) reopens its candidate the same way.
   */
  'restoreThreadLinkSuggestions'(
    parameters?: Parameters<Paths.RestoreThreadLinkSuggestions.PathParameters> | null,
    data?: Paths.RestoreThreadLinkSuggestions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RestoreThreadLinkSuggestions.Responses.$200>
  /**
   * unassignThread - Unlink records from a thread
   * 
   * Unassign thread from entities
   */
  'unassignThread'(
    parameters?: Parameters<Paths.UnassignThread.QueryParameters & Paths.UnassignThread.PathParameters> | null,
    data?: Paths.UnassignThread.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UnassignThread.Responses.$204>
  /**
   * assignUsers - Replace the assigned users (v1)
   * 
   * Assign users to thread for receiving notifications.
   * The operation replaces all existing assigned users in thread.
   * 
   */
  'assignUsers'(
    parameters?: Parameters<Paths.AssignUsers.PathParameters> | null,
    data?: Paths.AssignUsers.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AssignUsers.Responses.$204>
  /**
   * assignUsersV2 - Assign or unassign users
   * 
   * Assign users to thread.
   * 
   */
  'assignUsersV2'(
    parameters?: Parameters<Paths.AssignUsersV2.PathParameters> | null,
    data?: Paths.AssignUsersV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AssignUsersV2.Responses.$204>
  /**
   * pinThread - Pin a thread
   * 
   * Pin a single thread
   */
  'pinThread'(
    parameters?: Parameters<Paths.PinThread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PinThread.Responses.$204>
  /**
   * unpinThread - Unpin a thread
   * 
   * Unpin a single thread
   */
  'unpinThread'(
    parameters?: Parameters<Paths.UnpinThread.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UnpinThread.Responses.$204>
  /**
   * createDraft - Create a draft
   * 
   * Create a new draft
   * 
   * Requires `entity:create` on `message`, checked with the caller's token before anything is created (403).
   * 
   */
  'createDraft'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateDraft.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateDraft.Responses.$201>
  /**
   * sendDraft - Send a draft
   * 
   * Send the existing draft to the recipients.
   * 
   * Requires `message:send`, `entity:create` on `message` and `entity:edit` on the draft, checked with the
   * caller's token (403). The id must be a DRAFT of the given thread (409).
   * 
   * The body may carry `marketing_consent_confirmed: true` (see `MessageRequestParams`): a signed-in user
   * sending by hand confirms the recipients' consent to a marketing template, so the recipients skipped only
   * for a missing consent are sent to. Typically sent again after a 422 with `code: marketing_consent_missing`.
   * 
   */
  'sendDraft'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SendDraft.Responses.$201>
  /**
   * getMessageV2 - Get a message with large content as a link
   * 
   * Get a message by id. When its HTML is too large to be part of the answer, `html_omitted` is true and
   * `html_download_url` holds a temporary link to it:
   * 
   *   {
   *     ...
   *     _id: "4d74976d-fb64-47fd-85e2-65eea140f5eb",
   *     _schema: "message",
   *     _org: "org-123",
   *     html_omitted: true,
   *     html_download_url: "https://…"
   *   }
   * 
   */
  'getMessageV2'(
    parameters?: Parameters<Paths.GetMessageV2.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMessageV2.Responses.$200>
  /**
   * getWhatsAppUsage - Get the messages of a month
   * 
   * How many WhatsApp messages the organization received and sent in a month, in total and per business number.
   * Holds numbers only: no message, customer or text.
   * 
   * Counted from the messages that are stored when it is called. Messages that were deleted are not in it, so
   * the numbers of a past month can get smaller. The numbers are no invoice.
   * 
   * Every stored message counts once. In rare failures a sent message is stored twice or not at all.
   * 
   * Only for the caller's own organization: acting for another one is refused.
   * 
   */
  'getWhatsAppUsage'(
    parameters?: Parameters<Paths.GetWhatsAppUsage.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetWhatsAppUsage.Responses.$200>
  /**
   * getWhatsAppUsagePerPerson - Get the messages of a month per user
   * 
   * How many WhatsApp messages each user sent in a month.
   * 
   * `items` is there only while the organization has switched them on with the email setting
   * `whatsapp_usage_per_person`. The setting and the permissions are checked for every request.
   * 
   * Only for the caller's own organization: acting for another one is refused.
   * 
   */
  'getWhatsAppUsagePerPerson'(
    parameters?: Parameters<Paths.GetWhatsAppUsagePerPerson.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetWhatsAppUsagePerPerson.Responses.$200>
}

export interface PathsDictionary {
  ['/v1/message/messages']: {
    /**
     * sendMessage - Send a message
     * 
     * Send a message by email, on WhatsApp or in a website chat.
     * 
     * Requires `message:send` and `entity:create` on `message`; `entity:create` on `thread` only when the
     * request starts a new thread (a `thread` and no `parent_id`). With `do_not_create_entities=true` only
     * `message:send` is required. Checked with the caller's token before the send is queued (403).
     * 
     * With `channel: whatsapp` the body is a `WhatsAppMessageRequestParams`: a text or file reply or a template
     * on a WhatsApp thread, sent synchronously; the response is the stored SENT message.
     * 
     * On a website chat (`channel: website_chat`, or only `thread` and `text`) the body is a
     * `WebsiteChatMessageRequestParams`: a plain-text answer the visitor reads in the chat. The first answer on
     * a waiting chat also accepts it for the caller.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.SendMessage.QueryParameters> | null,
      data?: Paths.SendMessage.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SendMessage.Responses.$201>
    /**
     * updateMessage - Update a message
     * 
     * Update message metadata
     */
    'put'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateMessage.Responses.$201>
  }
  ['/v1/message/messages/{id}']: {
    /**
     * getMessage - Get a message
     * 
     * Get a message by id
     */
    'get'(
      parameters?: Parameters<Paths.GetMessage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMessage.Responses.$200>
    /**
     * deleteMessage - Delete a message permanently
     * 
     * Immediately and permanently delete a message. This operation cannot be undone.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteMessage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteMessage.Responses.$204>
  }
  ['/v1/message/messages/{id}/eml']: {
    /**
     * getMessageEml - Download a message as an EML file
     * 
     * Download a message as an EML file.
     * Returns a 302 redirect to a temporary link from which the EML file can be downloaded.
     * Browsers cannot read the target of a redirect, so pass `redirect=false` to get the same URL
     * as JSON instead (200).
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetMessageEml.QueryParameters & Paths.GetMessageEml.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMessageEml.Responses.$200>
  }
  ['/v1/message/messages:search']: {
    /**
     * searchMessages - Search messages
     * 
     * Search Messages
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SearchMessages.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SearchMessages.Responses.$200>
  }
  ['/v1/message/messages/{id}/trash']: {
    /**
     * trashMessage - Move a message to the trash
     * 
     * Move a message to the trash
     */
    'post'(
      parameters?: Parameters<Paths.TrashMessage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.TrashMessage.Responses.$204>
  }
  ['/v1/message/messages/{id}/untrash']: {
    /**
     * untrashMessage - Restore a message from the trash
     * 
     * Restore a trashed message
     */
    'post'(
      parameters?: Parameters<Paths.UntrashMessage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UntrashMessage.Responses.$204>
  }
  ['/v1/message/messages/{id}/read']: {
    /**
     * markReadMessage - Mark a message as read (v1)
     * 
     * Mark message as read
     */
    'post'(
      parameters?: Parameters<Paths.MarkReadMessage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkReadMessage.Responses.$204>
  }
  ['/v2/message/messages/{id}/read']: {
    /**
     * markReadMessageV2 - Mark a message as read
     * 
     * Mark a message as read for the user who calls, for the whole organization, or for both.
     */
    'post'(
      parameters?: Parameters<Paths.MarkReadMessageV2.PathParameters> | null,
      data?: Paths.MarkReadMessageV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkReadMessageV2.Responses.$204>
  }
  ['/v1/message/messages/{id}/unread']: {
    /**
     * markUnreadMessage - Mark a message as unread (v1)
     * 
     * Mark message as unread
     */
    'post'(
      parameters?: Parameters<Paths.MarkUnreadMessage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkUnreadMessage.Responses.$204>
  }
  ['/v1/message/messages/unread/{actor}']: {
    /**
     * getUnread - Get the unread messages
     * 
     * Get all unread messages by actor
     */
    'get'(
      parameters?: Parameters<Paths.GetUnread.QueryParameters & Paths.GetUnread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUnread.Responses.$200>
  }
  ['/v1/message/unread:counts']: {
    /**
     * getUnreadCounts - Count unread messages for several scopes
     * 
     * Unread counts for several named scopes in one request.
     * 
     * A scope names a saved view (`view_id`), a shared inbox (`inbox_id`), or the organization's
     * folders. Each compiles to the query its thread list runs, plus the read-state condition, so a
     * count matches the list beneath it. A `saved_view` scope may send its own `q` instead.
     * 
     * The `organization` scope takes no `q`; each bucket compiles from the folder it badges.
     * 
     * Which buckets come back varies by scope type and actor. Every scope other than `organization`
     * returns `unread` alone. An `organization` scope returns all four (`unread`, `drafts`,
     * `unassigned`, `spam`) for `actor: organization`, and `unread` and `drafts` only for
     * `actor: user`. `getUnread` returns all four for both actors; this endpoint omits the two that
     * no per-user surface renders, since each costs an aggregation.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.GetUnreadCounts.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUnreadCounts.Responses.$200>
  }
  ['/v2/message/messages/{id}/unread']: {
    /**
     * markUnreadMessageV2 - Mark a message as unread
     * 
     * Mark a message as unread for the user who calls, for the whole organization, or for both.
     */
    'post'(
      parameters?: Parameters<Paths.MarkUnreadMessageV2.PathParameters> | null,
      data?: Paths.MarkUnreadMessageV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkUnreadMessageV2.Responses.$204>
  }
  ['/v1/message/threads:search']: {
    /**
     * searchThreads - Search threads (v1)
     * 
     * Search threads of all channels.
     * 
     * A message without a reply is a thread with one message.
     * 
     * Lucene syntax supported.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SearchThreads.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SearchThreads.Responses.$200>
  }
  ['/v2/message/threads:search']: {
    /**
     * searchThreadsV2 - Search threads
     * 
     * Search threads of all channels.
     * 
     * A message without a reply is a thread with one message.
     * 
     * Lucene syntax supported.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SearchThreadsV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SearchThreadsV2.Responses.$200>
  }
  ['/v1/message/threads:searchIds']: {
    /**
     * searchIds - Search threads, ids only
     * 
     * Return all thread id's that match a criteria
     * 
     * Lucene syntax supported.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SearchIds.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SearchIds.Responses.$200>
  }
  ['/v2/message/threads:workload']: {
    /**
     * getAssigneeWorkload - Get the open threads per user
     * 
     * Return the open-thread workload for a set of user ids.
     * 
     * For each requested user id, returns the number of *open* threads assigned
     * directly to that user — matching what the user sees in their central-inbox
     * open view: in inbox, not trashed, not done, and excluding notification-only
     * and spam threads.
     * 
     * Only threads assigned directly to a user are counted; threads assigned to a
     * group the user belongs to are not. Intended for assignment load-balancing
     * (e.g. even-distribution automations) that need a consistent, inbox-aligned
     * workload per user.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.GetAssigneeWorkload.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetAssigneeWorkload.Responses.$200>
  }
  ['/v1/message/threads']: {
    /**
     * updateThread - Update a thread
     * 
     * Modify thread metadata
     */
    'put'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateThread.Responses.$201>
  }
  ['/v1/message/threads/{id}']: {
    /**
     * deleteThread - Delete a thread permanently
     * 
     * Immediately and permanently delete a thread. This operation cannot be undone.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteThread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteThread.Responses.$204>
  }
  ['/v1/message/threads/{id}:move']: {
    /**
     * moveThread - Move a thread to another inbox
     * 
     * Move thread to a different Inbox
     */
    'post'(
      parameters?: Parameters<Paths.MoveThread.PathParameters> | null,
      data?: Paths.MoveThread.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MoveThread.Responses.$204>
  }
  ['/v1/message/threads/{id}:markAsDone']: {
    /**
     * markThreadAsDone - Mark a thread as done
     * 
     * Mark thread as done
     */
    'post'(
      parameters?: Parameters<Paths.MarkThreadAsDone.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkThreadAsDone.Responses.$204>
  }
  ['/v1/message/threads/{id}:markAsOpen']: {
    /**
     * markThreadAsOpen - Mark a thread as open
     * 
     * Mark thread as open
     */
    'post'(
      parameters?: Parameters<Paths.MarkThreadAsOpen.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkThreadAsOpen.Responses.$204>
  }
  ['/v1/message/threads/{id}/ai-agent:take-over']: {
    /**
     * takeOverThreadFromAi - Take over from the AI agent
     * 
     * Take over a WhatsApp conversation from the AI agent. The AI agent sends nothing more, and the caller is
     * assigned to the thread. Taking over a conversation that a person already has succeeds and changes nothing.
     * Replying to the customer takes over as well; it assigns the thread only to a user who may edit it.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.TakeOverThreadFromAi.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.TakeOverThreadFromAi.Responses.$200>
  }
  ['/v1/message/threads/{id}/chat:accept']: {
    /**
     * acceptChat - Accept a waiting chat
     * 
     * Accept a website chat whose visitor waits for a person. The caller becomes the person in the chat and is
     * assigned to the thread. Accepting a chat the caller already has succeeds.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.AcceptChat.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AcceptChat.Responses.$200>
  }
  ['/v1/message/threads/{id}/chat:end']: {
    /**
     * endChat - End a chat
     * 
     * End a website chat. The visitor sees that it ended, and nobody can write in it any more; the thread stays.
     * Ending a chat that already ended succeeds. Marking a thread as done does not end its chat.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.EndChat.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.EndChat.Responses.$200>
  }
  ['/v1/message/threads/{id}/timeline']: {
    /**
     * getThreadTimeline - Get the timeline of a thread
     * 
     * Get thread timeline
     */
    'get'(
      parameters?: Parameters<Paths.GetThreadTimeline.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetThreadTimeline.Responses.$200>
  }
  ['/v1/message/threads/{id}/summary']: {
    /**
     * getThreadSummary - Get the AI summary of a thread
     * 
     * AI summary of a thread. Returns `202` while it is generated; poll until `jobStatus.status` is `COMPLETED` or `FAILED`.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetThreadSummary.QueryParameters & Paths.GetThreadSummary.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetThreadSummary.Responses.$200 | Paths.GetThreadSummary.Responses.$202>
  }
  ['/v1/message/threads/{id}/trash']: {
    /**
     * trashThread - Move a thread to the trash
     * 
     * Move a thread to trash
     */
    'post'(
      parameters?: Parameters<Paths.TrashThread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.TrashThread.Responses.$200>
  }
  ['/v1/message/threads/{id}/untrash']: {
    /**
     * untrashThread - Restore a thread from the trash
     * 
     * Restore a trashed thread
     */
    'post'(
      parameters?: Parameters<Paths.UntrashThread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UntrashThread.Responses.$200>
  }
  ['/v1/message/threads/{id}/spam']: {
    /**
     * spamThread - Mark a thread as spam
     * 
     * Mark a thread as spam
     */
    'post'(
      parameters?: Parameters<Paths.SpamThread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SpamThread.Responses.$200>
  }
  ['/v1/message/threads/{id}/unspam']: {
    /**
     * unspamThread - Mark a thread as not spam
     * 
     * Remove spam marking from a thread
     */
    'post'(
      parameters?: Parameters<Paths.UnspamThread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UnspamThread.Responses.$200>
  }
  ['/v1/message/messages/{id}/spam']: {
    /**
     * spamMessage - Mark a message as spam
     * 
     * Mark a single message as spam. Also marks the parent thread as spam if all messages in the thread are spam.
     */
    'post'(
      parameters?: Parameters<Paths.SpamMessage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SpamMessage.Responses.$204>
  }
  ['/v1/message/messages/{id}/unspam']: {
    /**
     * unspamMessage - Mark a message as not spam
     * 
     * Remove spam marking from a single message. Also removes spam from the parent thread if no other messages are spam.
     */
    'post'(
      parameters?: Parameters<Paths.UnspamMessage.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UnspamMessage.Responses.$204>
  }
  ['/v1/message/threads/bulk:move']: {
    /**
     * bulkMoveThreads - Move threads to another inbox
     * 
     * Move many threads to a different inbox
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.BulkMoveThreads.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.BulkMoveThreads.Responses.$200>
  }
  ['/v1/message/threads/bulk:assign']: {
    /**
     * bulkAssignThreads - Assign threads
     * 
     * Assign many threads
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.BulkAssignThreads.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.BulkAssignThreads.Responses.$200>
  }
  ['/v1/message/threads/bulk:read']: {
    /**
     * threadBulkActionsRead - Mark threads as read
     * 
     * Perform a bulk action of marking an array of thread ids as read
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ThreadBulkActionsRead.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ThreadBulkActionsRead.Responses.$200>
  }
  ['/v1/message/threads/bulk:unread']: {
    /**
     * threadBulkActionsUnread - Mark threads as unread
     * 
     * Perform a bulk action of marking an array of thread ids as unread
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ThreadBulkActionsUnread.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ThreadBulkActionsUnread.Responses.$200>
  }
  ['/v1/message/threads/bulk:favorite']: {
    /**
     * threadBulkActionsFavorite - Add threads to the favorites
     * 
     * Perform a bulk action of marking an array of thread ids favorite
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ThreadBulkActionsFavorite.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ThreadBulkActionsFavorite.Responses.$200>
  }
  ['/v1/message/threads/bulk:unfavorite']: {
    /**
     * threadBulkActionsUnfavorite - Remove threads from the favorites
     * 
     * Perform a bulk action of marking an array of thread ids unfavorited
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ThreadBulkActionsUnfavorite.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ThreadBulkActionsUnfavorite.Responses.$200>
  }
  ['/v1/message/threads/bulk:trash']: {
    /**
     * threadBulkActionsTrash - Move threads to the trash
     * 
     * Perform a bulk action of trashing an array of threads
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ThreadBulkActionsTrash.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ThreadBulkActionsTrash.Responses.$200>
  }
  ['/v1/message/threads/bulk:untrash']: {
    /**
     * threadBulkActionsUntrash - Restore threads from the trash
     * 
     * Perform a bulk action of untrashing an array of threads
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ThreadBulkActionsUntrash.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ThreadBulkActionsUntrash.Responses.$200>
  }
  ['/v1/message/threads/bulk:delete']: {
    /**
     * threadBulkActionsDelete - Delete threads permanently
     * 
     * Performs a bulk permanent delete for all threads
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ThreadBulkActionsDelete.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ThreadBulkActionsDelete.Responses.$200>
  }
  ['/v1/message/threads/bulk:done']: {
    /**
     * threadBulkActionsDone - Mark threads as done
     * 
     * Perform a bulk action of marking an array of threads as done
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ThreadBulkActionsDone.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ThreadBulkActionsDone.Responses.$200>
  }
  ['/v1/message/threads/bulk:open']: {
    /**
     * threadBulkActionsOpen - Mark threads as open
     * 
     * Perform a bulk action of marking an array of threads as open
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ThreadBulkActionsOpen.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ThreadBulkActionsOpen.Responses.$200>
  }
  ['/v1/message/threads/{id}/read']: {
    /**
     * markReadThread - Mark a thread as read (v1)
     * 
     * Mark thread as read
     */
    'post'(
      parameters?: Parameters<Paths.MarkReadThread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkReadThread.Responses.$200>
  }
  ['/v2/message/threads/{id}/read']: {
    /**
     * markReadThreadV2 - Mark a thread as read
     * 
     * Mark a thread as read for the user who calls, for the whole organization, or for both.
     */
    'post'(
      parameters?: Parameters<Paths.MarkReadThreadV2.PathParameters> | null,
      data?: Paths.MarkReadThreadV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkReadThreadV2.Responses.$200>
  }
  ['/v2/message/threads/{id}/viewed']: {
    /**
     * recordThreadView - Record that a thread was opened
     * 
     * Record that the calling user opened the thread, for their Recently viewed folder (`folder: recent`
     * in a ThreadView). Writes only the caller's own list, never the thread. Repeating the call only moves
     * the thread to the top of the list. The list keeps the 50 most recently opened threads from the last
     * 30 days.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RecordThreadView.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RecordThreadView.Responses.$204>
  }
  ['/v1/message/threads/{id}/unread']: {
    /**
     * markUnreadThread - Mark a thread as unread (v1)
     * 
     * Mark thread as unread
     */
    'post'(
      parameters?: Parameters<Paths.MarkUnreadThread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkUnreadThread.Responses.$200>
  }
  ['/v2/message/threads/{id}/unread']: {
    /**
     * markUnreadThreadV2 - Mark a thread as unread
     * 
     * Mark a thread as unread for the user who calls, for the whole organization, or for both.
     */
    'post'(
      parameters?: Parameters<Paths.MarkUnreadThreadV2.PathParameters> | null,
      data?: Paths.MarkUnreadThreadV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.MarkUnreadThreadV2.Responses.$200>
  }
  ['/v1/message/threads/{id}/assign']: {
    /**
     * assignThread - Link records to a thread
     * 
     * Assign thread to entities
     */
    'post'(
      parameters?: Parameters<Paths.AssignThread.QueryParameters & Paths.AssignThread.PathParameters> | null,
      data?: Paths.AssignThread.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AssignThread.Responses.$204>
  }
  ['/v1/message/threads/{id}/link-suggestions/dismiss']: {
    /**
     * dismissThreadLinkSuggestions - Dismiss suggested links
     * 
     * Dismiss pending candidates of entity-link suggestions on a thread. A suggestion is recorded on a message when an identifier in it matched entities of different customers, so nothing was linked automatically. Each candidate is resolved on its own: linking one (assignThread) leaves the others suggested until they are linked or dismissed. A suggestion whose candidates are all resolved is not suggested again for the thread.
     */
    'post'(
      parameters?: Parameters<Paths.DismissThreadLinkSuggestions.PathParameters> | null,
      data?: Paths.DismissThreadLinkSuggestions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DismissThreadLinkSuggestions.Responses.$200>
  }
  ['/v1/message/threads/{id}/link-suggestions/restore']: {
    /**
     * restoreThreadLinkSuggestions - Restore dismissed links
     * 
     * Restore dismissed candidates of entity-link suggestions on a thread, e.g. to undo a dismissal. Their suggestions are pending again. Unlinking an entity that was linked from a suggestion (unassignThread) reopens its candidate the same way.
     */
    'post'(
      parameters?: Parameters<Paths.RestoreThreadLinkSuggestions.PathParameters> | null,
      data?: Paths.RestoreThreadLinkSuggestions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RestoreThreadLinkSuggestions.Responses.$200>
  }
  ['/v1/message/threads/{id}/unassign']: {
    /**
     * unassignThread - Unlink records from a thread
     * 
     * Unassign thread from entities
     */
    'post'(
      parameters?: Parameters<Paths.UnassignThread.QueryParameters & Paths.UnassignThread.PathParameters> | null,
      data?: Paths.UnassignThread.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UnassignThread.Responses.$204>
  }
  ['/v1/message/threads/{id}/assign:users']: {
    /**
     * assignUsers - Replace the assigned users (v1)
     * 
     * Assign users to thread for receiving notifications.
     * The operation replaces all existing assigned users in thread.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.AssignUsers.PathParameters> | null,
      data?: Paths.AssignUsers.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AssignUsers.Responses.$204>
  }
  ['/v2/message/threads/{id}/assign:users']: {
    /**
     * assignUsersV2 - Assign or unassign users
     * 
     * Assign users to thread.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.AssignUsersV2.PathParameters> | null,
      data?: Paths.AssignUsersV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AssignUsersV2.Responses.$204>
  }
  ['/v1/message/threads/{id}:pin']: {
    /**
     * pinThread - Pin a thread
     * 
     * Pin a single thread
     */
    'post'(
      parameters?: Parameters<Paths.PinThread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PinThread.Responses.$204>
    /**
     * unpinThread - Unpin a thread
     * 
     * Unpin a single thread
     */
    'delete'(
      parameters?: Parameters<Paths.UnpinThread.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UnpinThread.Responses.$204>
  }
  ['/v1/message/drafts']: {
    /**
     * createDraft - Create a draft
     * 
     * Create a new draft
     * 
     * Requires `entity:create` on `message`, checked with the caller's token before anything is created (403).
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateDraft.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateDraft.Responses.$201>
  }
  ['/v1/message/drafts:send']: {
    /**
     * sendDraft - Send a draft
     * 
     * Send the existing draft to the recipients.
     * 
     * Requires `message:send`, `entity:create` on `message` and `entity:edit` on the draft, checked with the
     * caller's token (403). The id must be a DRAFT of the given thread (409).
     * 
     * The body may carry `marketing_consent_confirmed: true` (see `MessageRequestParams`): a signed-in user
     * sending by hand confirms the recipients' consent to a marketing template, so the recipients skipped only
     * for a missing consent are sent to. Typically sent again after a 422 with `code: marketing_consent_missing`.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SendDraft.Responses.$201>
  }
  ['/v2/message/messages/{id}']: {
    /**
     * getMessageV2 - Get a message with large content as a link
     * 
     * Get a message by id. When its HTML is too large to be part of the answer, `html_omitted` is true and
     * `html_download_url` holds a temporary link to it:
     * 
     *   {
     *     ...
     *     _id: "4d74976d-fb64-47fd-85e2-65eea140f5eb",
     *     _schema: "message",
     *     _org: "org-123",
     *     html_omitted: true,
     *     html_download_url: "https://…"
     *   }
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetMessageV2.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMessageV2.Responses.$200>
  }
  ['/v2/message/whatsapp/usage']: {
    /**
     * getWhatsAppUsage - Get the messages of a month
     * 
     * How many WhatsApp messages the organization received and sent in a month, in total and per business number.
     * Holds numbers only: no message, customer or text.
     * 
     * Counted from the messages that are stored when it is called. Messages that were deleted are not in it, so
     * the numbers of a past month can get smaller. The numbers are no invoice.
     * 
     * Every stored message counts once. In rare failures a sent message is stored twice or not at all.
     * 
     * Only for the caller's own organization: acting for another one is refused.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetWhatsAppUsage.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetWhatsAppUsage.Responses.$200>
  }
  ['/v2/message/whatsapp/usage/people']: {
    /**
     * getWhatsAppUsagePerPerson - Get the messages of a month per user
     * 
     * How many WhatsApp messages each user sent in a month.
     * 
     * `items` is there only while the organization has switched them on with the email setting
     * `whatsapp_usage_per_person`. The setting and the permissions are checked for every request.
     * 
     * Only for the caller's own organization: acting for another one is refused.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetWhatsAppUsagePerPerson.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetWhatsAppUsagePerPerson.Responses.$200>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type Address = Components.Schemas.Address;
export type AssigneeWorkload = Components.Schemas.AssigneeWorkload;
export type AssigneeWorkloadParams = Components.Schemas.AssigneeWorkloadParams;
export type AssigneeWorkloadResults = Components.Schemas.AssigneeWorkloadResults;
export type AttachmentsRelation = Components.Schemas.AttachmentsRelation;
export type BaseEntity = Components.Schemas.BaseEntity;
export type BulkActionsPayload = Components.Schemas.BulkActionsPayload;
export type BulkActionsPayloadWithScopes = Components.Schemas.BulkActionsPayloadWithScopes;
export type BulkActionsResponse = Components.Schemas.BulkActionsResponse;
export type ConsentCheckRecipient = Components.Schemas.ConsentCheckRecipient;
export type ConsentCheckRequest = Components.Schemas.ConsentCheckRequest;
export type ConsentCheckResponse = Components.Schemas.ConsentCheckResponse;
export type ConsentCheckResult = Components.Schemas.ConsentCheckResult;
export type ConsentCheckSingleEmail = Components.Schemas.ConsentCheckSingleEmail;
export type ErrorResponse = Components.Schemas.ErrorResponse;
export type FieldsParam = Components.Schemas.FieldsParam;
export type File = Components.Schemas.File;
export type LinkSuggestion = Components.Schemas.LinkSuggestion;
export type LinkSuggestionCandidate = Components.Schemas.LinkSuggestionCandidate;
export type MarketingConsentRefusal = Components.Schemas.MarketingConsentRefusal;
export type Message = Components.Schemas.Message;
export type MessageAutoReplySentEvent = Components.Schemas.MessageAutoReplySentEvent;
export type MessageEntityLinkSuggestedEvent = Components.Schemas.MessageEntityLinkSuggestedEvent;
export type MessageEntityLinkSuggestionDismissedEvent = Components.Schemas.MessageEntityLinkSuggestionDismissedEvent;
export type MessageEntityLinkedEvent = Components.Schemas.MessageEntityLinkedEvent;
export type MessageEntityUnlinkedEvent = Components.Schemas.MessageEntityUnlinkedEvent;
export type MessageLabelAddedEvent = Components.Schemas.MessageLabelAddedEvent;
export type MessageLabelRemovedEvent = Components.Schemas.MessageLabelRemovedEvent;
export type MessageRequestParams = Components.Schemas.MessageRequestParams;
export type MessageV2 = Components.Schemas.MessageV2;
export type MoveThreadPayload = Components.Schemas.MoveThreadPayload;
export type ReadMessagePayload = Components.Schemas.ReadMessagePayload;
export type ReadingScope = Components.Schemas.ReadingScope;
export type ReplyContextEntityRef = Components.Schemas.ReplyContextEntityRef;
export type ReplyContextMessage = Components.Schemas.ReplyContextMessage;
export type SearchIDParams = Components.Schemas.SearchIDParams;
export type SearchParams = Components.Schemas.SearchParams;
export type SearchParamsV2 = Components.Schemas.SearchParamsV2;
export type SimilarSentMessage = Components.Schemas.SimilarSentMessage;
export type SimilarSentMessagesRequest = Components.Schemas.SimilarSentMessagesRequest;
export type SimilarSentMessagesResponse = Components.Schemas.SimilarSentMessagesResponse;
export type SkippedRecipient = Components.Schemas.SkippedRecipient;
export type Thread = Components.Schemas.Thread;
export type ThreadDoneEvent = Components.Schemas.ThreadDoneEvent;
export type ThreadMoveReason = Components.Schemas.ThreadMoveReason;
export type ThreadMovedToInboxEvent = Components.Schemas.ThreadMovedToInboxEvent;
export type ThreadOpenEvent = Components.Schemas.ThreadOpenEvent;
export type ThreadReplyContext = Components.Schemas.ThreadReplyContext;
export type ThreadResponder = Components.Schemas.ThreadResponder;
export type ThreadRestoredEvent = Components.Schemas.ThreadRestoredEvent;
export type ThreadSummary = Components.Schemas.ThreadSummary;
export type ThreadSummaryContext = Components.Schemas.ThreadSummaryContext;
export type ThreadSummaryEntityRef = Components.Schemas.ThreadSummaryEntityRef;
export type ThreadSummaryPayload = Components.Schemas.ThreadSummaryPayload;
export type ThreadTimeline = Components.Schemas.ThreadTimeline;
export type ThreadTrashedEvent = Components.Schemas.ThreadTrashedEvent;
export type ThreadUserAssignedEvent = Components.Schemas.ThreadUserAssignedEvent;
export type ThreadValidationAttachment = Components.Schemas.ThreadValidationAttachment;
export type ThreadValidationContext = Components.Schemas.ThreadValidationContext;
export type ThreadValidationEntity = Components.Schemas.ThreadValidationEntity;
export type ThreadValidationMessage = Components.Schemas.ThreadValidationMessage;
export type ThreadView = Components.Schemas.ThreadView;
export type TimelineActor = Components.Schemas.TimelineActor;
export type TimelineEvent = Components.Schemas.TimelineEvent;
export type TimelineEventData = Components.Schemas.TimelineEventData;
export type TimelineLinkSuggestion = Components.Schemas.TimelineLinkSuggestion;
export type TimelineLinkedEntity = Components.Schemas.TimelineLinkedEntity;
export type UnreadCountBuckets = Components.Schemas.UnreadCountBuckets;
export type UnreadCountScope = Components.Schemas.UnreadCountScope;
export type UnreadCountsPayload = Components.Schemas.UnreadCountsPayload;
export type UnreadCountsResult = Components.Schemas.UnreadCountsResult;
export type WebsiteChatErrorResponse = Components.Schemas.WebsiteChatErrorResponse;
export type WebsiteChatMessageRequestParams = Components.Schemas.WebsiteChatMessageRequestParams;
export type WebsiteChatState = Components.Schemas.WebsiteChatState;
export type WebsiteChatStateValue = Components.Schemas.WebsiteChatStateValue;
export type WhatsAppErrorResponse = Components.Schemas.WhatsAppErrorResponse;
export type WhatsAppMessageRequestParams = Components.Schemas.WhatsAppMessageRequestParams;
export type WhatsAppUsage = Components.Schemas.WhatsAppUsage;
export type WhatsAppUsageCounts = Components.Schemas.WhatsAppUsageCounts;
export type WhatsAppUsagePerPerson = Components.Schemas.WhatsAppUsagePerPerson;
export type WorkflowStartedEvent = Components.Schemas.WorkflowStartedEvent;
