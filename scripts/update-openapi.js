#!/usr/bin/env node

/**
 * This script is used to update the openapi.json files in the client from source definitions
 *
 * npm usage: npm run openapi <path-to-openapi.yml>
 * direct usage: node ./update-openapi.js <default_source> <source>
 */
const { execFileSync, execSync } = require('node:child_process');
const fs = require('node:fs');

const defaultSrc = process.argv[2];
const overrideSrc = process.argv[3];
const sourceFile = overrideSrc || defaultSrc;

const OPENAPICMD = 'npx openapicmd';
const OUTPUT_FILE = './src/openapi.json';
const RUNTIME_FILE = './src/openapi-runtime.json';

/** Only absolute http(s) URLs are valid servers (drops null entries and stray CLI flags). */
const isValidServer = (server) => typeof server?.url === 'string' && /^https?:\/\//.test(server.url);

/**
 * Deduplicates the servers array in an OpenAPI spec by URL.
 * Ensures at least one server exists using the fallback URL if needed.
 * Restores server variables stripped by the openapicmd --server flag.
 */
function deduplicateServers(spec, fallbackServerURL, serverVariablesMap = {}) {
  const servers = spec.servers || [];
  const seen = new Set();
  const uniqueServers = [];

  for (const server of servers) {
    if (isValidServer(server) && !seen.has(server.url)) {
      seen.add(server.url);
      // restore variables stripped by --server flag
      if (serverVariablesMap[server.url]) {
        server.variables = serverVariablesMap[server.url];
      }
      uniqueServers.push(server);
    }
  }

  // Ensure at least one server exists
  if (uniqueServers.length === 0 && fallbackServerURL) {
    uniqueServers.push({ url: fallbackServerURL });
  }

  spec.servers = uniqueServers;
  return spec;
}

const REMOTE_SCHEMA_REF = /^https?:\/\/[^#]+#\/components\/schemas\/([^/]+)$/;

/**
 * Replaces $refs into other API specs (e.g. https://docs.api.epilot.io/entity.yaml#/components/schemas/Attribute)
 * with a local $ref to a permissive placeholder schema of the same name. The type generator and the SDK
 * generator only resolve refs inside the document, and inlining the other API's schema would copy it
 * into this client, where it goes stale.
 */
function localizeRemoteSchemaRefs(spec) {
  const placeholders = {};

  const visit = (node) => {
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (!node || typeof node !== 'object') return;

    const ref = node.$ref;
    if (typeof ref === 'string' && /^https?:\/\//.test(ref)) {
      const match = ref.match(REMOTE_SCHEMA_REF);
      if (!match) {
        throw new Error(`Unsupported remote $ref: ${ref} (only refs to #/components/schemas/<Name> are handled)`);
      }
      const name = decodeURIComponent(match[1]);
      if (spec.components?.schemas?.[name] && !placeholders[name]) {
        throw new Error(`Remote $ref ${ref} clashes with the local schema "${name}"`);
      }
      placeholders[name] = {
        type: 'object',
        additionalProperties: true,
        description: `\`${name}\` schema of another epilot API, see ${ref.split('#')[0]}`,
      };
      node.$ref = `#/components/schemas/${name}`;
    }

    Object.values(node).forEach(visit);
  };

  visit(spec);

  const names = Object.keys(placeholders);
  if (names.length > 0) {
    console.log(`=====>> Replaced remote $refs with local placeholder schemas: ${names.join(', ')}`);
    spec.components = spec.components || {};
    spec.components.schemas = { ...spec.components.schemas, ...placeholders };
  }

  return spec;
}

/**
 * Reads a definition as JSON with openapicmd. The source is passed as an argument, never through a shell.
 */
const readJson = (source, stdio) =>
  execFileSync('npx', ['openapicmd', 'read', '--json', source], stdio ? { stdio } : {}).toString();

// get server from default external source
console.log(`===> Reading server URL from ${defaultSrc}...`);
let definitionJSON;
try {
  definitionJSON = readJson(defaultSrc, ['ignore', 'pipe', 'pipe']);
} catch (err) {
  // the default source may not be published yet (new API); fall back to the override's servers
  if (!overrideSrc) throw err;
  console.warn(`=====>> Could not read ${defaultSrc}, reading server URL from ${overrideSrc} instead`);
  definitionJSON = readJson(overrideSrc);
}
const originalServers = (JSON.parse(definitionJSON).servers || []).filter(isValidServer);
const serverURL = originalServers[0]?.url;
// build map of url → variables to restore after openapicmd --server strips them
const serverVariablesMap = Object.fromEntries(
  originalServers.filter((s) => s.variables).map((s) => [s.url, s.variables]),
);
console.log(`=====>> URL: ${serverURL}`);

// save full openapi.json from source
console.log(`===> Updating openapi.json from ${sourceFile}...`);
execSync(
  [
    OPENAPICMD,
    'read',
    '--exclude-ext x-internal',
    `--json ${sourceFile}`,
    serverURL ? `--server ${serverURL}` : '',
    '>',
    OUTPUT_FILE,
  ].join(' '),
  { stdio: 'inherit' },
);

// deduplicate servers array (openapicmd --server may add duplicates if source already has servers)
console.log('===> Deduplicating servers...');
const spec = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf8'));
const deduplicatedSpec = deduplicateServers(spec, serverURL, serverVariablesMap);

// point $refs into other API specs at local placeholder schemas
console.log('===> Localizing remote schema refs...');
localizeRemoteSchemaRefs(deduplicatedSpec);
fs.writeFileSync(OUTPUT_FILE, `${JSON.stringify(deduplicatedSpec, null, 2)}\n`);

// store optimized runtime version for client
console.log('===> Generating openapi-runtime.json');
execSync([OPENAPICMD, 'read', `--json ${OUTPUT_FILE}`, '--strip openapi_client_axios', '>', RUNTIME_FILE].join(' '), {
  stdio: 'inherit',
});

console.log('===> Done!');
process.exit(0);
