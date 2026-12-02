# 360-native-journeys API

- **Base URL:** `https://epilot360-native-journeys.sls.epilot.io`
- **Full API Docs:** [https://docs.epilot.io/api/journey-datasources](https://docs.epilot.io/api/journey-datasources)

## Usage

```ts
import { epilot } from '@epilot/sdk'

epilot.authorize(() => '<token>')
const { data } = await epilot.journeyDatasources.getJourneyDatasources(...)
```

### Tree-shakeable import

```ts
import { getClient, authorize } from '@epilot/sdk/journey-datasources'

const journeyDatasourcesClient = getClient()
authorize(journeyDatasourcesClient, () => '<token>')
const { data } = await journeyDatasourcesClient.getJourneyDatasources(...)
```

## Operations

**360-native-journeys**
- [`getJourneyDatasources`](#getjourneydatasources)
- [`createOrUpdateJourneyDatasource`](#createorupdatejourneydatasource)
- [`deleteJourneyDatasourceById`](#deletejourneydatasourcebyid)
- [`getJourneyDatasourceById`](#getjourneydatasourcebyid)
- [`getDatasourceSchemas`](#getdatasourceschemas)
- [`putJourneyDatasourceSet`](#putjourneydatasourceset)
- [`getJourneyDatasourceSet`](#getjourneydatasourceset)
- [`publishJourneyDatasources`](#publishjourneydatasources)
- [`upsertJourneyDatasource`](#upsertjourneydatasource)
- [`getJourneyDatasourceByCompositeId`](#getjourneydatasourcebycompositeid)
- [`searchJourneyEntities`](#searchjourneyentities)
- [`getExternalProviders`](#getexternalproviders)

**Schemas**
- [`EntityId`](#entityid)
- [`EntitySlug`](#entityslug)
- [`BaseEntity`](#baseentity)
- [`Entity`](#entity)
- [`EntityTemplates`](#entitytemplates)
- [`EntityItem`](#entityitem)
- [`FilterOperator`](#filteroperator)
- [`FilterCondition`](#filtercondition)
- [`Filters`](#filters)
- [`SearchParams`](#searchparams)
- [`GroupParams`](#groupparams)
- [`DatasourceFetch`](#datasourcefetch)
- [`EntitySearchParams`](#entitysearchparams)
- [`EntityResponseWithHits`](#entityresponsewithhits)
- [`EntityResponseGroupedWithHits`](#entityresponsegroupedwithhits)
- [`Datasource`](#datasource)
- [`RevisionId`](#revisionid)
- [`DatasourceSetRequest`](#datasourcesetrequest)
- [`DatasourceSetWriteResponse`](#datasourcesetwriteresponse)
- [`DatasourceSet`](#datasourceset)
- [`DatasourcesPublishRequest`](#datasourcespublishrequest)
- [`DatasourcesPublishResponse`](#datasourcespublishresponse)
- [`DatasourceUpsertRequest`](#datasourceupsertrequest)
- [`DatasourceFilterMode`](#datasourcefiltermode)
- [`DatasourceFilter`](#datasourcefilter)
- [`TargetDatasourceFilter`](#targetdatasourcefilter)
- [`ClassicDatasourceFilter`](#classicdatasourcefilter)
- [`ConstantValue`](#constantvalue)
- [`BlockValue`](#blockvalue)
- [`VariableValue`](#variablevalue)
- [`ContextValue`](#contextvalue)
- [`DatasourceSchema`](#datasourceschema)
- [`SchemaDefinition`](#schemadefinition)
- [`ExternalProvidersResponse`](#externalprovidersresponse)
- [`JourneyContextUsagesRequest`](#journeycontextusagesrequest)
- [`JourneyContextUsage`](#journeycontextusage)
- [`JourneyContextUsagesResponse`](#journeycontextusagesresponse)
- [`Attribute`](#attribute)

### `getJourneyDatasources`

List the datasources of a journey

`GET /v1/journey/{journeyId}/datasources`

```ts
const { data } = await client.getJourneyDatasources({
  journeyId: 'example',
})
```

<details>
<summary>Response</summary>

```json
[
  {
    "name": "Active Contracts",
    "notes": "Current contract, used by the installment-rate comparison logic.",
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "journeyId": "123e4567-e89b-12d3-a456-426614174000",
    "compositeId": "123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000",
    "source": "contract",
    "fields": ["_id", "_title", "contract_number"],
    "filters": [
      [
        {
          "id": "123e4567-e89b-12d3-a456-426614174000",
          "field": "status",
          "operator": "equal",
          "comparisonValue": {
            "type": "constant",
            "value": "string",
            "previewWith": "John Doe"
          }
        }
      ]
    ],
    "filterMode": "combined",
    "search": {
      "fields": ["_title", "customer._title"],
      "query": "contract"
    },
    "group": {
      "by": "customer._title"
    },
    "fetch": {
      "policy": "journey-launch",
      "stepId": "123e4567-e89b-12d3-a456-426614174000"
    },
    "isIncludedInSubmission": true
  }
]
```

</details>

---

### `createOrUpdateJourneyDatasource`

Create or replace a datasource of a journey

`POST /v1/journey/{journeyId}/datasources`

```ts
const { data } = await client.createOrUpdateJourneyDatasource(
  {
    journeyId: 'example',
  },
  {
    name: 'Active Contracts',
    notes: 'Current contract, used by the installment-rate comparison logic.',
    id: '123e4567-e89b-12d3-a456-426614174000',
    journeyId: '123e4567-e89b-12d3-a456-426614174000',
    compositeId: '123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000',
    source: 'contract',
    fields: ['_id', '_title', 'contract_number'],
    filters: [
      [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          field: 'status',
          operator: 'equal',
          comparisonValue: {
            type: 'constant',
            value: 'string',
            previewWith: 'John Doe'
          }
        }
      ]
    ],
    filterMode: 'combined',
    search: {
      fields: ['_title', 'customer._title'],
      query: 'contract'
    },
    group: {
      by: 'customer._title'
    },
    fetch: {
      policy: 'journey-launch',
      stepId: '123e4567-e89b-12d3-a456-426614174000'
    },
    isIncludedInSubmission: true
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "name": "Active Contracts",
  "notes": "Current contract, used by the installment-rate comparison logic.",
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "journeyId": "123e4567-e89b-12d3-a456-426614174000",
  "compositeId": "123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000",
  "source": "contract",
  "fields": ["_id", "_title", "contract_number"],
  "filters": [
    [
      {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "field": "status",
        "operator": "equal",
        "comparisonValue": {
          "type": "constant",
          "value": "string",
          "previewWith": "John Doe"
        }
      }
    ]
  ],
  "filterMode": "combined",
  "search": {
    "fields": ["_title", "customer._title"],
    "query": "contract"
  },
  "group": {
    "by": "customer._title"
  },
  "fetch": {
    "policy": "journey-launch",
    "stepId": "123e4567-e89b-12d3-a456-426614174000"
  },
  "isIncludedInSubmission": true
}
```

</details>

---

### `deleteJourneyDatasourceById`

Delete a datasource of a journey

`DELETE /v1/journey/{journeyId}/datasources`

```ts
const { data } = await client.deleteJourneyDatasourceById(
  {
    journeyId: 'example',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174000'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "message": "datasource deleted successfully"
}
```

</details>

---

### `getJourneyDatasourceById`

Get one datasource of a journey

`GET /v1/journey/{journeyId}/datasources/{datasourceId}`

```ts
const { data } = await client.getJourneyDatasourceById({
  journeyId: 'example',
  datasourceId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "name": "Active Contracts",
  "notes": "Current contract, used by the installment-rate comparison logic.",
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "journeyId": "123e4567-e89b-12d3-a456-426614174000",
  "compositeId": "123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000",
  "source": "contract",
  "fields": ["_id", "_title", "contract_number"],
  "filters": [
    [
      {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "field": "status",
        "operator": "equal",
        "comparisonValue": {
          "type": "constant",
          "value": "string",
          "previewWith": "John Doe"
        }
      }
    ]
  ],
  "filterMode": "combined",
  "search": {
    "fields": ["_title", "customer._title"],
    "query": "contract"
  },
  "group": {
    "by": "customer._title"
  },
  "fetch": {
    "policy": "journey-launch",
    "stepId": "123e4567-e89b-12d3-a456-426614174000"
  },
  "isIncludedInSubmission": true
}
```

</details>

---

### `getDatasourceSchemas`

Get the entity schemas a datasource reads

`GET /v1/journey/{journeyId}/datasources/{datasourceId}/schemas`

```ts
const { data } = await client.getDatasourceSchemas({
  journeyId: 'example',
  datasourceId: 'example',
  revision_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "root": {
    "slug": "billing_account",
    "attributes": [
      {}
    ]
  },
  "relationSchemas": {
    "contact": {
      "slug": "contact",
      "attributes": []
    },
    "account": {
      "slug": "account",
      "attributes": []
    }
  }
}
```

</details>

---

### `putJourneyDatasourceSet`

Write the datasource set of a journey revision

`PUT /v1/journey/{journeyId}/datasources/revisions/{revision_id}`

```ts
const { data } = await client.putJourneyDatasourceSet(
  {
    journeyId: 'example',
    revision_id: 'example',
  },
  {
    datasources: [
      {
        name: 'Active Contracts',
        notes: 'Current contract, used by the installment-rate comparison logic.',
        id: '123e4567-e89b-12d3-a456-426614174000',
        journeyId: '123e4567-e89b-12d3-a456-426614174000',
        compositeId: '123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000',
        source: 'contract',
        fields: ['_id', '_title', 'contract_number'],
        filters: [
          [
            {
              id: '123e4567-e89b-12d3-a456-426614174000',
              field: 'status',
              operator: 'equal',
              comparisonValue: {
                type: 'constant',
                value: 'string',
                previewWith: 'John Doe'
              }
            }
          ]
        ],
        filterMode: 'combined',
        search: {
          fields: ['_title', 'customer._title'],
          query: 'contract'
        },
        group: {
          by: 'customer._title'
        },
        fetch: {
          policy: 'journey-launch',
          stepId: '123e4567-e89b-12d3-a456-426614174000'
        },
        isIncludedInSubmission: true
      }
    ]
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "42",
  "datasource_ids": ["3fa85f64-5717-4562-b3fc-2c963f66afa6"]
}
```

</details>

---

### `getJourneyDatasourceSet`

Get the datasource set of a journey revision

`GET /v1/journey/{journeyId}/datasources/revisions/{revision_id}`

```ts
const { data } = await client.getJourneyDatasourceSet({
  journeyId: 'example',
  revision_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "42",
  "datasources": [
    {
      "name": "Active Contracts",
      "notes": "Current contract, used by the installment-rate comparison logic.",
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "journeyId": "123e4567-e89b-12d3-a456-426614174000",
      "compositeId": "123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000",
      "source": "contract",
      "fields": ["_id", "_title", "contract_number"],
      "filters": [
        [
          {
            "id": "123e4567-e89b-12d3-a456-426614174000",
            "field": "status",
            "operator": "equal",
            "comparisonValue": {
              "type": "constant",
              "value": "string",
              "previewWith": "John Doe"
            }
          }
        ]
      ],
      "filterMode": "combined",
      "search": {
        "fields": ["_title", "customer._title"],
        "query": "contract"
      },
      "group": {
        "by": "customer._title"
      },
      "fetch": {
        "policy": "journey-launch",
        "stepId": "123e4567-e89b-12d3-a456-426614174000"
      },
      "isIncludedInSubmission": true
    }
  ]
}
```

</details>

---

### `publishJourneyDatasources`

Publish the datasource set of a journey revision

`POST /v1/journey/{journeyId}/datasources/publish`

```ts
const { data } = await client.publishJourneyDatasources(
  {
    journeyId: 'example',
  },
  {
    revision_id: '42'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "42",
  "applied": true,
  "datasource_ids": ["3fa85f64-5717-4562-b3fc-2c963f66afa6"]
}
```

</details>

---

### `upsertJourneyDatasource`

Create or replace a datasource with a known id

`POST /v1/journey/datasource`

```ts
const { data } = await client.upsertJourneyDatasource(
  null,
  {},
)
```

<details>
<summary>Response</summary>

```json
{
  "name": "Active Contracts",
  "notes": "Current contract, used by the installment-rate comparison logic.",
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "journeyId": "123e4567-e89b-12d3-a456-426614174000",
  "compositeId": "123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000",
  "source": "contract",
  "fields": ["_id", "_title", "contract_number"],
  "filters": [
    [
      {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "field": "status",
        "operator": "equal",
        "comparisonValue": {
          "type": "constant",
          "value": "string",
          "previewWith": "John Doe"
        }
      }
    ]
  ],
  "filterMode": "combined",
  "search": {
    "fields": ["_title", "customer._title"],
    "query": "contract"
  },
  "group": {
    "by": "customer._title"
  },
  "fetch": {
    "policy": "journey-launch",
    "stepId": "123e4567-e89b-12d3-a456-426614174000"
  },
  "isIncludedInSubmission": true
}
```

</details>

---

### `getJourneyDatasourceByCompositeId`

Get one datasource by its composite id

`GET /v1/journey/datasources/{compositeId}`

```ts
const { data } = await client.getJourneyDatasourceByCompositeId({
  compositeId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "name": "Active Contracts",
  "notes": "Current contract, used by the installment-rate comparison logic.",
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "journeyId": "123e4567-e89b-12d3-a456-426614174000",
  "compositeId": "123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000",
  "source": "contract",
  "fields": ["_id", "_title", "contract_number"],
  "filters": [
    [
      {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "field": "status",
        "operator": "equal",
        "comparisonValue": {
          "type": "constant",
          "value": "string",
          "previewWith": "John Doe"
        }
      }
    ]
  ],
  "filterMode": "combined",
  "search": {
    "fields": ["_title", "customer._title"],
    "query": "contract"
  },
  "group": {
    "by": "customer._title"
  },
  "fetch": {
    "policy": "journey-launch",
    "stepId": "123e4567-e89b-12d3-a456-426614174000"
  },
  "isIncludedInSubmission": true
}
```

</details>

---

### `searchJourneyEntities`

Search all entities of a journey

`POST /v1/journey/entity:search`

```ts
const { data } = await client.searchJourneyEntities(
  null,
  {
    journeyId: '123e4567-e89b-12d3-a456-426614174000',
    source: 'journey',
    fields: ['_id', '_title'],
    filters: [
      ['3fa85f64-5717-4562-b3fc-2c963f66afa6']
    ],
    search: {
      fields: ['_title', 'customer._title'],
      query: 'contract'
    },
    group: {
      by: 'customer._title'
    },
    pagination: {
      size: 5,
      page: 1
    }
  },
)
```

<details>
<summary>Response</summary>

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
      "templates_output": {
        "content_top_name": "Customer #123456",
        "main_content_name": "Orange Flexible A2 (654321)",
        "content_bottom_name": "Porscheplatz 1, 70435 Stuttgart, Germany"
      },
      "_schema": "customer"
    }
  ],
  "pagination": {
    "from": 0,
    "size": 10,
    "total": 50,
    "has_more": true
  },
  "hits": 10
}
```

</details>

---

### `getExternalProviders`

Search external "previous provider" (BDEW) suppliers for a journey choice block. Proxies svc-integration-previous-provider-api v2. Supports power (`electricity`) and gas (`gas`).

`GET /v1/journey/external-providers/{connector}`

```ts
const { data } = await client.getExternalProviders({
  connector: 'example',
  name: 'example',
  page: 1,
  size: 1,
  id: ['...'],
})
```

<details>
<summary>Response</summary>

```json
{
  "results": [
    {
      "value": "9979068000008",
      "label": "E.MAGIS energy GmbH"
    }
  ],
  "hits": 137,
  "pagination": {
    "page": 1,
    "size": 50,
    "total": 137,
    "has_more": true
  }
}
```

</details>

---

## Schemas

### `EntityId`

Entity ID

```ts
type EntityId = string // uuid
```

### `EntitySlug`

Entity schema identifier

```ts
type EntitySlug = string
```

### `BaseEntity`

```ts
type BaseEntity = {
  _id: string // uuid
  _title: string
  _org: string
  _tags?: string[]
  _created_at: string // date-time
  _updated_at: string // date-time
}
```

### `Entity`

```ts
type Entity = Record<string, unknown>
```

### `EntityTemplates`

```ts
type EntityTemplates = {
  templates_output?: Record<string, string>
}
```

### `EntityItem`

```ts
type EntityItem = {
  _id: string // uuid
  _title: string
  _org: string
  _tags?: string[]
  _created_at: string // date-time
  _updated_at: string // date-time
  templates_output?: Record<string, string>
  _schema: string
}
```

### `FilterOperator`

Filter operator

```ts
type FilterOperator = "equal" | "not-equal" | "greater-than" | "greater-than-or-equal" | "less-than" | "less-than-or-equal" | "contains" | "in" | "notIn"
```

### `FilterCondition`

```ts
type FilterCondition = {
  field: string
  operator: "equal" | "not-equal" | "greater-than" | "greater-than-or-equal" | "less-than" | "less-than-or-equal" | "contains" | "in" | "notIn"
  value: string | number | string[] | number[]
}
```

### `Filters`

An array of filter groups which will be resolved with OR operator.

Example:
  [[filter1, filter2], [filter3]] => (filter1 AND filter2) OR (filter3)


```ts
type Filters = Array<Array<string // uuid | {
  field: string
  operator: "equal" | "not-equal" | "greater-than" | "greater-than-or-equal" | "less-than" | "less-than-or-equal" | "contains" | "in" | "notIn"
  value: string | number | string[] | number[]
}>>
```

### `SearchParams`

```ts
type SearchParams = {
  fields: string[]
  query?: string
}
```

### `GroupParams`

```ts
type GroupParams = {
  by: string
}
```

### `DatasourceFetch`

When the datasource's results are fetched during a journey run.

Omit it to keep the original behaviour, `on-demand`, where the block
consuming the datasource fetches the results itself.


```ts
type DatasourceFetch = {
  policy: "journey-launch" | "before-step" | "on-demand"
  stepId?: string // uuid
}
```

### `EntitySearchParams`

```ts
type EntitySearchParams = {
  journeyId?: string // uuid
  source: string
  fields: string[]
  filters?: Array<Array<string // uuid | {
    field: string
    operator: "equal" | "not-equal" | "greater-than" | "greater-than-or-equal" | "less-than" | "less-than-or-equal" | "contains" | "in" | "notIn"
    value: string | number | string[] | number[]
  }>>
  search?: {
    fields: string[]
    query?: string
  }
  group?: {
    by: string
  }
  pagination: {
    size?: number
    page: number
  }
}
```

### `EntityResponseWithHits`

Response for entity search requests

```ts
type EntityResponseWithHits = {
  results?: Array<{
    _id: string // uuid
    _title: string
    _org: string
    _tags?: string[]
    _created_at: string // date-time
    _updated_at: string // date-time
    templates_output?: Record<string, string>
    _schema: string
  }>
  pagination?: {
    from?: number
    size?: number
    total?: number
    has_more?: boolean
  }
  hits?: number
}
```

### `EntityResponseGroupedWithHits`

Response for entity search requests, but with groupings

```ts
type EntityResponseGroupedWithHits = {
  groups?: Array<{
    group?: string
    group_title?: string
    count?: number
    results?: Array<{
      _id: { ... }
      _title: { ... }
      _org: { ... }
      _tags?: { ... }
      _created_at: { ... }
      _updated_at: { ... }
      templates_output?: { ... }
      _schema: { ... }
    }>
    pagination?: {
      from?: { ... }
      size?: { ... }
      total?: { ... }
      has_more?: { ... }
    }
  }>
  groups_pagination?: {
    has_more?: boolean
    after_key?: Record<string, string>
  }
  hits?: number
}
```

### `Datasource`

An entity datasource of a journey: which entity schema to read (`source`), which attributes
to fetch (`fields`) and how to narrow the results (`filters`, `search`, `group`). A journey
block references it by `id`.

`search.fields` are the attributes a search query is matched against. The query itself

```ts
type Datasource = {
  name: string
  notes?: string
  id?: string // uuid
  journeyId?: string // uuid
  compositeId?: string
  source: string
  fields: string[]
  filters?: Array<Array<{
    id?: string
    field: string
    operator: "equal" | "not-equal" | "greater-than" | "greater-than-or-equal" | "less-than" | "less-than-or-equal" | "contains" | "in" | "notIn"
    comparisonValue: {
      type: { ... }
      value: { ... }
      previewWith?: { ... }
    } | {
      type?: { ... }
      blockId?: { ... }
      path?: { ... }
      previewWith?: { ... }
    } | {
      type?: { ... }
      variable?: { ... }
      previewWith?: { ... }
    } | {
      type?: { ... }
      contextParameterId?: { ... }
      previewWith?: { ... }
    }
  } | {
    id?: string // uuid
    targetId: string
  }>>
  filterMode?: "combined" | "first-match"
  search?: {
    fields: string[]
    query?: string
  }
  group?: {
    by: string
  }
  fetch?: {
    policy: "journey-launch" | "before-step" | "on-demand"
    stepId?: string // uuid
  }
  isIncludedInSubmission?: boolean
}
```

### `RevisionId`

ID of the journey revision, as issued by the journey API

```ts
type RevisionId = string
```

### `DatasourceSetRequest`

```ts
type DatasourceSetRequest = {
  datasources: Array<{
    name: string
    notes?: string
    id?: string // uuid
    journeyId?: string // uuid
    compositeId?: string
    source: string
    fields: string[]
    filters?: Array<Array<{
      id?: { ... }
      field: { ... }
      operator: { ... }
      comparisonValue: { ... }
    } | {
      id?: { ... }
      targetId: { ... }
    }>>
    filterMode?: "combined" | "first-match"
    search?: {
      fields: { ... }
      query?: { ... }
    }
    group?: {
      by: { ... }
    }
    fetch?: {
      policy: { ... }
      stepId?: { ... }
    }
    isIncludedInSubmission?: boolean
  }>
}
```

### `DatasourceSetWriteResponse`

```ts
type DatasourceSetWriteResponse = {
  revision_id: string
  datasource_ids: string // uuid[]
}
```

### `DatasourceSet`

```ts
type DatasourceSet = {
  revision_id: string
  datasources: Array<{
    name: string
    notes?: string
    id?: string // uuid
    journeyId?: string // uuid
    compositeId?: string
    source: string
    fields: string[]
    filters?: Array<Array<{
      id?: { ... }
      field: { ... }
      operator: { ... }
      comparisonValue: { ... }
    } | {
      id?: { ... }
      targetId: { ... }
    }>>
    filterMode?: "combined" | "first-match"
    search?: {
      fields: { ... }
      query?: { ... }
    }
    group?: {
      by: { ... }
    }
    fetch?: {
      policy: { ... }
      stepId?: { ... }
    }
    isIncludedInSubmission?: boolean
  }>
}
```

### `DatasourcesPublishRequest`

```ts
type DatasourcesPublishRequest = {
  revision_id: string
}
```

### `DatasourcesPublishResponse`

```ts
type DatasourcesPublishResponse = {
  revision_id: string
  applied: boolean
  datasource_ids: string // uuid[]
}
```

### `DatasourceUpsertRequest`

Request body for upserting a datasource when the journey and datasource IDs are known upfront (blueprint flows).
Provide either a compositeId (`journeyId:datasourceId`, both UUIDs) or both journeyId and id.
When compositeId is provided it takes precedence over journeyId and id.


```ts
type DatasourceUpsertRequest = {
  name: string
  notes?: string
  id?: string // uuid
  journeyId?: string // uuid
  compositeId?: string
  source: string
  fields: string[]
  filters?: Array<Array<{
    id?: string
    field: string
    operator: "equal" | "not-equal" | "greater-than" | "greater-than-or-equal" | "less-than" | "less-than-or-equal" | "contains" | "in" | "notIn"
    comparisonValue: {
      type: { ... }
      value: { ... }
      previewWith?: { ... }
    } | {
      type?: { ... }
      blockId?: { ... }
      path?: { ... }
      previewWith?: { ... }
    } | {
      type?: { ... }
      variable?: { ... }
      previewWith?: { ... }
    } | {
      type?: { ... }
      contextParameterId?: { ... }
      previewWith?: { ... }
    }
  } | {
    id?: string // uuid
    targetId: string
  }>>
  filterMode?: "combined" | "first-match"
  search?: {
    fields: string[]
    query?: string
  }
  group?: {
    by: string
  }
  fetch?: {
    policy: "journey-launch" | "before-step" | "on-demand"
    stepId?: string // uuid
  }
  isIncludedInSubmission?: boolean
}
```

### `DatasourceFilterMode`

How the filter groups of a datasource combine into one query.
`combined` (the default when omitted) sends every group whose filters resolved at runtime, combined with OR.
`first-match` tries the groups in their stored order and sends only the first group in which every filter resolved, so the groups

```ts
type DatasourceFilterMode = "combined" | "first-match"
```

### `DatasourceFilter`

One filter of a datasource: either a comparison on an attribute of the `source` entity (`field`, `operator`, `comparisonValue`), or a reference to a target (`targetId`). An object with `targetId` is read as a target filter.


```ts
type DatasourceFilter = {
  id?: string
  field: string
  operator: "equal" | "not-equal" | "greater-than" | "greater-than-or-equal" | "less-than" | "less-than-or-equal" | "contains" | "in" | "notIn"
  comparisonValue: {
    type: "constant"
    value: string
    previewWith?: string
  } | {
    type?: "block"
    blockId?: string
    path?: string
    previewWith?: string
  } | {
    type?: "variable"
    variable?: string
    previewWith?: string
  } | {
    type?: "context"
    contextParameterId?: string
    previewWith?: string
  }
} | {
  id?: string // uuid
  targetId: string
}
```

### `TargetDatasourceFilter`

Narrows the results to the entities a target selects. A target is an entity of schema `target`: its `entity_schema` names the entity schema it selects from and its `entity_filters` hold the filter. Only a target whose `entity_schema` equals the datasource's `source` fits. When the datasource is sear

```ts
type TargetDatasourceFilter = {
  id?: string // uuid
  targetId: string
}
```

### `ClassicDatasourceFilter`

Compares an attribute of the `source` entity with a value: a fixed one, or one the journey supplies while it runs (the value of a block, of a journey variable or of a context parameter).


```ts
type ClassicDatasourceFilter = {
  id?: string
  field: string
  operator: "equal" | "not-equal" | "greater-than" | "greater-than-or-equal" | "less-than" | "less-than-or-equal" | "contains" | "in" | "notIn"
  comparisonValue: {
    type: "constant"
    value: string
    previewWith?: string
  } | {
    type?: "block"
    blockId?: string
    path?: string
    previewWith?: string
  } | {
    type?: "variable"
    variable?: string
    previewWith?: string
  } | {
    type?: "context"
    contextParameterId?: string
    previewWith?: string
  }
}
```

### `ConstantValue`

A fixed comparison value, stored with the datasource.

```ts
type ConstantValue = {
  type: "constant"
  value: string
  previewWith?: string
}
```

### `BlockValue`

Compares with the value of a block of the same journey, read while the journey runs.


```ts
type BlockValue = {
  type?: "block"
  blockId?: string
  path?: string
  previewWith?: string
}
```

### `VariableValue`

Compares with the runtime value of a journey-level variable.


```ts
type VariableValue = {
  type?: "variable"
  variable?: string
  previewWith?: string
}
```

### `ContextValue`

Compares with the runtime value of one of the journey's context parameters.


```ts
type ContextValue = {
  type?: "context"
  contextParameterId?: string
  previewWith?: string
}
```

### `DatasourceSchema`

```ts
type DatasourceSchema = {
  root: {
    slug: string
    attributes: Record<string, unknown>[]
  }
  relationSchemas: Record<string, {
    slug: string
    attributes: Record<string, unknown>[]
  }>
}
```

### `SchemaDefinition`

```ts
type SchemaDefinition = {
  slug: string
  attributes: Record<string, unknown>[]
}
```

### `ExternalProvidersResponse`

```ts
type ExternalProvidersResponse = {
  results: Array<{
    value: string
    label: string
  }>
  hits: number
  pagination: {
    page: number
    size: number
    total: number
    has_more: boolean
  }
}
```

### `JourneyContextUsagesRequest`

```ts
type JourneyContextUsagesRequest = {
  journey_id: string // uuid
  param_ids?: string[]
  param_keys?: string[]
}
```

### `JourneyContextUsage`

```ts
type JourneyContextUsage = {
  kind: "filter"
  resource: {
    type: "datasource"
    id: string
    name?: string
  }
  location: {
    datasource_id: string
    datasource_name?: string
  }
  matched_as: {
    dialect: "id"
    token: string
    at: string
  }
}
```

### `JourneyContextUsagesResponse`

```ts
type JourneyContextUsagesResponse = {
  usages: Array<{
    kind: "filter"
    resource: {
      type: { ... }
      id: { ... }
      name?: { ... }
    }
    location: {
      datasource_id: { ... }
      datasource_name?: { ... }
    }
    matched_as: {
      dialect: { ... }
      token: { ... }
      at: { ... }
    }
  }>
  status: "ok" | "partial"
  scanned: number
}
```

### `Attribute`

`Attribute` schema of another epilot API, see https://docs.api.epilot.io/entity.yaml

```ts
type Attribute = Record<string, unknown>
```
