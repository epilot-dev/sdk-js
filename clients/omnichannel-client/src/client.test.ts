import { createClient, getClient } from './client';
import type { Components } from './openapi';

const REQUEST_ID = '3f1c8a52-7d4e-4b8a-9a2f-1c2d3e4f5a6b';
const CONTACT_ID = '0b6a7c1e-2d3f-4a5b-8c9d-0e1f2a3b4c5d';
const METER_ID = '9e8d7c6b-5a4f-4e3d-8c2b-1a0f9e8d7c6b';

describe('Omnichannel client', () => {
  it('initializes every operation against the production server', () => {
    const client = getClient();

    expect(client.api.initialized).toBe(true);
    expect(client.defaults.baseURL).toBe('https://omnichannel.sls.epilot.io');
    expect(client.api.getOperations().map((operation) => operation.operationId)).toEqual([
      'listCapabilities',
      'createAccessRequest',
      'getAccessRequest',
      'resolveAccessRequest',
      'createInteraction',
      'getSettings',
      'putSettings',
    ]);
  });

  it('resolves an access request on its own path with the customer identifiers and auth header', async () => {
    const client = createClient();
    const resolution: Components.Schemas.AccessResolution = {
      outcome: 'granted',
      access_request_id: REQUEST_ID,
      capability: 'last_meter_reading',
      channel: 'phone',
      attempts_remaining: 2,
      message: 'Verified.',
      result: {
        capability: 'last_meter_reading',
        meter: { meter_number_hint: '…4711' },
        readings: [{ value: 1234.5, unit: 'kWh', read_at: '2026-12-01T00:00:00.000Z', status: 'valid' }],
      },
    };
    client.defaults.headers.common.Authorization = 'Bearer omnichannel-token';
    client.defaults.adapter = async (config) => {
      expect(config.method).toBe('post');
      expect(config.url).toBe(`/v1/omnichannel/access_requests/${REQUEST_ID}:resolve`);
      expect(JSON.parse(config.data)).toEqual({ identifiers: { customer_number: '1', postal_code: '10115' } });
      expect(config.headers.Authorization).toBe('Bearer omnichannel-token');
      return { config, data: resolution, status: 200, statusText: 'OK', headers: {} };
    };

    const response = await client.resolveAccessRequest(
      { request_id: REQUEST_ID },
      { identifiers: { customer_number: '1', postal_code: '10115' } },
    );

    expect(response.data).toEqual(resolution);
  });

  it('records an interaction for a verified customer', async () => {
    const client = createClient();
    const payload: Components.Schemas.CreateInteractionPayload = {
      channel: 'website_chat',
      kind: 'meter_reading_submitted',
      contact_id: CONTACT_ID,
      conversation_id: 'chat-1',
      verification_method: 'email_code',
      details: { meter_id: METER_ID, value: 1234.5, unit: 'kWh' },
    };
    const created: Components.Schemas.Interaction = {
      ...payload,
      id: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
      occurred_at: '2026-12-09T10:00:00.000Z',
      expires_at: '2027-01-08T10:00:00.000Z',
      created_at: '2026-12-09T10:00:00.000Z',
    };
    client.defaults.adapter = async (config) => {
      expect(config.method).toBe('post');
      expect(config.url).toBe('/v1/omnichannel/interactions');
      expect(JSON.parse(config.data)).toEqual(payload);
      return { config, data: created, status: 201, statusText: 'Created', headers: {} };
    };

    const response = await client.createInteraction(null, payload);

    expect(response.status).toBe(201);
    expect(response.data).toEqual(created);
  });

  it('filters capabilities by channel in the query string', async () => {
    const client = createClient();
    client.defaults.adapter = async (config) => {
      expect(config.method).toBe('get');
      expect(config.url).toBe('/v1/omnichannel/capabilities');
      expect(config.params).toEqual({ channel: 'phone' });
      return { config, data: { results: [] }, status: 200, statusText: 'OK', headers: {} };
    };

    const response = await client.listCapabilities({ channel: 'phone' });

    expect(response.data).toEqual({ results: [] });
  });

  it('caches getClient and keeps fresh client credentials isolated', () => {
    const singleton = getClient();
    singleton.defaults.headers.common.Authorization = 'Bearer singleton-token';
    try {
      expect(getClient()).toBe(singleton);
      expect(createClient()).not.toBe(singleton);
      expect(createClient().defaults.headers.common.Authorization).toBeUndefined();
    } finally {
      delete singleton.defaults.headers.common.Authorization;
    }
  });
});
