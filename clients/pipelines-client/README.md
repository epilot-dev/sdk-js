# @epilot/pipelines-client

[![CI](https://github.com/epilot-dev/sdk-js/workflows/CI/badge.svg)]()
[![npm version](https://img.shields.io/npm/v/@epilot/pipelines-client.svg)](https://www.npmjs.com/package/@epilot/pipelines-client)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@epilot/pipelines-client?label=gzip%20bundle)](https://bundlephobia.com/package/@epilot/pipelines-client)
[![License](http://img.shields.io/:license-mit-blue.svg)](https://github.com/epilot-dev/sdk-js/blob/main/LICENSE)

Client library for epilot Pipelines API

Uses [`openapi-client-axios`](https://github.com/openapistack/openapi-client-axios)

## Installation

```bash
npm install --save @epilot/pipelines-client
```

## Usage

```typescript
import { getClient } from '@epilot/pipelines-client';

const pipelinesClient = getClient();
pipelinesClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;

const { data } = await pipelinesClient.listPipelines();
const { data: flowPipelines } = await pipelinesClient.getFlowPipelines({ flowId });
```

Pipelines are org-wide sets of stages and outcomes. A pipeline is connected to a Flow by naming the first tasks of each stage
(`PUT /v1/flows/{flowId}/pipelines/{pipelineId}`); the ECP and Installer portals each pick one connected pipeline
(`PUT /v1/flows/{flowId}/portals`).

The API is behind the `flow-builder-pipelines` feature flag: for an organization without it every operation answers `403 feature_disabled`.
