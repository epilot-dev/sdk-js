# Journey Session API

- **Base URL:** `https://journey-session.sls.epilot.io`
- **Full API Docs:** [https://docs.epilot.io/api/journey-session](https://docs.epilot.io/api/journey-session)

## Usage

```ts
import { epilot } from '@epilot/sdk'

epilot.authorize(() => '<token>')
const { data } = await epilot.journeySession.getHealth(...)
```

### Tree-shakeable import

```ts
import { getClient, authorize } from '@epilot/sdk/journey-session'

const journeySessionClient = getClient()
authorize(journeySessionClient, () => '<token>')
const { data } = await journeySessionClient.getHealth(...)
```

## Operations

**Health**
- [`getHealth`](#gethealth)

**Journey Sessions**
- [`startJourneySession`](#startjourneysession)
- [`listJourneySessions`](#listjourneysessions)
- [`openJourneySessionHandoff`](#openjourneysessionhandoff)
- [`getJourneySession`](#getjourneysession)
- [`discardJourneySession`](#discardjourneysession)
- [`sendJourneySessionCommand`](#sendjourneysessioncommand)
- [`handOffJourneySession`](#handoffjourneysession)
- [`listJourneySessionRecords`](#listjourneysessionrecords)
- [`listJourneySessionOptions`](#listjourneysessionoptions)
- [`getJourneySessionDocument`](#getjourneysessiondocument)
- [`identifyJourneySession`](#identifyjourneysession)
- [`saveJourneySessionProgress`](#savejourneysessionprogress)
- [`getJourneySessionProgress`](#getjourneysessionprogress)

**Public Journey Sessions**
- [`startPublicJourneySession`](#startpublicjourneysession)
- [`openPublicJourneySessionHandoff`](#openpublicjourneysessionhandoff)
- [`getPublicJourneySession`](#getpublicjourneysession)
- [`discardPublicJourneySession`](#discardpublicjourneysession)
- [`sendPublicJourneySessionCommand`](#sendpublicjourneysessioncommand)
- [`savePublicJourneySessionProgress`](#savepublicjourneysessionprogress)
- [`getPublicJourneySessionProgress`](#getpublicjourneysessionprogress)
- [`handOffPublicJourneySession`](#handoffpublicjourneysession)
- [`listPublicJourneySessionRecords`](#listpublicjourneysessionrecords)
- [`listPublicJourneySessionOptions`](#listpublicjourneysessionoptions)
- [`getPublicJourneySessionDocument`](#getpublicjourneysessiondocument)

**Schemas**
- [`Health`](#health)
- [`Error`](#error)
- [`ContextError`](#contexterror)
- [`StartJourneySession`](#startjourneysession)
- [`Command`](#command)
- [`JourneySession`](#journeysession)
- [`Handoff`](#handoff)
- [`HandoffLink`](#handofflink)
- [`HandoffToOpen`](#handofftoopen)
- [`OpenedHandoff`](#openedhandoff)
- [`Submission`](#submission)
- [`ChoiceOptionsPage`](#choiceoptionspage)
- [`JourneySessionDocument`](#journeysessiondocument)
- [`CardRecordsPage`](#cardrecordspage)
- [`JourneySessionState`](#journeysessionstate)
- [`ProgressToSave`](#progresstosave)
- [`KeptJourneySession`](#keptjourneysession)
- [`JourneySessionProgress`](#journeysessionprogress)
- [`JourneySessionList`](#journeysessionlist)
- [`StartedJourneySession`](#startedjourneysession)
- [`JourneyNotSupported`](#journeynotsupported)
- [`Issue`](#issue)
- [`View`](#view)
- [`Block`](#block)
- [`Instance`](#instance)
- [`Offer`](#offer)
- [`Charge`](#charge)
- [`Consent`](#consent)
- [`CalculatorDevice`](#calculatordevice)
- [`EntityAttribute`](#entityattribute)
- [`CardRecord`](#cardrecord)
- [`ChoiceOption`](#choiceoption)
- [`Meter`](#meter)
- [`MeterCounter`](#metercounter)
- [`SummarySection`](#summarysection)
- [`SummaryRow`](#summaryrow)

### `getHealth`

Tells whether the service is up.

`GET /v1/health`

```ts
const { data } = await client.getHealth()
```

<details>
<summary>Response</summary>

```json
{
  "status": "ok"
}
```

</details>

---

### `startJourneySession`

Starts a Journey Session for the customer who is logged in, on a journey of their organisation, and returns what to show or ask first. The session belongs to that customer. The entities the journey's 

`POST /v1/journey_sessions`

```ts
const { data } = await client.startJourneySession(
  {
    x-epilot-ai-agent-id: 'example',
    x-epilot-conversation-id: 'example',
  },
  {
    journey_id: 'string',
    language: 'de',
    context: {}
  },
)
```

---

### `listJourneySessions`

Lists the Journey Sessions of the customer who is logged in that can still be carried on, the one changed last first.

`GET /v1/journey_sessions`

```ts
const { data } = await client.listJourneySessions({
  journey_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "results": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "journey_id": "string",
      "revision_id": "string",
      "status": "open",
      "version": 0,
      "started_at": "1970-01-01T00:00:00.000Z",
      "changed_at": "1970-01-01T00:00:00.000Z",
      "finished_at": "1970-01-01T00:00:00.000Z",
      "expires_at": "1970-01-01T00:00:00.000Z",
      "submissions": [
        {
          "step_id": "string",
          "at": "1970-01-01T00:00:00.000Z"
        }
      ],
      "handoff": {
        "opened": true,
        "expires_at": "1970-01-01T00:00:00.000Z"
      }
    }
  ]
}
```

</details>

---

### `openJourneySessionHandoff`

Opens a Journey Session handed over to the Journey App, by the token of its handoff link. The customer who owns the session opens it signed in; a session of a visitor nobody knows opens by the token a

`POST /v1/journey_sessions/handoff/open`

```ts
const { data } = await client.openJourneySessionHandoff(
  null,
  {
    token: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "session": {
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "journey_id": "string",
    "revision_id": "string",
    "status": "open",
    "version": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    }
  },
  "progress": {},
  "lease": "string"
}
```

</details>

---

### `getJourneySession`

Returns what a Journey Session of the customer who is logged in shows or asks now.

`GET /v1/journey_sessions/{session_id}`

```ts
const { data } = await client.getJourneySession({
  session_id: 'example',
})
```

---

### `discardJourneySession`

Discards a Journey Session of the customer who is logged in. Its answers are deleted at once. What stays is that there was a session, where it stood and when it was discarded. While the session is han

`DELETE /v1/journey_sessions/{session_id}`

```ts
const { data } = await client.discardJourneySession({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

---

### `sendJourneySessionCommand`

Does what the customer who is logged in wants to do in their Journey Session: answer, continue, go back or submit. The response says what to show or ask next and what is wrong with what was entered. A

`POST /v1/journey_sessions/{session_id}/commands`

```ts
const { data } = await client.sendJourneySessionCommand(
  {
    session_id: 'example',
    x-journey-session-secret: 'example',
    x-epilot-ai-agent-id: 'example',
    x-epilot-conversation-id: 'example',
  },
  {
    type: 'answer',
    answers: {}
  },
)
```

---

### `handOffJourneySession`

Hands the rest of a Journey Session of the customer who is logged in over to the Journey App in a browser, for a step with a block that needs a screen (`needsScreen`), such as a signature. Returns a l

`POST /v1/journey_sessions/{session_id}/handoff`

```ts
const { data } = await client.handOffJourneySession({
  session_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "url": "https://example.com/path",
  "expires_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `listJourneySessionRecords`

Lists one page of the records a Cards block of the logged-in customer's Journey Session lets the visitor choose from, searched for a text where the block can be searched. Reading changes nothing in th

`GET /v1/journey_sessions/{session_id}/blocks/{block_id}/records`

```ts
const { data } = await client.listJourneySessionRecords({
  session_id: 'example',
  block_id: 'example',
  page: 1,
  search: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "records": [
    {
      "id": "string",
      "schema": "string",
      "title": "string",
      "values": {},
      "tableRows": [
        {}
      ]
    }
  ],
  "has_more_records": true,
  "issues": [
    {
      "code": "string",
      "blockId": "string",
      "stepId": "string",
      "message": "string",
      "instance": 0,
      "parameters": ["string"]
    }
  ]
}
```

</details>

---

### `listJourneySessionOptions`

Lists one page of the options a choice block of the logged-in customer's Journey Session searches in a connector, such as the list of electricity suppliers, searched for a text where one is given. Rea

`GET /v1/journey_sessions/{session_id}/blocks/{block_id}/options`

```ts
const { data } = await client.listJourneySessionOptions({
  session_id: 'example',
  block_id: 'example',
  page: 1,
  search: 'example',
  instance: 1,
})
```

<details>
<summary>Response</summary>

```json
{
  "options": [
    {
      "value": "string",
      "label": "string"
    }
  ],
  "has_more_options": true,
  "issues": [
    {
      "code": "string",
      "blockId": "string",
      "stepId": "string",
      "message": "string",
      "instance": 0,
      "parameters": ["string"]
    }
  ]
}
```

</details>

---

### `getJourneySessionDocument`

Generates the document a PDF generator of the logged-in customer's Journey Session makes from its template and the answers given, as the Journey App does when the visitor clicks its link, and says whe

`GET /v1/journey_sessions/{session_id}/blocks/{block_id}/document`

```ts
const { data } = await client.getJourneySessionDocument({
  session_id: 'example',
  block_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "preview_url": "string",
  "issues": [
    {
      "code": "string",
      "blockId": "string",
      "stepId": "string",
      "message": "string",
      "instance": 0,
      "parameters": ["string"]
    }
  ]
}
```

</details>

---

### `identifyJourneySession`

Hands a Journey Session that was started without a login over to the customer who has logged in since, as a journey with a login step asks for. The caller shows both: the session's secret and the cust

`POST /v1/journey_sessions/{session_id}/identify`

```ts
const { data } = await client.identifyJourneySession({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

---

### `saveJourneySessionProgress`

Saves the progress of a Journey Session that a surface runs itself with the Journey Engine, such as the Journey App in a browser, for the customer who is logged in. The surface sends the progress as i

`PUT /v1/journey_sessions/{session_id}/progress`

```ts
const { data } = await client.saveJourneySessionProgress(
  {
    session_id: 'example',
    x-journey-session-secret: 'example',
  },
  {
    journey_id: 'string',
    progress: {},
    base_version: 1
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "session": {
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "journey_id": "string",
    "revision_id": "string",
    "status": "open",
    "version": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    }
  }
}
```

</details>

---

### `getJourneySessionProgress`

Returns the progress of a Journey Session of the customer who is logged in, as the Journey Engine saves it, so a surface that runs the engine itself can resume it, on another device as well.

`GET /v1/journey_sessions/{session_id}/progress`

```ts
const { data } = await client.getJourneySessionProgress({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "session": {
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "journey_id": "string",
    "revision_id": "string",
    "status": "open",
    "version": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    }
  },
  "progress": {}
}
```

</details>

---

### `startPublicJourneySession`

Starts a Journey Session for a visitor nobody knows yet, on a public journey, and returns what to show or ask first. The response carries the session's secret once; every later request has to present 

`POST /v1/journey_sessions/public`

```ts
const { data } = await client.startPublicJourneySession(
  null,
  {
    journey_id: 'string',
    language: 'de',
    context: {}
  },
)
```

---

### `openPublicJourneySessionHandoff`

Opens a Journey Session handed over to the Journey App, by the token of its handoff link. A session of a visitor nobody knows opens by the token alone. A customer's session opens only through openJour

`POST /v1/journey_sessions/public/handoff/open`

```ts
const { data } = await client.openPublicJourneySessionHandoff(
  null,
  {
    token: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "session": {
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "journey_id": "string",
    "revision_id": "string",
    "status": "open",
    "version": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    }
  },
  "progress": {},
  "lease": "string"
}
```

</details>

---

### `getPublicJourneySession`

Returns what a Journey Session shows or asks now, to whoever holds its secret.

`GET /v1/journey_sessions/public/{session_id}`

```ts
const { data } = await client.getPublicJourneySession({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

---

### `discardPublicJourneySession`

Discards a Journey Session for whoever holds its secret. Its answers are deleted at once. What stays is that there was a session, where it stood and when it was discarded. While the session is handed 

`DELETE /v1/journey_sessions/public/{session_id}`

```ts
const { data } = await client.discardPublicJourneySession({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

---

### `sendPublicJourneySessionCommand`

Does what whoever holds the secret wants to do in a Journey Session: answer, continue, go back or submit. The response says what to show or ask next and what is wrong with what was entered. A command 

`POST /v1/journey_sessions/public/{session_id}/commands`

```ts
const { data } = await client.sendPublicJourneySessionCommand(
  {
    session_id: 'example',
    x-journey-session-secret: 'example',
  },
  {
    type: 'answer',
    answers: {}
  },
)
```

---

### `savePublicJourneySessionProgress`

Saves the progress of a Journey Session that a surface runs itself with the Journey Engine, for a visitor who is not logged in. The surface chooses the session's ID and its secret, and sends the same 

`PUT /v1/journey_sessions/public/{session_id}/progress`

```ts
const { data } = await client.savePublicJourneySessionProgress(
  {
    session_id: 'example',
    x-journey-session-secret: 'example',
  },
  {
    journey_id: 'string',
    progress: {},
    base_version: 1
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "session": {
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "journey_id": "string",
    "revision_id": "string",
    "status": "open",
    "version": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    }
  }
}
```

</details>

---

### `getPublicJourneySessionProgress`

Returns the progress of a Journey Session as the Journey Engine saves it, to whoever holds its secret.

`GET /v1/journey_sessions/public/{session_id}/progress`

```ts
const { data } = await client.getPublicJourneySessionProgress({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "session": {
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "journey_id": "string",
    "revision_id": "string",
    "status": "open",
    "version": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    }
  },
  "progress": {}
}
```

</details>

---

### `handOffPublicJourneySession`

Hands the rest of a Journey Session held by its secret over to the Journey App in a browser, for a step with a block that needs a screen (`needsScreen`), such as a signature. Returns a link to open wi

`POST /v1/journey_sessions/public/{session_id}/handoff`

```ts
const { data } = await client.handOffPublicJourneySession({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "url": "https://example.com/path",
  "expires_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `listPublicJourneySessionRecords`

Lists one page of the records a Cards block of a visitor's Journey Session lets the visitor choose from, searched for a text where the block can be searched. Reading changes nothing in the Journey Ses

`GET /v1/journey_sessions/public/{session_id}/blocks/{block_id}/records`

```ts
const { data } = await client.listPublicJourneySessionRecords({
  session_id: 'example',
  block_id: 'example',
  x-journey-session-secret: 'example',
  page: 1,
  search: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "records": [
    {
      "id": "string",
      "schema": "string",
      "title": "string",
      "values": {},
      "tableRows": [
        {}
      ]
    }
  ],
  "has_more_records": true,
  "issues": [
    {
      "code": "string",
      "blockId": "string",
      "stepId": "string",
      "message": "string",
      "instance": 0,
      "parameters": ["string"]
    }
  ]
}
```

</details>

---

### `listPublicJourneySessionOptions`

Lists one page of the options a choice block of a visitor's Journey Session searches in a connector, such as the list of electricity suppliers, searched for a text where one is given. Reading changes 

`GET /v1/journey_sessions/public/{session_id}/blocks/{block_id}/options`

```ts
const { data } = await client.listPublicJourneySessionOptions({
  session_id: 'example',
  block_id: 'example',
  x-journey-session-secret: 'example',
  page: 1,
  search: 'example',
  instance: 1,
})
```

<details>
<summary>Response</summary>

```json
{
  "options": [
    {
      "value": "string",
      "label": "string"
    }
  ],
  "has_more_options": true,
  "issues": [
    {
      "code": "string",
      "blockId": "string",
      "stepId": "string",
      "message": "string",
      "instance": 0,
      "parameters": ["string"]
    }
  ]
}
```

</details>

---

### `getPublicJourneySessionDocument`

Generates the document a PDF generator of a visitor's Journey Session makes from its template and the answers given, as the Journey App does when the visitor clicks its link, and says where it can be 

`GET /v1/journey_sessions/public/{session_id}/blocks/{block_id}/document`

```ts
const { data } = await client.getPublicJourneySessionDocument({
  session_id: 'example',
  block_id: 'example',
  x-journey-session-secret: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "preview_url": "string",
  "issues": [
    {
      "code": "string",
      "blockId": "string",
      "stepId": "string",
      "message": "string",
      "instance": 0,
      "parameters": ["string"]
    }
  ]
}
```

</details>

---

## Schemas

### `Health`

```ts
type Health = {
  status: "ok"
}
```

### `Error`

```ts
type Error = {
  error: string
}
```

### `ContextError`

```ts
type ContextError = {
  error: "not_a_context_parameter" | "context_parameter_missing"
  context_parameters: string[]
}
```

### `StartJourneySession`

```ts
type StartJourneySession = {
  journey_id: string
  language?: "de" | "en" | "fr"
  context?: Record<string, string>
}
```

### `Command`

```ts
type Command = {
  type: "answer" | "continue" | "back" | "submit"
  answers?: Record<string, unknown>
}
```

### `JourneySession`

```ts
type JourneySession = {
  id: string // uuid
  journey_id: string
  revision_id?: string
  status: "open" | "finished" | "expired" | "discarded"
  version: number
  started_at: string // date-time
  changed_at: string // date-time
  finished_at?: string // date-time
  expires_at: string // date-time
  submissions: Array<{
    step_id: string
    at: string // date-time
  }>
  handoff?: {
    opened: boolean
    expires_at: string // date-time
  }
}
```

### `Handoff`

A handoff of the Journey Session to a browser, while it lasts: until its link expires where nobody opened it, or until its lease ends where a browser did.

```ts
type Handoff = {
  opened: boolean
  expires_at: string // date-time
}
```

### `HandoffLink`

```ts
type HandoffLink = {
  url: string // uri
  expires_at: string // date-time
}
```

### `HandoffToOpen`

```ts
type HandoffToOpen = {
  token: string
}
```

### `OpenedHandoff`

```ts
type OpenedHandoff = {
  session: {
    id: string // uuid
    journey_id: string
    revision_id?: string
    status: "open" | "finished" | "expired" | "discarded"
    version: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
  }
  progress: Record<string, unknown>
  lease: string
}
```

### `Submission`

```ts
type Submission = {
  step_id: string
  at: string // date-time
}
```

### `ChoiceOptionsPage`

```ts
type ChoiceOptionsPage = {
  options: Array<{
    value: string
    label: string
  }>
  has_more_options: boolean
  issues: Array<{
    code: string
    blockId?: string
    stepId?: string
    message?: string
    instance?: number
    parameters?: string[]
  }>
}
```

### `JourneySessionDocument`

```ts
type JourneySessionDocument = {
  preview_url?: string
  issues: Array<{
    code: string
    blockId?: string
    stepId?: string
    message?: string
    instance?: number
    parameters?: string[]
  }>
}
```

### `CardRecordsPage`

```ts
type CardRecordsPage = {
  records: Array<{
    id: string
    schema: string
    title?: string
    values: Record<string, unknown>
    tableRows?: Record<string, unknown>[]
  }>
  has_more_records: boolean
  issues: Array<{
    code: string
    blockId?: string
    stepId?: string
    message?: string
    instance?: number
    parameters?: string[]
  }>
}
```

### `JourneySessionState`

```ts
type JourneySessionState = {
  session: {
    id: string // uuid
    journey_id: string
    revision_id?: string
    status: "open" | "finished" | "expired" | "discarded"
    version: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
  }
  view: {
    journeyId?: string
    step?: {
      id: { ... }
      name: { ... }
      displayName: { ... }
      title?: { ... }
      subtitle?: { ... }
    }
    blocks: Array<{
      id: { ... }
      name: { ... }
      displayName: { ... }
      type: { ... }
      required: { ... }
      settings?: { ... }
      answer?: { ... }
      value?: { ... }
      warnings?: { ... }
      offers?: { ... }
      currentOffer?: { ... }
      promoCodes?: { ... }
      asksForStreet?: { ... }
      consents?: { ... }
      records?: { ... }
      hasMoreRecords?: { ... }
      selectedRecords?: { ... }
      canSearchRecords?: { ... }
      recordsUnavailable?: { ... }
      meters?: { ... }
      entities?: { ... }
      options?: { ... }
      hasMoreOptions?: { ... }
      canSearchOptions?: { ... }
      selectedOptions?: { ... }
      devices?: { ... }
      needsScreen?: { ... }
      signedIn?: { ... }
      document?: { ... }
      attribute?: { ... }
      summary?: { ... }
      instances?: { ... }
    }>
    isSubmitStep: boolean
    isFinished: boolean
    canGoBack: boolean
  }
  issues: Array<{
    code: string
    blockId?: string
    stepId?: string
    message?: string
    instance?: number
    parameters?: string[]
  }>
}
```

### `ProgressToSave`

```ts
type ProgressToSave = {
  journey_id: string
  progress: Record<string, unknown>
  base_version?: number
}
```

### `KeptJourneySession`

```ts
type KeptJourneySession = {
  session: {
    id: string // uuid
    journey_id: string
    revision_id?: string
    status: "open" | "finished" | "expired" | "discarded"
    version: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
  }
}
```

### `JourneySessionProgress`

```ts
type JourneySessionProgress = {
  session: {
    id: string // uuid
    journey_id: string
    revision_id?: string
    status: "open" | "finished" | "expired" | "discarded"
    version: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
  }
  progress: Record<string, unknown>
}
```

### `JourneySessionList`

```ts
type JourneySessionList = {
  results: Array<{
    id: string // uuid
    journey_id: string
    revision_id?: string
    status: "open" | "finished" | "expired" | "discarded"
    version: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
  }>
}
```

### `StartedJourneySession`

```ts
type StartedJourneySession = {
  session: {
    id: string // uuid
    journey_id: string
    revision_id?: string
    status: "open" | "finished" | "expired" | "discarded"
    version: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
  }
  view: {
    journeyId?: string
    step?: {
      id: { ... }
      name: { ... }
      displayName: { ... }
      title?: { ... }
      subtitle?: { ... }
    }
    blocks: Array<{
      id: { ... }
      name: { ... }
      displayName: { ... }
      type: { ... }
      required: { ... }
      settings?: { ... }
      answer?: { ... }
      value?: { ... }
      warnings?: { ... }
      offers?: { ... }
      currentOffer?: { ... }
      promoCodes?: { ... }
      asksForStreet?: { ... }
      consents?: { ... }
      records?: { ... }
      hasMoreRecords?: { ... }
      selectedRecords?: { ... }
      canSearchRecords?: { ... }
      recordsUnavailable?: { ... }
      meters?: { ... }
      entities?: { ... }
      options?: { ... }
      hasMoreOptions?: { ... }
      canSearchOptions?: { ... }
      selectedOptions?: { ... }
      devices?: { ... }
      needsScreen?: { ... }
      signedIn?: { ... }
      document?: { ... }
      attribute?: { ... }
      summary?: { ... }
      instances?: { ... }
    }>
    isSubmitStep: boolean
    isFinished: boolean
    canGoBack: boolean
  }
  issues: Array<{
    code: string
    blockId?: string
    stepId?: string
    message?: string
    instance?: number
    parameters?: string[]
  }>
  secret: string
}
```

### `JourneyNotSupported`

```ts
type JourneyNotSupported = {
  error: string
  issues: Array<{
    code: string
    blockId?: string
    stepId?: string
    message?: string
    instance?: number
    parameters?: string[]
  }>
  reason?: string
}
```

### `Issue`

```ts
type Issue = {
  code: string
  blockId?: string
  stepId?: string
  message?: string
  instance?: number
  parameters?: string[]
}
```

### `View`

```ts
type View = {
  journeyId?: string
  step?: {
    id: string
    name: string
    displayName: string
    title?: string
    subtitle?: string
  }
  blocks: Array<{
    id: string
    name: string
    displayName: string
    type: string
    required: boolean
    settings?: Record<string, unknown>
    answer?: Record<string, unknown>
    value?: unknown
    warnings?: string[]
    offers?: Array<{
      productId: { ... }
      priceId: { ... }
      name: { ... }
      description?: { ... }
      currency: { ... }
      priceDisplay: { ... }
      charges: { ... }
      catalogReference?: { ... }
    }>
    currentOffer?: {
      productId: { ... }
      priceId: { ... }
      name: { ... }
      description?: { ... }
      currency: { ... }
      priceDisplay: { ... }
      charges: { ... }
      catalogReference?: { ... }
    }
    promoCodes?: string[]
    asksForStreet?: {
      zipCode: { ... }
      city: { ... }
    }
    consents?: Array<{
      topics: { ... }
      text: { ... }
      required: { ... }
      isAgreed: { ... }
    }>
    records?: Array<{
      id: { ... }
      schema: { ... }
      title?: { ... }
      values: { ... }
      tableRows?: { ... }
    }>
    hasMoreRecords?: boolean
    selectedRecords?: Array<{
      id: { ... }
      schema: { ... }
      title?: { ... }
      values: { ... }
      tableRows?: { ... }
    }>
    canSearchRecords?: boolean
    recordsUnavailable?: boolean
    meters?: Array<{
      id: { ... }
      meterNumber: { ... }
      counters: { ... }
    }>
    entities?: Record<string, unknown>[]
    options?: Array<{
      value: { ... }
      label: { ... }
    }>
    hasMoreOptions?: boolean
    canSearchOptions?: boolean
    selectedOptions?: Array<{
      value: { ... }
      label: { ... }
    }>
    devices?: Array<{
      name: { ... }
      hasFixedDemand: { ... }
      isOther?: { ... }
    }>
    needsScreen?: boolean
    signedIn?: boolean
    document?: {
      linkText?: { ... }
    }
    attribute?: {
      name: { ... }
      label: { ... }
      type: { ... }
      editable: { ... }
    }
    summary?: Array<{
  // ...
}
```

### `Block`

```ts
type Block = {
  id: string
  name: string
  displayName: string
  type: string
  required: boolean
  settings?: Record<string, unknown>
  answer?: Record<string, unknown>
  value?: unknown
  warnings?: string[]
  offers?: Array<{
    productId: string
    priceId: string
    name: string
    description?: string
    currency: string
    priceDisplay: "price" | "starting_price" | "on_request" | "estimated"
    charges: Array<{
      charged: { ... }
      total: { ... }
      beforeTax: { ... }
      tax: { ... }
    }>
    catalogReference?: Record<string, unknown>
  }>
  currentOffer?: {
    productId: string
    priceId: string
    name: string
    description?: string
    currency: string
    priceDisplay: "price" | "starting_price" | "on_request" | "estimated"
    charges: Array<{
      charged: { ... }
      total: { ... }
      beforeTax: { ... }
      tax: { ... }
    }>
    catalogReference?: Record<string, unknown>
  }
  promoCodes?: string[]
  asksForStreet?: {
    zipCode: string
    city: string
  }
  consents?: Array<{
    topics: string[]
    text: string
    required: boolean
    isAgreed: boolean
  }>
  records?: Array<{
    id: string
    schema: string
    title?: string
    values: Record<string, unknown>
    tableRows?: Record<string, unknown>[]
  }>
  hasMoreRecords?: boolean
  selectedRecords?: Array<{
    id: string
    schema: string
    title?: string
    values: Record<string, unknown>
    tableRows?: Record<string, unknown>[]
  }>
  canSearchRecords?: boolean
  recordsUnavailable?: boolean
  meters?: Array<{
    id: string
    meterNumber: string
    counters: Array<{
      id: { ... }
      obisNumber?: { ... }
      direction: { ... }
      tariffType?: { ... }
      unit?: { ... }
      lastReading?: { ... }
      highestReading?: { ... }
    }>
  }>
  entities?: Record<string, unknown>[]
  options?: Array<{
    value: string
    label: string
  }>
  hasMoreOptions?: boolean
  canSearchOptions?: boolean
  selectedOptions?: Array<{
    value: string
    label: string
  }>
  devices?: Array<{
    name: string
    hasFixedDemand: boolean
    isOther?: boolean
  }>
  needsScreen?: boolean
  signedIn?: boolean
  document?: {
  // ...
}
```

### `Instance`

```ts
type Instance = {
  blocks: Array<{
    id: string
    name: string
    displayName: string
    type: string
    required: boolean
    settings?: Record<string, unknown>
    answer?: Record<string, unknown>
    value?: unknown
    warnings?: string[]
    offers?: Array<{
      productId: { ... }
      priceId: { ... }
      name: { ... }
      description?: { ... }
      currency: { ... }
      priceDisplay: { ... }
      charges: { ... }
      catalogReference?: { ... }
    }>
    currentOffer?: {
      productId: { ... }
      priceId: { ... }
      name: { ... }
      description?: { ... }
      currency: { ... }
      priceDisplay: { ... }
      charges: { ... }
      catalogReference?: { ... }
    }
    promoCodes?: string[]
    asksForStreet?: {
      zipCode: { ... }
      city: { ... }
    }
    consents?: Array<{
      topics: { ... }
      text: { ... }
      required: { ... }
      isAgreed: { ... }
    }>
    records?: Array<{
      id: { ... }
      schema: { ... }
      title?: { ... }
      values: { ... }
      tableRows?: { ... }
    }>
    hasMoreRecords?: boolean
    selectedRecords?: Array<{
      id: { ... }
      schema: { ... }
      title?: { ... }
      values: { ... }
      tableRows?: { ... }
    }>
    canSearchRecords?: boolean
    recordsUnavailable?: boolean
    meters?: Array<{
      id: { ... }
      meterNumber: { ... }
      counters: { ... }
    }>
    entities?: Record<string, unknown>[]
    options?: Array<{
      value: { ... }
      label: { ... }
    }>
    hasMoreOptions?: boolean
    canSearchOptions?: boolean
    selectedOptions?: Array<{
      value: { ... }
      label: { ... }
    }>
    devices?: Array<{
      name: { ... }
      hasFixedDemand: { ... }
      isOther?: { ... }
    }>
    needsScreen?: boolean
    signedIn?: boolean
    document?: {
      linkText?: { ... }
    }
    attribute?: {
      name: { ... }
      label: { ... }
      type: { ... }
      editable: { ... }
    }
    summary?: Array<{
      stepId: { ... }
      stepName: { ... }
      rows: { ... }
    }>
    instances?: { ... }[]
  }>
}
```

### `Offer`

A product a block offers, with the price it is offered at.

```ts
type Offer = {
  productId: string
  priceId: string
  name: string
  description?: string
  currency: string
  priceDisplay: "price" | "starting_price" | "on_request" | "estimated"
  charges: Array<{
    charged: "once" | "weekly" | "monthly" | "every_quarter" | "every_6_months" | "yearly"
    total: number
    beforeTax: number
    tax: number
  }>
  catalogReference?: Record<string, unknown>
}
```

### `Charge`

```ts
type Charge = {
  charged: "once" | "weekly" | "monthly" | "every_quarter" | "every_6_months" | "yearly"
  total: number
  beforeTax: number
  tax: number
}
```

### `Consent`

```ts
type Consent = {
  topics: string[]
  text: string
  required: boolean
  isAgreed: boolean
}
```

### `CalculatorDevice`

```ts
type CalculatorDevice = {
  name: string
  hasFixedDemand: boolean
  isOther?: boolean
}
```

### `EntityAttribute`

The attribute an entity attribute block shows, of the entity it is set up for: the contract an entity finder chose, the entity the session is opened for, or the customer's contact. The block's value holds the attribute's value on the entity (`oldValue`), its new value (`newValue`), the entity's ID (

```ts
type EntityAttribute = {
  name: string
  label: string
  type: string
  editable: boolean
}
```

### `CardRecord`

```ts
type CardRecord = {
  id: string
  schema: string
  title?: string
  values: Record<string, unknown>
  tableRows?: Record<string, unknown>[]
}
```

### `ChoiceOption`

```ts
type ChoiceOption = {
  value: string
  label: string
}
```

### `Meter`

```ts
type Meter = {
  id: string
  meterNumber: string
  counters: Array<{
    id: string
    obisNumber?: string
    direction: "feed-in" | "feed-out"
    tariffType?: string
    unit?: string
    lastReading?: {
      value: { ... }
      readAt?: { ... }
    }
    highestReading?: number
  }>
}
```

### `MeterCounter`

```ts
type MeterCounter = {
  id: string
  obisNumber?: string
  direction: "feed-in" | "feed-out"
  tariffType?: string
  unit?: string
  lastReading?: {
    value: number
    readAt?: string // date-time
  }
  highestReading?: number
}
```

### `SummarySection`

```ts
type SummarySection = {
  stepId: string
  stepName: string
  rows: Array<{
    blockId: string
    title: string
    value?: unknown
    instances?: { ... }[][]
  }>
}
```

### `SummaryRow`

A summarised answer, or a repeatable group with the rows of each of its instances.

```ts
type SummaryRow = {
  blockId: string
  title: string
  value?: unknown
  instances?: { ... }[][]
}
```
