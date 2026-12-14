# Pipelines API

- **Base URL:** `https://pipelines.sls.epilot.io`
- **Full API Docs:** [https://docs.epilot.io/api/pipelines](https://docs.epilot.io/api/pipelines)

## Usage

```ts
import { epilot } from '@epilot/sdk'

epilot.authorize(() => '<token>')
const { data } = await epilot.pipelines.listPipelines(...)
```

### Tree-shakeable import

```ts
import { getClient, authorize } from '@epilot/sdk/pipelines'

const pipelinesClient = getClient()
authorize(pipelinesClient, () => '<token>')
const { data } = await pipelinesClient.listPipelines(...)
```

## Operations

**Pipelines**
- [`listPipelines`](#listpipelines)
- [`createPipeline`](#createpipeline)
- [`getPipeline`](#getpipeline)
- [`updatePipeline`](#updatepipeline)
- [`deletePipeline`](#deletepipeline)
- [`getFlowPipelines`](#getflowpipelines)
- [`putFlowPipeline`](#putflowpipeline)
- [`deleteFlowPipeline`](#deleteflowpipeline)
- [`putFlowPortals`](#putflowportals)

**Schemas**
- [`ListPipelinesResp`](#listpipelinesresp)
- [`Pipeline`](#pipeline)
- [`PipelineStage`](#pipelinestage)
- [`PipelineOutcome`](#pipelineoutcome)
- [`PipelinesErrorResp`](#pipelineserrorresp)
- [`PipelineIssue`](#pipelineissue)
- [`CreatePipelineReq`](#createpipelinereq)
- [`UpdatePipelineReq`](#updatepipelinereq)
- [`DeletePipelineReq`](#deletepipelinereq)
- [`PortalReplacement`](#portalreplacement)
- [`FlowPipelinesResp`](#flowpipelinesresp)
- [`FlowPipeline`](#flowpipeline)
- [`PipelineConnection`](#pipelineconnection)
- [`PipelineStart`](#pipelinestart)
- [`PipelineVersionFit`](#pipelineversionfit)
- [`FlowPortals`](#flowportals)
- [`PutConnectionReq`](#putconnectionreq)
- [`DisconnectReq`](#disconnectreq)
- [`PutFlowPortalsReq`](#putflowportalsreq)

### `listPipelines`

All pipelines of the organization, with the number of Flows each is connected to.

`GET /v1/pipelines`

```ts
const { data } = await client.listPipelines()
```

<details>
<summary>Response</summary>

```json
{
  "results": [
    {
      "id": "string",
      "name": "string",
      "stages": [
        {
          "id": "string",
          "name": "string",
          "color": "#4920F2"
        }
      ],
      "outcomes": [
        {
          "id": "string",
          "name": "string",
          "color": "#4920F2"
        }
      ],
      "version": 0,
      "used_in_flows": 0,
      "created_at": "string",
      "updated_at": "string"
    }
  ]
}
```

</details>

---

### `createPipeline`

Creates a pipeline. Stage and outcome ids are assigned by the server.

`POST /v1/pipelines`

```ts
const { data } = await client.createPipeline(
  null,
  {
    name: 'string',
    stages: [
      {
        id: 'string',
        name: 'string',
        color: '#4920F2'
      }
    ],
    outcomes: []
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "name": "string",
  "stages": [
    {
      "id": "string",
      "name": "string",
      "color": "#4920F2"
    }
  ],
  "outcomes": [
    {
      "id": "string",
      "name": "string",
      "color": "#4920F2"
    }
  ],
  "version": 0,
  "used_in_flows": 0,
  "created_at": "string",
  "updated_at": "string"
}
```

</details>

---

### `getPipeline`

A pipeline with its stages and outcomes, and the number of Flows it is connected to.

`GET /v1/pipelines/{pipelineId}`

```ts
const { data } = await client.getPipeline({
  pipelineId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "name": "string",
  "stages": [
    {
      "id": "string",
      "name": "string",
      "color": "#4920F2"
    }
  ],
  "outcomes": [
    {
      "id": "string",
      "name": "string",
      "color": "#4920F2"
    }
  ],
  "version": 0,
  "used_in_flows": 0,
  "created_at": "string",
  "updated_at": "string"
}
```

</details>

---

### `updatePipeline`

Renames, recolours, reorders, adds and removes stages and outcomes, for every connected Flow at once. Removed ids are never reused. A removed stage's start is dropped from every connection; a removed 

`PUT /v1/pipelines/{pipelineId}`

```ts
const { data } = await client.updatePipeline(
  {
    pipelineId: 'example',
  },
  {
    version: 0,
    redirects: {},
    name: 'string',
    stages: [
      {
        id: 'string',
        name: 'string',
        color: '#4920F2'
      }
    ],
    outcomes: []
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "name": "string",
  "stages": [
    {
      "id": "string",
      "name": "string",
      "color": "#4920F2"
    }
  ],
  "outcomes": [
    {
      "id": "string",
      "name": "string",
      "color": "#4920F2"
    }
  ],
  "version": 0,
  "used_in_flows": 0,
  "created_at": "string",
  "updated_at": "string"
}
```

</details>

---

### `deletePipeline`

Deletes a pipeline and disconnects it from every Flow. Refused with 409 `portal_in_use` while a portal shows it, unless `portal_replacements` names a replacement (or null) for each of those Flows.

`DELETE /v1/pipelines/{pipelineId}`

```ts
const { data } = await client.deletePipeline(
  {
    pipelineId: 'example',
  },
  {
    portal_replacements: {}
  },
)
```

---

### `getFlowPipelines`

Pipelines connected to a Flow with their connections, the fit of each on the current Flow and its newest published versions, and the pipelines the customer and installer portals show.

`GET /v1/flows/{flowId}/pipelines`

```ts
const { data } = await client.getFlowPipelines({
  flowId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "flow_id": "string",
  "pipelines": [
    {
      "pipeline": {
        "id": "string",
        "name": "string",
        "stages": [
          {
            "id": "string",
            "name": "string",
            "color": "#4920F2"
          }
        ],
        "outcomes": [
          {
            "id": "string",
            "name": "string",
            "color": "#4920F2"
          }
        ],
        "version": 0,
        "used_in_flows": 0,
        "created_at": "string",
        "updated_at": "string"
      },
      "connection": {
        "flow_id": "string",
        "pipeline_id": "string",
        "version": 0,
        "starts": {},
        "ends": {
          "entries": ["string"]
        },
        "outcomes": {},
        "updated_at": "string"
      },
      "versions": [
        {
          "revision_id": "string",
          "name": "string",
          "published_at": "string",
          "fit": "placed",
          "starts": {},
          "issues": [
            {
              "code": "string",
              "severity": "error",
              "target": "string",
              "node_id": "string",
              "message": "string"
            }
          ]
        }
      ]
    }
  ],
  "portals": {
    "flow_id": "string",
    "ecp": "string",
    "installer": "string",
    "version": 0
  }
}
```

</details>

---

### `putFlowPipeline`

Connects a pipeline to a Flow, or saves where its stages start, its optional end and its outcomes. Checked against the Flow as it is now (422 with `issues` when a start is not a valid boundary). A sta

`PUT /v1/flows/{flowId}/pipelines/{pipelineId}`

```ts
const { data } = await client.putFlowPipeline(
  {
    flowId: 'example',
    pipelineId: 'example',
  },
  {
    version: 0,
    starts: {},
    ends: {
      entries: ['string']
    },
    outcomes: {}
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "pipeline": {
    "id": "string",
    "name": "string",
    "stages": [
      {
        "id": "string",
        "name": "string",
        "color": "#4920F2"
      }
    ],
    "outcomes": [
      {
        "id": "string",
        "name": "string",
        "color": "#4920F2"
      }
    ],
    "version": 0,
    "used_in_flows": 0,
    "created_at": "string",
    "updated_at": "string"
  },
  "connection": {
    "flow_id": "string",
    "pipeline_id": "string",
    "version": 0,
    "starts": {},
    "ends": {
      "entries": ["string"]
    },
    "outcomes": {},
    "updated_at": "string"
  },
  "versions": [
    {
      "revision_id": "string",
      "name": "string",
      "published_at": "string",
      "fit": "placed",
      "starts": {},
      "issues": [
        {
          "code": "string",
          "severity": "error",
          "target": "string",
          "node_id": "string",
          "message": "string"
        }
      ]
    }
  ]
}
```

</details>

---

### `deleteFlowPipeline`

Disconnects a pipeline from a Flow. Refused with 409 `portal_in_use` while a portal of this Flow shows it, unless `portal_replacements` names a replacement or null.

`DELETE /v1/flows/{flowId}/pipelines/{pipelineId}`

```ts
const { data } = await client.deleteFlowPipeline(
  {
    flowId: 'example',
    pipelineId: 'example',
  },
  {
    portal_replacements: {}
  },
)
```

---

### `putFlowPortals`

Chooses the pipeline the customer portal (`ecp`) and the installer portal show for this Flow, or none. The pipeline must be connected to the Flow.

`PUT /v1/flows/{flowId}/portals`

```ts
const { data } = await client.putFlowPortals(
  {
    flowId: 'example',
  },
  {
    ecp: 'string',
    installer: 'string',
    version: 0
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "flow_id": "string",
  "ecp": "string",
  "installer": "string",
  "version": 0
}
```

</details>

---

## Schemas

### `ListPipelinesResp`

```ts
type ListPipelinesResp = {
  results: Array<{
    id: string
    name: string
    stages: Array<{
      id: { ... }
      name: { ... }
      color: { ... }
    }>
    outcomes: Array<{
      id: { ... }
      name: { ... }
      color: { ... }
    }>
    version: number
    used_in_flows?: number
    created_at: string
    updated_at: string
  }>
}
```

### `Pipeline`

```ts
type Pipeline = {
  id: string
  name: string
  stages: Array<{
    id: string
    name: string
    color: string
  }>
  outcomes: Array<{
    id: string
    name: string
    color: string
  }>
  version: number
  used_in_flows?: number
  created_at: string
  updated_at: string
}
```

### `PipelineStage`

```ts
type PipelineStage = {
  id: string
  name: string
  color: string
}
```

### `PipelineOutcome`

End state such as Won or Lost. Not a stage.

```ts
type PipelineOutcome = {
  id: string
  name: string
  color: string
}
```

### `PipelinesErrorResp`

```ts
type PipelinesErrorResp = {
  error: string
  message: string
  issues?: Array<{
    code: string
    severity: "error" | "warning"
    target?: string
    node_id?: string
    message: string
  }>
  portals?: Array<{
    flow_id: string
    portal: "ecp" | "installer"
  }>
}
```

### `PipelineIssue`

```ts
type PipelineIssue = {
  code: string
  severity: "error" | "warning"
  target?: string
  node_id?: string
  message: string
}
```

### `CreatePipelineReq`

```ts
type CreatePipelineReq = {
  name: string
  stages: Array<{
    id?: string
    name: string
    color: string
  }>
  outcomes?: Array<{
    id?: string
    name: string
    color: string
  }>
}
```

### `UpdatePipelineReq`

```ts
type UpdatePipelineReq = {
  name: string
  stages: Array<{
    id?: string
    name: string
    color: string
  }>
  outcomes?: Array<{
    id?: string
    name: string
    color: string
  }>
}
```

### `DeletePipelineReq`

```ts
type DeletePipelineReq = {
  portal_replacements?: Record<string, string>
}
```

### `PortalReplacement`

Flow id -> pipeline id (or null for none) for every portal that uses the pipeline being removed

```ts
type PortalReplacement = Record<string, string>
```

### `FlowPipelinesResp`

```ts
type FlowPipelinesResp = {
  flow_id: string
  pipelines: Array<{
    pipeline: {
      id: { ... }
      name: { ... }
      stages: { ... }
      outcomes: { ... }
      version: { ... }
      used_in_flows?: { ... }
      created_at: { ... }
      updated_at: { ... }
    }
    connection: {
      flow_id: { ... }
      pipeline_id: { ... }
      version: { ... }
      starts: { ... }
      ends?: { ... }
      outcomes: { ... }
      updated_at: { ... }
    }
    versions: Array<{
      revision_id: { ... }
      name?: { ... }
      published_at?: { ... }
      fit: { ... }
      starts: { ... }
      issues: { ... }
    }>
  }>
  portals: {
    flow_id: string
    ecp: string
    installer: string
    version: number
  }
}
```

### `FlowPipeline`

```ts
type FlowPipeline = {
  pipeline: {
    id: string
    name: string
    stages: Array<{
      id: { ... }
      name: { ... }
      color: { ... }
    }>
    outcomes: Array<{
      id: { ... }
      name: { ... }
      color: { ... }
    }>
    version: number
    used_in_flows?: number
    created_at: string
    updated_at: string
  }
  connection: {
    flow_id: string
    pipeline_id: string
    version: number
    starts: Record<string, {
      entries: { ... }
      fallback_entries: { ... }
    }>
    ends?: {
      entries: { ... }
    }
    outcomes: Record<string, {
      entries: { ... }
    }>
    updated_at: string
  }
  versions: Array<{
    revision_id: string
    name?: string
    published_at?: string
    fit: "placed" | "earlier_start" | "partial" | "invalid"
    starts: Record<string, "placed" | "earlier_start" | "not_placed" | "unconfigured">
    issues: Array<{
      code: { ... }
      severity: { ... }
      target?: { ... }
      node_id?: { ... }
      message: { ... }
    }>
  }>
}
```

### `PipelineConnection`

```ts
type PipelineConnection = {
  flow_id: string
  pipeline_id: string
  version: number
  starts: Record<string, {
    entries: string[]
    fallback_entries: string[]
  }>
  ends?: {
    entries: string[]
  }
  outcomes: Record<string, {
    entries: string[]
  }>
  updated_at: string
}
```

### `PipelineStart`

```ts
type PipelineStart = {
  entries: string[]
  fallback_entries: string[]
}
```

### `PipelineVersionFit`

```ts
type PipelineVersionFit = {
  revision_id: string
  name?: string
  published_at?: string
  fit: "placed" | "earlier_start" | "partial" | "invalid"
  starts: Record<string, "placed" | "earlier_start" | "not_placed" | "unconfigured">
  issues: Array<{
    code: string
    severity: "error" | "warning"
    target?: string
    node_id?: string
    message: string
  }>
}
```

### `FlowPortals`

```ts
type FlowPortals = {
  flow_id: string
  ecp: string
  installer: string
  version: number
}
```

### `PutConnectionReq`

```ts
type PutConnectionReq = {
  version?: number
  starts?: Record<string, {
    entries: string[]
  }>
  ends?: {
    entries: string[]
  }
  outcomes?: Record<string, {
    entries: string[]
  }>
}
```

### `DisconnectReq`

```ts
type DisconnectReq = {
  portal_replacements?: Record<string, string>
}
```

### `PutFlowPortalsReq`

```ts
type PutFlowPortalsReq = {
  ecp: string
  installer: string
  version?: number
}
```
