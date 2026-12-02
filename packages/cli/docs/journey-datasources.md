# 360-native-journeys API

- **Base URL:** `https://epilot360-native-journeys.sls.epilot.io`
- **API Docs:** [https://docs.epilot.io/api/journey-datasources](https://docs.epilot.io/api/journey-datasources)

Journey datasources: the entity data a journey reads while it runs.

## Quick Start

```bash
# List available operations
epilot journey-datasources

# Call an operation
epilot journey-datasources getJourneyDatasources -p journeyId=123e4567-e89b-12d3-a456-426614174000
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

**360-native-journeys**
- [`getJourneyDatasources`](#getjourneydatasources) — Returns the published datasources of a journey, the ones the running journey reads, most
- [`createOrUpdateJourneyDatasource`](#createorupdatejourneydatasource) — Creates a datasource for the journey in the path, or replaces an existing one. This is the
- [`deleteJourneyDatasourceById`](#deletejourneydatasourcebyid) — Deletes one published datasource of the journey. The datasource `id` goes in the JSON
- [`getJourneyDatasourceById`](#getjourneydatasourcebyid) — Returns one published datasource by `journeyId` and datasource `id`, both in the path.
- [`getDatasourceSchemas`](#getdatasourceschemas) — Returns the entity schema behind a datasource, so its results can be typed and labelled.
- [`getJourneyDatasourceSet`](#getjourneydatasourceset) — Get the datasource set of a journey revision: the datasources that revision uses, which
- [`putJourneyDatasourceSet`](#putjourneydatasourceset) — Write the datasource set of a journey revision: every entity datasource the journey
- [`publishJourneyDatasources`](#publishjourneydatasources) — Make a revision's datasource set the published datasources of the journey, the ones
- [`upsertJourneyDatasource`](#upsertjourneydatasource) — Create or update a datasource by providing a compositeId (`journeyId:datasourceId`, both UUIDs),
- [`getJourneyDatasourceByCompositeId`](#getjourneydatasourcebycompositeid) — Get a single datasource using a composite identifier (`journeyId:datasourceId`) in the path.
- [`searchJourneyEntities`](#searchjourneyentities) — Search all entities of a journey
- [`getExternalProviders`](#getexternalproviders) — Search external "previous provider" (BDEW) suppliers for a journey choice block. Proxies svc-integration-previous-provid

### `getJourneyDatasources`

Returns the published datasources of a journey, the ones the running journey reads, most

`GET /v1/journey/{journeyId}/datasources`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `journeyId` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot journey-datasources getJourneyDatasources \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot journey-datasources getJourneyDatasources 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot journey-datasources getJourneyDatasources -p journeyId=123e4567-e89b-12d3-a456-426614174000 --jsonata '$'
```

<details>
<summary>Sample Response</summary>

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

Creates a datasource for the journey in the path, or replaces an existing one. This is the

`POST /v1/journey/{journeyId}/datasources`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `journeyId` | path | string (uuid) | Yes |  |

**Request Body**

**Sample Call**

```bash
epilot journey-datasources createOrUpdateJourneyDatasource \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000
```

With request body:

```bash
epilot journey-datasources createOrUpdateJourneyDatasource \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000 \
  -d '{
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
}'
```

Using positional args for path parameters:

```bash
epilot journey-datasources createOrUpdateJourneyDatasource 123e4567-e89b-12d3-a456-426614174000
```

Using stdin pipe:

```bash
cat body.json | epilot journey-datasources createOrUpdateJourneyDatasource -p journeyId=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot journey-datasources createOrUpdateJourneyDatasource -p journeyId=123e4567-e89b-12d3-a456-426614174000 --jsonata 'id'
```

<details>
<summary>Sample Response</summary>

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

Deletes one published datasource of the journey. The datasource `id` goes in the JSON

`DELETE /v1/journey/{journeyId}/datasources`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `journeyId` | path | string (uuid) | Yes |  |

**Request Body**

**Sample Call**

```bash
epilot journey-datasources deleteJourneyDatasourceById \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000 \
  -d '{"id":"123e4567-e89b-12d3-a456-426614174000"}'
```

Using positional args for path parameters:

```bash
epilot journey-datasources deleteJourneyDatasourceById 123e4567-e89b-12d3-a456-426614174000
```

Using stdin pipe:

```bash
cat body.json | epilot journey-datasources deleteJourneyDatasourceById -p journeyId=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot journey-datasources deleteJourneyDatasourceById -p journeyId=123e4567-e89b-12d3-a456-426614174000 --jsonata 'message'
```

<details>
<summary>Sample Response</summary>

```json
{
  "message": "datasource deleted successfully"
}
```

</details>

---

### `getJourneyDatasourceById`

Returns one published datasource by `journeyId` and datasource `id`, both in the path.

`GET /v1/journey/{journeyId}/datasources/{datasourceId}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `journeyId` | path | string (uuid) | Yes |  |
| `datasourceId` | path | string (uuid) | Yes |  |

**Sample Call**

```bash
epilot journey-datasources getJourneyDatasourceById \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000 \
  -p datasourceId=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot journey-datasources getJourneyDatasourceById 123e4567-e89b-12d3-a456-426614174000 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot journey-datasources getJourneyDatasourceById -p journeyId=123e4567-e89b-12d3-a456-426614174000 -p datasourceId=123e4567-e89b-12d3-a456-426614174000 --jsonata 'id'
```

<details>
<summary>Sample Response</summary>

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

Returns the entity schema behind a datasource, so its results can be typed and labelled.

`GET /v1/journey/{journeyId}/datasources/{datasourceId}/schemas`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `journeyId` | path | string (uuid) | Yes |  |
| `datasourceId` | path | string (uuid) | Yes |  |
| `revision_id` | query | string | No | Resolve the datasource from this revision's datasource set instead of the published datasources. A revision without a datasource set uses the published datasources; a datasource missing from a revisio |

**Sample Call**

```bash
epilot journey-datasources getDatasourceSchemas \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000 \
  -p datasourceId=123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot journey-datasources getDatasourceSchemas 123e4567-e89b-12d3-a456-426614174000 123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot journey-datasources getDatasourceSchemas -p journeyId=123e4567-e89b-12d3-a456-426614174000 -p datasourceId=123e4567-e89b-12d3-a456-426614174000 --jsonata 'root'
```

<details>
<summary>Sample Response</summary>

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

### `getJourneyDatasourceSet`

Get the datasource set of a journey revision: the datasources that revision uses, which

`GET /v1/journey/{journeyId}/datasources/revisions/{revision_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `journeyId` | path | string (uuid) | Yes |  |
| `revision_id` | path | string | Yes |  |

**Sample Call**

```bash
epilot journey-datasources getJourneyDatasourceSet \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000 \
  -p revision_id=42
```

Using positional args for path parameters:

```bash
epilot journey-datasources getJourneyDatasourceSet 123e4567-e89b-12d3-a456-426614174000 42
```

With JSONata filter:

```bash
epilot journey-datasources getJourneyDatasourceSet -p journeyId=123e4567-e89b-12d3-a456-426614174000 -p revision_id=42 --jsonata 'revision_id'
```

<details>
<summary>Sample Response</summary>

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

### `putJourneyDatasourceSet`

Write the datasource set of a journey revision: every entity datasource the journey

`PUT /v1/journey/{journeyId}/datasources/revisions/{revision_id}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `journeyId` | path | string (uuid) | Yes |  |
| `revision_id` | path | string | Yes |  |

**Request Body** (required)

**Sample Call**

```bash
epilot journey-datasources putJourneyDatasourceSet \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000 \
  -p revision_id=42
```

With request body:

```bash
epilot journey-datasources putJourneyDatasourceSet \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000 \
  -p revision_id=42 \
  -d '{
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
}'
```

Using positional args for path parameters:

```bash
epilot journey-datasources putJourneyDatasourceSet 123e4567-e89b-12d3-a456-426614174000 42
```

Using stdin pipe:

```bash
cat body.json | epilot journey-datasources putJourneyDatasourceSet -p journeyId=123e4567-e89b-12d3-a456-426614174000 -p revision_id=42
```

With JSONata filter:

```bash
epilot journey-datasources putJourneyDatasourceSet -p journeyId=123e4567-e89b-12d3-a456-426614174000 -p revision_id=42 --jsonata 'revision_id'
```

<details>
<summary>Sample Response</summary>

```json
{
  "revision_id": "42",
  "datasource_ids": ["3fa85f64-5717-4562-b3fc-2c963f66afa6"]
}
```

</details>

---

### `publishJourneyDatasources`

Make a revision's datasource set the published datasources of the journey, the ones

`POST /v1/journey/{journeyId}/datasources/publish`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `journeyId` | path | string (uuid) | Yes |  |

**Request Body** (required)

**Sample Call**

```bash
epilot journey-datasources publishJourneyDatasources \
  -p journeyId=123e4567-e89b-12d3-a456-426614174000 \
  -d '{"revision_id":"42"}'
```

Using positional args for path parameters:

```bash
epilot journey-datasources publishJourneyDatasources 123e4567-e89b-12d3-a456-426614174000
```

Using stdin pipe:

```bash
cat body.json | epilot journey-datasources publishJourneyDatasources -p journeyId=123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot journey-datasources publishJourneyDatasources -p journeyId=123e4567-e89b-12d3-a456-426614174000 --jsonata 'revision_id'
```

<details>
<summary>Sample Response</summary>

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

Create or update a datasource by providing a compositeId (`journeyId:datasourceId`, both UUIDs),

`POST /v1/journey/datasource`

**Request Body** (required)

**Sample Call**

```bash
epilot journey-datasources upsertJourneyDatasource \
  -d '{}'
```

Using stdin pipe:

```bash
cat body.json | epilot journey-datasources upsertJourneyDatasource
```

With JSONata filter:

```bash
epilot journey-datasources upsertJourneyDatasource --jsonata 'id'
```

<details>
<summary>Sample Response</summary>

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

Get a single datasource using a composite identifier (`journeyId:datasourceId`) in the path.

`GET /v1/journey/datasources/{compositeId}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `compositeId` | path | string | Yes |  |

**Sample Call**

```bash
epilot journey-datasources getJourneyDatasourceByCompositeId \
  -p compositeId=123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000
```

Using positional args for path parameters:

```bash
epilot journey-datasources getJourneyDatasourceByCompositeId 123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000
```

With JSONata filter:

```bash
epilot journey-datasources getJourneyDatasourceByCompositeId -p compositeId=123e4567-e89b-12d3-a456-426614174000:123e4567-e89b-12d3-a456-426614174000 --jsonata 'id'
```

<details>
<summary>Sample Response</summary>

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

**Request Body**

**Sample Call**

```bash
epilot journey-datasources searchJourneyEntities
```

With request body:

```bash
epilot journey-datasources searchJourneyEntities \
  -d '{
  "journeyId": "123e4567-e89b-12d3-a456-426614174000",
  "source": "journey",
  "fields": ["_id", "_title"],
  "filters": [
    ["3fa85f64-5717-4562-b3fc-2c963f66afa6"]
  ],
  "search": {
    "fields": ["_title", "customer._title"],
    "query": "contract"
  },
  "group": {
    "by": "customer._title"
  },
  "pagination": {
    "size": 5,
    "page": 1
  }
}'
```

Using stdin pipe:

```bash
cat body.json | epilot journey-datasources searchJourneyEntities
```

With JSONata filter:

```bash
epilot journey-datasources searchJourneyEntities --jsonata '$'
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

Search external "previous provider" (BDEW) suppliers for a journey choice block. Proxies svc-integration-previous-provid

`GET /v1/journey/external-providers/{connector}`

**Parameters**

| Name | In | Type | Required | Description |
| ---- | -- | ---- | -------- | ----------- |
| `connector` | path | "electricity" \| "gas" | Yes |  |
| `name` | query | string | No | Fuzzy supplier name search |
| `page` | query | number | No |  |
| `size` | query | number | No |  |
| `id` | query | string[] | No | Exact BDEW code(s); repeatable. Takes precedence over name. |

**Sample Call**

```bash
epilot journey-datasources getExternalProviders \
  -p connector=example
```

Using positional args for path parameters:

```bash
epilot journey-datasources getExternalProviders example
```

With JSONata filter:

```bash
epilot journey-datasources getExternalProviders -p connector=example --jsonata 'results[0]'
```

<details>
<summary>Sample Response</summary>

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
