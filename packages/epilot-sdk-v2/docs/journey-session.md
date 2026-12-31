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
- [`returnJourneySessionHandoff`](#returnjourneysessionhandoff)
- [`listJourneySessionRecords`](#listjourneysessionrecords)
- [`listJourneySessionOptions`](#listjourneysessionoptions)
- [`getJourneySessionDocument`](#getjourneysessiondocument)
- [`identifyJourneySession`](#identifyjourneysession)
- [`saveJourneySessionProgress`](#savejourneysessionprogress)
- [`getJourneySessionProgress`](#getjourneysessionprogress)

**Journey Session Reviews**
- [`openJourneySessionForTask`](#openjourneysessionfortask)
- [`listJourneySessionRevisions`](#listjourneysessionrevisions)
- [`getJourneySessionRevision`](#getjourneysessionrevision)
- [`setJourneySessionRevisionFlags`](#setjourneysessionrevisionflags)
- [`decideJourneySessionRevision`](#decidejourneysessionrevision)

**Public Journey Sessions**
- [`startPublicJourneySession`](#startpublicjourneysession)
- [`openPublicJourneySessionHandoff`](#openpublicjourneysessionhandoff)
- [`getPublicJourneySession`](#getpublicjourneysession)
- [`discardPublicJourneySession`](#discardpublicjourneysession)
- [`sendPublicJourneySessionCommand`](#sendpublicjourneysessioncommand)
- [`savePublicJourneySessionProgress`](#savepublicjourneysessionprogress)
- [`getPublicJourneySessionProgress`](#getpublicjourneysessionprogress)
- [`handOffPublicJourneySession`](#handoffpublicjourneysession)
- [`returnPublicJourneySessionHandoff`](#returnpublicjourneysessionhandoff)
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
- [`AttachedEntity`](#attachedentity)
- [`SessionFlow`](#sessionflow)
- [`RevisionSummary`](#revisionsummary)
- [`ReviewDecision`](#reviewdecision)
- [`SessionRevision`](#sessionrevision)
- [`RevisionFlag`](#revisionflag)
- [`SessionRevisionDetail`](#sessionrevisiondetail)
- [`AnswerChange`](#answerchange)
- [`SessionRevisionList`](#sessionrevisionlist)
- [`ReviewedRevision`](#reviewedrevision)
- [`FlagsToSet`](#flagstoset)
- [`DecisionToTake`](#decisiontotake)
- [`TaskToOpen`](#tasktoopen)
- [`OpenedReview`](#openedreview)
- [`Handoff`](#handoff)
- [`HandoffLink`](#handofflink)
- [`HandoffToOpen`](#handofftoopen)
- [`OpenedHandoff`](#openedhandoff)
- [`Submission`](#submission)
- [`SubmissionState`](#submissionstate)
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
- [`ReviewedStep`](#reviewedstep)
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
- [`Questions`](#questions)
- [`Question`](#question)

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

Lists the Journey Sessions of the customer who is logged in that can still be carried on, the one changed last first. With entity_id, lists instead every Journey Session attached to that entity (filte

`GET /v1/journey_sessions`

```ts
const { data } = await client.listJourneySessions({
  journey_id: 'example',
  entity_id: 'example',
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
      "save_count": 0,
      "started_at": "1970-01-01T00:00:00.000Z",
      "changed_at": "1970-01-01T00:00:00.000Z",
      "finished_at": "1970-01-01T00:00:00.000Z",
      "expires_at": "1970-01-01T00:00:00.000Z",
      "submissions": [
        {
          "step_id": "string",
          "at": "1970-01-01T00:00:00.000Z",
          "state": "submitting",
          "submission_id": "string"
        }
      ],
      "handoff": {
        "opened": true,
        "expires_at": "1970-01-01T00:00:00.000Z"
      },
      "attached_entity": {
        "entity_id": "string",
        "schema": "string"
      },
      "flow": {
        "execution_id": "string",
        "journey_id": "string",
        "task_id": "string"
      },
      "latest_revision": {
        "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        "decision": "pending",
        "flag_count": 0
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
    "save_count": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z",
        "state": "submitting",
        "submission_id": "string"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    },
    "attached_entity": {
      "entity_id": "string",
      "schema": "string"
    },
    "flow": {
      "execution_id": "string",
      "journey_id": "string",
      "task_id": "string"
    },
    "latest_revision": {
      "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "decision": "pending",
      "flag_count": 0
    }
  },
  "progress": {},
  "review": {
    "mode": "fill",
    "own_handover": true,
    "flags": [
      {
        "blockId": "string",
        "stepId": "string",
        "comment": "string"
      }
    ],
    "message": "string",
    "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6"
  },
  "lease": "string"
}
```

</details>

---

### `openJourneySessionForTask`

Opens the Journey Session of a flow's journey task for the customer the task is assigned to, and returns a handoff link that opens it in the Journey App. The task is read from the Flows API by this AP

`POST /v1/journey_sessions/open_for_task`

```ts
const { data } = await client.openJourneySessionForTask(
  null,
  {
    flow_execution_id: 'string',
    task_id: 'string'
  },
)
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

### `getJourneySession`

Returns what a Journey Session of the customer who is logged in shows or asks now.

`GET /v1/journey_sessions/{session_id}`

```ts
const { data } = await client.getJourneySession({
  session_id: 'example',
  x-journey-session-secret: 'example',
  include: 'example',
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
    include: 'example',
  },
  {
    type: 'answer',
    answers: {},
    analytics_session_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    last_seen_save_count: 1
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

### `returnJourneySessionHandoff`

Gives a Journey Session handed over to a browser back at once, instead of when the handoff's lease ends, so that the caller who handed it over can carry on. The browser that holds it does so after its

`POST /v1/journey_sessions/{session_id}/handoff/return`

```ts
const { data } = await client.returnJourneySessionHandoff({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

---

### `listJourneySessionRecords`

Lists one page of the records a Cards block of the logged-in customer's Journey Session lets the visitor choose from, searched for a text where the block can be searched. Reading changes nothing in th

`GET /v1/journey_sessions/{session_id}/blocks/{block_id}/records`

```ts
const { data } = await client.listJourneySessionRecords({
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
      "fields": [
        {
          "field": "string",
          "status": "missing",
          "message": "string"
        }
      ],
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
      "fields": [
        {
          "field": "string",
          "status": "missing",
          "message": "string"
        }
      ],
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
      "fields": [
        {
          "field": "string",
          "status": "missing",
          "message": "string"
        }
      ],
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
    last_seen_save_count: 0,
    nonce: 'string'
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
    "save_count": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z",
        "state": "submitting",
        "submission_id": "string"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    },
    "attached_entity": {
      "entity_id": "string",
      "schema": "string"
    },
    "flow": {
      "execution_id": "string",
      "journey_id": "string",
      "task_id": "string"
    },
    "latest_revision": {
      "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "decision": "pending",
      "flag_count": 0
    }
  }
}
```

</details>

---

### `getJourneySessionProgress`

Returns the progress of a Journey Session of the customer who is logged in, as the Journey Engine saves it, so a surface that runs the engine itself can resume it, on another device as well. Whoever h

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
    "save_count": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z",
        "state": "submitting",
        "submission_id": "string"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    },
    "attached_entity": {
      "entity_id": "string",
      "schema": "string"
    },
    "flow": {
      "execution_id": "string",
      "journey_id": "string",
      "task_id": "string"
    },
    "latest_revision": {
      "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "decision": "pending",
      "flag_count": 0
    }
  },
  "progress": {},
  "review": {
    "mode": "fill",
    "own_handover": true,
    "flags": [
      {
        "blockId": "string",
        "stepId": "string",
        "comment": "string"
      }
    ],
    "message": "string",
    "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6"
  }
}
```

</details>

---

### `listJourneySessionRevisions`

Lists the session revisions of a Journey Session, the oldest first, without their progress, for a customer whose portal lets them read the entity the session is attached to, or who holds the session.

`GET /v1/journey_sessions/{session_id}/revisions`

```ts
const { data } = await client.listJourneySessionRevisions({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "results": [
    {
      "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "session_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "created_at": "1970-01-01T00:00:00.000Z",
      "created_by": "string",
      "step_id": "string",
      "decision": "pending",
      "decided_at": "1970-01-01T00:00:00.000Z",
      "decided_by": "string",
      "flags": [
        {
          "block_id": "string",
          "step_id": "string",
          "comment": "string",
          "by": "string",
          "at": "1970-01-01T00:00:00.000Z"
        }
      ]
    }
  ]
}
```

</details>

---

### `getJourneySessionRevision`

Returns a session revision with its progress and the answers that changed since the session revision before it, for a customer whose portal lets them read the entity the session is attached to, or who

`GET /v1/journey_sessions/{session_id}/revisions/{session_revision_id}`

```ts
const { data } = await client.getJourneySessionRevision({
  session_id: 'example',
  session_revision_id: 'example',
  x-journey-session-secret: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "session_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "step_id": "string",
  "decision": "pending",
  "decided_at": "1970-01-01T00:00:00.000Z",
  "decided_by": "string",
  "flags": [
    {
      "block_id": "string",
      "step_id": "string",
      "comment": "string",
      "by": "string",
      "at": "1970-01-01T00:00:00.000Z"
    }
  ],
  "progress": {},
  "changes": [
    {
      "block_id": "string",
      "step_id": "string",
      "before": {},
      "after": {}
    }
  ]
}
```

</details>

---

### `setJourneySessionRevisionFlags`

Replaces the flags of the session revision under review, each a comment on an answer, for the reviewer who holds the lease of a handoff opened for its review. A flag that stays as it was keeps who set

`PUT /v1/journey_sessions/{session_id}/revisions/{session_revision_id}/flags`

```ts
const { data } = await client.setJourneySessionRevisionFlags(
  {
    session_id: 'example',
    session_revision_id: 'example',
    x-journey-session-secret: 'example',
  },
  {
    flags: [
      {
        block_id: 'string',
        step_id: 'string',
        comment: 'string'
      }
    ]
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "revision": {
    "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "session_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "created_at": "1970-01-01T00:00:00.000Z",
    "created_by": "string",
    "step_id": "string",
    "decision": "pending",
    "decided_at": "1970-01-01T00:00:00.000Z",
    "decided_by": "string",
    "flags": [
      {
        "block_id": "string",
        "step_id": "string",
        "comment": "string",
        "by": "string",
        "at": "1970-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

</details>

---

### `decideJourneySessionRevision`

Decides on the session revision under review, for the reviewer who holds the lease of a handoff opened for its review, unless they handed it over themselves (`own_handover`): approves it, which needs 

`POST /v1/journey_sessions/{session_id}/revisions/{session_revision_id}/decision`

```ts
const { data } = await client.decideJourneySessionRevision(
  {
    session_id: 'example',
    session_revision_id: 'example',
    x-journey-session-secret: 'example',
  },
  {
    decision: 'approved'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "revision": {
    "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "session_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "created_at": "1970-01-01T00:00:00.000Z",
    "created_by": "string",
    "step_id": "string",
    "decision": "pending",
    "decided_at": "1970-01-01T00:00:00.000Z",
    "decided_by": "string",
    "flags": [
      {
        "block_id": "string",
        "step_id": "string",
        "comment": "string",
        "by": "string",
        "at": "1970-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

</details>

---

### `startPublicJourneySession`

Starts a Journey Session for a visitor nobody knows yet, on a public journey, and returns what to show or ask first. The response carries the session's secret once; every later request has to present 

`POST /v1/journey_sessions/public`

```ts
const { data } = await client.startPublicJourneySession(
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
    "save_count": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z",
        "state": "submitting",
        "submission_id": "string"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    },
    "attached_entity": {
      "entity_id": "string",
      "schema": "string"
    },
    "flow": {
      "execution_id": "string",
      "journey_id": "string",
      "task_id": "string"
    },
    "latest_revision": {
      "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "decision": "pending",
      "flag_count": 0
    }
  },
  "progress": {},
  "review": {
    "mode": "fill",
    "own_handover": true,
    "flags": [
      {
        "blockId": "string",
        "stepId": "string",
        "comment": "string"
      }
    ],
    "message": "string",
    "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6"
  },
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
  include: 'example',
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
    x-epilot-ai-agent-id: 'example',
    x-epilot-conversation-id: 'example',
    include: 'example',
  },
  {
    type: 'answer',
    answers: {},
    analytics_session_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    last_seen_save_count: 1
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
    last_seen_save_count: 0,
    nonce: 'string'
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
    "save_count": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z",
        "state": "submitting",
        "submission_id": "string"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    },
    "attached_entity": {
      "entity_id": "string",
      "schema": "string"
    },
    "flow": {
      "execution_id": "string",
      "journey_id": "string",
      "task_id": "string"
    },
    "latest_revision": {
      "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "decision": "pending",
      "flag_count": 0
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
    "save_count": 0,
    "started_at": "1970-01-01T00:00:00.000Z",
    "changed_at": "1970-01-01T00:00:00.000Z",
    "finished_at": "1970-01-01T00:00:00.000Z",
    "expires_at": "1970-01-01T00:00:00.000Z",
    "submissions": [
      {
        "step_id": "string",
        "at": "1970-01-01T00:00:00.000Z",
        "state": "submitting",
        "submission_id": "string"
      }
    ],
    "handoff": {
      "opened": true,
      "expires_at": "1970-01-01T00:00:00.000Z"
    },
    "attached_entity": {
      "entity_id": "string",
      "schema": "string"
    },
    "flow": {
      "execution_id": "string",
      "journey_id": "string",
      "task_id": "string"
    },
    "latest_revision": {
      "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "decision": "pending",
      "flag_count": 0
    }
  },
  "progress": {},
  "review": {
    "mode": "fill",
    "own_handover": true,
    "flags": [
      {
        "blockId": "string",
        "stepId": "string",
        "comment": "string"
      }
    ],
    "message": "string",
    "session_revision_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6"
  }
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

### `returnPublicJourneySessionHandoff`

Gives a Journey Session handed over to a browser back at once, instead of when the handoff's lease ends, so that whoever handed it over can carry on. The browser that holds it does so with the lease a

`POST /v1/journey_sessions/public/{session_id}/handoff/return`

```ts
const { data } = await client.returnPublicJourneySessionHandoff({
  session_id: 'example',
  x-journey-session-secret: 'example',
})
```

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
      "fields": [
        {
          "field": "string",
          "status": "missing",
          "message": "string"
        }
      ],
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
      "fields": [
        {
          "field": "string",
          "status": "missing",
          "message": "string"
        }
      ],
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
      "fields": [
        {
          "field": "string",
          "status": "missing",
          "message": "string"
        }
      ],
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
  analytics_session_id?: string // uuid
  last_seen_save_count?: number
}
```

### `JourneySession`

```ts
type JourneySession = {
  id: string // uuid
  journey_id: string
  revision_id?: string
  status: "open" | "finished" | "expired" | "discarded"
  save_count: number
  started_at: string // date-time
  changed_at: string // date-time
  finished_at?: string // date-time
  expires_at: string // date-time
  submissions: Array<{
    step_id: string
    at: string // date-time
    state?: "submitting" | "created" | "not_created" | "unclear"
    submission_id?: string
  }>
  handoff?: {
    opened: boolean
    expires_at: string // date-time
  }
  attached_entity?: {
    entity_id: string
    schema: string
  }
  flow?: {
    execution_id: string
    journey_id: string
    task_id: string
  }
  latest_revision?: {
    session_revision_id: string // uuid
    decision: "pending" | "changes_requested" | "approved"
    flag_count: number
  }
}
```

### `AttachedEntity`

The entity the Journey Session is attached to, the one the journey's `sessionAttachment` context parameter loads. Absent, the session belongs to its customer.

```ts
type AttachedEntity = {
  entity_id: string
  schema: string
}
```

### `SessionFlow`

The flow the Journey Session runs in, for a session opened for a task.

```ts
type SessionFlow = {
  execution_id: string
  journey_id: string
  task_id: string
}
```

### `RevisionSummary`

The latest session revision of the Journey Session. While it waits for its review or for corrections, the answers are kept whatever `expires_at` says.

```ts
type RevisionSummary = {
  session_revision_id: string // uuid
  decision: "pending" | "changes_requested" | "approved"
  flag_count: number
}
```

### `ReviewDecision`

```ts
type ReviewDecision = "pending" | "changes_requested" | "approved"
```

### `SessionRevision`

A Journey Session as it stood when it was handed over for review, which never changes but for its review.

```ts
type SessionRevision = {
  session_revision_id: string // uuid
  session_id: string // uuid
  created_at: string // date-time
  created_by: string
  step_id: string
  decision: "pending" | "changes_requested" | "approved"
  decided_at?: string // date-time
  decided_by?: string
  flags: Array<{
    block_id: string
    step_id: string
    comment: string
    by: string
    at: string // date-time
  }>
}
```

### `RevisionFlag`

```ts
type RevisionFlag = {
  block_id: string
  step_id: string
  comment: string
  by: string
  at: string // date-time
}
```

### `SessionRevisionDetail`

```ts
type SessionRevisionDetail = {
  session_revision_id: string // uuid
  session_id: string // uuid
  created_at: string // date-time
  created_by: string
  step_id: string
  decision: "pending" | "changes_requested" | "approved"
  decided_at?: string // date-time
  decided_by?: string
  flags: Array<{
    block_id: string
    step_id: string
    comment: string
    by: string
    at: string // date-time
  }>
  progress: Record<string, unknown>
  changes: Array<{
    block_id: string
    step_id?: string
    before: unknown
    after: unknown
  }>
}
```

### `AnswerChange`

```ts
type AnswerChange = {
  block_id: string
  step_id?: string
  before: unknown
  after: unknown
}
```

### `SessionRevisionList`

```ts
type SessionRevisionList = {
  results: Array<{
    session_revision_id: string // uuid
    session_id: string // uuid
    created_at: string // date-time
    created_by: string
    step_id: string
    decision: "pending" | "changes_requested" | "approved"
    decided_at?: string // date-time
    decided_by?: string
    flags: Array<{
      block_id: { ... }
      step_id: { ... }
      comment: { ... }
      by: { ... }
      at: { ... }
    }>
  }>
}
```

### `ReviewedRevision`

```ts
type ReviewedRevision = {
  revision: {
    session_revision_id: string // uuid
    session_id: string // uuid
    created_at: string // date-time
    created_by: string
    step_id: string
    decision: "pending" | "changes_requested" | "approved"
    decided_at?: string // date-time
    decided_by?: string
    flags: Array<{
      block_id: { ... }
      step_id: { ... }
      comment: { ... }
      by: { ... }
      at: { ... }
    }>
  }
}
```

### `FlagsToSet`

```ts
type FlagsToSet = {
  flags: Array<{
    block_id: string
    step_id: string
    comment: string
  }>
}
```

### `DecisionToTake`

```ts
type DecisionToTake = {
  decision: "approved" | "changes_requested"
}
```

### `TaskToOpen`

```ts
type TaskToOpen = {
  flow_execution_id: string
  task_id: string
}
```

### `OpenedReview`

What a handoff a flow's task gave was opened for: the mode, the flags to show, as the Journey Engine takes them on resume, and the session revision under review or to correct.

```ts
type OpenedReview = {
  mode: "fill" | "review"
  own_handover: boolean
  flags: Array<{
    blockId: string
    stepId: string
    comment: string
  }>
  message?: string
  session_revision_id?: string // uuid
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
    save_count: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
      state?: { ... }
      submission_id?: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
    attached_entity?: {
      entity_id: { ... }
      schema: { ... }
    }
    flow?: {
      execution_id: { ... }
      journey_id: { ... }
      task_id: { ... }
    }
    latest_revision?: {
      session_revision_id: { ... }
      decision: { ... }
      flag_count: { ... }
    }
  }
  progress: Record<string, unknown>
  review?: {
    mode: "fill" | "review"
    own_handover: boolean
    flags: Array<{
      blockId: { ... }
      stepId: { ... }
      comment: { ... }
    }>
    message?: string
    session_revision_id?: string // uuid
  }
  lease: string
}
```

### `Submission`

```ts
type Submission = {
  step_id: string
  at: string // date-time
  state?: "submitting" | "created" | "not_created" | "unclear"
  submission_id?: string
}
```

### `SubmissionState`

What became of a submission this API sent. `submitting`: accepted and not created yet. `created`: created. `not_created`: failed, with nothing created. `unclear`: failed, or not heard of for ten minutes, and it may have been created. Absent for one a browser sent, one sent before this was recorded, 

```ts
type SubmissionState = "submitting" | "created" | "not_created" | "unclear"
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
    fields?: Array<{
      field: { ... }
      status: { ... }
      message?: { ... }
    }>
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
    fields?: Array<{
      field: { ... }
      status: { ... }
      message?: { ... }
    }>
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
    fields?: Array<{
      field: { ... }
      status: { ... }
      message?: { ... }
    }>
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
    save_count: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
      state?: { ... }
      submission_id?: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
    attached_entity?: {
      entity_id: { ... }
      schema: { ... }
    }
    flow?: {
      execution_id: { ... }
      journey_id: { ... }
      task_id: { ... }
    }
    latest_revision?: {
      session_revision_id: { ... }
      decision: { ... }
      flag_count: { ... }
    }
  }
  view: {
    journeyId?: string
    mode: "fill" | "correction" | "review"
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
      flag?: { ... }
      instances?: { ... }
    }>
    steps?: Array<{
      step: { ... }
      blocks: { ... }
    }>
    isSubmitStep: boolean
    isFinished: boolean
    canGoBack: boolean
  }
  issues: Array<{
    code: string
    blockId?: string
    fields?: Array<{
      field: { ... }
      status: { ... }
      message?: { ... }
    }>
    stepId?: string
    message?: string
    instance?: number
  // ...
}
```

### `ProgressToSave`

```ts
type ProgressToSave = {
  journey_id: string
  progress: Record<string, unknown>
  last_seen_save_count?: number
  nonce?: string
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
    save_count: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
      state?: { ... }
      submission_id?: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
    attached_entity?: {
      entity_id: { ... }
      schema: { ... }
    }
    flow?: {
      execution_id: { ... }
      journey_id: { ... }
      task_id: { ... }
    }
    latest_revision?: {
      session_revision_id: { ... }
      decision: { ... }
      flag_count: { ... }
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
    save_count: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
      state?: { ... }
      submission_id?: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
    attached_entity?: {
      entity_id: { ... }
      schema: { ... }
    }
    flow?: {
      execution_id: { ... }
      journey_id: { ... }
      task_id: { ... }
    }
    latest_revision?: {
      session_revision_id: { ... }
      decision: { ... }
      flag_count: { ... }
    }
  }
  progress: Record<string, unknown>
  review?: {
    mode: "fill" | "review"
    own_handover: boolean
    flags: Array<{
      blockId: { ... }
      stepId: { ... }
      comment: { ... }
    }>
    message?: string
    session_revision_id?: string // uuid
  }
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
    save_count: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
      state?: { ... }
      submission_id?: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
    attached_entity?: {
      entity_id: { ... }
      schema: { ... }
    }
    flow?: {
      execution_id: { ... }
      journey_id: { ... }
      task_id: { ... }
    }
    latest_revision?: {
      session_revision_id: { ... }
      decision: { ... }
      flag_count: { ... }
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
    save_count: number
    started_at: string // date-time
    changed_at: string // date-time
    finished_at?: string // date-time
    expires_at: string // date-time
    submissions: Array<{
      step_id: { ... }
      at: { ... }
      state?: { ... }
      submission_id?: { ... }
    }>
    handoff?: {
      opened: { ... }
      expires_at: { ... }
    }
    attached_entity?: {
      entity_id: { ... }
      schema: { ... }
    }
    flow?: {
      execution_id: { ... }
      journey_id: { ... }
      task_id: { ... }
    }
    latest_revision?: {
      session_revision_id: { ... }
      decision: { ... }
      flag_count: { ... }
    }
  }
  view: {
    journeyId?: string
    mode: "fill" | "correction" | "review"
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
      flag?: { ... }
      instances?: { ... }
    }>
    steps?: Array<{
      step: { ... }
      blocks: { ... }
    }>
    isSubmitStep: boolean
    isFinished: boolean
    canGoBack: boolean
  }
  issues: Array<{
    code: string
    blockId?: string
    fields?: Array<{
      field: { ... }
      status: { ... }
      message?: { ... }
    }>
    stepId?: string
    message?: string
    instance?: number
  // ...
}
```

### `JourneyNotSupported`

```ts
type JourneyNotSupported = {
  error: string
  issues: Array<{
    code: string
    blockId?: string
    fields?: Array<{
      field: { ... }
      status: { ... }
      message?: { ... }
    }>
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
  fields?: Array<{
    field: string
    status: "missing" | "invalid"
    message?: string
  }>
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
  mode: "fill" | "correction" | "review"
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
  // ...
}
```

### `ReviewedStep`

```ts
type ReviewedStep = {
  step: {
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
      stepId: { ... }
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
    flag?: {
      comment: { ... }
    }
    instances?: { ... }[]
  // ...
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

### `Questions`

The questions of the whole journey, also those of steps the customer has not reached.

```ts
type Questions = {
  isComplete: boolean
  questions: Array<{
    stepId: string
    groupId?: string
    instance?: number
    status: "missing" | "invalid" | "not_decided" | "valid"
    message?: string
    fields?: Array<{
      field: { ... }
      status: { ... }
      message?: { ... }
    }>
    dependsOn?: string[]
    block: {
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
      flag?: { ... }
      instances?: { ... }
    }
  }>
  issues: Array<{
    code: string
    blockId?: string
    fields?: Array<{
      field: { ... }
      status: { ... }
      message?: { ... }
    }>
    stepId?: string
    message?: string
    instance?: number
    parameters?: string[]
  }>
}
```

### `Question`

A block of the journey that takes an answer, with how its answer stands.

```ts
type Question = {
  stepId: string
  groupId?: string
  instance?: number
  status: "missing" | "invalid" | "not_decided" | "valid"
  message?: string
  fields?: Array<{
    field: string
    status: "missing" | "invalid"
    message?: string
  }>
  dependsOn?: string[]
  block: {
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
  // ...
}
```
