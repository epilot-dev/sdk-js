/* Auto-copied from email-settings-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Parameters {
        export type EmailAddressId = string;
        export type PartnerShareResourceId = string;
        export type PartnerShareResourceType = Schemas.PartnerShareResourceType;
        export type SharedInboxId = string;
    }
    export interface PathParameters {
        EmailAddressId?: Parameters.EmailAddressId;
        SharedInboxId?: Parameters.SharedInboxId;
        PartnerShareResourceType?: Parameters.PartnerShareResourceType;
        PartnerShareResourceId?: Parameters.PartnerShareResourceId;
    }
    namespace Responses {
        export type BadRequest = /* Standard error response format for all API errors. */ Schemas.ErrorResponse;
        export type Conflict = /* Standard error response format for all API errors. */ Schemas.ErrorResponse;
        export type CreateEmailAddressSuccessResponse = /* Email address configuration with all associated metadata. */ Schemas.EmailAddressResponse;
        export type CreateSharedInboxSuccessResponse = /* Shared inbox configuration with all associated metadata. */ Schemas.SharedInboxResponse;
        export type Forbidden = /* Standard error response format for all API errors. */ Schemas.ErrorResponse;
        export type GetEmailAddressSuccessResponse = /* Email address configuration with all associated metadata. */ Schemas.EmailAddressResponse;
        export type GetSharedInboxSuccessResponse = /* Shared inbox configuration with all associated metadata. */ Schemas.SharedInboxResponse;
        export type InternalServerError = /* Standard error response format for all API errors. */ Schemas.ErrorResponse;
        export type ListEmailAddressesSuccessResponse = /* Email address configuration with all associated metadata. */ Schemas.EmailAddressResponse[];
        export type ListInboxBucketsSuccessResponse = /* Inbox bucket representing the storage container for a shared inbox. */ Schemas.InboxBucketResponse[];
        export type ListPartnerSharesSuccessResponse = /* The partner organizations one sender address or shared inbox is shared with. */ Schemas.ResourcePartnerShares[];
        export type ListSharedInboxesSuccessResponse = /* Shared inbox configuration with all associated metadata. */ Schemas.SharedInboxResponse[];
        export type ListSharedWithMeSuccessResponse = /* What one vendor organization shares with the caller's organization. */ Schemas.SharedWithMeVendor[];
        export interface NoContent {
        }
        export type NotFound = /* Standard error response format for all API errors. */ Schemas.ErrorResponse;
        export type OutlookErrorResponse = Schemas.OutlookConnectionError;
        export type PricingTierRequired = /* Standard error response format for all API errors. */ Schemas.ErrorResponse;
        export type ProvisionEpilotEmailAddressSuccessResponse = /* Email address configuration with all associated metadata. */ Schemas.EmailAddressResponse;
        export type ResourcePartnerSharesSuccessResponse = /* The partner organizations one sender address or shared inbox is shared with. */ Schemas.ResourcePartnerShares;
        export type ServiceUnavailable = /* Standard error response format for all API errors. */ Schemas.ErrorResponse;
        export type SetEmailAddressPrimarySuccessResponse = /* Email address configuration with all associated metadata. */ Schemas.EmailAddressResponse;
        export type UpdateEmailAddressSuccessResponse = /* Email address configuration with all associated metadata. */ Schemas.EmailAddressResponse;
        export type UpdateSharedInboxSuccessResponse = /* Shared inbox configuration with all associated metadata. */ Schemas.SharedInboxResponse;
        export type WhatsAppActivationUnknown = Schemas.WhatsAppError;
        export type WhatsAppTemplateStoreFailed = Schemas.WhatsAppError;
    }
    namespace Schemas {
        /**
         * - Extra recipient domain allowed for outbound email from a sandbox organization.
         * - Sandbox orgs (organization_use) with the sandbox recipient allowlist enabled may only
         *   send unattended emails (workflow/automation/bulk/system) to epilot domains, the
         *   verified sending domains of the org and its parent production org, plus the domains
         *   listed in settings of this type.
         * - One setting per domain, stored in `value` (e.g. "partner-company.de").
         *
         */
        export type AllowedRecipientDomainsSetting = "allowed_recipient_domains";
        export interface AutoLinkIdentifierAttribute {
            /**
             * Attribute name (API name) on the entity schema
             * example:
             * lima_customer_number
             */
            name: string; // ^[A-Za-z][A-Za-z0-9_]*$
            /**
             * Extra label texts a purely numeric value may follow in an email (e.g. "Kd.-Nr."). The
             * attribute's own label always counts. Up to 10 are used.
             *
             */
            labels?: string[];
        }
        /**
         * - Extra attributes, per entity schema, that inbound email auto-linking treats as identifiers,
         *   on top of the built-in ones (e.g. `contract_number`).
         * - Stored in `schemas`: entity schema slug → attributes of that schema.
         * - Only one value per organization: posting again replaces it, and listing returns a single object.
         *
         */
        export type AutoLinkIdentifierAttributesSetting = "auto_link_identifier_attributes";
        export interface CalendarAdminConsentStatus {
            /**
             * True when the tenant admin has consented to epilot's Microsoft 365
             * app, so users in this organization can connect personal calendars.
             *
             */
            admin_consented: boolean;
            /**
             * Microsoft admin-consent URL for an administrator to open. Present
             * only when `admin_consented` is false.
             *
             */
            admin_consent_url?: string; // uri
        }
        export interface CalendarConnectionInfo {
            /**
             * Microsoft Entra object ID of the connected user
             */
            user_id: string;
            /**
             * Microsoft Entra tenant ID
             */
            tenant_id: string;
            /**
             * Token health for this calendar connection
             */
            status: "connected" | "expired";
            /**
             * Granted permission scopes on the user's token
             */
            scopes?: string[];
            connected_by_display_name?: string;
            connected_by_email?: string; // email
            connected_at?: string; // date-time
            updated_at?: string; // date-time
            expires_at?: string; // date-time
        }
        /**
         * Feature flags selecting which Microsoft Graph scopes to request.
         * At least one flag must be true. Passing a superset of previously
         * granted features triggers incremental consent for the delta only.
         *
         */
        export interface ConnectOutlookRequest {
            /**
             * Request 'mail' specific scopes.
             */
            mail?: boolean;
            /**
             * Request 'calendar' specific scopes.
             */
            calendar?: boolean;
            /**
             * Optional same-origin frontend path to redirect to after the OAuth
             * round-trip. Must start with a single "/" — protocol-relative
             * and absolute URLs are rejected.
             *
             */
            return_to?: string; // ^/[^/\\].*$
        }
        export interface ConnectSmtpSenderRequest {
            /**
             * Address to send from. Must be one the SMTP server accepts as a From.
             */
            email: string; // email
            /**
             * SMTP connection to send through
             */
            connection_id: string;
            /**
             * Sender name shown on outgoing messages.
             */
            name?: string;
            /**
             * Email address, or a `{{ env.your_key }}` template resolving to one.
             */
            reply_to_email?: string;
            /**
             * Shared inbox to associate with the address. Defaults to the default shared inbox.
             */
            shared_inbox_id?: string;
            /**
             * User IDs for which this address should be available by default.
             */
            user_ids?: string[];
            /**
             * Group IDs for which this address should be available by default.
             */
            group_ids?: string[];
            /**
             * Default signature ID to use for this address.
             */
            default_signature_id?: string;
        }
        /**
         * Mapping between an Outlook email and its Outlook Connection.
         * This tracks which provider/tenant provisions each Outlook email.
         *
         */
        export interface ConnectedOutlookEmail {
            /**
             * The Outlook shared mailbox email address
             */
            outlook_email: string; // email
            /**
             * Microsoft Entra tenant ID that provisions this mailbox
             */
            tenant_id?: string;
            /**
             * Provider type (for future extensibility)
             */
            provider?: "outlook";
            /**
             * When the mailbox was connected
             */
            connected_at?: string; // date-time
            /**
             * User who connected this mailbox
             */
            connected_by_user_id?: string;
            /**
             * Set when Microsoft Graph can no longer reach the mailbox, for example because it was
             * deactivated, unlicensed or deleted in the Microsoft 365 tenant. New emails are not synced
             * while it is set. Cleared automatically once the mailbox is reachable again.
             *
             */
            mailbox_unavailable_since?: string; // date-time
            sync_options?: /**
             * Per-mailbox options for what happens in epilot when a mail is deleted in Outlook.
             *
             */
            OutlookMailboxSyncOptions;
            /**
             * Additional mail folders synced next to Inbox and Sent Items. Absent or empty when only
             * Inbox and Sent Items are synced.
             *
             */
            sync_folders?: /* An additional mail folder selected for sync on a connected Outlook mailbox. */ OutlookSyncFolder[];
        }
        /**
         * Request payload for creating a new email address.
         */
        export interface CreateEmailAddressPayload {
            /**
             * The email address to add (e.g., from a custom domain or external provider)
             * example:
             * support@yourcompany.com
             */
            address: string;
            /**
             * Display name shown as the sender name in emails
             * example:
             * Customer Support
             */
            name?: string;
            /**
             * List of user IDs who can send from this address
             * example:
             * [
             *   "user-123"
             * ]
             */
            user_ids?: string[];
            /**
             * List of group IDs whose members can send from this address
             * example:
             * [
             *   "group-456"
             * ]
             */
            group_ids?: string[];
            /**
             * ID of the signature to use by default when sending from this address
             * example:
             * sig-789
             */
            default_signature_id?: string;
            /**
             * ID of the shared inbox to associate with this address
             * example:
             * inbox-abc
             */
            shared_inbox_id?: string;
        }
        /**
         * Request payload for creating a new shared inbox.
         */
        export interface CreateSharedInboxPayload {
            /**
             * Optional custom ID for the inbox (auto-generated if not provided)
             * example:
             * support-inbox
             */
            id?: string;
            /**
             * Hex color code for visual identification in the UI (required)
             * example:
             * #2196F3
             */
            color: string;
            /**
             * Display name of the shared inbox (required)
             * example:
             * Sales Inquiries
             */
            name: string;
            /**
             * List of user IDs to assign to this inbox
             * example:
             * [
             *   "user-123",
             *   "user-456"
             * ]
             */
            assignees?: string[];
            /**
             * Optional description of the inbox purpose
             * example:
             * Inbound sales and pricing requests
             */
            description?: string;
        }
        export interface CreateSmtpConnectionRequest {
            smtp_host: string;
            /**
             * A port between 1 and 65535, or a `{{ env.your_key }}` template resolving to
             * one. An integer is still accepted, so callers predating the template support
             * keep working.
             *
             */
            smtp_port: /**
             * A port between 1 and 65535, or a `{{ env.your_key }}` template resolving to
             * one. An integer is still accepted, so callers predating the template support
             * keep working.
             *
             */
            string | number;
            smtp_secure: "tls" | "starttls";
            smtp_username: string;
            /**
             * May contain `{{ env.your_key }}` templates referencing the organization's
             * environment variables (including secrets), resolved at send time. Stored as
             * entered, so the settings UI edits the template rather than a resolved value.
             *
             * example:
             * {{ env.smtp_password }}
             */
            smtp_password: string;
        }
        /**
         * - The partial (an email template of type partial) new email templates start with as their footer.
         * - Stored in `value`: the partial's id.
         * - Only one value per organization: posting again replaces it, and listing returns a single object.
         *
         */
        export type DefaultFooterPartialSetting = "default_footer_partial";
        /**
         * - The partial (an email template of type partial) new email templates start with as their header.
         * - Stored in `value`: the partial's id.
         * - Only one value per organization: posting again replaces it, and listing returns a single object.
         *
         */
        export type DefaultHeaderPartialSetting = "default_header_partial";
        /**
         * Custom email domain configuration.
         */
        export interface Domain {
            /**
             * The domain name to add or verify. Can be a root domain or subdomain.
             * Examples: "yourcompany.com", "mail.yourcompany.com"
             *
             * example:
             * mail.yourcompany.com
             */
            domain?: string;
        }
        /**
         * Email address configuration with all associated metadata.
         */
        export interface EmailAddressResponse {
            /**
             * Unique identifier (UUID) for the resource
             * example:
             * a10bd0ff-4391-4cfc-88ee-b19d718a9bf7
             */
            id: string;
            /**
             * Timestamp when the resource was created
             * example:
             * 2024-01-15T10:30:00Z
             */
            created_at: string; // date-time
            /**
             * Timestamp when the resource was last updated
             * example:
             * 2024-01-20T14:45:00Z
             */
            updated_at?: string; // date-time
            /**
             * User ID of the user who created the resource
             * example:
             * user-123
             */
            created_by?: string;
            /**
             * User ID of the user who last updated the resource
             * example:
             * user-456
             */
            updated_by?: string;
            /**
             * The email address string
             * example:
             * sales@yourcompany.com
             */
            address: string;
            /**
             * Display name shown as the sender name
             * example:
             * Sales Team
             */
            name?: string;
            /**
             * IDs of users who can send from this address
             * example:
             * [
             *   "user-123",
             *   "user-456"
             * ]
             */
            user_ids?: string[];
            /**
             * IDs of groups whose members can send from this address
             * example:
             * [
             *   "group-789"
             * ]
             */
            group_ids?: string[];
            /**
             * ID of the default signature for this address
             * example:
             * sig-abc
             */
            default_signature_id?: string;
            /**
             * ID of the associated shared inbox
             * example:
             * inbox-xyz
             */
            shared_inbox_id?: string;
            /**
             * Whether the address is currently active for sending
             * example:
             * true
             */
            is_active?: boolean;
            /**
             * Whether this is the organization's primary email address
             * example:
             * false
             */
            is_primary?: boolean;
            /**
             * Whether this is the organization's epilot-managed address. An address with this flag must
             * be on the messaging domain (@messaging.epilot.cloud in production); other addresses are not
             * domain-restricted.
             *
             * example:
             * false
             */
            is_epilot_email_address?: boolean;
            /**
             * The connection that registered the address, when epilot is not what receives its mail: an Outlook mailbox receives through Microsoft Graph, a custom-SMTP sender does not receive at all. Absent on addresses that receive through epilot. Such an address is not globally unique and never owns inbound mail.
             * example:
             * outlook
             */
            provider?: "outlook" | "smtp";
        }
        /**
         * Setting that allows to add an email address on the custom domain. For e.g; john@doe.com
         */
        export type EmailAddressSetting = "email_address";
        /**
         * Setting that allows to add a custom domain. For e.g; doe.com
         */
        export type EmailDomainSetting = "email_domain";
        /**
         * Standard error response format for all API errors.
         */
        export interface ErrorResponse {
            /**
             * Human-readable error message describing what went wrong
             * example:
             * Resource not found
             */
            error: string;
            /**
             * HTTP status code of the error
             * example:
             * 404
             */
            status: number;
        }
        /**
         * Inbox bucket representing the storage container for a shared inbox.
         */
        export interface InboxBucketResponse {
            /**
             * Unique identifier of the bucket
             * example:
             * bucket-abc
             */
            id: string;
            /**
             * ID of the shared inbox associated with this bucket
             * example:
             * inbox-xyz
             */
            inbox_id: string;
        }
        export interface MailboxSyncEstimate {
            timeframe: /* Mailbox sync period. `custom` is a sync started with an explicit `since`. */ MailboxSyncTimeframePeriods;
            /**
             * Start of the timeframe; the sync imports messages from this point on.
             */
            since: string; // date-time
            inbox_messages: number;
            sent_messages: number;
            /**
             * Messages in the mailbox's additional folders (`sync_folders`) together. Only present when the mailbox
             * has additional folders.
             *
             */
            other_messages?: number;
            /**
             * All messages the sync would import, `other_messages` included.
             */
            total_messages: number;
            /**
             * Expected sync duration at the measured import rate per mailbox.
             */
            estimated_duration_seconds: number;
        }
        /**
         * Progress of one part of a mailbox sync.
         */
        export interface MailboxSyncFolderProgress {
            status?: MailboxSyncFolderStatuses;
            total_messages?: number;
            processed_messages?: number;
            failed_messages?: number;
        }
        export type MailboxSyncFolderStatuses = "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "SKIPPED";
        export interface MailboxSyncStatus {
            execution_id: string;
            status: MailboxSyncStatuses;
            timeframe: /* Mailbox sync period. `custom` is a sync started with an explicit `since`. */ MailboxSyncTimeframePeriods;
            /**
             * Start of the range the sync covers; it imports messages from this point up to started_at.
             */
            timeframe_start?: string; // date-time
            started_at: string; // date-time
            completed_at?: string; // date-time
            inbox?: /* Progress of one part of a mailbox sync. */ MailboxSyncFolderProgress;
            sent_items?: /* Progress of one part of a mailbox sync. */ MailboxSyncFolderProgress;
            /**
             * Combined progress of the mailbox's additional folders (`sync_folders`), which are imported together after
             * Inbox and Sent Items. Only present when the sync imports additional folders; absent for a mailbox that
             * syncs only Inbox and Sent Items, and on syncs started before additional folders existed.
             *
             */
            other_folders?: {
                status?: MailboxSyncFolderStatuses;
                total_messages?: number;
                processed_messages?: number;
                failed_messages?: number;
            };
        }
        export type MailboxSyncStatuses = "RUNNING" | "COMPLETED" | "COMPLETED_WITH_ERRORS" | "FAILED" | "CANCELLED";
        /**
         * Mailbox sync period. `custom` is a sync started with an explicit `since`.
         */
        export type MailboxSyncTimeframePeriods = "5m" | "1d" | "1w" | "2w" | "1m" | "3m" | "6m" | "1y" | "2y" | "custom";
        /**
         * Per-user calendar connection metadata, or null when the caller has
         * not connected their personal calendar yet.
         *
         */
        export interface MyCalendarConnectionResponse {
            connection?: {
                /**
                 * Microsoft Entra object ID of the connected user
                 */
                user_id: string;
                /**
                 * Microsoft Entra tenant ID
                 */
                tenant_id: string;
                /**
                 * Token health for this calendar connection
                 */
                status: "connected" | "expired";
                /**
                 * Granted permission scopes on the user's token
                 */
                scopes?: string[];
                connected_by_display_name?: string;
                connected_by_email?: string; // email
                connected_at?: string; // date-time
                updated_at?: string; // date-time
                expires_at?: string; // date-time
            } | null;
        }
        export interface OutlookConnectionError {
            /**
             * Error code or message from the OAuth flow.
             */
            error: string;
            /**
             * Human-readable description of the error.
             */
            error_description?: string;
            /**
             * URL for tenant admin to grant consent, if applicable.
             */
            admin_consent_url?: string; // uri
        }
        export interface OutlookConnectionStatus {
            /**
             * Current connection status:
             * - pending_auth: Admin consent granted, waiting for user OAuth
             * - connected: Fully connected with valid tokens
             * - expired: Tokens expired, need to re-authenticate
             * - not_connected: No connection, initiate OAuth
             *
             */
            status: "connected" | "expired" | "pending_auth" | "not_connected";
            /**
             * Action for UI to take (all call POST /outlook/connect):
             * - connect: No connection, initiate OAuth
             * - authorize: Admin consent done, complete OAuth
             * - reconnect: Re-authenticate expired session or approve updated permissions
             * - none: Fully connected, no action needed
             *
             */
            action: "connect" | "authorize" | "reconnect" | "none";
            /**
             * Discriminates the cause when `action` is `reconnect`:
             * - expired: Stored tokens are no longer valid; user must re-authenticate
             * - permission_update: Token is valid, but the granted scopes do not cover the
             *   scopes required by the configured Outlook integrations (currently `mail`).
             *   The user must reconnect to grant the additional permissions; Microsoft's
             *   incremental-consent flow will only prompt for the delta.
             *
             */
            action_reason?: "expired" | "permission_update";
            /**
             * Display name of user who connected
             */
            connected_by_display_name?: string;
            /**
             * Email of the user who connected
             */
            connected_by_email?: string; // email
            /**
             * Microsoft Entra object ID of user who connected
             */
            connected_by_user_id?: string;
            /**
             * When the connection was established
             */
            connected_at?: string; // date-time
            /**
             * When the connection was last updated
             */
            updated_at?: string; // date-time
            /**
             * Microsoft Entra tenant ID
             */
            tenant_id: string;
            /**
             * Granted permission scopes
             */
            scopes?: string[];
            /**
             * When the current access token expires
             */
            expires_at?: string; // date-time
            /**
             * Whether the current token is still valid
             */
            is_token_valid?: boolean;
        }
        /**
         * Why an Outlook mailbox or connection was not disconnected. Nothing was removed.
         */
        export interface OutlookDisconnectError {
            /**
             * `email_address_in_use`: the email address is the organization's primary sender.
             * `email_address_deletion_failed`: deleting the email address failed.
             *
             */
            error: "email_address_in_use" | "email_address_deletion_failed";
            /**
             * Human-readable explanation
             */
            message: string;
            /**
             * The email addresses that could not be deleted (connection disconnect only)
             */
            email_addresses?: string /* email */[];
        }
        /**
         * A mail folder of an Outlook mailbox, as listed from Microsoft Graph.
         */
        export interface OutlookMailFolder {
            /**
             * Microsoft Graph id of the folder; the value to send in `sync_folder_ids`.
             * example:
             * AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA=
             */
            id: string;
            /**
             * Name of the folder in Outlook
             * example:
             * Teresa
             */
            display_name: string;
            /**
             * Id of the folder this folder sits in. Absent for a top-level folder.
             */
            parent_folder_id?: string;
            /**
             * Names of the folder and the folders above it, joined with `/`.
             * example:
             * Inbox/Teresa
             */
            path?: string;
            /**
             * Number of mails in the folder, not counting its child folders
             * example:
             * 57
             */
            total_item_count?: number;
            /**
             * Number of folders directly below this folder
             * example:
             * 0
             */
            child_folder_count?: number;
            /**
             * Only set on Inbox and Sent Items.
             */
            well_known_name?: "inbox" | "sentitems";
            /**
             * Whether the folder can be sent in `sync_folder_ids`. False for Inbox and Sent Items, which
             * are always synced.
             *
             */
            selectable?: boolean;
        }
        /**
         * Per-mailbox options for what happens in epilot when a mail is deleted in Outlook.
         *
         */
        export interface OutlookMailboxSyncOptions {
            /**
             * - `mirror`: a mail deleted in Outlook is deleted in epilot (default behavior when no sync options are set).
             * - `mirror_recent`: only mails received within the last `recent_window_days` days are deleted in epilot.
             * - `keep`: mails deleted in Outlook are kept in epilot.
             *
             */
            deletion_policy: "mirror" | "mirror_recent" | "keep";
            /**
             * Only allowed with `deletion_policy` `mirror_recent`. Defaults to 30 when omitted.
             *
             */
            recent_window_days?: number;
        }
        /**
         * An additional mail folder selected for sync on a connected Outlook mailbox.
         */
        export interface OutlookSyncFolder {
            /**
             * Microsoft Graph id of the folder
             * example:
             * AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA=
             */
            id: string;
            /**
             * Name of the folder in Outlook when it was selected
             * example:
             * Teresa
             */
            display_name: string;
            /**
             * - `active`: new mails in the folder are synced.
             * - `pending`: the folder is selected, syncing has not been set up yet.
             * - `error`: setting up the sync failed; it is retried, or save the selection again.
             * - `not_found`: the folder no longer exists in Outlook.
             *
             */
            status?: "active" | "pending" | "error" | "not_found";
        }
        /**
         * Ids of the additional mail folders to sync next to Inbox and Sent Items, as returned by
         * `listOutlookMailboxFolders`. At most 200 folders; duplicates are ignored.
         *
         * example:
         * [
         *   "AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA="
         * ]
         */
        export type OutlookSyncFolderIds = string[];
        export type PartnerShareResourceType = "email_address" | "shared_inbox";
        /**
         * Request payload for provisioning an epilot-managed email address.
         */
        export interface ProvisionEpilotEmailAddressPayload {
            /**
             * The epilot email address to provision (must be on the messaging domain, @messaging.epilot.cloud in production)
             * example:
             * mycompany@messaging.epilot.cloud
             */
            address: string;
        }
        /**
         * The partner organizations one sender address or shared inbox is shared with.
         */
        export interface ResourcePartnerShares {
            resource_type: PartnerShareResourceType;
            /**
             * The email address itself, trimmed and lower-cased, for `email_address`; the shared inbox ID for
             * `shared_inbox`.
             *
             * example:
             * service@vendor.de
             */
            resource_id: string;
            /**
             * The partners the resource is shared with directly.
             * example:
             * [
             *   "20000981"
             * ]
             */
            partner_org_ids: string[];
            /**
             * Shared inboxes only. Whether the partners may also send from the inbox's sender addresses.
             */
            include_addresses?: boolean;
            /**
             * `getResourcePartnerShares` only. False while the `partner-shared-inboxes` feature flag is off for the
             * organization: `partner_org_ids` is then empty without meaning "no partners", and must not be used to
             * revoke access. True otherwise. Absent in older responses, which callers should read as true.
             *
             */
            sharing_enabled?: boolean;
            /**
             * Sender addresses only. The partners that get the address through its shared inbox, because the inbox is
             * shared with them with `include_addresses` on.
             *
             */
            shared_through?: {
                shared_inbox_id: string;
                partner_org_ids: string[];
            }[];
        }
        /**
         * - Restrict duplicates within:
         *   * 10s
         *   * 5m
         *   * 1d
         *   * 5000 // It converts to 5 seconds.When expressed as a numerical value, it will be interpreted as being in milliseconds.
         * - Defaults to 3 minutes
         * - Negative values will be treated same as positive values
         * - If not set, defaults to 3 min
         * - If set as 0, then the no email will be treated as a duplicate
         * - Cannot have multiple values
         *
         */
        export type RestrictDuplicatesWithinSetting = "restrict_duplicates_within";
        export interface SendableWhatsAppTemplateList {
            templates: {
                template_id: string;
                name: string;
                /**
                 * example:
                 * de
                 */
                language: string;
                /**
                 * The version of the text, to be sent along when the template is sent
                 */
                version: number;
                content: /* At most 8 KB as JSON in UTF-8 */ WhatsAppTemplateContent;
            }[];
        }
        /**
         * Request payload for setting an email address as the organization's primary address.
         */
        export interface SetEmailAddressPrimaryPayload {
            /**
             * The email address to set as primary
             * example:
             * sales@yourcompany.com
             */
            address: string;
        }
        export interface SetResourcePartnerSharesPayload {
            /**
             * The partner organizations to share with. Replaces the current list; empty stops sharing.
             * example:
             * [
             *   "20000981"
             * ]
             */
            partner_org_ids: [
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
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
             * Shared inboxes only: whether the partners may also send from the inbox's sender addresses. Without them
             * partners still work the inbox's threads but can't send as the inbox. Ignored for sender addresses.
             * Omitted keeps the inbox's current setting; only an explicit `true` or `false` changes it. An inbox that
             * isn't shared with anyone yet has no setting, and then shares its addresses.
             *
             */
            include_addresses?: boolean;
        }
        /**
         * Generic setting object used for various email configuration types.
         * The applicable fields depend on the setting type:
         * - **signature**: Uses `name`, `value` (plain text), and `html` (rich text)
         * - **email_domain**: Uses `value` (domain name)
         * - **whitelist_email_address**: Uses `value` (email address)
         * - **restrict_duplicates_within**: Uses `value` (time duration)
         * - **allowed_recipient_domains**: Uses `value` (recipient domain allowed for sandbox sends)
         * - **auto_link_identifier_attributes**: Uses `schemas` (entity schema slug → identifier attributes)
         *   and `excluded_senders` (sender addresses or domains never auto-linked)
         * - **default_header_partial** / **default_footer_partial**: Uses `value` (the partial's id)
         * - **whatsapp_usage_per_person**: Uses `value` (`on` or `off`)
         *
         */
        export interface Setting {
            [name: string]: any;
            /**
             * Unique identifier of the setting
             * example:
             * a10bd0ff-4391-4cfc-88ee-b19d718a9bf7
             */
            id?: string;
            /**
             * Display name of the setting (used for signatures)
             * example:
             * Default Signature
             */
            name?: string;
            /**
             * Organization ID that owns this setting
             * example:
             * org-123
             */
            org_id?: string;
            type: SettingType;
            /**
             * The setting value. Interpretation depends on type:
             * - signature: Plain text version of the signature
             * - email_domain: Domain name (e.g., "yourcompany.com")
             * - whitelist_email_address: Email address to whitelist
             * - restrict_duplicates_within: Time duration (e.g., "5m", "1d")
             * - default_header_partial / default_footer_partial: Id of the partial email template
             * - whatsapp_usage_per_person: `on` or `off`
             *
             * example:
             * Best regards, The Team
             */
            value?: string;
            /**
             * HTML content (only applicable for signature type)
             * example:
             * <p>Best regards,<br/><strong>The Team</strong></p>
             */
            html?: string;
            /**
             * Only for auto_link_identifier_attributes: entity schema slug → extra identifier attributes
             * of that schema (up to 20 are used per schema).
             *
             */
            schemas?: {
                [name: string]: AutoLinkIdentifierAttribute[];
            };
            /**
             * Only for auto_link_identifier_attributes: senders whose emails are never auto-linked. Each
             * entry is an email address (`newsletter@partner.de`) or a whole domain (`@partner.de`).
             * Up to 100 are used.
             *
             * example:
             * [
             *   "newsletter@partner.de",
             *   "@noreply.example.com"
             * ]
             */
            excluded_senders?: string[];
            /**
             * ISO 8601 timestamp when the setting was created
             * example:
             * 2024-01-15T10:30:00Z
             */
            created_at?: string;
            /**
             * ISO 8601 timestamp when the setting was last updated
             * example:
             * 2024-01-20T14:45:00Z
             */
            updated_at?: string;
            /**
             * User ID of the creator
             * example:
             * user-123
             */
            created_by?: string;
            /**
             * User ID of the last editor
             * example:
             * user-456
             */
            updated_by?: string;
        }
        /**
         * Common metadata fields for all settings and resources.
         */
        export interface SettingMeta {
            /**
             * Unique identifier (UUID) for the resource
             * example:
             * a10bd0ff-4391-4cfc-88ee-b19d718a9bf7
             */
            id: string;
            /**
             * Timestamp when the resource was created
             * example:
             * 2024-01-15T10:30:00Z
             */
            created_at: string; // date-time
            /**
             * Timestamp when the resource was last updated
             * example:
             * 2024-01-20T14:45:00Z
             */
            updated_at?: string; // date-time
            /**
             * User ID of the user who created the resource
             * example:
             * user-123
             */
            created_by?: string;
            /**
             * User ID of the user who last updated the resource
             * example:
             * user-456
             */
            updated_by?: string;
        }
        export type SettingType = /* Setting that allows to add a signature. */ SignatureSetting | /* Setting that allows to add a custom domain. For e.g; doe.com */ EmailDomainSetting | /* Setting that allows to add an email address on the custom domain. For e.g; john@doe.com */ EmailAddressSetting | /**
         * - Setting that specifies a list of addresses exempt from being flagged as duplicate emails.
         * - An email will be flagged as a duplicate if it has the same content and is sent to the same recipient within the time frame specified in the RestrictDuplicatesWithinSetting.
         *
         */
        WhitelistEmailAddressSetting | /**
         * - Restrict duplicates within:
         *   * 10s
         *   * 5m
         *   * 1d
         *   * 5000 // It converts to 5 seconds.When expressed as a numerical value, it will be interpreted as being in milliseconds.
         * - Defaults to 3 minutes
         * - Negative values will be treated same as positive values
         * - If not set, defaults to 3 min
         * - If set as 0, then the no email will be treated as a duplicate
         * - Cannot have multiple values
         *
         */
        RestrictDuplicatesWithinSetting | /**
         * - Extra recipient domain allowed for outbound email from a sandbox organization.
         * - Sandbox orgs (organization_use) with the sandbox recipient allowlist enabled may only
         *   send unattended emails (workflow/automation/bulk/system) to epilot domains, the
         *   verified sending domains of the org and its parent production org, plus the domains
         *   listed in settings of this type.
         * - One setting per domain, stored in `value` (e.g. "partner-company.de").
         *
         */
        AllowedRecipientDomainsSetting | /**
         * - Extra attributes, per entity schema, that inbound email auto-linking treats as identifiers,
         *   on top of the built-in ones (e.g. `contract_number`).
         * - Stored in `schemas`: entity schema slug → attributes of that schema.
         * - Only one value per organization: posting again replaces it, and listing returns a single object.
         *
         */
        AutoLinkIdentifierAttributesSetting | /**
         * - The partial (an email template of type partial) new email templates start with as their header.
         * - Stored in `value`: the partial's id.
         * - Only one value per organization: posting again replaces it, and listing returns a single object.
         *
         */
        DefaultHeaderPartialSetting | /**
         * - The partial (an email template of type partial) new email templates start with as their footer.
         * - Stored in `value`: the partial's id.
         * - Only one value per organization: posting again replaces it, and listing returns a single object.
         *
         */
        DefaultFooterPartialSetting | /**
         * - Whether the WhatsApp usage also shows how many messages each person sent. Off without this setting.
         * - Stored in `value`: `on` or `off`. Any other value is refused.
         * - Only one value per organization: posting again replaces it, and listing returns a single object.
         *
         */
        WhatsAppUsagePerPersonSetting;
        export type SettingsResponse = /**
         * Generic setting object used for various email configuration types.
         * The applicable fields depend on the setting type:
         * - **signature**: Uses `name`, `value` (plain text), and `html` (rich text)
         * - **email_domain**: Uses `value` (domain name)
         * - **whitelist_email_address**: Uses `value` (email address)
         * - **restrict_duplicates_within**: Uses `value` (time duration)
         * - **allowed_recipient_domains**: Uses `value` (recipient domain allowed for sandbox sends)
         * - **auto_link_identifier_attributes**: Uses `schemas` (entity schema slug → identifier attributes)
         *   and `excluded_senders` (sender addresses or domains never auto-linked)
         * - **default_header_partial** / **default_footer_partial**: Uses `value` (the partial's id)
         * - **whatsapp_usage_per_person**: Uses `value` (`on` or `off`)
         *
         */
        Setting[] | /**
         * Generic setting object used for various email configuration types.
         * The applicable fields depend on the setting type:
         * - **signature**: Uses `name`, `value` (plain text), and `html` (rich text)
         * - **email_domain**: Uses `value` (domain name)
         * - **whitelist_email_address**: Uses `value` (email address)
         * - **restrict_duplicates_within**: Uses `value` (time duration)
         * - **allowed_recipient_domains**: Uses `value` (recipient domain allowed for sandbox sends)
         * - **auto_link_identifier_attributes**: Uses `schemas` (entity schema slug → identifier attributes)
         *   and `excluded_senders` (sender addresses or domains never auto-linked)
         * - **default_header_partial** / **default_footer_partial**: Uses `value` (the partial's id)
         * - **whatsapp_usage_per_person**: Uses `value` (`on` or `off`)
         *
         */
        Setting;
        /**
         * A vendor's sender address as a partner sees it. Its configuration stays with the vendor.
         */
        export interface SharedEmailAddress {
            /**
             * example:
             * service@vendor.de
             */
            address: string;
            /**
             * Display name of the address
             * example:
             * Vendor Service
             */
            name?: string;
            /**
             * The vendor's shared inbox the address belongs to, when that inbox is shared too.
             * example:
             * a10bd0ff-4391-4cfc-88ee-b19d718a9bf7
             */
            shared_inbox_id?: string;
            default_signature?: /**
             * The vendor's default signature of a shared address, read-only for the partner. Present only when the address
             * has a default signature and that signature is enabled. No other vendor signature is shared.
             *
             */
            SharedSignature;
        }
        /**
         * Shared inbox configuration with all associated metadata.
         */
        export interface SharedInboxResponse {
            /**
             * Unique identifier of the shared inbox
             * example:
             * a10bd0ff-4391-4cfc-88ee-b19d718a9bf7
             */
            id: string;
            /**
             * Timestamp when the resource was created
             * example:
             * 2024-01-15T10:30:00Z
             */
            created_at: string; // date-time
            /**
             * Timestamp when the resource was last updated
             * example:
             * 2024-01-20T14:45:00Z
             */
            updated_at?: string; // date-time
            /**
             * User ID of the user who created the resource
             * example:
             * user-123
             */
            created_by?: string;
            /**
             * User ID of the user who last updated the resource
             * example:
             * user-456
             */
            updated_by?: string;
            /**
             * Display name of the shared inbox
             * example:
             * Customer Support
             */
            name: string;
            /**
             * Hex color code for visual identification
             * example:
             * #4CAF50
             */
            color: string;
            /**
             * List of user IDs assigned to this inbox
             * example:
             * [
             *   "user-123",
             *   "user-456"
             * ]
             */
            assignees: string[];
            /**
             * Description of the inbox purpose
             * example:
             * Incoming customer support requests
             */
            description?: string;
            /**
             * ID of the associated storage bucket for messages
             * example:
             * bucket-xyz
             */
            bucket_id: string;
        }
        /**
         * A vendor's shared inbox as a partner sees it. Assignees stay with the vendor.
         */
        export interface SharedInboxSummary {
            /**
             * example:
             * a10bd0ff-4391-4cfc-88ee-b19d718a9bf7
             */
            id: string;
            /**
             * example:
             * Customer Service
             */
            name: string;
            /**
             * example:
             * #4CAF50
             */
            color: string;
            /**
             * example:
             * Incoming customer requests
             */
            description?: string;
            /**
             * The vendor's buckets in this inbox. A thread's `bucket_id` among them means the thread is in this inbox.
             * example:
             * [
             *   "bucket-abc"
             * ]
             */
            bucket_ids: string[];
        }
        /**
         * The vendor's default signature of a shared address, read-only for the partner. Present only when the address
         * has a default signature and that signature is enabled. No other vendor signature is shared.
         *
         */
        export interface SharedSignature {
            /**
             * example:
             * 3f6c1a2e-9b7d-4c1e-8f2a-5d6e7f8a9b0c
             */
            id: string;
            /**
             * example:
             * Vendor Service signature
             */
            name?: string;
            /**
             * example:
             * <p>Kind regards,<br/>Vendor Service</p>
             */
            html: string;
            /**
             * example:
             * Kind regards, Vendor Service
             */
            text: string;
        }
        /**
         * What one vendor organization shares with the caller's organization.
         */
        export interface SharedWithMeVendor {
            /**
             * example:
             * 20000936
             */
            vendor_org_id: string;
            /**
             * Addresses the partner may send from when acting for this vendor: those shared directly and those
             * belonging to a shared inbox. Inactive addresses are left out.
             *
             */
            email_addresses: /* A vendor's sender address as a partner sees it. Its configuration stays with the vendor. */ SharedEmailAddress[];
            shared_inboxes: /* A vendor's shared inbox as a partner sees it. Assignees stay with the vendor. */ SharedInboxSummary[];
        }
        /**
         * Setting that allows to add a signature.
         */
        export type SignatureSetting = "signature";
        export interface SmtpConnection {
            /**
             * Stable identifier for this SMTP connection
             */
            connection_id: string;
            /**
             * Hostname of the SMTP server (e.g. smtp.mailgun.org)
             */
            smtp_host: string;
            /**
             * SMTP port (typically 587 for STARTTLS or 465 for TLS). A string, because it
             * may hold a `{{ env.your_key }}` reference rather than a literal port.
             *
             */
            smtp_port: string;
            /**
             * Connection security mode. Plaintext SMTP is not offered: it would put the
             * SMTP password on the wire in the clear.
             * - tls: Implicit TLS (port 465)
             * - starttls: STARTTLS upgrade (port 587)
             *
             */
            smtp_secure: "tls" | "starttls";
            /**
             * SMTP auth username
             */
            smtp_username: string;
            /**
             * Only returned when the stored value is exactly one `{{ env.your_key }}`
             * reference, which names a secret rather than being one — that lets the
             * settings UI edit the reference without dropping it. A literal password, or a
             * partly templated one, is omitted entirely: submit an update without this
             * field to keep the stored value.
             *
             */
            smtp_password?: string;
            connected_by_display_name?: string;
            connected_by_email?: string; // email
            connected_by_user_id?: string;
            connected_at?: string; // date-time
            updated_at?: string; // date-time
            last_tested_at?: string; // date-time
            last_test_status?: "ok" | "auth_failed" | "tls_failed" | "host_unreachable" | "timeout" | "secret_missing" | "unknown";
            /**
             * Latest test error message, if any
             */
            last_test_error?: string;
        }
        /**
         * An address allowed to send through a custom SMTP connection. Mirrors an Outlook
         * mailbox: the address, its display name and its assignees live on the shared
         * email-address record, while this row binds it to a set of SMTP credentials.
         *
         */
        export interface SmtpSender {
            /**
             * The sender address. Stored lower-cased.
             */
            email: string; // email
            /**
             * SMTP connection this address sends through
             */
            connection_id: string;
            /**
             * Default Reply-To for messages from this address. Custom SMTP is send-only, so
             * point this at a mailbox someone actually monitors. May contain a
             * `{{ env.your_key }}` template, so this is not constrained to `format: email`.
             * A per-message Reply-To still wins.
             *
             */
            reply_to_email?: string;
            connected_at?: string; // date-time
            connected_by_user_id?: string;
        }
        export interface SmtpTestResult {
            status: "ok" | "auth_failed" | "tls_failed" | "host_unreachable" | "timeout" | "secret_missing" | "unknown";
            error?: string;
            tested_at: string; // date-time
        }
        /**
         * Request payload for updating an email address configuration.
         * All fields are optional; only provided fields will be updated.
         *
         */
        export interface UpdateEmailAddressPayload {
            /**
             * Display name shown as the sender name in emails
             * example:
             * Sales Team
             */
            name?: string;
            /**
             * List of user IDs who can send from this address
             * example:
             * [
             *   "user-123",
             *   "user-456"
             * ]
             */
            user_ids?: string[];
            /**
             * List of group IDs whose members can send from this address
             * example:
             * [
             *   "group-789"
             * ]
             */
            group_ids?: string[];
            /**
             * ID of the signature to use by default when sending from this address
             * example:
             * sig-abc
             */
            default_signature_id?: string;
            /**
             * ID of the shared inbox to associate with this address
             * example:
             * inbox-xyz
             */
            shared_inbox_id?: string;
            /**
             * Whether the email address is active and can be used for sending
             * example:
             * true
             */
            is_active?: boolean;
        }
        /**
         * Request payload for updating a shared inbox configuration.
         * All fields are optional; only provided fields will be updated.
         *
         */
        export interface UpdateSharedInboxPayload {
            /**
             * Hex color code for visual identification in the UI
             * example:
             * #4CAF50
             */
            color?: string;
            /**
             * Display name of the shared inbox
             * example:
             * Customer Support
             */
            name?: string;
            /**
             * List of user IDs assigned to this inbox
             * example:
             * [
             *   "user-123",
             *   "user-456"
             * ]
             */
            assignees?: string[];
            /**
             * Optional description of the inbox purpose
             * example:
             * Incoming customer support requests
             */
            description?: string;
        }
        /**
         * Partial update; omitted fields keep their existing values.
         */
        export interface UpdateSmtpConnectionRequest {
            smtp_host?: string;
            /**
             * A port between 1 and 65535, or a `{{ env.your_key }}` template resolving to
             * one. An integer is still accepted, so callers predating the template support
             * keep working.
             *
             */
            smtp_port?: /**
             * A port between 1 and 65535, or a `{{ env.your_key }}` template resolving to
             * one. An integer is still accepted, so callers predating the template support
             * keep working.
             *
             */
            string | number;
            smtp_secure?: "tls" | "starttls";
            smtp_username?: string;
            smtp_password?: string;
        }
        export interface WhatsAppError {
            status: number;
            error: string;
            code: "WHATSAPP_CHANNEL_DISABLED" | "WHATSAPP_NOT_ACTIVATED" | "WHATSAPP_ACTIVATION_UNKNOWN" | "WHATSAPP_NOT_CONFIGURED" | "WHATSAPP_CODE_EXCHANGE_FAILED" | "WHATSAPP_SUBSCRIBE_FAILED" | "WHATSAPP_PHONE_LOOKUP_FAILED" | "WHATSAPP_SECRET_STORE_FAILED" | "WHATSAPP_NUMBER_ALREADY_CONNECTED" | "WHATSAPP_ACCOUNT_NOT_FOUND" | "WHATSAPP_NUMBER_NOT_FOUND" | "WHATSAPP_SHARED_INBOX_NOT_FOUND" | "WHATSAPP_AI_AGENT_DISABLED" | "WHATSAPP_WEBSITE_CHAT_NOT_FOUND" | "WHATSAPP_WEBSITE_CHAT_WITHOUT_AGENT" | "WHATSAPP_WEBSITE_CHAT_FORBIDDEN" | "WHATSAPP_WEBSITE_CHAT_UNKNOWN" | "WHATSAPP_NOT_CONNECTED" | "WHATSAPP_TEMPLATES_DISABLED" | "WHATSAPP_TEMPLATE_NOT_FOUND" | "WHATSAPP_TEMPLATE_FORBIDDEN" | "WHATSAPP_TEMPLATE_BEING_CREATED" | "WHATSAPP_TEMPLATE_SCHEMA_MISSING" | "WHATSAPP_TEMPLATE_STORE_FAILED" | "WHATSAPP_TEMPLATE_LANGUAGE_FIXED" | "WHATSAPP_TEMPLATE_CHANGED" | "WHATSAPP_TEMPLATE_INVALID" | "WHATSAPP_TEMPLATE_TOO_LARGE" | "WHATSAPP_TEMPLATE_IN_REVIEW" | "WHATSAPP_TEMPLATE_REFUSED";
        }
        /**
         * What Meta says about a WhatsApp phone number at the time of the call
         */
        export interface WhatsAppNumberHealth {
            phone_number_id: string;
            checked_at: string; // date-time
            /**
             * Meta's verdict on whether the number can send messages, across the number, its account, the business
             * and the app. `LIMITED` means it can, with limitations. `UNKNOWN` means Meta gave no verdict.
             *
             */
            can_send_message: "AVAILABLE" | "LIMITED" | "BLOCKED" | "UNKNOWN";
            /**
             * Meta's own status of the number. A number sends and receives only when it is `CONNECTED`.
             * example:
             * CONNECTED
             */
            status?: string;
            /**
             * Meta's current quality rating of the number
             * example:
             * GREEN
             */
            quality_rating?: string;
            /**
             * What stands in the way, in Meta's own words. Blocking issues come first. Empty when nothing does.
             */
            issues: {
                /**
                 * The part Meta reports on
                 * example:
                 * PHONE_NUMBER
                 */
                entity_type: string;
                severity: "blocking" | "limiting";
                description: string;
                /**
                 * What Meta suggests to do about a blocking issue
                 */
                solution?: string;
                /**
                 * Meta's code of a blocking issue
                 */
                error_code?: number;
            }[];
        }
        export interface WhatsAppStatus {
            /**
             * Whether at least one phone number is connected
             */
            connected: boolean;
            accounts: {
                waba_id: string;
                business_name: string;
                /**
                 * User ID who connected the account
                 */
                connected_by: string;
                connected_at: string; // date-time
                numbers: {
                    phone_number_id: string;
                    /**
                     * E.164 with leading `+`
                     * example:
                     * +4915123456789
                     */
                    display_phone_number: string;
                    verified_name: string;
                    /**
                     * example:
                     * GREEN
                     */
                    quality_rating?: string;
                    status: "connected" | "disconnected";
                    /**
                     * Shared inbox that new conversations with this number are filed in. Absent means the organization's default inbox.
                     */
                    shared_inbox_id?: string;
                    /**
                     * Website Chat whose AI agent answers this number. Absent means people answer. Never in the answers of connect and disconnect, which do not need the permission to view email settings.
                     */
                    ai_website_chat_id?: string;
                }[];
            }[];
        }
        export interface WhatsAppTemplate {
            template_id: string;
            name: string;
            /**
             * example:
             * de
             */
            language: string;
            content: /* At most 8 KB as JSON in UTF-8 */ WhatsAppTemplateContent;
            /**
             * The version of the submission this content equals, or the one it gets when it is submitted. The `label` and
             * `source` of a variable are not part of that: agents get a change of those at once.
             *
             */
            content_version: number;
            /**
             * Newest first. Per account the latest, the older one that can still be sent, and older ones still in review; at most 3.
             */
            submissions: /* What one WhatsApp Business Account was given, and what Meta made of it */ WhatsAppTemplateSubmission[];
            created_at: string; // date-time
            updated_at: string; // date-time
            /**
             * When the statuses were last read from Meta. Missing before the first time, and for a draft.
             */
            synced_at?: string; // date-time
            /**
             * Another one after every edit, wherever it was made, but not when only the status changes. Send it back when
             * updating, submitting or deleting the template; it has no meaning beyond that.
             *
             */
            revision: string;
            /**
             * The worst status among the connected accounts, each with its latest submission
             */
            status: "draft" | "in_review" | "approved" | "rejected" | "paused" | "disabled";
            status_reason?: /**
             * Why the status is `disabled` when Meta did not disable the template. `category_changed`: Meta approved it, but
             * not as a service message (`UTILITY`), so agents cannot send it. `changed_outside`: somebody changed the text at
             * Meta, so it is no longer the one submitted here. Either can be submitted again.
             *
             */
            WhatsAppTemplateStatusReason;
            /**
             * Whether agents can send a version of it from at least one connected account
             */
            sendable: boolean;
            /**
             * Whether the content is another one than what was last submitted. False for a draft.
             */
            has_unsubmitted_changes: boolean;
            /**
             * Whether at least one connected account does not have this content, and no submission of it is open or running.
             * Does not say that the content is valid.
             *
             */
            can_submit: boolean;
            /**
             * Connected accounts with the status `draft`, for example after a reconnect
             */
            missing_accounts: number;
            /**
             * The connected WhatsApp Business Accounts
             */
            accounts: {
                waba_id: string;
                name?: string;
                /**
                 * The connected phone numbers of the account, E.164 with leading `+`
                 */
                numbers: string[];
                status: /**
                 * `draft` means never submitted. `in_review` also covers a submission of which Meta has yet to say what became of
                 * it. If Meta turns out not to have it, the status is again what it was before.
                 *
                 */
                WhatsAppTemplateStatus;
                status_reason?: /**
                 * Why the status is `disabled` when Meta did not disable the template. `category_changed`: Meta approved it, but
                 * not as a service message (`UTILITY`), so agents cannot send it. `changed_outside`: somebody changed the text at
                 * Meta, so it is no longer the one submitted here. Either can be submitted again.
                 *
                 */
                WhatsAppTemplateStatusReason;
                /**
                 * The version the status is about, also while its submission is open. Missing for a draft.
                 */
                version?: number;
                rejected_reason?: string;
                sendable: boolean;
            }[];
        }
        /**
         * At most 8 KB as JSON in UTF-8
         */
        export interface WhatsAppTemplateContent {
            /**
             * The text, with variables written as `{{key}}`
             * example:
             * Hello {{first_name}}, we have an update on your request.
             */
            body: string;
            /**
             * The variables used in the text
             */
            variables: [
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?,
                {
                    /**
                     * example:
                     * first_name
                     */
                    key: string; // ^[a-z][a-z_]{0,39}$
                    /**
                     * What agents see when they fill in the variable
                     * example:
                     * First name
                     */
                    label: string;
                    /**
                     * A sample value for Meta's review
                     * example:
                     * Anna
                     */
                    example: string;
                    /**
                     * Variable expression that prefills the value
                     * example:
                     * {{contact.first_name}}
                     */
                    source?: string;
                }?
            ];
            /**
             * Quick replies below the text. Submitting takes plain text only, without variables, emojis, line breaks or `*`, `_`, `~`.
             */
            buttons: [
                string?,
                string?,
                string?
            ];
        }
        export interface WhatsAppTemplateCreate {
            /**
             * Shown in epilot. Several templates can have the same name.
             * example:
             * Update on your request
             */
            name: string; // \S
            language: "de" | "en";
            content: /* At most 8 KB as JSON in UTF-8 */ WhatsAppTemplateContent;
            /**
             * A new UUID per template, the same when the request is repeated
             */
            client_key?: string; // ^[0-9a-fA-F]{8}(-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$
        }
        export interface WhatsAppTemplateInput {
            /**
             * Shown in epilot. Several templates can have the same name.
             * example:
             * Update on your request
             */
            name: string; // \S
            language: "de" | "en";
            content: /* At most 8 KB as JSON in UTF-8 */ WhatsAppTemplateContent;
        }
        export interface WhatsAppTemplateInvalidError {
            status: number;
            error: string;
            code: "WHATSAPP_CHANNEL_DISABLED" | "WHATSAPP_NOT_ACTIVATED" | "WHATSAPP_ACTIVATION_UNKNOWN" | "WHATSAPP_NOT_CONFIGURED" | "WHATSAPP_CODE_EXCHANGE_FAILED" | "WHATSAPP_SUBSCRIBE_FAILED" | "WHATSAPP_PHONE_LOOKUP_FAILED" | "WHATSAPP_SECRET_STORE_FAILED" | "WHATSAPP_NUMBER_ALREADY_CONNECTED" | "WHATSAPP_ACCOUNT_NOT_FOUND" | "WHATSAPP_NUMBER_NOT_FOUND" | "WHATSAPP_SHARED_INBOX_NOT_FOUND" | "WHATSAPP_AI_AGENT_DISABLED" | "WHATSAPP_WEBSITE_CHAT_NOT_FOUND" | "WHATSAPP_WEBSITE_CHAT_WITHOUT_AGENT" | "WHATSAPP_WEBSITE_CHAT_FORBIDDEN" | "WHATSAPP_WEBSITE_CHAT_UNKNOWN" | "WHATSAPP_NOT_CONNECTED" | "WHATSAPP_TEMPLATES_DISABLED" | "WHATSAPP_TEMPLATE_NOT_FOUND" | "WHATSAPP_TEMPLATE_FORBIDDEN" | "WHATSAPP_TEMPLATE_BEING_CREATED" | "WHATSAPP_TEMPLATE_SCHEMA_MISSING" | "WHATSAPP_TEMPLATE_STORE_FAILED" | "WHATSAPP_TEMPLATE_LANGUAGE_FIXED" | "WHATSAPP_TEMPLATE_CHANGED" | "WHATSAPP_TEMPLATE_INVALID" | "WHATSAPP_TEMPLATE_TOO_LARGE" | "WHATSAPP_TEMPLATE_IN_REVIEW" | "WHATSAPP_TEMPLATE_REFUSED";
            issues: {
                code: "body_empty" | "body_too_long" | "content_too_large" | "starts_with_variable" | "ends_with_variable" | "adjacent_variables" | "example_missing" | "example_invalid" | "unknown_variable" | "unused_variable" | "malformed_variable" | "too_many_variables" | "too_many_blank_lines" | "button_empty" | "button_too_long" | "button_format" | "button_duplicate" | "too_many_buttons" | "language_unknown";
                /**
                 * `body`, `variables.{key}`, `buttons`, `buttons.{index}` or `language`
                 * example:
                 * variables.first_name
                 */
                field?: string;
            }[];
        }
        export interface WhatsAppTemplateList {
            templates: WhatsAppTemplate[];
            /**
             * Whether Meta could not be read, so that the statuses may be out of date
             */
            sync_failed: boolean;
        }
        /**
         * `not_connected`: epilot has lost its access, the account has to be connected again. `not_permitted`: Meta does not
         * let the account create templates. `pending`: not refused, Meta has yet to say what became of the submission; try
         * again in a few minutes.
         *
         */
        export type WhatsAppTemplateRefusalReason = "duplicate_content" | "invalid_format" | "name_taken" | "limit_reached" | "not_permitted" | "not_connected" | "pending" | "unknown";
        export interface WhatsAppTemplateRefusedError {
            status: number;
            error: string;
            code: "WHATSAPP_CHANNEL_DISABLED" | "WHATSAPP_NOT_ACTIVATED" | "WHATSAPP_ACTIVATION_UNKNOWN" | "WHATSAPP_NOT_CONFIGURED" | "WHATSAPP_CODE_EXCHANGE_FAILED" | "WHATSAPP_SUBSCRIBE_FAILED" | "WHATSAPP_PHONE_LOOKUP_FAILED" | "WHATSAPP_SECRET_STORE_FAILED" | "WHATSAPP_NUMBER_ALREADY_CONNECTED" | "WHATSAPP_ACCOUNT_NOT_FOUND" | "WHATSAPP_NUMBER_NOT_FOUND" | "WHATSAPP_SHARED_INBOX_NOT_FOUND" | "WHATSAPP_AI_AGENT_DISABLED" | "WHATSAPP_WEBSITE_CHAT_NOT_FOUND" | "WHATSAPP_WEBSITE_CHAT_WITHOUT_AGENT" | "WHATSAPP_WEBSITE_CHAT_FORBIDDEN" | "WHATSAPP_WEBSITE_CHAT_UNKNOWN" | "WHATSAPP_NOT_CONNECTED" | "WHATSAPP_TEMPLATES_DISABLED" | "WHATSAPP_TEMPLATE_NOT_FOUND" | "WHATSAPP_TEMPLATE_FORBIDDEN" | "WHATSAPP_TEMPLATE_BEING_CREATED" | "WHATSAPP_TEMPLATE_SCHEMA_MISSING" | "WHATSAPP_TEMPLATE_STORE_FAILED" | "WHATSAPP_TEMPLATE_LANGUAGE_FIXED" | "WHATSAPP_TEMPLATE_CHANGED" | "WHATSAPP_TEMPLATE_INVALID" | "WHATSAPP_TEMPLATE_TOO_LARGE" | "WHATSAPP_TEMPLATE_IN_REVIEW" | "WHATSAPP_TEMPLATE_REFUSED";
            reason: /**
             * `not_connected`: epilot has lost its access, the account has to be connected again. `not_permitted`: Meta does not
             * let the account create templates. `pending`: not refused, Meta has yet to say what became of the submission; try
             * again in a few minutes.
             *
             */
            WhatsAppTemplateRefusalReason;
            failures: /* The connected accounts that did not get the text. Empty when all have it. */ WhatsAppTemplateSubmitFailures;
        }
        /**
         * `draft` means never submitted. `in_review` also covers a submission of which Meta has yet to say what became of
         * it. If Meta turns out not to have it, the status is again what it was before.
         *
         */
        export type WhatsAppTemplateStatus = "draft" | "in_review" | "approved" | "rejected" | "paused" | "disabled";
        /**
         * Why the status is `disabled` when Meta did not disable the template. `category_changed`: Meta approved it, but
         * not as a service message (`UTILITY`), so agents cannot send it. `changed_outside`: somebody changed the text at
         * Meta, so it is no longer the one submitted here. Either can be submitted again.
         *
         */
        export type WhatsAppTemplateStatusReason = "category_changed" | "changed_outside";
        /**
         * What one WhatsApp Business Account was given, and what Meta made of it
         */
        export interface WhatsAppTemplateSubmission {
            waba_id: string;
            meta_template_id: string;
            meta_name: string;
            /**
             * The `content_version` that was submitted
             */
            version: number;
            /**
             * The text Meta was given. Left out where templates are listed, and for a caller who may not see all of the
             * template's text.
             *
             */
            content?: {
                /**
                 * The text, with variables written as `{{key}}`
                 * example:
                 * Hello {{first_name}}, we have an update on your request.
                 */
                body: string;
                /**
                 * The variables used in the text
                 */
                variables: [
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?,
                    {
                        /**
                         * example:
                         * first_name
                         */
                        key: string; // ^[a-z][a-z_]{0,39}$
                        /**
                         * What agents see when they fill in the variable
                         * example:
                         * First name
                         */
                        label: string;
                        /**
                         * A sample value for Meta's review
                         * example:
                         * Anna
                         */
                        example: string;
                        /**
                         * Variable expression that prefills the value
                         * example:
                         * {{contact.first_name}}
                         */
                        source?: string;
                    }?
                ];
                /**
                 * Quick replies below the text. Submitting takes plain text only, without variables, emojis, line breaks or `*`, `_`, `~`.
                 */
                buttons: [
                    string?,
                    string?,
                    string?
                ];
            };
            /**
             * What Meta says. `approved` can only be sent when the category is `UTILITY`.
             */
            status: "in_review" | "approved" | "rejected" | "paused" | "disabled";
            /**
             * Somebody changed the text at Meta. It comes with `disabled`, whatever Meta says.
             */
            status_reason?: "changed_outside";
            /**
             * Meta's reason
             * example:
             * INVALID_FORMAT
             */
            rejected_reason?: string;
            /**
             * Meta's category. Only `UTILITY` templates can be sent. Missing until Meta names one; until then the template counts as in review.
             * example:
             * UTILITY
             */
            category?: string;
            submitted_at: string; // date-time
            status_changed_at: string; // date-time
        }
        /**
         * The connected accounts that did not get the text. Empty when all have it.
         */
        export type WhatsAppTemplateSubmitFailures = {
            waba_id: string;
            reason: /**
             * `not_connected`: epilot has lost its access, the account has to be connected again. `not_permitted`: Meta does not
             * let the account create templates. `pending`: not refused, Meta has yet to say what became of the submission; try
             * again in a few minutes.
             *
             */
            WhatsAppTemplateRefusalReason;
        }[];
        export interface WhatsAppTemplateSubmitRequest {
            /**
             * The `revision` of the template the caller has seen
             */
            revision: string;
        }
        export interface WhatsAppTemplateSubmitResult {
            template_id: string;
            name: string;
            /**
             * example:
             * de
             */
            language: string;
            content: /* At most 8 KB as JSON in UTF-8 */ WhatsAppTemplateContent;
            /**
             * The version of the submission this content equals, or the one it gets when it is submitted. The `label` and
             * `source` of a variable are not part of that: agents get a change of those at once.
             *
             */
            content_version: number;
            /**
             * Newest first. Per account the latest, the older one that can still be sent, and older ones still in review; at most 3.
             */
            submissions: /* What one WhatsApp Business Account was given, and what Meta made of it */ WhatsAppTemplateSubmission[];
            created_at: string; // date-time
            updated_at: string; // date-time
            /**
             * When the statuses were last read from Meta. Missing before the first time, and for a draft.
             */
            synced_at?: string; // date-time
            /**
             * Another one after every edit, wherever it was made, but not when only the status changes. Send it back when
             * updating, submitting or deleting the template; it has no meaning beyond that.
             *
             */
            revision: string;
            /**
             * The worst status among the connected accounts, each with its latest submission
             */
            status: "draft" | "in_review" | "approved" | "rejected" | "paused" | "disabled";
            status_reason?: /**
             * Why the status is `disabled` when Meta did not disable the template. `category_changed`: Meta approved it, but
             * not as a service message (`UTILITY`), so agents cannot send it. `changed_outside`: somebody changed the text at
             * Meta, so it is no longer the one submitted here. Either can be submitted again.
             *
             */
            WhatsAppTemplateStatusReason;
            /**
             * Whether agents can send a version of it from at least one connected account
             */
            sendable: boolean;
            /**
             * Whether the content is another one than what was last submitted. False for a draft.
             */
            has_unsubmitted_changes: boolean;
            /**
             * Whether at least one connected account does not have this content, and no submission of it is open or running.
             * Does not say that the content is valid.
             *
             */
            can_submit: boolean;
            /**
             * Connected accounts with the status `draft`, for example after a reconnect
             */
            missing_accounts: number;
            /**
             * The connected WhatsApp Business Accounts
             */
            accounts: {
                waba_id: string;
                name?: string;
                /**
                 * The connected phone numbers of the account, E.164 with leading `+`
                 */
                numbers: string[];
                status: /**
                 * `draft` means never submitted. `in_review` also covers a submission of which Meta has yet to say what became of
                 * it. If Meta turns out not to have it, the status is again what it was before.
                 *
                 */
                WhatsAppTemplateStatus;
                status_reason?: /**
                 * Why the status is `disabled` when Meta did not disable the template. `category_changed`: Meta approved it, but
                 * not as a service message (`UTILITY`), so agents cannot send it. `changed_outside`: somebody changed the text at
                 * Meta, so it is no longer the one submitted here. Either can be submitted again.
                 *
                 */
                WhatsAppTemplateStatusReason;
                /**
                 * The version the status is about, also while its submission is open. Missing for a draft.
                 */
                version?: number;
                rejected_reason?: string;
                sendable: boolean;
            }[];
            failures: /* The connected accounts that did not get the text. Empty when all have it. */ WhatsAppTemplateSubmitFailures;
        }
        export interface WhatsAppTemplateUpdate {
            /**
             * Shown in epilot. Several templates can have the same name.
             * example:
             * Update on your request
             */
            name: string; // \S
            language: "de" | "en";
            content: /* At most 8 KB as JSON in UTF-8 */ WhatsAppTemplateContent;
            /**
             * The `revision` of the template the caller has seen
             */
            revision: string;
        }
        /**
         * - Whether the WhatsApp usage also shows how many messages each person sent. Off without this setting.
         * - Stored in `value`: `on` or `off`. Any other value is refused.
         * - Only one value per organization: posting again replaces it, and listing returns a single object.
         *
         */
        export type WhatsAppUsagePerPersonSetting = "whatsapp_usage_per_person";
        /**
         * - Setting that specifies a list of addresses exempt from being flagged as duplicate emails.
         * - An email will be flagged as a duplicate if it has the same content and is sent to the same recipient within the time frame specified in the RestrictDuplicatesWithinSetting.
         *
         */
        export type WhitelistEmailAddressSetting = "whitelist_email_address";
    }
}
export declare namespace Paths {
    namespace AddDomain {
        export type RequestBody = /* Custom email domain configuration. */ Components.Schemas.Domain;
        namespace Responses {
            export type $200 = Components.Schemas.SettingsResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace AddEmailAddress {
        export type RequestBody = /* Request payload for creating a new email address. */ Components.Schemas.CreateEmailAddressPayload;
        namespace Responses {
            export type $201 = Components.Responses.CreateEmailAddressSuccessResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace AddSetting {
        export type RequestBody = /**
         * Generic setting object used for various email configuration types.
         * The applicable fields depend on the setting type:
         * - **signature**: Uses `name`, `value` (plain text), and `html` (rich text)
         * - **email_domain**: Uses `value` (domain name)
         * - **whitelist_email_address**: Uses `value` (email address)
         * - **restrict_duplicates_within**: Uses `value` (time duration)
         * - **allowed_recipient_domains**: Uses `value` (recipient domain allowed for sandbox sends)
         * - **auto_link_identifier_attributes**: Uses `schemas` (entity schema slug → identifier attributes)
         *   and `excluded_senders` (sender addresses or domains never auto-linked)
         * - **default_header_partial** / **default_footer_partial**: Uses `value` (the partial's id)
         * - **whatsapp_usage_per_person**: Uses `value` (`on` or `off`)
         *
         */
        Components.Schemas.Setting;
        namespace Responses {
            export type $200 = Components.Schemas.SettingsResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace AddSharedInbox {
        export type RequestBody = /* Request payload for creating a new shared inbox. */ Components.Schemas.CreateSharedInboxPayload;
        namespace Responses {
            export type $201 = Components.Responses.CreateSharedInboxSuccessResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.ServiceUnavailable;
        }
    }
    namespace CancelMailboxSync {
        namespace Parameters {
            export type Email = string; // email
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * Execution ID of the stopped sync
                 */
                execution_id: string;
                status: Components.Schemas.MailboxSyncStatuses;
            }
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
            export interface $500 {
            }
        }
    }
    namespace ConnectMsTeams {
        namespace Responses {
            export interface $200 {
                connected?: boolean;
                connected_at?: string; // date-time
            }
            export type $403 = Components.Responses.PricingTierRequired;
        }
    }
    namespace ConnectOutlook {
        export type RequestBody = /**
         * Feature flags selecting which Microsoft Graph scopes to request.
         * At least one flag must be true. Passing a superset of previously
         * granted features triggers incremental consent for the delta only.
         *
         */
        Components.Schemas.ConnectOutlookRequest;
        namespace Responses {
            export interface $200 {
                authorization_url: string;
            }
            export type $400 = Components.Responses.OutlookErrorResponse;
            export type $403 = Components.Responses.OutlookErrorResponse;
        }
    }
    namespace ConnectOutlookMailbox {
        export interface RequestBody {
            /**
             * Email address of the Outlook mailbox to connect
             */
            email: string; // email
            /**
             * Shared inbox ID to associate with the mailbox. Defaults to the default shared inbox.
             */
            shared_inbox_id?: string;
            /**
             * Sender name to use for the Outlook mailbox email address.
             */
            name?: string;
            /**
             * User IDs for which this email address should be available by default.
             */
            user_ids?: string[];
            /**
             * Group IDs for which this email address should be available by default.
             */
            group_ids?: string[];
            /**
             * Default signature ID to use for this Outlook mailbox email address.
             */
            default_signature_id?: string;
            /**
             * Optional timeframe for initial mailbox sync. When provided, triggers an automatic
             * mailbox sync after connecting the mailbox, syncing emails from the specified period.
             *
             */
            mailboxSyncTimeframe?: "5m" | "1d" | "1w" | "2w" | "1m" | "3m" | "6m" | "1y" | "2y";
            sync_options?: /**
             * Per-mailbox options for what happens in epilot when a mail is deleted in Outlook.
             *
             */
            Components.Schemas.OutlookMailboxSyncOptions;
            sync_folder_ids?: /**
             * Ids of the additional mail folders to sync next to Inbox and Sent Items, as returned by
             * `listOutlookMailboxFolders`. At most 200 folders; duplicates are ignored.
             *
             * example:
             * [
             *   "AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA="
             * ]
             */
            Components.Schemas.OutlookSyncFolderIds;
        }
        namespace Responses {
            export interface $201 {
                email_address: /* Email address configuration with all associated metadata. */ Components.Schemas.EmailAddressResponse;
                /**
                 * The email of the connected mailbox
                 */
                outlook_email: string; // email
                /**
                 * Microsoft Entra tenant ID that provisions this mailbox
                 */
                tenant_id: string;
                /**
                 * The provider type
                 */
                provider: "outlook";
            }
            export interface $400 {
            }
            export interface $401 {
            }
            export interface $403 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
        }
    }
    namespace ConnectSmtpSender {
        export type RequestBody = Components.Schemas.ConnectSmtpSenderRequest;
        namespace Responses {
            export interface $201 {
                email_address: /* Email address configuration with all associated metadata. */ Components.Schemas.EmailAddressResponse;
                sender: /**
                 * An address allowed to send through a custom SMTP connection. Mirrors an Outlook
                 * mailbox: the address, its display name and its assignees live on the shared
                 * email-address record, while this row binds it to a set of SMTP credentials.
                 *
                 */
                Components.Schemas.SmtpSender;
            }
            export interface $400 {
            }
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
            export interface $409 {
            }
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ConnectWhatsApp {
        export interface RequestBody {
            /**
             * Single-use authorization code returned by Embedded Signup
             */
            code: string;
            /**
             * WhatsApp Business Account ID
             */
            waba_id: string;
            /**
             * Meta phone number ID
             */
            phone_number_id: string;
        }
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppStatus;
            export type $403 = Components.Schemas.WhatsAppError | /* Standard error response format for all API errors. */ Components.Schemas.ErrorResponse;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $409 = Components.Schemas.WhatsAppError;
            export type $502 = Components.Schemas.WhatsAppError;
            export type $503 = Components.Schemas.WhatsAppError;
        }
    }
    namespace CreateSmtpConnection {
        namespace Parameters {
            export type SkipTest = boolean;
        }
        export interface QueryParameters {
            skip_test?: Parameters.SkipTest;
        }
        export type RequestBody = Components.Schemas.CreateSmtpConnectionRequest;
        namespace Responses {
            export type $201 = Components.Schemas.SmtpConnection;
            export interface $400 {
            }
            export type $403 = Components.Responses.Forbidden;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace CreateWhatsAppTemplate {
        export type RequestBody = Components.Schemas.WhatsAppTemplateCreate;
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppTemplate;
            export type $201 = Components.Schemas.WhatsAppTemplate;
            export type $400 = Components.Schemas.WhatsAppTemplateInvalidError;
            export type $403 = Components.Schemas.WhatsAppError;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $409 = Components.Schemas.WhatsAppError;
            export type $502 = Components.Responses.WhatsAppTemplateStoreFailed;
            export type $503 = Components.Responses.WhatsAppActivationUnknown;
        }
    }
    namespace DeleteDomain {
        export type RequestBody = /* Custom email domain configuration. */ Components.Schemas.Domain;
        namespace Responses {
            export interface $204 {
            }
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace DeleteEmailAddress {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $204 = Components.Responses.NoContent;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteSetting {
        export interface RequestBody {
            type: Components.Schemas.SettingType;
            /**
             * The unique identifier of the setting to delete
             * example:
             * a10bd0ff-4391-4cfc-88ee-b19d718a9bf7
             */
            id: string;
        }
        namespace Responses {
            export interface $204 {
            }
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace DeleteSharedInbox {
        namespace Parameters {
            export type Id = string;
            export type SuccessorInboxId = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            successorInboxId?: Parameters.SuccessorInboxId;
        }
        namespace Responses {
            export type $204 = Components.Responses.NoContent;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DeleteSmtpConnection {
        namespace Responses {
            export interface $200 {
                success?: boolean;
                connection_id?: string;
            }
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace DeleteWhatsAppTemplate {
        namespace Parameters {
            export type Revision = string;
        }
        export interface QueryParameters {
            revision: Parameters.Revision;
        }
        namespace Responses {
            export interface $204 {
            }
            export type $403 = Components.Schemas.WhatsAppError;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $409 = Components.Schemas.WhatsAppError;
            export type $502 = Components.Responses.WhatsAppTemplateStoreFailed;
        }
    }
    namespace DisconnectMsTeams {
        namespace Responses {
            export interface $200 {
                connected?: boolean;
            }
            export type $403 = Components.Responses.Forbidden;
        }
    }
    namespace DisconnectMyCalendar {
        namespace Responses {
            export interface $204 {
            }
            export interface $404 {
            }
            export interface $500 {
            }
        }
    }
    namespace DisconnectOutlook {
        export interface RequestBody {
            /**
             * Microsoft Entra tenant ID of the connection to disconnect
             */
            tenant_id: string;
        }
        namespace Responses {
            export interface $200 {
                success?: boolean;
                /**
                 * The tenant ID that was disconnected
                 */
                tenant_id?: string;
                /**
                 * List of shared inbox IDs that were affected by the disconnection
                 */
                affected_shared_inboxes?: string[];
            }
            export interface $400 {
            }
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
            export type $409 = /* Why an Outlook mailbox or connection was not disconnected. Nothing was removed. */ Components.Schemas.OutlookDisconnectError;
            export type $500 = /* Why an Outlook mailbox or connection was not disconnected. Nothing was removed. */ Components.Schemas.OutlookDisconnectError;
        }
    }
    namespace DisconnectOutlookMailbox {
        namespace Parameters {
            export type Email = string; // email
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
        namespace Responses {
            export interface $200 {
                success: boolean;
                /**
                 * The email address that was disconnected
                 */
                email: string; // email
            }
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
            export type $409 = /* Why an Outlook mailbox or connection was not disconnected. Nothing was removed. */ Components.Schemas.OutlookDisconnectError;
            export type $500 = /* Why an Outlook mailbox or connection was not disconnected. Nothing was removed. */ Components.Schemas.OutlookDisconnectError;
        }
    }
    namespace DisconnectSmtpSender {
        namespace Responses {
            export interface $200 {
                success: boolean;
                email: string; // email
            }
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace DisconnectWhatsApp {
        export interface RequestBody {
            /**
             * WhatsApp Business Account ID
             */
            waba_id: string;
        }
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppStatus;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.WhatsAppError;
        }
    }
    namespace GetCalendarAdminConsentStatus {
        namespace Responses {
            export type $200 = Components.Schemas.CalendarAdminConsentStatus;
            export interface $401 {
            }
            export interface $500 {
            }
        }
    }
    namespace GetConnectedOutlookEmails {
        namespace Responses {
            export interface $200 {
                outlook_emails: /**
                 * Mapping between an Outlook email and its Outlook Connection.
                 * This tracks which provider/tenant provisions each Outlook email.
                 *
                 */
                Components.Schemas.ConnectedOutlookEmail[];
                /**
                 * Number of Outlook emails
                 */
                count: number;
            }
            export interface $400 {
            }
            export interface $500 {
            }
        }
    }
    namespace GetDomains {
        namespace Responses {
            export type $200 = string[];
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace GetEmailAddress {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Responses.GetEmailAddressSuccessResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetMailboxSyncEstimate {
        namespace Parameters {
            export type Email = string; // email
            export type Since = string; // date-time
            /**
             * example:
             * 1m,1y,2y
             */
            export type Timeframes = string;
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
        export interface QueryParameters {
            timeframes?: /**
             * example:
             * 1m,1y,2y
             */
            Parameters.Timeframes;
            since?: Parameters.Since /* date-time */;
        }
        namespace Responses {
            export interface $200 {
                estimates: Components.Schemas.MailboxSyncEstimate[];
            }
            export interface $400 {
            }
            export interface $404 {
            }
            export interface $500 {
            }
        }
    }
    namespace GetMailboxSyncStatus {
        namespace Parameters {
            export type Email = string; // email
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.MailboxSyncStatus;
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
            export interface $500 {
            }
        }
    }
    namespace GetMsTeamsStatus {
        namespace Responses {
            export interface $200 {
                /**
                 * Whether the Teams channel is connected
                 */
                connected?: boolean;
                /**
                 * When the Teams channel was connected
                 */
                connected_at?: string; // date-time
                /**
                 * User ID who connected the Teams channel
                 */
                connected_by_user_id?: string;
            }
        }
    }
    namespace GetMyCalendarConnection {
        namespace Responses {
            export type $200 = /**
             * Per-user calendar connection metadata, or null when the caller has
             * not connected their personal calendar yet.
             *
             */
            Components.Schemas.MyCalendarConnectionResponse;
            export interface $401 {
            }
            export interface $500 {
            }
        }
    }
    namespace GetOutlookConnectionStatus {
        namespace Responses {
            export interface $200 {
                /**
                 * List of Outlook connections (one per tenant)
                 */
                connections: Components.Schemas.OutlookConnectionStatus[];
                /**
                 * Whether any connections exist
                 */
                has_connections: boolean;
                /**
                 * Whether Microsoft Teams features are enabled for this organization
                 */
                teams_enabled?: boolean;
            }
            export interface $400 {
            }
            export type $403 = Components.Responses.Forbidden;
            export interface $500 {
            }
        }
    }
    namespace GetResourcePartnerShares {
        namespace Parameters {
            export type ResourceId = string;
            export type ResourceType = Components.Schemas.PartnerShareResourceType;
        }
        export interface PathParameters {
            resource_type: Parameters.ResourceType;
            resource_id: Parameters.ResourceId;
        }
        namespace Responses {
            export type $200 = Components.Responses.ResourcePartnerSharesSuccessResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.ServiceUnavailable;
        }
    }
    namespace GetSettings {
        namespace Parameters {
            export type Id = string;
            export type Type = Components.Schemas.SettingType;
        }
        export interface QueryParameters {
            type: Parameters.Type;
            id?: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Schemas.SettingsResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace GetSharedInbox {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Responses.GetSharedInboxSuccessResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace GetSmtpConnection {
        namespace Responses {
            export type $200 = Components.Schemas.SmtpConnection;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace GetWhatsAppNumberHealth {
        namespace Responses {
            export type $200 = /* What Meta says about a WhatsApp phone number at the time of the call */ Components.Schemas.WhatsAppNumberHealth;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $502 = Components.Schemas.WhatsAppError;
        }
    }
    namespace GetWhatsAppStatus {
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppStatus;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.WhatsAppError;
        }
    }
    namespace GetWhatsAppTemplate {
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppTemplate;
            export type $403 = Components.Schemas.WhatsAppError;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $409 = Components.Schemas.WhatsAppError;
            export type $502 = Components.Responses.WhatsAppTemplateStoreFailed;
        }
    }
    namespace ListEmailAddresses {
        namespace Responses {
            export type $200 = Components.Responses.ListEmailAddressesSuccessResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListInboxBuckets {
        namespace Responses {
            export type $200 = Components.Responses.ListInboxBucketsSuccessResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListOutlookMailboxFolders {
        namespace Parameters {
            export type Email = string; // email
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
        namespace Responses {
            export interface $200 {
                folders: /* A mail folder of an Outlook mailbox, as listed from Microsoft Graph. */ Components.Schemas.OutlookMailFolder[];
                /**
                 * Set when the mailbox has more folders than one response returns (500); the
                 * remaining folders are missing from `folders`.
                 *
                 */
                truncated?: boolean;
            }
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
    namespace ListPartnerShares {
        namespace Responses {
            export type $200 = Components.Responses.ListPartnerSharesSuccessResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.ServiceUnavailable;
        }
    }
    namespace ListSendableWhatsAppTemplates {
        namespace Responses {
            export type $200 = Components.Schemas.SendableWhatsAppTemplateList;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.WhatsAppError;
        }
    }
    namespace ListSharedInboxes {
        namespace Responses {
            export type $200 = Components.Responses.ListSharedInboxesSuccessResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListSharedWithMe {
        namespace Parameters {
            export type VendorOrgId = string;
        }
        export interface QueryParameters {
            vendor_org_id?: Parameters.VendorOrgId;
        }
        namespace Responses {
            export type $200 = Components.Responses.ListSharedWithMeSuccessResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.ServiceUnavailable;
        }
    }
    namespace ListSmtpConnections {
        namespace Responses {
            export interface $200 {
                connections: Components.Schemas.SmtpConnection[];
                has_connections: boolean;
            }
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListSmtpSenders {
        namespace Responses {
            export interface $200 {
                senders: /**
                 * An address allowed to send through a custom SMTP connection. Mirrors an Outlook
                 * mailbox: the address, its display name and its assignees live on the shared
                 * email-address record, while this row binds it to a set of SMTP credentials.
                 *
                 */
                Components.Schemas.SmtpSender[];
            }
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace ListWhatsAppTemplates {
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppTemplateList;
            export type $403 = Components.Schemas.WhatsAppError;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $409 = Components.Schemas.WhatsAppError;
            export type $502 = Components.Responses.WhatsAppTemplateStoreFailed;
        }
    }
    namespace OutlookOAuthCallback {
        namespace Parameters {
            export type AdminConsent = string;
            export type ClientInfo = string;
            export type Clientdata = string;
            export type Code = string;
            export type Error = string;
            export type ErrorDescription = string;
            export type ErrorSubcode = string;
            export type ErrorUri = string;
            export type SessionState = string;
            export type State = string;
            export type Tenant = string;
        }
        export interface QueryParameters {
            code?: Parameters.Code;
            state: Parameters.State;
            session_state?: Parameters.SessionState;
            error?: Parameters.Error;
            error_description?: Parameters.ErrorDescription;
            error_subcode?: Parameters.ErrorSubcode;
            client_info?: Parameters.ClientInfo;
            error_uri?: Parameters.ErrorUri;
            admin_consent?: Parameters.AdminConsent;
            tenant?: Parameters.Tenant;
            clientdata?: Parameters.Clientdata;
        }
        namespace Responses {
            export interface $200 {
                connected?: boolean;
                expires_at?: string; // date-time
                scope?: string;
            }
        }
    }
    namespace ProvisionEpilotEmailAddress {
        export type RequestBody = /* Request payload for provisioning an epilot-managed email address. */ Components.Schemas.ProvisionEpilotEmailAddressPayload;
        namespace Responses {
            export type $200 = Components.Responses.ProvisionEpilotEmailAddressSuccessResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace RemoveWhatsAppNumberAiAgent {
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppStatus;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.ServiceUnavailable;
        }
    }
    namespace RetryMailboxSync {
        namespace Parameters {
            export type Email = string; // email
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
        export interface RequestBody {
            /**
             * Execution ID of the sync to retry
             */
            sync_id: string;
            /**
             * Retry scope. Use 'all_failed' to retry all retryable failed messages.
             */
            scope?: "all_failed";
            /**
             * Specific Graph message IDs to retry (alternative to scope)
             */
            message_ids?: string[];
        }
        namespace Responses {
            export interface $202 {
                /**
                 * Execution ID for the retry sync
                 */
                retry_execution_id: string;
                /**
                 * Number of messages queued for retry
                 */
                messages_queued: number;
            }
            export type $403 = Components.Responses.PricingTierRequired;
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
        }
    }
    namespace SetEmailAddressPrimary {
        export type RequestBody = /* Request payload for setting an email address as the organization's primary address. */ Components.Schemas.SetEmailAddressPrimaryPayload;
        namespace Responses {
            export type $200 = Components.Responses.SetEmailAddressPrimarySuccessResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace SetResourcePartnerShares {
        namespace Parameters {
            export type ResourceId = string;
            export type ResourceType = Components.Schemas.PartnerShareResourceType;
        }
        export interface PathParameters {
            resource_type: Parameters.ResourceType;
            resource_id: Parameters.ResourceId;
        }
        export type RequestBody = Components.Schemas.SetResourcePartnerSharesPayload;
        namespace Responses {
            export type $200 = Components.Responses.ResourcePartnerSharesSuccessResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Responses.ServiceUnavailable;
        }
    }
    namespace SetWhatsAppNumberAiAgent {
        export interface RequestBody {
            /**
             * ID of the Website Chat whose AI agent answers
             */
            website_chat_id: string; // uuid ^[0-9a-fA-F]{8}(-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$
        }
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppStatus;
            export type $400 = Components.Schemas.WhatsAppError | {
                status: number;
                error: {
                    [key: string]: any;
                }[];
            };
            export type $403 = Components.Schemas.WhatsAppError | /* Standard error response format for all API errors. */ Components.Schemas.ErrorResponse;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $500 = Components.Responses.InternalServerError;
            export type $503 = Components.Schemas.WhatsAppError | /* Standard error response format for all API errors. */ Components.Schemas.ErrorResponse;
        }
    }
    namespace SetWhatsAppNumberSharedInbox {
        export interface RequestBody {
            /**
             * ID of one of the organization's shared inboxes, or `default` for its default inbox
             */
            shared_inbox_id: string;
        }
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppStatus;
            export type $400 = Components.Schemas.WhatsAppError;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Schemas.WhatsAppError;
        }
    }
    namespace StartMailboxSync {
        namespace Parameters {
            export type Email = string; // email
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
        /**
         * Either `timeframe` or `since`.
         */
        export interface RequestBody {
            /**
             * Sync period, up to now: 5m, 1d, 1w, 2w, 1m, 3m, 6m, 1y or 2y. `custom` is not accepted here; send `since` instead.
             *
             */
            timeframe?: "5m" | "1d" | "1w" | "2w" | "1m" | "3m" | "6m" | "1y" | "2y" | "custom";
            /**
             * Start of a custom period, up to now. At most 2 years back. The sync is recorded with timeframe `custom`.
             *
             */
            since?: string; // date-time
        }
        namespace Responses {
            export interface $202 {
                /**
                 * The execution ID
                 */
                execution_id: string;
                status: Components.Schemas.MailboxSyncStatuses;
                timeframe: /* Mailbox sync period. `custom` is a sync started with an explicit `since`. */ Components.Schemas.MailboxSyncTimeframePeriods;
            }
            export interface $400 {
            }
            export type $403 = Components.Responses.PricingTierRequired;
            export interface $404 {
            }
            export interface $409 {
            }
            export interface $500 {
            }
        }
    }
    namespace SubmitWhatsAppTemplate {
        export type RequestBody = Components.Schemas.WhatsAppTemplateSubmitRequest;
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppTemplateSubmitResult;
            export type $403 = Components.Schemas.WhatsAppError;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $409 = Components.Schemas.WhatsAppError;
            export type $422 = Components.Schemas.WhatsAppTemplateInvalidError;
            export type $502 = Components.Schemas.WhatsAppTemplateRefusedError;
            export type $503 = Components.Responses.WhatsAppActivationUnknown;
        }
    }
    namespace TestSmtpConnection {
        namespace Responses {
            export type $200 = Components.Schemas.SmtpTestResult;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace UpdateEmailAddress {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = /**
         * Request payload for updating an email address configuration.
         * All fields are optional; only provided fields will be updated.
         *
         */
        Components.Schemas.UpdateEmailAddressPayload;
        namespace Responses {
            export type $200 = Components.Responses.UpdateEmailAddressSuccessResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace UpdateOutlookMailboxSyncFolders {
        namespace Parameters {
            export type Email = string; // email
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
        export interface RequestBody {
            sync_folder_ids: /**
             * Ids of the additional mail folders to sync next to Inbox and Sent Items, as returned by
             * `listOutlookMailboxFolders`. At most 200 folders; duplicates are ignored.
             *
             * example:
             * [
             *   "AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA="
             * ]
             */
            Components.Schemas.OutlookSyncFolderIds;
        }
        namespace Responses {
            export interface $200 {
                sync_folders: /* An additional mail folder selected for sync on a connected Outlook mailbox. */ Components.Schemas.OutlookSyncFolder[];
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
        }
    }
    namespace UpdateOutlookMailboxSyncOptions {
        namespace Parameters {
            export type Email = string; // email
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
        export type RequestBody = /**
         * Per-mailbox options for what happens in epilot when a mail is deleted in Outlook.
         *
         */
        Components.Schemas.OutlookMailboxSyncOptions;
        namespace Responses {
            export type $200 = /**
             * Mapping between an Outlook email and its Outlook Connection.
             * This tracks which provider/tenant provisions each Outlook email.
             *
             */
            Components.Schemas.ConnectedOutlookEmail;
            export interface $400 {
            }
            export type $403 = Components.Responses.Forbidden;
            export interface $404 {
            }
            export interface $500 {
            }
        }
    }
    namespace UpdateSetting {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = /**
         * Generic setting object used for various email configuration types.
         * The applicable fields depend on the setting type:
         * - **signature**: Uses `name`, `value` (plain text), and `html` (rich text)
         * - **email_domain**: Uses `value` (domain name)
         * - **whitelist_email_address**: Uses `value` (email address)
         * - **restrict_duplicates_within**: Uses `value` (time duration)
         * - **allowed_recipient_domains**: Uses `value` (recipient domain allowed for sandbox sends)
         * - **auto_link_identifier_attributes**: Uses `schemas` (entity schema slug → identifier attributes)
         *   and `excluded_senders` (sender addresses or domains never auto-linked)
         * - **default_header_partial** / **default_footer_partial**: Uses `value` (the partial's id)
         * - **whatsapp_usage_per_person**: Uses `value` (`on` or `off`)
         *
         */
        Components.Schemas.Setting;
        namespace Responses {
            export type $200 = /**
             * Generic setting object used for various email configuration types.
             * The applicable fields depend on the setting type:
             * - **signature**: Uses `name`, `value` (plain text), and `html` (rich text)
             * - **email_domain**: Uses `value` (domain name)
             * - **whitelist_email_address**: Uses `value` (email address)
             * - **restrict_duplicates_within**: Uses `value` (time duration)
             * - **allowed_recipient_domains**: Uses `value` (recipient domain allowed for sandbox sends)
             * - **auto_link_identifier_attributes**: Uses `schemas` (entity schema slug → identifier attributes)
             *   and `excluded_senders` (sender addresses or domains never auto-linked)
             * - **default_header_partial** / **default_footer_partial**: Uses `value` (the partial's id)
             * - **whatsapp_usage_per_person**: Uses `value` (`on` or `off`)
             *
             */
            Components.Schemas.Setting;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace UpdateSharedInbox {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = /**
         * Request payload for updating a shared inbox configuration.
         * All fields are optional; only provided fields will be updated.
         *
         */
        Components.Schemas.UpdateSharedInboxPayload;
        namespace Responses {
            export type $200 = Components.Responses.UpdateSharedInboxSuccessResponse;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
            export type $500 = Components.Responses.InternalServerError;
        }
    }
    namespace UpdateSmtpConnection {
        namespace Parameters {
            export type SkipTest = boolean;
        }
        export interface QueryParameters {
            skip_test?: Parameters.SkipTest;
        }
        export type RequestBody = /* Partial update; omitted fields keep their existing values. */ Components.Schemas.UpdateSmtpConnectionRequest;
        namespace Responses {
            export type $200 = Components.Schemas.SmtpConnection;
            export interface $400 {
            }
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.Conflict;
        }
    }
    namespace UpdateWhatsAppTemplate {
        export type RequestBody = Components.Schemas.WhatsAppTemplateUpdate;
        namespace Responses {
            export type $200 = Components.Schemas.WhatsAppTemplate;
            export type $400 = Components.Schemas.WhatsAppTemplateInvalidError;
            export type $403 = Components.Schemas.WhatsAppError;
            export type $404 = Components.Schemas.WhatsAppError;
            export type $409 = Components.Schemas.WhatsAppError;
            export type $502 = Components.Responses.WhatsAppTemplateStoreFailed;
        }
    }
    namespace V2ChannelsWhatsappNumbers$PhoneNumberIdAiAgent {
        namespace Parameters {
            export type PhoneNumberId = string;
        }
        export interface PathParameters {
            phone_number_id: Parameters.PhoneNumberId;
        }
    }
    namespace V2ChannelsWhatsappNumbers$PhoneNumberIdHealth {
        namespace Parameters {
            export type PhoneNumberId = string;
        }
        export interface PathParameters {
            phone_number_id: Parameters.PhoneNumberId;
        }
    }
    namespace V2ChannelsWhatsappNumbers$PhoneNumberIdSharedInbox {
        namespace Parameters {
            export type PhoneNumberId = string;
        }
        export interface PathParameters {
            phone_number_id: Parameters.PhoneNumberId;
        }
    }
    namespace V2ChannelsWhatsappNumbers$PhoneNumberIdTemplates {
        namespace Parameters {
            export type PhoneNumberId = string;
        }
        export interface PathParameters {
            phone_number_id: Parameters.PhoneNumberId;
        }
    }
    namespace V2ChannelsWhatsappTemplates$TemplateId {
        namespace Parameters {
            export type TemplateId = string;
        }
        export interface PathParameters {
            template_id: Parameters.TemplateId;
        }
    }
    namespace V2ChannelsWhatsappTemplates$TemplateIdSubmit {
        namespace Parameters {
            export type TemplateId = string;
        }
        export interface PathParameters {
            template_id: Parameters.TemplateId;
        }
    }
    namespace V2SmtpConnections$ConnectionId {
        namespace Parameters {
            export type ConnectionId = string;
        }
        export interface PathParameters {
            connectionId: Parameters.ConnectionId;
        }
    }
    namespace V2SmtpConnections$ConnectionIdTest {
        namespace Parameters {
            export type ConnectionId = string;
        }
        export interface PathParameters {
            connectionId: Parameters.ConnectionId;
        }
    }
    namespace V2SmtpSenders$Email {
        namespace Parameters {
            export type Email = string; // email
        }
        export interface PathParameters {
            email: Parameters.Email /* email */;
        }
    }
    namespace VerifyDnsRecords {
        export type RequestBody = /* Custom email domain configuration. */ Components.Schemas.Domain;
        namespace Responses {
            export type $200 = Components.Schemas.SettingsResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace VerifyDomain {
        export type RequestBody = /* Custom email domain configuration. */ Components.Schemas.Domain;
        namespace Responses {
            export type $200 = Components.Schemas.SettingsResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
    namespace VerifyNameServers {
        export type RequestBody = /* Custom email domain configuration. */ Components.Schemas.Domain;
        namespace Responses {
            export type $200 = Components.Schemas.SettingsResponse;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
        }
    }
}


export interface OperationMethods {
  /**
   * provisionEpilotEmailAddress - provisionEpilotEmailAddress
   * 
   * Provisions or reactivates an epilot-managed email address for the organization.
   * 
   * When provisioning a new epilot email address, any previously active epilot email addresses
   * will be automatically deactivated. Only one epilot email address can be active at a time.
   * 
   * Epilot email addresses use the messaging domain (`@messaging.epilot.cloud` in production) and are
   * fully managed by the platform. Any other domain is refused with 400: `epilot.cloud` and its other
   * subdomains as well as customer and freemail domains. Custom addresses on the organization's own
   * domain are added with addEmailAddress instead.
   * 
   * Requires the `email_setting:create` permission, or `email_setting:edit` to reactivate an
   * epilot email address the organization already has.
   * 
   */
  'provisionEpilotEmailAddress'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ProvisionEpilotEmailAddress.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ProvisionEpilotEmailAddress.Responses.$200>
  /**
   * setEmailAddressPrimary - setEmailAddressPrimary
   * 
   * Sets the specified email address as the primary address for the organization.
   * 
   * The primary email address is used as the default sender address when composing new emails.
   * Only one email address can be primary at a time; setting a new primary will unset the previous one.
   * 
   */
  'setEmailAddressPrimary'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SetEmailAddressPrimary.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetEmailAddressPrimary.Responses.$200>
  /**
   * getEmailAddress - getEmailAddress
   * 
   * Retrieves the details of a specific email address by its ID.
   * 
   * Returns the full configuration including display name, assigned users/groups,
   * default signature, and shared inbox association.
   * 
   */
  'getEmailAddress'(
    parameters?: Parameters<Paths.GetEmailAddress.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetEmailAddress.Responses.$200>
  /**
   * updateEmailAddress - updateEmailAddress
   * 
   * Updates the configuration of an existing email address.
   * 
   * You can modify:
   * - Display name
   * - Assigned users and groups
   * - Default signature
   * - Shared inbox association
   * - Active status
   * 
   */
  'updateEmailAddress'(
    parameters?: Parameters<Paths.UpdateEmailAddress.PathParameters> | null,
    data?: Paths.UpdateEmailAddress.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateEmailAddress.Responses.$200>
  /**
   * deleteEmailAddress - deleteEmailAddress
   * 
   * Permanently deletes an email address from the organization.
   * 
   * **Warning**: This action cannot be undone. Users will no longer be able to send
   * emails from this address after deletion.
   * 
   */
  'deleteEmailAddress'(
    parameters?: Parameters<Paths.DeleteEmailAddress.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteEmailAddress.Responses.$204>
  /**
   * listEmailAddresses - listEmailAddresses
   * 
   * Retrieves all email addresses configured for the organization.
   * 
   * Returns an array of email address configurations including their IDs, display names,
   * assigned users/groups, signatures, and status flags.
   * 
   */
  'listEmailAddresses'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListEmailAddresses.Responses.$200>
  /**
   * addEmailAddress - addEmailAddress
   * 
   * Adds a new email address to the organization.
   * 
   * The email address can be from a custom domain (if configured) or any external
   * email provider. Optionally assign users, groups, and a default signature.
   * 
   * The address is not domain-restricted, epilot.cloud subdomains included: only the
   * organization's epilot address, created with provisionEpilotEmailAddress, must be on the
   * messaging domain. Reserved epilot mailbox names (such as `no-reply`) on epilot domains are
   * refused with 400.
   * 
   */
  'addEmailAddress'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.AddEmailAddress.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AddEmailAddress.Responses.$201>
  /**
   * getSharedInbox - getSharedInbox
   * 
   * Retrieves the details of a specific shared inbox by its ID.
   * 
   * Returns the inbox configuration including name, color, description, assigned team members,
   * and the associated bucket ID.
   * 
   */
  'getSharedInbox'(
    parameters?: Parameters<Paths.GetSharedInbox.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetSharedInbox.Responses.$200>
  /**
   * updateSharedInbox - updateSharedInbox
   * 
   * Updates the configuration of an existing shared inbox.
   * 
   * You can modify the inbox name, color, description, and team member assignments.
   * Changes take effect immediately for all associated email addresses.
   * 
   * **Note**: The name and color of the default inbox cannot be changed. Its description
   * and assignees can be updated like for any other inbox.
   * 
   */
  'updateSharedInbox'(
    parameters?: Parameters<Paths.UpdateSharedInbox.PathParameters> | null,
    data?: Paths.UpdateSharedInbox.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateSharedInbox.Responses.$200>
  /**
   * deleteSharedInbox - deleteSharedInbox
   * 
   * Deletes a shared inbox and reroutes all associated emails to a successor inbox.
   * 
   * When a shared inbox is deleted:
   * - All email addresses associated with this inbox will be reassigned to the successor
   * - If no successor is specified, emails are routed to the default inbox
   * - The inbox's message history is preserved in the successor inbox
   * 
   * **Note**: The default inbox cannot be deleted.
   * 
   * Requires the `email_setting:delete` permission.
   * 
   */
  'deleteSharedInbox'(
    parameters?: Parameters<Paths.DeleteSharedInbox.QueryParameters & Paths.DeleteSharedInbox.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteSharedInbox.Responses.$204>
  /**
   * listSharedInboxes - listSharedInboxes
   * 
   * Retrieves all shared inboxes configured for the organization.
   * 
   * **Note**: The list always includes the default inbox (ID `default`, `bucket_id` `default`).
   * It is provisioned for the organization on first access, so you never need to create it.
   * 
   */
  'listSharedInboxes'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListSharedInboxes.Responses.$200>
  /**
   * addSharedInbox - addSharedInbox
   * 
   * Creates a new shared inbox for the organization.
   * 
   * Shared inboxes help teams organize and categorize incoming emails.
   * Each inbox requires a name and color for visual identification.
   * 
   * With the `partner-shared-inboxes` feature flag on, partner organizations (organization type `Partner`)
   * can't create shared inboxes: they work in the inboxes their vendors share with them. The request answers
   * 403 for them, and 503 when the organization type can't be read.
   * 
   */
  'addSharedInbox'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.AddSharedInbox.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AddSharedInbox.Responses.$201>
  /**
   * listInboxBuckets - listInboxBuckets
   * 
   * Retrieves all inbox buckets for the organization.
   * 
   * Inbox buckets are internal storage containers that correspond to shared inboxes.
   * Each shared inbox has an associated bucket for storing messages.
   * 
   * **Note**: The default bucket (with ID `default`) is not included in this list but
   * is always available for all organizations.
   * 
   */
  'listInboxBuckets'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListInboxBuckets.Responses.$200>
  /**
   * listPartnerShares - listPartnerShares
   * 
   * Lists the sender addresses and shared inboxes the organization shares with partner organizations,
   * one entry per shared resource.
   * 
   * Only the organization itself can read its shares: a request made in another organization through
   * `x-epilot-org-id` gets 403. Returns an empty list while the `partner-shared-inboxes` feature flag is
   * off for the organization, and 503 when the flag can't be evaluated.
   * 
   */
  'listPartnerShares'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListPartnerShares.Responses.$200>
  /**
   * getResourcePartnerShares - getResourcePartnerShares
   * 
   * Lists the partner organizations one sender address or shared inbox is shared with.
   * 
   * Only the organization itself can read its shares: a request made in another organization through
   * `x-epilot-org-id` gets 403.
   * 
   * While the `partner-shared-inboxes` feature flag is off for the organization, answers `sharing_enabled: false`
   * with an empty `partner_org_ids`. That empty list is not an answer about the partners: a caller that takes
   * access away from partners missing from the list must treat `sharing_enabled: false` as "unknown" and revoke
   * nothing. Otherwise `sharing_enabled` is true. Answers 503 when the flag can't be evaluated.
   * 
   */
  'getResourcePartnerShares'(
    parameters?: Parameters<Paths.GetResourcePartnerShares.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetResourcePartnerShares.Responses.$200>
  /**
   * setResourcePartnerShares - setResourcePartnerShares
   * 
   * Replaces the partner organizations a sender address or shared inbox is shared with. Send an empty list to
   * stop sharing it.
   * 
   * Partners get the address itself and its display name, never its configuration. A shared inbox brings the
   * sender addresses that belong to it unless `include_addresses` is false. The default inbox can't be shared.
   * 
   * Every organization added to the list must be an active partner of the caller's organization: a `partner`
   * entity in this organization with that `partner_org_id` and the `Partnership` status. Otherwise the request
   * answers 400 and changes nothing. Partners that stay on the list or are removed aren't checked, so the list
   * can always shrink, also after a partnership ended.
   * 
   * Requires the `email_setting:edit` permission and the `partner-shared-inboxes` feature flag. Only the
   * organization itself can share: a request made in another organization through `x-epilot-org-id` gets 403.
   * Answers 503 when the flag can't be evaluated, or when partners are added and the partnerships can't be read.
   * 
   */
  'setResourcePartnerShares'(
    parameters?: Parameters<Paths.SetResourcePartnerShares.PathParameters> | null,
    data?: Paths.SetResourcePartnerShares.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetResourcePartnerShares.Responses.$200>
  /**
   * listSharedWithMe - listSharedWithMe
   * 
   * Lists the sender addresses and shared inboxes vendor organizations share with the caller's own
   * organization, grouped by vendor. Each group only holds that vendor's resources.
   * 
   * A caller acting in a vendor organization through `x-epilot-org-id` gets only what that vendor shares with
   * the caller's own organization. Returns an empty list while the `partner-shared-inboxes` feature flag is
   * off for the caller's own organization, and leaves out vendors whose own flag is off. Answers 503 when the
   * flag of the caller's organization or of any vendor in the answer can't be evaluated: an outage is never
   * answered as "nothing shared".
   * 
   * A user only sees the vendors whose sharing role (`<vendor_org_id>:sharing_with:<partner_org_id>`) they hold,
   * as read for the caller's token in the caller's own organization (what `GET /v1/permissions/me` of
   * permissions-api returns). Expired roles don't count. Callers with an internal-auth token see every vendor.
   * Answers 503 when the caller's roles can't be read, never every vendor.
   * 
   */
  'listSharedWithMe'(
    parameters?: Parameters<Paths.ListSharedWithMe.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListSharedWithMe.Responses.$200>
  /**
   * connectOutlook - Connect Microsoft 365
   * 
   * Returns the Microsoft authorization URL for Outlook OAuth.
   * 
   * The request body selects which features to request scopes for. Feature
   * flags are additive; Microsoft OAuth scopes are cumulative. Calling this
   * endpoint again with a superset of features (e.g. `mail` already connected,
   * and `calendar` added) triggers Microsoft's incremental-consent flow —
   * the user only sees a consent prompt for the new scopes.
   * 
   * Requires the Professional pricing tier or higher, except when reconnecting an
   * existing connection (the org's connection, or the user's own calendar) for
   * features it already has.
   * 
   * Requires the `email_setting:create` permission, except for a calendar-only request
   * (`calendar: true` without `mail`): that connects the user's own calendar, which every
   * user may do.
   * 
   */
  'connectOutlook'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ConnectOutlook.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ConnectOutlook.Responses.$200>
  /**
   * getOutlookConnectionStatus - Get the Microsoft 365 connections
   * 
   * Returns all Microsoft 365 / Outlook connections for the organization.
   * Supports multiple connections (one per Microsoft tenant).
   * 
   * Each connection includes an `action` field that tells the UI what button to show
   * and what endpoint to call. All actions use POST /v2/outlook/connect.
   * 
   */
  'getOutlookConnectionStatus'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetOutlookConnectionStatus.Responses.$200>
  /**
   * getCalendarAdminConsentStatus - Check whether calendars can be connected
   * 
   * Reports whether the caller's organization can connect personal Outlook
   * calendars.
   * 
   * Connecting a personal calendar requires the tenant admin to have
   * consented to epilot's Microsoft 365 app. That consent is tenant-wide,
   * one-time, and granted for the full scope set (mail + calendar), so the
   * org-level Outlook connection set up during onboarding is the gate.
   * 
   * When consent is missing the response includes `admin_consent_url` for
   * the admin to open, and the UI should ask the user to involve their IT
   * instead of starting an OAuth flow that would fail.
   * 
   */
  'getCalendarAdminConsentStatus'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetCalendarAdminConsentStatus.Responses.$200>
  /**
   * getMyCalendarConnection - Get my calendar connection
   * 
   * Returns the calling user's personal Outlook calendar connection,
   * or null when the user hasn't connected yet.
   * 
   * Per-user calendar connections are distinct from the org-level
   * shared-mailbox connection (`/v2/outlook/connection/status`): each
   * user connects their own delegated token because reading user A's
   * calendar requires user A's consent.
   * 
   */
  'getMyCalendarConnection'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMyCalendarConnection.Responses.$200>
  /**
   * disconnectMyCalendar - Disconnect my calendar
   * 
   * Removes the calling user's personal calendar connection.
   */
  'disconnectMyCalendar'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DisconnectMyCalendar.Responses.$204>
  /**
   * disconnectOutlook - Disconnect Microsoft 365
   * 
   * Removes the Microsoft 365 / Outlook connection for a specific tenant.
   * This deletes the stored tokens and disconnects the integration.
   * 
   */
  'disconnectOutlook'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.DisconnectOutlook.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DisconnectOutlook.Responses.$200>
  /**
   * connectMsTeams - Connect Microsoft Teams
   * 
   * Connects Microsoft Teams channel (click-to-call deep links, meetings) for the organization.
   * Independent of the Microsoft 365 / Outlook connection.
   * 
   * Requires the Professional pricing tier or higher.
   * 
   */
  'connectMsTeams'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ConnectMsTeams.Responses.$200>
  /**
   * disconnectMsTeams - Disconnect Microsoft Teams
   * 
   * Disconnects Microsoft Teams channel for the organization.
   * 
   */
  'disconnectMsTeams'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DisconnectMsTeams.Responses.$200>
  /**
   * getMsTeamsStatus - Get the Microsoft Teams connection
   * 
   * Returns the connection status of the Microsoft Teams channel for the organization.
   * 
   */
  'getMsTeamsStatus'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMsTeamsStatus.Responses.$200>
  /**
   * connectWhatsApp - Connect a WhatsApp number
   * 
   * Completes WhatsApp Embedded Signup for the organization. Exchanges the one-time `code` for a business
   * token (stored encrypted, never returned), subscribes the Meta app to the WhatsApp Business Account and
   * connects the phone number.
   * 
   * Behind the `whatsapp-channel` feature flag: answers 404 `WHATSAPP_CHANNEL_DISABLED` when it is off for the org.
   * WhatsApp is a paid feature: answers 403 `WHATSAPP_NOT_ACTIVATED` until it is activated for the org.
   * A number that is not registered with WhatsApp yet is registered as part of this call, with its
   * messages stored in Germany. If that fails, the number is still connected, and its health reports that it cannot
   * send. Connecting it again tries once more.
   * 
   */
  'connectWhatsApp'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ConnectWhatsApp.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ConnectWhatsApp.Responses.$200>
  /**
   * getWhatsAppStatus - Get the connected accounts and numbers
   * 
   * Returns the connected WhatsApp Business Accounts and phone numbers of the organization.
   * Never includes the access token.
   * 
   */
  'getWhatsAppStatus'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetWhatsAppStatus.Responses.$200>
  /**
   * disconnectWhatsApp - Disconnect a WhatsApp account
   * 
   * Disconnects a WhatsApp Business Account: unsubscribes the Meta app (best effort), deletes the stored
   * access token and removes the account and its phone numbers.
   * 
   */
  'disconnectWhatsApp'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.DisconnectWhatsApp.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DisconnectWhatsApp.Responses.$200>
  /**
   * setWhatsAppNumberSharedInbox - Choose the inbox of a number
   * 
   * Sets the shared inbox that new conversations with a connected WhatsApp phone number are filed in.
   * Conversations that already exist stay where they are. Only that setting changes; the rest of the number
   * stays as it is.
   * 
   * `default` is the organization's default inbox and resets the routing: the number then has no
   * `shared_inbox_id` in the status, which is how the default inbox is stored.
   * 
   * Needs the permission to view email settings as well, because the response is the full WhatsApp status.
   * 
   * Behind the `whatsapp-channel` feature flag: answers 404 `WHATSAPP_CHANNEL_DISABLED` when it is off for the org.
   * 
   */
  'setWhatsAppNumberSharedInbox'(
    parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdSharedInbox.PathParameters> | null,
    data?: Paths.SetWhatsAppNumberSharedInbox.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetWhatsAppNumberSharedInbox.Responses.$200>
  /**
   * setWhatsAppNumberAiAgent - Let an AI agent answer a number
   * 
   * Lets the AI agent of one of the organization's Website Chats answer a connected WhatsApp phone number.
   * Replaces the agent set before. Only that setting changes, and connecting the number again keeps it.
   * 
   * The caller must be allowed to see the Website Chat, and to view email settings, because the response is the
   * full WhatsApp status. The token must belong to the organization itself: the Website Chat is checked with it.
   * 
   * Behind the feature flags `whatsapp-channel` and `whatsapp-ai-agent`.
   * 
   */
  'setWhatsAppNumberAiAgent'(
    parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdAiAgent.PathParameters> | null,
    data?: Paths.SetWhatsAppNumberAiAgent.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetWhatsAppNumberAiAgent.Responses.$200>
  /**
   * removeWhatsAppNumberAiAgent - Stop the AI agent of a number
   * 
   * No AI agent answers this connected WhatsApp phone number any more. Only that setting changes. Needs the
   * permission to view email settings as well, because the response is the full WhatsApp status.
   * 
   * Behind the `whatsapp-channel` feature flag. Works without `whatsapp-ai-agent`, so an agent can always be removed.
   * 
   */
  'removeWhatsAppNumberAiAgent'(
    parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdAiAgent.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RemoveWhatsAppNumberAiAgent.Responses.$200>
  /**
   * getWhatsAppNumberHealth - Check whether a number can send
   * 
   * Asks Meta about a connected WhatsApp phone number at the time of the call: its status, its quality rating
   * and whether it can send messages, with Meta's own description of what stands in the way. A number that was
   * added in the signup but is not registered with Meta yet shows up here; the status route does not know.
   * 
   * Nothing is stored, and the call takes as long as Meta takes to answer.
   * 
   * Behind the `whatsapp-channel` feature flag: answers 404 `WHATSAPP_CHANNEL_DISABLED` when it is off for the org.
   * 
   */
  'getWhatsAppNumberHealth'(
    parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdHealth.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetWhatsAppNumberHealth.Responses.$200>
  /**
   * listWhatsAppTemplates - List templates
   * 
   * Lists the WhatsApp templates the caller may see, sorted by name. Each is a `whatsapp_template` entity. Reads
   * their statuses from Meta first when the last read is more than 10 minutes ago, or more than a minute while a
   * template is in review.
   * 
   * The `submissions` come without their `content`; read a single template to get it.
   * 
   * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
   * 
   */
  'listWhatsAppTemplates'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListWhatsAppTemplates.Responses.$200>
  /**
   * createWhatsAppTemplate - Create a template
   * 
   * Creates a WhatsApp template as a draft. A draft may be incomplete; what is missing is reported when it is submitted.
   * 
   * Send a new `client_key` with each new template: a repeated request with the same key answers with the template the
   * first one created, never with a second one.
   * 
   * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
   * 
   * WhatsApp is a paid feature: answers 403 `WHATSAPP_NOT_ACTIVATED` until it is activated for the org. Reading,
   * changing and deleting templates does not need it.
   * 
   */
  'createWhatsAppTemplate'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateWhatsAppTemplate.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateWhatsAppTemplate.Responses.$200 | Paths.CreateWhatsAppTemplate.Responses.$201>
  /**
   * getWhatsAppTemplate - Get a template
   * 
   * Returns one WhatsApp template. Reads its statuses from Meta first, as often as the list does.
   * 
   * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
   * 
   */
  'getWhatsAppTemplate'(
    parameters?: Parameters<Paths.V2ChannelsWhatsappTemplates$TemplateId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetWhatsAppTemplate.Responses.$200>
  /**
   * updateWhatsAppTemplate - Change a template
   * 
   * Changes the name, the language or the text of a WhatsApp template. What Meta has already approved stays as it is
   * and can still be sent: a changed text only goes to Meta when the template is submitted again.
   * 
   * The language cannot change once the template was submitted.
   * 
   * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
   * 
   */
  'updateWhatsAppTemplate'(
    parameters?: Parameters<Paths.V2ChannelsWhatsappTemplates$TemplateId.PathParameters> | null,
    data?: Paths.UpdateWhatsAppTemplate.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateWhatsAppTemplate.Responses.$200>
  /**
   * deleteWhatsAppTemplate - Delete a template
   * 
   * Deletes a WhatsApp template, here and at Meta. The template is deleted here even when Meta cannot be reached; it
   * is then deleted there later. An answer of 409 means that nothing was deleted, neither here nor at Meta.
   * 
   * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
   * 
   */
  'deleteWhatsAppTemplate'(
    parameters?: Parameters<Paths.DeleteWhatsAppTemplate.QueryParameters & Paths.V2ChannelsWhatsappTemplates$TemplateId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteWhatsAppTemplate.Responses.$204>
  /**
   * submitWhatsAppTemplate - Submit a template to Meta
   * 
   * Submits the current text of a WhatsApp template to Meta for review. It goes to every connected WhatsApp Business
   * Account that does not have it yet, or where it was rejected, disabled or moved to another category. An approved
   * earlier version can be sent until the new one is approved.
   * 
   * Where agents can still send this very text, because nothing that was submitted after it was approved, the later
   * submissions are withdrawn and no new review starts.
   * 
   * With several accounts some can fail: `failures` lists them, and submitting again only repeats those. When no
   * connected account has the text the answer is 502.
   * 
   * When Meta gives no clear answer the submission stays open: for up to 10 minutes Meta may have the template without
   * listing it. Until that is settled the account gets no other submission. It is then in `failures` with the reason
   * `pending`, or the answer is 409 `WHATSAPP_TEMPLATE_IN_REVIEW` when there is nothing else to report.
   * 
   * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
   * 
   * WhatsApp is a paid feature: answers 403 `WHATSAPP_NOT_ACTIVATED` until it is activated for the org. Reading,
   * changing and deleting templates does not need it.
   * 
   */
  'submitWhatsAppTemplate'(
    parameters?: Parameters<Paths.V2ChannelsWhatsappTemplates$TemplateIdSubmit.PathParameters> | null,
    data?: Paths.SubmitWhatsAppTemplate.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SubmitWhatsAppTemplate.Responses.$200>
  /**
   * listSendableWhatsAppTemplates - List the templates a number can send
   * 
   * Lists the templates that can be sent from a WhatsApp phone number right now, sorted by name, each with the text
   * Meta approved. That text can be older than the one shown where templates are managed; its variables have the
   * `label` and `source` they have there now.
   * 
   * Needs what sending a message needs: `message:send` in the caller's own organization, and `entity:create` on
   * `message` in the organization that owns the number.
   * 
   * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
   * 
   */
  'listSendableWhatsAppTemplates'(
    parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdTemplates.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListSendableWhatsAppTemplates.Responses.$200>
  /**
   * connectOutlookMailbox - Connect a mailbox
   * 
   * Connects an Outlook mailbox:
   *   1. Validates the user has access to the mailbox via Microsoft Graph API
   *   2. Creates a mapping between the email address of the mailbox and the outlook connection
   *   3. Enables the user to send emails as the mailbox's email address
   * 
   * Inbox and Sent Items are always synced. `sync_folder_ids` selects additional mail folders to sync
   * next to them (see `listOutlookMailboxFolders`); it requires the `outlook-folder-sync` feature.
   * 
   */
  'connectOutlookMailbox'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ConnectOutlookMailbox.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ConnectOutlookMailbox.Responses.$201>
  /**
   * disconnectOutlookMailbox - Disconnect a mailbox
   * 
   * Disconnects a single Outlook mailbox by email address.
   * Deletes the email address entity, Outlook email mapping, and Graph API subscriptions.
   * Does not affect the tenant-level Outlook connection.
   * 
   */
  'disconnectOutlookMailbox'(
    parameters?: Parameters<Paths.DisconnectOutlookMailbox.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DisconnectOutlookMailbox.Responses.$200>
  /**
   * updateOutlookMailboxSyncOptions - Change how a mailbox is synced
   * 
   * Replaces the sync options of an already connected Outlook mailbox. The body replaces the stored
   * options entirely. `recent_window_days` is only allowed with `deletion_policy` `mirror_recent`
   * and defaults to 30 when omitted.
   * 
   */
  'updateOutlookMailboxSyncOptions'(
    parameters?: Parameters<Paths.UpdateOutlookMailboxSyncOptions.PathParameters> | null,
    data?: Paths.UpdateOutlookMailboxSyncOptions.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateOutlookMailboxSyncOptions.Responses.$200>
  /**
   * listOutlookMailboxFolders - List the folders of a mailbox
   * 
   * Lists the mail folders of an Outlook mailbox that can be synced, for a folder picker.
   * 
   * The list is flat and in tree order: every folder is directly followed by its child folders, and
   * `parent_folder_id` and `path` say where it sits. Inbox and Sent Items are included with
   * `selectable: false`, because they are always synced. Drafts, Deleted Items, Junk Email, Outbox,
   * Conversation History, Sync Issues, Recoverable Items and hidden folders are left out, together
   * with every folder below them.
   * 
   * Works before the mailbox is connected: the organization's Outlook connection must be able to read
   * the mailbox. Needs the same permission as connecting a mailbox and the `outlook-folder-sync` feature.
   * 
   */
  'listOutlookMailboxFolders'(
    parameters?: Parameters<Paths.ListOutlookMailboxFolders.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListOutlookMailboxFolders.Responses.$200>
  /**
   * updateOutlookMailboxSyncFolders - Choose the folders to sync
   * 
   * Replaces the additional mail folders synced for an already connected Outlook mailbox, next to
   * Inbox and Sent Items, which are always synced. The body replaces the stored selection entirely;
   * an empty list goes back to Inbox and Sent Items only.
   * 
   * Mails start syncing for newly selected folders and stop syncing for deselected ones. Mails that
   * were already synced from a deselected folder are not deleted. Every id is checked against the
   * mailbox in Outlook, and `display_name` is taken from there. Ids of Inbox and Sent Items are
   * accepted and ignored. A folder that is selected already but no longer exists in the mailbox, or
   * can no longer be synced (it was moved to Deleted Items, for example), is dropped from the
   * selection instead of failing the request.
   * 
   * A newly selected folder is `pending` until its sync has been set up. With many new folders in
   * one request some may still be `pending` in the response; they follow on their own.
   * 
   * Only one change per mailbox runs at a time: a request that overlaps another one answers 409 and
   * changes nothing.
   * 
   * Requires the `outlook-folder-sync` feature.
   * 
   */
  'updateOutlookMailboxSyncFolders'(
    parameters?: Parameters<Paths.UpdateOutlookMailboxSyncFolders.PathParameters> | null,
    data?: Paths.UpdateOutlookMailboxSyncFolders.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateOutlookMailboxSyncFolders.Responses.$200>
  /**
   * startMailboxSync - Import emails of a mailbox
   * 
   * Triggers an Outlook mailbox sync for the specified email address.
   * Syncs existing emails (inbox + sent items) for the specified timeframe, and after them the mailbox's
   * additional folders (`sync_folders`), if it has any.
   * 
   */
  'startMailboxSync'(
    parameters?: Parameters<Paths.StartMailboxSync.PathParameters> | null,
    data?: Paths.StartMailboxSync.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.StartMailboxSync.Responses.$202>
  /**
   * getMailboxSyncStatus - Get the status of an import
   * 
   * Returns the current or latest sync status for the specified mailbox.
   * Poll this endpoint to track sync progress.
   * 
   */
  'getMailboxSyncStatus'(
    parameters?: Parameters<Paths.GetMailboxSyncStatus.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMailboxSyncStatus.Responses.$200>
  /**
   * getMailboxSyncEstimate - Estimate an import
   * 
   * Counts the inbox and sent messages a mailbox sync would import for each timeframe, with the same date filter the
   * sync uses, plus an estimated duration. Lets the sync dialog show real volumes before a sync is started.
   * For a mailbox with additional folders (`sync_folders`), their messages are counted as well.
   * 
   */
  'getMailboxSyncEstimate'(
    parameters?: Parameters<Paths.GetMailboxSyncEstimate.QueryParameters & Paths.GetMailboxSyncEstimate.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetMailboxSyncEstimate.Responses.$200>
  /**
   * retryMailboxSync - Retry failed messages of an import
   * 
   * Retries failed messages from a previous sync execution.
   * Only retries messages with status FAILED (not PERMANENTLY_FAILED).
   * Messages that fail 3+ retries become PERMANENTLY_FAILED.
   * Failed messages of additional folders are only retried while the mailbox still has additional folders.
   * 
   */
  'retryMailboxSync'(
    parameters?: Parameters<Paths.RetryMailboxSync.PathParameters> | null,
    data?: Paths.RetryMailboxSync.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RetryMailboxSync.Responses.$202>
  /**
   * cancelMailboxSync - Stop an import
   * 
   * Stops the running sync of an Outlook mailbox and marks it CANCELLED.
   * Emails imported before the stop are kept; a new sync can be started afterwards.
   * 
   */
  'cancelMailboxSync'(
    parameters?: Parameters<Paths.CancelMailboxSync.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CancelMailboxSync.Responses.$200>
  /**
   * getConnectedOutlookEmails - List the connected mailboxes
   * 
   * Returns all Outlook email addresses connected to the organization.
   * 
   */
  'getConnectedOutlookEmails'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetConnectedOutlookEmails.Responses.$200>
  /**
   * listSmtpConnections - listSmtpConnections
   * 
   * Returns all custom SMTP connections configured for the organization.
   * Passwords are never returned.
   * 
   */
  'listSmtpConnections'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListSmtpConnections.Responses.$200>
  /**
   * createSmtpConnection - createSmtpConnection
   * 
   * Creates a new custom SMTP connection. Runs a live verify against the SMTP server
   * before persisting; on failure the request is rejected and nothing is saved. Pass
   * `skip_test=true` to store the configuration untested instead.
   * 
   */
  'createSmtpConnection'(
    parameters?: Parameters<Paths.CreateSmtpConnection.QueryParameters> | null,
    data?: Paths.CreateSmtpConnection.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateSmtpConnection.Responses.$201>
  /**
   * getSmtpConnection - getSmtpConnection
   * 
   * Returns a single custom SMTP connection by id. The password is never returned.
   */
  'getSmtpConnection'(
    parameters?: Parameters<Paths.V2SmtpConnections$ConnectionId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetSmtpConnection.Responses.$200>
  /**
   * updateSmtpConnection - updateSmtpConnection
   * 
   * Partial update; omitted fields keep their existing values. The merged
   * configuration is verified against the SMTP server before persisting. Pass
   * `skip_test=true` to store it untested instead, which also clears any previous
   * test result — it described a configuration that no longer applies.
   * 
   */
  'updateSmtpConnection'(
    parameters?: Parameters<Paths.UpdateSmtpConnection.QueryParameters & Paths.V2SmtpConnections$ConnectionId.PathParameters> | null,
    data?: Paths.UpdateSmtpConnection.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateSmtpConnection.Responses.$200>
  /**
   * deleteSmtpConnection - deleteSmtpConnection
   * 
   * Deletes a custom SMTP connection. Messages already sent are unaffected.
   */
  'deleteSmtpConnection'(
    parameters?: Parameters<Paths.V2SmtpConnections$ConnectionId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteSmtpConnection.Responses.$200>
  /**
   * testSmtpConnection - testSmtpConnection
   * 
   * Re-runs a live SMTP verify against the saved configuration (EHLO + AUTH + NOOP + QUIT)
   * and updates `last_test_status` / `last_tested_at` on the connection.
   * 
   */
  'testSmtpConnection'(
    parameters?: Parameters<Paths.V2SmtpConnections$ConnectionIdTest.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.TestSmtpConnection.Responses.$200>
  /**
   * listSmtpSenders - listSmtpSenders
   * 
   * Returns every address registered to send through a custom SMTP connection.
   */
  'listSmtpSenders'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListSmtpSenders.Responses.$200>
  /**
   * connectSmtpSender - connectSmtpSender
   * 
   * Registers an address as a sender on a custom SMTP connection:
   *   1. Creates the email address so it can be picked in the composer
   *   2. Binds it to the connection, so outgoing mail from it is routed there
   * The SMTP server still has the final say on which From addresses it accepts.
   * 
   */
  'connectSmtpSender'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ConnectSmtpSender.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ConnectSmtpSender.Responses.$201>
  /**
   * disconnectSmtpSender - disconnectSmtpSender
   * 
   * Removes a sender address: deletes the email address and its binding to the SMTP
   * connection. The connection itself and messages already sent are unaffected.
   * 
   */
  'disconnectSmtpSender'(
    parameters?: Parameters<Paths.V2SmtpSenders$Email.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DisconnectSmtpSender.Responses.$200>
  /**
   * outlookOAuthCallback - Complete the Microsoft sign-in
   * 
   * Exchanges authorization code for tokens and stores them.
   */
  'outlookOAuthCallback'(
    parameters?: Parameters<Paths.OutlookOAuthCallback.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.OutlookOAuthCallback.Responses.$200>
  /**
   * getSettings - getSettings
   * 
   * Retrieves settings of a specific type for the organization.
   * 
   * If an `id` is provided, returns only that specific setting.
   * Otherwise, returns all settings of the specified type.
   * 
   * ## Setting Types
   * 
   * | Type | Description |
   * |------|-------------|
   * | `signature` | HTML email signatures |
   * | `email_domain` | Custom email domains |
   * | `email_address` | Sender email addresses |
   * | `whitelist_email_address` | Addresses exempt from duplicate detection |
   * | `restrict_duplicates_within` | Time window for duplicate email detection |
   * | `allowed_recipient_domains` | Extra recipient domains allowed for sandbox org sends |
   * | `auto_link_identifier_attributes` | Extra attributes per entity schema that inbound auto-linking treats as identifiers (one per org, returned as a single object) |
   * | `default_header_partial` | The partial new email templates start with as their header (one per org, returned as a single object) |
   * | `default_footer_partial` | The partial new email templates start with as their footer (one per org, returned as a single object) |
   * | `whatsapp_usage_per_person` | Whether the WhatsApp usage shows the sent messages per person (one per org, returned as a single object) |
   * 
   */
  'getSettings'(
    parameters?: Parameters<Paths.GetSettings.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetSettings.Responses.$200>
  /**
   * addSetting - addSetting
   * 
   * Creates a new setting of the specified type.
   * 
   * The setting type determines which fields are applicable:
   * - **signature**: Requires `name`, `value` (plain text), and `html` (HTML content)
   * - **email_domain**: Refused with 400. Use `addDomain`
   * - **whitelist_email_address**: Requires `value` (email address)
   * - **restrict_duplicates_within**: Requires `value` (time duration like "5m", "1d")
   * - **allowed_recipient_domains**: Requires `value` (recipient domain, e.g. "partner-company.de")
   * - **auto_link_identifier_attributes**: Requires `schemas`. One setting per organization: posting again replaces it
   * - **default_header_partial** / **default_footer_partial**: Requires `value` (the id of an email
   *   template of type partial). One setting per organization: posting again replaces it, and
   *   deleting it leaves new templates without a default header or footer
   * - **whatsapp_usage_per_person**: Requires `value`, `on` or `off`; anything else is a 400. One setting
   *   per organization: posting again replaces it. Without it, the numbers per person are off. Always
   *   requires `email_setting:edit`, also the first time, and other fields are not stored. Only an owner of
   *   the organization can save `on`, signed in as a user: API tokens get a 403
   * - **email_address**: Requires `address`. `id`, if sent, must be the address (case-insensitive)
   *   and is set from it otherwise. Reserved epilot mailbox names (such as `no-reply`) on epilot
   *   domains are refused, and an address with `is_epilot_email_address: true` must be on the
   *   messaging domain (@messaging.epilot.cloud in production). Each is a 400.
   * 
   * Requires the `email_setting:create` permission. The organization holds a single value of
   * `restrict_duplicates_within`, `auto_link_identifier_attributes`, `default_header_partial` and
   * `default_footer_partial`, so once it has one, adding it again changes it and requires
   * `email_setting:edit` instead.
   * 
   */
  'addSetting'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.AddSetting.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AddSetting.Responses.$200>
  /**
   * deleteSetting - deleteSetting
   * 
   * Deletes a setting by its ID and type.
   * 
   * Both the `id` and `type` are required to uniquely identify the setting to delete.
   * 
   * An `email_domain` is refused with 400. Use `deleteDomain`.
   * 
   * **Warning**: This action cannot be undone.
   * 
   */
  'deleteSetting'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.DeleteSetting.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteSetting.Responses.$204>
  /**
   * updateSetting - updateSetting
   * 
   * Updates an existing setting identified by its ID.
   * 
   * Include the `type` field in the request body to specify which setting type
   * is being updated. Only the fields provided will be updated.
   * 
   * Returns 404 if no setting of that type exists with the given ID.
   * 
   * On an `email_address`, the body's `id`, `address`, `is_epilot_email_address` and `is_primary`
   * are ignored (the stored values are kept). An inactive epilot address that is not on the
   * messaging domain cannot be re-activated: a body with `is_active: true` is refused with 400.
   * 
   * An `email_domain` is refused with 400. Use the domain endpoints.
   * 
   */
  'updateSetting'(
    parameters?: Parameters<Paths.UpdateSetting.PathParameters> | null,
    data?: Paths.UpdateSetting.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateSetting.Responses.$200>
  /**
   * getDomains - getDomains
   * 
   * Retrieves all custom email domains for the organization.
   * 
   */
  'getDomains'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetDomains.Responses.$200>
  /**
   * addDomain - addDomain
   * 
   * Adds a custom email domain to the organization.
   * 
   * After adding the domain, you must:
   * 1. Configure the required DNS records (provided in the response)
   * 2. Verify the domain using the verification endpoint
   * 
   * Until verification is complete, the domain cannot be used for sending emails.
   * 
   * The domain is stored in lower case. Returns 400 if it is already in use.
   * 
   */
  'addDomain'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.AddDomain.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AddDomain.Responses.$200>
  /**
   * deleteDomain - deleteDomain
   * 
   * Removes a custom email domain from the organization.
   * 
   * **Warning**: Deleting a domain will prevent sending emails from any addresses
   * using this domain. Existing email addresses on this domain should be removed
   * or reassigned before deleting the domain.
   * 
   */
  'deleteDomain'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.DeleteDomain.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteDomain.Responses.$204>
  /**
   * verifyNameServers - verifyNameServers
   * 
   * Verifies that the domain's name server (NS) records are correctly configured.
   * 
   * This check ensures that DNS resolution is properly set up for the domain
   * before proceeding with full domain verification.
   * 
   * Run this verification after configuring NS records in your DNS provider.
   * 
   * **Deprecated**: Use `/domain/dns-records:verify` for new integrations.
   * 
   */
  'verifyNameServers'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.VerifyNameServers.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.VerifyNameServers.Responses.$200>
  /**
   * verifyDnsRecords - verifyDnsRecords
   * 
   * Verifies that the domain's DNS records (MX, TXT, CNAME) are correctly configured
   * in the customer's DNS provider.
   * 
   * This check performs DNS lookups to confirm each required record is present
   * before proceeding with full domain identity verification.
   * 
   * Run this verification after configuring all DNS records in your DNS provider.
   * 
   */
  'verifyDnsRecords'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.VerifyDnsRecords.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.VerifyDnsRecords.Responses.$200>
  /**
   * verifyDomain - verifyDomain
   * 
   * Verifies ownership and configuration of a custom email domain.
   * 
   * Domain verification checks:
   * - DNS TXT records for domain ownership
   * - MX records for email routing
   * - SPF records for sender authentication
   * - DKIM records for email signing
   * 
   * Once verified, the domain can be used to create email addresses and send emails.
   * 
   */
  'verifyDomain'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.VerifyDomain.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.VerifyDomain.Responses.$200>
}

export interface PathsDictionary {
  ['/v2/email-settings/email-addresses/epilot:provision']: {
    /**
     * provisionEpilotEmailAddress - provisionEpilotEmailAddress
     * 
     * Provisions or reactivates an epilot-managed email address for the organization.
     * 
     * When provisioning a new epilot email address, any previously active epilot email addresses
     * will be automatically deactivated. Only one epilot email address can be active at a time.
     * 
     * Epilot email addresses use the messaging domain (`@messaging.epilot.cloud` in production) and are
     * fully managed by the platform. Any other domain is refused with 400: `epilot.cloud` and its other
     * subdomains as well as customer and freemail domains. Custom addresses on the organization's own
     * domain are added with addEmailAddress instead.
     * 
     * Requires the `email_setting:create` permission, or `email_setting:edit` to reactivate an
     * epilot email address the organization already has.
     * 
     */
    'put'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ProvisionEpilotEmailAddress.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ProvisionEpilotEmailAddress.Responses.$200>
  }
  ['/v2/email-settings/email-addresses/primary']: {
    /**
     * setEmailAddressPrimary - setEmailAddressPrimary
     * 
     * Sets the specified email address as the primary address for the organization.
     * 
     * The primary email address is used as the default sender address when composing new emails.
     * Only one email address can be primary at a time; setting a new primary will unset the previous one.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SetEmailAddressPrimary.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetEmailAddressPrimary.Responses.$200>
  }
  ['/v2/email-settings/email-addresses/{id}']: {
    /**
     * getEmailAddress - getEmailAddress
     * 
     * Retrieves the details of a specific email address by its ID.
     * 
     * Returns the full configuration including display name, assigned users/groups,
     * default signature, and shared inbox association.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetEmailAddress.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetEmailAddress.Responses.$200>
    /**
     * deleteEmailAddress - deleteEmailAddress
     * 
     * Permanently deletes an email address from the organization.
     * 
     * **Warning**: This action cannot be undone. Users will no longer be able to send
     * emails from this address after deletion.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteEmailAddress.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteEmailAddress.Responses.$204>
    /**
     * updateEmailAddress - updateEmailAddress
     * 
     * Updates the configuration of an existing email address.
     * 
     * You can modify:
     * - Display name
     * - Assigned users and groups
     * - Default signature
     * - Shared inbox association
     * - Active status
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateEmailAddress.PathParameters> | null,
      data?: Paths.UpdateEmailAddress.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateEmailAddress.Responses.$200>
  }
  ['/v2/email-settings/email-addresses']: {
    /**
     * listEmailAddresses - listEmailAddresses
     * 
     * Retrieves all email addresses configured for the organization.
     * 
     * Returns an array of email address configurations including their IDs, display names,
     * assigned users/groups, signatures, and status flags.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListEmailAddresses.Responses.$200>
    /**
     * addEmailAddress - addEmailAddress
     * 
     * Adds a new email address to the organization.
     * 
     * The email address can be from a custom domain (if configured) or any external
     * email provider. Optionally assign users, groups, and a default signature.
     * 
     * The address is not domain-restricted, epilot.cloud subdomains included: only the
     * organization's epilot address, created with provisionEpilotEmailAddress, must be on the
     * messaging domain. Reserved epilot mailbox names (such as `no-reply`) on epilot domains are
     * refused with 400.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.AddEmailAddress.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AddEmailAddress.Responses.$201>
  }
  ['/v2/email-settings/shared-inboxes/{id}']: {
    /**
     * getSharedInbox - getSharedInbox
     * 
     * Retrieves the details of a specific shared inbox by its ID.
     * 
     * Returns the inbox configuration including name, color, description, assigned team members,
     * and the associated bucket ID.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetSharedInbox.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetSharedInbox.Responses.$200>
    /**
     * deleteSharedInbox - deleteSharedInbox
     * 
     * Deletes a shared inbox and reroutes all associated emails to a successor inbox.
     * 
     * When a shared inbox is deleted:
     * - All email addresses associated with this inbox will be reassigned to the successor
     * - If no successor is specified, emails are routed to the default inbox
     * - The inbox's message history is preserved in the successor inbox
     * 
     * **Note**: The default inbox cannot be deleted.
     * 
     * Requires the `email_setting:delete` permission.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteSharedInbox.QueryParameters & Paths.DeleteSharedInbox.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteSharedInbox.Responses.$204>
    /**
     * updateSharedInbox - updateSharedInbox
     * 
     * Updates the configuration of an existing shared inbox.
     * 
     * You can modify the inbox name, color, description, and team member assignments.
     * Changes take effect immediately for all associated email addresses.
     * 
     * **Note**: The name and color of the default inbox cannot be changed. Its description
     * and assignees can be updated like for any other inbox.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateSharedInbox.PathParameters> | null,
      data?: Paths.UpdateSharedInbox.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateSharedInbox.Responses.$200>
  }
  ['/v2/email-settings/shared-inboxes']: {
    /**
     * listSharedInboxes - listSharedInboxes
     * 
     * Retrieves all shared inboxes configured for the organization.
     * 
     * **Note**: The list always includes the default inbox (ID `default`, `bucket_id` `default`).
     * It is provisioned for the organization on first access, so you never need to create it.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListSharedInboxes.Responses.$200>
    /**
     * addSharedInbox - addSharedInbox
     * 
     * Creates a new shared inbox for the organization.
     * 
     * Shared inboxes help teams organize and categorize incoming emails.
     * Each inbox requires a name and color for visual identification.
     * 
     * With the `partner-shared-inboxes` feature flag on, partner organizations (organization type `Partner`)
     * can't create shared inboxes: they work in the inboxes their vendors share with them. The request answers
     * 403 for them, and 503 when the organization type can't be read.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.AddSharedInbox.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AddSharedInbox.Responses.$201>
  }
  ['/v2/email-settings/inbox-buckets']: {
    /**
     * listInboxBuckets - listInboxBuckets
     * 
     * Retrieves all inbox buckets for the organization.
     * 
     * Inbox buckets are internal storage containers that correspond to shared inboxes.
     * Each shared inbox has an associated bucket for storing messages.
     * 
     * **Note**: The default bucket (with ID `default`) is not included in this list but
     * is always available for all organizations.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListInboxBuckets.Responses.$200>
  }
  ['/v2/email-settings/partner-shares']: {
    /**
     * listPartnerShares - listPartnerShares
     * 
     * Lists the sender addresses and shared inboxes the organization shares with partner organizations,
     * one entry per shared resource.
     * 
     * Only the organization itself can read its shares: a request made in another organization through
     * `x-epilot-org-id` gets 403. Returns an empty list while the `partner-shared-inboxes` feature flag is
     * off for the organization, and 503 when the flag can't be evaluated.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListPartnerShares.Responses.$200>
  }
  ['/v2/email-settings/partner-shares/{resource_type}/{resource_id}']: {
    /**
     * getResourcePartnerShares - getResourcePartnerShares
     * 
     * Lists the partner organizations one sender address or shared inbox is shared with.
     * 
     * Only the organization itself can read its shares: a request made in another organization through
     * `x-epilot-org-id` gets 403.
     * 
     * While the `partner-shared-inboxes` feature flag is off for the organization, answers `sharing_enabled: false`
     * with an empty `partner_org_ids`. That empty list is not an answer about the partners: a caller that takes
     * access away from partners missing from the list must treat `sharing_enabled: false` as "unknown" and revoke
     * nothing. Otherwise `sharing_enabled` is true. Answers 503 when the flag can't be evaluated.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetResourcePartnerShares.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetResourcePartnerShares.Responses.$200>
    /**
     * setResourcePartnerShares - setResourcePartnerShares
     * 
     * Replaces the partner organizations a sender address or shared inbox is shared with. Send an empty list to
     * stop sharing it.
     * 
     * Partners get the address itself and its display name, never its configuration. A shared inbox brings the
     * sender addresses that belong to it unless `include_addresses` is false. The default inbox can't be shared.
     * 
     * Every organization added to the list must be an active partner of the caller's organization: a `partner`
     * entity in this organization with that `partner_org_id` and the `Partnership` status. Otherwise the request
     * answers 400 and changes nothing. Partners that stay on the list or are removed aren't checked, so the list
     * can always shrink, also after a partnership ended.
     * 
     * Requires the `email_setting:edit` permission and the `partner-shared-inboxes` feature flag. Only the
     * organization itself can share: a request made in another organization through `x-epilot-org-id` gets 403.
     * Answers 503 when the flag can't be evaluated, or when partners are added and the partnerships can't be read.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.SetResourcePartnerShares.PathParameters> | null,
      data?: Paths.SetResourcePartnerShares.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetResourcePartnerShares.Responses.$200>
  }
  ['/v2/email-settings/shared-with-me']: {
    /**
     * listSharedWithMe - listSharedWithMe
     * 
     * Lists the sender addresses and shared inboxes vendor organizations share with the caller's own
     * organization, grouped by vendor. Each group only holds that vendor's resources.
     * 
     * A caller acting in a vendor organization through `x-epilot-org-id` gets only what that vendor shares with
     * the caller's own organization. Returns an empty list while the `partner-shared-inboxes` feature flag is
     * off for the caller's own organization, and leaves out vendors whose own flag is off. Answers 503 when the
     * flag of the caller's organization or of any vendor in the answer can't be evaluated: an outage is never
     * answered as "nothing shared".
     * 
     * A user only sees the vendors whose sharing role (`<vendor_org_id>:sharing_with:<partner_org_id>`) they hold,
     * as read for the caller's token in the caller's own organization (what `GET /v1/permissions/me` of
     * permissions-api returns). Expired roles don't count. Callers with an internal-auth token see every vendor.
     * Answers 503 when the caller's roles can't be read, never every vendor.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListSharedWithMe.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListSharedWithMe.Responses.$200>
  }
  ['/v2/outlook/connect']: {
    /**
     * connectOutlook - Connect Microsoft 365
     * 
     * Returns the Microsoft authorization URL for Outlook OAuth.
     * 
     * The request body selects which features to request scopes for. Feature
     * flags are additive; Microsoft OAuth scopes are cumulative. Calling this
     * endpoint again with a superset of features (e.g. `mail` already connected,
     * and `calendar` added) triggers Microsoft's incremental-consent flow —
     * the user only sees a consent prompt for the new scopes.
     * 
     * Requires the Professional pricing tier or higher, except when reconnecting an
     * existing connection (the org's connection, or the user's own calendar) for
     * features it already has.
     * 
     * Requires the `email_setting:create` permission, except for a calendar-only request
     * (`calendar: true` without `mail`): that connects the user's own calendar, which every
     * user may do.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ConnectOutlook.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ConnectOutlook.Responses.$200>
  }
  ['/v2/outlook/connection/status']: {
    /**
     * getOutlookConnectionStatus - Get the Microsoft 365 connections
     * 
     * Returns all Microsoft 365 / Outlook connections for the organization.
     * Supports multiple connections (one per Microsoft tenant).
     * 
     * Each connection includes an `action` field that tells the UI what button to show
     * and what endpoint to call. All actions use POST /v2/outlook/connect.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetOutlookConnectionStatus.Responses.$200>
  }
  ['/v2/outlook/calendar/admin-consent-status']: {
    /**
     * getCalendarAdminConsentStatus - Check whether calendars can be connected
     * 
     * Reports whether the caller's organization can connect personal Outlook
     * calendars.
     * 
     * Connecting a personal calendar requires the tenant admin to have
     * consented to epilot's Microsoft 365 app. That consent is tenant-wide,
     * one-time, and granted for the full scope set (mail + calendar), so the
     * org-level Outlook connection set up during onboarding is the gate.
     * 
     * When consent is missing the response includes `admin_consent_url` for
     * the admin to open, and the UI should ask the user to involve their IT
     * instead of starting an OAuth flow that would fail.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetCalendarAdminConsentStatus.Responses.$200>
  }
  ['/v2/outlook/calendar/me']: {
    /**
     * getMyCalendarConnection - Get my calendar connection
     * 
     * Returns the calling user's personal Outlook calendar connection,
     * or null when the user hasn't connected yet.
     * 
     * Per-user calendar connections are distinct from the org-level
     * shared-mailbox connection (`/v2/outlook/connection/status`): each
     * user connects their own delegated token because reading user A's
     * calendar requires user A's consent.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMyCalendarConnection.Responses.$200>
    /**
     * disconnectMyCalendar - Disconnect my calendar
     * 
     * Removes the calling user's personal calendar connection.
     */
    'delete'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DisconnectMyCalendar.Responses.$204>
  }
  ['/v2/outlook/connection/disconnect']: {
    /**
     * disconnectOutlook - Disconnect Microsoft 365
     * 
     * Removes the Microsoft 365 / Outlook connection for a specific tenant.
     * This deletes the stored tokens and disconnects the integration.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.DisconnectOutlook.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DisconnectOutlook.Responses.$200>
  }
  ['/v2/channels/msteams/connect']: {
    /**
     * connectMsTeams - Connect Microsoft Teams
     * 
     * Connects Microsoft Teams channel (click-to-call deep links, meetings) for the organization.
     * Independent of the Microsoft 365 / Outlook connection.
     * 
     * Requires the Professional pricing tier or higher.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ConnectMsTeams.Responses.$200>
  }
  ['/v2/channels/msteams/disconnect']: {
    /**
     * disconnectMsTeams - Disconnect Microsoft Teams
     * 
     * Disconnects Microsoft Teams channel for the organization.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DisconnectMsTeams.Responses.$200>
  }
  ['/v2/channels/msteams/status']: {
    /**
     * getMsTeamsStatus - Get the Microsoft Teams connection
     * 
     * Returns the connection status of the Microsoft Teams channel for the organization.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMsTeamsStatus.Responses.$200>
  }
  ['/v2/channels/whatsapp/connect']: {
    /**
     * connectWhatsApp - Connect a WhatsApp number
     * 
     * Completes WhatsApp Embedded Signup for the organization. Exchanges the one-time `code` for a business
     * token (stored encrypted, never returned), subscribes the Meta app to the WhatsApp Business Account and
     * connects the phone number.
     * 
     * Behind the `whatsapp-channel` feature flag: answers 404 `WHATSAPP_CHANNEL_DISABLED` when it is off for the org.
     * WhatsApp is a paid feature: answers 403 `WHATSAPP_NOT_ACTIVATED` until it is activated for the org.
     * A number that is not registered with WhatsApp yet is registered as part of this call, with its
     * messages stored in Germany. If that fails, the number is still connected, and its health reports that it cannot
     * send. Connecting it again tries once more.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ConnectWhatsApp.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ConnectWhatsApp.Responses.$200>
  }
  ['/v2/channels/whatsapp/status']: {
    /**
     * getWhatsAppStatus - Get the connected accounts and numbers
     * 
     * Returns the connected WhatsApp Business Accounts and phone numbers of the organization.
     * Never includes the access token.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetWhatsAppStatus.Responses.$200>
  }
  ['/v2/channels/whatsapp/disconnect']: {
    /**
     * disconnectWhatsApp - Disconnect a WhatsApp account
     * 
     * Disconnects a WhatsApp Business Account: unsubscribes the Meta app (best effort), deletes the stored
     * access token and removes the account and its phone numbers.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.DisconnectWhatsApp.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DisconnectWhatsApp.Responses.$200>
  }
  ['/v2/channels/whatsapp/numbers/{phone_number_id}/shared-inbox']: {
    /**
     * setWhatsAppNumberSharedInbox - Choose the inbox of a number
     * 
     * Sets the shared inbox that new conversations with a connected WhatsApp phone number are filed in.
     * Conversations that already exist stay where they are. Only that setting changes; the rest of the number
     * stays as it is.
     * 
     * `default` is the organization's default inbox and resets the routing: the number then has no
     * `shared_inbox_id` in the status, which is how the default inbox is stored.
     * 
     * Needs the permission to view email settings as well, because the response is the full WhatsApp status.
     * 
     * Behind the `whatsapp-channel` feature flag: answers 404 `WHATSAPP_CHANNEL_DISABLED` when it is off for the org.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdSharedInbox.PathParameters> | null,
      data?: Paths.SetWhatsAppNumberSharedInbox.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetWhatsAppNumberSharedInbox.Responses.$200>
  }
  ['/v2/channels/whatsapp/numbers/{phone_number_id}/ai-agent']: {
    /**
     * setWhatsAppNumberAiAgent - Let an AI agent answer a number
     * 
     * Lets the AI agent of one of the organization's Website Chats answer a connected WhatsApp phone number.
     * Replaces the agent set before. Only that setting changes, and connecting the number again keeps it.
     * 
     * The caller must be allowed to see the Website Chat, and to view email settings, because the response is the
     * full WhatsApp status. The token must belong to the organization itself: the Website Chat is checked with it.
     * 
     * Behind the feature flags `whatsapp-channel` and `whatsapp-ai-agent`.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdAiAgent.PathParameters> | null,
      data?: Paths.SetWhatsAppNumberAiAgent.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetWhatsAppNumberAiAgent.Responses.$200>
    /**
     * removeWhatsAppNumberAiAgent - Stop the AI agent of a number
     * 
     * No AI agent answers this connected WhatsApp phone number any more. Only that setting changes. Needs the
     * permission to view email settings as well, because the response is the full WhatsApp status.
     * 
     * Behind the `whatsapp-channel` feature flag. Works without `whatsapp-ai-agent`, so an agent can always be removed.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdAiAgent.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RemoveWhatsAppNumberAiAgent.Responses.$200>
  }
  ['/v2/channels/whatsapp/numbers/{phone_number_id}/health']: {
    /**
     * getWhatsAppNumberHealth - Check whether a number can send
     * 
     * Asks Meta about a connected WhatsApp phone number at the time of the call: its status, its quality rating
     * and whether it can send messages, with Meta's own description of what stands in the way. A number that was
     * added in the signup but is not registered with Meta yet shows up here; the status route does not know.
     * 
     * Nothing is stored, and the call takes as long as Meta takes to answer.
     * 
     * Behind the `whatsapp-channel` feature flag: answers 404 `WHATSAPP_CHANNEL_DISABLED` when it is off for the org.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdHealth.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetWhatsAppNumberHealth.Responses.$200>
  }
  ['/v2/channels/whatsapp/templates']: {
    /**
     * listWhatsAppTemplates - List templates
     * 
     * Lists the WhatsApp templates the caller may see, sorted by name. Each is a `whatsapp_template` entity. Reads
     * their statuses from Meta first when the last read is more than 10 minutes ago, or more than a minute while a
     * template is in review.
     * 
     * The `submissions` come without their `content`; read a single template to get it.
     * 
     * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListWhatsAppTemplates.Responses.$200>
    /**
     * createWhatsAppTemplate - Create a template
     * 
     * Creates a WhatsApp template as a draft. A draft may be incomplete; what is missing is reported when it is submitted.
     * 
     * Send a new `client_key` with each new template: a repeated request with the same key answers with the template the
     * first one created, never with a second one.
     * 
     * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
     * 
     * WhatsApp is a paid feature: answers 403 `WHATSAPP_NOT_ACTIVATED` until it is activated for the org. Reading,
     * changing and deleting templates does not need it.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateWhatsAppTemplate.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateWhatsAppTemplate.Responses.$200 | Paths.CreateWhatsAppTemplate.Responses.$201>
  }
  ['/v2/channels/whatsapp/templates/{template_id}']: {
    /**
     * getWhatsAppTemplate - Get a template
     * 
     * Returns one WhatsApp template. Reads its statuses from Meta first, as often as the list does.
     * 
     * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.V2ChannelsWhatsappTemplates$TemplateId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetWhatsAppTemplate.Responses.$200>
    /**
     * updateWhatsAppTemplate - Change a template
     * 
     * Changes the name, the language or the text of a WhatsApp template. What Meta has already approved stays as it is
     * and can still be sent: a changed text only goes to Meta when the template is submitted again.
     * 
     * The language cannot change once the template was submitted.
     * 
     * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.V2ChannelsWhatsappTemplates$TemplateId.PathParameters> | null,
      data?: Paths.UpdateWhatsAppTemplate.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateWhatsAppTemplate.Responses.$200>
    /**
     * deleteWhatsAppTemplate - Delete a template
     * 
     * Deletes a WhatsApp template, here and at Meta. The template is deleted here even when Meta cannot be reached; it
     * is then deleted there later. An answer of 409 means that nothing was deleted, neither here nor at Meta.
     * 
     * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteWhatsAppTemplate.QueryParameters & Paths.V2ChannelsWhatsappTemplates$TemplateId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteWhatsAppTemplate.Responses.$204>
  }
  ['/v2/channels/whatsapp/templates/{template_id}:submit']: {
    /**
     * submitWhatsAppTemplate - Submit a template to Meta
     * 
     * Submits the current text of a WhatsApp template to Meta for review. It goes to every connected WhatsApp Business
     * Account that does not have it yet, or where it was rejected, disabled or moved to another category. An approved
     * earlier version can be sent until the new one is approved.
     * 
     * Where agents can still send this very text, because nothing that was submitted after it was approved, the later
     * submissions are withdrawn and no new review starts.
     * 
     * With several accounts some can fail: `failures` lists them, and submitting again only repeats those. When no
     * connected account has the text the answer is 502.
     * 
     * When Meta gives no clear answer the submission stays open: for up to 10 minutes Meta may have the template without
     * listing it. Until that is settled the account gets no other submission. It is then in `failures` with the reason
     * `pending`, or the answer is 409 `WHATSAPP_TEMPLATE_IN_REVIEW` when there is nothing else to report.
     * 
     * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
     * 
     * WhatsApp is a paid feature: answers 403 `WHATSAPP_NOT_ACTIVATED` until it is activated for the org. Reading,
     * changing and deleting templates does not need it.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.V2ChannelsWhatsappTemplates$TemplateIdSubmit.PathParameters> | null,
      data?: Paths.SubmitWhatsAppTemplate.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SubmitWhatsAppTemplate.Responses.$200>
  }
  ['/v2/channels/whatsapp/numbers/{phone_number_id}/templates']: {
    /**
     * listSendableWhatsAppTemplates - List the templates a number can send
     * 
     * Lists the templates that can be sent from a WhatsApp phone number right now, sorted by name, each with the text
     * Meta approved. That text can be older than the one shown where templates are managed; its variables have the
     * `label` and `source` they have there now.
     * 
     * Needs what sending a message needs: `message:send` in the caller's own organization, and `entity:create` on
     * `message` in the organization that owns the number.
     * 
     * Behind the `whatsapp-channel` and `whatsapp-templates` feature flags: answers 404 when either is off for the org.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.V2ChannelsWhatsappNumbers$PhoneNumberIdTemplates.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListSendableWhatsAppTemplates.Responses.$200>
  }
  ['/v2/outlook/mailbox/connect']: {
    /**
     * connectOutlookMailbox - Connect a mailbox
     * 
     * Connects an Outlook mailbox:
     *   1. Validates the user has access to the mailbox via Microsoft Graph API
     *   2. Creates a mapping between the email address of the mailbox and the outlook connection
     *   3. Enables the user to send emails as the mailbox's email address
     * 
     * Inbox and Sent Items are always synced. `sync_folder_ids` selects additional mail folders to sync
     * next to them (see `listOutlookMailboxFolders`); it requires the `outlook-folder-sync` feature.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ConnectOutlookMailbox.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ConnectOutlookMailbox.Responses.$201>
  }
  ['/v2/outlook/mailbox/{email}/disconnect']: {
    /**
     * disconnectOutlookMailbox - Disconnect a mailbox
     * 
     * Disconnects a single Outlook mailbox by email address.
     * Deletes the email address entity, Outlook email mapping, and Graph API subscriptions.
     * Does not affect the tenant-level Outlook connection.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.DisconnectOutlookMailbox.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DisconnectOutlookMailbox.Responses.$200>
  }
  ['/v2/outlook/mailbox/{email}/sync-options']: {
    /**
     * updateOutlookMailboxSyncOptions - Change how a mailbox is synced
     * 
     * Replaces the sync options of an already connected Outlook mailbox. The body replaces the stored
     * options entirely. `recent_window_days` is only allowed with `deletion_policy` `mirror_recent`
     * and defaults to 30 when omitted.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateOutlookMailboxSyncOptions.PathParameters> | null,
      data?: Paths.UpdateOutlookMailboxSyncOptions.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateOutlookMailboxSyncOptions.Responses.$200>
  }
  ['/v2/outlook/mailbox/{email}/folders']: {
    /**
     * listOutlookMailboxFolders - List the folders of a mailbox
     * 
     * Lists the mail folders of an Outlook mailbox that can be synced, for a folder picker.
     * 
     * The list is flat and in tree order: every folder is directly followed by its child folders, and
     * `parent_folder_id` and `path` say where it sits. Inbox and Sent Items are included with
     * `selectable: false`, because they are always synced. Drafts, Deleted Items, Junk Email, Outbox,
     * Conversation History, Sync Issues, Recoverable Items and hidden folders are left out, together
     * with every folder below them.
     * 
     * Works before the mailbox is connected: the organization's Outlook connection must be able to read
     * the mailbox. Needs the same permission as connecting a mailbox and the `outlook-folder-sync` feature.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.ListOutlookMailboxFolders.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListOutlookMailboxFolders.Responses.$200>
  }
  ['/v2/outlook/mailbox/{email}/sync-folders']: {
    /**
     * updateOutlookMailboxSyncFolders - Choose the folders to sync
     * 
     * Replaces the additional mail folders synced for an already connected Outlook mailbox, next to
     * Inbox and Sent Items, which are always synced. The body replaces the stored selection entirely;
     * an empty list goes back to Inbox and Sent Items only.
     * 
     * Mails start syncing for newly selected folders and stop syncing for deselected ones. Mails that
     * were already synced from a deselected folder are not deleted. Every id is checked against the
     * mailbox in Outlook, and `display_name` is taken from there. Ids of Inbox and Sent Items are
     * accepted and ignored. A folder that is selected already but no longer exists in the mailbox, or
     * can no longer be synced (it was moved to Deleted Items, for example), is dropped from the
     * selection instead of failing the request.
     * 
     * A newly selected folder is `pending` until its sync has been set up. With many new folders in
     * one request some may still be `pending` in the response; they follow on their own.
     * 
     * Only one change per mailbox runs at a time: a request that overlaps another one answers 409 and
     * changes nothing.
     * 
     * Requires the `outlook-folder-sync` feature.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateOutlookMailboxSyncFolders.PathParameters> | null,
      data?: Paths.UpdateOutlookMailboxSyncFolders.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateOutlookMailboxSyncFolders.Responses.$200>
  }
  ['/v2/outlook/mailbox/{email}/sync']: {
    /**
     * startMailboxSync - Import emails of a mailbox
     * 
     * Triggers an Outlook mailbox sync for the specified email address.
     * Syncs existing emails (inbox + sent items) for the specified timeframe, and after them the mailbox's
     * additional folders (`sync_folders`), if it has any.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.StartMailboxSync.PathParameters> | null,
      data?: Paths.StartMailboxSync.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.StartMailboxSync.Responses.$202>
  }
  ['/v2/outlook/mailbox/{email}/sync/status']: {
    /**
     * getMailboxSyncStatus - Get the status of an import
     * 
     * Returns the current or latest sync status for the specified mailbox.
     * Poll this endpoint to track sync progress.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetMailboxSyncStatus.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMailboxSyncStatus.Responses.$200>
  }
  ['/v2/outlook/mailbox/{email}/sync/estimate']: {
    /**
     * getMailboxSyncEstimate - Estimate an import
     * 
     * Counts the inbox and sent messages a mailbox sync would import for each timeframe, with the same date filter the
     * sync uses, plus an estimated duration. Lets the sync dialog show real volumes before a sync is started.
     * For a mailbox with additional folders (`sync_folders`), their messages are counted as well.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetMailboxSyncEstimate.QueryParameters & Paths.GetMailboxSyncEstimate.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetMailboxSyncEstimate.Responses.$200>
  }
  ['/v2/outlook/mailbox/{email}/sync/retry']: {
    /**
     * retryMailboxSync - Retry failed messages of an import
     * 
     * Retries failed messages from a previous sync execution.
     * Only retries messages with status FAILED (not PERMANENTLY_FAILED).
     * Messages that fail 3+ retries become PERMANENTLY_FAILED.
     * Failed messages of additional folders are only retried while the mailbox still has additional folders.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.RetryMailboxSync.PathParameters> | null,
      data?: Paths.RetryMailboxSync.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RetryMailboxSync.Responses.$202>
  }
  ['/v2/outlook/mailbox/{email}/sync/cancel']: {
    /**
     * cancelMailboxSync - Stop an import
     * 
     * Stops the running sync of an Outlook mailbox and marks it CANCELLED.
     * Emails imported before the stop are kept; a new sync can be started afterwards.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CancelMailboxSync.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CancelMailboxSync.Responses.$200>
  }
  ['/v2/outlook/mailbox/mappings']: {
    /**
     * getConnectedOutlookEmails - List the connected mailboxes
     * 
     * Returns all Outlook email addresses connected to the organization.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetConnectedOutlookEmails.Responses.$200>
  }
  ['/v2/smtp/connections']: {
    /**
     * listSmtpConnections - listSmtpConnections
     * 
     * Returns all custom SMTP connections configured for the organization.
     * Passwords are never returned.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListSmtpConnections.Responses.$200>
    /**
     * createSmtpConnection - createSmtpConnection
     * 
     * Creates a new custom SMTP connection. Runs a live verify against the SMTP server
     * before persisting; on failure the request is rejected and nothing is saved. Pass
     * `skip_test=true` to store the configuration untested instead.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CreateSmtpConnection.QueryParameters> | null,
      data?: Paths.CreateSmtpConnection.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateSmtpConnection.Responses.$201>
  }
  ['/v2/smtp/connections/{connectionId}']: {
    /**
     * getSmtpConnection - getSmtpConnection
     * 
     * Returns a single custom SMTP connection by id. The password is never returned.
     */
    'get'(
      parameters?: Parameters<Paths.V2SmtpConnections$ConnectionId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetSmtpConnection.Responses.$200>
    /**
     * updateSmtpConnection - updateSmtpConnection
     * 
     * Partial update; omitted fields keep their existing values. The merged
     * configuration is verified against the SMTP server before persisting. Pass
     * `skip_test=true` to store it untested instead, which also clears any previous
     * test result — it described a configuration that no longer applies.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateSmtpConnection.QueryParameters & Paths.V2SmtpConnections$ConnectionId.PathParameters> | null,
      data?: Paths.UpdateSmtpConnection.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateSmtpConnection.Responses.$200>
    /**
     * deleteSmtpConnection - deleteSmtpConnection
     * 
     * Deletes a custom SMTP connection. Messages already sent are unaffected.
     */
    'delete'(
      parameters?: Parameters<Paths.V2SmtpConnections$ConnectionId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteSmtpConnection.Responses.$200>
  }
  ['/v2/smtp/connections/{connectionId}/test']: {
    /**
     * testSmtpConnection - testSmtpConnection
     * 
     * Re-runs a live SMTP verify against the saved configuration (EHLO + AUTH + NOOP + QUIT)
     * and updates `last_test_status` / `last_tested_at` on the connection.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.V2SmtpConnections$ConnectionIdTest.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.TestSmtpConnection.Responses.$200>
  }
  ['/v2/smtp/senders']: {
    /**
     * listSmtpSenders - listSmtpSenders
     * 
     * Returns every address registered to send through a custom SMTP connection.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListSmtpSenders.Responses.$200>
    /**
     * connectSmtpSender - connectSmtpSender
     * 
     * Registers an address as a sender on a custom SMTP connection:
     *   1. Creates the email address so it can be picked in the composer
     *   2. Binds it to the connection, so outgoing mail from it is routed there
     * The SMTP server still has the final say on which From addresses it accepts.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ConnectSmtpSender.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ConnectSmtpSender.Responses.$201>
  }
  ['/v2/smtp/senders/{email}']: {
    /**
     * disconnectSmtpSender - disconnectSmtpSender
     * 
     * Removes a sender address: deletes the email address and its binding to the SMTP
     * connection. The connection itself and messages already sent are unaffected.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.V2SmtpSenders$Email.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DisconnectSmtpSender.Responses.$200>
  }
  ['/v2/outlook/oauth/callback']: {
    /**
     * outlookOAuthCallback - Complete the Microsoft sign-in
     * 
     * Exchanges authorization code for tokens and stores them.
     */
    'get'(
      parameters?: Parameters<Paths.OutlookOAuthCallback.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.OutlookOAuthCallback.Responses.$200>
  }
  ['/v1/email-settings']: {
    /**
     * getSettings - getSettings
     * 
     * Retrieves settings of a specific type for the organization.
     * 
     * If an `id` is provided, returns only that specific setting.
     * Otherwise, returns all settings of the specified type.
     * 
     * ## Setting Types
     * 
     * | Type | Description |
     * |------|-------------|
     * | `signature` | HTML email signatures |
     * | `email_domain` | Custom email domains |
     * | `email_address` | Sender email addresses |
     * | `whitelist_email_address` | Addresses exempt from duplicate detection |
     * | `restrict_duplicates_within` | Time window for duplicate email detection |
     * | `allowed_recipient_domains` | Extra recipient domains allowed for sandbox org sends |
     * | `auto_link_identifier_attributes` | Extra attributes per entity schema that inbound auto-linking treats as identifiers (one per org, returned as a single object) |
     * | `default_header_partial` | The partial new email templates start with as their header (one per org, returned as a single object) |
     * | `default_footer_partial` | The partial new email templates start with as their footer (one per org, returned as a single object) |
     * | `whatsapp_usage_per_person` | Whether the WhatsApp usage shows the sent messages per person (one per org, returned as a single object) |
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetSettings.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetSettings.Responses.$200>
    /**
     * addSetting - addSetting
     * 
     * Creates a new setting of the specified type.
     * 
     * The setting type determines which fields are applicable:
     * - **signature**: Requires `name`, `value` (plain text), and `html` (HTML content)
     * - **email_domain**: Refused with 400. Use `addDomain`
     * - **whitelist_email_address**: Requires `value` (email address)
     * - **restrict_duplicates_within**: Requires `value` (time duration like "5m", "1d")
     * - **allowed_recipient_domains**: Requires `value` (recipient domain, e.g. "partner-company.de")
     * - **auto_link_identifier_attributes**: Requires `schemas`. One setting per organization: posting again replaces it
     * - **default_header_partial** / **default_footer_partial**: Requires `value` (the id of an email
     *   template of type partial). One setting per organization: posting again replaces it, and
     *   deleting it leaves new templates without a default header or footer
     * - **whatsapp_usage_per_person**: Requires `value`, `on` or `off`; anything else is a 400. One setting
     *   per organization: posting again replaces it. Without it, the numbers per person are off. Always
     *   requires `email_setting:edit`, also the first time, and other fields are not stored. Only an owner of
     *   the organization can save `on`, signed in as a user: API tokens get a 403
     * - **email_address**: Requires `address`. `id`, if sent, must be the address (case-insensitive)
     *   and is set from it otherwise. Reserved epilot mailbox names (such as `no-reply`) on epilot
     *   domains are refused, and an address with `is_epilot_email_address: true` must be on the
     *   messaging domain (@messaging.epilot.cloud in production). Each is a 400.
     * 
     * Requires the `email_setting:create` permission. The organization holds a single value of
     * `restrict_duplicates_within`, `auto_link_identifier_attributes`, `default_header_partial` and
     * `default_footer_partial`, so once it has one, adding it again changes it and requires
     * `email_setting:edit` instead.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.AddSetting.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AddSetting.Responses.$200>
    /**
     * deleteSetting - deleteSetting
     * 
     * Deletes a setting by its ID and type.
     * 
     * Both the `id` and `type` are required to uniquely identify the setting to delete.
     * 
     * An `email_domain` is refused with 400. Use `deleteDomain`.
     * 
     * **Warning**: This action cannot be undone.
     * 
     */
    'delete'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.DeleteSetting.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteSetting.Responses.$204>
  }
  ['/v1/email-settings/{id}']: {
    /**
     * updateSetting - updateSetting
     * 
     * Updates an existing setting identified by its ID.
     * 
     * Include the `type` field in the request body to specify which setting type
     * is being updated. Only the fields provided will be updated.
     * 
     * Returns 404 if no setting of that type exists with the given ID.
     * 
     * On an `email_address`, the body's `id`, `address`, `is_epilot_email_address` and `is_primary`
     * are ignored (the stored values are kept). An inactive epilot address that is not on the
     * messaging domain cannot be re-activated: a body with `is_active: true` is refused with 400.
     * 
     * An `email_domain` is refused with 400. Use the domain endpoints.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.UpdateSetting.PathParameters> | null,
      data?: Paths.UpdateSetting.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateSetting.Responses.$200>
  }
  ['/v1/email-settings/domain']: {
    /**
     * addDomain - addDomain
     * 
     * Adds a custom email domain to the organization.
     * 
     * After adding the domain, you must:
     * 1. Configure the required DNS records (provided in the response)
     * 2. Verify the domain using the verification endpoint
     * 
     * Until verification is complete, the domain cannot be used for sending emails.
     * 
     * The domain is stored in lower case. Returns 400 if it is already in use.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.AddDomain.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AddDomain.Responses.$200>
    /**
     * deleteDomain - deleteDomain
     * 
     * Removes a custom email domain from the organization.
     * 
     * **Warning**: Deleting a domain will prevent sending emails from any addresses
     * using this domain. Existing email addresses on this domain should be removed
     * or reassigned before deleting the domain.
     * 
     */
    'delete'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.DeleteDomain.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteDomain.Responses.$204>
    /**
     * getDomains - getDomains
     * 
     * Retrieves all custom email domains for the organization.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetDomains.Responses.$200>
  }
  ['/v1/email-settings/domain/name-servers:verify']: {
    /**
     * verifyNameServers - verifyNameServers
     * 
     * Verifies that the domain's name server (NS) records are correctly configured.
     * 
     * This check ensures that DNS resolution is properly set up for the domain
     * before proceeding with full domain verification.
     * 
     * Run this verification after configuring NS records in your DNS provider.
     * 
     * **Deprecated**: Use `/domain/dns-records:verify` for new integrations.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.VerifyNameServers.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.VerifyNameServers.Responses.$200>
  }
  ['/v1/email-settings/domain/dns-records:verify']: {
    /**
     * verifyDnsRecords - verifyDnsRecords
     * 
     * Verifies that the domain's DNS records (MX, TXT, CNAME) are correctly configured
     * in the customer's DNS provider.
     * 
     * This check performs DNS lookups to confirm each required record is present
     * before proceeding with full domain identity verification.
     * 
     * Run this verification after configuring all DNS records in your DNS provider.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.VerifyDnsRecords.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.VerifyDnsRecords.Responses.$200>
  }
  ['/v1/email-settings/domain:verify']: {
    /**
     * verifyDomain - verifyDomain
     * 
     * Verifies ownership and configuration of a custom email domain.
     * 
     * Domain verification checks:
     * - DNS TXT records for domain ownership
     * - MX records for email routing
     * - SPF records for sender authentication
     * - DKIM records for email signing
     * 
     * Once verified, the domain can be used to create email addresses and send emails.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.VerifyDomain.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.VerifyDomain.Responses.$200>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type AllowedRecipientDomainsSetting = Components.Schemas.AllowedRecipientDomainsSetting;
export type AutoLinkIdentifierAttribute = Components.Schemas.AutoLinkIdentifierAttribute;
export type AutoLinkIdentifierAttributesSetting = Components.Schemas.AutoLinkIdentifierAttributesSetting;
export type CalendarAdminConsentStatus = Components.Schemas.CalendarAdminConsentStatus;
export type CalendarConnectionInfo = Components.Schemas.CalendarConnectionInfo;
export type ConnectOutlookRequest = Components.Schemas.ConnectOutlookRequest;
export type ConnectSmtpSenderRequest = Components.Schemas.ConnectSmtpSenderRequest;
export type ConnectedOutlookEmail = Components.Schemas.ConnectedOutlookEmail;
export type CreateEmailAddressPayload = Components.Schemas.CreateEmailAddressPayload;
export type CreateSharedInboxPayload = Components.Schemas.CreateSharedInboxPayload;
export type CreateSmtpConnectionRequest = Components.Schemas.CreateSmtpConnectionRequest;
export type DefaultFooterPartialSetting = Components.Schemas.DefaultFooterPartialSetting;
export type DefaultHeaderPartialSetting = Components.Schemas.DefaultHeaderPartialSetting;
export type Domain = Components.Schemas.Domain;
export type EmailAddressResponse = Components.Schemas.EmailAddressResponse;
export type EmailAddressSetting = Components.Schemas.EmailAddressSetting;
export type EmailDomainSetting = Components.Schemas.EmailDomainSetting;
export type ErrorResponse = Components.Schemas.ErrorResponse;
export type InboxBucketResponse = Components.Schemas.InboxBucketResponse;
export type MailboxSyncEstimate = Components.Schemas.MailboxSyncEstimate;
export type MailboxSyncFolderProgress = Components.Schemas.MailboxSyncFolderProgress;
export type MailboxSyncFolderStatuses = Components.Schemas.MailboxSyncFolderStatuses;
export type MailboxSyncStatus = Components.Schemas.MailboxSyncStatus;
export type MailboxSyncStatuses = Components.Schemas.MailboxSyncStatuses;
export type MailboxSyncTimeframePeriods = Components.Schemas.MailboxSyncTimeframePeriods;
export type MyCalendarConnectionResponse = Components.Schemas.MyCalendarConnectionResponse;
export type OutlookConnectionError = Components.Schemas.OutlookConnectionError;
export type OutlookConnectionStatus = Components.Schemas.OutlookConnectionStatus;
export type OutlookDisconnectError = Components.Schemas.OutlookDisconnectError;
export type OutlookMailFolder = Components.Schemas.OutlookMailFolder;
export type OutlookMailboxSyncOptions = Components.Schemas.OutlookMailboxSyncOptions;
export type OutlookSyncFolder = Components.Schemas.OutlookSyncFolder;
export type OutlookSyncFolderIds = Components.Schemas.OutlookSyncFolderIds;
export type PartnerShareResourceType = Components.Schemas.PartnerShareResourceType;
export type ProvisionEpilotEmailAddressPayload = Components.Schemas.ProvisionEpilotEmailAddressPayload;
export type ResourcePartnerShares = Components.Schemas.ResourcePartnerShares;
export type RestrictDuplicatesWithinSetting = Components.Schemas.RestrictDuplicatesWithinSetting;
export type SendableWhatsAppTemplateList = Components.Schemas.SendableWhatsAppTemplateList;
export type SetEmailAddressPrimaryPayload = Components.Schemas.SetEmailAddressPrimaryPayload;
export type SetResourcePartnerSharesPayload = Components.Schemas.SetResourcePartnerSharesPayload;
export type Setting = Components.Schemas.Setting;
export type SettingMeta = Components.Schemas.SettingMeta;
export type SettingType = Components.Schemas.SettingType;
export type SettingsResponse = Components.Schemas.SettingsResponse;
export type SharedEmailAddress = Components.Schemas.SharedEmailAddress;
export type SharedInboxResponse = Components.Schemas.SharedInboxResponse;
export type SharedInboxSummary = Components.Schemas.SharedInboxSummary;
export type SharedSignature = Components.Schemas.SharedSignature;
export type SharedWithMeVendor = Components.Schemas.SharedWithMeVendor;
export type SignatureSetting = Components.Schemas.SignatureSetting;
export type SmtpConnection = Components.Schemas.SmtpConnection;
export type SmtpSender = Components.Schemas.SmtpSender;
export type SmtpTestResult = Components.Schemas.SmtpTestResult;
export type UpdateEmailAddressPayload = Components.Schemas.UpdateEmailAddressPayload;
export type UpdateSharedInboxPayload = Components.Schemas.UpdateSharedInboxPayload;
export type UpdateSmtpConnectionRequest = Components.Schemas.UpdateSmtpConnectionRequest;
export type WhatsAppError = Components.Schemas.WhatsAppError;
export type WhatsAppNumberHealth = Components.Schemas.WhatsAppNumberHealth;
export type WhatsAppStatus = Components.Schemas.WhatsAppStatus;
export type WhatsAppTemplate = Components.Schemas.WhatsAppTemplate;
export type WhatsAppTemplateContent = Components.Schemas.WhatsAppTemplateContent;
export type WhatsAppTemplateCreate = Components.Schemas.WhatsAppTemplateCreate;
export type WhatsAppTemplateInput = Components.Schemas.WhatsAppTemplateInput;
export type WhatsAppTemplateInvalidError = Components.Schemas.WhatsAppTemplateInvalidError;
export type WhatsAppTemplateList = Components.Schemas.WhatsAppTemplateList;
export type WhatsAppTemplateRefusalReason = Components.Schemas.WhatsAppTemplateRefusalReason;
export type WhatsAppTemplateRefusedError = Components.Schemas.WhatsAppTemplateRefusedError;
export type WhatsAppTemplateStatus = Components.Schemas.WhatsAppTemplateStatus;
export type WhatsAppTemplateStatusReason = Components.Schemas.WhatsAppTemplateStatusReason;
export type WhatsAppTemplateSubmission = Components.Schemas.WhatsAppTemplateSubmission;
export type WhatsAppTemplateSubmitFailures = Components.Schemas.WhatsAppTemplateSubmitFailures;
export type WhatsAppTemplateSubmitRequest = Components.Schemas.WhatsAppTemplateSubmitRequest;
export type WhatsAppTemplateSubmitResult = Components.Schemas.WhatsAppTemplateSubmitResult;
export type WhatsAppTemplateUpdate = Components.Schemas.WhatsAppTemplateUpdate;
export type WhatsAppUsagePerPersonSetting = Components.Schemas.WhatsAppUsagePerPersonSetting;
export type WhitelistEmailAddressSetting = Components.Schemas.WhitelistEmailAddressSetting;
