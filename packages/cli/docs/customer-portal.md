# Portal API

- **Base URL:** `https://customer-portal-api.sls.epilot.io`
- **API Docs:** [https://docs.epilot.io/api/customer-portal](https://docs.epilot.io/api/customer-portal)

Backend for epilot portals - End Customer Portal & Installer Portal

## Quick Start

```bash
# List available operations
epilot customer-portal

# Call an operation
epilot customer-portal upsertPortal -p origin=example
```

## Common Flags

| Flag | Description |
| ---- | ----------- |
| `-p key=value` | Set a named parameter |
| `-d '{...}'` | Request body JSON |
| `-H 'Key: Value'` | Custom header |
| `-t, --token <token>` | Bearer token for authentication |
| `--profile <name>` | Use a named profile |
| `-s, --server <url>` | Override server base URL |
| `-i, --include` | Include response headers in output |
| `--json` | Output raw JSON (no formatting) |
| `-v, --verbose` | Verbose output (show request details) |
| `--jsonata <expr>` | JSONata expression to transform response |
| `--definition <file>` | Override OpenAPI spec file/URL |
| `--guided` | Prompt for all parameters interactively |
| `--no-interactive` | Disable interactive prompts |

## Operations

**Public**
- [`createUserV3`](#createuserv3) — Registers a portal user.
- [`getPortalConfigByDomain`](#getportalconfigbydomain) — Retrieves the portal configuration by domain.
- [`getPublicPortalExtensionDetailsV3`](#getpublicportalextensiondetailsv3) — Get public extension details shown to end customers and configuring users.
- [`getPublicPortalConfigV3`](#getpublicportalconfigv3) — Retrieves the public portal configuration.
- [`getPublicPortalWidgetsV3`](#getpublicportalwidgetsv3) — Retrieves the public widgets of a portal.
- [`getSchemasByDomain`](#getschemasbydomain) — Retrieves schemas by domain. Only schemas and attributes used on public pages are returned.
- [`getPublicSchemasV3`](#getpublicschemasv3) — Retrieves schemas by portal. Only schemas and attributes used on public pages are returned.
- [`getOrganizationSettingsByDomain`](#getorganizationsettingsbydomain) — Retrieves organization settings by domain. Only public organization settings are returned.
- [`checkContactExistsV3`](#checkcontactexistsv3) — True if contact with given identifiers exists.
- [`identifyContact`](#identifycontact) — Identify a contact by the surface's identifiers and, on a match, issue a short-lived
- [`checkAccountExists`](#checkaccountexists) — True if account with given identifiers exists.
- [`confirmUser`](#confirmuser) — Confirm a portal user
- [`confirmUserWithUserId`](#confirmuserwithuserid) — Confirm a portal user
- [`userExistsV3`](#userexistsv3) — Checks whether a user exists in the portal.
- [`getPublicSSOProviderV3`](#getpublicssoproviderv3) — Returns the public configuration of a single SSO identity provider with env var
- [`ssoRedirect`](#ssoredirect) — Handles the redirect from the external SSO provider. Validates the authorization `code` and `state` received from the pr
- [`ssoCallback`](#ssocallback) — Handles the callback from the external SSO provider, validates the authorization `code`
- [`getPublicPages`](#getpublicpages) — Fetch all public portal pages
- [`getUserEntryPoint`](#getuserentrypoint) — Get the entry point for the user
- [`completeTemporaryPassword`](#completetemporarypassword) — Replaces a portal user's temporary password with the password they chose.
- [`resendTemporaryPasswordLink`](#resendtemporarypasswordlink) — Sends a fresh set-password link to a portal user whose link has expired. A new link is only sent when the temporary pass
- [`deRegisterMLoginUser`](#deregistermloginuser) — Deregisters a user from the M Login client
- [`notifyMLoginInterestChange`](#notifymlogininterestchange) — Notifies the interest change of a user in the M Login client

**ECP**
- [`validateToken`](#validatetoken) — Validates Portal Token is valid. Pass the token via Authorization Header.
- [`revokeToken`](#revoketoken) — Revokes all of the access tokens for the given Refresh Token.
- [`createExport`](#createexport) — Request an asynchronous CSV or XLSX export of the portal user's entities for one schema. Columns come from the request R
- [`getExport`](#getexport) — Get the status of an export job, including the download URL once ready.
- [`getConsumption`](#getconsumption) — Get energy consumption data between a given time period.
- [`prepareVisualizationExport`](#preparevisualizationexport) — Asks an installed App to prepare a downloadable export of a visualization (consumption chart, dynamic tariff chart, etc.
- [`getVisualizationMetadata`](#getvisualizationmetadata) — Returns runtime metadata describing how a visualization (consumption / price / cost chart) should be rendered for a give
- [`getCosts`](#getcosts) — Get energy cost data between a given time period.
- [`getPrices`](#getprices) — Get energy prices data between a given time period.
- [`getResolvedSeamlessLink`](#getresolvedseamlesslink) — Retrieves a resolved seamless portal link.
- [`getSchemas`](#getschemas) — Retrieves the schemas. Only schemas usable in the private part of the portal are returned.
- [`getContact`](#getcontact) — Retrieves the contact of the logged in user.
- [`getPortalCopilotAccess`](#getportalcopilotaccess) — Whether the signed-in portal user may use the portal chat. False when the chat is off for the portal, when the user does
- [`getPortalUser`](#getportaluser) — Get the portal user details. For a portal with portal roles, also the user's roles and
- [`deletePortalUser`](#deleteportaluser) — Delete the portal user
- [`updatePortalUserEmail`](#updateportaluseremail) — Update portal user email
- [`changePortalUserPassword`](#changeportaluserpassword) — Hand over a password change to the third-party system configured via the `changePassword` portal extension hook.
- [`getPortalUserNotificationPreferences`](#getportalusernotificationpreferences) — Returns the notification preferences of the authenticated portal user. Notifications follow an opt-out model: a preferen
- [`updatePortalUserNotificationPreferences`](#updateportalusernotificationpreferences) — Partially updates the notification preferences of the authenticated portal user. Only the channels present in the reques
- [`listPortalUserPasskeys`](#listportaluserpasskeys) — Lists the passkeys the logged-in portal user has added.
- [`addPortalUserPasskey`](#addportaluserpasskey) — Stores a new passkey for the logged-in portal user.
- [`createPortalUserPasskeyRegistrationOptions`](#createportaluserpasskeyregistrationoptions) — Returns WebAuthn options for `navigator.credentials.create()` to add a passkey for the logged-in portal user.
- [`sendPortalUserPasskeyVerificationCode`](#sendportaluserpasskeyverificationcode) — Emails the logged-in portal user a 6-digit code needed to add a passkey (`createPortalUserPasskeyRegistrationOptions`).
- [`renamePortalUserPasskey`](#renameportaluserpasskey) — Renames one of the logged-in portal user's passkeys. An empty name removes the label.
- [`deletePortalUserPasskey`](#deleteportaluserpasskey) — Removes one of the logged-in portal user's passkeys. Works even when passkeys are turned off for the portal.
- [`postOrderAcceptance`](#postorderacceptance) — Accept/decline an offer by id
- [`getContractWithTemplates`](#getcontractwithtemplates) — Resolve Handlebars templates against a contract's related meters and return the contract with templates_output populated
- [`addContractByIdentifiers`](#addcontractbyidentifiers) — Self-assign contract(s) by pre-configured identifiers.
- [`validateCadenceEntityEditRules`](#validatecadenceentityeditrules) — Validate if cadence rule is valid for an entity
- [`searchPaymentRelationsInEntities`](#searchpaymentrelationsinentities) — Search for entities that have the payment relation with the given payment id
- [`createCustomEntityActivity`](#createcustomentityactivity) — Create a custom activity that can be displayed in activity feed of an entity.
- [`saveEntityFile`](#saveentityfile) — Add files to an entity
- [`getFilePreview`](#getfilepreview) — resolves an in-portal preview for a file. Returns a Content-Disposition: inline URL for directly-previewable files (PDF,
- [`trackFileDownloaded`](#trackfiledownloaded) — Track that user has downloaded a file
- [`getBillingEvents`](#getbillingevents) — Fetch billing events for a portal user
- [`triggerEntityAccessEventV3`](#triggerentityaccesseventv3) — Trigger entity access event for a portal user.
- [`getPortalUserEntity`](#getportaluserentity) — Get a single entity for a portal user
- [`searchPortalUserEntities`](#searchportaluserentities) — Search all entities of a portal user
- [`getAutomationContext`](#getautomationcontext) — Retrieves the automation context.
- [`updateWorkflowStepAsDone`](#updateworkflowstepasdone) — Update a workflow step as done
- [`getEntityWorkflows`](#getentityworkflows) — Get all workflows associated with an entity (requires access to the entity)
- [`getOutstandingTasks`](#getoutstandingtasks) — Returns all outstanding workflow journey tasks for the authenticated portal user, across their opportunity, order and co
- [`getEntityPortalWorkflows`](#getentityportalworkflows) — Get all portal-relevant workflows associated with an entity (requires access to the entity),
- [`getEntityPortalWorkflowsBatch`](#getentityportalworkflowsbatch) — Batch variant of `getEntityPortalWorkflows`: returns portal-relevant workflows for
- [`uploadMeterReadingPhoto`](#uploadmeterreadingphoto) — Uploads a Meter Reading photo and - if enabled - gives back data extracted from the photo.
- [`createMeterReading`](#createmeterreading) — Inserts a new meter reading.
- [`getAllowedMeterReadingRange`](#getallowedmeterreadingrange) — Get allowed reading range for all counters of a meter from the configured
- [`getMeterReadings`](#getmeterreadings) — Fetches meter readings for a counter and optionally resolves Handlebars
- [`getMeter`](#getmeter) — Retrieves a meter of the portal user, with its journey actions and related entities.
- [`getMeterCounters`](#getmetercounters) — Retrieves the counters of a meter of the portal user.
- [`createMeterReadings`](#createmeterreadings) — Inserts readings for several counters of a meter of the portal user at once, one reading per
- [`getAllowedMeterReading`](#getallowedmeterreading) — Returns the allowed min/max reading per counter of the meter, derived from its reading history.
- [`getMeterCounter`](#getmetercounter) — Retrieves a counter of a meter of the portal user, incl. its unit and last reading.
- [`getContractMeters`](#getcontractmeters) — Retrieves the meters of a contract of the portal user.
- [`getPortalPage`](#getportalpage) — Fetch a portal page by id
- [`getPortalPages`](#getportalpages) — Fetch all portal pages
- [`getTriggeredJourney`](#gettriggeredjourney) — Returns the auto-triggered journey configured for the given trigger
- [`getPortalPageBlocks`](#getportalpageblocks) — Fetch all portal page blocks
- [`getPortalPageBlock`](#getportalpageblock) — Fetch a portal page block by id
- [`updateCampaignPortalBlockStatus`](#updatecampaignportalblockstatus) — Updates the status of a campaign portal block for multiple recipients.
- [`listPortalNotificationCategories`](#listportalnotificationcategories) — Lists the organization's notification categories in the portal shape, for the per-category notification preferences and 
- [`listPortalNotifications`](#listportalnotifications) — Lists the 360 notifications addressed to the authenticated portal user, newest first. The organization and the portal us
- [`getPortalNotificationsUnreadCount`](#getportalnotificationsunreadcount) — Returns the number of unread notifications for the authenticated portal user.
- [`markAllPortalNotificationsRead`](#markallportalnotificationsread) — Marks all notifications of the authenticated portal user as read.
- [`markPortalNotificationRead`](#markportalnotificationread) — Marks a single notification of the authenticated portal user as read.
- [`updateNotificationsStatus`](#updatenotificationsstatus) — Updates the statuses of multiple notifications at once.
- [`getPortalUserRole`](#getportaluserrole) — The signed-in portal user's roles and their grants together.
- [`listPortalRoles`](#listportalroles) — Roles the caller may give to users they invite: the portal's default role first, then each
- [`invitePartner`](#invitepartner) — Invites a partner to a portal
- [`listBusinessPartners`](#listbusinesspartners) — Lists all business partners linked to the businessaccount
- [`resendPartnerInvitation`](#resendpartnerinvitation) — Resends an invitation email to a partner
- [`revokePartner`](#revokepartner) — Revokes a partner from a portal
- [`disablePartner`](#disablepartner) — Disables a partner from a portal
- [`setPartnerRole`](#setpartnerrole) — Changes the portal roles of another user on the caller's account.
- [`enablePartner`](#enablepartner) — Enables a partner from a portal
- [`portalProxyExecute`](#portalproxyexecute) — Execute an Integration Hub managed-call use case on behalf of a portal user.

**ECP Admin**
- [`getPortalExtensionsV3`](#getportalextensionsv3) — Retrieves the installed portal extensions.
- [`getExternalLinksV3`](#getexternallinksv3) — Retrieves the portal configuration external links.
- [`getOrgPortalConfigV3`](#getorgportalconfigv3) — Retrieves the portal configuration for the organization.
- [`getAllPortalConfigs`](#getallportalconfigs) — Retrieves all portal configurations, each with its pages, email templates and grants.
- [`migrateEmailTemplateReferences`](#migrateemailtemplatereferences) — Walk every email-template config row in the caller's org and re-point any
- [`listEmailTemplateReferences`](#listemailtemplatereferences) — Read-only sibling of migrateEmailTemplateReferences. Lists every portal in
- [`getEmailTemplatesByPortalId`](#getemailtemplatesbyportalid) — Retrieves the email templates of a portal by portal ID
- [`upsertEmailTemplatesByPortalId`](#upsertemailtemplatesbyportalid) — Upserts the email templates of a portal by portal ID. A slot can only be set to an email template of the organization (o
- [`getPortalWidgetsV3`](#getportalwidgetsv3) — Retrieves the widgets of a portal by portal_id.
- [`upsertPortalWidgetV3`](#upsertportalwidgetv3) — Upsert widget for a portal by portal_id.
- [`savePortalFilesV3`](#saveportalfilesv3) — Add files to portal by portal_id
- [`replaceECPTemplateVariables`](#replaceecptemplatevariables) — Replaces the template variables of a portal
- [`extraPermissionAttributes`](#extrapermissionattributes) — Retrieves the extra permission attributes.
- [`validateCaaRecordsV3`](#validatecaarecordsv3) — Validates the CAA records of a portal
- [`getECPContact`](#getecpcontact) — Get the Contact by id
- [`getValidSecondaryAttributes`](#getvalidsecondaryattributes) — Get valid secondary attributes that are used while mapping a contact on registration
- [`resendConfirmationEmail`](#resendconfirmationemail) — Resend confirmation email
- [`fetchPortalUsersByRelatedEntity`](#fetchportalusersbyrelatedentity) — Get all users for a given entity
- [`getRecipientsToNotifyOnAutomation`](#getrecipientstonotifyonautomation) — Get recipients to notify on automation
- [`configureDistributionV3`](#configuredistributionv3) — Configure the distribution for the portal's custom domain
- [`getEntityIdentifiers`](#getentityidentifiers) — Retrieve a list of entity identifiers used for entity search by portal users.
- [`getRegistrationIdentifiers`](#getregistrationidentifiers) — Get valid attributes from entities that can be used as identifier to map contact to user on registration
- [`loginToPortalAsUser`](#logintoportalasuser) — Generate a token to log in to a portal impersonating a users.
- [`canTriggerPortalFlow`](#cantriggerportalflow) — Returns whether the user can trigger a portal flow
- [`updatePortalPage`](#updateportalpage) — Update a portal page by id. The change is stored as a revision (`Updated via API`) and published in the same call, so ev
- [`deletePortalPage`](#deleteportalpage) — Delete a portal page by id. The change is stored as a revision (`Updated via API`) and published in the same call, so ev
- [`detachPortalPage`](#detachportalpage) — Detach a blueprint-managed page from its blueprint. The page and all of its blocks become local (editable, no longer upd
- [`detachPortalPageBlock`](#detachportalpageblock) — Detach a blueprint-managed block. The block becomes the customer's and its lineage is tombstoned on the page so future s
- [`createPortalPage`](#createportalpage) — Create a new portal page. The change is stored as a revision (`Updated via API`) and published in the same call, so ever
- [`interpolatePortalPages`](#interpolateportalpages) — Interpolate template variables in portal pages without reading from the database. Accepts pages in the request body and 
- [`getDefaultPages`](#getdefaultpages) — Fetch all default portal pages
- [`createPortalPageBlock`](#createportalpageblock) — Create a new portal page block. The change is stored as a revision (`Updated via API`) and published in the same call, s
- [`updatePortalPageBlock`](#updateportalpageblock) — Update a portal page block by id. The change is stored as a revision (`Updated via API`) and published in the same call,
- [`deletePortalPageBlock`](#deleteportalpageblock) — Delete a portal page block by id. The change is stored as a revision (`Updated via API`) and published in the same call,
- [`createPortalConfig`](#createportalconfig) — Creates a new portal configuration. Only `name` and `origin` are required; keys left out
- [`getPortalConfigV3`](#getportalconfigv3) — Retrieves a specific portal configuration by ID.
- [`putPortalConfig`](#putportalconfig) — Updates a specific portal configuration by ID. The change is stored as a revision (`Updated via API`) and published in t
- [`deletePortalConfig`](#deleteportalconfig) — Deletes a specific portal configuration by ID, together with everything the portal owns:
- [`listPortalRevisions`](#listportalrevisions) — Lists a portal's revision history, newest first. Metadata only — no config blob, no page bodies. `is_published` says whe
- [`createPortalRevision`](#createportalrevision) — Creates a new revision — a complete, immutable snapshot of the portal's configuration, pages and email templates. Nothin
- [`getPortalRevision`](#getportalrevision) — Returns the full content of one revision: the snapshotted config, its pages (in the live `Page` shape), email templates 
- [`updatePortalRevision`](#updateportalrevision) — Renames a revision without publishing it. Any revision can be renamed, published or not. Only the revision's `name` chan
- [`createPortalRevisionPreview`](#createportalrevisionpreview) — Mints a short-lived preview token for one revision and returns a link that opens the revision inside the real end-custom
- [`publishPortalRevision`](#publishportalrevision) — Makes one revision the portal's live configuration, atomically: either everything below takes effect or nothing does. Pu
- [`validatePortalConfig`](#validateportalconfig) — Dry run: reports what would leave the portal broken (`error`) or degraded (`warning`). Writes nothing, although it is a 
- [`listAllPortalConfigs`](#listallportalconfigs) — Retrieves all portal configurations, each with its pages, email templates and grants.
- [`listPortalConfigSummaries`](#listportalconfigsummaries) — Lists the portals of the organization as lightweight summaries: the identifying,
- [`swapPortalConfig`](#swapportalconfig) — Swaps the portal configuration of two portals. Without `mode` both portals exchange pages and experience config live, as
- [`clonePortalConfig`](#cloneportalconfig) — Creates a new portal by cloning configuration and pages from an existing portal. The new portal gets its own domain, use
- [`verifyDns`](#verifydns) — Manually triggers DNS verification for a portal's domain setup. Runs the same verification logic as the scheduled proces
- [`getMobileConfig`](#getmobileconfig) — Returns the portal's mobile app configuration. By default the response is build-ready (resolved): base info (display_nam
- [`putMobileConfig`](#putmobileconfig) — Merges the provided fields into the portal's mobile app configuration
- [`getGeneratedBlockAttributeUsages`](#getgeneratedblockattributeusages) — The attributes of one entity schema that the approved versions of the organization's generated blocks read, each with th

**Balance**
- [`getCustomerBalance`](#getcustomerbalance) — Get total balance across all contracts and orders of a customer entity.

**Billing Accounts**
- [`getBillingAccount`](#getbillingaccount) — Get a billing account by id.

**Login**
- [`ssoLoginV3`](#ssologinv3) — Initiate login using external SSO identity.

### `createUserV3`

Registers a portal user.

`POST /v3/portal/public/user`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | No | Portal ID (required if domain is not provided) |
| `domain` | query | string | No | Portal domain for identification (alternative to portal_id) |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal createUserV3
```

With request body:

```bash
epilot customer-portal createUserV3 \
  -d '{
  "email": "testemail921@yopmail.com",
  "first_name": "John",
  "last_name": "Doe",
  "contactId": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "invitation_token": "string",
  "orgId": 728,
  "password": "124n$aAJs*d41h4",
  "contactIdentifiers": {},
  "registration_identifiers": {
    "contact": {
      "email": "john.doe@example.com"
    },
    "contract": {
      "contract_number": "123456"
    }
  },
  "contact_identifiers_for_account": {
    "first_name": "John",
    "last_name": "Doe"
  },
  "additional_contact_attributes": {
    "first_name": "John",
    "last_name": "Doe"
  },
  "account_id": "string"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createUserV3
```

With JSONata filter:

```bash
epilot customer-portal createUserV3 --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "User created successfully"
}
```

</details>

---

### `validateToken`

Validates Portal Token is valid. Pass the token via Authorization Header.

`POST /v2/portal/token/validate`

**Sample Call**

```bash
epilot customer-portal validateToken
```

With JSONata filter:

```bash
epilot customer-portal validateToken --jsonata '$'
```

---

### `revokeToken`

Revokes all of the access tokens for the given Refresh Token.

`POST /v2/portal/token/revoke`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal revokeToken
```

With request body:

```bash
epilot customer-portal revokeToken \
  -d '{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal revokeToken
```

With JSONata filter:

```bash
epilot customer-portal revokeToken --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Token revoked successfully"
}
```

</details>

---

### `getPortalConfigByDomain`

Retrieves the portal configuration by domain.

`GET /v2/portal/public/config`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `domain` | query | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal getPortalConfigByDomain \
  -p domain=example.com
```

With JSONata filter:

```bash
epilot customer-portal getPortalConfigByDomain -p domain=example.com --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-12345.ecp.epilot.cloud",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "registration_target_group": {
    "visible_for_targets": ["string"],
    "visible_for_operator": "and",
    "hidden_for_targets": ["string"],
    "hidden_for_operator": "and"
  },
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "pages": {},
  "global_blocks": {},
  "notification_triggers": [
    {
      "trigger_type": "entity_added",
      "entity_schema": "opportunity",
      "enabled": true,
      "template_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "target_ids": ["string"]
    }
  ],
  "engagement_center_enabled": true,
  "engagement_center_task_templates": {
    "title": "{{task.name}}",
    "subtitle": "{{workflow.name}} · {{entity._title}}"
  },
  "engagement_center_title": {
    "de": "Mein Postfach",
    "en": "My inbox"
  },
  "id": 12345,
  "organization_id": 12345,
  "_manifest": ["string"],
  "_lineage_id": "string",
  "detached_lineage_ids": ["string"],
  "held_back": [
    {
      "page_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "block_id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "reason": "BLUEPRINT_MANAGED"
    }
  ],
  "org_settings": {
    "canary": {
      "enabled": true
    },
    "notracking": {
      "enabled": true
    }
  },
  "feature_flags": {},
  "registration_validation_rules": {},
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ],
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "oidc_config": {},
      "mobile_oidc_config": {},
      "debug_mode": false
    }
  ],
  "preview_revision": {
    "revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
    "name": "string",
    "created_at": "1970-01-01T00:00:00.000Z"
  }
}
```

</details>

---

### `createExport`

Request an asynchronous CSV or XLSX export of the portal user's entities for one schema. Columns come from the request R

`POST /v1/portal/exports`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal createExport
```

With request body:

```bash
epilot customer-portal createExport \
  -d '{
  "schema": "string",
  "search": {
    "q": "string",
    "q_fields": ["string"],
    "filters": [
      {}
    ],
    "filters_context": [
      {}
    ],
    "targets": ["string"],
    "match_any_targets": ["string"],
    "sort": {}
  },
  "columns": [
    {
      "key": "vertragsnummer",
      "header": {
        "de": "Vertragsnummer",
        "en": "Contract number"
      },
      "source": {
        "path": ["customer"],
        "attribute": "customer_number",
        "address_field": "full"
      },
      "template": "{{contract.customer.last_name}}",
      "address_field": "full",
      "formatter": "text",
      "enum_labels": {}
    }
  ],
  "expand_over": "string",
  "language": "de",
  "format": "csv"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createExport
```

With JSONata filter:

```bash
epilot customer-portal createExport --jsonata '$'
```

---

### `getExport`

Get the status of an export job, including the download URL once ready.

`GET /v1/portal/exports/{jobId}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `jobId` | path | string | Yes | The export job id returned by createExport. |

**Sample Call**

```bash
epilot customer-portal getExport \
  -p jobId=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal getExport 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getExport -p jobId=123e4567-e89b-12d3-a456-426614174000 --jsonata 'jobId'
```

<details>
<summary>Sample Response</summary>

```json
{
  "jobId": "string",
  "status": "queued",
  "format": "csv",
  "downloadUrl": "string",
  "error": "string"
}
```

</details>

---

### `getPortalExtensionsV3`

Retrieves the installed portal extensions.

`GET /v3/portal/extensions`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes | Portal ID |

**Sample Call**

```bash
epilot customer-portal getPortalExtensionsV3 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With JSONata filter:

```bash
epilot customer-portal getPortalExtensionsV3 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
[
  {
    "id": "string",
    "app_id": "string",
    "app_name": "string",
    "name": {
      "en": "string"
    },
    "description": {
      "en": "string"
    },
    "version": "string",
    "options": [
      {}
    ],
    "links": [
      {}
    ],
    "hooks": [
      {}
    ]
  }
]
```

</details>

---

### `getPublicPortalExtensionDetailsV3`

Get public extension details shown to end customers and configuring users.

`GET /v3/portal/public/extensions`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `org_id` | query | string | No | Organization ID (required if domain is not provided) |
| `portal_id` | query | string | No | Portal ID (required if domain is not provided) |
| `domain` | query | string | No | Portal domain for identification (alternative to org_id + portal_id) |

**Sample Call**

```bash
epilot customer-portal getPublicPortalExtensionDetailsV3
```

With JSONata filter:

```bash
epilot customer-portal getPublicPortalExtensionDetailsV3 --jsonata 'consumptionDataRetrieval'
```

<details>
<summary>Sample Response</summary>

```json
{
  "consumptionDataRetrieval": [
    {
      "app": {},
      "extension": {},
      "hook": {}
    }
  ],
  "dataExport": [
    {
      "app": {},
      "extension": {},
      "hook": {}
    }
  ],
  "priceDataRetrieval": [
    {
      "app": {},
      "extension": {},
      "hook": {}
    }
  ],
  "costDataRetrieval": [
    {
      "app": {},
      "extension": {},
      "hook": {}
    }
  ],
  "contractIdentification": {
    "app": {
      "app_id": "string",
      "name": {}
    },
    "extension": {
      "id": "string",
      "name": {}
    },
    "hook": {
      "explanation": {}
    }
  },
  "meterReadingPlausibilityCheck": {
    "extension": {
      "id": "string",
      "name": {}
    },
    "hook": {
      "plausibility_mode": "check"
    }
  },
  "changeEmail": {
    "app": {
      "app_id": "string",
      "name": {}
    },
    "extension": {
      "id": "string",
      "name": {}
    },
    "hook": {
      "id": "string",
      "change_mode": "asynchronous",
      "require_password_confirmation": true,
      "explanation": {}
    }
  },
  "changePassword": {
    "app": {
      "app_id": "string",
      "name": {}
    },
    "extension": {
      "id": "string",
      "name": {}
    },
    "hook": {
      "id": "string",
      "require_new_password": false,
      "explanation": {}
    }
  },
  "deleteAccount": {
    "app": {
      "app_id": "string",
      "name": {}
    },
    "extension": {
      "id": "string",
      "name": {}
    },
    "hook": {
      "id": "string",
      "explanation": {}
    }
  }
}
```

</details>

---

### `getConsumption`

Get energy consumption data between a given time period.

`GET /v2/portal/consumption`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `app_id` | query | string | No | App ID for consumption data. |
| `extensionId` | query | string | Yes | Extension ID for consumption data. |
| `hookId` | query | string | No | Optional Hook ID. If omitted, the only matching hook on the extension is used; if the extension has multiple hooks of the relevant type, this becomes required. |
| `meter_id` | query | string | No | Meter ID for consumption data. Deprecated - use context_entities instead. |
| `from` | query | string (date-time) | Yes | Start date for consumption data (ISO 8601 format). |
| `to` | query | string (date-time) | Yes | End date for consumption data (ISO 8601 format). |
| `interval` | query | "PT15M" \| "PT1H" \| "P1D" \| "P1M" \| "P1Y" \| "custom" | Yes | Interval between consumption data points (e.g., PT15M for 15 minutes, PT1H for hourly). Not all intervals have to be supported. `custom` is period-based retrieval for sources that advertise it in thei |
| `context_entities` | query | object[] | No | Additional entities to include in the context for variable interpolation in the hook. |

**Sample Call**

```bash
epilot customer-portal getConsumption \
  -p extensionId=123e4567-e89b-12d3-a456-426614174000 \
  -p from=example \
  -p to=example \
  -p interval=example
```

With JSONata filter:

```bash
epilot customer-portal getConsumption -p extensionId=123e4567-e89b-12d3-a456-426614174000 -p from=example -p to=example -p interval=example --jsonata 'consumptions'
```

<details>
<summary>Sample Response</summary>

```json
{
  "consumptions": [
    {
      "timestamp": "1970-01-01T00:00:00.000Z",
      "value": 0,
      "type": "nt",
      "unit": "kWh",
      "label": {
        "en": "Billing period 1",
        "de": "Abrechnungszeitraum 1"
      },
      "period": {
        "from": "2024-01-03T00:00:00.000Z",
        "to": "2025-01-05T00:00:00.000Z"
      }
    }
  ]
}
```

</details>

---

### `prepareVisualizationExport`

Asks an installed App to prepare a downloadable export of a visualization (consumption chart, dynamic tariff chart, etc.

`POST /v2/portal/visualization:export`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal prepareVisualizationExport
```

With request body:

```bash
epilot customer-portal prepareVisualizationExport \
  -d '{
  "app_id": "string",
  "extension_id": "string",
  "hook_id": "string",
  "from": "1970-01-01T00:00:00.000Z",
  "to": "1970-01-01T00:00:00.000Z",
  "context_entities": [
    {
      "entity_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "entity_schema": "contract"
    }
  ]
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal prepareVisualizationExport
```

With JSONata filter:

```bash
epilot customer-portal prepareVisualizationExport --jsonata 'download_url'
```

<details>
<summary>Sample Response</summary>

```json
{
  "download_url": "string",
  "filename": "string",
  "content_type": "text/csv",
  "expires_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `getVisualizationMetadata`

Returns runtime metadata describing how a visualization (consumption / price / cost chart) should be rendered for a give

`GET /v2/portal/visualization/metadata`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `app_id` | query | string | Yes | App ID providing the visualizationMetadata hook. |
| `extensionId` | query | string | Yes | Extension ID providing the visualizationMetadata hook. |
| `context_entities` | query | object[] | No | Entities to include in the context for variable interpolation in the hook (typically the meter and any other entities that scope the visualization). |

**Sample Call**

```bash
epilot customer-portal getVisualizationMetadata \
  -p app_id=123e4567-e89b-12d3-a456-426614174000 \
  -p extensionId=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getVisualizationMetadata -p app_id=123e4567-e89b-12d3-a456-426614174000 -p extensionId=123e4567-e89b-12d3-a456-426614174000 --jsonata 'type_options'
```

<details>
<summary>Sample Response</summary>

```json
{
  "type_options": [
    {
      "id": "string",
      "label": {},
      "aggregation_group": "string",
      "statistical_method": "sum",
      "unit": "string",
      "color": "primary",
      "precision": 0
    }
  ],
  "intervals": ["PT15M"],
  "data_range": {
    "from": "1970-01-01T00:00:00.000Z",
    "to": "1970-01-01T00:00:00.000Z"
  }
}
```

</details>

---

### `getCosts`

Get energy cost data between a given time period.

`GET /v2/portal/costs`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `app_id` | query | string | No | App ID for consumption data. |
| `extensionId` | query | string | Yes | Extension ID for cost data. |
| `hookId` | query | string | No | Optional Hook ID. If omitted, the only matching hook on the extension is used; if the extension has multiple hooks of the relevant type, this becomes required. |
| `meter_id` | query | string | No | Meter ID for cost data. Deprecated - use context_entities instead. |
| `from` | query | string (date-time) | Yes | Start date for cost data (ISO 8601 format). |
| `to` | query | string (date-time) | Yes | End date for cost data (ISO 8601 format). |
| `interval` | query | "PT15M" \| "PT1H" \| "P1D" \| "P1M" \| "P1Y" | Yes | Interval between cost data points (e.g., PT15M for 15 minutes, PT1H for hourly). Not all intervals have to be supported. |
| `context_entities` | query | object[] | No | Additional entities to include in the context for variable interpolation in the hook. |

**Sample Call**

```bash
epilot customer-portal getCosts \
  -p extensionId=123e4567-e89b-12d3-a456-426614174000 \
  -p from=example \
  -p to=example \
  -p interval=example
```

With JSONata filter:

```bash
epilot customer-portal getCosts -p extensionId=123e4567-e89b-12d3-a456-426614174000 -p from=example -p to=example -p interval=example --jsonata 'costs'
```

<details>
<summary>Sample Response</summary>

```json
{
  "costs": [
    {
      "timestamp": "1970-01-01T00:00:00.000Z",
      "unit_amount": 1234,
      "unit_amount_currency": "EUR",
      "unit_amount_decimal": "12.34",
      "tax_behavior": "exclusive",
      "tax_rate": 19
    }
  ]
}
```

</details>

---

### `getPrices`

Get energy prices data between a given time period.

`GET /v2/portal/prices`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `app_id` | query | string | No | App ID for consumption data. |
| `extensionId` | query | string | Yes | Extension ID for price data. |
| `hookId` | query | string | No | Optional Hook ID. If omitted, the only matching hook on the extension is used; if the extension has multiple hooks of the relevant type, this becomes required. |
| `meter_id` | query | string | No | Meter ID for price data. Deprecated - use context_entities instead. |
| `from` | query | string (date-time) | Yes | Start date for price data (ISO 8601 format). |
| `to` | query | string (date-time) | Yes | End date for price data (ISO 8601 format). |
| `interval` | query | "PT15M" \| "PT1H" \| "P1D" \| "P1M" \| "P1Y" | Yes | Interval between price data points (e.g., PT15M for 15 minutes, PT1H for hourly). Not all intervals have to be supported. |
| `context_entities` | query | object[] | No | Additional entities to include in the context for variable interpolation in the hook. |

**Sample Call**

```bash
epilot customer-portal getPrices \
  -p extensionId=123e4567-e89b-12d3-a456-426614174000 \
  -p from=example \
  -p to=example \
  -p interval=example
```

With JSONata filter:

```bash
epilot customer-portal getPrices -p extensionId=123e4567-e89b-12d3-a456-426614174000 -p from=example -p to=example -p interval=example --jsonata 'prices'
```

<details>
<summary>Sample Response</summary>

```json
{
  "prices": [
    {
      "timestamp": "1970-01-01T00:00:00.000Z",
      "unit_amount": 1234,
      "unit_amount_currency": "EUR",
      "unit_amount_decimal": "12.34",
      "components": {
        "auction_price_amount": 1000,
        "auction_price_amount_decimal": "10.00",
        "taxes_levies_amount": 50,
        "taxes_levies_amount_decimal": "0.50",
        "source_fee_amount": 50,
        "source_fee_amount_decimal": "0.50",
        "grid_fee_amount": 100,
        "grid_fee_amount_decimal": "1.00",
        "margin_amount": 34,
        "margin_amount_decimal": "0.34"
      },
      "tax_behavior": "exclusive",
      "tax_rate": 19
    }
  ]
}
```

</details>

---

### `getExternalLinksV3`

Retrieves the portal configuration external links.

`GET /v3/portal/external-links`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | No | PortalId of the portal |
| `contactId` | query | string (uuid) | No | Contact ID of the user |

**Sample Call**

```bash
epilot customer-portal getExternalLinksV3
```

With JSONata filter:

```bash
epilot customer-portal getExternalLinksV3 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
[
  {
    "id": "string",
    "label": {},
    "type": "link",
    "link": "string",
    "rules": [
      {}
    ],
    "attribute": "string",
    "entity": "string",
    "attribute_value": "string",
    "icon": {
      "name": "string",
      "color": "string",
      "size": 0
    },
    "extension_link_id": ["string"]
  }
]
```

</details>

---

### `getResolvedSeamlessLink`

Retrieves a resolved seamless portal link.

`GET /v2/portal/resolve:seamless-link`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `app_id` | query | string | No | ID of the App if the Portal Extension was installed from an App |
| `extension_id` | query | string | Yes | ID of the Portal Extension |
| `link_id` | query | string | Yes | ID of the Seamless Link |
| `context_entities` | query | object[] | No | If the request is in a context of certain entities (i.e. the user in in a context of a specific contract), links can be customized for that. Portal User and Contact entities are automatically part of  |

**Sample Call**

```bash
epilot customer-portal getResolvedSeamlessLink \
  -p extension_id=123e4567-e89b-12d3-a456-426614174000 \
  -p link_id=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getResolvedSeamlessLink -p extension_id=123e4567-e89b-12d3-a456-426614174000 -p link_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'link'
```

<details>
<summary>Sample Response</summary>

```json
{
  "link": "string"
}
```

</details>

---

### `getPublicPortalConfigV3`

Retrieves the public portal configuration.

`GET /v3/portal/public/portal/config`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `org_id` | query | string | Yes |  |
| `portal_id` | query | string | Yes | PortalId of the portal |

**Sample Call**

```bash
epilot customer-portal getPublicPortalConfigV3 \
  -p org_id=12324 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With JSONata filter:

```bash
epilot customer-portal getPublicPortalConfigV3 -p org_id=12324 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-12345.ecp.epilot.cloud",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "registration_target_group": {
    "visible_for_targets": ["string"],
    "visible_for_operator": "and",
    "hidden_for_targets": ["string"],
    "hidden_for_operator": "and"
  },
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "pages": {},
  "global_blocks": {},
  "notification_triggers": [
    {
      "trigger_type": "entity_added",
      "entity_schema": "opportunity",
      "enabled": true,
      "template_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "target_ids": ["string"]
    }
  ],
  "engagement_center_enabled": true,
  "engagement_center_task_templates": {
    "title": "{{task.name}}",
    "subtitle": "{{workflow.name}} · {{entity._title}}"
  },
  "engagement_center_title": {
    "de": "Mein Postfach",
    "en": "My inbox"
  },
  "id": 12345,
  "organization_id": 12345,
  "_manifest": ["string"],
  "_lineage_id": "string",
  "detached_lineage_ids": ["string"],
  "held_back": [
    {
      "page_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "block_id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "reason": "BLUEPRINT_MANAGED"
    }
  ],
  "org_settings": {
    "canary": {
      "enabled": true
    },
    "notracking": {
      "enabled": true
    }
  },
  "feature_flags": {},
  "registration_validation_rules": {},
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ],
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "oidc_config": {},
      "mobile_oidc_config": {},
      "debug_mode": false
    }
  ],
  "preview_revision": {
    "revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
    "name": "string",
    "created_at": "1970-01-01T00:00:00.000Z"
  }
}
```

</details>

---

### `getOrgPortalConfigV3`

Retrieves the portal configuration for the organization.

`GET /v3/portal/org/portal/config`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes | PortalId of the portal |

**Sample Call**

```bash
epilot customer-portal getOrgPortalConfigV3 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With JSONata filter:

```bash
epilot customer-portal getOrgPortalConfigV3 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-12345.ecp.epilot.cloud",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "registration_target_group": {
    "visible_for_targets": ["string"],
    "visible_for_operator": "and",
    "hidden_for_targets": ["string"],
    "hidden_for_operator": "and"
  },
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "pages": {},
  "global_blocks": {},
  "notification_triggers": [
    {
      "trigger_type": "entity_added",
      "entity_schema": "opportunity",
      "enabled": true,
      "template_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "target_ids": ["string"]
    }
  ],
  "engagement_center_enabled": true,
  "engagement_center_task_templates": {
    "title": "{{task.name}}",
    "subtitle": "{{workflow.name}} · {{entity._title}}"
  },
  "engagement_center_title": {
    "de": "Mein Postfach",
    "en": "My inbox"
  },
  "id": 12345,
  "organization_id": 12345,
  "_manifest": ["string"],
  "_lineage_id": "string",
  "detached_lineage_ids": ["string"],
  "held_back": [
    {
      "page_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "block_id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "reason": "BLUEPRINT_MANAGED"
    }
  ],
  "org_settings": {
    "canary": {
      "enabled": true
    },
    "notracking": {
      "enabled": true
    }
  },
  "feature_flags": {},
  "registration_validation_rules": {},
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ],
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "oidc_config": {},
      "mobile_oidc_config": {},
      "debug_mode": false,
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z"
    }
  ],
  "preview_revision": {
    "revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
    "name": "string",
    "created_at": "1970-01-01T00:00:00.000Z"
  },
  "certificate_details": {
    "status": "PENDING_VALIDATION",
    "failed_reason": "CAA_ERROR"
  }
}
```

</details>

---

### `getAllPortalConfigs`

Retrieves all portal configurations, each with its pages, email templates and grants.

`GET /v2/portal/configs`

**Sample Call**

```bash
epilot customer-portal getAllPortalConfigs
```

With JSONata filter:

```bash
epilot customer-portal getAllPortalConfigs --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "mobile_config": {},
      "enabled": true,
      "name": "Installer Portal",
      "domain": "abc.com",
      "is_epilot_domain": true,
      "epilot_domain": "example-portal-12345.ecp.epilot.cloud",
      "domain_settings": {},
      "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "header": {},
      "allowed_portal_entities": ["contact", "contract"],
      "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
      "self_registration_account_setting": "ALLOW_WITH_CREATION",
      "block_registration_if_portal_user_exists": true,
      "self_registration_entity": "contact",
      "registration_target_group": {},
      "user_account_self_management": false,
      "feature_settings": {},
      "accessToken": "string",
      "advanced_mfa": {},
      "auth_settings": {},
      "cognito_details": {},
      "config": "string",
      "contact_identifiers": ["email", "last_name"],
      "approval_state_attributes": {},
      "email_templates": {},
      "images": {},
      "entity_identifiers": {},
      "contract_identifiers": [],
      "self_assignment_mode": "contracts",
      "contract_selector_config": {},
      "registration_identifiers": [],
      "default_role": "default_end_customer_portal_role",
      "allowed_roles": ["b2b_admin", "b2b_viewer"],
      "record_access": {},
      "record_access_defaults": {},
      "surfaces": [],
      "contact_identifiers_for_account": [],
      "additional_contact_attributes": [],
      "triggered_journeys": [],
      "entity_edit_rules": [],
      "allowed_file_extensions": {},
      "prevent_search_engine_indexing": true,
      "meter_reading_grace_period": 0,
      "inactive_contract_cutoff_years": 0,
      "is_dummy": true,
      "is_v3_item": true,
      "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "origin": "string",
      "pages": {},
      "global_blocks": {},
      "notification_triggers": [],
      "engagement_center_enabled": true,
      "engagement_center_task_templates": {},
      "engagement_center_title": {},
      "id": 12345,
      "organization_id": 12345,
      "_manifest": ["string"],
      "_lineage_id": "string",
      "detached_lineage_ids": ["string"],
      "held_back": [],
      "org_settings": {},
      "feature_flags": {},
      "registration_validation_rules": {},
      "grants": [],
      "identity_providers": [],
      "preview_revision": {}
    }
  ]
}
```

</details>

---

### `migrateEmailTemplateReferences`

Walk every email-template config row in the caller's org and re-point any

`POST /v3/portal/email-templates:migrate-references`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal migrateEmailTemplateReferences \
  -d '{"source_template_id":"string","destination_template_id":"string"}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal migrateEmailTemplateReferences
```

With JSONata filter:

```bash
epilot customer-portal migrateEmailTemplateReferences --jsonata 'migrated_portal_count'
```

<details>
<summary>Sample Response</summary>

```json
{
  "migrated_portal_count": 2,
  "migrated_portal_ids": ["string"],
  "failed_portal_ids": ["string"]
}
```

</details>

---

### `listEmailTemplateReferences`

Read-only sibling of migrateEmailTemplateReferences. Lists every portal in

`POST /v3/portal/email-templates:list-references`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal listEmailTemplateReferences \
  -d '{"template_id":"string"}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal listEmailTemplateReferences
```

With JSONata filter:

```bash
epilot customer-portal listEmailTemplateReferences --jsonata 'portals'
```

<details>
<summary>Sample Response</summary>

```json
{
  "portals": [
    {
      "id": "string",
      "name": "string"
    }
  ]
}
```

</details>

---

### `getEmailTemplatesByPortalId`

Retrieves the email templates of a portal by portal ID

`GET /v3/portal/email-templates/{portal_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string | Yes | ID of the portal |

**Sample Call**

```bash
epilot customer-portal getEmailTemplatesByPortalId \
  -p portal_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal getEmailTemplatesByPortalId 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getEmailTemplatesByPortalId -p portal_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'confirmAccount'
```

<details>
<summary>Sample Response</summary>

```json
{
  "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
}
```

</details>

---

### `upsertEmailTemplatesByPortalId`

Upserts the email templates of a portal by portal ID. A slot can only be set to an email template of the organization (o

`POST /v3/portal/email-templates/{portal_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string | Yes | ID of the portal |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal upsertEmailTemplatesByPortalId \
  -p portal_id=123e4567-e89b-12d3-a456-426614174000
```

With request body:

```bash
epilot customer-portal upsertEmailTemplatesByPortalId \
  -p portal_id=123e4567-e89b-12d3-a456-426614174000 \
  -d '{
  "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal upsertEmailTemplatesByPortalId 123e4567-e89b-12d3-a456-426614174000
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal upsertEmailTemplatesByPortalId -p portal_id=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal upsertEmailTemplatesByPortalId -p portal_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Email Templates upserted successfully",
  "emailTemplates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  }
}
```

</details>

---

### `getPublicPortalWidgetsV3`

Retrieves the public widgets of a portal.

`GET /v3/portal/public/widgets`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `org_id` | query | string | No | Organization ID (required if domain is not provided) |
| `portal_id` | query | string | No | Portal ID (required if domain is not provided) |
| `domain` | query | string | No | Portal domain for identification (alternative to org_id + portal_id) |

**Sample Call**

```bash
epilot customer-portal getPublicPortalWidgetsV3
```

With JSONata filter:

```bash
epilot customer-portal getPublicPortalWidgetsV3 --jsonata 'portal_sk_v3'
```

<details>
<summary>Sample Response</summary>

```json
{
  "portal_sk_v3": "string",
  "is_v3_item": true,
  "widgets": [
    {
      "id": "string",
      "type": "ACTION_WIDGET",
      "listIndex": 0,
      "headline": {
        "en": "string",
        "de": "string"
      },
      "subHeadline": {
        "en": "string",
        "de": "string"
      },
      "schema": "string"
    },
    {
      "id": "string",
      "type": "ACTION_WIDGET",
      "listIndex": 0,
      "headline": {
        "en": "string",
        "de": "string"
      },
      "subHeadline": {
        "en": "string",
        "de": "string"
      },
      "content": "string"
    }
  ]
}
```

</details>

---

### `getPortalWidgetsV3`

Retrieves the widgets of a portal by portal_id.

`GET /v3/portal/widgets`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes | PortalId of the portal |
| `contract_id` | query | string (uuid) | No | Contract context for widgets |

**Sample Call**

```bash
epilot customer-portal getPortalWidgetsV3 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With JSONata filter:

```bash
epilot customer-portal getPortalWidgetsV3 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata 'portal_sk_v3'
```

<details>
<summary>Sample Response</summary>

```json
{
  "portal_sk_v3": "string",
  "is_v3_item": true,
  "widgets": [
    {
      "id": "string",
      "type": "ACTION_WIDGET",
      "listIndex": 0,
      "headline": {
        "en": "string",
        "de": "string"
      },
      "subHeadline": {
        "en": "string",
        "de": "string"
      },
      "schema": "string"
    },
    {
      "id": "string",
      "type": "ACTION_WIDGET",
      "listIndex": 0,
      "headline": {
        "en": "string",
        "de": "string"
      },
      "subHeadline": {
        "en": "string",
        "de": "string"
      },
      "content": "string"
    }
  ]
}
```

</details>

---

### `upsertPortalWidgetV3`

Upsert widget for a portal by portal_id.

`POST /v3/portal/widgets`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes | PortalId of the portal |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal upsertPortalWidgetV3 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With request body:

```bash
epilot customer-portal upsertPortalWidgetV3 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c \
  -d '{
  "portal_sk_v3": "string",
  "is_v3_item": true,
  "widgets": [
    {
      "id": "string",
      "type": "ACTION_WIDGET",
      "listIndex": 0,
      "headline": {
        "en": "string",
        "de": "string"
      },
      "subHeadline": {
        "en": "string",
        "de": "string"
      },
      "schema": "string"
    },
    {
      "id": "string",
      "type": "ACTION_WIDGET",
      "listIndex": 0,
      "headline": {
        "en": "string",
        "de": "string"
      },
      "subHeadline": {
        "en": "string",
        "de": "string"
      },
      "content": "string"
    }
  ]
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal upsertPortalWidgetV3 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With JSONata filter:

```bash
epilot customer-portal upsertPortalWidgetV3 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata 'portal_sk_v3'
```

<details>
<summary>Sample Response</summary>

```json
{
  "portal_sk_v3": "string",
  "is_v3_item": true,
  "widgets": [
    {
      "id": "string",
      "type": "ACTION_WIDGET",
      "listIndex": 0,
      "headline": {
        "en": "string",
        "de": "string"
      },
      "subHeadline": {
        "en": "string",
        "de": "string"
      },
      "schema": "string"
    },
    {
      "id": "string",
      "type": "ACTION_WIDGET",
      "listIndex": 0,
      "headline": {
        "en": "string",
        "de": "string"
      },
      "subHeadline": {
        "en": "string",
        "de": "string"
      },
      "content": "string"
    }
  ]
}
```

</details>

---

### `savePortalFilesV3`

Add files to portal by portal_id

`POST /v3/portal/portal/files`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes | PortalId of the portal |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal savePortalFilesV3 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With request body:

```bash
epilot customer-portal savePortalFilesV3 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c \
  -d '{
  "origin": "string",
  "draft": false,
  "files": [
    {
      "filename": 12345,
      "file_type": "orderRightTeaser",
      "_tags": 12345,
      "s3ref": {
        "bucket": 12345,
        "key": 12345
      }
    }
  ]
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal savePortalFilesV3 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With JSONata filter:

```bash
epilot customer-portal savePortalFilesV3 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata 'createdFiles'
```

<details>
<summary>Sample Response</summary>

```json
{
  "createdFiles": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "_schema": "file"
    }
  ]
}
```

</details>

---

### `replaceECPTemplateVariables`

Replaces the template variables of a portal

`POST /v2/portal/replace-ecp-template-variables`

**Request Body**

**Sample Call**

```bash
epilot customer-portal replaceECPTemplateVariables
```

With request body:

```bash
epilot customer-portal replaceECPTemplateVariables \
  -d '{
  "template_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "entity_context": {},
  "portal_id": "string",
  "portal_keys": ["END_CUSTOMER_PORTAL"]
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal replaceECPTemplateVariables
```

With JSONata filter:

```bash
epilot customer-portal replaceECPTemplateVariables --jsonata 'customerPortal'
```

<details>
<summary>Sample Response</summary>

```json
{
  "customerPortal": {
    "link": "https://end-customer-portal.ecp.dev.epilot.io",
    "invitationLink": "https://end-customer-portal.ecp.dev.epilot.io/register?contactId=7aa44fb8-d60e-40cc-9a3a-ba09a1ff7f51&email=john@doe.com",
    "newDocumentLink": "https://end-customer-portal.ecp.dev.epilot.io/requests/opportunities/b8fef220-abe0-4382-a704-26848f60977b",
    "entityLink": "https://end-customer-portal.ecp.dev.epilot.io/requests/opportunities/b8fef220-abe0-4382-a704-26848f60977b",
    "userEmailsOnEntity": ["john@doe.com", "mary@doe.com"]
  },
  "installerPortal": {
    "link": "https://installer-portal.ecp.dev.epilot.io",
    "invitationLink": "https://installer-portal.ecp.dev.epilot.io/register?contactId=7aa44fb8-d60e-40cc-9a3a-ba09a1ff7f51&email=john@doe.com",
    "newDocumentLink": "https://installer-portal.ecp.dev.epilot.io/requests/opportunities/b8fef220-abe0-4382-a704-26848f60977b",
    "entityLink": "https://installer-portal.ecp.dev.epilot.io/requests/opportunities/b8fef220-abe0-4382-a704-26848f60977b",
    "userEmailsOnEntity": ["peter@doe.com", "jane@doe.com"]
  },
  "portalUser": {
    "link": "https://employee-portal.ecp.dev.epilot.io",
    "invitationLink": "https://employee-portal.ecp.dev.epilot.io/register?contactId=7aa44fb8-d60e-40cc-9a3a-ba09a1ff7f51&email=john@doe.com",
    "newDocumentLink": "https://employee-portal.ecp.dev.epilot.io/requests/opportunities/b8fef220-abe0-4382-a704-26848f60977b",
    "entityLink": "https://employee-portal.ecp.dev.epilot.io/requests/opportunities/b8fef220-abe0-4382-a704-26848f60977b",
    "userEmailsOnEntity": ["peter@doe.com", "jane@doe.com"],
    "origin": "END_CUSTOMER_PORTAL",
    "pagePaths": {
      "documents": "/documents",
      "contract": "/contract/:id",
      "opportunities": "/requests/opportunities/:id"
    }
  },
  "portal": {}
}
```

</details>

---

### `getSchemas`

Retrieves the schemas. Only schemas usable in the private part of the portal are returned.

`GET /v2/portal/schemas`

**Sample Call**

```bash
epilot customer-portal getSchemas
```

With JSONata filter:

```bash
epilot customer-portal getSchemas --jsonata 'schemas'
```

<details>
<summary>Sample Response</summary>

```json
{
  "schemas": [
    {
      "slug": "contact"
    }
  ]
}
```

</details>

---

### `getSchemasByDomain`

Retrieves schemas by domain. Only schemas and attributes used on public pages are returned.

`GET /v2/portal/public/schemas`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `domain` | query | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal getSchemasByDomain \
  -p domain=ecp.dev.epilot.io
```

With JSONata filter:

```bash
epilot customer-portal getSchemasByDomain -p domain=ecp.dev.epilot.io --jsonata 'schemas'
```

<details>
<summary>Sample Response</summary>

```json
{
  "schemas": [
    {
      "slug": "contact"
    }
  ]
}
```

</details>

---

### `getPublicSchemasV3`

Retrieves schemas by portal. Only schemas and attributes used on public pages are returned.

`GET /v3/portal/public/schemas`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `org_id` | query | string | No | Organization ID (required if domain is not provided) |
| `portal_id` | query | string | No | Portal ID (required if domain is not provided) |
| `domain` | query | string | No | Portal domain for identification (alternative to org_id + portal_id) |

**Sample Call**

```bash
epilot customer-portal getPublicSchemasV3
```

With JSONata filter:

```bash
epilot customer-portal getPublicSchemasV3 --jsonata 'schemas'
```

<details>
<summary>Sample Response</summary>

```json
{
  "schemas": [
    {
      "slug": "contact"
    }
  ]
}
```

</details>

---

### `getOrganizationSettingsByDomain`

Retrieves organization settings by domain. Only public organization settings are returned.

`GET /v2/portal/public/org/settings`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `domain` | query | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal getOrganizationSettingsByDomain \
  -p domain=ecp.dev.epilot.io
```

With JSONata filter:

```bash
epilot customer-portal getOrganizationSettingsByDomain -p domain=ecp.dev.epilot.io --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "automation_entity_mapping": {
      "enabled": true
    },
    "automation_preview": {
      "enabled": true
    },
    "central_inbox_preview_setting": {
      "enabled": true
    },
    "contracts_preview_setting": {
      "enabled": true
    },
    "disable_ivy": {
      "enabled": true
    },
    "double_opt_in": {
      "enabled": true
    },
    "ecommerce_catalog_preview": {
      "enabled": true
    },
    "ecommerce_opportunities_preview": {
      "enabled": true
    },
    "ecommerce_preview": {
      "enabled": true
    },
    "end_customer_portal": {
      "enabled": true
    },
    "installer_portal": {
      "enabled": true
    },
    "entity_schema_builder": {
      "enabled": true
    },
    "logic_editor_preview": {
      "enabled": true
    },
    "new_navigation": {
      "enabled": true
    },
    "partnering": {
      "enabled": true
    },
    "product-availability": {
      "enabled": true
    },
    "sso": {
      "enabled": true
    },
    "submission_preview": {
      "enabled": true
    },
    "user_roles_preview": {
      "enabled": true
    }
  }
}
```

</details>

---

### `extraPermissionAttributes`

Retrieves the extra permission attributes.

`GET /v2/portal/extra-permission-attributes`

**Sample Call**

```bash
epilot customer-portal extraPermissionAttributes
```

With JSONata filter:

```bash
epilot customer-portal extraPermissionAttributes --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "contact": [
      {
        "name": "string",
        "label": "string",
        "group": "string"
      }
    ],
    "contract": [
      {
        "name": "string",
        "label": "string",
        "group": "string"
      }
    ],
    "order": [
      {
        "name": "string",
        "label": "string",
        "group": "string"
      }
    ],
    "opportunity": [
      {
        "name": "string",
        "label": "string",
        "group": "string"
      }
    ],
    "meter": [
      {
        "name": "string",
        "label": "string",
        "group": "string"
      }
    ],
    "meter_counter": [
      {
        "name": "string",
        "label": "string",
        "group": "string"
      }
    ]
  }
}
```

</details>

---

### `validateCaaRecordsV3`

Validates the CAA records of a portal

`POST /v3/portal/validate/caa-records`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes | PortalId of the portal |

**Sample Call**

```bash
epilot customer-portal validateCaaRecordsV3 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With JSONata filter:

```bash
epilot customer-portal validateCaaRecordsV3 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata 'retry'
```

<details>
<summary>Sample Response</summary>

```json
{
  "retry": true,
  "message": "string",
  "isDNSConfigured": true
}
```

</details>

---

### `getContact`

Retrieves the contact of the logged in user.

`GET /v2/portal/contact`

**Sample Call**

```bash
epilot customer-portal getContact
```

With JSONata filter:

```bash
epilot customer-portal getContact --jsonata 'entity._title'
```

<details>
<summary>Sample Response</summary>

```json
{
  "entity": {
    "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "_title": "Example Entity",
    "_org": "123",
    "_tags": ["example", "mock"],
    "_created_at": "2021-02-09T12:41:43.662Z",
    "_updated_at": "2021-02-09T12:41:43.662Z",
    "templates_output_highlighted": {},
    "search_snippets": [
      {}
    ],
    "_schema": "contact"
  },
  "files": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [],
      "_schema": "file"
    }
  ],
  "relations": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [],
      "templates_output": {},
      "_schema": "contact"
    }
  ],
  "journey_actions": [
    {
      "journey_id": "string",
      "action_label": {},
      "slug": "string",
      "rules": []
    }
  ],
  "consents": [
    {
      "definition_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "status": "active"
    }
  ]
}
```

</details>

---

### `getECPContact`

Get the Contact by id

`GET /v2/portal/ecp/contact`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | query | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot customer-portal getECPContact \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal getECPContact -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "_title": "Example Entity",
    "_org": "123",
    "_tags": ["example", "mock"],
    "_created_at": "2021-02-09T12:41:43.662Z",
    "_updated_at": "2021-02-09T12:41:43.662Z",
    "templates_output_highlighted": {},
    "search_snippets": [
      {
        "field": "string",
        "fragment": "string"
      }
    ],
    "_schema": "contact"
  }
}
```

</details>

---

### `checkContactExistsV3`

True if contact with given identifiers exists.

`POST /v3/portal/public/contact/exists`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | No | PortalId of the portal (required if domain is not provided) |
| `domain` | query | string | No | Portal domain for identification (alternative to portal_id) |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal checkContactExistsV3
```

With request body:

```bash
epilot customer-portal checkContactExistsV3 \
  -d '{
  "org_id": 728,
  "registration_identifiers": {
    "contact": {
      "email": "john.doe@example.com"
    },
    "contract": {
      "contract_number": "123456"
    }
  },
  "trigger_identifiers_check": true
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal checkContactExistsV3
```

With JSONata filter:

```bash
epilot customer-portal checkContactExistsV3 --jsonata 'exists'
```

<details>
<summary>Sample Response</summary>

```json
{
  "exists": true,
  "contactId": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "accountId": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "reason": "TIMEOUT"
}
```

</details>

---

### `identifyContact`

Identify a contact by the surface's identifiers and, on a match, issue a short-lived

`POST /v3/portal/public/contact/identify`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | No | PortalId of the portal (required if domain is not provided) |
| `domain` | query | string | No | Portal domain for identification (alternative to portal_id) |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal identifyContact
```

With request body:

```bash
epilot customer-portal identifyContact \
  -d '{
  "org_id": 728,
  "registration_identifiers": {
    "contact": {
      "email": "john.doe@example.com"
    },
    "contract": {
      "contract_number": "123456"
    }
  },
  "trigger_identifiers_check": true,
  "surface_id": "website-journeys"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal identifyContact
```

With JSONata filter:

```bash
epilot customer-portal identifyContact --jsonata 'contact_id'
```

<details>
<summary>Sample Response</summary>

```json
{
  "contact_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "account_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "contact_identification",
  "surface_id": "website-journeys",
  "expires_at": "2026-08-11T10:35:00.000Z",
  "allowed_operations": [],
  "has_portal_user": false,
  "portal_user_email": "john.doe@example.com",
  "reason": "TIMEOUT"
}
```

</details>

---

### `checkAccountExists`

True if account with given identifiers exists.

`POST /v3/portal/public/account/exists`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | No | PortalId of the portal (required if domain is not provided) |
| `domain` | query | string | No | Portal domain for identification (alternative to portal_id) |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal checkAccountExists
```

With request body:

```bash
epilot customer-portal checkAccountExists \
  -d '{
  "org_id": 728,
  "registration_identifiers": {
    "account": {
      "customer_number": "ACC-123456"
    },
    "contract": {
      "contract_number": "123456"
    }
  }
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal checkAccountExists
```

With JSONata filter:

```bash
epilot customer-portal checkAccountExists --jsonata 'exists'
```

<details>
<summary>Sample Response</summary>

```json
{
  "exists": true,
  "accountId": "5da0a718-c822-403d-9f5d-20d4584e0528"
}
```

</details>

---

### `getValidSecondaryAttributes`

Get valid secondary attributes that are used while mapping a contact on registration

`GET /v2/portal/contact/valid/secondary/attributes`

**Sample Call**

```bash
epilot customer-portal getValidSecondaryAttributes
```

With JSONata filter:

```bash
epilot customer-portal getValidSecondaryAttributes --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "name": "first_name",
      "type": "string"
    }
  ]
}
```

</details>

---

### `getPortalCopilotAccess`

Whether the signed-in portal user may use the portal chat. False when the chat is off for the portal, when the user does

`GET /v2/portal/copilot/access`

**Sample Call**

```bash
epilot customer-portal getPortalCopilotAccess
```

With JSONata filter:

```bash
epilot customer-portal getPortalCopilotAccess --jsonata 'allowed'
```

<details>
<summary>Sample Response</summary>

```json
{
  "allowed": true
}
```

</details>

---

### `getPortalUser`

Get the portal user details. For a portal with portal roles, also the user's roles and

`GET /v2/portal/user`

**Sample Call**

```bash
epilot customer-portal getPortalUser
```

With JSONata filter:

```bash
epilot customer-portal getPortalUser --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "_title": "Example Entity",
    "_org": "123",
    "_tags": ["example", "mock"],
    "_created_at": "2021-02-09T12:41:43.662Z",
    "_updated_at": "2021-02-09T12:41:43.662Z",
    "templates_output_highlighted": {},
    "search_snippets": [
      {
        "field": "string",
        "fragment": "string"
      }
    ],
    "_schema": "portal_user"
  },
  "portal_roles": {
    "roles": ["b2b_admin", "b2b_billing"],
    "grants": [
      {
        "action": "entity-read",
        "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
        "effect": "allow"
      }
    ]
  }
}
```

</details>

---

### `deletePortalUser`

Delete the portal user

`DELETE /v2/portal/user`

**Sample Call**

```bash
epilot customer-portal deletePortalUser
```

With JSONata filter:

```bash
epilot customer-portal deletePortalUser --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "User Succesfully Deleted",
  "data": "5da0a718-c822-403d-9f5d-20d4584e0528"
}
```

</details>

---

### `updatePortalUserEmail`

Update portal user email

`PUT /v2/portal/user/update/email`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal updatePortalUserEmail \
  -d '{"email":"john@doe.com","password":"string"}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal updatePortalUserEmail
```

With JSONata filter:

```bash
epilot customer-portal updatePortalUserEmail --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "You will receive a confirmation mail soon on your updated email address."
}
```

</details>

---

### `changePortalUserPassword`

Hand over a password change to the third-party system configured via the `changePassword` portal extension hook.

`PUT /v2/portal/user/change/password`

**Request Body**

**Sample Call**

```bash
epilot customer-portal changePortalUserPassword \
  -d '{"new_password":"string"}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal changePortalUserPassword
```

With JSONata filter:

```bash
epilot customer-portal changePortalUserPassword --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "string"
}
```

</details>

---

### `getPortalUserNotificationPreferences`

Returns the notification preferences of the authenticated portal user. Notifications follow an opt-out model: a preferen

`GET /v2/portal/user/notification-preferences`

**Sample Call**

```bash
epilot customer-portal getPortalUserNotificationPreferences
```

With JSONata filter:

```bash
epilot customer-portal getPortalUserNotificationPreferences --jsonata 'email'
```

<details>
<summary>Sample Response</summary>

```json
{
  "in_app": true,
  "email": false,
  "categories": {
    "invoices_payments": {
      "email": false,
      "in_app": true
    }
  }
}
```

</details>

---

### `updatePortalUserNotificationPreferences`

Partially updates the notification preferences of the authenticated portal user. Only the channels present in the reques

`PUT /v2/portal/user/notification-preferences`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal updatePortalUserNotificationPreferences \
  -d '{"in_app":true,"email":true,"categories":{"invoices_payments":{"email":false,"in_app":true}}}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal updatePortalUserNotificationPreferences
```

With JSONata filter:

```bash
epilot customer-portal updatePortalUserNotificationPreferences --jsonata 'email'
```

<details>
<summary>Sample Response</summary>

```json
{
  "in_app": true,
  "email": false,
  "categories": {
    "invoices_payments": {
      "email": false,
      "in_app": true
    }
  }
}
```

</details>

---

### `listPortalUserPasskeys`

Lists the passkeys the logged-in portal user has added.

`GET /v2/portal/user/passkeys`

**Sample Call**

```bash
epilot customer-portal listPortalUserPasskeys
```

With JSONata filter:

```bash
epilot customer-portal listPortalUserPasskeys --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

```json
{
  "results": [
    {
      "credential_id": "string",
      "name": "string",
      "rp_id": "kundenportal.example.de",
      "is_usable": true,
      "device_type": "singleDevice",
      "backed_up": true,
      "created_at": "1970-01-01T00:00:00.000Z",
      "last_used_at": "1970-01-01T00:00:00.000Z"
    }
  ]
}
```

</details>

---

### `addPortalUserPasskey`

Stores a new passkey for the logged-in portal user.

`POST /v2/portal/user/passkeys`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal addPortalUserPasskey \
  -d '{"registration_response":{},"name":"string"}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal addPortalUserPasskey
```

With JSONata filter:

```bash
epilot customer-portal addPortalUserPasskey --jsonata 'credential_id'
```

<details>
<summary>Sample Response</summary>

```json
{
  "credential_id": "string",
  "name": "string",
  "rp_id": "kundenportal.example.de",
  "is_usable": true,
  "device_type": "singleDevice",
  "backed_up": true,
  "created_at": "1970-01-01T00:00:00.000Z",
  "last_used_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `createPortalUserPasskeyRegistrationOptions`

Returns WebAuthn options for `navigator.credentials.create()` to add a passkey for the logged-in portal user.

`POST /v2/portal/user/passkeys/registration-options`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal createPortalUserPasskeyRegistrationOptions \
  -d '{"verification_code":"string"}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createPortalUserPasskeyRegistrationOptions
```

With JSONata filter:

```bash
epilot customer-portal createPortalUserPasskeyRegistrationOptions --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{}
```

</details>

---

### `sendPortalUserPasskeyVerificationCode`

Emails the logged-in portal user a 6-digit code needed to add a passkey (`createPortalUserPasskeyRegistrationOptions`).

`POST /v2/portal/user/passkeys/verification-code`

**Sample Call**

```bash
epilot customer-portal sendPortalUserPasskeyVerificationCode
```

With JSONata filter:

```bash
epilot customer-portal sendPortalUserPasskeyVerificationCode --jsonata '$'
```

---

### `renamePortalUserPasskey`

Renames one of the logged-in portal user's passkeys. An empty name removes the label.

`PATCH /v2/portal/user/passkeys/{credential_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `credential_id` | path | string | Yes |  |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal renamePortalUserPasskey \
  -p credential_id=123e4567-e89b-12d3-a456-426614174000 \
  -d '{"name":"string"}'
```

Using positional args for path parameters:

```bash
epilot customer-portal renamePortalUserPasskey 123e4567-e89b-12d3-a456-426614174000
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal renamePortalUserPasskey -p credential_id=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal renamePortalUserPasskey -p credential_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'credential_id'
```

<details>
<summary>Sample Response</summary>

```json
{
  "credential_id": "string",
  "name": "string",
  "rp_id": "kundenportal.example.de",
  "is_usable": true,
  "device_type": "singleDevice",
  "backed_up": true,
  "created_at": "1970-01-01T00:00:00.000Z",
  "last_used_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `deletePortalUserPasskey`

Removes one of the logged-in portal user's passkeys. Works even when passkeys are turned off for the portal.

`DELETE /v2/portal/user/passkeys/{credential_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `credential_id` | path | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal deletePortalUserPasskey \
  -p credential_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal deletePortalUserPasskey 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal deletePortalUserPasskey -p credential_id=123e4567-e89b-12d3-a456-426614174000 --jsonata '$'
```

---

### `resendConfirmationEmail`

Resend confirmation email

`POST /v2/portal/user/resend/confirmation-email/{id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes | The ID of portal user id |

**Sample Call**

```bash
epilot customer-portal resendConfirmationEmail \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal resendConfirmationEmail 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal resendConfirmationEmail -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Confirmation email sent successfully."
}
```

</details>

---

### `fetchPortalUsersByRelatedEntity`

Get all users for a given entity

`GET /v2/portal/users/by-related-entity`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `entity_id` | query | string (uuid) | Yes |  |
| `slug` | query | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal fetchPortalUsersByRelatedEntity \
  -p entity_id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p slug=contact
```

With JSONata filter:

```bash
epilot customer-portal fetchPortalUsersByRelatedEntity -p entity_id=5da0a718-c822-403d-9f5d-20d4584e0528 -p slug=contact --jsonata 'portalUsers'
```

<details>
<summary>Sample Response</summary>

```json
{
  "portalUsers": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "_schema": "portal_user"
    }
  ]
}
```

</details>

---

### `confirmUser`

Confirm a portal user

`GET /v2/portal/user/confirm`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `confirmation_link_token` | query | string | Yes |  |
| `use_redirect` | query | boolean | No |  |

**Sample Call**

```bash
epilot customer-portal confirmUser \
  -p confirmation_link_token=example
```

With JSONata filter:

```bash
epilot customer-portal confirmUser -p confirmation_link_token=example --jsonata 'confirmed'
```

<details>
<summary>Sample Response</summary>

```json
{
  "confirmed": true,
  "user_already_confirmed": true
}
```

</details>

---

### `confirmUserWithUserId`

Confirm a portal user

`GET /v2/portal/user/confirm/{id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `origin` | query | string | Yes |  |
| `id` | path | string (uuid) | Yes | The ID of portal user id |
| `org_id` | query | string | Yes | Organization ID |

**Sample Call**

```bash
epilot customer-portal confirmUserWithUserId \
  -p origin=example \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p org_id=123
```

Using positional args for path parameters:

```bash
epilot customer-portal confirmUserWithUserId 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal confirmUserWithUserId -p origin=example -p id=5da0a718-c822-403d-9f5d-20d4584e0528 -p org_id=123 --jsonata '$'
```

---

### `userExistsV3`

Checks whether a user exists in the portal.

`GET /v3/portal/public/user/exists`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `email` | query | string | Yes |  |
| `org_id` | query | string | No |  |
| `portal_id` | query | string | No | Checks if user exists in the given portal ID. If not provided, checks in all portals. |
| `domain` | query | string | No | Portal domain for identification (alternative to org_id + portal_id) |

**Sample Call**

```bash
epilot customer-portal userExistsV3 \
  -p email=user@example.com
```

With JSONata filter:

```bash
epilot customer-portal userExistsV3 -p email=user@example.com --jsonata 'exists'
```

<details>
<summary>Sample Response</summary>

```json
{
  "exists": true
}
```

</details>

---

### `getRecipientsToNotifyOnAutomation`

Get recipients to notify on automation

`POST /v2/portal/recipients-to-notify`

**Request Body**

**Sample Call**

```bash
epilot customer-portal getRecipientsToNotifyOnAutomation
```

With request body:

```bash
epilot customer-portal getRecipientsToNotifyOnAutomation \
  -d '{
  "emails": ["john@doe.com"],
  "template_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "context_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "portal_id": "string"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal getRecipientsToNotifyOnAutomation
```

With JSONata filter:

```bash
epilot customer-portal getRecipientsToNotifyOnAutomation --jsonata 'recipients'
```

<details>
<summary>Sample Response</summary>

```json
{
  "recipients": [
    {
      "email": "john@doe.com",
      "recipient_id": "5da0a718-c822-403d-9f5d-20d4584e0528"
    }
  ],
  "message": "string"
}
```

</details>

---

### `configureDistributionV3`

Configure the distribution for the portal's custom domain

`GET /v3/portal/configure-distribution`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal configureDistributionV3 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With JSONata filter:

```bash
epilot customer-portal configureDistributionV3 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata 'domainName'
```

<details>
<summary>Sample Response</summary>

```json
{
  "domainName": "dsj8op4ha01jha23.cloudfront.net"
}
```

</details>

---

### `postOrderAcceptance`

Accept/decline an offer by id

`POST /v2/portal/order/{id}/acceptance`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes | The ID of order |

**Request Body**

**Sample Call**

```bash
epilot customer-portal postOrderAcceptance \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -d '{"decision":"accept"}'
```

Using positional args for path parameters:

```bash
epilot customer-portal postOrderAcceptance 5da0a718-c822-403d-9f5d-20d4584e0528
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal postOrderAcceptance -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal postOrderAcceptance -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "_title": "Example Entity",
    "_org": "123",
    "_tags": ["example", "mock"],
    "_created_at": "2021-02-09T12:41:43.662Z",
    "_updated_at": "2021-02-09T12:41:43.662Z",
    "templates_output_highlighted": {},
    "search_snippets": [
      {
        "field": "string",
        "fragment": "string"
      }
    ],
    "_schema": "order"
  }
}
```

</details>

---

### `getContractWithTemplates`

Resolve Handlebars templates against a contract's related meters and return the contract with templates_output populated

`POST /v2/portal/contract/{id}/resolve-templates`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes | The ID of the contract |

**Request Body**

**Sample Call**

```bash
epilot customer-portal getContractWithTemplates \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With request body:

```bash
epilot customer-portal getContractWithTemplates \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -d '{
  "templates": {},
  "templates_ref": {
    "page_id": "string",
    "block_id": "string",
    "config_id": "string",
    "global_search_config_id": "string"
  }
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal getContractWithTemplates 5da0a718-c822-403d-9f5d-20d4584e0528
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal getContractWithTemplates -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal getContractWithTemplates -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'entity._title'
```

<details>
<summary>Sample Response</summary>

```json
{
  "entity": {
    "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "_title": "Example Entity",
    "_org": "123",
    "_tags": ["example", "mock"],
    "_created_at": "2021-02-09T12:41:43.662Z",
    "_updated_at": "2021-02-09T12:41:43.662Z",
    "templates_output_highlighted": {},
    "search_snippets": [
      {}
    ],
    "contract_name": "Grid Contract",
    "contract_number": "12345",
    "status": "approved",
    "description": "This contract is for the supply of widgets.",
    "account_number": "67890",
    "branch": "power",
    "billing_address": "123 Main St, Anytown",
    "delivery_address": "456 Elm St, Anytown",
    "additional_addresses": "789 Oak St, Anytown",
    "termination_date": "2022-01-01",
    "termination_reason": "Non-payment",
    "billing_period": "monthly",
    "billing_duration_amount": 30,
    "renewal_duration_amount": 365,
    "renewal_duration_unit": "years",
    "notice_time_amount": 30,
    "notice_time_unit": "months",
    "start_date": "2021-01-01",
    "billing_due_day": 2,
    "installment_amount": 10050,
    "balance": 8990,
    "balance_currency": "EUR"
  },
  "orders": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [],
      "_schema": "order"
    }
  ],
  "meters": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [],
      "_schema": "meter",
      "templates_output": {}
    }
  ],
  "files": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [],
      "_schema": "file"
    }
  ],
  "relations": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [],
      "templates_output": {},
      "_schema": "contact"
    }
  ],
  "workflow": [
    {
      "id": "8gja72h6kas6h",
      "name": "Lead Qualification",
      "trigger": "MANUAL",
      "status": "STARTED",
      "creationTime": "2021-04-27T12:01:13.000Z",
      "lastUpdateTime": "2021-04-27T12:01:13.000Z",
      "dueDate": "2021-04-27T12:01:13.000Z",
      "assignedTo": ["252", "29052"],
      "flow": []
    }
  ],
  "journey_actions": [
    {
      "journey_id": "string",
      "action_label": {},
      "slug": "string",
      "rules": []
    }
  ]
}
```

</details>

---

### `addContractByIdentifiers`

Self-assign contract(s) by pre-configured identifiers.

`POST /v2/portal/contract/by-identifiers`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal addContractByIdentifiers \
  -d '{"contract":{"contract_number":"123456"},"meter":{"meter_number":"123456"}}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal addContractByIdentifiers
```

With JSONata filter:

```bash
epilot customer-portal addContractByIdentifiers --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "templates_output": {
        "content_top_name": "Customer #123456",
        "main_content_name": "Orange Flexible A2 (654321)",
        "content_bottom_name": "Porscheplatz 1, 70435 Stuttgart, Germany",
        "nested_content": {
          "title": "Orange Flexible A2",
          "subtitle": "654321"
        }
      },
      "_schema": "contact"
    }
  ],
  "hits": 0
}
```

</details>

---

### `getEntityIdentifiers`

Retrieve a list of entity identifiers used for entity search by portal users.

`GET /v2/portal/entity/identifiers/{slug}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `slug` | path | string | Yes | The slug of an entity |

**Sample Call**

```bash
epilot customer-portal getEntityIdentifiers \
  -p slug=contact
```

Using positional args for path parameters:

```bash
epilot customer-portal getEntityIdentifiers contact
```

With JSONata filter:

```bash
epilot customer-portal getEntityIdentifiers -p slug=contact --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "name": "contract_number",
      "type": "string"
    }
  ]
}
```

</details>

---

### `validateCadenceEntityEditRules`

Validate if cadence rule is valid for an entity

`GET /v2/portal/{slug}/{id}:validateRule`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `slug` | path | string | Yes | Entity Type |
| `id` | path | string (uuid) | Yes | Entity id |
| `attribute` | query | string | No | Get activities after this timestamp |

**Sample Call**

```bash
epilot customer-portal validateCadenceEntityEditRules \
  -p slug=contact \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal validateCadenceEntityEditRules contact 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal validateCadenceEntityEditRules -p slug=contact -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'isBlockedByRules'
```

<details>
<summary>Sample Response</summary>

```json
{
  "isBlockedByRules": false,
  "failedRule": {
    "slug": "contact",
    "attribute": "string",
    "rule_type": "string",
    "cadence_period_type": "string",
    "changes_allowed": 0,
    "cadence_period": 0,
    "allowed_decrement": "string",
    "allowed_increment": "string",
    "number_of_days_before_restriction": 0,
    "grace_period": 0
  }
}
```

</details>

---

### `searchPaymentRelationsInEntities`

Search for entities that have the payment relation with the given payment id

`GET /v2/portal/entities-by-payment/{id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes | Entity id |

**Sample Call**

```bash
epilot customer-portal searchPaymentRelationsInEntities \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal searchPaymentRelationsInEntities 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal searchPaymentRelationsInEntities -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

```json
{
  "results": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "templates_output": {
        "content_top_name": "Customer #123456",
        "main_content_name": "Orange Flexible A2 (654321)",
        "content_bottom_name": "Porscheplatz 1, 70435 Stuttgart, Germany",
        "nested_content": {
          "title": "Orange Flexible A2",
          "subtitle": "654321"
        }
      },
      "_schema": "contact"
    }
  ],
  "hits": 50
}
```

</details>

---

### `createCustomEntityActivity`

Create a custom activity that can be displayed in activity feed of an entity.

`PUT /v2/portal/entity/activity`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `entities` | query | string (uuid)[] | No | Comma-separated list of entities which the activity primarily concerns. Deprecated - ignored as the list of entities is automatically determined now. |

**Request Body**

**Sample Call**

```bash
epilot customer-portal createCustomEntityActivity \
  -d '{"type":"PortalUserResetPassword"}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createCustomEntityActivity
```

With JSONata filter:

```bash
epilot customer-portal createCustomEntityActivity --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "_id": "01F130Q52Q6MWSNS8N2AVXV4JN",
  "timestamp": "1970-01-01T00:00:00.000Z",
  "type": "MyCustomActivity",
  "title": "My custom activity",
  "message": "{{caller}} did something with {{entity payload.entity.id}}.",
  "payload": {
    "entity": {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "schema": "contact"
    }
  }
}
```

</details>

---

### `saveEntityFile`

Add files to an entity

`POST /v2/portal/entity/file`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal saveEntityFile
```

With request body:

```bash
epilot customer-portal saveEntityFile \
  -d '{
  "entity_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "entity_type": "order",
  "files": [
    {
      "filename": "document.pdf",
      "access_control": "private",
      "s3ref": {
        "bucket": 12345,
        "key": 12345
      }
    }
  ]
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal saveEntityFile
```

With JSONata filter:

```bash
epilot customer-portal saveEntityFile --jsonata 'createdFiles'
```

<details>
<summary>Sample Response</summary>

```json
{
  "createdFiles": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "_schema": "file"
    }
  ]
}
```

</details>

---

### `getRegistrationIdentifiers`

Get valid attributes from entities that can be used as identifier to map contact to user on registration

`GET /v2/portal/registration/identifiers`

**Sample Call**

```bash
epilot customer-portal getRegistrationIdentifiers
```

With JSONata filter:

```bash
epilot customer-portal getRegistrationIdentifiers --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "contact": [
      {
        "label": "First name",
        "name": "first_name",
        "type": "string"
      }
    ],
    "contract": [
      {
        "label": "Contract number",
        "name": "contract_number",
        "type": "string"
      }
    ]
  }
}
```

</details>

---

### `getFilePreview`

resolves an in-portal preview for a file. Returns a Content-Disposition: inline URL for directly-previewable files (PDF,

`GET /v2/portal/user/file/{id}/preview`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes | The Id of a file |

**Sample Call**

```bash
epilot customer-portal getFilePreview \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal getFilePreview 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal getFilePreview -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'kind'
```

<details>
<summary>Sample Response</summary>

```json
{
  "kind": "pdf",
  "url": "https://example.com/path",
  "requires_auth": true,
  "download_url": "https://example.com/path"
}
```

</details>

---

### `trackFileDownloaded`

Track that user has downloaded a file

`POST /v2/portal/user/file/{id}/downloaded`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes | The Id of a file |

**Sample Call**

```bash
epilot customer-portal trackFileDownloaded \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal trackFileDownloaded 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal trackFileDownloaded -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'file'
```

<details>
<summary>Sample Response</summary>

```json
{
  "file": {
    "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "_title": "Example Entity",
    "_org": "123",
    "_tags": ["example", "mock"],
    "_created_at": "2021-02-09T12:41:43.662Z",
    "_updated_at": "2021-02-09T12:41:43.662Z",
    "templates_output_highlighted": {},
    "search_snippets": [
      {
        "field": "string",
        "fragment": "string"
      }
    ],
    "_schema": "file",
    "filename": "document.pdf",
    "access_control": "private",
    "file_date": "2021-02-09T12:41:43.662Z",
    "public_url": "https://epilot-files-prod.s3.eu-central-1.amazonaws.com/123/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf",
    "type": "document",
    "mime_type": "application/pdf",
    "_relations": [
      {
        "entity_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
        "_schema": "contact"
      }
    ],
    "is_new": true,
    "custom_download_url_auth": "token"
  }
}
```

</details>

---

### `getBillingEvents`

Fetch billing events for a portal user

`GET /v2/portal/billing/events`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `from` | query | number | No |  |
| `size` | query | number | No |  |
| `entity_id` | query | string (uuid)[] | No | Entity ID to filter billing events by |
| `event_type` | query | "installment" \| "reimbursement" | No |  |
| `paid` | query | boolean | No |  |
| `date_after` | query | string (date-time) | No |  |
| `date_before` | query | string (date-time) | No |  |
| `sort` | query | string | No |  |

**Sample Call**

```bash
epilot customer-portal getBillingEvents
```

With JSONata filter:

```bash
epilot customer-portal getBillingEvents --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

```json
{
  "results": [
    {
      "billing_amount_decimal": "100.50",
      "billing_amount": 10050,
      "billing_currency": "EUR",
      "external_id": "d4fb2a4e-3f74-4fc4-8fba-6fdaaaa3b08e",
      "contract": {
        "$relation": [
          {
            "entity_id": "f589786b-3024-43cd-9cb3-5a3c953f2896"
          }
        ]
      },
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "type": "installment",
      "due_date": "1970-01-01",
      "paid_date": "1970-01-01"
    }
  ],
  "hits": 50
}
```

</details>

---

### `getCustomerBalance`

Get total balance across all contracts and orders of a customer entity.

`GET /v2/portal/billing/customers/balance`

**Sample Call**

```bash
epilot customer-portal getCustomerBalance
```

With JSONata filter:

```bash
epilot customer-portal getCustomerBalance --jsonata 'balance'
```

<details>
<summary>Sample Response</summary>

```json
{
  "balance": 8990,
  "balance_decimal": "89.90",
  "balance_currency": "EUR"
}
```

</details>

---

### `getBillingAccount`

Get a billing account by id.

`GET /v2/portal/billing/accounts/{id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot customer-portal getBillingAccount \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal getBillingAccount 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal getBillingAccount -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'entity._title'
```

<details>
<summary>Sample Response</summary>

```json
{
  "entity": {
    "billing_account_number": "string",
    "balance": 0,
    "balance_decimal": "string",
    "balance_currency": "EUR",
    "billing_contact": {
      "$relation": [
        {
          "entity_id": "f589786b-3024-43cd-9cb3-5a3c953f2896"
        }
      ]
    },
    "billing_address": {
      "$relation_ref": [
        {
          "entity_id": "f589786b-3024-43cd-9cb3-5a3c953f2896",
          "path": "address",
          "_id": "f589786b-3024-43cd-9cb3-5a3c953f2896"
        }
      ]
    },
    "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "_title": "Example Entity",
    "_org": "123",
    "_tags": ["example", "mock"],
    "_created_at": "2021-02-09T12:41:43.662Z",
    "_updated_at": "2021-02-09T12:41:43.662Z",
    "templates_output_highlighted": {},
    "search_snippets": [
      {
        "field": "string",
        "fragment": "string"
      }
    ]
  },
  "relations": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "templates_output": {
        "content_top_name": "Customer #123456",
        "main_content_name": "Orange Flexible A2 (654321)",
        "content_bottom_name": "Porscheplatz 1, 70435 Stuttgart, Germany",
        "nested_content": {
          "title": "Orange Flexible A2",
          "subtitle": "654321"
        }
      },
      "_schema": "contact"
    }
  ]
}
```

</details>

---

### `loginToPortalAsUser`

Generate a token to log in to a portal impersonating a users.

`POST /v2/portal/admin:login-as-user`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal loginToPortalAsUser \
  -d '{"email":"portal-customer@email.com","origin":"string","portal_id":"string","domain":"string"}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal loginToPortalAsUser
```

With JSONata filter:

```bash
epilot customer-portal loginToPortalAsUser --jsonata 'login_as_token'
```

<details>
<summary>Sample Response</summary>

```json
{
  "login_as_token": "string",
  "portal_url": "https://my-portal.ecp.epilot.io"
}
```

</details>

---

### `triggerEntityAccessEventV3`

Trigger entity access event for a portal user.

`POST /v3/portal/entity/{schema}/access`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `schema` | path | string | Yes | Entity schema |
| `entity_id` | query | string (uuid) | No | Entity ID |
| `portal_id` | query | string | No | Portal ID (required if domain is not provided) |
| `domain` | query | string | No | Portal domain for identification (alternative to portal_id) |

**Sample Call**

```bash
epilot customer-portal triggerEntityAccessEventV3 \
  -p schema=contract
```

Using positional args for path parameters:

```bash
epilot customer-portal triggerEntityAccessEventV3 contract
```

With JSONata filter:

```bash
epilot customer-portal triggerEntityAccessEventV3 -p schema=contract --jsonata 'eventId'
```

<details>
<summary>Sample Response</summary>

```json
{
  "eventId": "string"
}
```

</details>

---

### `getPortalUserEntity`

Get a single entity for a portal user

`POST /v2/portal/entity:get`

**Request Body**

**Sample Call**

```bash
epilot customer-portal getPortalUserEntity
```

With request body:

```bash
epilot customer-portal getPortalUserEntity \
  -d '{
  "slug": "contact",
  "entity_id": "3ec28ab5-8598-41ef-9486-b57fca1d5e2a",
  "hydrate": false,
  "fields": ["_id", "_title"],
  "templates": {
    "content_top_name": "Customer #{{contract.customer_number}}",
    "main_content_name": "{{contract.contract_name}} ({{contract.contract_number}})",
    "content_bottom_name": "{{custom_contract_delivery_address}}",
    "nested_content": {
      "title": "{{contract.contract_name}}",
      "subtitle": "{{contract.contract_number}}"
    }
  },
  "templates_ref": {
    "page_id": "string",
    "block_id": "string",
    "config_id": "string",
    "global_search_config_id": "string"
  },
  "filters": [
    {
      "term": {
        "status.keyword": "active"
      }
    },
    {
      "range": {
        "_created_at": {
          "gte": "2023-01-01"
        }
      }
    }
  ],
  "filters_context": [
    {
      "portal_user": true
    },
    {
      "contact": true
    }
  ],
  "targets": ["3ec28ab5-8598-41ef-9486-b57fca1d5e2a"]
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal getPortalUserEntity
```

With JSONata filter:

```bash
epilot customer-portal getPortalUserEntity --jsonata 'result'
```

<details>
<summary>Sample Response</summary>

```json
{
  "result": {
    "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "_title": "Example Entity",
    "_org": "123",
    "_tags": ["example", "mock"],
    "_created_at": "2021-02-09T12:41:43.662Z",
    "_updated_at": "2021-02-09T12:41:43.662Z",
    "templates_output_highlighted": {},
    "search_snippets": [
      {
        "field": "string",
        "fragment": "string"
      }
    ],
    "templates_output": {
      "content_top_name": "Customer #123456",
      "main_content_name": "Orange Flexible A2 (654321)",
      "content_bottom_name": "Porscheplatz 1, 70435 Stuttgart, Germany",
      "nested_content": {
        "title": "Orange Flexible A2",
        "subtitle": "654321"
      }
    },
    "_schema": "contact"
  }
}
```

</details>

---

### `searchPortalUserEntities`

Search all entities of a portal user

`POST /v2/portal/entity:search`

**Request Body**

**Sample Call**

```bash
epilot customer-portal searchPortalUserEntities
```

With request body:

```bash
epilot customer-portal searchPortalUserEntities \
  -d '{
  "slug": "contact",
  "q": "contract",
  "q_fields": ["_title", "customer._title", "customer.first_name", "customer.last_name"],
  "group": "customer._title",
  "group_title": "{{customer[Primary].first_name}} {{customer[Primary].last_name}}",
  "group_size": 100,
  "group_sort": "desc",
  "group_after_key": {},
  "sort": "_created_at:desc",
  "from": 0,
  "size": 100,
  "hydrate": false,
  "fields": ["_id", "_title"],
  "templates": {
    "content_top_name": "Customer #{{contract.customer_number}}",
    "main_content_name": "{{contract.contract_name}} ({{contract.contract_number}})",
    "content_bottom_name": "{{custom_contract_delivery_address}}"
  },
  "templates_ref": {
    "page_id": "string",
    "block_id": "string",
    "config_id": "string",
    "global_search_config_id": "string"
  },
  "filters": [
    {
      "term": {
        "status.keyword": "active"
      }
    },
    {
      "range": {
        "_created_at": {
          "gte": "2023-01-01"
        }
      }
    }
  ],
  "filters_context": [
    {
      "portal_user": true
    },
    {
      "contact": true
    }
  ],
  "targets": ["3ec28ab5-8598-41ef-9486-b57fca1d5e2a"],
  "match_any_targets": ["3ec28ab5-8598-41ef-9486-b57fca1d5e2a", "5f2c1e7a-6b0d-4a8e-9c3f-1d2e3f4a5b6c"],
  "include": ["active_workflow"],
  "highlight": {}
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal searchPortalUserEntities
```

With JSONata filter:

```bash
epilot customer-portal searchPortalUserEntities --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "results": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "templates_output": {
        "content_top_name": "Customer #123456",
        "main_content_name": "Orange Flexible A2 (654321)",
        "content_bottom_name": "Porscheplatz 1, 70435 Stuttgart, Germany",
        "nested_content": {
          "title": "Orange Flexible A2",
          "subtitle": "654321"
        }
      },
      "_schema": "contact"
    }
  ],
  "pagination": {
    "from": 0,
    "size": 10,
    "total": 50,
    "has_more": true
  },
  "hits": 10,
  "includes": {
    "active_workflow": {}
  }
}
```

</details>

---

### `canTriggerPortalFlow`

Returns whether the user can trigger a portal flow

`POST /v2/portal/can-trigger-portal-flow`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `origin` | query | string | No | Origin of the portal |
| `portal_id` | query | string | Yes |  |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal canTriggerPortalFlow \
  -p portal_id=123
```

With request body:

```bash
epilot customer-portal canTriggerPortalFlow \
  -p portal_id=123 \
  -d '{
  "activity_id": "01F130Q52Q6MWSNS8N2AVXV4JN",
  "ecp_config": {
    "file_config": {
      "shared_with_end_customer": true,
      "_tags": ["example", "mock"]
    }
  },
  "file_ids": ["string"]
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal canTriggerPortalFlow -p portal_id=123
```

With JSONata filter:

```bash
epilot customer-portal canTriggerPortalFlow -p portal_id=123 --jsonata 'can_trigger'
```

<details>
<summary>Sample Response</summary>

```json
{
  "can_trigger": true,
  "file_id": "string"
}
```

</details>

---

### `getAutomationContext`

Retrieves the automation context.

`GET /v2/portal/automation-context`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `activity_id` | query | string (ulid) | Yes | Activity ID |
| `type` | query | "file" | Yes | Type of the context to retrieve |

**Sample Call**

```bash
epilot customer-portal getAutomationContext \
  -p activity_id=01F130Q52Q6MWSNS8N2AVXV4JN \
  -p type=example
```

With JSONata filter:

```bash
epilot customer-portal getAutomationContext -p activity_id=01F130Q52Q6MWSNS8N2AVXV4JN -p type=example --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{}
```

</details>

---

### `updateWorkflowStepAsDone`

Update a workflow step as done

`PUT /v2/portal/workflow/{workflow_id}/{step_id}:markDone`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `workflow_id` | path | string | Yes |  |
| `step_id` | path | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal updateWorkflowStepAsDone \
  -p workflow_id=0bjwcxc827t \
  -p step_id=q1d6vcbsqvn
```

Using positional args for path parameters:

```bash
epilot customer-portal updateWorkflowStepAsDone 0bjwcxc827t q1d6vcbsqvn
```

With JSONata filter:

```bash
epilot customer-portal updateWorkflowStepAsDone -p workflow_id=0bjwcxc827t -p step_id=q1d6vcbsqvn --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "startedTime": "2024-01-12T13:29:55.942Z",
  "requirements": [],
  "created": "2023-10-20T17:41:10.256Z",
  "executionType": "MANUAL",
  "assignedToInProgress": "-",
  "sectionId": "lzxsw2sblj7",
  "type": "STEP",
  "entityRefId": "q1d6vcbsqvn",
  "assignedTo": ["10014532"],
  "lastUpdated": "2024-01-13T05:18:43.838Z",
  "ecp": {},
  "userIds": [],
  "name": "Hinterlege den vereinbarten LIC Termin",
  "id": "q1d6vcbsqvn",
  "definitionId": "9UjHKq",
  "status": "COMPLETED",
  "manuallyCreated": false,
  "enabled": true,
  "completedTime": "2024-01-13T05:18:43.827Z"
}
```

</details>

---

### `getEntityWorkflows`

Get all workflows associated with an entity (requires access to the entity)

`GET /v2/portal/entity/{slug}/{id}/workflows`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `slug` | path | string | Yes |  |
| `id` | path | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal getEntityWorkflows \
  -p slug=contact \
  -p id=abc123
```

Using positional args for path parameters:

```bash
epilot customer-portal getEntityWorkflows contact abc123
```

With JSONata filter:

```bash
epilot customer-portal getEntityWorkflows -p slug=contact -p id=abc123 --jsonata 'workflow_executions'
```

<details>
<summary>Sample Response</summary>

```json
{
  "workflow_executions": [
    {
      "id": "8gja72h6kas6h",
      "name": "Lead Qualification",
      "trigger": "MANUAL",
      "status": "STARTED",
      "creationTime": "2021-04-27T12:01:13.000Z",
      "lastUpdateTime": "2021-04-27T12:01:13.000Z",
      "dueDate": "2021-04-27T12:01:13.000Z",
      "assignedTo": ["252", "29052"],
      "flow": [
        {
          "id": "sectionId1",
          "name": "Initial Information Gathering",
          "steps": [
            {
              "id": "sada5641f3a21",
              "name": "Call client and confirm address and product",
              "status": "ASSIGNED",
              "assignedTo": ["11"]
            },
            {
              "id": "sada5641f3a22",
              "name": "Check product availability",
              "status": "UNASSIGNED"
            }
          ]
        },
        {
          "id": "firstLevelStepId1",
          "name": "Print and send catalog",
          "status": "SKIPPED",
          "dueDate": "2023-01-15T20:00:00"
        }
      ]
    }
  ]
}
```

</details>

---

### `getOutstandingTasks`

Returns all outstanding workflow journey tasks for the authenticated portal user, across their opportunity, order and co

`GET /v2/portal/engagement/tasks`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `block_id` | query | string | No | Id of the `todo` block the tasks are listed in. Its `task_templates` render the rows; an unknown or switched-off block yields an empty list. |

**Sample Call**

```bash
epilot customer-portal getOutstandingTasks
```

With JSONata filter:

```bash
epilot customer-portal getOutstandingTasks --jsonata 'tasks'
```

<details>
<summary>Sample Response</summary>

```json
{
  "tasks": [
    {
      "entity_id": "string",
      "entity_schema": "string",
      "entity_title": "string",
      "workflow_id": "string",
      "workflow_name": "string",
      "step_id": "string",
      "step_name": "string",
      "journey_id": "string",
      "complete_task_automatically": true,
      "journey_mode": "fill",
      "create_submission": true,
      "title": "string",
      "subtitle": "string"
    }
  ],
  "total": 0
}
```

</details>

---

### `getEntityPortalWorkflows`

Get all portal-relevant workflows associated with an entity (requires access to the entity),

`GET /v2/portal/entity/{slug}/{id}/workflows/linearized`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `slug` | path | string | Yes |  |
| `id` | path | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal getEntityPortalWorkflows \
  -p slug=opportunity \
  -p id=abc123
```

Using positional args for path parameters:

```bash
epilot customer-portal getEntityPortalWorkflows opportunity abc123
```

With JSONata filter:

```bash
epilot customer-portal getEntityPortalWorkflows -p slug=opportunity -p id=abc123 --jsonata 'portal_workflows'
```

<details>
<summary>Sample Response</summary>

```json
{
  "portal_workflows": [
    {
      "id": "string",
      "definition_id": "string",
      "name": "string",
      "status": "STARTED",
      "version": 2,
      "created_at": "string",
      "updated_at": "string",
      "completed_at": "string",
      "due_date": "string",
      "assigned_to": ["string"],
      "contexts": [],
      "is_path_complete": true,
      "tasks": [],
      "stages": [],
      "portal_titles": {}
    }
  ]
}
```

</details>

---

### `getEntityPortalWorkflowsBatch`

Batch variant of `getEntityPortalWorkflows`: returns portal-relevant workflows for

`POST /v2/portal/entities/workflows/linearized/batch`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal getEntityPortalWorkflowsBatch \
  -d '{"entities":[{"id":"string","slug":"order"}]}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal getEntityPortalWorkflowsBatch
```

With JSONata filter:

```bash
epilot customer-portal getEntityPortalWorkflowsBatch --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

```json
{
  "results": [
    {
      "entity_id": "string",
      "portal_workflows": []
    }
  ]
}
```

</details>

---

### `uploadMeterReadingPhoto`

Uploads a Meter Reading photo and - if enabled - gives back data extracted from the photo.

`POST /v2/portal/metering/reading/photo`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal uploadMeterReadingPhoto
```

With request body:

```bash
epilot customer-portal uploadMeterReadingPhoto \
  -d '{
  "filename": "Reading 10.01.2025.jpg",
  "mime_type": "image/jpeg",
  "contents": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExMWFhUXGBgYGBgYGBgYGBgYGBgYFxgYFxgYHSggGBolHRgXITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGhAQGy0lHyUt",
  "meter_id": "5da0a718-c822-403d-9f5d-20d4584e0528"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal uploadMeterReadingPhoto
```

With JSONata filter:

```bash
epilot customer-portal uploadMeterReadingPhoto --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "filename": "Reading 10.01.2025.jpg",
    "s3ref": {
      "bucket": "meter-readings",
      "key": "uuid/reading-10.01.2025.jpg"
    },
    "reading": "000123.45",
    "sector": "water",
    "meter_numbers": ["00123456"],
    "file_id": "abc123def456"
  }
}
```

</details>

---

### `createMeterReading`

Inserts a new meter reading.

`POST /v2/portal/metering/reading`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `override_plausibility` | query | boolean | No | Override plausibility check |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal createMeterReading
```

With request body:

```bash
epilot customer-portal createMeterReading \
  -d '{
  "value": 240,
  "read_by": "John Doe",
  "reason": "Storing the feed-in record",
  "meter_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "counter_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "direction": "feed-in",
  "timestamp": "2022-10-10",
  "source": "ECP",
  "status": "valid",
  "external_id": "string",
  "remark": "Customer reported unusual consumption",
  "metadata": {
    "registration_id": "1234567890",
    "business_unit": "ABC"
  }
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createMeterReading
```

With JSONata filter:

```bash
epilot customer-portal createMeterReading --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "value": 240,
    "read_by": "John Doe",
    "reason": "Storing the feed-in record",
    "meter_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "counter_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "direction": "feed-in",
    "timestamp": "2022-10-10",
    "source": "ECP",
    "status": "valid",
    "external_id": "string",
    "remark": "Customer reported unusual consumption",
    "metadata": {
      "registration_id": "1234567890",
      "business_unit": "ABC"
    }
  }
}
```

</details>

---

### `getAllowedMeterReadingRange`

Get allowed reading range for all counters of a meter from the configured

`GET /v2/portal/metering/reading/allowed-range/{meter_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `meter_id` | path | string | Yes | The ID of the meter. |
| `origin` | query | string | No | Origin of the portal |
| `timestamp` | query | string | No | If not provided, the system will default to now. |
| `context_entities` | query | object[] | No | Additional entities to include in the context for variable interpolation in the hook. |

**Sample Call**

```bash
epilot customer-portal getAllowedMeterReadingRange \
  -p meter_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal getAllowedMeterReadingRange 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getAllowedMeterReadingRange -p meter_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "meter_counter_id": "string",
      "min_value": 0,
      "max_value": 0
    }
  ]
}
```

</details>

---

### `getMeterReadings`

Fetches meter readings for a counter and optionally resolves Handlebars

`POST /v2/portal/metering/readings`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal getMeterReadings
```

With request body:

```bash
epilot customer-portal getMeterReadings \
  -d '{
  "meter_id": "string",
  "counter_id": "string",
  "sort": "desc",
  "from": 0,
  "size": 10,
  "templates": {},
  "counter_templates": {},
  "include_counter": false,
  "templates_ref": {
    "page_id": "string",
    "block_id": "string",
    "config_id": "string",
    "global_search_config_id": "string"
  }
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal getMeterReadings
```

With JSONata filter:

```bash
epilot customer-portal getMeterReadings --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

```json
{
  "results": [
    {
      "templates_output": {}
    }
  ],
  "hits": 0,
  "counter_templates_output": {},
  "counter": {
    "unit": "kwh",
    "obis_number": "1-1:1.8.1",
    "direction": "feed-in",
    "tariff_type": "string"
  }
}
```

</details>

---

### `getMeter`

Retrieves a meter of the portal user, with its journey actions and related entities.

`GET /v2/portal/metering/meter/{meter_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `meter_id` | path | string | Yes | The ID of the meter. |

**Sample Call**

```bash
epilot customer-portal getMeter \
  -p meter_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal getMeter 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getMeter -p meter_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "entity": {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "_schema": "meter"
    },
    "journey_actions": {
      "journey_id": "string",
      "action_label": {
        "en": "string",
        "de": "string"
      },
      "slug": "string",
      "rules": [
        {
          "entity": "string",
          "attribute": "string",
          "attribute_value": "string"
        }
      ]
    },
    "relations": [
      {
        "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
        "_title": "Example Entity",
        "_org": "123",
        "_tags": ["example", "mock"],
        "_created_at": "2021-02-09T12:41:43.662Z",
        "_updated_at": "2021-02-09T12:41:43.662Z",
        "templates_output_highlighted": {},
        "search_snippets": [
          {
            "field": "string",
            "fragment": "string"
          }
        ],
        "templates_output": {
          "content_top_name": "Customer #123456",
          "main_content_name": "Orange Flexible A2 (654321)",
          "content_bottom_name": "Porscheplatz 1, 70435 Stuttgart, Germany",
          "nested_content": {
            "title": "Orange Flexible A2",
            "subtitle": "654321"
          }
        },
        "_schema": "contact"
      }
    ]
  }
}
```

</details>

---

### `getMeterCounters`

Retrieves the counters of a meter of the portal user.

`GET /v2/portal/metering/meter/{meter_id}/counters`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `meter_id` | path | string | Yes | The ID of the meter. |

**Sample Call**

```bash
epilot customer-portal getMeterCounters \
  -p meter_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal getMeterCounters 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getMeterCounters -p meter_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "_schema": "meter_counter",
      "obis_number": "string",
      "direction": "feed-in",
      "transformer_ratio": 0,
      "unit": "string",
      "forecast_reading_value": "string",
      "forecast_as_of": "string",
      "current_consumption": 0,
      "last_reading": "string",
      "conversion_factor": 0,
      "tariff_type": "ht"
    }
  ]
}
```

</details>

---

### `createMeterReadings`

Inserts readings for several counters of a meter of the portal user at once, one reading per

`POST /v2/portal/metering/meter/{meter_id}/readings`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `meter_id` | path | string | Yes | The ID of the meter. |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal createMeterReadings \
  -p meter_id=123e4567-e89b-12d3-a456-426614174000
```

With request body:

```bash
epilot customer-portal createMeterReadings \
  -p meter_id=123e4567-e89b-12d3-a456-426614174000 \
  -d '{
  "readings": [
    {
      "value": 0,
      "counter_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "direction": "feed-in",
      "timestamp": "string",
      "read_by": "John Doe",
      "reason": "Storing the feed-in record",
      "source": "ECP",
      "status": "valid",
      "remark": "string",
      "metadata": {}
    }
  ]
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal createMeterReadings 123e4567-e89b-12d3-a456-426614174000
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createMeterReadings -p meter_id=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal createMeterReadings -p meter_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "value": 240,
      "read_by": "John Doe",
      "reason": "Storing the feed-in record",
      "meter_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "counter_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "direction": "feed-in",
      "timestamp": "2022-10-10",
      "source": "ECP",
      "status": "valid",
      "external_id": "string",
      "remark": "Customer reported unusual consumption",
      "metadata": {
        "registration_id": "1234567890",
        "business_unit": "ABC"
      }
    }
  ]
}
```

</details>

---

### `getAllowedMeterReading`

Returns the allowed min/max reading per counter of the meter, derived from its reading history.

`GET /v2/portal/metering/meter/{meter_id}/allowed-reading`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `meter_id` | path | string | Yes | The ID of the meter. |
| `timestamp` | query | string | No | If not provided, the system will default to now. |

**Sample Call**

```bash
epilot customer-portal getAllowedMeterReading \
  -p meter_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal getAllowedMeterReading 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getAllowedMeterReading -p meter_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "counter_id": "string",
      "min_value": 0,
      "max_value": 0,
      "last_reading": "1970-01-01T00:00:00.000Z"
    }
  ]
}
```

</details>

---

### `getMeterCounter`

Retrieves a counter of a meter of the portal user, incl. its unit and last reading.

`GET /v2/portal/metering/counter/{counter_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `counter_id` | path | string | Yes | The ID of the meter counter. |

**Sample Call**

```bash
epilot customer-portal getMeterCounter \
  -p counter_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal getMeterCounter 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getMeterCounter -p counter_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": {
    "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "_title": "Example Entity",
    "_org": "123",
    "_tags": ["example", "mock"],
    "_created_at": "2021-02-09T12:41:43.662Z",
    "_updated_at": "2021-02-09T12:41:43.662Z",
    "_schema": "meter_counter",
    "obis_number": "string",
    "direction": "feed-in",
    "transformer_ratio": 0,
    "unit": "string",
    "forecast_reading_value": "string",
    "forecast_as_of": "string",
    "current_consumption": 0,
    "last_reading": "string",
    "conversion_factor": 0,
    "tariff_type": "ht"
  }
}
```

</details>

---

### `getContractMeters`

Retrieves the meters of a contract of the portal user.

`GET /v2/portal/metering/contract/{contract_id}/meters`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `contract_id` | path | string | Yes | The ID of the contract. |

**Sample Call**

```bash
epilot customer-portal getContractMeters \
  -p contract_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal getContractMeters 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getContractMeters -p contract_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "_title": "Example Entity",
      "_org": "123",
      "_tags": ["example", "mock"],
      "_created_at": "2021-02-09T12:41:43.662Z",
      "_updated_at": "2021-02-09T12:41:43.662Z",
      "templates_output_highlighted": {},
      "search_snippets": [
        {
          "field": "string",
          "fragment": "string"
        }
      ],
      "_schema": "meter"
    }
  ]
}
```

</details>

---

### `getPublicSSOProviderV3`

Returns the public configuration of a single SSO identity provider with env var

`GET /v3/portal/public/sso/providers/{provider_slug}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `provider_slug` | path | string | Yes | Provider slug (organization-unique) |
| `org_id` | query | string | Yes | epilot organization id |
| `portal_id` | query | string | Yes | ID of the Portal |

**Sample Call**

```bash
epilot customer-portal getPublicSSOProviderV3 \
  -p provider_slug=office-365-login \
  -p org_id=123 \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

Using positional args for path parameters:

```bash
epilot customer-portal getPublicSSOProviderV3 office-365-login
```

With JSONata filter:

```bash
epilot customer-portal getPublicSSOProviderV3 -p provider_slug=office-365-login -p org_id=123 -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata 'slug'
```

<details>
<summary>Sample Response</summary>

```json
{
  "slug": "office-365-login",
  "display_name": "Office 365 Login",
  "oidc_config": {
    "type": "implicit",
    "oidc_issuer": "https://login.microsoftonline.com/33d4f3e5-3df2-421e-b92e-a63cfa680a88/v2.0",
    "redirect_uri": "https://customer-portal.com/login",
    "client_id": "ab81daf8-8b1f-42d6-94ca-c51621054c75",
    "client_secret": "7BIUnn~6shh.7fNtXb..3k1Mp3s6k6WK3B",
    "has_client_secret": true,
    "scope": "openid email",
    "metadata": {
      "response_modes_supported": ["form_post"],
      "authorization_endpoint": "https://www.facebook.com/v12.0/dialog/oauth",
      "token_endpoint": "https://graph.facebook.com/v12.0/oauth/access_token",
      "userinfo_endpoint": "https://graph.facebook.com/me",
      "logout_uri": "https://login.microsoftonline.com/common/oauth2/v2.0/logout",
      "logout_redirect_uri": "https://customer-portal.com/login",
      "skip_login_as_logout": false,
      "mobile_redirect_uri": "msauth.io.epilot.ecp://auth",
      "test_auth_username": "test@epilot.io",
      "test_auth_password": "string"
    },
    "prompt": "login"
  },
  "debug_mode": false
}
```

</details>

---

### `ssoLoginV3`

Initiate login using external SSO identity.

`POST /v3/portal/public/sso/login`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | No | ID of the Portal (required if domain is not provided) |
| `org_id` | query | string | No | epilot organization id (required if domain is not provided) |
| `domain` | query | string | No | Portal domain for identification (alternative to org_id + portal_id) |
| `contact_id` | query | string (uuid) | No | contact id in the epilot system |

**Request Body**

**Sample Call**

```bash
epilot customer-portal ssoLoginV3 \
  -d '{"provider_slug":"office-365-login","login_only":false}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal ssoLoginV3
```

With JSONata filter:

```bash
epilot customer-portal ssoLoginV3 --jsonata 'email'
```

<details>
<summary>Sample Response</summary>

```json
{
  "token": "string",
  "email": "portal-customer@email.com"
}
```

</details>

---

### `ssoRedirect`

Handles the redirect from the external SSO provider. Validates the authorization `code` and `state` received from the pr

`POST /v2/portal/public/sso/redirect`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `web_uri` | query | string | Yes | The URI to redirect to after the SSO login |

**Sample Call**

```bash
epilot customer-portal ssoRedirect \
  -p web_uri=https://customer-portal.com
```

With JSONata filter:

```bash
epilot customer-portal ssoRedirect -p web_uri=https://customer-portal.com --jsonata '$'
```

---

### `ssoCallback`

Handles the callback from the external SSO provider, validates the authorization `code`

`POST /v2/portal/public/sso/callback`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `domain` | query | string | No |  |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal ssoCallback
```

With request body:

```bash
epilot customer-portal ssoCallback \
  -d '{
  "provider_slug": "office-365-login",
  "token_endpoint": "https://www.facebook.com/v12.0/dialog/oauth",
  "grant_type": "authorization_code",
  "code": "123456",
  "redirect_uri": "https://customer-portal.com/sso",
  "client_id": "123456",
  "code_verifier": "123456"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal ssoCallback
```

With JSONata filter:

```bash
epilot customer-portal ssoCallback --jsonata 'access_token'
```

<details>
<summary>Sample Response</summary>

```json
{
  "access_token": "123456",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "123456",
  "id_token": "123456",
  "scope": "openid email"
}
```

</details>

---

### `getPortalPage`

Fetch a portal page by id

`GET /v2/portal/pages/{id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot customer-portal getPortalPage \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal getPortalPage 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal getPortalPage -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "slug": "dashboard",
  "path": "/dashboard",
  "schema": ["string"],
  "visibility": {
    "is_hidden": true,
    "hidden_in_app": true,
    "start_date": "1970-01-01T00:00:00.000Z",
    "end_date": "1970-01-01T00:00:00.000Z",
    "visible_for_targets": ["string"],
    "visible_for_operator": "and",
    "hidden_for_targets": ["string"],
    "hidden_for_operator": "and"
  },
  "content": {},
  "design": {},
  "blocks": {},
  "order": 1,
  "is_system": false,
  "is_detail": false,
  "detail_schema": "contact",
  "show_in_navigation": false,
  "icon_name": "bolt",
  "custom_icon": {
    "file_id": "string",
    "url": "string",
    "name": "string",
    "keep_original_colors": true
  },
  "is_public": true,
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "is_entry_route": false,
  "is_deleted": false,
  "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "last_modified_at": "2021-02-09T12:41:43.662Z",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "past_routes": ["old-dashboard", "home"],
  "_manifest": ["string"],
  "_lineage_id": "string",
  "detached_lineage_ids": ["string"]
}
```

</details>

---

### `updatePortalPage`

Update a portal page by id. The change is stored as a revision (`Updated via API`) and published in the same call, so ev

`PUT /v2/portal/pages/{id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal updatePortalPage \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With request body:

```bash
epilot customer-portal updatePortalPage \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -d '{
  "slug": "dashboard",
  "path": "/dashboard",
  "schema": ["string"],
  "visibility": {
    "is_hidden": true,
    "hidden_in_app": true,
    "start_date": "1970-01-01T00:00:00.000Z",
    "end_date": "1970-01-01T00:00:00.000Z",
    "visible_for_targets": ["string"],
    "visible_for_operator": "and",
    "hidden_for_targets": ["string"],
    "hidden_for_operator": "and"
  },
  "content": {},
  "design": {},
  "blocks": {},
  "order": 1,
  "is_system": false,
  "is_detail": false,
  "detail_schema": "contact",
  "show_in_navigation": false,
  "icon_name": "bolt",
  "custom_icon": {
    "file_id": "string",
    "url": "string",
    "name": "string",
    "keep_original_colors": true
  },
  "is_public": true,
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "is_entry_route": false,
  "is_deleted": false
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal updatePortalPage 5da0a718-c822-403d-9f5d-20d4584e0528
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal updatePortalPage -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal updatePortalPage -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "slug": "dashboard",
  "path": "/dashboard",
  "schema": ["string"],
  "visibility": {
    "is_hidden": true,
    "hidden_in_app": true,
    "start_date": "1970-01-01T00:00:00.000Z",
    "end_date": "1970-01-01T00:00:00.000Z",
    "visible_for_targets": ["string"],
    "visible_for_operator": "and",
    "hidden_for_targets": ["string"],
    "hidden_for_operator": "and"
  },
  "content": {},
  "design": {},
  "blocks": {},
  "order": 1,
  "is_system": false,
  "is_detail": false,
  "detail_schema": "contact",
  "show_in_navigation": false,
  "icon_name": "bolt",
  "custom_icon": {
    "file_id": "string",
    "url": "string",
    "name": "string",
    "keep_original_colors": true
  },
  "is_public": true,
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "is_entry_route": false,
  "is_deleted": false,
  "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "last_modified_at": "2021-02-09T12:41:43.662Z",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "past_routes": ["old-dashboard", "home"],
  "_manifest": ["string"],
  "_lineage_id": "string",
  "detached_lineage_ids": ["string"]
}
```

</details>

---

### `deletePortalPage`

Delete a portal page by id. The change is stored as a revision (`Updated via API`) and published in the same call, so ev

`DELETE /v2/portal/pages/{id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot customer-portal deletePortalPage \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal deletePortalPage 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal deletePortalPage -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

---

### `detachPortalPage`

Detach a blueprint-managed page from its blueprint. The page and all of its blocks become local (editable, no longer upd

`POST /v2/portal/pages/{id}/detach`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot customer-portal detachPortalPage \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal detachPortalPage 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal detachPortalPage -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "slug": "dashboard",
  "path": "/dashboard",
  "schema": ["string"],
  "visibility": {
    "is_hidden": true,
    "hidden_in_app": true,
    "start_date": "1970-01-01T00:00:00.000Z",
    "end_date": "1970-01-01T00:00:00.000Z",
    "visible_for_targets": ["string"],
    "visible_for_operator": "and",
    "hidden_for_targets": ["string"],
    "hidden_for_operator": "and"
  },
  "content": {},
  "design": {},
  "blocks": {},
  "order": 1,
  "is_system": false,
  "is_detail": false,
  "detail_schema": "contact",
  "show_in_navigation": false,
  "icon_name": "bolt",
  "custom_icon": {
    "file_id": "string",
    "url": "string",
    "name": "string",
    "keep_original_colors": true
  },
  "is_public": true,
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "is_entry_route": false,
  "is_deleted": false,
  "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "last_modified_at": "2021-02-09T12:41:43.662Z",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "past_routes": ["old-dashboard", "home"],
  "_manifest": ["string"],
  "_lineage_id": "string",
  "detached_lineage_ids": ["string"]
}
```

</details>

---

### `detachPortalPageBlock`

Detach a blueprint-managed block. The block becomes the customer's and its lineage is tombstoned on the page so future s

`POST /v2/portal/pages/{id}/blocks/{block_id}/detach`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |
| `block_id` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot customer-portal detachPortalPageBlock \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p block_id=c495fef9-eeca-4019-a989-8390dcd9825b
```

Using positional args for path parameters:

```bash
epilot customer-portal detachPortalPageBlock 5da0a718-c822-403d-9f5d-20d4584e0528 c495fef9-eeca-4019-a989-8390dcd9825b
```

With JSONata filter:

```bash
epilot customer-portal detachPortalPageBlock -p id=5da0a718-c822-403d-9f5d-20d4584e0528 -p block_id=c495fef9-eeca-4019-a989-8390dcd9825b --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "props": {
    "visibility": {
      "is_hidden": true,
      "hidden_on_mobile": true,
      "hidden_on_desktop": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {}
  },
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "type": "tab",
  "order": 1,
  "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "_manifest": ["string"],
  "_lineage_id": "string",
  "_level": "string"
}
```

</details>

---

### `getPortalPages`

Fetch all portal pages

`GET /v2/portal/pages`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `domain` | query | string | Yes |  |
| `fields` | query | string | No | The fields to include in the response |
| `filter` | query | string | No | The filter to apply to the response |
| `contract_id` | query | string (uuid) | No | Contract context for blocks. Use context_entities instead. |
| `context_entities` | query | object[] | No | If the request is in a context of certain entities (i.e. the user in in a context of a specific contract), pages can be customized for that. Portal User and Contact entities are automatically part of  |

**Sample Call**

```bash
epilot customer-portal getPortalPages \
  -p domain=customer-portal.epilot.io
```

With JSONata filter:

```bash
epilot customer-portal getPortalPages -p domain=customer-portal.epilot.io --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
[
  {
    "slug": "dashboard",
    "path": "/dashboard",
    "schema": ["string"],
    "visibility": {
      "is_hidden": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {},
    "blocks": {},
    "order": 1,
    "is_system": false,
    "is_detail": false,
    "detail_schema": "contact",
    "show_in_navigation": false,
    "icon_name": "bolt",
    "custom_icon": {
      "file_id": "string",
      "url": "string",
      "name": "string",
      "keep_original_colors": true
    },
    "is_public": true,
    "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "is_entry_route": false,
    "is_deleted": false,
    "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "last_modified_at": "2021-02-09T12:41:43.662Z",
    "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
    "past_routes": ["old-dashboard", "home"],
    "_manifest": ["string"],
    "_lineage_id": "string",
    "detached_lineage_ids": ["string"]
  }
]
```

</details>

---

### `createPortalPage`

Create a new portal page. The change is stored as a revision (`Updated via API`) and published in the same call, so ever

`POST /v2/portal/pages`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `domain` | query | string | Yes |  |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal createPortalPage \
  -p domain=customer-portal.epilot.io
```

With request body:

```bash
epilot customer-portal createPortalPage \
  -p domain=customer-portal.epilot.io \
  -d '{
  "slug": "dashboard",
  "path": "/dashboard",
  "schema": ["string"],
  "visibility": {
    "is_hidden": true,
    "hidden_in_app": true,
    "start_date": "1970-01-01T00:00:00.000Z",
    "end_date": "1970-01-01T00:00:00.000Z",
    "visible_for_targets": ["string"],
    "visible_for_operator": "and",
    "hidden_for_targets": ["string"],
    "hidden_for_operator": "and"
  },
  "content": {},
  "design": {},
  "blocks": {},
  "order": 1,
  "is_system": false,
  "is_detail": false,
  "detail_schema": "contact",
  "show_in_navigation": false,
  "icon_name": "bolt",
  "custom_icon": {
    "file_id": "string",
    "url": "string",
    "name": "string",
    "keep_original_colors": true
  },
  "is_public": true,
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "is_entry_route": false,
  "is_deleted": false
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createPortalPage -p domain=customer-portal.epilot.io
```

With JSONata filter:

```bash
epilot customer-portal createPortalPage -p domain=customer-portal.epilot.io --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "slug": "dashboard",
  "path": "/dashboard",
  "schema": ["string"],
  "visibility": {
    "is_hidden": true,
    "hidden_in_app": true,
    "start_date": "1970-01-01T00:00:00.000Z",
    "end_date": "1970-01-01T00:00:00.000Z",
    "visible_for_targets": ["string"],
    "visible_for_operator": "and",
    "hidden_for_targets": ["string"],
    "hidden_for_operator": "and"
  },
  "content": {},
  "design": {},
  "blocks": {},
  "order": 1,
  "is_system": false,
  "is_detail": false,
  "detail_schema": "contact",
  "show_in_navigation": false,
  "icon_name": "bolt",
  "custom_icon": {
    "file_id": "string",
    "url": "string",
    "name": "string",
    "keep_original_colors": true
  },
  "is_public": true,
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "is_entry_route": false,
  "is_deleted": false,
  "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "last_modified_at": "2021-02-09T12:41:43.662Z",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "past_routes": ["old-dashboard", "home"],
  "_manifest": ["string"],
  "_lineage_id": "string",
  "detached_lineage_ids": ["string"]
}
```

</details>

---

### `getPublicPages`

Fetch all public portal pages

`GET /v2/portal/public/pages`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `domain` | query | string | Yes |  |
| `fields` | query | string | No | The fields to include in the response |
| `filter` | query | string | No | The filter to apply to the response |

**Sample Call**

```bash
epilot customer-portal getPublicPages \
  -p domain=customer-portal.epilot.io
```

With JSONata filter:

```bash
epilot customer-portal getPublicPages -p domain=customer-portal.epilot.io --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
[
  {
    "slug": "dashboard",
    "path": "/dashboard",
    "schema": ["string"],
    "visibility": {
      "is_hidden": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {},
    "blocks": {},
    "order": 1,
    "is_system": false,
    "is_detail": false,
    "detail_schema": "contact",
    "show_in_navigation": false,
    "icon_name": "bolt",
    "custom_icon": {
      "file_id": "string",
      "url": "string",
      "name": "string",
      "keep_original_colors": true
    },
    "is_public": true,
    "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "is_entry_route": false,
    "is_deleted": false,
    "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "last_modified_at": "2021-02-09T12:41:43.662Z",
    "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
    "past_routes": ["old-dashboard", "home"],
    "_manifest": ["string"],
    "_lineage_id": "string",
    "detached_lineage_ids": ["string"]
  }
]
```

</details>

---

### `interpolatePortalPages`

Interpolate template variables in portal pages without reading from the database. Accepts pages in the request body and 

`POST /v2/portal/pages/interpolate`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal interpolatePortalPages
```

With request body:

```bash
epilot customer-portal interpolatePortalPages \
  -d '{
  "pages": [
    {
      "slug": "dashboard",
      "path": "/dashboard",
      "schema": ["string"],
      "visibility": {
        "is_hidden": true,
        "hidden_in_app": true,
        "start_date": "1970-01-01T00:00:00.000Z",
        "end_date": "1970-01-01T00:00:00.000Z",
        "visible_for_targets": ["string"],
        "visible_for_operator": "and",
        "hidden_for_targets": ["string"],
        "hidden_for_operator": "and"
      },
      "content": {},
      "design": {},
      "blocks": {},
      "order": 1,
      "is_system": false,
      "is_detail": false,
      "detail_schema": "contact",
      "show_in_navigation": false,
      "icon_name": "bolt",
      "custom_icon": {
        "file_id": "string",
        "url": "string",
        "name": "string",
        "keep_original_colors": true
      },
      "is_public": true,
      "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "is_entry_route": false,
      "is_deleted": false,
      "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "last_modified_at": "2021-02-09T12:41:43.662Z",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "past_routes": ["old-dashboard", "home"],
      "_manifest": ["string"],
      "_lineage_id": "string",
      "detached_lineage_ids": ["string"]
    }
  ],
  "context_entities": [
    {
      "entity_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "entity_schema": "contract"
    }
  ],
  "evaluate_targeting": true
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal interpolatePortalPages
```

With JSONata filter:

```bash
epilot customer-portal interpolatePortalPages --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
[
  {
    "slug": "dashboard",
    "path": "/dashboard",
    "schema": ["string"],
    "visibility": {
      "is_hidden": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {},
    "blocks": {},
    "order": 1,
    "is_system": false,
    "is_detail": false,
    "detail_schema": "contact",
    "show_in_navigation": false,
    "icon_name": "bolt",
    "custom_icon": {
      "file_id": "string",
      "url": "string",
      "name": "string",
      "keep_original_colors": true
    },
    "is_public": true,
    "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "is_entry_route": false,
    "is_deleted": false,
    "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "last_modified_at": "2021-02-09T12:41:43.662Z",
    "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
    "past_routes": ["old-dashboard", "home"],
    "_manifest": ["string"],
    "_lineage_id": "string",
    "detached_lineage_ids": ["string"]
  }
]
```

</details>

---

### `getTriggeredJourney`

Returns the auto-triggered journey configured for the given trigger

`GET /v2/portal/config/triggered-journeys/{trigger_name}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `trigger_name` | path | "FIRST_LOGIN" \| "ACCEPT_ORDER" \| "DECLINE_ORDER" | Yes | The trigger event for the auto-triggered journey |
| `context_entities` | query | object[] | No | Additional entities to include in the resolution context (e.g. the order being accepted at trigger time). Portal User and Contact entities are automatically part of the context. |

**Sample Call**

```bash
epilot customer-portal getTriggeredJourney \
  -p trigger_name=example
```

Using positional args for path parameters:

```bash
epilot customer-portal getTriggeredJourney example
```

With JSONata filter:

```bash
epilot customer-portal getTriggeredJourney -p trigger_name=example --jsonata 'trigger_name'
```

<details>
<summary>Sample Response</summary>

```json
{
  "trigger_name": "FIRST_LOGIN",
  "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "context_params": [
    {
      "key": "string",
      "value": "string"
    }
  ]
}
```

</details>

---

### `getDefaultPages`

Fetch all default portal pages

`GET /v2/portal/pages/default`

**Sample Call**

```bash
epilot customer-portal getDefaultPages
```

With JSONata filter:

```bash
epilot customer-portal getDefaultPages --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
[
  {
    "slug": "dashboard",
    "path": "/dashboard",
    "schema": ["string"],
    "visibility": {
      "is_hidden": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {},
    "blocks": {},
    "order": 1,
    "is_system": false,
    "is_detail": false,
    "detail_schema": "contact",
    "show_in_navigation": false,
    "icon_name": "bolt",
    "custom_icon": {
      "file_id": "string",
      "url": "string",
      "name": "string",
      "keep_original_colors": true
    },
    "is_public": true,
    "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "is_entry_route": false,
    "is_deleted": false,
    "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "last_modified_at": "2021-02-09T12:41:43.662Z",
    "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
    "past_routes": ["old-dashboard", "home"],
    "_manifest": ["string"],
    "_lineage_id": "string",
    "detached_lineage_ids": ["string"]
  }
]
```

</details>

---

### `getPortalPageBlocks`

Fetch all portal page blocks

`GET /v2/portal/pages/{id}/blocks`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot customer-portal getPortalPageBlocks \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal getPortalPageBlocks 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal getPortalPageBlocks -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
[
  {
    "props": {
      "visibility": {
        "is_hidden": true,
        "hidden_on_mobile": true,
        "hidden_on_desktop": true,
        "hidden_in_app": true,
        "start_date": "1970-01-01T00:00:00.000Z",
        "end_date": "1970-01-01T00:00:00.000Z",
        "visible_for_targets": ["string"],
        "visible_for_operator": "and",
        "hidden_for_targets": ["string"],
        "hidden_for_operator": "and"
      },
      "content": {},
      "design": {}
    },
    "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "type": "tab",
    "order": 1,
    "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
    "_manifest": ["string"],
    "_lineage_id": "string",
    "_level": "string"
  }
]
```

</details>

---

### `createPortalPageBlock`

Create a new portal page block. The change is stored as a revision (`Updated via API`) and published in the same call, s

`POST /v2/portal/pages/{id}/blocks`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal createPortalPageBlock \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With request body:

```bash
epilot customer-portal createPortalPageBlock \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -d '{
  "props": {
    "visibility": {
      "is_hidden": true,
      "hidden_on_mobile": true,
      "hidden_on_desktop": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {}
  },
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "type": "tab",
  "order": 1
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal createPortalPageBlock 5da0a718-c822-403d-9f5d-20d4584e0528
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createPortalPageBlock -p id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal createPortalPageBlock -p id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "props": {
    "visibility": {
      "is_hidden": true,
      "hidden_on_mobile": true,
      "hidden_on_desktop": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {}
  },
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "type": "tab",
  "order": 1,
  "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "_manifest": ["string"],
  "_lineage_id": "string",
  "_level": "string"
}
```

</details>

---

### `getPortalPageBlock`

Fetch a portal page block by id

`GET /v2/portal/pages/{id}/blocks/{block_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |
| `block_id` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot customer-portal getPortalPageBlock \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p block_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal getPortalPageBlock 5da0a718-c822-403d-9f5d-20d4584e0528 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal getPortalPageBlock -p id=5da0a718-c822-403d-9f5d-20d4584e0528 -p block_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "props": {
    "visibility": {
      "is_hidden": true,
      "hidden_on_mobile": true,
      "hidden_on_desktop": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {}
  },
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "type": "tab",
  "order": 1,
  "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "_manifest": ["string"],
  "_lineage_id": "string",
  "_level": "string"
}
```

</details>

---

### `updatePortalPageBlock`

Update a portal page block by id. The change is stored as a revision (`Updated via API`) and published in the same call,

`PUT /v2/portal/pages/{id}/blocks/{block_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |
| `block_id` | path | string (uuid) | Yes |  |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal updatePortalPageBlock \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p block_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With request body:

```bash
epilot customer-portal updatePortalPageBlock \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p block_id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -d '{
  "props": {
    "visibility": {
      "is_hidden": true,
      "hidden_on_mobile": true,
      "hidden_on_desktop": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {}
  },
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "type": "tab",
  "order": 1
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal updatePortalPageBlock 5da0a718-c822-403d-9f5d-20d4584e0528 5da0a718-c822-403d-9f5d-20d4584e0528
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal updatePortalPageBlock -p id=5da0a718-c822-403d-9f5d-20d4584e0528 -p block_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal updatePortalPageBlock -p id=5da0a718-c822-403d-9f5d-20d4584e0528 -p block_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "props": {
    "visibility": {
      "is_hidden": true,
      "hidden_on_mobile": true,
      "hidden_on_desktop": true,
      "hidden_in_app": true,
      "start_date": "1970-01-01T00:00:00.000Z",
      "end_date": "1970-01-01T00:00:00.000Z",
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    },
    "content": {},
    "design": {}
  },
  "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "type": "tab",
  "order": 1,
  "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
  "_manifest": ["string"],
  "_lineage_id": "string",
  "_level": "string"
}
```

</details>

---

### `deletePortalPageBlock`

Delete a portal page block by id. The change is stored as a revision (`Updated via API`) and published in the same call,

`DELETE /v2/portal/pages/{id}/blocks/{block_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | string (uuid) | Yes |  |
| `block_id` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot customer-portal deletePortalPageBlock \
  -p id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p block_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal deletePortalPageBlock 5da0a718-c822-403d-9f5d-20d4584e0528 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal deletePortalPageBlock -p id=5da0a718-c822-403d-9f5d-20d4584e0528 -p block_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

---

### `getUserEntryPoint`

Get the entry point for the user

`GET /v2/portal/public/user/entry-point`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `email` | query | string | Yes |  |
| `domain` | query | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal getUserEntryPoint \
  -p email=user@example.com \
  -p domain=customer-portal.epilot.io
```

With JSONata filter:

```bash
epilot customer-portal getUserEntryPoint -p email=user@example.com -p domain=customer-portal.epilot.io --jsonata 'user_exists'
```

<details>
<summary>Sample Response</summary>

```json
{
  "user_exists": true,
  "entry_point": "PASSWORD",
  "preferred_sso_providers": ["office-365-login"],
  "is_soft_deleted": true
}
```

</details>

---

### `completeTemporaryPassword`

Replaces a portal user's temporary password with the password they chose.

`POST /v3/portal/public/user/temporary-password/complete`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal completeTemporaryPassword
```

With request body:

```bash
epilot customer-portal completeTemporaryPassword \
  -d '{
  "org_id": "123",
  "portal_id": "7hj28akg-97fb-4f5c-b2a1-3e4fbc1d8c7a",
  "email": "user@example.com",
  "temporary_password": "string",
  "new_password": "string"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal completeTemporaryPassword
```

With JSONata filter:

```bash
epilot customer-portal completeTemporaryPassword --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Password set successfully."
}
```

</details>

---

### `resendTemporaryPasswordLink`

Sends a fresh set-password link to a portal user whose link has expired. A new link is only sent when the temporary pass

`POST /v3/portal/public/user/temporary-password/resend`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal resendTemporaryPasswordLink
```

With request body:

```bash
epilot customer-portal resendTemporaryPasswordLink \
  -d '{
  "org_id": "123",
  "portal_id": "7hj28akg-97fb-4f5c-b2a1-3e4fbc1d8c7a",
  "email": "user@example.com",
  "temporary_password": "string"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal resendTemporaryPasswordLink
```

With JSONata filter:

```bash
epilot customer-portal resendTemporaryPasswordLink --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "If the link has expired, a new one has been sent."
}
```

</details>

---

### `updateCampaignPortalBlockStatus`

Updates the status of a campaign portal block for multiple recipients.

`PUT /v2/portal/campaign/{campaign_id}/entity:status`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `campaign_id` | path | string | Yes | ID of the campaign |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal updateCampaignPortalBlockStatus \
  -p campaign_id=123e4567-e89b-12d3-a456-426614174000 \
  -d '{"status":"seen","entity_refs":[{"entity_id":"5da0a718-c822-403d-9f5d-20d4584e0528","entity_schema":"string"}]}'
```

Using positional args for path parameters:

```bash
epilot customer-portal updateCampaignPortalBlockStatus 123e4567-e89b-12d3-a456-426614174000
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal updateCampaignPortalBlockStatus -p campaign_id=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal updateCampaignPortalBlockStatus -p campaign_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'success'
```

<details>
<summary>Sample Response</summary>

```json
{
  "success": true,
  "updated": 2,
  "failed": 0,
  "total": 2
}
```

</details>

---

### `listPortalNotificationCategories`

Lists the organization's notification categories in the portal shape, for the per-category notification preferences and 

`GET /v2/portal/notification-categories`

**Sample Call**

```bash
epilot customer-portal listPortalNotificationCategories
```

With JSONata filter:

```bash
epilot customer-portal listPortalNotificationCategories --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

```json
{
  "results": [
    {
      "id": "invoices_payments",
      "name": "Invoices and payments",
      "description": "New invoice, payment received, payment reminder",
      "preset": true,
      "channels": {
        "email": false,
        "in_app": true
      }
    }
  ]
}
```

</details>

---

### `listPortalNotifications`

Lists the 360 notifications addressed to the authenticated portal user, newest first. The organization and the portal us

`GET /v2/portal/notifications`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `cursor` | query | string | No | Base64 encoded cursor returned by a previous call, used for pagination. |
| `limit` | query | number | No | The maximum number of notifications to return. |
| `block_id` | query | string | No | Id of the `notifications` block the notifications are listed in. Only the notifications of the events that block's own `notification_triggers` react to are returned (matched on the `trigger_type:entit |

**Sample Call**

```bash
epilot customer-portal listPortalNotifications
```

With JSONata filter:

```bash
epilot customer-portal listPortalNotifications --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

```json
{
  "cursor": "string",
  "total_unread": 0,
  "results": [
    {
      "id": "1234567890",
      "notification_id": 1234567890,
      "type": "workflow_step_overdue",
      "title": {
        "en": "string",
        "de": "string"
      },
      "message": {
        "en": "string",
        "de": "string"
      },
      "created_at": "1970-01-01T00:00:00.000Z",
      "read": false,
      "trigger_key": "entity_added:contract:0d3a1f2b-9b4e-4c53-8a35-0c5f1a7d2e61",
      "redirect_url": "string",
      "category": "invoices_payments",
      "call_to_action": {
        "type": "journey",
        "journey_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        "label": "Zählerstand melden",
        "context_params": [
          {
            "key": "wf_execution_id",
            "value": "7b6f0e2c-1d1a-4c2c-9f0e-3f2a1c4d5e6f"
          }
        ],
        "task": {
          "flow_execution_id": "7b6f0e2c-1d1a-4c2c-9f0e-3f2a1c4d5e6f",
          "task_id": "2mukrc46bqq",
          "entity_id": "string",
          "entity_schema": "contract",
          "mode": "fill",
          "create_submission": true
        }
      }
    }
  ]
}
```

</details>

---

### `getPortalNotificationsUnreadCount`

Returns the number of unread notifications for the authenticated portal user.

`GET /v2/portal/notifications/unread-count`

**Sample Call**

```bash
epilot customer-portal getPortalNotificationsUnreadCount
```

With JSONata filter:

```bash
epilot customer-portal getPortalNotificationsUnreadCount --jsonata 'count'
```

<details>
<summary>Sample Response</summary>

```json
{
  "count": 3
}
```

</details>

---

### `markAllPortalNotificationsRead`

Marks all notifications of the authenticated portal user as read.

`PUT /v2/portal/notifications/read-all`

**Sample Call**

```bash
epilot customer-portal markAllPortalNotificationsRead
```

With JSONata filter:

```bash
epilot customer-portal markAllPortalNotificationsRead --jsonata '$'
```

---

### `markPortalNotificationRead`

Marks a single notification of the authenticated portal user as read.

`PUT /v2/portal/notifications/{id}/read`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `id` | path | number | Yes | Numeric id of the notification to mark as read. |

**Sample Call**

```bash
epilot customer-portal markPortalNotificationRead \
  -p id=1
```

Using positional args for path parameters:

```bash
epilot customer-portal markPortalNotificationRead 1
```

With JSONata filter:

```bash
epilot customer-portal markPortalNotificationRead -p id=1 --jsonata '$'
```

---

### `updateNotificationsStatus`

Updates the statuses of multiple notifications at once.

`PUT /v2/portal/notifications/entity:status`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal updateNotificationsStatus \
  -d '{"notifications":[{"id":"string","status":"read"}]}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal updateNotificationsStatus
```

With JSONata filter:

```bash
epilot customer-portal updateNotificationsStatus --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Notifications status updated successfully."
}
```

</details>

---

### `deRegisterMLoginUser`

Deregisters a user from the M Login client

`DELETE /v2/portal/public/m-login/deregister/{client_id}/{user_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `client_id` | path | string | Yes | Client ID |
| `user_id` | path | string | Yes | User ID |

**Sample Call**

```bash
epilot customer-portal deRegisterMLoginUser \
  -p client_id=123e4567-e89b-12d3-a456-426614174000 \
  -p user_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal deRegisterMLoginUser 123e4567-e89b-12d3-a456-426614174000 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal deRegisterMLoginUser -p client_id=123e4567-e89b-12d3-a456-426614174000 -p user_id=123e4567-e89b-12d3-a456-426614174000 --jsonata '$'
```

---

### `notifyMLoginInterestChange`

Notifies the interest change of a user in the M Login client

`POST /v2/portal/public/m-login/notify-interest-change/{client_id}/{user_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `client_id` | path | string | Yes | Client ID |
| `user_id` | path | string | Yes | User ID |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal notifyMLoginInterestChange \
  -p client_id=123e4567-e89b-12d3-a456-426614174000 \
  -p user_id=123e4567-e89b-12d3-a456-426614174000
```

With request body:

```bash
epilot customer-portal notifyMLoginInterestChange \
  -p client_id=123e4567-e89b-12d3-a456-426614174000 \
  -p user_id=123e4567-e89b-12d3-a456-426614174000 \
  -d '{
  "resource_id": "string",
  "user_id": "string",
  "interest_tag": "string",
  "action": "string",
  "resource": {
    "resource_id": "string",
    "description": "string",
    "contact": "string",
    "kind": "string"
  }
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal notifyMLoginInterestChange 123e4567-e89b-12d3-a456-426614174000 123e4567-e89b-12d3-a456-426614174000
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal notifyMLoginInterestChange -p client_id=123e4567-e89b-12d3-a456-426614174000 -p user_id=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal notifyMLoginInterestChange -p client_id=123e4567-e89b-12d3-a456-426614174000 -p user_id=123e4567-e89b-12d3-a456-426614174000 --jsonata '$'
```

---

### `createPortalConfig`

Creates a new portal configuration. Only `name` and `origin` are required; keys left out

`POST /v3/portal/config`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal createPortalConfig
```

With request body:

```bash
epilot customer-portal createPortalConfig \
  -d '{
  "entity_actions": [
    {
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "slug": "contact",
      "action_Label": {}
    }
  ],
  "extensions": [
    {
      "id": "string",
      "status": "installed",
      "options": {}
    }
  ],
  "extension_hooks": {},
  "default_user_to_notify": {
    "onPendingUser": [
      {}
    ]
  },
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z"
    }
  ],
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-1.ecp.epilot.io",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "global_blocks": {},
  "pages": [
    {
      "slug": "dashboard",
      "path": "/dashboard",
      "schema": ["string"],
      "visibility": {},
      "content": {},
      "design": {},
      "blocks": {},
      "order": 1,
      "is_system": false,
      "is_detail": false,
      "detail_schema": "contact",
      "show_in_navigation": false,
      "icon_name": "bolt",
      "custom_icon": {},
      "is_public": true,
      "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "is_entry_route": false,
      "is_deleted": false
    }
  ]
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createPortalConfig
```

With JSONata filter:

```bash
epilot customer-portal createPortalConfig --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "entity_actions": [
    {
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "slug": "contact",
      "action_Label": {}
    }
  ],
  "extensions": [
    {
      "id": "string",
      "status": "installed",
      "options": {}
    }
  ],
  "extension_hooks": {},
  "default_user_to_notify": {
    "onPendingUser": [
      {}
    ]
  },
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z",
      "debug_mode": false
    }
  ],
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-1.ecp.epilot.io",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "global_blocks": {},
  "organization_id": 12345,
  "org_settings": {
    "canary": {
      "enabled": true
    },
    "notracking": {
      "enabled": true
    }
  },
  "feature_flags": {},
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ],
  "pages": [
    {
      "slug": "dashboard",
      "path": "/dashboard",
      "schema": ["string"],
      "visibility": {},
      "content": {},
      "design": {},
      "blocks": {},
      "order": 1,
      "is_system": false,
      "is_detail": false,
      "detail_schema": "contact",
      "show_in_navigation": false,
      "icon_name": "bolt",
      "custom_icon": {},
      "is_public": true,
      "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "is_entry_route": false,
      "is_deleted": false,
      "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "last_modified_at": "2021-02-09T12:41:43.662Z",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "past_routes": ["old-dashboard", "home"],
      "_manifest": ["string"],
      "_lineage_id": "string",
      "detached_lineage_ids": ["string"]
    }
  ],
  "validation": {
    "valid": true,
    "findings": [
      {}
    ]
  }
}
```

</details>

---

### `getPortalConfigV3`

Retrieves a specific portal configuration by ID.

`GET /v3/portal/config/{portal_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |

**Sample Call**

```bash
epilot customer-portal getPortalConfigV3 \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal getPortalConfigV3 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal getPortalConfigV3 -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "entity_actions": [
    {
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "slug": "contact",
      "action_Label": {}
    }
  ],
  "extensions": [
    {
      "id": "string",
      "status": "installed",
      "options": {}
    }
  ],
  "extension_hooks": {},
  "default_user_to_notify": {
    "onPendingUser": [
      {}
    ]
  },
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z",
      "debug_mode": false
    }
  ],
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-1.ecp.epilot.io",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "global_blocks": {},
  "organization_id": 12345,
  "org_settings": {
    "canary": {
      "enabled": true
    },
    "notracking": {
      "enabled": true
    }
  },
  "feature_flags": {},
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ],
  "pages": [
    {
      "slug": "dashboard",
      "path": "/dashboard",
      "schema": ["string"],
      "visibility": {},
      "content": {},
      "design": {},
      "blocks": {},
      "order": 1,
      "is_system": false,
      "is_detail": false,
      "detail_schema": "contact",
      "show_in_navigation": false,
      "icon_name": "bolt",
      "custom_icon": {},
      "is_public": true,
      "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "is_entry_route": false,
      "is_deleted": false,
      "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "last_modified_at": "2021-02-09T12:41:43.662Z",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "past_routes": ["old-dashboard", "home"],
      "_manifest": ["string"],
      "_lineage_id": "string",
      "detached_lineage_ids": ["string"]
    }
  ]
}
```

</details>

---

### `putPortalConfig`

Updates a specific portal configuration by ID. The change is stored as a revision (`Updated via API`) and published in t

`PUT /v3/portal/config/{portal_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |
| `page_upsert_mode` | query | "id" \| "slug" | No | Determines how pages are matched for upsert operations:
- `id` (default): Match pages by their ID. Use this when page IDs are stable and known upfront.
- `slug`: Match pages by their slug. When a requ |
| `expected_updated_at` | query | string (date-time) | No | The portal config's `_updated_at` as you read it. Send it when the request body is a config you read earlier and changed:
the write is refused with `409` (`reason: PORTAL_CHANGED`) when the portal cha |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal putPortalConfig \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With request body:

```bash
epilot customer-portal putPortalConfig \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -d '{
  "entity_actions": [
    {
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "slug": "contact",
      "action_Label": {}
    }
  ],
  "extensions": [
    {
      "id": "string",
      "status": "installed",
      "options": {}
    }
  ],
  "extension_hooks": {},
  "default_user_to_notify": {
    "onPendingUser": [
      {}
    ]
  },
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z",
      "debug_mode": false
    }
  ],
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-1.ecp.epilot.io",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "global_blocks": {},
  "organization_id": 12345,
  "org_settings": {
    "canary": {
      "enabled": true
    },
    "notracking": {
      "enabled": true
    }
  },
  "feature_flags": {},
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ],
  "pages": [
    {
      "slug": "dashboard",
      "path": "/dashboard",
      "schema": ["string"],
      "visibility": {},
      "content": {},
      "design": {},
      "blocks": {},
      "order": 1,
      "is_system": false,
      "is_detail": false,
      "detail_schema": "contact",
      "show_in_navigation": false,
      "icon_name": "bolt",
      "custom_icon": {},
      "is_public": true,
      "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "is_entry_route": false,
      "is_deleted": false,
      "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "last_modified_at": "2021-02-09T12:41:43.662Z",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "past_routes": ["old-dashboard", "home"],
      "_manifest": ["string"],
      "_lineage_id": "string",
      "detached_lineage_ids": ["string"]
    }
  ]
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal putPortalConfig 5da0a718-c822-403d-9f5d-20d4584e0528
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal putPortalConfig -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal putPortalConfig -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "entity_actions": [
    {
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "slug": "contact",
      "action_Label": {}
    }
  ],
  "extensions": [
    {
      "id": "string",
      "status": "installed",
      "options": {}
    }
  ],
  "extension_hooks": {},
  "default_user_to_notify": {
    "onPendingUser": [
      {}
    ]
  },
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z",
      "debug_mode": false
    }
  ],
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-1.ecp.epilot.io",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "global_blocks": {},
  "organization_id": 12345,
  "org_settings": {
    "canary": {
      "enabled": true
    },
    "notracking": {
      "enabled": true
    }
  },
  "feature_flags": {},
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ],
  "pages": [
    {
      "slug": "dashboard",
      "path": "/dashboard",
      "schema": ["string"],
      "visibility": {},
      "content": {},
      "design": {},
      "blocks": {},
      "order": 1,
      "is_system": false,
      "is_detail": false,
      "detail_schema": "contact",
      "show_in_navigation": false,
      "icon_name": "bolt",
      "custom_icon": {},
      "is_public": true,
      "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "is_entry_route": false,
      "is_deleted": false,
      "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "last_modified_at": "2021-02-09T12:41:43.662Z",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "past_routes": ["old-dashboard", "home"],
      "_manifest": ["string"],
      "_lineage_id": "string",
      "detached_lineage_ids": ["string"]
    }
  ],
  "validation": {
    "valid": true,
    "findings": [
      {}
    ]
  }
}
```

</details>

---

### `deletePortalConfig`

Deletes a specific portal configuration by ID, together with everything the portal owns:

`DELETE /v3/portal/config/{portal_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |

**Sample Call**

```bash
epilot customer-portal deletePortalConfig \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal deletePortalConfig 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal deletePortalConfig -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

---

### `listPortalRevisions`

Lists a portal's revision history, newest first. Metadata only — no config blob, no page bodies. `is_published` says whe

`GET /v3/portal/config/{portal_id}/revisions`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |
| `limit` | query | number | No | Maximum number of revisions to return |
| `cursor` | query | string | No | Opaque pagination cursor, taken from a previous response's `next_cursor` |

**Sample Call**

```bash
epilot customer-portal listPortalRevisions \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

Using positional args for path parameters:

```bash
epilot customer-portal listPortalRevisions 5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal listPortalRevisions -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

```json
{
  "results": [
    {
      "revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
      "created_at": "1970-01-01T00:00:00.000Z",
      "created_by": "string",
      "created_by_actor": {
        "type": "agent",
        "name": "Claude",
        "on_behalf_of": "string",
        "purpose": "string",
        "host": "string"
      },
      "name": "FAQ page launch",
      "description": "string",
      "source": {
        "type": "blueprint_sync",
        "blueprint_title": "string"
      },
      "page_count": 0,
      "published_at": "1970-01-01T00:00:00.000Z",
      "published_by": "string",
      "published_by_actor": {
        "type": "agent",
        "name": "Claude",
        "on_behalf_of": "string",
        "purpose": "string",
        "host": "string"
      },
      "is_published": true
    }
  ],
  "next_cursor": "string"
}
```

</details>

---

### `createPortalRevision`

Creates a new revision — a complete, immutable snapshot of the portal's configuration, pages and email templates. Nothin

`POST /v3/portal/config/{portal_id}/revisions`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal createPortalRevision \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With request body:

```bash
epilot customer-portal createPortalRevision \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -d '{
  "entity_actions": [
    {
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "slug": "contact",
      "action_Label": {}
    }
  ],
  "extensions": [
    {
      "id": "string",
      "status": "installed",
      "options": {}
    }
  ],
  "extension_hooks": {},
  "default_user_to_notify": {
    "onPendingUser": [
      {}
    ]
  },
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z"
    }
  ],
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-1.ecp.epilot.io",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "global_blocks": {},
  "based_on_revision_id": "string",
  "base_published_revision_id": "string",
  "revision_source": {
    "type": "blueprint_sync",
    "blueprint_title": "string"
  },
  "publish": {
    "name": "string",
    "description": "string",
    "force": false
  },
  "pages": [
    {
      "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "slug": "dashboard",
      "order": 0,
      "blocks": {}
    }
  ]
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal createPortalRevision 5da0a718-c822-403d-9f5d-20d4584e0528
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal createPortalRevision -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal createPortalRevision -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "created_by_actor": {
    "type": "agent",
    "name": "Claude",
    "on_behalf_of": "string",
    "purpose": "string",
    "host": "string"
  },
  "name": "FAQ page launch",
  "description": "string",
  "source": {
    "type": "blueprint_sync",
    "blueprint_title": "string"
  },
  "page_count": 0,
  "published_at": "1970-01-01T00:00:00.000Z",
  "published_by": "string",
  "published_by_actor": {
    "type": "agent",
    "name": "Claude",
    "on_behalf_of": "string",
    "purpose": "string",
    "host": "string"
  },
  "is_published": true,
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z"
    }
  ],
  "published": {
    "revision_id": "string",
    "published_at": "1970-01-01T00:00:00.000Z",
    "published_by": "string",
    "published_by_actor": {
      "type": "agent",
      "name": "Claude",
      "on_behalf_of": "string",
      "purpose": "string",
      "host": "string"
    },
    "name": "FAQ page launch",
    "post_publish_warnings": ["string"],
    "held_back": ["allowed_entities_change"],
    "validation": {
      "valid": true,
      "findings": []
    }
  },
  "validation": {
    "valid": true,
    "findings": [
      {}
    ]
  }
}
```

</details>

---

### `getPortalRevision`

Returns the full content of one revision: the snapshotted config, its pages (in the live `Page` shape), email templates 

`GET /v3/portal/config/{portal_id}/revisions/{revision_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |
| `revision_id` | path | string | Yes | Revision ID. Contains `:` characters — percent-encode it. |

**Sample Call**

```bash
epilot customer-portal getPortalRevision \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p revision_id=2026-08-25T14:03:11.482Z-a7f3c1d9
```

Using positional args for path parameters:

```bash
epilot customer-portal getPortalRevision 5da0a718-c822-403d-9f5d-20d4584e0528 2026-08-25T14:03:11.482Z-a7f3c1d9
```

With JSONata filter:

```bash
epilot customer-portal getPortalRevision -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 -p revision_id=2026-08-25T14:03:11.482Z-a7f3c1d9 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "created_by_actor": {
    "type": "agent",
    "name": "Claude",
    "on_behalf_of": "string",
    "purpose": "string",
    "host": "string"
  },
  "name": "FAQ page launch",
  "description": "string",
  "source": {
    "type": "blueprint_sync",
    "blueprint_title": "string"
  },
  "page_count": 0,
  "published_at": "1970-01-01T00:00:00.000Z",
  "published_by": "string",
  "published_by_actor": {
    "type": "agent",
    "name": "Claude",
    "on_behalf_of": "string",
    "purpose": "string",
    "host": "string"
  },
  "is_published": true,
  "config": {},
  "pages": [
    {
      "slug": "dashboard",
      "path": "/dashboard",
      "schema": ["string"],
      "visibility": {},
      "content": {},
      "design": {},
      "blocks": {},
      "order": 1,
      "is_system": false,
      "is_detail": false,
      "detail_schema": "contact",
      "show_in_navigation": false,
      "icon_name": "bolt",
      "custom_icon": {},
      "is_public": true,
      "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "is_entry_route": false,
      "is_deleted": false,
      "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "last_modified_at": "2021-02-09T12:41:43.662Z",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "past_routes": ["old-dashboard", "home"],
      "_manifest": ["string"],
      "_lineage_id": "string",
      "detached_lineage_ids": ["string"],
      "org_id": "string"
    }
  ],
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z"
    }
  ],
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "email_template_settings": {}
}
```

</details>

---

### `updatePortalRevision`

Renames a revision without publishing it. Any revision can be renamed, published or not. Only the revision's `name` chan

`PATCH /v3/portal/config/{portal_id}/revisions/{revision_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |
| `revision_id` | path | string | Yes | Revision ID. Contains `:` characters, so percent-encode it. |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal updatePortalRevision \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p revision_id=2026-08-25T14:03:11.482Z-a7f3c1d9 \
  -d '{"name":"FAQ page launch"}'
```

Using positional args for path parameters:

```bash
epilot customer-portal updatePortalRevision 5da0a718-c822-403d-9f5d-20d4584e0528 2026-08-25T14:03:11.482Z-a7f3c1d9
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal updatePortalRevision -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 -p revision_id=2026-08-25T14:03:11.482Z-a7f3c1d9
```

With JSONata filter:

```bash
epilot customer-portal updatePortalRevision -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 -p revision_id=2026-08-25T14:03:11.482Z-a7f3c1d9 --jsonata 'revision_id'
```

<details>
<summary>Sample Response</summary>

```json
{
  "revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "created_by_actor": {
    "type": "agent",
    "name": "Claude",
    "on_behalf_of": "string",
    "purpose": "string",
    "host": "string"
  },
  "name": "FAQ page launch",
  "description": "string",
  "source": {
    "type": "blueprint_sync",
    "blueprint_title": "string"
  },
  "page_count": 0,
  "published_at": "1970-01-01T00:00:00.000Z",
  "published_by": "string",
  "published_by_actor": {
    "type": "agent",
    "name": "Claude",
    "on_behalf_of": "string",
    "purpose": "string",
    "host": "string"
  },
  "is_published": true
}
```

</details>

---

### `createPortalRevisionPreview`

Mints a short-lived preview token for one revision and returns a link that opens the revision inside the real end-custom

`POST /v3/portal/config/{portal_id}/revisions/{revision_id}:preview`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |
| `revision_id` | path | string | Yes | Revision ID. Contains `:` characters — percent-encode it. |

**Sample Call**

```bash
epilot customer-portal createPortalRevisionPreview \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -p revision_id=2026-08-25T14:03:11.482Z-a7f3c1d9
```

Using positional args for path parameters:

```bash
epilot customer-portal createPortalRevisionPreview 5da0a718-c822-403d-9f5d-20d4584e0528 2026-08-25T14:03:11.482Z-a7f3c1d9
```

With JSONata filter:

```bash
epilot customer-portal createPortalRevisionPreview -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 -p revision_id=2026-08-25T14:03:11.482Z-a7f3c1d9 --jsonata 'preview_token'
```

<details>
<summary>Sample Response</summary>

```json
{
  "preview_token": "string",
  "expires_at": "1970-01-01T00:00:00.000Z",
  "url": "https://portal.example.com/?preview_token=eyJhbGciOiJIUzI1NiIs..."
}
```

</details>

---

### `publishPortalRevision`

Makes one revision the portal's live configuration, atomically: either everything below takes effect or nothing does. Pu

`POST /v3/portal/config/{portal_id}/publish`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal publishPortalRevision \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -d '{"revision_id":"2026-08-25T14:03:11.482Z-a7f3c1d9","name":"FAQ page launch","description":"string","force":false}'
```

Using positional args for path parameters:

```bash
epilot customer-portal publishPortalRevision 5da0a718-c822-403d-9f5d-20d4584e0528
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal publishPortalRevision -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal publishPortalRevision -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'revision_id'
```

<details>
<summary>Sample Response</summary>

```json
{
  "revision_id": "string",
  "published_at": "1970-01-01T00:00:00.000Z",
  "published_by": "string",
  "published_by_actor": {
    "type": "agent",
    "name": "Claude",
    "on_behalf_of": "string",
    "purpose": "string",
    "host": "string"
  },
  "name": "FAQ page launch",
  "post_publish_warnings": ["string"],
  "held_back": ["allowed_entities_change"],
  "validation": {
    "valid": true,
    "findings": [
      {
        "code": "BLOCK_PARENT_UNRESOLVED",
        "severity": "error",
        "path": "pages[slug=login].blocks[id=c495fef9-eeca-4019-a989-8390dcd9825b].parentId",
        "message": "string"
      }
    ]
  }
}
```

</details>

---

### `validatePortalConfig`

Dry run: reports what would leave the portal broken (`error`) or degraded (`warning`). Writes nothing, although it is a 

`POST /v3/portal/config/{portal_id}/validate`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | path | string (uuid) | Yes | Portal ID (readonly UUID generated on portal creation) |
| `revision_id` | query | string | No | Validate this saved revision instead of the live portal (it contains `:`, so percent-encode it).
 |
| `page_upsert_mode` | query | "id" \| "slug" | No | How the pages of the request body are matched against the stored pages, as on `putPortalConfig`. |

**Request Body**

**Sample Call**

```bash
epilot customer-portal validatePortalConfig \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With request body:

```bash
epilot customer-portal validatePortalConfig \
  -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 \
  -d '{
  "entity_actions": [
    {
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "slug": "contact",
      "action_Label": {}
    }
  ],
  "extensions": [
    {
      "id": "string",
      "status": "installed",
      "options": {}
    }
  ],
  "extension_hooks": {},
  "default_user_to_notify": {
    "onPendingUser": [
      {}
    ]
  },
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z",
      "debug_mode": false
    }
  ],
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-1.ecp.epilot.io",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "global_blocks": {},
  "organization_id": 12345,
  "org_settings": {
    "canary": {
      "enabled": true
    },
    "notracking": {
      "enabled": true
    }
  },
  "feature_flags": {},
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ],
  "pages": [
    {
      "slug": "dashboard",
      "path": "/dashboard",
      "schema": ["string"],
      "visibility": {},
      "content": {},
      "design": {},
      "blocks": {},
      "order": 1,
      "is_system": false,
      "is_detail": false,
      "detail_schema": "contact",
      "show_in_navigation": false,
      "icon_name": "bolt",
      "custom_icon": {},
      "is_public": true,
      "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "is_entry_route": false,
      "is_deleted": false,
      "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "last_modified_at": "2021-02-09T12:41:43.662Z",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "past_routes": ["old-dashboard", "home"],
      "_manifest": ["string"],
      "_lineage_id": "string",
      "detached_lineage_ids": ["string"]
    }
  ]
}'
```

Using positional args for path parameters:

```bash
epilot customer-portal validatePortalConfig 5da0a718-c822-403d-9f5d-20d4584e0528
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal validatePortalConfig -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528
```

With JSONata filter:

```bash
epilot customer-portal validatePortalConfig -p portal_id=5da0a718-c822-403d-9f5d-20d4584e0528 --jsonata 'valid'
```

<details>
<summary>Sample Response</summary>

```json
{
  "valid": true,
  "findings": [
    {
      "code": "BLOCK_PARENT_UNRESOLVED",
      "severity": "error",
      "path": "pages[slug=login].blocks[id=c495fef9-eeca-4019-a989-8390dcd9825b].parentId",
      "message": "string"
    }
  ]
}
```

</details>

---

### `listAllPortalConfigs`

Retrieves all portal configurations, each with its pages, email templates and grants.

`GET /v3/portal/configs`

**Sample Call**

```bash
epilot customer-portal listAllPortalConfigs
```

With JSONata filter:

```bash
epilot customer-portal listAllPortalConfigs --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "entity_actions": [],
      "extensions": [],
      "extension_hooks": {},
      "default_user_to_notify": {},
      "identity_providers": [],
      "mobile_config": {},
      "enabled": true,
      "name": "Installer Portal",
      "domain": "abc.com",
      "is_epilot_domain": true,
      "epilot_domain": "example-portal-1.ecp.epilot.io",
      "domain_settings": {},
      "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "header": {},
      "allowed_portal_entities": ["contact", "contract"],
      "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
      "self_registration_account_setting": "ALLOW_WITH_CREATION",
      "block_registration_if_portal_user_exists": true,
      "self_registration_entity": "contact",
      "user_account_self_management": false,
      "feature_settings": {},
      "accessToken": "string",
      "advanced_mfa": {},
      "auth_settings": {},
      "cognito_details": {},
      "config": "string",
      "contact_identifiers": ["email", "last_name"],
      "approval_state_attributes": {},
      "email_templates": {},
      "images": {},
      "entity_identifiers": {},
      "contract_identifiers": [],
      "self_assignment_mode": "contracts",
      "contract_selector_config": {},
      "registration_identifiers": [],
      "default_role": "default_end_customer_portal_role",
      "allowed_roles": ["b2b_admin", "b2b_viewer"],
      "record_access": {},
      "record_access_defaults": {},
      "surfaces": [],
      "contact_identifiers_for_account": [],
      "additional_contact_attributes": [],
      "triggered_journeys": [],
      "entity_edit_rules": [],
      "allowed_file_extensions": {},
      "prevent_search_engine_indexing": true,
      "meter_reading_grace_period": 0,
      "inactive_contract_cutoff_years": 0,
      "is_dummy": true,
      "is_v3_item": true,
      "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "origin": "string",
      "global_blocks": {},
      "organization_id": 12345,
      "org_settings": {},
      "feature_flags": {},
      "grants": [],
      "pages": []
    }
  ]
}
```

</details>

---

### `listPortalConfigSummaries`

Lists the portals of the organization as lightweight summaries: the identifying,

`GET /v3/portal/configs/summaries`

**Sample Call**

```bash
epilot customer-portal listPortalConfigSummaries
```

With JSONata filter:

```bash
epilot customer-portal listPortalConfigSummaries --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "organization_id": 12345,
      "origin": "string",
      "name": "string",
      "enabled": true,
      "domain": "string",
      "epilot_domain": "string",
      "is_epilot_domain": true,
      "dnsStatus": "CONFIGURING",
      "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "logo_image": {},
      "default_user_to_notify": {},
      "feature_settings": {},
      "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
      "self_registration_account_setting": "ALLOW_WITH_CREATION",
      "block_registration_if_portal_user_exists": true,
      "self_registration_entity": "contact",
      "user_account_self_management": true,
      "registration_identifiers": [],
      "default_role": "default_end_customer_portal_role",
      "allowed_roles": ["b2b_admin", "b2b_viewer"],
      "record_access": {},
      "record_access_defaults": {},
      "surfaces": [],
      "is_dummy": true,
      "is_v3_item": true,
      "published_revision_id": "string",
      "_created_at": "1970-01-01T00:00:00.000Z",
      "_updated_at": "1970-01-01T00:00:00.000Z"
    }
  ]
}
```

</details>

---

### `swapPortalConfig`

Swaps the portal configuration of two portals. Without `mode` both portals exchange pages and experience config live, as

`POST /v3/portal/config/swap`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal swapPortalConfig
```

With request body:

```bash
epilot customer-portal swapPortalConfig \
  -d '{
  "source_portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "target_portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "items_to_swap": ["email_templates"],
  "mode": "copy"
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal swapPortalConfig
```

With JSONata filter:

```bash
epilot customer-portal swapPortalConfig --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Domain and users swapped successfully.",
  "portal_references": {
    "journeys": {
      "updated": [
        {
          "id": "string",
          "name": "string",
          "paths": ["steps[0].uischema.elements[2].options.portalId"],
          "error": "string"
        }
      ],
      "failed": [
        {
          "id": "string",
          "name": "string",
          "paths": ["steps[0].uischema.elements[2].options.portalId"],
          "error": "string"
        }
      ],
      "list_error": "string"
    },
    "automation_flows": {
      "updated": [
        {
          "id": "string",
          "name": "string",
          "paths": ["steps[0].uischema.elements[2].options.portalId"],
          "error": "string"
        }
      ],
      "failed": [
        {
          "id": "string",
          "name": "string",
          "paths": ["steps[0].uischema.elements[2].options.portalId"],
          "error": "string"
        }
      ],
      "list_error": "string"
    }
  },
  "revisions": [
    {
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "revision_id": "string"
    }
  ]
}
```

</details>

---

### `clonePortalConfig`

Creates a new portal by cloning configuration and pages from an existing portal. The new portal gets its own domain, use

`POST /v3/portal/config/clone`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal clonePortalConfig \
  -d '{"source_portal_id":"453ad7bf-86d5-46c8-8252-bcc868df5e3c","name":"string"}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal clonePortalConfig
```

With JSONata filter:

```bash
epilot customer-portal clonePortalConfig --jsonata '$'
```

<details>
<summary>Sample Response</summary>

```json
{
  "entity_actions": [
    {
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "slug": "contact",
      "action_Label": {}
    }
  ],
  "extensions": [
    {
      "id": "string",
      "status": "installed",
      "options": {}
    }
  ],
  "extension_hooks": {},
  "default_user_to_notify": {
    "onPendingUser": [
      {}
    ]
  },
  "identity_providers": [
    {
      "slug": "office-365-login",
      "display_name": "Office 365 Login",
      "provider_type": "OIDC",
      "attribute_mappings": {},
      "entity_matching": {},
      "oidc_config": {},
      "mobile_oidc_config": {},
      "expose_client_secret": false,
      "debug_mode_until": "2026-10-30T12:00:00.000Z",
      "debug_mode": false
    }
  ],
  "mobile_config": {
    "portal_id": "string",
    "enabled": true,
    "display_name": "string",
    "app_host": "string",
    "environment": "prod",
    "branding": {
      "app_icon": "string",
      "splash": "string",
      "splash_dark": "string",
      "icon_background_color": "string",
      "splash_background_color": "string",
      "splash_background_color_dark": "string"
    },
    "ios": {
      "bundle_id": "string",
      "team_id": "string",
      "credentials_status": "not_configured",
      "app_store_id": "string",
      "store_url": "string",
      "last_build": {}
    },
    "android": {
      "package_name": "string",
      "credentials_status": "not_configured",
      "upload_key_status": "not_configured",
      "store_url": "string",
      "last_build": {}
    },
    "ota": {
      "enabled": true,
      "channel": "canary",
      "auto_update": true,
      "update_strategy": "next-launch",
      "recommended_native_version": "2.0.0",
      "min_supported_native_version": "1.4.0"
    }
  },
  "enabled": true,
  "name": "Installer Portal",
  "domain": "abc.com",
  "is_epilot_domain": true,
  "epilot_domain": "example-portal-1.ecp.epilot.io",
  "domain_settings": {
    "is_custom_domain_enabled": true,
    "is_epilot_domain_enabled": true,
    "is_redirection_enabled": true
  },
  "design_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
  "header": {
    "design": {
      "overrides": {}
    }
  },
  "allowed_portal_entities": ["contact", "contract"],
  "self_registration_setting": "ALLOW_WITH_CONTACT_CREATION",
  "self_registration_account_setting": "ALLOW_WITH_CREATION",
  "block_registration_if_portal_user_exists": true,
  "self_registration_entity": "contact",
  "user_account_self_management": false,
  "feature_settings": {
    "start_page": true,
    "billing": true,
    "commodity_billing": true,
    "change_due_date": true,
    "new_design": true,
    "mcp_enabled": true,
    "mcp_grant_version": 0,
    "portal_copilot": false,
    "portal_copilot_agent_id": "string",
    "portal_copilot_visibility": {
      "visible_for_targets": ["string"],
      "visible_for_operator": "and",
      "hidden_for_targets": ["string"],
      "hidden_for_operator": "and"
    }
  },
  "accessToken": "string",
  "advanced_mfa": {
    "enabled": true
  },
  "auth_settings": {
    "passwordless_login": {
      "enabled": true
    },
    "passkeys": {
      "enabled": false
    },
    "entry_point": "PASSWORD",
    "preferred_sso_providers": ["office-365-login"],
    "auto_redirect_to_sso": true,
    "prevent_user_enumeration": true
  },
  "cognito_details": {
    "cognito_user_pool_client_id": "6bsd0jkgoie74k2i8mrhc1vest",
    "cognito_mobile_client_id": "3k9fj2l1m0n8b7v6c5x4z3a2s1",
    "cognito_user_pool_arn": "arn:aws:cognito-idp:us-east-1:123412341234:userpool/us-east-1_123412341",
    "cognito_user_pool_id": "eu-central-1_CUEQRNbUb",
    "timeouts": {
      "refresh_token": 300,
      "access_token": 300,
      "id_token": 300
    },
    "advanced_authentication": {
      "user_activity_logging": true,
      "adaptive_authentication": true,
      "compromised_credentials_detection": true
    },
    "password_policy": {
      "minimum_length": 8,
      "maximum_length": 256,
      "require_lowercase": true,
      "require_uppercase": true,
      "require_numbers": true,
      "require_symbols": true,
      "password_history_size": 3
    }
  },
  "config": "string",
  "contact_identifiers": ["email", "last_name"],
  "approval_state_attributes": {
    "contact": ["name", "address"],
    "contract": ["installment_amount"]
  },
  "email_templates": {
    "confirmAccount": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedAuth": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "advancedMFA": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignUp": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeySignInOneTimePassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "passkeyVerificationCode": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "journeyLoginOTP": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "forgotPassword": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "invitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "partnerInvitation": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onNewQuote": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onMapAPendingUser": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onDocUpload": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "onWorkflowStepAssigned": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "confirmEmailUpdate": "5da0a718-c822-403d-9f5d-20d4584e0528",
    "verifyCodeToSetPassword": "5da0a718-c822-403d-9f5d-20d4584e0528"
  },
  "images": {
    "orderLeftTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-left-teaser.jpeg",
    "orderRightTeaser": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/order-right-teaser.jpeg",
    "welcomeBanner": "https://epilot-bucket.s3.eu-central-1.amazonaws.com/12344/6538fddb-f0e9-4f0f-af51-6e57891ff20a/welcome-banner.jpeg"
  },
  "entity_identifiers": {
    "type": {
      "isEnabled": true,
      "attributes": ["contract_number"]
    }
  },
  "contract_identifiers": [
    {
      "name": "email",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "self_assignment_mode": "contracts",
  "contract_selector_config": {
    "show_inactive": true,
    "title_path": "string"
  },
  "registration_identifiers": [
    {
      "name": "last_name",
      "schema": "contact"
    },
    {
      "name": "contract_number",
      "schema": "contract"
    }
  ],
  "default_role": "default_end_customer_portal_role",
  "allowed_roles": ["b2b_admin", "b2b_viewer"],
  "record_access": {
    "contract": {
      "conditions": []
    },
    "meter": {
      "conditions": []
    },
    "ticket": {
      "conditions": []
    }
  },
  "record_access_defaults": {},
  "surfaces": [
    {
      "id": "website-journeys",
      "name": "Website journeys",
      "description": "string",
      "authentication": "login",
      "token_ttl_seconds": 300,
      "identifiers": [],
      "data_access": {}
    }
  ],
  "contact_identifiers_for_account": [
    {
      "name": "first_name",
      "schema": "contact"
    },
    {
      "name": "last_name",
      "schema": "contact"
    }
  ],
  "additional_contact_attributes": [
    {
      "name": "first_name",
      "required": true
    },
    {
      "name": "last_name",
      "required": true
    }
  ],
  "triggered_journeys": [
    {
      "trigger_name": "FIRST_LOGIN",
      "journey_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "context_params": []
    }
  ],
  "entity_edit_rules": [
    {
      "slug": "contact",
      "attribute": "first_name",
      "rule_type": "cadence",
      "cadence_period_type": "days",
      "cadence_period": 1,
      "changes_allowed": 1,
      "grace_period": 1,
      "allowed_increment": "10%",
      "allowed_decrement": "10%",
      "number_of_days_before_restriction": 10
    }
  ],
  "allowed_file_extensions": {
    "document": ["pdf"],
    "image": ["jpg"],
    "spreadsheet": ["xls"],
    "presentation": ["ppt"],
    "audioVideo": ["mp4"],
    "email": ["eml"],
    "archive": ["zip"],
    "cad": ["cad"],
    "calendar": ["ics"],
    "other": ["txt"]
  },
  "prevent_search_engine_indexing": true,
  "meter_reading_grace_period": 0,
  "inactive_contract_cutoff_years": 0,
  "is_dummy": true,
  "is_v3_item": true,
  "published_revision_id": "2026-08-25T14:03:11.482Z-a7f3c1d9",
  "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "portal_sk_v3": "PORTAL_CONFIG#453ad7bf-86d5-46c8-8252-bcc868df5e3c",
  "origin": "string",
  "global_blocks": {},
  "organization_id": 12345,
  "org_settings": {
    "canary": {
      "enabled": true
    },
    "notracking": {
      "enabled": true
    }
  },
  "feature_flags": {},
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ],
  "pages": [
    {
      "slug": "dashboard",
      "path": "/dashboard",
      "schema": ["string"],
      "visibility": {},
      "content": {},
      "design": {},
      "blocks": {},
      "order": 1,
      "is_system": false,
      "is_detail": false,
      "detail_schema": "contact",
      "show_in_navigation": false,
      "icon_name": "bolt",
      "custom_icon": {},
      "is_public": true,
      "parentId": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "is_entry_route": false,
      "is_deleted": false,
      "id": "c495fef9-eeca-4019-a989-8390dcd9825b",
      "last_modified_at": "2021-02-09T12:41:43.662Z",
      "portal_id": "453ad7bf-86d5-46c8-8252-bcc868df5e3c",
      "past_routes": ["old-dashboard", "home"],
      "_manifest": ["string"],
      "_lineage_id": "string",
      "detached_lineage_ids": ["string"]
    }
  ]
}
```

</details>

---

### `getPortalUserRole`

The signed-in portal user's roles and their grants together.

`GET /v3/portal/user/role`

**Sample Call**

```bash
epilot customer-portal getPortalUserRole
```

With JSONata filter:

```bash
epilot customer-portal getPortalUserRole --jsonata 'roles'
```

<details>
<summary>Sample Response</summary>

```json
{
  "roles": ["b2b_admin", "b2b_billing"],
  "role": "b2b_admin",
  "grants": [
    {
      "action": "entity-read",
      "resource": "entity:123:contact:f7c22299-ca72-4bca-8538-0a88eeefc947",
      "effect": "allow"
    }
  ]
}
```

</details>

---

### `listPortalRoles`

Roles the caller may give to users they invite: the portal's default role first, then each

`GET /v3/portal/roles`

**Sample Call**

```bash
epilot customer-portal listPortalRoles
```

With JSONata filter:

```bash
epilot customer-portal listPortalRoles --jsonata 'can_invite'
```

<details>
<summary>Sample Response</summary>

```json
{
  "can_invite": true,
  "default_role": "string",
  "roles": [
    {
      "slug": "string",
      "name": "string"
    }
  ]
}
```

</details>

---

### `invitePartner`

Invites a partner to a portal

`POST /v3/portal/partner/invite`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal invitePartner \
  -d '{"email":"string","contact_data":{},"roles":["b2b_admin","b2b_billing"],"role":"b2b_admin","portal_user_data":{}}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal invitePartner
```

With JSONata filter:

```bash
epilot customer-portal invitePartner --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "User invited successfully"
}
```

</details>

---

### `listBusinessPartners`

Lists all business partners linked to the businessaccount

`GET /v3/portal/partner/list`

**Sample Call**

```bash
epilot customer-portal listBusinessPartners
```

With JSONata filter:

```bash
epilot customer-portal listBusinessPartners --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "data": [
    {
      "_id": "5da0a718-c822-403d-9f5d-20d4584e0528",
      "has_portal_user": true,
      "registration_status": "Registration Pending",
      "email": "john.doe@example.com",
      "_title": "John Doe",
      "first_name": "John",
      "last_name": "Doe",
      "access_status": true,
      "roles": [
        {
          "slug": "b2b_admin",
          "name": "B2B admin"
        }
      ],
      "role": "b2b_admin",
      "role_name": "B2B admin"
    }
  ]
}
```

</details>

---

### `resendPartnerInvitation`

Resends an invitation email to a partner

`POST /v3/portal/partner/{partner_id}/resend-invitation`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `partner_id` | path | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal resendPartnerInvitation \
  -p partner_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal resendPartnerInvitation 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal resendPartnerInvitation -p partner_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Partner invitation resent successfully"
}
```

</details>

---

### `revokePartner`

Revokes a partner from a portal

`DELETE /v3/portal/partner/{partner_id}/revoke`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `partner_id` | path | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal revokePartner \
  -p partner_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal revokePartner 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal revokePartner -p partner_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Partner revoked from portal successfully"
}
```

</details>

---

### `disablePartner`

Disables a partner from a portal

`POST /v3/portal/partner/{partner_id}/disable`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `partner_id` | path | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal disablePartner \
  -p partner_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal disablePartner 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal disablePartner -p partner_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Partner disabled from portal successfully"
}
```

</details>

---

### `setPartnerRole`

Changes the portal roles of another user on the caller's account.

`PUT /v3/portal/partner/{partner_id}/role`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `partner_id` | path | string | Yes |  |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal setPartnerRole \
  -p partner_id=123e4567-e89b-12d3-a456-426614174000 \
  -d '{"roles":["b2b_billing"],"role":"b2b_billing"}'
```

Using positional args for path parameters:

```bash
epilot customer-portal setPartnerRole 123e4567-e89b-12d3-a456-426614174000
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal setPartnerRole -p partner_id=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal setPartnerRole -p partner_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'roles'
```

<details>
<summary>Sample Response</summary>

```json
{
  "roles": [
    {
      "slug": "b2b_admin",
      "name": "B2B admin"
    }
  ],
  "role": "b2b_billing",
  "role_name": "Billing"
}
```

</details>

---

### `enablePartner`

Enables a partner from a portal

`POST /v3/portal/partner/{partner_id}/enable`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `partner_id` | path | string | Yes |  |

**Sample Call**

```bash
epilot customer-portal enablePartner \
  -p partner_id=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot customer-portal enablePartner 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal enablePartner -p partner_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "Partner enabled from portal successfully"
}
```

</details>

---

### `verifyDns`

Manually triggers DNS verification for a portal's domain setup. Runs the same verification logic as the scheduled proces

`POST /v3/portal/verify-dns`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes | PortalId of the portal |

**Sample Call**

```bash
epilot customer-portal verifyDns \
  -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c
```

With JSONata filter:

```bash
epilot customer-portal verifyDns -p portal_id=453ad7bf-86d5-46c8-8252-bcc868df5e3c --jsonata 'domain_status'
```

<details>
<summary>Sample Response</summary>

```json
{
  "domain_status": "PENDING",
  "message": "string"
}
```

</details>

---

### `portalProxyExecute`

Execute an Integration Hub managed-call use case on behalf of a portal user.

`POST /v2/portal/proxy/execute`

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal portalProxyExecute \
  -d '{"integration_id":"3fa85f64-5717-4562-b3fc-2c963f66afa6","use_case_slug":"string","payload":{}}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal portalProxyExecute
```

With JSONata filter:

```bash
epilot customer-portal portalProxyExecute --jsonata 'data'
```

<details>
<summary>Sample Response</summary>

```json
{
  "success": true,
  "data": {}
}
```

</details>

---

### `getMobileConfig`

Returns the portal's mobile app configuration. By default the response is build-ready (resolved): base info (display_nam

`GET /v1/portal/mobile-config`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes | Portal ID |
| `raw` | query | boolean | No | Return only the stored mobile_config without resolving base info/branding. |

**Sample Call**

```bash
epilot customer-portal getMobileConfig \
  -p portal_id=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal getMobileConfig -p portal_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'portal_id'
```

<details>
<summary>Sample Response</summary>

```json
{
  "portal_id": "string",
  "enabled": true,
  "display_name": "string",
  "app_host": "string",
  "environment": "prod",
  "branding": {
    "app_icon": "string",
    "splash": "string",
    "splash_dark": "string",
    "icon_background_color": "string",
    "splash_background_color": "string",
    "splash_background_color_dark": "string"
  },
  "ios": {
    "bundle_id": "string",
    "team_id": "string",
    "credentials_status": "not_configured",
    "app_store_id": "string",
    "store_url": "string",
    "last_build": {
      "version": "string",
      "build_number": 0,
      "track": "string",
      "status": "building",
      "updated_at": "1970-01-01T00:00:00.000Z",
      "error": "string"
    }
  },
  "android": {
    "package_name": "string",
    "credentials_status": "not_configured",
    "upload_key_status": "not_configured",
    "store_url": "string",
    "last_build": {
      "version": "string",
      "build_number": 0,
      "track": "string",
      "status": "building",
      "updated_at": "1970-01-01T00:00:00.000Z",
      "error": "string"
    }
  },
  "ota": {
    "enabled": true,
    "channel": "canary",
    "auto_update": true,
    "update_strategy": "next-launch",
    "recommended_native_version": "2.0.0",
    "min_supported_native_version": "1.4.0"
  }
}
```

</details>

---

### `putMobileConfig`

Merges the provided fields into the portal's mobile app configuration

`PUT /v1/portal/mobile-config`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `portal_id` | query | string | Yes | Portal ID |

**Request Body** (required)

**Sample Call**

```bash
epilot customer-portal putMobileConfig \
  -p portal_id=123e4567-e89b-12d3-a456-426614174000
```

With request body:

```bash
epilot customer-portal putMobileConfig \
  -p portal_id=123e4567-e89b-12d3-a456-426614174000 \
  -d '{
  "enabled": true,
  "ios": {
    "bundle_id": "string",
    "team_id": "string",
    "store_url": "string",
    "app_store_id": "string"
  },
  "android": {
    "package_name": "string",
    "store_url": "string"
  },
  "branding": {
    "app_icon": "string",
    "splash": "string",
    "splash_dark": "string",
    "icon_background_color": "string",
    "splash_background_color": "string",
    "splash_background_color_dark": "string"
  },
  "ota": {
    "enabled": true,
    "channel": "canary",
    "auto_update": true,
    "update_strategy": "next-launch",
    "recommended_native_version": "2.0.0",
    "min_supported_native_version": "1.4.0"
  }
}'
```

Using stdin pipe:

```bash
cat body.json | epilot customer-portal putMobileConfig -p portal_id=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot customer-portal putMobileConfig -p portal_id=123e4567-e89b-12d3-a456-426614174000 --jsonata 'portal_id'
```

<details>
<summary>Sample Response</summary>

```json
{
  "portal_id": "string",
  "enabled": true,
  "display_name": "string",
  "app_host": "string",
  "environment": "prod",
  "branding": {
    "app_icon": "string",
    "splash": "string",
    "splash_dark": "string",
    "icon_background_color": "string",
    "splash_background_color": "string",
    "splash_background_color_dark": "string"
  },
  "ios": {
    "bundle_id": "string",
    "team_id": "string",
    "credentials_status": "not_configured",
    "app_store_id": "string",
    "store_url": "string",
    "last_build": {
      "version": "string",
      "build_number": 0,
      "track": "string",
      "status": "building",
      "updated_at": "1970-01-01T00:00:00.000Z",
      "error": "string"
    }
  },
  "android": {
    "package_name": "string",
    "credentials_status": "not_configured",
    "upload_key_status": "not_configured",
    "store_url": "string",
    "last_build": {
      "version": "string",
      "build_number": 0,
      "track": "string",
      "status": "building",
      "updated_at": "1970-01-01T00:00:00.000Z",
      "error": "string"
    }
  },
  "ota": {
    "enabled": true,
    "channel": "canary",
    "auto_update": true,
    "update_strategy": "next-launch",
    "recommended_native_version": "2.0.0",
    "min_supported_native_version": "1.4.0"
  }
}
```

</details>

---

### `getGeneratedBlockAttributeUsages`

The attributes of one entity schema that the approved versions of the organization's generated blocks read, each with th

`GET /v3/portal/generated-blocks:attribute-usages`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `slug` | query | string | Yes | Slug of the entity schema. |

**Sample Call**

```bash
epilot customer-portal getGeneratedBlockAttributeUsages \
  -p slug=contract
```

With JSONata filter:

```bash
epilot customer-portal getGeneratedBlockAttributeUsages -p slug=contract --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

```json
{
  "results": [
    {
      "attribute": "tariff_label",
      "blocks": [
        {
          "block_id": "string",
          "description": "string"
        }
      ]
    }
  ]
}
```

</details>

---
