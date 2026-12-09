# @epilot/omnichannel-client

[![CI](https://github.com/epilot-dev/sdk-js/workflows/CI/badge.svg)](https://github.com/epilot-dev/sdk-js/actions?query=workflow%3ACI)
[![npm version](https://img.shields.io/npm/v/@epilot/omnichannel-client.svg)](https://www.npmjs.com/package/@epilot/omnichannel-client)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@epilot/omnichannel-client?label=gzip%20bundle)](https://bundlephobia.com/package/@epilot/omnichannel-client)
[![License](http://img.shields.io/:license-mit-blue.svg)](https://github.com/epilot-dev/sdk-js/blob/main/LICENSE)

Client library for epilot Omnichannel API

Uses [`openapi-client-axios`](https://github.com/openapistack/openapi-client-axios)

## Installation

```bash
npm install --save @epilot/omnichannel-client
```

## Usage

```typescript
import { getClient } from '@epilot/omnichannel-client';
const omnichannelClient = getClient();

const { data: request } = await omnichannelClient.createAccessRequest(null, {
  channel: 'phone',
  capability: 'last_meter_reading',
});

const { data: resolution } = await omnichannelClient.resolveAccessRequest(
  { request_id: request.id },
  { identifiers: { customer_number: '12345', postal_code: '10115' } },
);
```

## Regenerating from a local spec

While the API is not yet published, generate from the service repo checked out next to `sdk-js`:

```bash
pnpm openapi:local
pnpm typegen
```
