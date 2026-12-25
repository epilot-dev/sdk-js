# Messaging Settings API

- **Base URL:** `https://email-settings.sls.epilot.io`
- **Full API Docs:** [https://docs.epilot.io/api/email-settings](https://docs.epilot.io/api/email-settings)

## Usage

```ts
import { epilot } from '@epilot/sdk'

epilot.authorize(() => '<token>')
const { data } = await epilot.emailSettings.provisionEpilotEmailAddress(...)
```

### Tree-shakeable import

```ts
import { getClient, authorize } from '@epilot/sdk/email-settings'

const emailSettingsClient = getClient()
authorize(emailSettingsClient, () => '<token>')
const { data } = await emailSettingsClient.provisionEpilotEmailAddress(...)
```

## Operations

**Email addresses**
- [`provisionEpilotEmailAddress`](#provisionepilotemailaddress)
- [`setEmailAddressPrimary`](#setemailaddressprimary)
- [`getEmailAddress`](#getemailaddress)
- [`deleteEmailAddress`](#deleteemailaddress)
- [`updateEmailAddress`](#updateemailaddress)
- [`listEmailAddresses`](#listemailaddresses)
- [`addEmailAddress`](#addemailaddress)

**Shared inboxes**
- [`getSharedInbox`](#getsharedinbox)
- [`deleteSharedInbox`](#deletesharedinbox)
- [`updateSharedInbox`](#updatesharedinbox)
- [`listSharedInboxes`](#listsharedinboxes)
- [`addSharedInbox`](#addsharedinbox)

**Inbox buckets**
- [`listInboxBuckets`](#listinboxbuckets)

**Partner sharing**
- [`listPartnerShares`](#listpartnershares)
- [`getResourcePartnerShares`](#getresourcepartnershares)
- [`setResourcePartnerShares`](#setresourcepartnershares)
- [`listSharedWithMe`](#listsharedwithme)

**O365 Outlook Connection**
- [`connectOutlook`](#connectoutlook)
- [`getOutlookConnectionStatus`](#getoutlookconnectionstatus)
- [`getCalendarAdminConsentStatus`](#getcalendaradminconsentstatus)
- [`getMyCalendarConnection`](#getmycalendarconnection)
- [`disconnectMyCalendar`](#disconnectmycalendar)
- [`disconnectOutlook`](#disconnectoutlook)
- [`connectOutlookMailbox`](#connectoutlookmailbox)
- [`disconnectOutlookMailbox`](#disconnectoutlookmailbox)
- [`updateOutlookMailboxSyncOptions`](#updateoutlookmailboxsyncoptions)
- [`listOutlookMailboxFolders`](#listoutlookmailboxfolders)
- [`updateOutlookMailboxSyncFolders`](#updateoutlookmailboxsyncfolders)
- [`startMailboxSync`](#startmailboxsync)
- [`getMailboxSyncStatus`](#getmailboxsyncstatus)
- [`getMailboxSyncEstimate`](#getmailboxsyncestimate)
- [`retryMailboxSync`](#retrymailboxsync)
- [`cancelMailboxSync`](#cancelmailboxsync)
- [`getConnectedOutlookEmails`](#getconnectedoutlookemails)
- [`outlookOAuthCallback`](#outlookoauthcallback)

**Channels**
- [`connectMsTeams`](#connectmsteams)
- [`disconnectMsTeams`](#disconnectmsteams)
- [`getMsTeamsStatus`](#getmsteamsstatus)
- [`connectWhatsApp`](#connectwhatsapp)
- [`getWhatsAppStatus`](#getwhatsappstatus)
- [`disconnectWhatsApp`](#disconnectwhatsapp)
- [`setWhatsAppNumberSharedInbox`](#setwhatsappnumbersharedinbox)
- [`getWhatsAppNumberHealth`](#getwhatsappnumberhealth)

**Custom SMTP**
- [`listSmtpConnections`](#listsmtpconnections)
- [`createSmtpConnection`](#createsmtpconnection)
- [`getSmtpConnection`](#getsmtpconnection)
- [`updateSmtpConnection`](#updatesmtpconnection)
- [`deleteSmtpConnection`](#deletesmtpconnection)
- [`testSmtpConnection`](#testsmtpconnection)
- [`listSmtpSenders`](#listsmtpsenders)
- [`connectSmtpSender`](#connectsmtpsender)
- [`disconnectSmtpSender`](#disconnectsmtpsender)

**Settings**
- [`getSettings`](#getsettings)
- [`addSetting`](#addsetting)
- [`deleteSetting`](#deletesetting)
- [`updateSetting`](#updatesetting)

**Domains**
- [`addDomain`](#adddomain)
- [`deleteDomain`](#deletedomain)
- [`getDomains`](#getdomains)
- [`verifyNameServers`](#verifynameservers)
- [`verifyDnsRecords`](#verifydnsrecords)
- [`verifyDomain`](#verifydomain)

**Schemas**
- [`ConnectOutlookRequest`](#connectoutlookrequest)
- [`MailboxSyncStatus`](#mailboxsyncstatus)
- [`MailboxSyncFolderProgress`](#mailboxsyncfolderprogress)
- [`MailboxSyncStatuses`](#mailboxsyncstatuses)
- [`MailboxSyncFolderStatuses`](#mailboxsyncfolderstatuses)
- [`MailboxSyncEstimate`](#mailboxsyncestimate)
- [`MailboxSyncTimeframePeriods`](#mailboxsynctimeframeperiods)
- [`InboxBucketResponse`](#inboxbucketresponse)
- [`ProvisionEpilotEmailAddressPayload`](#provisionepilotemailaddresspayload)
- [`SetEmailAddressPrimaryPayload`](#setemailaddressprimarypayload)
- [`UpdateEmailAddressPayload`](#updateemailaddresspayload)
- [`CreateEmailAddressPayload`](#createemailaddresspayload)
- [`EmailAddressResponse`](#emailaddressresponse)
- [`WhatsAppError`](#whatsapperror)
- [`WhatsAppStatus`](#whatsappstatus)
- [`WhatsAppNumberHealth`](#whatsappnumberhealth)
- [`OutlookDisconnectError`](#outlookdisconnecterror)
- [`ErrorResponse`](#errorresponse)
- [`SettingMeta`](#settingmeta)
- [`UpdateSharedInboxPayload`](#updatesharedinboxpayload)
- [`CreateSharedInboxPayload`](#createsharedinboxpayload)
- [`SharedInboxResponse`](#sharedinboxresponse)
- [`PartnerShareResourceType`](#partnershareresourcetype)
- [`SetResourcePartnerSharesPayload`](#setresourcepartnersharespayload)
- [`ResourcePartnerShares`](#resourcepartnershares)
- [`SharedEmailAddress`](#sharedemailaddress)
- [`SharedSignature`](#sharedsignature)
- [`SharedInboxSummary`](#sharedinboxsummary)
- [`SharedWithMeVendor`](#sharedwithmevendor)
- [`SettingsResponse`](#settingsresponse)
- [`OutlookMailboxSyncOptions`](#outlookmailboxsyncoptions)
- [`ConnectedOutlookEmail`](#connectedoutlookemail)
- [`OutlookSyncFolderIds`](#outlooksyncfolderids)
- [`OutlookMailFolder`](#outlookmailfolder)
- [`OutlookSyncFolder`](#outlooksyncfolder)
- [`OutlookConnectionError`](#outlookconnectionerror)
- [`CalendarAdminConsentStatus`](#calendaradminconsentstatus)
- [`MyCalendarConnectionResponse`](#mycalendarconnectionresponse)
- [`CalendarConnectionInfo`](#calendarconnectioninfo)
- [`OutlookConnectionStatus`](#outlookconnectionstatus)
- [`SmtpConnection`](#smtpconnection)
- [`CreateSmtpConnectionRequest`](#createsmtpconnectionrequest)
- [`UpdateSmtpConnectionRequest`](#updatesmtpconnectionrequest)
- [`SmtpSender`](#smtpsender)
- [`ConnectSmtpSenderRequest`](#connectsmtpsenderrequest)
- [`SmtpTestResult`](#smtptestresult)
- [`SignatureSetting`](#signaturesetting)
- [`EmailDomainSetting`](#emaildomainsetting)
- [`EmailAddressSetting`](#emailaddresssetting)
- [`WhitelistEmailAddressSetting`](#whitelistemailaddresssetting)
- [`RestrictDuplicatesWithinSetting`](#restrictduplicateswithinsetting)
- [`AllowedRecipientDomainsSetting`](#allowedrecipientdomainssetting)
- [`AutoLinkIdentifierAttributesSetting`](#autolinkidentifierattributessetting)
- [`DefaultHeaderPartialSetting`](#defaultheaderpartialsetting)
- [`DefaultFooterPartialSetting`](#defaultfooterpartialsetting)
- [`AutoLinkIdentifierAttribute`](#autolinkidentifierattribute)
- [`SettingType`](#settingtype)
- [`Setting`](#setting)
- [`Domain`](#domain)

### `provisionEpilotEmailAddress`

Provisions or reactivates an epilot-managed email address for the organization.

`PUT /v2/email-settings/email-addresses/epilot:provision`

```ts
const { data } = await client.provisionEpilotEmailAddress(
  null,
  {
    address: 'mycompany@messaging.epilot.cloud'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-20T14:45:00Z",
  "created_by": "user-123",
  "updated_by": "user-456",
  "address": "sales@yourcompany.com",
  "name": "Sales Team",
  "user_ids": ["user-123", "user-456"],
  "group_ids": ["group-789"],
  "default_signature_id": "sig-abc",
  "shared_inbox_id": "inbox-xyz",
  "is_active": true,
  "is_primary": false,
  "is_epilot_email_address": false,
  "provider": "outlook"
}
```

</details>

---

### `setEmailAddressPrimary`

Sets the specified email address as the primary address for the organization.

`POST /v2/email-settings/email-addresses/primary`

```ts
const { data } = await client.setEmailAddressPrimary(
  null,
  {
    address: 'sales@yourcompany.com'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-20T14:45:00Z",
  "created_by": "user-123",
  "updated_by": "user-456",
  "address": "sales@yourcompany.com",
  "name": "Sales Team",
  "user_ids": ["user-123", "user-456"],
  "group_ids": ["group-789"],
  "default_signature_id": "sig-abc",
  "shared_inbox_id": "inbox-xyz",
  "is_active": true,
  "is_primary": false,
  "is_epilot_email_address": false,
  "provider": "outlook"
}
```

</details>

---

### `getEmailAddress`

Retrieves the details of a specific email address by its ID.

`GET /v2/email-settings/email-addresses/{id}`

```ts
const { data } = await client.getEmailAddress({
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-20T14:45:00Z",
  "created_by": "user-123",
  "updated_by": "user-456",
  "address": "sales@yourcompany.com",
  "name": "Sales Team",
  "user_ids": ["user-123", "user-456"],
  "group_ids": ["group-789"],
  "default_signature_id": "sig-abc",
  "shared_inbox_id": "inbox-xyz",
  "is_active": true,
  "is_primary": false,
  "is_epilot_email_address": false,
  "provider": "outlook"
}
```

</details>

---

### `deleteEmailAddress`

Permanently deletes an email address from the organization.

`DELETE /v2/email-settings/email-addresses/{id}`

```ts
const { data } = await client.deleteEmailAddress({
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

---

### `updateEmailAddress`

Updates the configuration of an existing email address.

`PUT /v2/email-settings/email-addresses/{id}`

```ts
const { data } = await client.updateEmailAddress(
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
  },
  {
    name: 'Sales Team',
    user_ids: ['user-123', 'user-456'],
    group_ids: ['group-789'],
    default_signature_id: 'sig-abc',
    shared_inbox_id: 'inbox-xyz',
    is_active: true
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-20T14:45:00Z",
  "created_by": "user-123",
  "updated_by": "user-456",
  "address": "sales@yourcompany.com",
  "name": "Sales Team",
  "user_ids": ["user-123", "user-456"],
  "group_ids": ["group-789"],
  "default_signature_id": "sig-abc",
  "shared_inbox_id": "inbox-xyz",
  "is_active": true,
  "is_primary": false,
  "is_epilot_email_address": false,
  "provider": "outlook"
}
```

</details>

---

### `listEmailAddresses`

Retrieves all email addresses configured for the organization.

`GET /v2/email-settings/email-addresses`

```ts
const { data } = await client.listEmailAddresses()
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456",
    "address": "sales@yourcompany.com",
    "name": "Sales Team",
    "user_ids": ["user-123", "user-456"],
    "group_ids": ["group-789"],
    "default_signature_id": "sig-abc",
    "shared_inbox_id": "inbox-xyz",
    "is_active": true,
    "is_primary": false,
    "is_epilot_email_address": false,
    "provider": "outlook"
  }
]
```

</details>

---

### `addEmailAddress`

Adds a new email address to the organization.

`POST /v2/email-settings/email-addresses`

```ts
const { data } = await client.addEmailAddress(
  null,
  {
    address: 'support@yourcompany.com',
    name: 'Customer Support',
    user_ids: ['user-123'],
    group_ids: ['group-456'],
    default_signature_id: 'sig-789',
    shared_inbox_id: 'inbox-abc'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-20T14:45:00Z",
  "created_by": "user-123",
  "updated_by": "user-456",
  "address": "sales@yourcompany.com",
  "name": "Sales Team",
  "user_ids": ["user-123", "user-456"],
  "group_ids": ["group-789"],
  "default_signature_id": "sig-abc",
  "shared_inbox_id": "inbox-xyz",
  "is_active": true,
  "is_primary": false,
  "is_epilot_email_address": false,
  "provider": "outlook"
}
```

</details>

---

### `getSharedInbox`

Retrieves the details of a specific shared inbox by its ID.

`GET /v2/email-settings/shared-inboxes/{id}`

```ts
const { data } = await client.getSharedInbox({
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-20T14:45:00Z",
  "created_by": "user-123",
  "updated_by": "user-456",
  "name": "Customer Support",
  "color": "#4CAF50",
  "assignees": ["user-123", "user-456"],
  "description": "Incoming customer support requests",
  "bucket_id": "bucket-xyz"
}
```

</details>

---

### `deleteSharedInbox`

Deletes a shared inbox and reroutes all associated emails to a successor inbox.

`DELETE /v2/email-settings/shared-inboxes/{id}`

```ts
const { data } = await client.deleteSharedInbox({
  id: '123e4567-e89b-12d3-a456-426614174000',
  successorInboxId: 'example',
})
```

---

### `updateSharedInbox`

Updates the configuration of an existing shared inbox.

`PUT /v2/email-settings/shared-inboxes/{id}`

```ts
const { data } = await client.updateSharedInbox(
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
  },
  {
    color: '#4CAF50',
    name: 'Customer Support',
    assignees: ['user-123', 'user-456'],
    description: 'Incoming customer support requests'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-20T14:45:00Z",
  "created_by": "user-123",
  "updated_by": "user-456",
  "name": "Customer Support",
  "color": "#4CAF50",
  "assignees": ["user-123", "user-456"],
  "description": "Incoming customer support requests",
  "bucket_id": "bucket-xyz"
}
```

</details>

---

### `listSharedInboxes`

Retrieves all shared inboxes configured for the organization.

`GET /v2/email-settings/shared-inboxes`

```ts
const { data } = await client.listSharedInboxes()
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456",
    "name": "Customer Support",
    "color": "#4CAF50",
    "assignees": ["user-123", "user-456"],
    "description": "Incoming customer support requests",
    "bucket_id": "bucket-xyz"
  }
]
```

</details>

---

### `addSharedInbox`

Creates a new shared inbox for the organization.

`POST /v2/email-settings/shared-inboxes`

```ts
const { data } = await client.addSharedInbox(
  null,
  {
    id: 'support-inbox',
    color: '#2196F3',
    name: 'Sales Inquiries',
    assignees: ['user-123', 'user-456'],
    description: 'Inbound sales and pricing requests'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-20T14:45:00Z",
  "created_by": "user-123",
  "updated_by": "user-456",
  "name": "Customer Support",
  "color": "#4CAF50",
  "assignees": ["user-123", "user-456"],
  "description": "Incoming customer support requests",
  "bucket_id": "bucket-xyz"
}
```

</details>

---

### `listInboxBuckets`

Retrieves all inbox buckets for the organization.

`GET /v2/email-settings/inbox-buckets`

```ts
const { data } = await client.listInboxBuckets()
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "bucket-abc",
    "inbox_id": "inbox-xyz"
  }
]
```

</details>

---

### `listPartnerShares`

Lists the sender addresses and shared inboxes the organization shares with partner organizations,
one entry per shared resource.

`GET /v2/email-settings/partner-shares`

```ts
const { data } = await client.listPartnerShares()
```

<details>
<summary>Response</summary>

```json
[
  {
    "resource_type": "email_address",
    "resource_id": "service@vendor.de",
    "partner_org_ids": ["20000981"],
    "include_addresses": true,
    "sharing_enabled": true,
    "shared_through": [
      {
        "shared_inbox_id": "string",
        "partner_org_ids": ["string"]
      }
    ]
  }
]
```

</details>

---

### `getResourcePartnerShares`

Lists the partner organizations one sender address or shared inbox is shared with.

`GET /v2/email-settings/partner-shares/{resource_type}/{resource_id}`

```ts
const { data } = await client.getResourcePartnerShares({
  resource_type: 'example',
  resource_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "resource_type": "email_address",
  "resource_id": "service@vendor.de",
  "partner_org_ids": ["20000981"],
  "include_addresses": true,
  "sharing_enabled": true,
  "shared_through": [
    {
      "shared_inbox_id": "string",
      "partner_org_ids": ["string"]
    }
  ]
}
```

</details>

---

### `setResourcePartnerShares`

Replaces the partner organizations a sender address or shared inbox is shared with. Send an empty list to
stop sharing it.

`PUT /v2/email-settings/partner-shares/{resource_type}/{resource_id}`

```ts
const { data } = await client.setResourcePartnerShares(
  {
    resource_type: 'example',
    resource_id: 'example',
  },
  {
    partner_org_ids: ['20000981'],
    include_addresses: true
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "resource_type": "email_address",
  "resource_id": "service@vendor.de",
  "partner_org_ids": ["20000981"],
  "include_addresses": true,
  "sharing_enabled": true,
  "shared_through": [
    {
      "shared_inbox_id": "string",
      "partner_org_ids": ["string"]
    }
  ]
}
```

</details>

---

### `listSharedWithMe`

Lists the sender addresses and shared inboxes vendor organizations share with the caller's own
organization, grouped by vendor. Each group only holds that vendor's resources.

`GET /v2/email-settings/shared-with-me`

```ts
const { data } = await client.listSharedWithMe({
  vendor_org_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
[
  {
    "vendor_org_id": "20000936",
    "email_addresses": [
      {
        "address": "service@vendor.de",
        "name": "Vendor Service",
        "shared_inbox_id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
        "default_signature": {
          "id": "3f6c1a2e-9b7d-4c1e-8f2a-5d6e7f8a9b0c",
          "name": "Vendor Service signature",
          "html": "<p>Kind regards,<br/>Vendor Service</p>",
          "text": "Kind regards, Vendor Service"
        }
      }
    ],
    "shared_inboxes": [
      {
        "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
        "name": "Customer Service",
        "color": "#4CAF50",
        "description": "Incoming customer requests",
        "bucket_ids": ["bucket-abc"]
      }
    ]
  }
]
```

</details>

---

### `connectOutlook`

Returns the Microsoft authorization URL for Outlook OAuth.

`POST /v2/outlook/connect`

```ts
const { data } = await client.connectOutlook(
  null,
  {
    mail: true,
    calendar: true,
    return_to: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "authorization_url": "string"
}
```

</details>

---

### `getOutlookConnectionStatus`

Returns all Microsoft 365 / Outlook connections for the organization.
Supports multiple connections (one per Azure AD tenant).

`GET /v2/outlook/connection/status`

```ts
const { data } = await client.getOutlookConnectionStatus()
```

<details>
<summary>Response</summary>

```json
{
  "connections": [
    {
      "status": "connected",
      "action": "connect",
      "action_reason": "expired",
      "connected_by_display_name": "string",
      "connected_by_email": "user@example.com",
      "connected_by_user_id": "string",
      "connected_at": "1970-01-01T00:00:00.000Z",
      "updated_at": "1970-01-01T00:00:00.000Z",
      "tenant_id": "string",
      "scopes": ["string"],
      "expires_at": "1970-01-01T00:00:00.000Z",
      "is_token_valid": true
    }
  ],
  "has_connections": true,
  "teams_enabled": true
}
```

</details>

---

### `getCalendarAdminConsentStatus`

Reports whether the caller's organization can connect personal Outlook
calendars.

`GET /v2/outlook/calendar/admin-consent-status`

```ts
const { data } = await client.getCalendarAdminConsentStatus()
```

<details>
<summary>Response</summary>

```json
{
  "admin_consented": true,
  "admin_consent_url": "https://example.com/path"
}
```

</details>

---

### `getMyCalendarConnection`

Returns the calling user's personal Outlook calendar connection,
or null when the user hasn't connected yet.

`GET /v2/outlook/calendar/me`

```ts
const { data } = await client.getMyCalendarConnection()
```

<details>
<summary>Response</summary>

```json
{
  "connection": {
    "user_id": "string",
    "tenant_id": "string",
    "status": "connected",
    "scopes": ["string"],
    "connected_by_display_name": "string",
    "connected_by_email": "user@example.com",
    "connected_at": "1970-01-01T00:00:00.000Z",
    "updated_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z"
  }
}
```

</details>

---

### `disconnectMyCalendar`

Removes the calling user's personal calendar connection.

`DELETE /v2/outlook/calendar/me`

```ts
const { data } = await client.disconnectMyCalendar()
```

---

### `disconnectOutlook`

Removes the Microsoft 365 / Outlook connection for a specific tenant.
This deletes the stored tokens and disconnects the integration.

`POST /v2/outlook/connection/disconnect`

```ts
const { data } = await client.disconnectOutlook(
  null,
  {
    tenant_id: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "success": true,
  "tenant_id": "string",
  "affected_shared_inboxes": ["string"]
}
```

</details>

---

### `connectMsTeams`

Connects Microsoft Teams channel (click-to-call deep links, meetings) for the organization.
Independent of the Microsoft 365 / Outlook connection.

`POST /v2/channels/msteams/connect`

```ts
const { data } = await client.connectMsTeams()
```

<details>
<summary>Response</summary>

```json
{
  "connected": true,
  "connected_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `disconnectMsTeams`

Disconnects Microsoft Teams channel for the organization.

`POST /v2/channels/msteams/disconnect`

```ts
const { data } = await client.disconnectMsTeams()
```

<details>
<summary>Response</summary>

```json
{
  "connected": true
}
```

</details>

---

### `getMsTeamsStatus`

Returns the connection status of the Microsoft Teams channel for the organization.

`GET /v2/channels/msteams/status`

```ts
const { data } = await client.getMsTeamsStatus()
```

<details>
<summary>Response</summary>

```json
{
  "connected": true,
  "connected_at": "1970-01-01T00:00:00.000Z",
  "connected_by_user_id": "string"
}
```

</details>

---

### `connectWhatsApp`

Completes WhatsApp Embedded Signup for the organization. Exchanges the one-time `code` for a business
token (stored encrypted, never returned), subscribes the Meta app to the WhatsApp Business Account

`POST /v2/channels/whatsapp/connect`

```ts
const { data } = await client.connectWhatsApp(
  null,
  {
    code: 'string',
    waba_id: 'string',
    phone_number_id: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "connected": true,
  "accounts": [
    {
      "waba_id": "string",
      "business_name": "string",
      "connected_by": "string",
      "connected_at": "1970-01-01T00:00:00.000Z",
      "numbers": [
        {
          "phone_number_id": "string",
          "display_phone_number": "+4915123456789",
          "verified_name": "string",
          "quality_rating": "GREEN",
          "status": "connected",
          "shared_inbox_id": "string"
        }
      ]
    }
  ]
}
```

</details>

---

### `getWhatsAppStatus`

Returns the connected WhatsApp Business Accounts and phone numbers of the organization.
Never includes the access token.

`GET /v2/channels/whatsapp/status`

```ts
const { data } = await client.getWhatsAppStatus()
```

<details>
<summary>Response</summary>

```json
{
  "connected": true,
  "accounts": [
    {
      "waba_id": "string",
      "business_name": "string",
      "connected_by": "string",
      "connected_at": "1970-01-01T00:00:00.000Z",
      "numbers": [
        {
          "phone_number_id": "string",
          "display_phone_number": "+4915123456789",
          "verified_name": "string",
          "quality_rating": "GREEN",
          "status": "connected",
          "shared_inbox_id": "string"
        }
      ]
    }
  ]
}
```

</details>

---

### `disconnectWhatsApp`

Disconnects a WhatsApp Business Account: unsubscribes the Meta app (best effort), deletes the stored
access token and removes the account and its phone numbers.

`POST /v2/channels/whatsapp/disconnect`

```ts
const { data } = await client.disconnectWhatsApp(
  null,
  {
    waba_id: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "connected": true,
  "accounts": [
    {
      "waba_id": "string",
      "business_name": "string",
      "connected_by": "string",
      "connected_at": "1970-01-01T00:00:00.000Z",
      "numbers": [
        {
          "phone_number_id": "string",
          "display_phone_number": "+4915123456789",
          "verified_name": "string",
          "quality_rating": "GREEN",
          "status": "connected",
          "shared_inbox_id": "string"
        }
      ]
    }
  ]
}
```

</details>

---

### `setWhatsAppNumberSharedInbox`

Sets the shared inbox that new conversations with a connected WhatsApp phone number are filed in.
Conversations that already exist stay where they are. Only that setting changes; the rest of the numbe

`PUT /v2/channels/whatsapp/numbers/{phone_number_id}/shared-inbox`

```ts
const { data } = await client.setWhatsAppNumberSharedInbox(
  {
    phone_number_id: 'example',
  },
  {
    shared_inbox_id: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "connected": true,
  "accounts": [
    {
      "waba_id": "string",
      "business_name": "string",
      "connected_by": "string",
      "connected_at": "1970-01-01T00:00:00.000Z",
      "numbers": [
        {
          "phone_number_id": "string",
          "display_phone_number": "+4915123456789",
          "verified_name": "string",
          "quality_rating": "GREEN",
          "status": "connected",
          "shared_inbox_id": "string"
        }
      ]
    }
  ]
}
```

</details>

---

### `getWhatsAppNumberHealth`

Asks Meta about a connected WhatsApp phone number at the time of the call: its status, its quality rating
and whether it can send messages, with Meta's own description of what stands in the way. A num

`GET /v2/channels/whatsapp/numbers/{phone_number_id}/health`

```ts
const { data } = await client.getWhatsAppNumberHealth({
  phone_number_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "phone_number_id": "string",
  "checked_at": "1970-01-01T00:00:00.000Z",
  "can_send_message": "AVAILABLE",
  "status": "CONNECTED",
  "quality_rating": "GREEN",
  "issues": [
    {
      "entity_type": "PHONE_NUMBER",
      "severity": "blocking",
      "description": "string",
      "solution": "string",
      "error_code": 0
    }
  ]
}
```

</details>

---

### `connectOutlookMailbox`

Connects an Outlook mailbox:
  1. Validates the user has access to the mailbox via Microsoft Graph API
  2. Creates a mapping between the email address of the mailbox and the outlook connection
  3. E

`POST /v2/outlook/mailbox/connect`

```ts
const { data } = await client.connectOutlookMailbox(
  null,
  {
    email: 'user@example.com',
    shared_inbox_id: 'default',
    name: 'string',
    user_ids: ['string'],
    group_ids: ['string'],
    default_signature_id: 'string',
    mailboxSyncTimeframe: '5m',
    sync_options: {
      deletion_policy: 'mirror',
      recent_window_days: 1
    },
    sync_folder_ids: ['AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA=']
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "email_address": {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456",
    "address": "sales@yourcompany.com",
    "name": "Sales Team",
    "user_ids": ["user-123", "user-456"],
    "group_ids": ["group-789"],
    "default_signature_id": "sig-abc",
    "shared_inbox_id": "inbox-xyz",
    "is_active": true,
    "is_primary": false,
    "is_epilot_email_address": false,
    "provider": "outlook"
  },
  "outlook_email": "user@example.com",
  "tenant_id": "string",
  "provider": "outlook"
}
```

</details>

---

### `disconnectOutlookMailbox`

Disconnect Outlook Mailbox

`POST /v2/outlook/mailbox/{email}/disconnect`

```ts
const { data } = await client.disconnectOutlookMailbox({
  email: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "success": true,
  "email": "user@example.com"
}
```

</details>

---

### `updateOutlookMailboxSyncOptions`

Update Outlook Mailbox Sync Options

`PUT /v2/outlook/mailbox/{email}/sync-options`

```ts
const { data } = await client.updateOutlookMailboxSyncOptions(
  {
    email: 'example',
  },
  {
    deletion_policy: 'mirror',
    recent_window_days: 1
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "outlook_email": "user@example.com",
  "tenant_id": "string",
  "provider": "outlook",
  "connected_at": "1970-01-01T00:00:00.000Z",
  "connected_by_user_id": "string",
  "mailbox_unavailable_since": "1970-01-01T00:00:00.000Z",
  "sync_options": {
    "deletion_policy": "mirror",
    "recent_window_days": 1
  },
  "sync_folders": [
    {
      "id": "AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA=",
      "display_name": "Teresa",
      "status": "active"
    }
  ]
}
```

</details>

---

### `listOutlookMailboxFolders`

Lists the mail folders of an Outlook mailbox that can be synced, for a folder picker.

`GET /v2/outlook/mailbox/{email}/folders`

```ts
const { data } = await client.listOutlookMailboxFolders({
  email: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "folders": [
    {
      "id": "AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA=",
      "display_name": "Teresa",
      "parent_folder_id": "string",
      "path": "Inbox/Teresa",
      "total_item_count": 57,
      "child_folder_count": 0,
      "well_known_name": "inbox",
      "selectable": true
    }
  ],
  "truncated": true
}
```

</details>

---

### `updateOutlookMailboxSyncFolders`

Replaces the additional mail folders synced for an already connected Outlook mailbox, next to
Inbox and Sent Items, which are always synced. The body replaces the stored selection entirely;
an empty l

`PUT /v2/outlook/mailbox/{email}/sync-folders`

```ts
const { data } = await client.updateOutlookMailboxSyncFolders(
  {
    email: 'example',
  },
  {
    sync_folder_ids: ['AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA=']
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "sync_folders": [
    {
      "id": "AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA=",
      "display_name": "Teresa",
      "status": "active"
    }
  ]
}
```

</details>

---

### `startMailboxSync`

Start Mailbox Sync

`POST /v2/outlook/mailbox/{email}/sync`

```ts
const { data } = await client.startMailboxSync(
  {
    email: 'example',
  },
  {
    timeframe: '5m',
    since: '1970-01-01T00:00:00.000Z'
  },
)
```

---

### `getMailboxSyncStatus`

Get Mailbox Sync Status

`GET /v2/outlook/mailbox/{email}/sync/status`

```ts
const { data } = await client.getMailboxSyncStatus({
  email: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "execution_id": "string",
  "status": "RUNNING",
  "timeframe": "5m",
  "timeframe_start": "1970-01-01T00:00:00.000Z",
  "started_at": "1970-01-01T00:00:00.000Z",
  "completed_at": "1970-01-01T00:00:00.000Z",
  "inbox": {
    "status": "PENDING",
    "total_messages": 0,
    "processed_messages": 0,
    "failed_messages": 0
  },
  "sent_items": {
    "status": "PENDING",
    "total_messages": 0,
    "processed_messages": 0,
    "failed_messages": 0
  },
  "other_folders": {
    "status": "PENDING",
    "total_messages": 0,
    "processed_messages": 0,
    "failed_messages": 0
  }
}
```

</details>

---

### `getMailboxSyncEstimate`

Estimate Mailbox Sync

`GET /v2/outlook/mailbox/{email}/sync/estimate`

```ts
const { data } = await client.getMailboxSyncEstimate({
  email: 'example',
  timeframes: 'example',
  since: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "estimates": [
    {
      "timeframe": "5m",
      "since": "1970-01-01T00:00:00.000Z",
      "inbox_messages": 0,
      "sent_messages": 0,
      "other_messages": 0,
      "total_messages": 0,
      "estimated_duration_seconds": 0
    }
  ]
}
```

</details>

---

### `retryMailboxSync`

Retry Failed Messages

`POST /v2/outlook/mailbox/{email}/sync/retry`

```ts
const { data } = await client.retryMailboxSync(
  {
    email: 'example',
  },
  {
    sync_id: 'string',
    scope: 'all_failed',
    message_ids: ['string']
  },
)
```

---

### `cancelMailboxSync`

Stop Mailbox Sync

`POST /v2/outlook/mailbox/{email}/sync/cancel`

```ts
const { data } = await client.cancelMailboxSync({
  email: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "execution_id": "string",
  "status": "RUNNING"
}
```

</details>

---

### `getConnectedOutlookEmails`

Returns all Outlook email addresses connected to the organization.

`GET /v2/outlook/mailbox/mappings`

```ts
const { data } = await client.getConnectedOutlookEmails()
```

<details>
<summary>Response</summary>

```json
{
  "outlook_emails": [
    {
      "outlook_email": "user@example.com",
      "tenant_id": "string",
      "provider": "outlook",
      "connected_at": "1970-01-01T00:00:00.000Z",
      "connected_by_user_id": "string",
      "mailbox_unavailable_since": "1970-01-01T00:00:00.000Z",
      "sync_options": {
        "deletion_policy": "mirror",
        "recent_window_days": 1
      },
      "sync_folders": [
        {
          "id": "AAMkAGVmMDEzMTM4LTZmYWUtNDdkNC1hMDZiLTU1OGY5OTZhYmY4OAAuAAAAAAAiQ8W967B7TKBjgx9rVEURAQAiIsqMbYjsT5e-T7KzowPTAAAAAAFRAAA=",
          "display_name": "Teresa",
          "status": "active"
        }
      ]
    }
  ],
  "count": 0
}
```

</details>

---

### `listSmtpConnections`

Returns all custom SMTP connections configured for the organization.
Passwords are never returned.

`GET /v2/smtp/connections`

```ts
const { data } = await client.listSmtpConnections()
```

<details>
<summary>Response</summary>

```json
{
  "connections": [
    {
      "connection_id": "string",
      "smtp_host": "string",
      "smtp_port": "string",
      "smtp_secure": "tls",
      "smtp_username": "string",
      "smtp_password": "string",
      "connected_by_display_name": "string",
      "connected_by_email": "user@example.com",
      "connected_by_user_id": "string",
      "connected_at": "1970-01-01T00:00:00.000Z",
      "updated_at": "1970-01-01T00:00:00.000Z",
      "last_tested_at": "1970-01-01T00:00:00.000Z",
      "last_test_status": "ok",
      "last_test_error": "string"
    }
  ],
  "has_connections": true
}
```

</details>

---

### `createSmtpConnection`

Creates a new custom SMTP connection. Runs a live verify against the SMTP server
before persisting; on failure the request is rejected and nothing is saved. Pass
`skip_test=true` to store the configur

`POST /v2/smtp/connections`

```ts
const { data } = await client.createSmtpConnection(
  {
    skip_test: true,
  },
  {
    smtp_host: 'string',
    smtp_port: 'string',
    smtp_secure: 'tls',
    smtp_username: 'string',
    smtp_password: '{{ env.smtp_password }}'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "connection_id": "string",
  "smtp_host": "string",
  "smtp_port": "string",
  "smtp_secure": "tls",
  "smtp_username": "string",
  "smtp_password": "string",
  "connected_by_display_name": "string",
  "connected_by_email": "user@example.com",
  "connected_by_user_id": "string",
  "connected_at": "1970-01-01T00:00:00.000Z",
  "updated_at": "1970-01-01T00:00:00.000Z",
  "last_tested_at": "1970-01-01T00:00:00.000Z",
  "last_test_status": "ok",
  "last_test_error": "string"
}
```

</details>

---

### `getSmtpConnection`

Returns a single custom SMTP connection by id. The password is never returned.

`GET /v2/smtp/connections/{connectionId}`

```ts
const { data } = await client.getSmtpConnection({
  connectionId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "connection_id": "string",
  "smtp_host": "string",
  "smtp_port": "string",
  "smtp_secure": "tls",
  "smtp_username": "string",
  "smtp_password": "string",
  "connected_by_display_name": "string",
  "connected_by_email": "user@example.com",
  "connected_by_user_id": "string",
  "connected_at": "1970-01-01T00:00:00.000Z",
  "updated_at": "1970-01-01T00:00:00.000Z",
  "last_tested_at": "1970-01-01T00:00:00.000Z",
  "last_test_status": "ok",
  "last_test_error": "string"
}
```

</details>

---

### `updateSmtpConnection`

Partial update; omitted fields keep their existing values. The merged
configuration is verified against the SMTP server before persisting. Pass
`skip_test=true` to store it untested instead, which als

`PUT /v2/smtp/connections/{connectionId}`

```ts
const { data } = await client.updateSmtpConnection(
  {
    connectionId: 'example',
    skip_test: true,
  },
  {
    smtp_host: 'string',
    smtp_port: 'string',
    smtp_secure: 'tls',
    smtp_username: 'string',
    smtp_password: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "connection_id": "string",
  "smtp_host": "string",
  "smtp_port": "string",
  "smtp_secure": "tls",
  "smtp_username": "string",
  "smtp_password": "string",
  "connected_by_display_name": "string",
  "connected_by_email": "user@example.com",
  "connected_by_user_id": "string",
  "connected_at": "1970-01-01T00:00:00.000Z",
  "updated_at": "1970-01-01T00:00:00.000Z",
  "last_tested_at": "1970-01-01T00:00:00.000Z",
  "last_test_status": "ok",
  "last_test_error": "string"
}
```

</details>

---

### `deleteSmtpConnection`

Deletes a custom SMTP connection. Messages already sent are unaffected.

`DELETE /v2/smtp/connections/{connectionId}`

```ts
const { data } = await client.deleteSmtpConnection({
  connectionId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "success": true,
  "connection_id": "string"
}
```

</details>

---

### `testSmtpConnection`

Re-runs a live SMTP verify against the saved configuration (EHLO + AUTH + NOOP + QUIT)
and updates `last_test_status` / `last_tested_at` on the connection.

`POST /v2/smtp/connections/{connectionId}/test`

```ts
const { data } = await client.testSmtpConnection({
  connectionId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "status": "ok",
  "error": "string",
  "tested_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `listSmtpSenders`

Returns every address registered to send through a custom SMTP connection.

`GET /v2/smtp/senders`

```ts
const { data } = await client.listSmtpSenders()
```

<details>
<summary>Response</summary>

```json
{
  "senders": [
    {
      "email": "user@example.com",
      "connection_id": "string",
      "reply_to_email": "string",
      "connected_at": "1970-01-01T00:00:00.000Z",
      "connected_by_user_id": "string"
    }
  ]
}
```

</details>

---

### `connectSmtpSender`

Registers an address as a sender on a custom SMTP connection:
  1. Creates the email address so it can be picked in the composer
  2. Binds it to the connection, so outgoing mail from it is routed the

`POST /v2/smtp/senders`

```ts
const { data } = await client.connectSmtpSender(
  null,
  {
    email: 'user@example.com',
    connection_id: 'string',
    name: 'string',
    reply_to_email: 'string',
    shared_inbox_id: 'default',
    user_ids: ['string'],
    group_ids: ['string'],
    default_signature_id: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "email_address": {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456",
    "address": "sales@yourcompany.com",
    "name": "Sales Team",
    "user_ids": ["user-123", "user-456"],
    "group_ids": ["group-789"],
    "default_signature_id": "sig-abc",
    "shared_inbox_id": "inbox-xyz",
    "is_active": true,
    "is_primary": false,
    "is_epilot_email_address": false,
    "provider": "outlook"
  },
  "sender": {
    "email": "user@example.com",
    "connection_id": "string",
    "reply_to_email": "string",
    "connected_at": "1970-01-01T00:00:00.000Z",
    "connected_by_user_id": "string"
  }
}
```

</details>

---

### `disconnectSmtpSender`

Removes a sender address: deletes the email address and its binding to the SMTP
connection. The connection itself and messages already sent are unaffected.

`DELETE /v2/smtp/senders/{email}`

```ts
const { data } = await client.disconnectSmtpSender({
  email: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "success": true,
  "email": "user@example.com"
}
```

</details>

---

### `outlookOAuthCallback`

Exchanges authorization code for tokens and stores them.

`GET /v2/outlook/oauth/callback`

```ts
const { data } = await client.outlookOAuthCallback({
  code: 'example',
  state: 'example',
  session_state: 'example',
  error: 'example',
  error_description: 'example',
  error_subcode: 'example',
  client_info: 'example',
  error_uri: 'example',
  admin_consent: 'example',
  tenant: 'example',
  clientdata: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "connected": true,
  "expires_at": "1970-01-01T00:00:00.000Z",
  "scope": "string"
}
```

</details>

---

### `getSettings`

Retrieves settings of a specific type for the organization.

`GET /v1/email-settings`

```ts
const { data } = await client.getSettings({
  type: 'example',
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "name": "Default Signature",
    "org_id": "org-123",
    "type": "signature",
    "value": "Best regards, The Team",
    "html": "<p>Best regards,<br/><strong>The Team</strong></p>",
    "schemas": {},
    "excluded_senders": ["newsletter@partner.de", "@noreply.example.com"],
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456"
  }
]
```

</details>

---

### `addSetting`

Creates a new setting of the specified type.

`POST /v1/email-settings`

```ts
const { data } = await client.addSetting(
  null,
  {
    id: 'a10bd0ff-4391-4cfc-88ee-b19d718a9bf7',
    name: 'Default Signature',
    org_id: 'org-123',
    type: 'signature',
    value: 'Best regards, The Team',
    html: '<p>Best regards,<br/><strong>The Team</strong></p>',
    schemas: {},
    excluded_senders: ['newsletter@partner.de', '@noreply.example.com'],
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-20T14:45:00Z',
    created_by: 'user-123',
    updated_by: 'user-456'
  },
)
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "name": "Default Signature",
    "org_id": "org-123",
    "type": "signature",
    "value": "Best regards, The Team",
    "html": "<p>Best regards,<br/><strong>The Team</strong></p>",
    "schemas": {},
    "excluded_senders": ["newsletter@partner.de", "@noreply.example.com"],
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456"
  }
]
```

</details>

---

### `deleteSetting`

Deletes a setting by its ID and type.

`DELETE /v1/email-settings`

```ts
const { data } = await client.deleteSetting(
  null,
  {
    type: 'signature',
    id: 'a10bd0ff-4391-4cfc-88ee-b19d718a9bf7'
  },
)
```

---

### `updateSetting`

Updates an existing setting identified by its ID.

`POST /v1/email-settings/{id}`

```ts
const { data } = await client.updateSetting(
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
  },
  {
    id: 'a10bd0ff-4391-4cfc-88ee-b19d718a9bf7',
    name: 'Default Signature',
    org_id: 'org-123',
    type: 'signature',
    value: 'Best regards, The Team',
    html: '<p>Best regards,<br/><strong>The Team</strong></p>',
    schemas: {},
    excluded_senders: ['newsletter@partner.de', '@noreply.example.com'],
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-20T14:45:00Z',
    created_by: 'user-123',
    updated_by: 'user-456'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
  "name": "Default Signature",
  "org_id": "org-123",
  "type": "signature",
  "value": "Best regards, The Team",
  "html": "<p>Best regards,<br/><strong>The Team</strong></p>",
  "schemas": {},
  "excluded_senders": ["newsletter@partner.de", "@noreply.example.com"],
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-20T14:45:00Z",
  "created_by": "user-123",
  "updated_by": "user-456"
}
```

</details>

---

### `addDomain`

Adds a custom email domain to the organization.

`POST /v1/email-settings/domain`

```ts
const { data } = await client.addDomain(
  null,
  {
    domain: 'mail.yourcompany.com'
  },
)
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "name": "Default Signature",
    "org_id": "org-123",
    "type": "signature",
    "value": "Best regards, The Team",
    "html": "<p>Best regards,<br/><strong>The Team</strong></p>",
    "schemas": {},
    "excluded_senders": ["newsletter@partner.de", "@noreply.example.com"],
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456"
  }
]
```

</details>

---

### `deleteDomain`

Removes a custom email domain from the organization.

`DELETE /v1/email-settings/domain`

```ts
const { data } = await client.deleteDomain(
  null,
  {
    domain: 'mail.yourcompany.com'
  },
)
```

---

### `getDomains`

Retrieves all custom email domains for the organization.

`GET /v1/email-settings/domain`

```ts
const { data } = await client.getDomains()
```

<details>
<summary>Response</summary>

```json
["string"]
```

</details>

---

### `verifyNameServers`

Verifies that the domain's name server (NS) records are correctly configured.

`POST /v1/email-settings/domain/name-servers:verify`

```ts
const { data } = await client.verifyNameServers(
  null,
  {
    domain: 'mail.yourcompany.com'
  },
)
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "name": "Default Signature",
    "org_id": "org-123",
    "type": "signature",
    "value": "Best regards, The Team",
    "html": "<p>Best regards,<br/><strong>The Team</strong></p>",
    "schemas": {},
    "excluded_senders": ["newsletter@partner.de", "@noreply.example.com"],
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456"
  }
]
```

</details>

---

### `verifyDnsRecords`

Verifies that the domain's DNS records (MX, TXT, CNAME) are correctly configured
in the customer's DNS provider.

`POST /v1/email-settings/domain/dns-records:verify`

```ts
const { data } = await client.verifyDnsRecords(
  null,
  {
    domain: 'mail.yourcompany.com'
  },
)
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "name": "Default Signature",
    "org_id": "org-123",
    "type": "signature",
    "value": "Best regards, The Team",
    "html": "<p>Best regards,<br/><strong>The Team</strong></p>",
    "schemas": {},
    "excluded_senders": ["newsletter@partner.de", "@noreply.example.com"],
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456"
  }
]
```

</details>

---

### `verifyDomain`

Verifies ownership and configuration of a custom email domain.

`POST /v1/email-settings/domain:verify`

```ts
const { data } = await client.verifyDomain(
  null,
  {
    domain: 'mail.yourcompany.com'
  },
)
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "a10bd0ff-4391-4cfc-88ee-b19d718a9bf7",
    "name": "Default Signature",
    "org_id": "org-123",
    "type": "signature",
    "value": "Best regards, The Team",
    "html": "<p>Best regards,<br/><strong>The Team</strong></p>",
    "schemas": {},
    "excluded_senders": ["newsletter@partner.de", "@noreply.example.com"],
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-20T14:45:00Z",
    "created_by": "user-123",
    "updated_by": "user-456"
  }
]
```

</details>

---

## Schemas

### `ConnectOutlookRequest`

Feature flags selecting which Microsoft Graph scopes to request.
At least one flag must be true. Passing a superset of previously
granted features triggers incremental consent for the delta only.


```ts
type ConnectOutlookRequest = {
  mail?: boolean
  calendar?: boolean
  return_to?: string
}
```

### `MailboxSyncStatus`

```ts
type MailboxSyncStatus = {
  execution_id: string
  status: "RUNNING" | "COMPLETED" | "COMPLETED_WITH_ERRORS" | "FAILED" | "CANCELLED"
  timeframe: "5m" | "1d" | "1w" | "2w" | "1m" | "3m" | "6m" | "1y" | "2y" | "custom"
  timeframe_start?: string // date-time
  started_at: string // date-time
  completed_at?: string // date-time
  inbox?: {
    status?: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "SKIPPED"
    total_messages?: number
    processed_messages?: number
    failed_messages?: number
  }
  sent_items?: {
    status?: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "SKIPPED"
    total_messages?: number
    processed_messages?: number
    failed_messages?: number
  }
  other_folders?: {
    status?: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "SKIPPED"
    total_messages?: number
    processed_messages?: number
    failed_messages?: number
  }
}
```

### `MailboxSyncFolderProgress`

Progress of one part of a mailbox sync.

```ts
type MailboxSyncFolderProgress = {
  status?: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "SKIPPED"
  total_messages?: number
  processed_messages?: number
  failed_messages?: number
}
```

### `MailboxSyncStatuses`

```ts
type MailboxSyncStatuses = "RUNNING" | "COMPLETED" | "COMPLETED_WITH_ERRORS" | "FAILED" | "CANCELLED"
```

### `MailboxSyncFolderStatuses`

```ts
type MailboxSyncFolderStatuses = "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "SKIPPED"
```

### `MailboxSyncEstimate`

```ts
type MailboxSyncEstimate = {
  timeframe: "5m" | "1d" | "1w" | "2w" | "1m" | "3m" | "6m" | "1y" | "2y" | "custom"
  since: string // date-time
  inbox_messages: number
  sent_messages: number
  other_messages?: number
  total_messages: number
  estimated_duration_seconds: number
}
```

### `MailboxSyncTimeframePeriods`

Mailbox sync period. `custom` is a sync started with an explicit `since`.

```ts
type MailboxSyncTimeframePeriods = "5m" | "1d" | "1w" | "2w" | "1m" | "3m" | "6m" | "1y" | "2y" | "custom"
```

### `InboxBucketResponse`

Inbox bucket representing the storage container for a shared inbox.

```ts
type InboxBucketResponse = {
  id: string
  inbox_id: string
}
```

### `ProvisionEpilotEmailAddressPayload`

Request payload for provisioning an epilot-managed email address.

```ts
type ProvisionEpilotEmailAddressPayload = {
  address: string
}
```

### `SetEmailAddressPrimaryPayload`

Request payload for setting an email address as the organization's primary address.

```ts
type SetEmailAddressPrimaryPayload = {
  address: string
}
```

### `UpdateEmailAddressPayload`

Request payload for updating an email address configuration.
All fields are optional; only provided fields will be updated.


```ts
type UpdateEmailAddressPayload = {
  name?: string
  user_ids?: string[]
  group_ids?: string[]
  default_signature_id?: string
  shared_inbox_id?: string
  is_active?: boolean
}
```

### `CreateEmailAddressPayload`

Request payload for creating a new email address.

```ts
type CreateEmailAddressPayload = {
  address: string
  name?: string
  user_ids?: string[]
  group_ids?: string[]
  default_signature_id?: string
  shared_inbox_id?: string
}
```

### `EmailAddressResponse`

Email address configuration with all associated metadata.

```ts
type EmailAddressResponse = {
  id: string
  created_at: string // date-time
  updated_at?: string // date-time
  created_by?: string
  updated_by?: string
  address: string
  name?: string
  user_ids?: string[]
  group_ids?: string[]
  default_signature_id?: string
  shared_inbox_id?: string
  is_active?: boolean
  is_primary?: boolean
  is_epilot_email_address?: boolean
  provider?: "outlook" | "smtp"
}
```

### `WhatsAppError`

```ts
type WhatsAppError = {
  status: number
  error: string
  code: "WHATSAPP_CHANNEL_DISABLED" | "WHATSAPP_NOT_CONFIGURED" | "WHATSAPP_CODE_EXCHANGE_FAILED" | "WHATSAPP_SUBSCRIBE_FAILED" | "WHATSAPP_PHONE_LOOKUP_FAILED" | "WHATSAPP_SECRET_STORE_FAILED" | "WHATSAPP_NUMBER_ALREADY_CONNECTED" | "WHATSAPP_ACCOUNT_NOT_FOUND" | "WHATSAPP_NUMBER_NOT_FOUND" | "WHATSAPP_SHARED_INBOX_NOT_FOUND"
}
```

### `WhatsAppStatus`

```ts
type WhatsAppStatus = {
  connected: boolean
  accounts: Array<{
    waba_id: string
    business_name: string
    connected_by: string
    connected_at: string // date-time
    numbers: Array<{
      phone_number_id: { ... }
      display_phone_number: { ... }
      verified_name: { ... }
      quality_rating?: { ... }
      status: { ... }
      shared_inbox_id?: { ... }
    }>
  }>
}
```

### `WhatsAppNumberHealth`

What Meta says about a WhatsApp phone number at the time of the call

```ts
type WhatsAppNumberHealth = {
  phone_number_id: string
  checked_at: string // date-time
  can_send_message: "AVAILABLE" | "LIMITED" | "BLOCKED" | "UNKNOWN"
  status?: string
  quality_rating?: string
  issues: Array<{
    entity_type: string
    severity: "blocking" | "limiting"
    description: string
    solution?: string
    error_code?: number
  }>
}
```

### `OutlookDisconnectError`

Why an Outlook mailbox or connection was not disconnected. Nothing was removed.

```ts
type OutlookDisconnectError = {
  error: "email_address_in_use" | "email_address_deletion_failed"
  message: string
  email_addresses?: string // email[]
}
```

### `ErrorResponse`

Standard error response format for all API errors.

```ts
type ErrorResponse = {
  error: string
  status: number
}
```

### `SettingMeta`

Common metadata fields for all settings and resources.

```ts
type SettingMeta = {
  id: string
  created_at: string // date-time
  updated_at?: string // date-time
  created_by?: string
  updated_by?: string
}
```

### `UpdateSharedInboxPayload`

Request payload for updating a shared inbox configuration.
All fields are optional; only provided fields will be updated.


```ts
type UpdateSharedInboxPayload = {
  color?: string
  name?: string
  assignees?: string[]
  description?: string
}
```

### `CreateSharedInboxPayload`

Request payload for creating a new shared inbox.

```ts
type CreateSharedInboxPayload = {
  id?: string
  color: string
  name: string
  assignees?: string[]
  description?: string
}
```

### `SharedInboxResponse`

Shared inbox configuration with all associated metadata.

```ts
type SharedInboxResponse = {
  id: string
  created_at: string // date-time
  updated_at?: string // date-time
  created_by?: string
  updated_by?: string
  name: string
  color: string
  assignees: string[]
  description?: string
  bucket_id: string
}
```

### `PartnerShareResourceType`

```ts
type PartnerShareResourceType = "email_address" | "shared_inbox"
```

### `SetResourcePartnerSharesPayload`

```ts
type SetResourcePartnerSharesPayload = {
  partner_org_ids: string[]
  include_addresses?: boolean
}
```

### `ResourcePartnerShares`

The partner organizations one sender address or shared inbox is shared with.

```ts
type ResourcePartnerShares = {
  resource_type: "email_address" | "shared_inbox"
  resource_id: string
  partner_org_ids: string[]
  include_addresses?: boolean
  sharing_enabled?: boolean
  shared_through?: Array<{
    shared_inbox_id: string
    partner_org_ids: string[]
  }>
}
```

### `SharedEmailAddress`

A vendor's sender address as a partner sees it. Its configuration stays with the vendor.

```ts
type SharedEmailAddress = {
  address: string
  name?: string
  shared_inbox_id?: string
  default_signature?: {
    id: string
    name?: string
    html: string
    text: string
  }
}
```

### `SharedSignature`

The vendor's default signature of a shared address, read-only for the partner. Present only when the address
has a default signature and that signature is enabled. No other vendor signature is shared.


```ts
type SharedSignature = {
  id: string
  name?: string
  html: string
  text: string
}
```

### `SharedInboxSummary`

A vendor's shared inbox as a partner sees it. Assignees stay with the vendor.

```ts
type SharedInboxSummary = {
  id: string
  name: string
  color: string
  description?: string
  bucket_ids: string[]
}
```

### `SharedWithMeVendor`

What one vendor organization shares with the caller's organization.

```ts
type SharedWithMeVendor = {
  vendor_org_id: string
  email_addresses: Array<{
    address: string
    name?: string
    shared_inbox_id?: string
    default_signature?: {
      id: { ... }
      name?: { ... }
      html: { ... }
      text: { ... }
    }
  }>
  shared_inboxes: Array<{
    id: string
    name: string
    color: string
    description?: string
    bucket_ids: string[]
  }>
}
```

### `SettingsResponse`

```ts
type SettingsResponse = Array<{
  id?: string
  name?: string
  org_id?: string
  type: "signature" | "email_domain" | "email_address" | "whitelist_email_address" | "restrict_duplicates_within" | "allowed_recipient_domains" | "auto_link_identifier_attributes" | "default_header_partial" | "default_footer_partial"
  value?: string
  html?: string
  schemas?: Record<string, Array<{
    name: string
    labels?: string[]
  }>>
  excluded_senders?: string[]
  created_at?: string
  updated_at?: string
  created_by?: string
  updated_by?: string
}> | {
  id?: string
  name?: string
  org_id?: string
  type: "signature" | "email_domain" | "email_address" | "whitelist_email_address" | "restrict_duplicates_within" | "allowed_recipient_domains" | "auto_link_identifier_attributes" | "default_header_partial" | "default_footer_partial"
  value?: string
  html?: string
  schemas?: Record<string, Array<{
    name: string
    labels?: string[]
  }>>
  excluded_senders?: string[]
  created_at?: string
  updated_at?: string
  created_by?: string
  updated_by?: string
}
```

### `OutlookMailboxSyncOptions`

Per-mailbox options for what happens in epilot when a mail is deleted in Outlook.


```ts
type OutlookMailboxSyncOptions = {
  deletion_policy: "mirror" | "mirror_recent" | "keep"
  recent_window_days?: number
}
```

### `ConnectedOutlookEmail`

Mapping between an Outlook email and its Outlook Connection.
This tracks which provider/tenant provisions each Outlook email.


```ts
type ConnectedOutlookEmail = {
  outlook_email: string // email
  tenant_id?: string
  provider?: "outlook"
  connected_at?: string // date-time
  connected_by_user_id?: string
  mailbox_unavailable_since?: string // date-time
  sync_options?: {
    deletion_policy: "mirror" | "mirror_recent" | "keep"
    recent_window_days?: number
  }
  sync_folders?: Array<{
    id: string
    display_name: string
    status?: "active" | "pending" | "error" | "not_found"
  }>
}
```

### `OutlookSyncFolderIds`

Ids of the additional mail folders to sync next to Inbox and Sent Items, as returned by
`listOutlookMailboxFolders`. At most 200 folders; duplicates are ignored.


```ts
type OutlookSyncFolderIds = string[]
```

### `OutlookMailFolder`

A mail folder of an Outlook mailbox, as listed from Microsoft Graph.

```ts
type OutlookMailFolder = {
  id: string
  display_name: string
  parent_folder_id?: string
  path?: string
  total_item_count?: number
  child_folder_count?: number
  well_known_name?: "inbox" | "sentitems"
  selectable?: boolean
}
```

### `OutlookSyncFolder`

An additional mail folder selected for sync on a connected Outlook mailbox.

```ts
type OutlookSyncFolder = {
  id: string
  display_name: string
  status?: "active" | "pending" | "error" | "not_found"
}
```

### `OutlookConnectionError`

```ts
type OutlookConnectionError = {
  error: string
  error_description?: string
  admin_consent_url?: string // uri
}
```

### `CalendarAdminConsentStatus`

```ts
type CalendarAdminConsentStatus = {
  admin_consented: boolean
  admin_consent_url?: string // uri
}
```

### `MyCalendarConnectionResponse`

Per-user calendar connection metadata, or null when the caller has
not connected their personal calendar yet.


```ts
type MyCalendarConnectionResponse = {
  connection?: {
    user_id: string
    tenant_id: string
    status: "connected" | "expired"
    scopes?: string[]
    connected_by_display_name?: string
    connected_by_email?: string // email
    connected_at?: string // date-time
    updated_at?: string // date-time
    expires_at?: string // date-time
  }
}
```

### `CalendarConnectionInfo`

```ts
type CalendarConnectionInfo = {
  user_id: string
  tenant_id: string
  status: "connected" | "expired"
  scopes?: string[]
  connected_by_display_name?: string
  connected_by_email?: string // email
  connected_at?: string // date-time
  updated_at?: string // date-time
  expires_at?: string // date-time
}
```

### `OutlookConnectionStatus`

```ts
type OutlookConnectionStatus = {
  status: "connected" | "expired" | "pending_auth" | "not_connected"
  action: "connect" | "authorize" | "reconnect" | "none"
  action_reason?: "expired" | "permission_update"
  connected_by_display_name?: string
  connected_by_email?: string // email
  connected_by_user_id?: string
  connected_at?: string // date-time
  updated_at?: string // date-time
  tenant_id: string
  scopes?: string[]
  expires_at?: string // date-time
  is_token_valid?: boolean
}
```

### `SmtpConnection`

```ts
type SmtpConnection = {
  connection_id: string
  smtp_host: string
  smtp_port: string
  smtp_secure: "tls" | "starttls"
  smtp_username: string
  smtp_password?: string
  connected_by_display_name?: string
  connected_by_email?: string // email
  connected_by_user_id?: string
  connected_at?: string // date-time
  updated_at?: string // date-time
  last_tested_at?: string // date-time
  last_test_status?: "ok" | "auth_failed" | "tls_failed" | "host_unreachable" | "timeout" | "secret_missing" | "unknown"
  last_test_error?: string
}
```

### `CreateSmtpConnectionRequest`

```ts
type CreateSmtpConnectionRequest = {
  smtp_host: string
  smtp_port: string | number
  smtp_secure: "tls" | "starttls"
  smtp_username: string
  smtp_password: string
}
```

### `UpdateSmtpConnectionRequest`

Partial update; omitted fields keep their existing values.

```ts
type UpdateSmtpConnectionRequest = {
  smtp_host?: string
  smtp_port?: string | number
  smtp_secure?: "tls" | "starttls"
  smtp_username?: string
  smtp_password?: string
}
```

### `SmtpSender`

An address allowed to send through a custom SMTP connection. Mirrors an Outlook
mailbox: the address, its display name and its assignees live on the shared
email-address record, while this row binds it to a set of SMTP credentials.


```ts
type SmtpSender = {
  email: string // email
  connection_id: string
  reply_to_email?: string
  connected_at?: string // date-time
  connected_by_user_id?: string
}
```

### `ConnectSmtpSenderRequest`

```ts
type ConnectSmtpSenderRequest = {
  email: string // email
  connection_id: string
  name?: string
  reply_to_email?: string
  shared_inbox_id?: string
  user_ids?: string[]
  group_ids?: string[]
  default_signature_id?: string
}
```

### `SmtpTestResult`

```ts
type SmtpTestResult = {
  status: "ok" | "auth_failed" | "tls_failed" | "host_unreachable" | "timeout" | "secret_missing" | "unknown"
  error?: string
  tested_at: string // date-time
}
```

### `SignatureSetting`

Setting that allows to add a signature.

```ts
type SignatureSetting = "signature"
```

### `EmailDomainSetting`

Setting that allows to add a custom domain. For e.g; doe.com

```ts
type EmailDomainSetting = "email_domain"
```

### `EmailAddressSetting`

Setting that allows to add an email address on the custom domain. For e.g; john@doe.com

```ts
type EmailAddressSetting = "email_address"
```

### `WhitelistEmailAddressSetting`

- Setting that specifies a list of addresses exempt from being flagged as duplicate emails.
- An email will be flagged as a duplicate if it has the same content and is sent to the same recipient within the time frame specified in the RestrictDuplicatesWithinSetting.


```ts
type WhitelistEmailAddressSetting = "whitelist_email_address"
```

### `RestrictDuplicatesWithinSetting`

- Restrict duplicates within:
  * 10s
  * 5m
  * 1d
  * 5000 // It converts to 5 seconds.When expressed as a numerical value, it will be interpreted as being in milliseconds.
- Defaults to 3 minutes
- Negative values will be treated same as positive values
- If not set, defaults to 3 min
- If set as

```ts
type RestrictDuplicatesWithinSetting = "restrict_duplicates_within"
```

### `AllowedRecipientDomainsSetting`

- Extra recipient domain allowed for outbound email from a sandbox organization.
- Sandbox orgs (organization_use) with the sandbox recipient allowlist enabled may only
  send unattended emails (workflow/automation/bulk/system) to epilot domains, the
  verified sending domains of the org and its par

```ts
type AllowedRecipientDomainsSetting = "allowed_recipient_domains"
```

### `AutoLinkIdentifierAttributesSetting`

- Extra attributes, per entity schema, that inbound email auto-linking treats as identifiers,
  on top of the built-in ones (e.g. `contract_number`).
- Stored in `schemas`: entity schema slug → attributes of that schema.
- Only one value per organization: posting again replaces it, and listing retur

```ts
type AutoLinkIdentifierAttributesSetting = "auto_link_identifier_attributes"
```

### `DefaultHeaderPartialSetting`

- The partial (an email template of type partial) new email templates start with as their header.
- Stored in `value`: the partial's id.
- Only one value per organization: posting again replaces it, and listing returns a single object.


```ts
type DefaultHeaderPartialSetting = "default_header_partial"
```

### `DefaultFooterPartialSetting`

- The partial (an email template of type partial) new email templates start with as their footer.
- Stored in `value`: the partial's id.
- Only one value per organization: posting again replaces it, and listing returns a single object.


```ts
type DefaultFooterPartialSetting = "default_footer_partial"
```

### `AutoLinkIdentifierAttribute`

```ts
type AutoLinkIdentifierAttribute = {
  name: string
  labels?: string[]
}
```

### `SettingType`

```ts
type SettingType = "signature" | "email_domain" | "email_address" | "whitelist_email_address" | "restrict_duplicates_within" | "allowed_recipient_domains" | "auto_link_identifier_attributes" | "default_header_partial" | "default_footer_partial"
```

### `Setting`

Generic setting object used for various email configuration types.
The applicable fields depend on the setting type:
- **signature**: Uses `name`, `value` (plain text), and `html` (rich text)
- **email_domain**: Uses `value` (domain name)
- **whitelist_email_address**: Uses `value` (email address)
-

```ts
type Setting = {
  id?: string
  name?: string
  org_id?: string
  type: "signature" | "email_domain" | "email_address" | "whitelist_email_address" | "restrict_duplicates_within" | "allowed_recipient_domains" | "auto_link_identifier_attributes" | "default_header_partial" | "default_footer_partial"
  value?: string
  html?: string
  schemas?: Record<string, Array<{
    name: string
    labels?: string[]
  }>>
  excluded_senders?: string[]
  created_at?: string
  updated_at?: string
  created_by?: string
  updated_by?: string
}
```

### `Domain`

Custom email domain configuration.

```ts
type Domain = {
  domain?: string
}
```
