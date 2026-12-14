import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { callApi, type CallArgs } from '../src/lib/call.js';

let definitionPath: string;
let stderrOutput: string;

beforeAll(() => {
  definitionPath = join(mkdtempSync(join(tmpdir(), 'cli-deprecated-')), 'customer-portal.json');
  writeFileSync(
    definitionPath,
    JSON.stringify({
      openapi: '3.0.0',
      info: { title: 'test', version: '1' },
      servers: [{ url: 'http://127.0.0.1:9' }],
      paths: {
        '/v2/portal/portal': {
          post: { operationId: 'upsertPortal', deprecated: true, responses: { '200': { description: 'ok' } } },
        },
        '/v2/portal/config': {
          get: {
            operationId: 'getPortalConfig',
            deprecated: true,
            description:
              'Use `getPortalConfigV3` instead, it addresses the portal by its id. Retrieves the portal configuration.',
            responses: { '200': { description: 'ok' } },
          },
        },
        '/v2/portal/extensions': {
          get: {
            operationId: 'getPortalExtensions',
            deprecated: true,
            description: 'Use `removedOperation` instead.',
            responses: { '200': { description: 'ok' } },
          },
        },
        '/v3/portal/config': {
          get: { operationId: 'getPortalConfigV3', responses: { '200': { description: 'ok' } } },
        },
      },
    }),
  );
});

beforeEach(() => {
  stderrOutput = '';
  vi.spyOn(process.stderr, 'write').mockImplementation((chunk) => {
    stderrOutput += String(chunk);
    return true;
  });
  vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
  vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
    throw new Error(`process.exit(${code})`);
  }) as never);
});

afterEach(() => {
  vi.restoreAllMocks();
});

const call = (operation: string) =>
  callApi('customer-portal', {
    operation,
    definition: definitionPath,
    token: 'test-token',
    interactive: false,
    json: true,
  } as CallArgs).catch(() => undefined);

describe('deprecated operations', () => {
  it('warns on stderr before calling a deprecated operation', async () => {
    await call('upsertPortal');

    expect(stderrOutput).toContain('customer-portal upsertPortal is deprecated');
  });

  it('names the replacement the description points to', async () => {
    await call('getPortalConfig');

    expect(stderrOutput).toContain(
      "customer-portal getPortalConfig is deprecated. Use 'epilot customer-portal getPortalConfigV3' instead.",
    );
  });

  it('falls back to --help when the named replacement is not an operation of the API', async () => {
    await call('getPortalExtensions');

    expect(stderrOutput).toContain(
      "customer-portal getPortalExtensions is deprecated. Run 'epilot customer-portal --help'",
    );
  });

  it('does not warn for an operation that is not deprecated', async () => {
    await call('getPortalConfigV3');

    expect(stderrOutput).not.toContain('deprecated');
  });
});
