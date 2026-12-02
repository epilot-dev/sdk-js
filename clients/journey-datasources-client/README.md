# @epilot/journey-datasources-client

[![CI](https://github.com/epilot-dev/sdk-js/workflows/CI/badge.svg)](https://github.com/epilot-dev/sdk-js/actions?query=workflow%3ACI)
[![npm version](https://img.shields.io/npm/v/@epilot/journey-datasources-client.svg)](https://www.npmjs.com/package/@epilot/journey-datasources-client)
[![License](http://img.shields.io/:license-mit-blue.svg)](https://github.com/epilot-dev/sdk-js/blob/main/LICENSE)

Client library for the epilot Journey Datasources API: manages the entity data a journey reads while it runs.

A journey datasource says which entity schema to read (`source`), which attributes to fetch (`fields`) and how to
narrow the results (`filters`, `search`, `group`). The Journey Builder calls them "Entity contexts". A journey
references a datasource by its `id` from the block that consumes it, e.g. a Cards block or a prefill value.

Uses [`openapi-client-axios`](https://github.com/openapistack/openapi-client-axios)

## Installation

```bash
npm install --save @epilot/journey-datasources-client
```

## Usage

```typescript
import { getClient } from "@epilot/journey-datasources-client";

const journeyDatasourcesClient = getClient();

// create a datasource for a journey (omit `id` to create, send it to replace)
const { data: datasource } = await journeyDatasourcesClient.createOrUpdateJourneyDatasource(
  { journeyId: "123e4567-e89b-12d3-a456-426614174000" },
  {
    name: "Active Contracts",
    source: "contract",
    fields: ["_id", "_title", "contract_number"],
  },
);

// reference datasource.id from the journey block, then read the journey's datasources
const { data: datasources } = await journeyDatasourcesClient.getJourneyDatasources({
  journeyId: "123e4567-e89b-12d3-a456-426614174000",
});
```

## Documentation:

OpenAPI definition: https://docs.api.epilot.io/epilot360-native-journeys.yaml
