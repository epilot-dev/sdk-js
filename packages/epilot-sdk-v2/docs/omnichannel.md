# Omnichannel API

- **Base URL:** `https://omnichannel.sls.epilot.io`
- **Full API Docs:** [https://docs.epilot.io/api/omnichannel](https://docs.epilot.io/api/omnichannel)

## Usage

```ts
import { epilot } from '@epilot/sdk'

epilot.authorize(() => '<token>')
const { data } = await epilot.omnichannel.listCapabilities(...)
```

### Tree-shakeable import

```ts
import { getClient, authorize } from '@epilot/sdk/omnichannel'

const omnichannelClient = getClient()
authorize(omnichannelClient, () => '<token>')
const { data } = await omnichannelClient.listCapabilities(...)
```

## Operations

**Capabilities**
- [`listCapabilities`](#listcapabilities)

**Access Requests**
- [`createAccessRequest`](#createaccessrequest)
- [`getAccessRequest`](#getaccessrequest)
- [`resolveAccessRequest`](#resolveaccessrequest)

**Interactions**
- [`createInteraction`](#createinteraction)

**Settings**
- [`getSettings`](#getsettings)
- [`putSettings`](#putsettings)

**Schemas**
- [`Channel`](#channel)
- [`CapabilityId`](#capabilityid)
- [`IdentifierKey`](#identifierkey)
- [`IdentifierDefinition`](#identifierdefinition)
- [`Capability`](#capability)
- [`CreateAccessRequestPayload`](#createaccessrequestpayload)
- [`AccessRequestStatus`](#accessrequeststatus)
- [`AccessRequest`](#accessrequest)
- [`IdentifierValues`](#identifiervalues)
- [`ResolveAccessRequestPayload`](#resolveaccessrequestpayload)
- [`AccessOutcome`](#accessoutcome)
- [`AccessResolution`](#accessresolution)
- [`AccessResult`](#accessresult)
- [`MeterReference`](#meterreference)
- [`CounterReference`](#counterreference)
- [`MeterReadingStatus`](#meterreadingstatus)
- [`MeterReading`](#meterreading)
- [`LastMeterReadingResult`](#lastmeterreadingresult)
- [`SubmittedMeterReadingStatus`](#submittedmeterreadingstatus)
- [`SubmittedReading`](#submittedreading)
- [`SubmittedMeterReadingStatusResult`](#submittedmeterreadingstatusresult)
- [`InteractionKind`](#interactionkind)
- [`VerificationMethod`](#verificationmethod)
- [`TranscriptMessage`](#transcriptmessage)
- [`Transcript`](#transcript)
- [`CustomerInteraction`](#customerinteraction)
- [`InteractionReading`](#interactionreading)
- [`MeterReadingSubmittedDetails`](#meterreadingsubmitteddetails)
- [`CreateInteractionPayload`](#createinteractionpayload)
- [`Interaction`](#interaction)
- [`CapabilitySettings`](#capabilitysettings)
- [`PutSettingsPayload`](#putsettingspayload)
- [`Settings`](#settings)
- [`ErrorResponse`](#errorresponse)

### `listCapabilities`

Lists the capabilities known to this API together with the organization's configuration:
the channels each capability is enabled on and the identifiers a customer must supply.

`GET /v1/omnichannel/capabilities`

```ts
const { data } = await client.listCapabilities({
  channel: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "results": [
    {
      "id": "last_meter_reading",
      "title": "Last meter reading",
      "description": "Tells the customer the most recent reading recorded for each counter of their meter.",
      "effect": "read",
      "supported_channels": ["phone"],
      "allowed_identifiers": ["customer_number"],
      "enabled_channels": ["phone"],
      "identifiers": [
        {
          "key": "customer_number",
          "schema": "contact",
          "attribute": "customer_number",
          "type": "string",
          "label": "Customer number",
          "description": "The customer number printed on contracts and invoices.",
          "anchor": true
        }
      ]
    }
  ]
}
```

</details>

---

### `createAccessRequest`

Starts an access request for one capability on one channel. The response lists the
identifiers to collect from the customer and an opaque request id to resolve with.

`POST /v1/omnichannel/access_requests`

```ts
const { data } = await client.createAccessRequest(
  null,
  {
    channel: 'phone',
    capability: 'last_meter_reading',
    conversation_id: 'call-7f3c2a',
    continue_from: '6f1f6b0e-3c1b-4d7e-9a57-2a3f7f0c9d11'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "6f1f6b0e-3c1b-4d7e-9a57-2a3f7f0c9d11",
  "status": "awaiting_identifiers",
  "channel": "phone",
  "capability": "last_meter_reading",
  "conversation_id": "call-7f3c2a",
  "identifiers": [
    {
      "key": "customer_number",
      "schema": "contact",
      "attribute": "customer_number",
      "type": "string",
      "label": "Customer number",
      "description": "The customer number printed on contracts and invoices.",
      "anchor": true
    }
  ],
  "attempts_remaining": 3,
  "created_at": "1970-01-01T00:00:00.000Z",
  "expires_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `getAccessRequest`

Returns the state of an access request: its status, the identifiers still to be supplied and
the attempts left. Never returns customer data.

`GET /v1/omnichannel/access_requests/{request_id}`

```ts
const { data } = await client.getAccessRequest({
  request_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "6f1f6b0e-3c1b-4d7e-9a57-2a3f7f0c9d11",
  "status": "awaiting_identifiers",
  "channel": "phone",
  "capability": "last_meter_reading",
  "conversation_id": "call-7f3c2a",
  "identifiers": [
    {
      "key": "customer_number",
      "schema": "contact",
      "attribute": "customer_number",
      "type": "string",
      "label": "Customer number",
      "description": "The customer number printed on contracts and invoices.",
      "anchor": true
    }
  ],
  "attempts_remaining": 3,
  "created_at": "1970-01-01T00:00:00.000Z",
  "expires_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `resolveAccessRequest`

Submits the identifiers collected from the customer. They are checked here against the
organization's data; the caller is never told which identifier was wrong.

`POST /v1/omnichannel/access_requests/{request_id}:resolve`

```ts
const { data } = await client.resolveAccessRequest(
  {
    request_id: 'example',
  },
  {
    identifiers: {
      customer_number: '100234',
      meter_number: '1ESY1160128821',
      postal_code: '50667',
      birthdate: '1985-03-14'
    }
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "outcome": "granted",
  "access_request_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "capability": "last_meter_reading",
  "channel": "phone",
  "attempts_remaining": 3,
  "expires_at": "1970-01-01T00:00:00.000Z",
  "message": "The customer is verified. You may share the result.",
  "result": {
    "capability": "last_meter_reading",
    "meter": {
      "meter_number_hint": "8821"
    },
    "readings": [
      {
        "counter": {
          "obis_number": "1-0:1.8.0",
          "direction": "feed-out",
          "tariff_type": "ht"
        },
        "value": 12345,
        "unit": "kWh",
        "read_at": "1970-01-01T00:00:00.000Z",
        "status": "valid",
        "source": "journey-submission"
      }
    ]
  },
  "identifiers": [
    {
      "key": "customer_number",
      "schema": "contact",
      "attribute": "customer_number",
      "type": "string",
      "label": "Customer number",
      "description": "The customer number printed on contracts and invoices.",
      "anchor": true
    }
  ],
  "interactions": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "channel": "phone",
      "kind": "conversation",
      "conversation_id": "string",
      "occurred_at": "1970-01-01T00:00:00.000Z",
      "created_at": "1970-01-01T00:00:00.000Z",
      "summary": "string",
      "transcript": [
        {
          "role": "customer",
          "text": "I would like to submit my meter reading.",
          "at": "1970-01-01T00:00:00.000Z"
        }
      ],
      "reading": {
        "value": 12345,
        "unit": "kWh",
        "read_at": "1970-01-01T00:00:00.000Z"
      }
    }
  ]
}
```

</details>

---

### `createInteraction`

Records a conversation a channel had with a customer, or something the customer did in it,
for example a meter reading submitted in chat. Once the same customer is identified on
another channel, the r

`POST /v1/omnichannel/interactions`

```ts
const { data } = await client.createInteraction(
  null,
  {
    channel: 'phone',
    kind: 'conversation',
    contact_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    conversation_id: 'string',
    verification_method: 'email_code',
    summary: 'string',
    transcript: [
      {
        role: 'customer',
        text: 'I would like to submit my meter reading.',
        at: '1970-01-01T00:00:00.000Z'
      }
    ],
    occurred_at: '1970-01-01T00:00:00.000Z',
    expires_at: '1970-01-01T00:00:00.000Z',
    details: {
      meter_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      counter_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      value: 12345,
      unit: 'kWh',
      read_at: '1970-01-01T00:00:00.000Z'
    }
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "channel": "phone",
  "kind": "conversation",
  "contact_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "conversation_id": "string",
  "verification_method": "email_code",
  "occurred_at": "1970-01-01T00:00:00.000Z",
  "expires_at": "1970-01-01T00:00:00.000Z",
  "created_at": "1970-01-01T00:00:00.000Z",
  "summary": "string",
  "transcript": [
    {
      "role": "customer",
      "text": "I would like to submit my meter reading.",
      "at": "1970-01-01T00:00:00.000Z"
    }
  ],
  "details": {
    "meter_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "counter_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "value": 12345,
    "unit": "kWh",
    "read_at": "1970-01-01T00:00:00.000Z"
  }
}
```

</details>

---

### `getSettings`

Returns the organization's omnichannel settings. An organization that never saved settings
gets the defaults: enabled, every capability on every channel it supports, identified by
customer number and 

`GET /v1/omnichannel/settings`

```ts
const { data } = await client.getSettings()
```

<details>
<summary>Response</summary>

```json
{
  "enabled": true,
  "verification_ttl_seconds": 300,
  "capabilities": [
    {
      "capability": "last_meter_reading",
      "channels": ["phone"],
      "identifiers": ["customer_number"]
    }
  ],
  "updated_at": "1970-01-01T00:00:00.000Z",
  "updated_by": "string"
}
```

</details>

---

### `putSettings`

Replaces the organization's omnichannel settings. For each capability the organization
chooses the channels it is enabled on and the identifiers a customer must supply: at least
two, taken from the ca

`PUT /v1/omnichannel/settings`

```ts
const { data } = await client.putSettings(
  null,
  {
    enabled: true,
    verification_ttl_seconds: 300,
    capabilities: [
      {
        capability: 'last_meter_reading',
        channels: ['phone'],
        identifiers: ['customer_number']
      }
    ]
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "enabled": true,
  "verification_ttl_seconds": 300,
  "capabilities": [
    {
      "capability": "last_meter_reading",
      "channels": ["phone"],
      "identifiers": ["customer_number"]
    }
  ],
  "updated_at": "1970-01-01T00:00:00.000Z",
  "updated_by": "string"
}
```

</details>

---

## Schemas

### `Channel`

The channel a conversation with the customer runs on

```ts
type Channel = "phone" | "website_chat"
```

### `CapabilityId`

A named customer request this API can answer.

- `last_meter_reading`: the most recent reading of each counter of the customer's meter.
- `submitted_meter_reading_status`: whether a reading the customer submitted has been
  recorded, is waiting for approval, or cannot be found.


```ts
type CapabilityId = "last_meter_reading" | "submitted_meter_reading_status"
```

### `IdentifierKey`

A piece of information a customer can be asked for.

- `customer_number`: the contact's customer number (anchor).
- `meter_number`: the number printed on the meter (anchor).
- `postal_code`: postal code of one of the contact's addresses.
- `birthdate`: the contact's date of birth.


```ts
type IdentifierKey = "customer_number" | "meter_number" | "postal_code" | "birthdate"
```

### `IdentifierDefinition`

An identifier to collect from the customer, with what an agent needs to ask for it

```ts
type IdentifierDefinition = {
  key: "customer_number" | "meter_number" | "postal_code" | "birthdate"
  schema: "contact" | "meter"
  attribute: string
  type: "string" | "date"
  label: string
  description: string
  anchor: boolean
}
```

### `Capability`

```ts
type Capability = {
  id: "last_meter_reading" | "submitted_meter_reading_status"
  title: string
  description: string
  effect: "read"
  supported_channels: "phone" | "website_chat"[]
  allowed_identifiers: "customer_number" | "meter_number" | "postal_code" | "birthdate"[]
  enabled_channels: "phone" | "website_chat"[]
  identifiers: Array<{
    key: "customer_number" | "meter_number" | "postal_code" | "birthdate"
    schema: "contact" | "meter"
    attribute: string
    type: "string" | "date"
    label: string
    description: string
    anchor: boolean
  }>
}
```

### `CreateAccessRequestPayload`

```ts
type CreateAccessRequestPayload = {
  channel: "phone" | "website_chat"
  capability: "last_meter_reading" | "submitted_meter_reading_status"
  conversation_id: string
  continue_from?: string // uuid
}
```

### `AccessRequestStatus`

- `awaiting_identifiers`: the customer is not verified yet.
- `verified`: the customer is verified; the request can be resolved until it expires.
- `locked`: too many failed attempts.
- `expired`: no longer usable.


```ts
type AccessRequestStatus = "awaiting_identifiers" | "verified" | "locked" | "expired"
```

### `AccessRequest`

```ts
type AccessRequest = {
  id: string // uuid
  status: "awaiting_identifiers" | "verified" | "locked" | "expired"
  channel: "phone" | "website_chat"
  capability: "last_meter_reading" | "submitted_meter_reading_status"
  conversation_id?: string
  identifiers: Array<{
    key: "customer_number" | "meter_number" | "postal_code" | "birthdate"
    schema: "contact" | "meter"
    attribute: string
    type: "string" | "date"
    label: string
    description: string
    anchor: boolean
  }>
  attempts_remaining: number
  created_at: string // date-time
  expires_at: string // date-time
}
```

### `IdentifierValues`

The customer's answers, keyed by identifier

```ts
type IdentifierValues = {
  customer_number?: string
  meter_number?: string
  postal_code?: string
  birthdate?: string
}
```

### `ResolveAccessRequestPayload`

```ts
type ResolveAccessRequestPayload = {
  identifiers?: {
    customer_number?: string
    meter_number?: string
    postal_code?: string
    birthdate?: string
  }
}
```

### `AccessOutcome`

```ts
type AccessOutcome = "granted" | "not_verified" | "more_identifiers_required" | "locked" | "expired" | "unavailable"
```

### `AccessResolution`

```ts
type AccessResolution = {
  outcome: "granted" | "not_verified" | "more_identifiers_required" | "locked" | "expired" | "unavailable"
  access_request_id: string // uuid
  capability: "last_meter_reading" | "submitted_meter_reading_status"
  channel: "phone" | "website_chat"
  attempts_remaining: number
  expires_at?: string // date-time
  message: string
  result?: {
    capability: "last_meter_reading"
    meter?: {
      meter_number_hint: { ... }
    }
    readings: Array<{
      counter?: { ... }
      value: { ... }
      unit?: { ... }
      read_at: { ... }
      status: { ... }
      source?: { ... }
    }>
  } | {
    capability: "submitted_meter_reading_status"
    status: "pending_approval" | "recorded" | "in_validation" | "implausible" | "not_found"
    meter?: {
      meter_number_hint: { ... }
    }
    reading?: {
      counter?: { ... }
      value: { ... }
      unit?: { ... }
      read_at: { ... }
      status: { ... }
      source?: { ... }
    }
    submission?: {
      channel: { ... }
      submitted_at: { ... }
      value: { ... }
      unit?: { ... }
      read_at?: { ... }
    }
  }
  identifiers?: Array<{
    key: "customer_number" | "meter_number" | "postal_code" | "birthdate"
    schema: "contact" | "meter"
    attribute: string
    type: "string" | "date"
    label: string
    description: string
    anchor: boolean
  }>
  interactions?: Array<{
    id: string // uuid
    channel: "phone" | "website_chat"
    kind: "conversation" | "meter_reading_submitted"
    conversation_id?: string
    occurred_at: string // date-time
    created_at: string // date-time
    summary?: string
    transcript?: Array<{
      role: { ... }
      text: { ... }
      at?: { ... }
    }>
    reading?: {
      value: { ... }
      unit?: { ... }
      read_at?: { ... }
    }
  }>
}
```

### `AccessResult`

The allowed result of the capability, present only when the outcome is `granted`

```ts
type AccessResult = {
  capability: "last_meter_reading"
  meter?: {
    meter_number_hint: string
  }
  readings: Array<{
    counter?: {
      obis_number?: { ... }
      direction?: { ... }
      tariff_type?: { ... }
    }
    value: number
    unit?: string
    read_at: string // date-time
    status: "valid" | "in_validation" | "implausible" | "unknown"
    source?: string
  }>
} | {
  capability: "submitted_meter_reading_status"
  status: "pending_approval" | "recorded" | "in_validation" | "implausible" | "not_found"
  meter?: {
    meter_number_hint: string
  }
  reading?: {
    counter?: {
      obis_number?: { ... }
      direction?: { ... }
      tariff_type?: { ... }
    }
    value: number
    unit?: string
    read_at: string // date-time
    status: "valid" | "in_validation" | "implausible" | "unknown"
    source?: string
  }
  submission?: {
    channel: "phone" | "website_chat"
    submitted_at: string // date-time
    value: number
    unit?: string
    read_at?: string // date-time
  }
}
```

### `MeterReference`

Enough to tell the customer which meter is meant, without repeating the full number

```ts
type MeterReference = {
  meter_number_hint: string
}
```

### `CounterReference`

The register of the meter a reading belongs to

```ts
type CounterReference = {
  obis_number?: string
  direction?: string
  tariff_type?: string
}
```

### `MeterReadingStatus`

- `valid`: accepted.
- `in_validation`: recorded, still being checked.
- `implausible`: recorded, but marked as implausible.
- `unknown`: no status is recorded for the reading.


```ts
type MeterReadingStatus = "valid" | "in_validation" | "implausible" | "unknown"
```

### `MeterReading`

```ts
type MeterReading = {
  counter?: {
    obis_number?: string
    direction?: string
    tariff_type?: string
  }
  value: number
  unit?: string
  read_at: string // date-time
  status: "valid" | "in_validation" | "implausible" | "unknown"
  source?: string
}
```

### `LastMeterReadingResult`

```ts
type LastMeterReadingResult = {
  capability: "last_meter_reading"
  meter?: {
    meter_number_hint: string
  }
  readings: Array<{
    counter?: {
      obis_number?: { ... }
      direction?: { ... }
      tariff_type?: { ... }
    }
    value: number
    unit?: string
    read_at: string // date-time
    status: "valid" | "in_validation" | "implausible" | "unknown"
    source?: string
  }>
}
```

### `SubmittedMeterReadingStatus`

- `pending_approval`: the reading was received and waits for approval.
- `recorded`: the reading is recorded and valid.
- `in_validation`: the reading is recorded and still being checked.
- `implausible`: the reading is recorded but was marked as implausible.
- `not_found`: no submitted reading can 

```ts
type SubmittedMeterReadingStatus = "pending_approval" | "recorded" | "in_validation" | "implausible" | "not_found"
```

### `SubmittedReading`

What an earlier interaction says the customer submitted. Shown for reference; `status` reports what the meter data says.

```ts
type SubmittedReading = {
  channel: "phone" | "website_chat"
  submitted_at: string // date-time
  value: number
  unit?: string
  read_at?: string // date-time
}
```

### `SubmittedMeterReadingStatusResult`

```ts
type SubmittedMeterReadingStatusResult = {
  capability: "submitted_meter_reading_status"
  status: "pending_approval" | "recorded" | "in_validation" | "implausible" | "not_found"
  meter?: {
    meter_number_hint: string
  }
  reading?: {
    counter?: {
      obis_number?: { ... }
      direction?: { ... }
      tariff_type?: { ... }
    }
    value: number
    unit?: string
    read_at: string // date-time
    status: "valid" | "in_validation" | "implausible" | "unknown"
    source?: string
  }
  submission?: {
    channel: "phone" | "website_chat"
    submitted_at: string // date-time
    value: number
    unit?: string
    read_at?: string // date-time
  }
}
```

### `InteractionKind`

- `conversation`: a conversation the customer had on the channel.
- `meter_reading_submitted`: the customer submitted a meter reading in the conversation.


```ts
type InteractionKind = "conversation" | "meter_reading_submitted"
```

### `VerificationMethod`

How the reporting channel verified the customer before recording the interaction

```ts
type VerificationMethod = "email_code" | "portal_login" | "identifiers" | "other"
```

### `TranscriptMessage`

```ts
type TranscriptMessage = {
  role: "customer" | "agent"
  text: string
  at?: string // date-time
}
```

### `Transcript`

The messages of the conversation, oldest first: at least one, at most 200, and at most
60,000 characters in total.


```ts
type Transcript = Array<{
  role: "customer" | "agent"
  text: string
  at?: string // date-time
}>
```

### `CustomerInteraction`

A recorded interaction as a channel gets it once the customer is identified. It carries no
entity ids.


```ts
type CustomerInteraction = {
  id: string // uuid
  channel: "phone" | "website_chat"
  kind: "conversation" | "meter_reading_submitted"
  conversation_id?: string
  occurred_at: string // date-time
  created_at: string // date-time
  summary?: string
  transcript?: Array<{
    role: "customer" | "agent"
    text: string
    at?: string // date-time
  }>
  reading?: {
    value: number
    unit?: string
    read_at?: string // date-time
  }
}
```

### `InteractionReading`

Present with `meter_reading_submitted`, the reading the customer submitted

```ts
type InteractionReading = {
  value: number
  unit?: string
  read_at?: string // date-time
}
```

### `MeterReadingSubmittedDetails`

```ts
type MeterReadingSubmittedDetails = {
  meter_id: string // uuid
  counter_id?: string // uuid
  value: number
  unit?: string
  read_at?: string // date-time
}
```

### `CreateInteractionPayload`

```ts
type CreateInteractionPayload = {
  channel: "phone" | "website_chat"
  kind: "conversation" | "meter_reading_submitted"
  contact_id: string // uuid
  conversation_id?: string
  verification_method?: "email_code" | "portal_login" | "identifiers" | "other"
  summary?: string
  transcript?: Array<{
    role: "customer" | "agent"
    text: string
    at?: string // date-time
  }>
  occurred_at?: string // date-time
  expires_at?: string // date-time
  details?: {
    meter_id: string // uuid
    counter_id?: string // uuid
    value: number
    unit?: string
    read_at?: string // date-time
  }
}
```

### `Interaction`

```ts
type Interaction = {
  id: string // uuid
  channel: "phone" | "website_chat"
  kind: "conversation" | "meter_reading_submitted"
  contact_id: string // uuid
  conversation_id?: string
  verification_method?: "email_code" | "portal_login" | "identifiers" | "other"
  occurred_at: string // date-time
  expires_at: string // date-time
  created_at: string // date-time
  summary?: string
  transcript?: Array<{
    role: "customer" | "agent"
    text: string
    at?: string // date-time
  }>
  details?: {
    meter_id: string // uuid
    counter_id?: string // uuid
    value: number
    unit?: string
    read_at?: string // date-time
  }
}
```

### `CapabilitySettings`

```ts
type CapabilitySettings = {
  capability: "last_meter_reading" | "submitted_meter_reading_status"
  channels: "phone" | "website_chat"[]
  identifiers: "customer_number" | "meter_number" | "postal_code" | "birthdate"[]
}
```

### `PutSettingsPayload`

```ts
type PutSettingsPayload = {
  enabled: boolean
  verification_ttl_seconds?: number
  capabilities: Array<{
    capability: "last_meter_reading" | "submitted_meter_reading_status"
    channels: "phone" | "website_chat"[]
    identifiers: "customer_number" | "meter_number" | "postal_code" | "birthdate"[]
  }>
}
```

### `Settings`

```ts
type Settings = {
  enabled: boolean
  verification_ttl_seconds: number
  capabilities: Array<{
    capability: "last_meter_reading" | "submitted_meter_reading_status"
    channels: "phone" | "website_chat"[]
    identifiers: "customer_number" | "meter_number" | "postal_code" | "birthdate"[]
  }>
  updated_at?: string // date-time
  updated_by?: string
}
```

### `ErrorResponse`

```ts
type ErrorResponse = {
  status: number
  error: string
}
```
