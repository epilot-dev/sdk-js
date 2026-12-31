# Journey API

- **Base URL:** `https://journey-config.sls.epilot.io`
- **Full API Docs:** [https://docs.epilot.io/api/journey](https://docs.epilot.io/api/journey)

## Usage

```ts
import { epilot } from '@epilot/sdk'

epilot.authorize(() => '<token>')
const { data } = await epilot.journey.getJourneysByOrgId(...)
```

### Tree-shakeable import

```ts
import { getClient, authorize } from '@epilot/sdk/journey'

const journeyClient = getClient()
authorize(journeyClient, () => '<token>')
const { data } = await journeyClient.getJourneysByOrgId(...)
```

## Operations

**Journeys**
- [`getJourneysByOrgId`](#getjourneysbyorgid)
- [`getJourney`](#getjourney)
- [`removeJourney`](#removejourney)
- [`extractPartial`](#extractpartial)
- [`getPartialUsages`](#getpartialusages)
- [`listPartialVersions`](#listpartialversions)
- [`getPartialVersion`](#getpartialversion)
- [`startPartialRollout`](#startpartialrollout)
- [`getLatestPartialRollout`](#getlatestpartialrollout)
- [`getPartialRollout`](#getpartialrollout)
- [`applyPartialRollout`](#applypartialrollout)
- [`cancelPartialRollout`](#cancelpartialrollout)
- [`retryPartialRollout`](#retrypartialrollout)
- [`createJourneyRevision`](#createjourneyrevision)
- [`listJourneyRevisions`](#listjourneyrevisions)
- [`getJourneyRevision`](#getjourneyrevision)
- [`updateJourneyRevisionMetadata`](#updatejourneyrevisionmetadata)
- [`publishJourneyRevision`](#publishjourneyrevision)
- [`getJourneyPublishState`](#getjourneypublishstate)
- [`getJourneyEnvironment`](#getjourneyenvironment)
- [`resolveJourneyExternalValues`](#resolvejourneyexternalvalues)
- [`getJourneyEnvironmentVariables`](#getjourneyenvironmentvariables)
- [`getJourneyTemplateVariables`](#getjourneytemplatevariables)
- [`getJourneyProducts`](#getjourneyproducts)
- [`createJourney`](#createjourney)
- [`updateJourney`](#updatejourney)
- [`patchUpdateJourney`](#patchupdatejourney)
- [`searchJourneys`](#searchjourneys)
- [`generateDocument`](#generatedocument)
- [`getSettingsForJourney`](#getsettingsforjourney)
- [`getButtonOptions`](#getbuttonoptions)

**Journeys V2**
- [`createJourneyV2`](#createjourneyv2)
- [`updateJourneyV2`](#updatejourneyv2)
- [`patchUpdateJourneyV2`](#patchupdatejourneyv2)
- [`getJourneyV2`](#getjourneyv2)
- [`removeJourneyV2`](#removejourneyv2)

**Journeys V4**
- [`getJourneyConfigV4`](#getjourneyconfigv4)
- [`getJourneyConfigRevisionV4`](#getjourneyconfigrevisionv4)
- [`getPublicJourneyConfigV4`](#getpublicjourneyconfigv4)

**Schemas**
- [`EnvironmentMapEntry`](#environmentmapentry)
- [`EnvironmentMap`](#environmentmap)
- [`EnvironmentLink`](#environmentlink)
- [`EnvironmentLinkList`](#environmentlinklist)
- [`EnvironmentScalarList`](#environmentscalarlist)
- [`JourneyEnvironmentResponse`](#journeyenvironmentresponse)
- [`JourneyExternalValuesRequest`](#journeyexternalvaluesrequest)
- [`JourneyExternalValuesResponse`](#journeyexternalvaluesresponse)
- [`ExternalValueError`](#externalvalueerror)
- [`JourneyTemplatingContext`](#journeytemplatingcontext)
- [`JourneyConsentDefinitionsContext`](#journeyconsentdefinitionscontext)
- [`JourneyConsentDefinition`](#journeyconsentdefinition)
- [`JourneyPublishedConsentDefinition`](#journeypublishedconsentdefinition)
- [`JourneyUnresolvedConsentDefinition`](#journeyunresolvedconsentdefinition)
- [`JourneyTemplateVariablesResponse`](#journeytemplatevariablesresponse)
- [`JourneyTemplating`](#journeytemplating)
- [`JourneyTemplatingLink`](#journeytemplatinglink)
- [`JourneyTemplatingTranslatable`](#journeytemplatingtranslatable)
- [`JourneyEnvironmentVariablesResponse`](#journeyenvironmentvariablesresponse)
- [`GetJourneysResponse`](#getjourneysresponse)
- [`JourneyResponse`](#journeyresponse)
- [`JourneyProductsResponse`](#journeyproductsresponse)
- [`PatchUpdateJourneyRequest`](#patchupdatejourneyrequest)
- [`PartialContract`](#partialcontract)
- [`PartialInput`](#partialinput)
- [`PartialOrigin`](#partialorigin)
- [`PartialProduced`](#partialproduced)
- [`PartialInstance`](#partialinstance)
- [`PartialBlockException`](#partialblockexception)
- [`PartialUsages`](#partialusages)
- [`PartialVersionList`](#partialversionlist)
- [`PartialVersion`](#partialversion)
- [`StaleInstance`](#staleinstance)
- [`PublishRevisionConflict`](#publishrevisionconflict)
- [`PartialWarnings`](#partialwarnings)
- [`JourneyFinding`](#journeyfinding)
- [`JourneyFindings`](#journeyfindings)
- [`PartialRollout`](#partialrollout)
- [`PartialRolloutItem`](#partialrolloutitem)
- [`ExtractedPartialResult`](#extractedpartialresult)
- [`PartialIssue`](#partialissue)
- [`JourneyCreationRequest`](#journeycreationrequest)
- [`JourneyCreationRequestV2`](#journeycreationrequestv2)
- [`SearchJourneysQueryRequest`](#searchjourneysqueryrequest)
- [`SearchJourneysResponse`](#searchjourneysresponse)
- [`Journey`](#journey)
- [`JourneyServedRevision`](#journeyservedrevision)
- [`JourneyActivationGuarantee`](#journeyactivationguarantee)
- [`JourneyFeatureFlags`](#journeyfeatureflags)
- [`JourneyAuditInfo`](#journeyauditinfo)
- [`JourneyRevisionRequest`](#journeyrevisionrequest)
- [`PublishRevisionRequest`](#publishrevisionrequest)
- [`RevisionMetadataUpdate`](#revisionmetadataupdate)
- [`JourneyRevisionSummary`](#journeyrevisionsummary)
- [`JourneyRevisionList`](#journeyrevisionlist)
- [`JourneyRevision`](#journeyrevision)
- [`JourneyRevisionConflict`](#journeyrevisionconflict)
- [`JourneyPublishState`](#journeypublishstate)
- [`PublishResult`](#publishresult)
- [`JourneyDryRunResult`](#journeydryrunresult)
- [`JourneyValidationResponse`](#journeyvalidationresponse)
- [`JourneyValidationError`](#journeyvalidationerror)
- [`S3Reference`](#s3reference)
- [`TemplateSettings`](#templatesettings)
- [`GenerateDocumentResponse`](#generatedocumentresponse)
- [`GenerateDocumentRequest`](#generatedocumentrequest)
- [`GetSettingsForJourney`](#getsettingsforjourney)
- [`ButtonOption`](#buttonoption)
- [`ValidationRuleRef`](#validationruleref)
- [`RuleRef`](#ruleref)
- [`JourneyV4`](#journeyv4)
- [`PublicJourneyV4`](#publicjourneyv4)
- [`JourneyConfigV4`](#journeyconfigv4)
- [`JourneyStepV4`](#journeystepv4)
- [`JourneyLayoutZoneV4`](#journeylayoutzonev4)
- [`JourneyBlockV4`](#journeyblockv4)
- [`JourneyLogicV4`](#journeylogicv4)
- [`JourneyContextParameterV4`](#journeycontextparameterv4)
- [`JourneyV4CreateRequest`](#journeyv4createrequest)
- [`JourneyV4ReplaceRequest`](#journeyv4replacerequest)
- [`ErrorV4`](#errorv4)

### `getJourneysByOrgId`

Get all journeys by organization id

`GET /v1/journey/organization/{id}`

```ts
const { data } = await client.getJourneysByOrgId({
  id: '123e4567-e89b-12d3-a456-426614174000',
  hydrate: 'example',
})
```

<details>
<summary>Response</summary>

```json
{}
```

</details>

---

### `getJourney`

Get journey by id. Private journeys requires valid private token to be passed

`GET /v1/journey/configuration/{id}`

```ts
const { data } = await client.getJourney({
  id: '123e4567-e89b-12d3-a456-426614174000',
  version: 1,
  revision_id: 'example',
  source: 'example',
  orgId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "journeyId": "string",
  "organizationId": "string",
  "brandId": "string",
  "name": "string",
  "steps": [
    {
      "showStepName": true,
      "displayName": "string",
      "title": "string",
      "subTitle": "string",
      "showStepSubtitle": true,
      "showStepper": true,
      "showStepperLabels": true,
      "stepperType": "numbers",
      "hideNextButton": true,
      "guestVisible": true,
      "name": "string",
      "stepId": "string",
      "schema": {},
      "uischema": {},
      "partialOrigin": {},
      "maxWidth": "small"
    }
  ],
  "partialContract": {
    "exits": {},
    "requiresLogin": true,
    "description": "string",
    "inputs": [
      {}
    ]
  },
  "partials": {},
  "design": {
    "logoUrl": "string",
    "theme": {},
    "designTokens": {}
  },
  "rules": [
    {
      "type": "inject",
      "sourceType": "journey",
      "source": "string",
      "target": "string"
    }
  ],
  "logics": [
    {
      "autoGeneratedId": "string",
      "conditions": ["string"],
      "actions": ["string"]
    }
  ],
  "logicsV4": {},
  "contextSchema": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "type": "string",
      "paramKey": "string",
      "isRequired": true,
      "shouldLoadEntity": true,
      "description": "string"
    }
  ],
  "journey_type": "Sales template (Premium)",
  "protected": true,
  "protectedEditable": ["string"],
  "settings": {
    "embedOptions": {
      "mode": "full-screen",
      "lang": "de",
      "width": "string",
      "topBar": true,
      "scrollToTop": true,
      "button": {}
    },
    "safeModeAutomation": true,
    "canary": true,
    "designId": "string",
    "templateId": "string",
    "entityId": "string",
    "mappingsAutomationId": "string",
    "newMappings": true,
    "flowId": "string",
    "targetedCustomer": "string",
    "description": "string",
    "organizationSettings": {},
    "publicToken": "string",
    "runtimeEntities": ["ORDER"],
    "filePurposes": ["string"],
    "entityTags": ["string"],
    "addressSuggestionsFileUrl": "string",
    "addressSuggestionsFileId": "string",
    "addressSuggestionsCountryCode": "string",
    "addressSuggestionsEnableAutoComplete": true,
    "addressSuggestionsSource": ["string"],
    "addressSuggestionsEnableFreeText": true,
    "useNewDesign": true,
    "useAustrianLabels": true,
    "enableDarkMode": true,
    "accessMode": "PUBLIC",
    "available_languages": ["de", "en"],
    "authGate": {
      "stepId": "string"
    },
    "sessionAttachment": {
      "contextParameter": "string"
    },
    "isPublished": true,
    "status": "string",
    "isActive": true,
    "savingProgress": {
      "mode": "auto",
      "supportedRevision": 0
    },
    "thirdPartyCookies": true,
    "betaFeatures": {
      "modernProducts": true,
      "modernLauncher": true,
      "sparkDesign": true
    },
    "offline": {
      "enabled": true,
      "packTtlHours": 24
    }
  },
  "validationRules": {
    "block1": "rule123",
    "block2": ["rule456", "rule789"],
    "block3": {
      "field1": "rule101",
      "field2": ["rule102", "rule103"]
    }
  },
  "_manifest": ["123e4567-e89b-12d3-a456-426614174000"],
  "createdBy": "string",
  "updatedBy": "string",
  "__lastModifiedAt": "string",
  "createdAt": "string",
  "lastModifiedAt": "string",
  "deletedAt": "string",
  "version": 0,
  "revisions": 0,
  "featureFlags": {},
  "templating": {
    "customVariables": [
      {}
    ],
    "env": {}
  },
  "consentDefinitions": {},
  "publishedConsentDefinitionIds": ["string"],
  "revision_id": "42"
}
```

</details>

---

### `removeJourney`

Remove journey by id.

`DELETE /v1/journey/configuration/{id}`

```ts
const { data } = await client.removeJourney({
  id: '123e4567-e89b-12d3-a456-426614174000',
  purge: true,
})
```

---

### `extractPartial`

Creates a partial journey from consecutive steps of a journey, as the journey is saved, including changes not published yet. The partial gets copies of the selected steps with new IDs, together with t

`POST /v1/journey/partials:extract`

```ts
const { data } = await client.extractPartial(
  null,
  {
    sourceJourneyId: '509cdffe-424f-457a-95c2-9708c304ce77',
    stepIds: ['string'],
    name: 'Customer details',
    description: 'string',
    inputNames: {
      '5f0c2a8e-8a5e-4d2b-9a0e-3f1b6c7d8e9f': 'Customer'
    },
    sourceRevisionId: '4'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "partialId": "string",
  "revisionId": "1",
  "published": true,
  "version": 1,
  "issues": [
    {
      "severity": "error",
      "code": "string",
      "message": "string",
      "instanceId": "string",
      "partialId": "string",
      "stepId": "string",
      "blockId": "string",
      "sourceBlockId": "string",
      "logicId": "string",
      "paramKey": "string",
      "targetStepId": "string",
      "inputId": "string",
      "detail": {
        "kind": "string",
        "inputId": "string",
        "reason": "string",
        "blockIds": ["string"],
        "site": "string",
        "missing": ["string"],
        "newlyMissing": ["string"]
      }
    }
  ]
}
```

</details>

---

### `getPartialUsages`

Lists the journeys of the organization that use the partial journey, with the IDs of their partial instances, whether the caller may edit each, and the last roll-out result applied to each. Only avail

`GET /v1/journey/partials/{id}/usages`

```ts
const { data } = await client.getPartialUsages({
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

<details>
<summary>Response</summary>

```json
{
  "usages": [
    {
      "journeyId": "string",
      "name": "string",
      "instanceIds": ["string"],
      "pinnedVersion": 0,
      "mixedVersions": true,
      "canEdit": true,
      "published": {
        "revisionId": "string",
        "publishedAt": "1970-01-01T00:00:00.000Z"
      },
      "lastRollout": {
        "status": "published",
        "targetVersion": 1,
        "isRollback": true,
        "revisionId": "string",
        "errorCode": "PARTIALS_NOT_ENABLED",
        "rolloutId": "string",
        "finishedAt": "1970-01-01T00:00:00.000Z"
      }
    }
  ]
}
```

</details>

---

### `listPartialVersions`

Lists the published versions of a partial, newest first. Every publish of a partial journey creates a new version, including publishing an older revision again. Only available for organizations with j

`GET /v1/journey/partials/{id}/versions`

```ts
const { data } = await client.listPartialVersions({
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

<details>
<summary>Response</summary>

```json
{
  "versions": [
    {
      "version": 3,
      "revision_id": "42",
      "published_at": "1970-01-01T00:00:00.000Z",
      "published_by": "string"
    }
  ]
}
```

</details>

---

### `getPartialVersion`

Returns one published version of a partial with its datasources, as they were when the version was published. Only available for organizations with journey partials enabled; returns `404` otherwise.

`GET /v1/journey/partials/{id}/versions/{version}`

```ts
const { data } = await client.getPartialVersion({
  id: '123e4567-e89b-12d3-a456-426614174000',
  version: 1,
})
```

<details>
<summary>Response</summary>

```json
{
  "version": 3,
  "journey": {
    "journeyId": "string",
    "organizationId": "string",
    "brandId": "string",
    "name": "string",
    "steps": [
      {}
    ],
    "partialContract": {
      "exits": {},
      "requiresLogin": true,
      "description": "string",
      "inputs": []
    },
    "partials": {},
    "design": {
      "logoUrl": "string",
      "theme": {},
      "designTokens": {}
    },
    "rules": [
      {}
    ],
    "logics": [
      {}
    ],
    "logicsV4": {},
    "contextSchema": [
      {}
    ],
    "journey_type": "Sales template (Premium)",
    "protected": true,
    "protectedEditable": ["string"],
    "settings": {
      "embedOptions": {},
      "safeModeAutomation": true,
      "canary": true,
      "designId": "string",
      "templateId": "string",
      "entityId": "string",
      "mappingsAutomationId": "string",
      "newMappings": true,
      "flowId": "string",
      "targetedCustomer": "string",
      "description": "string",
      "organizationSettings": {},
      "publicToken": "string",
      "runtimeEntities": ["ORDER"],
      "filePurposes": ["string"],
      "entityTags": ["string"],
      "addressSuggestionsFileUrl": "string",
      "addressSuggestionsFileId": "string",
      "addressSuggestionsCountryCode": "string",
      "addressSuggestionsEnableAutoComplete": true,
      "addressSuggestionsSource": ["string"],
      "addressSuggestionsEnableFreeText": true,
      "useNewDesign": true,
      "useAustrianLabels": true,
      "enableDarkMode": true,
      "accessMode": "PUBLIC",
      "available_languages": ["de", "en"],
      "authGate": {},
      "sessionAttachment": {},
      "isPublished": true,
      "status": "string",
      "isActive": true,
      "savingProgress": {},
      "thirdPartyCookies": true,
      "betaFeatures": {},
      "offline": {}
    },
    "validationRules": {
      "block1": "rule123",
      "block2": ["rule456", "rule789"],
      "block3": {}
    },
    "_manifest": ["123e4567-e89b-12d3-a456-426614174000"],
    "createdBy": "string",
    "updatedBy": "string",
    "__lastModifiedAt": "string",
    "createdAt": "string",
    "lastModifiedAt": "string",
    "deletedAt": "string",
    "version": 0,
    "revisions": 0,
    "featureFlags": {},
    "templating": {
      "customVariables": [],
      "env": {}
    },
    "consentDefinitions": {},
    "publishedConsentDefinitionIds": ["string"]
  },
  "datasources": [
    {}
  ]
}
```

</details>

---

### `startPartialRollout`

Starts testing the selected journeys that use a partial, each with its own published target version, which may be older than the version it uses (a rollback). Journeys already on their target, and jou

`POST /v1/journey/partials/{id}/rollouts`

```ts
const { data } = await client.startPartialRollout(
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
  },
  {
    items: [
      {
        journey_id: 'string',
        target_version: 3
      }
    ],
    version: 3
  },
)
```

---

### `getLatestPartialRollout`

Returns the most recent roll-out of the partial with the state of each journey. Only available for organizations with journey partials enabled; returns `404` otherwise.

`GET /v1/journey/partials/{id}/rollouts:latest`

```ts
const { data } = await client.getLatestPartialRollout({
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

<details>
<summary>Response</summary>

```json
{
  "rollout": {
    "rollout_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "partial_id": "string",
    "version": 1,
    "target_versions": [1],
    "created_by": "string",
    "created_at": "1970-01-01T00:00:00.000Z",
    "status": "testing",
    "counts": {},
    "cancel_requested": true,
    "retry_of": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "finished_at": "1970-01-01T00:00:00.000Z"
  },
  "items": [
    {
      "journey_id": "string",
      "name": "string",
      "pinned_version": 1,
      "target_version": 1,
      "is_rollback": true,
      "can_edit": true,
      "status": "pending",
      "level": "ok",
      "findings": [
        {
          "severity": "error",
          "code": "string",
          "message": "string",
          "instanceId": "string",
          "partialId": "string",
          "stepId": "string",
          "blockId": "string",
          "sourceBlockId": "string",
          "logicId": "string",
          "paramKey": "string",
          "targetStepId": "string",
          "inputId": "string",
          "detail": {
            "kind": "string",
            "inputId": "string",
            "reason": "string",
            "blockIds": ["string"],
            "site": "string",
            "missing": ["string"],
            "newlyMissing": ["string"]
          }
        }
      ],
      "tested_revision_id": "string",
      "skip_reason": "up_to_date",
      "revision_id": "string",
      "error": "string",
      "error_code": "PARTIALS_NOT_ENABLED"
    }
  ]
}
```

</details>

---

### `getPartialRollout`

Returns a roll-out with the state of each journey. Only available for organizations with journey partials enabled; returns `404` otherwise.

`GET /v1/journey/partials/rollouts/{rolloutId}`

```ts
const { data } = await client.getPartialRollout({
  rolloutId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "rollout": {
    "rollout_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "partial_id": "string",
    "version": 1,
    "target_versions": [1],
    "created_by": "string",
    "created_at": "1970-01-01T00:00:00.000Z",
    "status": "testing",
    "counts": {},
    "cancel_requested": true,
    "retry_of": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "finished_at": "1970-01-01T00:00:00.000Z"
  },
  "items": [
    {
      "journey_id": "string",
      "name": "string",
      "pinned_version": 1,
      "target_version": 1,
      "is_rollback": true,
      "can_edit": true,
      "status": "pending",
      "level": "ok",
      "findings": [
        {
          "severity": "error",
          "code": "string",
          "message": "string",
          "instanceId": "string",
          "partialId": "string",
          "stepId": "string",
          "blockId": "string",
          "sourceBlockId": "string",
          "logicId": "string",
          "paramKey": "string",
          "targetStepId": "string",
          "inputId": "string",
          "detail": {
            "kind": "string",
            "inputId": "string",
            "reason": "string",
            "blockIds": ["string"],
            "site": "string",
            "missing": ["string"],
            "newlyMissing": ["string"]
          }
        }
      ],
      "tested_revision_id": "string",
      "skip_reason": "up_to_date",
      "revision_id": "string",
      "error": "string",
      "error_code": "PARTIALS_NOT_ENABLED"
    }
  ]
}
```

</details>

---

### `applyPartialRollout`

Rolls out the partial version to the selected journeys of a tested roll-out. Each journey is tested again against its current published version. Journeys without problems are published with the new ve

`POST /v1/journey/partials/rollouts/{rolloutId}:apply`

```ts
const { data } = await client.applyPartialRollout(
  {
    rolloutId: 'example',
  },
  {
    journey_ids: ['3fa85f64-5717-4562-b3fc-2c963f66afa6']
  },
)
```

---

### `cancelPartialRollout`

Stops a roll-out. Journeys it has not reached yet are skipped; journeys it already saved or published stay as they are. A roll-out that has finished testing and was not started is cancelled at once; a

`POST /v1/journey/partials/rollouts/{rolloutId}:cancel`

```ts
const { data } = await client.cancelPartialRollout({
  rolloutId: 'example',
})
```

---

### `retryPartialRollout`

Starts a new roll-out of the same partial version to the journeys that failed in a finished roll-out, beginning with a test, as when a roll-out is started. Journeys that no longer use the partial are 

`POST /v1/journey/partials/rollouts/{rolloutId}:retry`

```ts
const { data } = await client.retryPartialRollout({
  rolloutId: 'example',
})
```

---

### `createJourneyRevision`

Creates a revision: an immutable copy of the complete journey configuration, identified by `revision_id`. Nothing customers receive changes; the revision only becomes the published version when it is 

`POST /v1/journey/configuration/{id}/revisions`

```ts
const { data } = await client.createJourneyRevision(
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
  },
  {
    journeyId: 'string',
    organizationId: 'string',
    brandId: 'string',
    name: 'string',
    steps: [
      {
        showStepName: true,
        displayName: 'string',
        title: 'string',
        subTitle: 'string',
        showStepSubtitle: true,
        showStepper: true,
        showStepperLabels: true,
        stepperType: 'numbers',
        hideNextButton: true,
        guestVisible: true,
        name: 'string',
        stepId: 'string',
        schema: {},
        uischema: {},
        partialOrigin: { /* ... */ },
        maxWidth: 'small'
      }
    ],
    partialContract: {
      exits: {},
      requiresLogin: true,
      description: 'string',
      inputs: [
        { /* ... */ }
      ]
    },
    partials: {},
    design: {
      logoUrl: 'string',
      theme: {},
      designTokens: {}
    },
    rules: [
      {
        type: 'inject',
        sourceType: 'journey',
        source: 'string',
        target: 'string'
      }
    ],
    logics: [
      {
        autoGeneratedId: 'string',
        conditions: ['string'],
        actions: ['string']
      }
    ],
    logicsV4: {},
    contextSchema: [
      {
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        type: 'string',
        paramKey: 'string',
        isRequired: true,
        shouldLoadEntity: true,
        description: 'string'
      }
    ],
    journey_type: 'Sales template (Premium)',
    protected: true,
    protectedEditable: ['string'],
    settings: {
      embedOptions: {
        mode: 'full-screen',
        lang: 'de',
        width: 'string',
        topBar: true,
        scrollToTop: true,
        button: { /* ... */ }
      },
      safeModeAutomation: true,
      canary: true,
      designId: 'string',
      templateId: 'string',
      entityId: 'string',
      mappingsAutomationId: 'string',
      newMappings: true,
      flowId: 'string',
      targetedCustomer: 'string',
      description: 'string',
      organizationSettings: {},
      publicToken: 'string',
      runtimeEntities: ['ORDER'],
      filePurposes: ['string'],
      entityTags: ['string'],
      addressSuggestionsFileUrl: 'string',
      addressSuggestionsFileId: 'string',
      addressSuggestionsCountryCode: 'string',
      addressSuggestionsEnableAutoComplete: true,
      addressSuggestionsSource: ['string'],
      addressSuggestionsEnableFreeText: true,
      useNewDesign: true,
      useAustrianLabels: true,
      enableDarkMode: true,
      accessMode: 'PUBLIC',
      available_languages: ['de', 'en'],
      authGate: {
        stepId: 'string'
      },
      sessionAttachment: {
        contextParameter: 'string'
      },
      isPublished: true,
      status: 'string',
      isActive: true,
      savingProgress: {
        mode: 'auto',
        supportedRevision: 0
      },
      thirdPartyCookies: true,
      betaFeatures: {
        modernProducts: true,
        modernLauncher: true,
        sparkDesign: true
      },
      offline: {
        enabled: true,
        packTtlHours: 24
      }
    },
    validationRules: {
      block1: 'rule123',
      block2: ['rule456', 'rule789'],
      block3: {
        field1: 'rule101',
        field2: ['rule102', 'rule103']
      }
    },
    _manifest: ['123e4567-e89b-12d3-a456-426614174000'],
    createdBy: 'string',
    updatedBy: 'string',
    __lastModifiedAt: 'string',
    parent_revision_id: '41',
    based_on_revision_id: '37',
    mapping_config_version: 12,
    revision_name: 'Changes to Steps and Logic'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "42",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "name": "Summer campaign",
  "description": "string",
  "published_at": "1970-01-01T00:00:00.000Z",
  "is_published": true,
  "metadata_updated_at": "1970-01-01T00:00:00.000Z",
  "metadata_updated_by": "string",
  "mapping_config_version": 12,
  "base_published_revision_id": "40",
  "partial_error_count": 2,
  "partial_warnings": [
    {
      "severity": "error",
      "code": "string",
      "message": "string",
      "instanceId": "string",
      "partialId": "string",
      "stepId": "string",
      "blockId": "string",
      "sourceBlockId": "string",
      "logicId": "string",
      "paramKey": "string",
      "targetStepId": "string",
      "inputId": "string",
      "detail": {
        "kind": "string",
        "inputId": "string",
        "reason": "string",
        "blockIds": ["string"],
        "site": "string",
        "missing": ["string"],
        "newlyMissing": ["string"]
      }
    }
  ]
}
```

</details>

---

### `listJourneyRevisions`

Lists the journey's revision history, newest first. Metadata only, no configuration payload. `is_published` says whether a revision is the published version right now, which is a different question fr

`GET /v1/journey/configuration/{id}/revisions`

```ts
const { data } = await client.listJourneyRevisions({
  id: '123e4567-e89b-12d3-a456-426614174000',
  limit: 1,
  cursor: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "results": [
    {
      "revision_id": "42",
      "created_at": "1970-01-01T00:00:00.000Z",
      "created_by": "string",
      "name": "Summer campaign",
      "description": "string",
      "published_at": "1970-01-01T00:00:00.000Z",
      "is_published": true,
      "metadata_updated_at": "1970-01-01T00:00:00.000Z",
      "metadata_updated_by": "string",
      "mapping_config_version": 12,
      "base_published_revision_id": "40",
      "partial_error_count": 2,
      "partial_warnings": [
        {
          "severity": "error",
          "code": "string",
          "message": "string",
          "instanceId": "string",
          "partialId": "string",
          "stepId": "string",
          "blockId": "string",
          "sourceBlockId": "string",
          "logicId": "string",
          "paramKey": "string",
          "targetStepId": "string",
          "inputId": "string",
          "detail": {
            "kind": "string",
            "inputId": "string",
            "reason": "string",
            "blockIds": ["string"],
            "site": "string",
            "missing": ["string"],
            "newlyMissing": ["string"]
          }
        }
      ]
    }
  ],
  "next_cursor": "string"
}
```

</details>

---

### `getJourneyRevision`

Returns one revision with its full configuration, in the shape the builder holds a journey in, so it can be loaded straight into the editor as unsaved changes. Reading a revision changes nothing; a cl

`GET /v1/journey/configuration/{id}/revisions/{revision_id}`

```ts
const { data } = await client.getJourneyRevision({
  id: '123e4567-e89b-12d3-a456-426614174000',
  revision_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "42",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "name": "Summer campaign",
  "description": "string",
  "published_at": "1970-01-01T00:00:00.000Z",
  "is_published": true,
  "metadata_updated_at": "1970-01-01T00:00:00.000Z",
  "metadata_updated_by": "string",
  "mapping_config_version": 12,
  "base_published_revision_id": "40",
  "partial_error_count": 2,
  "partial_warnings": [
    {
      "severity": "error",
      "code": "string",
      "message": "string",
      "instanceId": "string",
      "partialId": "string",
      "stepId": "string",
      "blockId": "string",
      "sourceBlockId": "string",
      "logicId": "string",
      "paramKey": "string",
      "targetStepId": "string",
      "inputId": "string",
      "detail": {}
    }
  ],
  "configuration": {
    "journeyId": "string",
    "organizationId": "string",
    "brandId": "string",
    "name": "string",
    "steps": [
      {}
    ],
    "partialContract": {
      "exits": {},
      "requiresLogin": true,
      "description": "string",
      "inputs": []
    },
    "partials": {},
    "design": {
      "logoUrl": "string",
      "theme": {},
      "designTokens": {}
    },
    "rules": [
      {}
    ],
    "logics": [
      {}
    ],
    "logicsV4": {},
    "contextSchema": [
      {}
    ],
    "journey_type": "Sales template (Premium)",
    "protected": true,
    "protectedEditable": ["string"],
    "settings": {
      "embedOptions": {},
      "safeModeAutomation": true,
      "canary": true,
      "designId": "string",
      "templateId": "string",
      "entityId": "string",
      "mappingsAutomationId": "string",
      "newMappings": true,
      "flowId": "string",
      "targetedCustomer": "string",
      "description": "string",
      "organizationSettings": {},
      "publicToken": "string",
      "runtimeEntities": ["ORDER"],
      "filePurposes": ["string"],
      "entityTags": ["string"],
      "addressSuggestionsFileUrl": "string",
      "addressSuggestionsFileId": "string",
      "addressSuggestionsCountryCode": "string",
      "addressSuggestionsEnableAutoComplete": true,
      "addressSuggestionsSource": ["string"],
      "addressSuggestionsEnableFreeText": true,
      "useNewDesign": true,
      "useAustrianLabels": true,
      "enableDarkMode": true,
      "accessMode": "PUBLIC",
      "available_languages": ["de", "en"],
      "authGate": {},
      "sessionAttachment": {},
      "isPublished": true,
      "status": "string",
      "isActive": true,
      "savingProgress": {},
      "thirdPartyCookies": true,
      "betaFeatures": {},
      "offline": {}
    },
    "validationRules": {
      "block1": "rule123",
      "block2": ["rule456", "rule789"],
      "block3": {}
    },
    "_manifest": ["123e4567-e89b-12d3-a456-426614174000"],
    "createdBy": "string",
    "updatedBy": "string",
    "__lastModifiedAt": "string",
    "createdAt": "string",
    "lastModifiedAt": "string",
    "deletedAt": "string",
    "version": 0,
    "revisions": 0,
    "featureFlags": {},
    "templating": {
      "customVariables": [],
      "env": {}
    },
    "consentDefinitions": {},
    "publishedConsentDefinitionIds": ["string"]
  }
}
```

</details>

---

### `updateJourneyRevisionMetadata`

Corrects the name and description of a revision that has been published, e.g. to fix a typo or add context after the fact. Metadata only: the revision's configuration, the journey record customers rec

`PATCH /v1/journey/configuration/{id}/revisions/{revision_id}`

```ts
const { data } = await client.updateJourneyRevisionMetadata(
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
    revision_id: 'example',
  },
  {
    name: 'Summer campaign',
    description: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "42",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "name": "Summer campaign",
  "description": "string",
  "published_at": "1970-01-01T00:00:00.000Z",
  "is_published": true,
  "metadata_updated_at": "1970-01-01T00:00:00.000Z",
  "metadata_updated_by": "string",
  "mapping_config_version": 12,
  "base_published_revision_id": "40",
  "partial_error_count": 2,
  "partial_warnings": [
    {
      "severity": "error",
      "code": "string",
      "message": "string",
      "instanceId": "string",
      "partialId": "string",
      "stepId": "string",
      "blockId": "string",
      "sourceBlockId": "string",
      "logicId": "string",
      "paramKey": "string",
      "targetStepId": "string",
      "inputId": "string",
      "detail": {
        "kind": "string",
        "inputId": "string",
        "reason": "string",
        "blockIds": ["string"],
        "site": "string",
        "missing": ["string"],
        "newlyMissing": ["string"]
      }
    }
  ]
}
```

</details>

---

### `publishJourneyRevision`

Makes one revision the published version, the one customers receive, in a single transaction: the revision's configuration is copied onto the journey record, its datasource set onto the published data

`POST /v1/journey/configuration/{id}/publish`

```ts
const { data } = await client.publishJourneyRevision(
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
  },
  {
    revision_id: '42',
    name: 'Summer campaign',
    description: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "42",
  "name": "Summer campaign",
  "published_at": "1970-01-01T00:00:00.000Z",
  "published_by": "string",
  "post_publish_warnings": ["string"]
}
```

</details>

---

### `getJourneyPublishState`

Answers which revision is the published version without paging through the history. A journey that has not adopted versioning yet returns `200` with `published_revision_id: null`, not `404`.

`GET /v1/journey/configuration/{id}/publish-state`

```ts
const { data } = await client.getJourneyPublishState({
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

<details>
<summary>Response</summary>

```json
{
  "journey_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "published_revision_id": "42",
  "latest_revision_id": "41",
  "published_at": "1970-01-01T00:00:00.000Z",
  "published_by": "string"
}
```

</details>

---

### `getJourneyEnvironment`

Resolve the environment variables referenced by this journey: the environment-backed datasources declared in its steps, whether they source a block's options or supply the value an attached validation

`GET /v1/journey/configuration/{id}/environment`

```ts
const { data } = await client.getJourneyEnvironment({
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

<details>
<summary>Response</summary>

```json
{
  "items": [
    {
      "datasourceId": "string",
      "type": "Text",
      "value": "string"
    }
  ],
  "errors": [
    {
      "datasourceId": "string",
      "code": "not_found"
    }
  ],
  "variables": [
    {
      "key": "string",
      "type": "Text",
      "value": "string"
    }
  ],
  "variableErrors": [
    {
      "key": "string",
      "code": "not_found"
    }
  ]
}
```

</details>

---

### `resolveJourneyExternalValues`

Resolve the External Values hooks this journey's validation rules compare against.

`POST /v1/journey/configuration/{id}/external-values`

```ts
const { data } = await client.resolveJourneyExternalValues(
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
  },
  {
    items: [
      {
        datasourceId: 'string',
        context: {}
      }
    ]
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "items": [
    {
      "datasourceId": "string",
      "values": {},
      "errors": [
        {
          "result_id": "string",
          "code": "string",
          "message": "string"
        }
      ],
      "policy": {
        "on_unavailable": "skip"
      }
    }
  ],
  "errors": [
    {
      "datasourceId": "string",
      "code": "unknown_datasource"
    }
  ]
}
```

</details>

---

### `getJourneyEnvironmentVariables`

List the organization's client-safe environment variables a journey may use: Map and List``<Link>`` as an options source; Text, Number, Boolean and lists of them in logic conditions. Only variables that c

`GET /v1/journey/environment-variables`

```ts
const { data } = await client.getJourneyEnvironmentVariables()
```

<details>
<summary>Response</summary>

```json
{
  "items": [
    {
      "key": "string",
      "type": "Text",
      "value": "string",
      "description": "string"
    }
  ]
}
```

</details>

---

### `getJourneyTemplateVariables`

List what a journey template can reference beyond the entity's own attributes: the organization's Custom Variables and its scalar environment variables (`String`, `Text`, `Number`, `Boolean`). Names o

`GET /v1/journey/template-variables`

```ts
const { data } = await client.getJourneyTemplateVariables()
```

<details>
<summary>Response</summary>

```json
{
  "customVariables": [
    {
      "key": "string",
      "name": "string"
    }
  ],
  "environment": [
    {
      "key": "string",
      "type": "String",
      "description": "string",
      "group": "string"
    }
  ]
}
```

</details>

---

### `getJourneyProducts`

Get products available in the journey by id. requires public journey token to be passed.

`GET /v1/journey/products/{id}`

```ts
const { data } = await client.getJourneyProducts({
  id: '123e4567-e89b-12d3-a456-426614174000',
  source: 'example',
  postal_code: 'example',
  city: 'example',
  street: 'example',
  street_number: 'example',
})
```

<details>
<summary>Response</summary>

```json
[
  {
    "type": "string",
    "_schema": "string",
    "_title": "string",
    "name": "string",
    "_id": "string",
    "_org": "string",
    "code": "string",
    "description": "string",
    "feature": [
      {}
    ],
    "product_images": [
      {}
    ],
    "legal_footnote": "string",
    "product_downloads": [
      {}
    ],
    "price": {}
  }
]
```

</details>

---

### `createJourney`

Create a Journey

`POST /v1/journey/configuration`

```ts
const { data } = await client.createJourney(
  {
    skipAutomation: 'example',
  },
  {
    journeyId: 'string',
    organizationId: 'string',
    brandId: 'string',
    name: 'string',
    steps: [
      {
        showStepName: true,
        displayName: 'string',
        title: 'string',
        subTitle: 'string',
        showStepSubtitle: true,
        showStepper: true,
        showStepperLabels: true,
        stepperType: 'numbers',
        hideNextButton: true,
        guestVisible: true,
        name: 'string',
        stepId: 'string',
        schema: {},
        uischema: {},
        partialOrigin: { /* ... */ },
        maxWidth: 'small'
      }
    ],
    partialContract: {
      exits: {},
      requiresLogin: true,
      description: 'string',
      inputs: [
        { /* ... */ }
      ]
    },
    partials: {},
    design: {
      logoUrl: 'string',
      theme: {},
      designTokens: {}
    },
    rules: [
      {
        type: 'inject',
        sourceType: 'journey',
        source: 'string',
        target: 'string'
      }
    ],
    logics: [
      {
        autoGeneratedId: 'string',
        conditions: ['string'],
        actions: ['string']
      }
    ],
    logicsV4: {},
    contextSchema: [
      {
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        type: 'string',
        paramKey: 'string',
        isRequired: true,
        shouldLoadEntity: true,
        description: 'string'
      }
    ],
    journey_type: 'Sales template (Premium)',
    protected: true,
    protectedEditable: ['string'],
    settings: {
      embedOptions: {
        mode: 'full-screen',
        lang: 'de',
        width: 'string',
        topBar: true,
        scrollToTop: true,
        button: { /* ... */ }
      },
      safeModeAutomation: true,
      canary: true,
      designId: 'string',
      templateId: 'string',
      entityId: 'string',
      mappingsAutomationId: 'string',
      newMappings: true,
      flowId: 'string',
      targetedCustomer: 'string',
      description: 'string',
      organizationSettings: {},
      publicToken: 'string',
      runtimeEntities: ['ORDER'],
      filePurposes: ['string'],
      entityTags: ['string'],
      addressSuggestionsFileUrl: 'string',
      addressSuggestionsFileId: 'string',
      addressSuggestionsCountryCode: 'string',
      addressSuggestionsEnableAutoComplete: true,
      addressSuggestionsSource: ['string'],
      addressSuggestionsEnableFreeText: true,
      useNewDesign: true,
      useAustrianLabels: true,
      enableDarkMode: true,
      accessMode: 'PUBLIC',
      available_languages: ['de', 'en'],
      authGate: {
        stepId: 'string'
      },
      sessionAttachment: {
        contextParameter: 'string'
      },
      isPublished: true,
      status: 'string',
      isActive: true,
      savingProgress: {
        mode: 'auto',
        supportedRevision: 0
      },
      thirdPartyCookies: true,
      betaFeatures: {
        modernProducts: true,
        modernLauncher: true,
        sparkDesign: true
      },
      offline: {
        enabled: true,
        packTtlHours: 24
      }
    },
    validationRules: {
      block1: 'rule123',
      block2: ['rule456', 'rule789'],
      block3: {
        field1: 'rule101',
        field2: ['rule102', 'rule103']
      }
    },
    _manifest: ['123e4567-e89b-12d3-a456-426614174000'],
    createdBy: 'string',
    updatedBy: 'string',
    __lastModifiedAt: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "journeyId": "string",
  "organizationId": "string",
  "brandId": "string",
  "name": "string",
  "steps": [
    {
      "showStepName": true,
      "displayName": "string",
      "title": "string",
      "subTitle": "string",
      "showStepSubtitle": true,
      "showStepper": true,
      "showStepperLabels": true,
      "stepperType": "numbers",
      "hideNextButton": true,
      "guestVisible": true,
      "name": "string",
      "stepId": "string",
      "schema": {},
      "uischema": {},
      "partialOrigin": {},
      "maxWidth": "small"
    }
  ],
  "partialContract": {
    "exits": {},
    "requiresLogin": true,
    "description": "string",
    "inputs": [
      {}
    ]
  },
  "partials": {},
  "design": {
    "logoUrl": "string",
    "theme": {},
    "designTokens": {}
  },
  "rules": [
    {
      "type": "inject",
      "sourceType": "journey",
      "source": "string",
      "target": "string"
    }
  ],
  "logics": [
    {
      "autoGeneratedId": "string",
      "conditions": ["string"],
      "actions": ["string"]
    }
  ],
  "logicsV4": {},
  "contextSchema": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "type": "string",
      "paramKey": "string",
      "isRequired": true,
      "shouldLoadEntity": true,
      "description": "string"
    }
  ],
  "journey_type": "Sales template (Premium)",
  "protected": true,
  "protectedEditable": ["string"],
  "settings": {
    "embedOptions": {
      "mode": "full-screen",
      "lang": "de",
      "width": "string",
      "topBar": true,
      "scrollToTop": true,
      "button": {}
    },
    "safeModeAutomation": true,
    "canary": true,
    "designId": "string",
    "templateId": "string",
    "entityId": "string",
    "mappingsAutomationId": "string",
    "newMappings": true,
    "flowId": "string",
    "targetedCustomer": "string",
    "description": "string",
    "organizationSettings": {},
    "publicToken": "string",
    "runtimeEntities": ["ORDER"],
    "filePurposes": ["string"],
    "entityTags": ["string"],
    "addressSuggestionsFileUrl": "string",
    "addressSuggestionsFileId": "string",
    "addressSuggestionsCountryCode": "string",
    "addressSuggestionsEnableAutoComplete": true,
    "addressSuggestionsSource": ["string"],
    "addressSuggestionsEnableFreeText": true,
    "useNewDesign": true,
    "useAustrianLabels": true,
    "enableDarkMode": true,
    "accessMode": "PUBLIC",
    "available_languages": ["de", "en"],
    "authGate": {
      "stepId": "string"
    },
    "sessionAttachment": {
      "contextParameter": "string"
    },
    "isPublished": true,
    "status": "string",
    "isActive": true,
    "savingProgress": {
      "mode": "auto",
      "supportedRevision": 0
    },
    "thirdPartyCookies": true,
    "betaFeatures": {
      "modernProducts": true,
      "modernLauncher": true,
      "sparkDesign": true
    },
    "offline": {
      "enabled": true,
      "packTtlHours": 24
    }
  },
  "validationRules": {
    "block1": "rule123",
    "block2": ["rule456", "rule789"],
    "block3": {
      "field1": "rule101",
      "field2": ["rule102", "rule103"]
    }
  },
  "_manifest": ["123e4567-e89b-12d3-a456-426614174000"],
  "createdBy": "string",
  "updatedBy": "string",
  "__lastModifiedAt": "string",
  "createdAt": "string",
  "lastModifiedAt": "string",
  "deletedAt": "string",
  "version": 0,
  "revisions": 0,
  "featureFlags": {},
  "templating": {
    "customVariables": [
      {}
    ],
    "env": {}
  },
  "consentDefinitions": {},
  "publishedConsentDefinitionIds": ["string"],
  "findings": [
    {
      "code": "DEPRECATED_BLOCK",
      "severity": "warning",
      "message": "string",
      "blockId": "string",
      "blockName": "string",
      "blockType": "personal-information",
      "stepId": "string",
      "stepName": "string",
      "datasourceId": "string",
      "datasourcePath": "anlage.title",
      "logicId": "string",
      "validationRuleId": "string",
      "replacedBy": ["contact", "account"],
      "hint": "string"
    }
  ]
}
```

</details>

---

### `updateJourney`

Update a Journey

`PUT /v1/journey/configuration`

```ts
const { data } = await client.updateJourney(
  null,
  {
    journeyId: 'string',
    organizationId: 'string',
    brandId: 'string',
    name: 'string',
    steps: [
      {
        showStepName: true,
        displayName: 'string',
        title: 'string',
        subTitle: 'string',
        showStepSubtitle: true,
        showStepper: true,
        showStepperLabels: true,
        stepperType: 'numbers',
        hideNextButton: true,
        guestVisible: true,
        name: 'string',
        stepId: 'string',
        schema: {},
        uischema: {},
        partialOrigin: { /* ... */ },
        maxWidth: 'small'
      }
    ],
    partialContract: {
      exits: {},
      requiresLogin: true,
      description: 'string',
      inputs: [
        { /* ... */ }
      ]
    },
    partials: {},
    design: {
      logoUrl: 'string',
      theme: {},
      designTokens: {}
    },
    rules: [
      {
        type: 'inject',
        sourceType: 'journey',
        source: 'string',
        target: 'string'
      }
    ],
    logics: [
      {
        autoGeneratedId: 'string',
        conditions: ['string'],
        actions: ['string']
      }
    ],
    logicsV4: {},
    contextSchema: [
      {
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        type: 'string',
        paramKey: 'string',
        isRequired: true,
        shouldLoadEntity: true,
        description: 'string'
      }
    ],
    journey_type: 'Sales template (Premium)',
    protected: true,
    protectedEditable: ['string'],
    settings: {
      embedOptions: {
        mode: 'full-screen',
        lang: 'de',
        width: 'string',
        topBar: true,
        scrollToTop: true,
        button: { /* ... */ }
      },
      safeModeAutomation: true,
      canary: true,
      designId: 'string',
      templateId: 'string',
      entityId: 'string',
      mappingsAutomationId: 'string',
      newMappings: true,
      flowId: 'string',
      targetedCustomer: 'string',
      description: 'string',
      organizationSettings: {},
      publicToken: 'string',
      runtimeEntities: ['ORDER'],
      filePurposes: ['string'],
      entityTags: ['string'],
      addressSuggestionsFileUrl: 'string',
      addressSuggestionsFileId: 'string',
      addressSuggestionsCountryCode: 'string',
      addressSuggestionsEnableAutoComplete: true,
      addressSuggestionsSource: ['string'],
      addressSuggestionsEnableFreeText: true,
      useNewDesign: true,
      useAustrianLabels: true,
      enableDarkMode: true,
      accessMode: 'PUBLIC',
      available_languages: ['de', 'en'],
      authGate: {
        stepId: 'string'
      },
      sessionAttachment: {
        contextParameter: 'string'
      },
      isPublished: true,
      status: 'string',
      isActive: true,
      savingProgress: {
        mode: 'auto',
        supportedRevision: 0
      },
      thirdPartyCookies: true,
      betaFeatures: {
        modernProducts: true,
        modernLauncher: true,
        sparkDesign: true
      },
      offline: {
        enabled: true,
        packTtlHours: 24
      }
    },
    validationRules: {
      block1: 'rule123',
      block2: ['rule456', 'rule789'],
      block3: {
        field1: 'rule101',
        field2: ['rule102', 'rule103']
      }
    },
    _manifest: ['123e4567-e89b-12d3-a456-426614174000'],
    createdBy: 'string',
    updatedBy: 'string',
    __lastModifiedAt: 'string'
  },
)
```

---

### `patchUpdateJourney`

Update a Journey (partially / patch). Support for nested properties updates (e.g. "property[0].name").

`PATCH /v1/journey/configuration`

```ts
const { data } = await client.patchUpdateJourney(
  null,
  {
    journeyId: '509cdffe-424f-457a-95c2-9708c304ce77',
    __lastModifiedAt: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "createdJourney": {
    "journeyId": "string",
    "organizationId": "string",
    "brandId": "string",
    "name": "string",
    "steps": [
      {}
    ],
    "partialContract": {
      "exits": {},
      "requiresLogin": true,
      "description": "string",
      "inputs": []
    },
    "partials": {},
    "design": {
      "logoUrl": "string",
      "theme": {},
      "designTokens": {}
    },
    "rules": [
      {}
    ],
    "logics": [
      {}
    ],
    "logicsV4": {},
    "contextSchema": [
      {}
    ],
    "journey_type": "Sales template (Premium)",
    "protected": true,
    "protectedEditable": ["string"],
    "settings": {
      "embedOptions": {},
      "safeModeAutomation": true,
      "canary": true,
      "designId": "string",
      "templateId": "string",
      "entityId": "string",
      "mappingsAutomationId": "string",
      "newMappings": true,
      "flowId": "string",
      "targetedCustomer": "string",
      "description": "string",
      "organizationSettings": {},
      "publicToken": "string",
      "runtimeEntities": ["ORDER"],
      "filePurposes": ["string"],
      "entityTags": ["string"],
      "addressSuggestionsFileUrl": "string",
      "addressSuggestionsFileId": "string",
      "addressSuggestionsCountryCode": "string",
      "addressSuggestionsEnableAutoComplete": true,
      "addressSuggestionsSource": ["string"],
      "addressSuggestionsEnableFreeText": true,
      "useNewDesign": true,
      "useAustrianLabels": true,
      "enableDarkMode": true,
      "accessMode": "PUBLIC",
      "available_languages": ["de", "en"],
      "authGate": {},
      "sessionAttachment": {},
      "isPublished": true,
      "status": "string",
      "isActive": true,
      "savingProgress": {},
      "thirdPartyCookies": true,
      "betaFeatures": {},
      "offline": {}
    },
    "validationRules": {
      "block1": "rule123",
      "block2": ["rule456", "rule789"],
      "block3": {}
    },
    "_manifest": ["123e4567-e89b-12d3-a456-426614174000"],
    "createdBy": "string",
    "updatedBy": "string",
    "__lastModifiedAt": "string",
    "createdAt": "string",
    "lastModifiedAt": "string",
    "deletedAt": "string",
    "version": 0,
    "revisions": 0,
    "featureFlags": {},
    "templating": {
      "customVariables": [],
      "env": {}
    },
    "consentDefinitions": {},
    "publishedConsentDefinitionIds": ["string"]
  },
  "findings": [
    {
      "code": "DEPRECATED_BLOCK",
      "severity": "warning",
      "message": "string",
      "blockId": "string",
      "blockName": "string",
      "blockType": "personal-information",
      "stepId": "string",
      "stepName": "string",
      "datasourceId": "string",
      "datasourcePath": "anlage.title",
      "logicId": "string",
      "validationRuleId": "string",
      "replacedBy": ["contact", "account"],
      "hint": "string"
    }
  ]
}
```

</details>

---

### `searchJourneys`

Search Journeys

`POST /v1/journey/configuration/search`

```ts
const { data } = await client.searchJourneys(
  null,
  {
    q: '_tags:*Flex*',
    from: 0,
    size: 25,
    sort: '_created_at:desc'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "hits": 1,
  "results": [
    {
      "_id": "e0f8f8f8-f8f8-f8f8-f8f8-f8f8f8f8f8f8",
      "_schema": "journey",
      "_title": "Journey Entity Title",
      "_org": "739224",
      "_created_at": "2020-01-01T00:00:00.000Z",
      "_updated_at": "2020-01-01T00:00:00.000Z",
      "_tags": ["Flex"],
      "_manifest": ["123e4567-e89b-12d3-a456-426614174000"],
      "journey_name": "Journey Name",
      "journey_id": "de7df470-253e-11ed-9174-116b8a718c0a",
      "journey_type": "Sales template",
      "design": "Design EPILOT",
      "created_by": [
        {
          "id": "12345"
        }
      ],
      "journey_version": "Flex"
    }
  ]
}
```

</details>

---

### `generateDocument`

Builds document generated from a template with journey values."

`POST /v1/journey/document:generate`

```ts
const { data } = await client.generateDocument(
  null,
  {
    file_id: '1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p',
    context_data: {
      additionalProperties: 'string'
    },
    context_entity_id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    language: 'de'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "job_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "job_status": "STARTED",
  "message": "string",
  "pdf_output": {
    "preview_url": "https://document-api-prod.s3.eu-central-1.amazonaws.com/preview/my-template-OR-001.pdf",
    "output_document": {
      "s3ref": {
        "bucket": "document-api-preview-prod",
        "key": "preview/my-template.pdf"
      }
    }
  },
  "docx_output": {
    "preview_url": "https://document-api-prod.s3.eu-central-1.amazonaws.com/preview/my-template-OR-001.docx",
    "output_document": {
      "s3ref": {
        "bucket": "document-api-preview-prod",
        "key": "preview/my-template.docx"
      }
    }
  },
  "variable_payload": {
    "additionalProperties": "string"
  },
  "template_settings": {
    "custom_margins": {
      "top": 2.54,
      "bottom": 2.54
    },
    "suggested_margins": {
      "top": 2.54,
      "bottom": 2.54
    },
    "display_margin_guidelines": true,
    "enable_data_table_margin_autofix": false,
    "template_with_datatable": false,
    "enabled_template_settings_persistence": false,
    "misconfigured_margins": false,
    "file_entity_id": "1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d"
  }
}
```

</details>

---

### `createJourneyV2`

Create a Journey. With `dryRun=true`, runs every check of the create and answers `200` with a `JourneyDryRunResult` instead, creating nothing (see the `dryRun` parameter).

`POST /v2/journey/configuration`

```ts
const { data } = await client.createJourneyV2(
  {
    dryRun: 'example',
    skipAutomation: 'example',
  },
  {
    journeyId: 'string',
    brandId: 'string',
    name: 'string',
    steps: [
      {
        showStepName: true,
        displayName: 'string',
        title: 'string',
        subTitle: 'string',
        showStepSubtitle: true,
        showStepper: true,
        showStepperLabels: true,
        stepperType: 'numbers',
        hideNextButton: true,
        guestVisible: true,
        name: 'string',
        stepId: 'string',
        schema: {},
        uischema: {},
        partialOrigin: { /* ... */ },
        maxWidth: 'small'
      }
    ],
    partialContract: {
      exits: {},
      requiresLogin: true,
      description: 'string',
      inputs: [
        { /* ... */ }
      ]
    },
    partials: {},
    design: {
      logoUrl: 'string',
      theme: {},
      designTokens: {}
    },
    rules: [
      {
        type: 'inject',
        sourceType: 'journey',
        source: 'string',
        target: 'string'
      }
    ],
    logics: [
      {
        autoGeneratedId: 'string',
        conditions: ['string'],
        actions: ['string']
      }
    ],
    logicsV4: {},
    contextSchema: [
      {
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        type: 'string',
        paramKey: 'string',
        isRequired: true,
        shouldLoadEntity: true,
        description: 'string'
      }
    ],
    journey_type: 'Sales template (Premium)',
    protected: true,
    protectedEditable: ['string'],
    settings: {
      embedOptions: {
        mode: 'full-screen',
        lang: 'de',
        width: 'string',
        topBar: true,
        scrollToTop: true,
        button: { /* ... */ }
      },
      safeModeAutomation: true,
      designId: 'string',
      entityId: 'string',
      mappingsAutomationId: 'string',
      newMappings: true,
      flowId: 'string',
      templateId: 'string',
      targetedCustomer: 'string',
      description: 'string',
      publicToken: 'string',
      runtimeEntities: ['ORDER'],
      filePurposes: ['string'],
      entityTags: ['string'],
      addressSuggestionsFileUrl: 'string',
      addressSuggestionsFileId: 'string',
      addressSuggestionsCountryCode: 'string',
      addressSuggestionsEnableAutoComplete: true,
      addressSuggestionsSource: ['string'],
      addressSuggestionsEnableFreeText: true,
      useNewDesign: true,
      thirdPartyCookies: true,
      accessMode: 'PUBLIC',
      available_languages: ['de', 'en'],
      authGate: {
        stepId: 'string'
      },
      sessionAttachment: {
        contextParameter: 'string'
      },
      enableDarkMode: true,
      useAustrianLabels: true,
      isActive: true,
      savingProgress: {
        mode: 'auto',
        supportedRevision: 0
      },
      betaFeatures: {
        modernProducts: true,
        modernLauncher: true,
        sparkDesign: true
      },
      offline: {
        enabled: true,
        packTtlHours: 24
      }
    },
    validationRules: {
      block1: 'rule123',
      block2: ['rule456', 'rule789'],
      block3: {
        field1: 'rule101',
        field2: ['rule102', 'rule103']
      }
    },
    _manifest: ['123e4567-e89b-12d3-a456-426614174000']
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "journeyId": "string",
  "brandId": "string",
  "name": "string",
  "steps": [
    {
      "showStepName": true,
      "displayName": "string",
      "title": "string",
      "subTitle": "string",
      "showStepSubtitle": true,
      "showStepper": true,
      "showStepperLabels": true,
      "stepperType": "numbers",
      "hideNextButton": true,
      "guestVisible": true,
      "name": "string",
      "stepId": "string",
      "schema": {},
      "uischema": {},
      "partialOrigin": {},
      "maxWidth": "small"
    }
  ],
  "partialContract": {
    "exits": {},
    "requiresLogin": true,
    "description": "string",
    "inputs": [
      {}
    ]
  },
  "partials": {},
  "design": {
    "logoUrl": "string",
    "theme": {},
    "designTokens": {}
  },
  "rules": [
    {
      "type": "inject",
      "sourceType": "journey",
      "source": "string",
      "target": "string"
    }
  ],
  "logics": [
    {
      "autoGeneratedId": "string",
      "conditions": ["string"],
      "actions": ["string"]
    }
  ],
  "logicsV4": {},
  "contextSchema": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "type": "string",
      "paramKey": "string",
      "isRequired": true,
      "shouldLoadEntity": true,
      "description": "string"
    }
  ],
  "journey_type": "Sales template (Premium)",
  "protected": true,
  "protectedEditable": ["string"],
  "settings": {
    "embedOptions": {
      "mode": "full-screen",
      "lang": "de",
      "width": "string",
      "topBar": true,
      "scrollToTop": true,
      "button": {}
    },
    "safeModeAutomation": true,
    "designId": "string",
    "entityId": "string",
    "mappingsAutomationId": "string",
    "newMappings": true,
    "flowId": "string",
    "templateId": "string",
    "targetedCustomer": "string",
    "description": "string",
    "publicToken": "string",
    "runtimeEntities": ["ORDER"],
    "filePurposes": ["string"],
    "entityTags": ["string"],
    "addressSuggestionsFileUrl": "string",
    "addressSuggestionsFileId": "string",
    "addressSuggestionsCountryCode": "string",
    "addressSuggestionsEnableAutoComplete": true,
    "addressSuggestionsSource": ["string"],
    "addressSuggestionsEnableFreeText": true,
    "useNewDesign": true,
    "thirdPartyCookies": true,
    "accessMode": "PUBLIC",
    "available_languages": ["de", "en"],
    "authGate": {
      "stepId": "string"
    },
    "sessionAttachment": {
      "contextParameter": "string"
    },
    "enableDarkMode": true,
    "useAustrianLabels": true,
    "isActive": true,
    "savingProgress": {
      "mode": "auto",
      "supportedRevision": 0
    },
    "betaFeatures": {
      "modernProducts": true,
      "modernLauncher": true,
      "sparkDesign": true
    },
    "offline": {
      "enabled": true,
      "packTtlHours": 24
    }
  },
  "validationRules": {
    "block1": "rule123",
    "block2": ["rule456", "rule789"],
    "block3": {
      "field1": "rule101",
      "field2": ["rule102", "rule103"]
    }
  },
  "_manifest": ["123e4567-e89b-12d3-a456-426614174000"],
  "findings": [
    {
      "code": "DEPRECATED_BLOCK",
      "severity": "warning",
      "message": "string",
      "blockId": "string",
      "blockName": "string",
      "blockType": "personal-information",
      "stepId": "string",
      "stepName": "string",
      "datasourceId": "string",
      "datasourcePath": "anlage.title",
      "logicId": "string",
      "validationRuleId": "string",
      "replacedBy": ["contact", "account"],
      "hint": "string"
    }
  ]
}
```

</details>

---

### `updateJourneyV2`

Update a Journey. With `dryRun=true`, runs every check of the update against the stored journey and answers `200` with a `JourneyDryRunResult` instead, writing nothing (see the `dryRun` parameter).

`PUT /v2/journey/configuration`

```ts
const { data } = await client.updateJourneyV2(
  {
    dryRun: 'example',
  },
  {
    journeyId: 'string',
    brandId: 'string',
    name: 'string',
    steps: [
      {
        showStepName: true,
        displayName: 'string',
        title: 'string',
        subTitle: 'string',
        showStepSubtitle: true,
        showStepper: true,
        showStepperLabels: true,
        stepperType: 'numbers',
        hideNextButton: true,
        guestVisible: true,
        name: 'string',
        stepId: 'string',
        schema: {},
        uischema: {},
        partialOrigin: { /* ... */ },
        maxWidth: 'small'
      }
    ],
    partialContract: {
      exits: {},
      requiresLogin: true,
      description: 'string',
      inputs: [
        { /* ... */ }
      ]
    },
    partials: {},
    design: {
      logoUrl: 'string',
      theme: {},
      designTokens: {}
    },
    rules: [
      {
        type: 'inject',
        sourceType: 'journey',
        source: 'string',
        target: 'string'
      }
    ],
    logics: [
      {
        autoGeneratedId: 'string',
        conditions: ['string'],
        actions: ['string']
      }
    ],
    logicsV4: {},
    contextSchema: [
      {
        id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        type: 'string',
        paramKey: 'string',
        isRequired: true,
        shouldLoadEntity: true,
        description: 'string'
      }
    ],
    journey_type: 'Sales template (Premium)',
    protected: true,
    protectedEditable: ['string'],
    settings: {
      embedOptions: {
        mode: 'full-screen',
        lang: 'de',
        width: 'string',
        topBar: true,
        scrollToTop: true,
        button: { /* ... */ }
      },
      safeModeAutomation: true,
      designId: 'string',
      entityId: 'string',
      mappingsAutomationId: 'string',
      newMappings: true,
      flowId: 'string',
      templateId: 'string',
      targetedCustomer: 'string',
      description: 'string',
      publicToken: 'string',
      runtimeEntities: ['ORDER'],
      filePurposes: ['string'],
      entityTags: ['string'],
      addressSuggestionsFileUrl: 'string',
      addressSuggestionsFileId: 'string',
      addressSuggestionsCountryCode: 'string',
      addressSuggestionsEnableAutoComplete: true,
      addressSuggestionsSource: ['string'],
      addressSuggestionsEnableFreeText: true,
      useNewDesign: true,
      thirdPartyCookies: true,
      accessMode: 'PUBLIC',
      available_languages: ['de', 'en'],
      authGate: {
        stepId: 'string'
      },
      sessionAttachment: {
        contextParameter: 'string'
      },
      enableDarkMode: true,
      useAustrianLabels: true,
      isActive: true,
      savingProgress: {
        mode: 'auto',
        supportedRevision: 0
      },
      betaFeatures: {
        modernProducts: true,
        modernLauncher: true,
        sparkDesign: true
      },
      offline: {
        enabled: true,
        packTtlHours: 24
      }
    },
    validationRules: {
      block1: 'rule123',
      block2: ['rule456', 'rule789'],
      block3: {
        field1: 'rule101',
        field2: ['rule102', 'rule103']
      }
    },
    _manifest: ['123e4567-e89b-12d3-a456-426614174000']
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "journeyId": "string",
  "brandId": "string",
  "name": "string",
  "steps": [
    {
      "showStepName": true,
      "displayName": "string",
      "title": "string",
      "subTitle": "string",
      "showStepSubtitle": true,
      "showStepper": true,
      "showStepperLabels": true,
      "stepperType": "numbers",
      "hideNextButton": true,
      "guestVisible": true,
      "name": "string",
      "stepId": "string",
      "schema": {},
      "uischema": {},
      "partialOrigin": {},
      "maxWidth": "small"
    }
  ],
  "partialContract": {
    "exits": {},
    "requiresLogin": true,
    "description": "string",
    "inputs": [
      {}
    ]
  },
  "partials": {},
  "design": {
    "logoUrl": "string",
    "theme": {},
    "designTokens": {}
  },
  "rules": [
    {
      "type": "inject",
      "sourceType": "journey",
      "source": "string",
      "target": "string"
    }
  ],
  "logics": [
    {
      "autoGeneratedId": "string",
      "conditions": ["string"],
      "actions": ["string"]
    }
  ],
  "logicsV4": {},
  "contextSchema": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "type": "string",
      "paramKey": "string",
      "isRequired": true,
      "shouldLoadEntity": true,
      "description": "string"
    }
  ],
  "journey_type": "Sales template (Premium)",
  "protected": true,
  "protectedEditable": ["string"],
  "settings": {
    "embedOptions": {
      "mode": "full-screen",
      "lang": "de",
      "width": "string",
      "topBar": true,
      "scrollToTop": true,
      "button": {}
    },
    "safeModeAutomation": true,
    "designId": "string",
    "entityId": "string",
    "mappingsAutomationId": "string",
    "newMappings": true,
    "flowId": "string",
    "templateId": "string",
    "targetedCustomer": "string",
    "description": "string",
    "publicToken": "string",
    "runtimeEntities": ["ORDER"],
    "filePurposes": ["string"],
    "entityTags": ["string"],
    "addressSuggestionsFileUrl": "string",
    "addressSuggestionsFileId": "string",
    "addressSuggestionsCountryCode": "string",
    "addressSuggestionsEnableAutoComplete": true,
    "addressSuggestionsSource": ["string"],
    "addressSuggestionsEnableFreeText": true,
    "useNewDesign": true,
    "thirdPartyCookies": true,
    "accessMode": "PUBLIC",
    "available_languages": ["de", "en"],
    "authGate": {
      "stepId": "string"
    },
    "sessionAttachment": {
      "contextParameter": "string"
    },
    "enableDarkMode": true,
    "useAustrianLabels": true,
    "isActive": true,
    "savingProgress": {
      "mode": "auto",
      "supportedRevision": 0
    },
    "betaFeatures": {
      "modernProducts": true,
      "modernLauncher": true,
      "sparkDesign": true
    },
    "offline": {
      "enabled": true,
      "packTtlHours": 24
    }
  },
  "validationRules": {
    "block1": "rule123",
    "block2": ["rule456", "rule789"],
    "block3": {
      "field1": "rule101",
      "field2": ["rule102", "rule103"]
    }
  },
  "_manifest": ["123e4567-e89b-12d3-a456-426614174000"],
  "partial_warnings": [
    {
      "severity": "error",
      "code": "string",
      "message": "string",
      "instanceId": "string",
      "partialId": "string",
      "stepId": "string",
      "blockId": "string",
      "sourceBlockId": "string",
      "logicId": "string",
      "paramKey": "string",
      "targetStepId": "string",
      "inputId": "string",
      "detail": {}
    }
  ],
  "findings": [
    {
      "code": "DEPRECATED_BLOCK",
      "severity": "warning",
      "message": "string",
      "blockId": "string",
      "blockName": "string",
      "blockType": "personal-information",
      "stepId": "string",
      "stepName": "string",
      "datasourceId": "string",
      "datasourcePath": "anlage.title",
      "logicId": "string",
      "validationRuleId": "string",
      "replacedBy": ["contact", "account"],
      "hint": "string"
    }
  ]
}
```

</details>

---

### `patchUpdateJourneyV2`

Update a Journey (partially / patch). Support for nested properties updates (e.g. "property[0].name").

`PATCH /v2/journey/configuration`

```ts
const { data } = await client.patchUpdateJourneyV2(
  null,
  {
    journeyId: '509cdffe-424f-457a-95c2-9708c304ce77',
    __lastModifiedAt: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "journeyId": "string",
  "brandId": "string",
  "name": "string",
  "steps": [
    {
      "showStepName": true,
      "displayName": "string",
      "title": "string",
      "subTitle": "string",
      "showStepSubtitle": true,
      "showStepper": true,
      "showStepperLabels": true,
      "stepperType": "numbers",
      "hideNextButton": true,
      "guestVisible": true,
      "name": "string",
      "stepId": "string",
      "schema": {},
      "uischema": {},
      "partialOrigin": {},
      "maxWidth": "small"
    }
  ],
  "partialContract": {
    "exits": {},
    "requiresLogin": true,
    "description": "string",
    "inputs": [
      {}
    ]
  },
  "partials": {},
  "design": {
    "logoUrl": "string",
    "theme": {},
    "designTokens": {}
  },
  "rules": [
    {
      "type": "inject",
      "sourceType": "journey",
      "source": "string",
      "target": "string"
    }
  ],
  "logics": [
    {
      "autoGeneratedId": "string",
      "conditions": ["string"],
      "actions": ["string"]
    }
  ],
  "logicsV4": {},
  "contextSchema": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "type": "string",
      "paramKey": "string",
      "isRequired": true,
      "shouldLoadEntity": true,
      "description": "string"
    }
  ],
  "journey_type": "Sales template (Premium)",
  "protected": true,
  "protectedEditable": ["string"],
  "settings": {
    "embedOptions": {
      "mode": "full-screen",
      "lang": "de",
      "width": "string",
      "topBar": true,
      "scrollToTop": true,
      "button": {}
    },
    "safeModeAutomation": true,
    "designId": "string",
    "entityId": "string",
    "mappingsAutomationId": "string",
    "newMappings": true,
    "flowId": "string",
    "templateId": "string",
    "targetedCustomer": "string",
    "description": "string",
    "publicToken": "string",
    "runtimeEntities": ["ORDER"],
    "filePurposes": ["string"],
    "entityTags": ["string"],
    "addressSuggestionsFileUrl": "string",
    "addressSuggestionsFileId": "string",
    "addressSuggestionsCountryCode": "string",
    "addressSuggestionsEnableAutoComplete": true,
    "addressSuggestionsSource": ["string"],
    "addressSuggestionsEnableFreeText": true,
    "useNewDesign": true,
    "thirdPartyCookies": true,
    "accessMode": "PUBLIC",
    "available_languages": ["de", "en"],
    "authGate": {
      "stepId": "string"
    },
    "sessionAttachment": {
      "contextParameter": "string"
    },
    "enableDarkMode": true,
    "useAustrianLabels": true,
    "isActive": true,
    "savingProgress": {
      "mode": "auto",
      "supportedRevision": 0
    },
    "betaFeatures": {
      "modernProducts": true,
      "modernLauncher": true,
      "sparkDesign": true
    },
    "offline": {
      "enabled": true,
      "packTtlHours": 24
    }
  },
  "validationRules": {
    "block1": "rule123",
    "block2": ["rule456", "rule789"],
    "block3": {
      "field1": "rule101",
      "field2": ["rule102", "rule103"]
    }
  },
  "_manifest": ["123e4567-e89b-12d3-a456-426614174000"],
  "partial_warnings": [
    {
      "severity": "error",
      "code": "string",
      "message": "string",
      "instanceId": "string",
      "partialId": "string",
      "stepId": "string",
      "blockId": "string",
      "sourceBlockId": "string",
      "logicId": "string",
      "paramKey": "string",
      "targetStepId": "string",
      "inputId": "string",
      "detail": {}
    }
  ],
  "findings": [
    {
      "code": "DEPRECATED_BLOCK",
      "severity": "warning",
      "message": "string",
      "blockId": "string",
      "blockName": "string",
      "blockType": "personal-information",
      "stepId": "string",
      "stepName": "string",
      "datasourceId": "string",
      "datasourcePath": "anlage.title",
      "logicId": "string",
      "validationRuleId": "string",
      "replacedBy": ["contact", "account"],
      "hint": "string"
    }
  ]
}
```

</details>

---

### `getJourneyV2`

Get journey by id

`GET /v2/journey/configuration/{id}`

```ts
const { data } = await client.getJourneyV2({
  id: '123e4567-e89b-12d3-a456-426614174000',
  version: 1,
})
```

<details>
<summary>Response</summary>

```json
{
  "journeyId": "string",
  "brandId": "string",
  "name": "string",
  "steps": [
    {
      "showStepName": true,
      "displayName": "string",
      "title": "string",
      "subTitle": "string",
      "showStepSubtitle": true,
      "showStepper": true,
      "showStepperLabels": true,
      "stepperType": "numbers",
      "hideNextButton": true,
      "guestVisible": true,
      "name": "string",
      "stepId": "string",
      "schema": {},
      "uischema": {},
      "partialOrigin": {},
      "maxWidth": "small"
    }
  ],
  "partialContract": {
    "exits": {},
    "requiresLogin": true,
    "description": "string",
    "inputs": [
      {}
    ]
  },
  "partials": {},
  "design": {
    "logoUrl": "string",
    "theme": {},
    "designTokens": {}
  },
  "rules": [
    {
      "type": "inject",
      "sourceType": "journey",
      "source": "string",
      "target": "string"
    }
  ],
  "logics": [
    {
      "autoGeneratedId": "string",
      "conditions": ["string"],
      "actions": ["string"]
    }
  ],
  "logicsV4": {},
  "contextSchema": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "type": "string",
      "paramKey": "string",
      "isRequired": true,
      "shouldLoadEntity": true,
      "description": "string"
    }
  ],
  "journey_type": "Sales template (Premium)",
  "protected": true,
  "protectedEditable": ["string"],
  "settings": {
    "embedOptions": {
      "mode": "full-screen",
      "lang": "de",
      "width": "string",
      "topBar": true,
      "scrollToTop": true,
      "button": {}
    },
    "safeModeAutomation": true,
    "designId": "string",
    "entityId": "string",
    "mappingsAutomationId": "string",
    "newMappings": true,
    "flowId": "string",
    "templateId": "string",
    "targetedCustomer": "string",
    "description": "string",
    "publicToken": "string",
    "runtimeEntities": ["ORDER"],
    "filePurposes": ["string"],
    "entityTags": ["string"],
    "addressSuggestionsFileUrl": "string",
    "addressSuggestionsFileId": "string",
    "addressSuggestionsCountryCode": "string",
    "addressSuggestionsEnableAutoComplete": true,
    "addressSuggestionsSource": ["string"],
    "addressSuggestionsEnableFreeText": true,
    "useNewDesign": true,
    "thirdPartyCookies": true,
    "accessMode": "PUBLIC",
    "available_languages": ["de", "en"],
    "authGate": {
      "stepId": "string"
    },
    "sessionAttachment": {
      "contextParameter": "string"
    },
    "enableDarkMode": true,
    "useAustrianLabels": true,
    "isActive": true,
    "savingProgress": {
      "mode": "auto",
      "supportedRevision": 0
    },
    "betaFeatures": {
      "modernProducts": true,
      "modernLauncher": true,
      "sparkDesign": true
    },
    "offline": {
      "enabled": true,
      "packTtlHours": 24
    }
  },
  "validationRules": {
    "block1": "rule123",
    "block2": ["rule456", "rule789"],
    "block3": {
      "field1": "rule101",
      "field2": ["rule102", "rule103"]
    }
  },
  "_manifest": ["123e4567-e89b-12d3-a456-426614174000"]
}
```

</details>

---

### `removeJourneyV2`

Remove journey by id.

`DELETE /v2/journey/configuration/{id}`

```ts
const { data } = await client.removeJourneyV2({
  id: '123e4567-e89b-12d3-a456-426614174000',
  purge: true,
})
```

---

### `getSettingsForJourney`

Get settings related to the journey using journey ID.

`GET /v1/journey/{id}/settings`

```ts
const { data } = await client.getSettingsForJourney({
  id: '123e4567-e89b-12d3-a456-426614174000',
})
```

<details>
<summary>Response</summary>

```json
{
  "organizationId": "739224",
  "canary": true,
  "thirdPartyCookies": true,
  "offline": true
}
```

</details>

---

### `getButtonOptions`

Get button options from a csv file.

`GET /v1/journey/button-options`

```ts
const { data } = await client.getButtonOptions({
  fileId: 'example',
})
```

<details>
<summary>Response</summary>

```json
[
  {
    "value": "Button Hidden Value",
    "label": "Button Label"
  }
]
```

</details>

---

### `getJourneyConfigV4`

The published journey of the caller's organization in config v4: the fields journey-api owns, and under `config` exactly what a write accepts. Nothing is added at read time and nothing is written. Ans

`GET /v4/journey/configuration/{journey_id}`

```ts
const { data } = await client.getJourneyConfigV4({
  journey_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "organization_id": "string",
  "entity_id": "string",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "updated_at": "1970-01-01T00:00:00.000Z",
  "updated_by": "string",
  "revision_id": "42",
  "published_revision_id": "42",
  "latest_revision_id": "43",
  "is_active": true,
  "access_mode": "public",
  "public_token": "string",
  "tags": ["string"],
  "config": {
    "__schemaVersion": "v4",
    "type": "regular",
    "status": "published",
    "name": "string",
    "protected": true,
    "protectedEditable": ["string"],
    "settings": {
      "language": "string"
    },
    "firstStepId": "string",
    "steps": {},
    "blocks": {},
    "logics": {},
    "contextParameters": {},
    "journeys": {},
    "datasources": [
      {}
    ]
  }
}
```

</details>

---

### `getJourneyConfigRevisionV4`

One revision of a journey of the caller's organization in config v4. A revision that was never published is only served to callers who may edit the journey. The fields outside `config` are the journey

`GET /v4/journey/configuration/{journey_id}/revisions/{revision_id}`

```ts
const { data } = await client.getJourneyConfigRevisionV4({
  journey_id: 'example',
  revision_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "organization_id": "string",
  "entity_id": "string",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "updated_at": "1970-01-01T00:00:00.000Z",
  "updated_by": "string",
  "revision_id": "42",
  "published_revision_id": "42",
  "latest_revision_id": "43",
  "is_active": true,
  "access_mode": "public",
  "public_token": "string",
  "tags": ["string"],
  "config": {
    "__schemaVersion": "v4",
    "type": "regular",
    "status": "published",
    "name": "string",
    "protected": true,
    "protectedEditable": ["string"],
    "settings": {
      "language": "string"
    },
    "firstStepId": "string",
    "steps": {},
    "blocks": {},
    "logics": {},
    "contextParameters": {},
    "journeys": {},
    "datasources": [
      {}
    ]
  }
}
```

</details>

---

### `getPublicJourneyConfigV4`

The journey as a customer runs it, in config v4. Needs no token for a public journey; a private journey needs a portal token of its organization or a user token that may view it. `revision_id` serves 

`GET /v4/journey/public/configuration/{journey_id}`

```ts
const { data } = await client.getPublicJourneyConfigV4({
  journey_id: 'example',
  revision_id: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "organization_id": "string",
  "entity_id": "string",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "updated_at": "1970-01-01T00:00:00.000Z",
  "updated_by": "string",
  "revision_id": "42",
  "published_revision_id": "42",
  "latest_revision_id": "43",
  "is_active": true,
  "access_mode": "public",
  "public_token": "string",
  "tags": ["string"],
  "config": {
    "__schemaVersion": "v4",
    "type": "regular",
    "status": "published",
    "name": "string",
    "protected": true,
    "protectedEditable": ["string"],
    "settings": {
      "language": "string"
    },
    "firstStepId": "string",
    "steps": {},
    "blocks": {},
    "logics": {},
    "contextParameters": {},
    "journeys": {},
    "datasources": [
      {}
    ]
  },
  "feature_flags": {}
}
```

</details>

---

## Schemas

### `EnvironmentMapEntry`

```ts
type EnvironmentMapEntry = {
  key: string
  value: string | Record<string, string>
}
```

### `EnvironmentMap`

```ts
type EnvironmentMap = {
  fallbackLanguage?: string
  options: Array<{
    key: string
    value: string | Record<string, string>
  }>
}
```

### `EnvironmentLink`

One link a customer clicks. `label` and `description` are each either a
plain string or one string per language, deciding that independently.
Mirrors environments-api's `LinkFields`.


```ts
type EnvironmentLink = {
  url: string
  label: string | Record<string, string>
  description?: string | Record<string, string>
}
```

### `EnvironmentLinkList`

A list of links, served under this service's own `List`<Link>`` type
token. environments-api types the variable `List` and declares the
element type inside the value; journey-api composes the two so a
consumer needs only one discriminant.


```ts
type EnvironmentLinkList = {
  itemType: "Link"
  fallbackLanguage?: string
  items: Array<{
    url: string
    label: string | Record<string, string>
    description?: string | Record<string, string>
  }>
}
```

### `EnvironmentScalarList`

A list of scalars, served under this service's own `List`<Text>``,
`List`<Number>`` or `List`<Boolean>`` token (ER-5455). Read by logic
conditions; flattened to `items` by the journey runtime.


```ts
type EnvironmentScalarList = {
  itemType: "Text" | "Number" | "Boolean"
  items: string | number | boolean[]
}
```

### `JourneyEnvironmentResponse`

```ts
type JourneyEnvironmentResponse = {
  items: Array<{
    datasourceId: string
    type: "Text" | "Number" | "Boolean" | "Map" | "List<Link>"
    value: string | number | boolean | {
      fallbackLanguage?: { ... }
      options: { ... }
    } | {
      itemType: { ... }
      fallbackLanguage?: { ... }
      items: { ... }
    }
  }>
  errors: Array<{
    datasourceId: string
    code: "not_found" | "unsupported_type" | "not_set" | "invalid_value" | "incompatible_consumer"
  }>
  variables?: Array<{
    key: string
    type: "Text" | "Number" | "Boolean" | "List<Text>" | "List<Number>" | "List<Boolean>"
    value: string | number | boolean | {
      itemType: { ... }
      items: { ... }
    }
  }>
  variableErrors?: Array<{
    key: string
    code: "not_found" | "unsupported_type" | "not_set" | "invalid_value"
  }>
}
```

### `JourneyExternalValuesRequest`

```ts
type JourneyExternalValuesRequest = {
  items: Array<{
    datasourceId: string
    context: Record<string, unknown>
  }>
}
```

### `JourneyExternalValuesResponse`

```ts
type JourneyExternalValuesResponse = {
  items: Array<{
    datasourceId: string
    values: Record<string, unknown>
    errors?: Array<{
      result_id?: { ... }
      code: { ... }
      message?: { ... }
    }>
    policy?: {
      on_unavailable?: { ... }
    }
  }>
  errors: Array<{
    datasourceId: string
    code: "unknown_datasource" | "resolver_unavailable"
  }>
}
```

### `ExternalValueError`

```ts
type ExternalValueError = {
  result_id?: string
  code: string
  message?: string
}
```

### `JourneyTemplatingContext`

What the journey's Handlebars templates need from the organization, derived from the served configuration only. Present when the journey contains templates and templating is enabled for the organization, or when a consent definition's text reads an environment variable (then only those variables, wh

```ts
type JourneyTemplatingContext = {
  templating?: {
    customVariables: Array<{
      key: { ... }
      template: { ... }
    }>
    env: Record<string, string | number | boolean | {
      url: { ... }
      label: { ... }
      description?: { ... }
    }>
  }
}
```

### `JourneyConsentDefinitionsContext`

The current texts of the consent definitions the journey's Consents blocks use (`definitionId` on an entry of a ConsentsControl's `uischema.options.configs`), looked up from consent-api each time the journey is served. Present when the journey has such items. Read-only: like `templating`, it is drop

```ts
type JourneyConsentDefinitionsContext = {
  consentDefinitions?: Record<string, {
    status: "published"
    name: string
    topic: string
    channel: "email" | "sms" | "phone" | "print"
    legal_text: string
    double_opt_in: boolean
  } | {
    status: "not_offered" | "unavailable"
  }>
  publishedConsentDefinitionIds?: string[]
}
```

### `JourneyConsentDefinition`

`published`: offered, with its current text. `not_offered`: archived, a draft or unknown, so the customer does not see it. `unavailable`: it could not be loaded now (consent-api failed or timed out, or an environment variable its text uses could not be resolved), so the checkbox is shown disabled.


```ts
type JourneyConsentDefinition = {
  status: "published"
  name: string
  topic: string
  channel: "email" | "sms" | "phone" | "print"
  legal_text: string
  double_opt_in: boolean
} | {
  status: "not_offered" | "unavailable"
}
```

### `JourneyPublishedConsentDefinition`

```ts
type JourneyPublishedConsentDefinition = {
  status: "published"
  name: string
  topic: string
  channel: "email" | "sms" | "phone" | "print"
  legal_text: string
  double_opt_in: boolean
}
```

### `JourneyUnresolvedConsentDefinition`

```ts
type JourneyUnresolvedConsentDefinition = {
  status: "not_offered" | "unavailable"
}
```

### `JourneyTemplateVariablesResponse`

```ts
type JourneyTemplateVariablesResponse = {
  customVariables: Array<{
    key: string
    name: string
  }>
  environment: Array<{
    key: string
    type: "String" | "Text" | "Number" | "Boolean" | "Link"
    description?: string
    group?: string
  }>
}
```

### `JourneyTemplating`

```ts
type JourneyTemplating = {
  customVariables: Array<{
    key: string
    template: string
  }>
  env: Record<string, string | number | boolean | {
    url: string
    label: string | Record<string, string>
    description?: string | Record<string, string>
  }>
}
```

### `JourneyTemplatingLink`

A Link variable; label and description are a string or per-language strings, resolved by the runtime

```ts
type JourneyTemplatingLink = {
  url: string
  label: string | Record<string, string>
  description?: string | Record<string, string>
}
```

### `JourneyTemplatingTranslatable`

```ts
type JourneyTemplatingTranslatable = string | Record<string, string>
```

### `JourneyEnvironmentVariablesResponse`

```ts
type JourneyEnvironmentVariablesResponse = {
  items: Array<{
    key: string
    type: "Text" | "Number" | "Boolean" | "Map" | "List<Link>" | "List<Text>" | "List<Number>" | "List<Boolean>"
    value: string | number | boolean | {
      fallbackLanguage?: { ... }
      options: { ... }
    } | {
      itemType: { ... }
      fallbackLanguage?: { ... }
      items: { ... }
    } | {
      itemType: { ... }
      items: { ... }
    }
    description?: string
  }>
}
```

### `GetJourneysResponse`

```ts
type GetJourneysResponse = object
```

### `JourneyResponse`

```ts
type JourneyResponse = {
  createdJourney?: {
    journeyId?: string
    organizationId: string
    brandId?: string
    name: string
    steps: Array<{
      showStepName?: { ... }
      displayName?: { ... }
      title?: { ... }
      subTitle?: { ... }
      showStepSubtitle?: { ... }
      showStepper?: { ... }
      showStepperLabels?: { ... }
      stepperType?: { ... }
      hideNextButton?: { ... }
      guestVisible?: { ... }
      name: { ... }
      stepId?: { ... }
      schema: { ... }
      uischema: { ... }
      partialOrigin?: { ... }
      maxWidth?: { ... }
    }>
    partialContract?: {
      exits?: { ... }
      requiresLogin: { ... }
      description?: { ... }
      inputs?: { ... }
    }
    partials?: Record<string, {
      partialId: { ... }
      afterStepId?: { ... }
      version?: { ... }
      exits?: { ... }
      produced?: { ... }
      exceptions?: { ... }
      keptVersion?: { ... }
      wires?: { ... }
      values?: { ... }
      brokenReferences?: { ... }
    }>
    design?: {
      logoUrl?: { ... }
      theme?: { ... }
      designTokens?: { ... }
    }
    rules?: Array<{
      type: { ... }
      sourceType: { ... }
      source: { ... }
      target: { ... }
    }>
    logics?: Array<{
      autoGeneratedId?: { ... }
      conditions: { ... }
      actions: { ... }
    }>
    logicsV4?: Record<string, {
      id?: { ... }
      protected?: { ... }
      action?: { ... }
      triggeredOn?: { ... }
      conditions?: { ... }
      settings?: { ... }
    }>
    contextSchema?: Array<{
      id?: { ... }
      type: { ... }
      paramKey: { ... }
      isRequired?: { ... }
      shouldLoadEntity?: { ... }
      description?: { ... }
    }>
    journey_type?: string
    protected?: boolean
    protectedEditable?: string[]
    settings?: {
      embedOptions?: { ... }
      safeModeAutomation?: { ... }
      canary?: { ... }
      designId: { ... }
      templateId?: { ... }
      entityId?: { ... }
      mappingsAutomationId?: { ... }
      newMappings?: { ... }
      flowId?: { ... }
      targetedCustomer?: { ... }
      description?: { ... }
      organizationSettings?: { ... }
      publicToken?: { ... }
      runtimeEntities?: { ... }
      filePurposes?: { ... }
      entityTags?: { ... }
      addressSuggestionsFileUrl?: { ... }
      addressSuggestionsFileId?: { ... }
      addressSuggestionsCountryCode?: { ... }
      addressSuggestionsEnableAutoComplete?: { ... }
      addressSuggestionsSource?: { ... }
      addressSuggestionsEnableFreeText?: { ... }
  // ...
}
```

### `JourneyProductsResponse`

```ts
type JourneyProductsResponse = Array<{
  type?: string
  _schema?: string
  _title?: string
  name?: string
  _id?: string
  _org?: string
  code?: string
  description?: string
  feature?: unknown[]
  product_images?: unknown[]
  legal_footnote?: string
  product_downloads?: unknown[]
  price?: object
}>
```

### `PatchUpdateJourneyRequest`

Patch request to update a journey (journey id is required) Support for nested properties (e.g. steps[0].uischema.elements[0].products) is supported.


```ts
type PatchUpdateJourneyRequest = {
  journeyId: string // uuid
  __lastModifiedAt?: string
}
```

### `PartialContract`

```ts
type PartialContract = {
  exits?: Record<string, {
    label: string
  }>
  requiresLogin: boolean
  description?: string
  inputs?: Array<{
    id: string
    name: string
    expects: string
    hint?: string
    defaultValue?: string | Record<string, string>
  }>
}
```

### `PartialInput`

```ts
type PartialInput = {
  id: string
  name: string
  expects: string
  hint?: string
  defaultValue?: string | Record<string, string>
}
```

### `PartialOrigin`

```ts
type PartialOrigin = {
  instanceId: string
  partialId: string
  originalStepId: string
}
```

### `PartialProduced`

```ts
type PartialProduced = {
  stepIds: string[]
  logicIds: string[]
  datasourceIds: string[]
  contextParameterIds: string[]
  raisedRequiredParameterIds: string[]
}
```

### `PartialInstance`

```ts
type PartialInstance = {
  partialId: string
  afterStepId?: string
  version?: number
  exits?: Record<string, string>
  produced?: {
    stepIds: string[]
    logicIds: string[]
    datasourceIds: string[]
    contextParameterIds: string[]
    raisedRequiredParameterIds: string[]
  }
  exceptions?: Record<string, {
    controlName: string
    values: Record<string, unknown>
    bases?: Record<string, unknown>
  }>
  keptVersion?: {
    version: number
    liveVersion: number
    keptAt?: string // date-time
  }
  wires?: Record<string, {
    blockId: string
    stepId: string
    expects?: string
  }>
  values?: Record<string, string | Record<string, string>>
  brokenReferences?: Array<{
    code: "PARTIAL_BLOCK_REFERENCE_REMOVED" | "PARTIAL_BLOCK_REFERENCE_RENAMED"
    by: "id" | "name"
    key: string
    field?: string
    option?: string
    site: string
    stepId?: string
    sourceBlockId?: string
    logicId?: string
    blockId: string
    blockName?: string
    controlName?: string
  }>
}
```

### `PartialBlockException`

```ts
type PartialBlockException = {
  controlName: string
  values: Record<string, unknown>
  bases?: Record<string, unknown>
}
```

### `PartialUsages`

```ts
type PartialUsages = {
  usages: Array<{
    journeyId: string
    name: string
    instanceIds: string[]
    pinnedVersion?: number
    mixedVersions?: boolean
    canEdit?: boolean
    published?: {
      revisionId: { ... }
      publishedAt: { ... }
    }
    lastRollout?: {
      status: { ... }
      targetVersion: { ... }
      isRollback?: { ... }
      revisionId?: { ... }
      errorCode?: { ... }
      rolloutId: { ... }
      finishedAt: { ... }
    }
  }>
}
```

### `PartialVersionList`

```ts
type PartialVersionList = {
  versions: Array<{
    version: number
    revision_id: string
    published_at: string // date-time
    published_by?: string
  }>
}
```

### `PartialVersion`

```ts
type PartialVersion = {
  version: number
  journey: {
    journeyId?: string
    organizationId: string
    brandId?: string
    name: string
    steps: Array<{
      showStepName?: { ... }
      displayName?: { ... }
      title?: { ... }
      subTitle?: { ... }
      showStepSubtitle?: { ... }
      showStepper?: { ... }
      showStepperLabels?: { ... }
      stepperType?: { ... }
      hideNextButton?: { ... }
      guestVisible?: { ... }
      name: { ... }
      stepId?: { ... }
      schema: { ... }
      uischema: { ... }
      partialOrigin?: { ... }
      maxWidth?: { ... }
    }>
    partialContract?: {
      exits?: { ... }
      requiresLogin: { ... }
      description?: { ... }
      inputs?: { ... }
    }
    partials?: Record<string, {
      partialId: { ... }
      afterStepId?: { ... }
      version?: { ... }
      exits?: { ... }
      produced?: { ... }
      exceptions?: { ... }
      keptVersion?: { ... }
      wires?: { ... }
      values?: { ... }
      brokenReferences?: { ... }
    }>
    design?: {
      logoUrl?: { ... }
      theme?: { ... }
      designTokens?: { ... }
    }
    rules?: Array<{
      type: { ... }
      sourceType: { ... }
      source: { ... }
      target: { ... }
    }>
    logics?: Array<{
      autoGeneratedId?: { ... }
      conditions: { ... }
      actions: { ... }
    }>
    logicsV4?: Record<string, {
      id?: { ... }
      protected?: { ... }
      action?: { ... }
      triggeredOn?: { ... }
      conditions?: { ... }
      settings?: { ... }
    }>
    contextSchema?: Array<{
      id?: { ... }
      type: { ... }
      paramKey: { ... }
      isRequired?: { ... }
      shouldLoadEntity?: { ... }
      description?: { ... }
    }>
    journey_type?: string
    protected?: boolean
    protectedEditable?: string[]
    settings?: {
      embedOptions?: { ... }
      safeModeAutomation?: { ... }
      canary?: { ... }
      designId: { ... }
      templateId?: { ... }
      entityId?: { ... }
      mappingsAutomationId?: { ... }
      newMappings?: { ... }
      flowId?: { ... }
      targetedCustomer?: { ... }
      description?: { ... }
      organizationSettings?: { ... }
      publicToken?: { ... }
      runtimeEntities?: { ... }
      filePurposes?: { ... }
      entityTags?: { ... }
      addressSuggestionsFileUrl?: { ... }
      addressSuggestionsFileId?: { ... }
      addressSuggestionsCountryCode?: { ... }
      addressSuggestionsEnableAutoComplete?: { ... }
      addressSuggestionsSource?: { ... }
  // ...
}
```

### `StaleInstance`

```ts
type StaleInstance = {
  instanceId: string
  partialId: string
  draftVersion: number
  liveVersion: number
}
```

### `PublishRevisionConflict`

```ts
type PublishRevisionConflict = {
  message?: string
  details?: {
    error_code?: "PARTIAL_HAS_ERRORS" | "PARTIAL_VERSION_DIFFERS_FROM_LIVE" | "PARTIAL_VERSION_BEHIND_LIVE"
    partial_error_count?: number
    stale_instances?: Array<{
      instanceId: { ... }
      partialId: { ... }
      draftVersion: { ... }
      liveVersion: { ... }
    }>
  }
}
```

### `PartialWarnings`

```ts
type PartialWarnings = {
  partial_warnings?: Array<{
    severity: "error" | "warning" | "info"
    code: string
    message: string
    instanceId?: string
    partialId?: string
    stepId?: string
    blockId?: string
    sourceBlockId?: string
    logicId?: string
    paramKey?: string
    targetStepId?: string
    inputId?: string
    detail?: {
      kind?: { ... }
      inputId?: { ... }
      reason?: { ... }
      blockIds?: { ... }
      site?: { ... }
      missing?: { ... }
      newlyMissing?: { ... }
    }
  }>
}
```

### `JourneyFinding`

An advisory note on a saved journey. A finding never blocks or rejects the save; it tells the client what to do differently next time.


```ts
type JourneyFinding = {
  code: string
  severity: "warning"
  message: string
  blockId?: string
  blockName?: string
  blockType?: string
  stepId?: string
  stepName?: string
  datasourceId?: string
  datasourcePath?: string
  logicId?: string
  validationRuleId?: string
  replacedBy?: string[]
  hint?: string
}
```

### `JourneyFindings`

```ts
type JourneyFindings = {
  findings?: Array<{
    code: string
    severity: "warning"
    message: string
    blockId?: string
    blockName?: string
    blockType?: string
    stepId?: string
    stepName?: string
    datasourceId?: string
    datasourcePath?: string
    logicId?: string
    validationRuleId?: string
    replacedBy?: string[]
    hint?: string
  }>
}
```

### `PartialRollout`

```ts
type PartialRollout = {
  rollout: {
    rollout_id: string // uuid
    partial_id: string
    version?: number
    target_versions?: number[]
    created_by: string
    created_at: string // date-time
    status: "testing" | "tested" | "running" | "completed" | "completed_with_errors" | "cancelled"
    counts: Record<string, number>
    cancel_requested?: boolean
    retry_of?: string // uuid
    finished_at?: string // date-time
  }
  items: Array<{
    journey_id: string
    name: string
    pinned_version?: number
    target_version?: number
    is_rollback?: boolean
    can_edit: boolean
    status: "pending" | "testing" | "tested" | "applying" | "published" | "revision_saved" | "skipped" | "failed"
    level?: "ok" | "warn" | "err"
    findings?: Array<{
      severity: { ... }
      code: { ... }
      message: { ... }
      instanceId?: { ... }
      partialId?: { ... }
      stepId?: { ... }
      blockId?: { ... }
      sourceBlockId?: { ... }
      logicId?: { ... }
      paramKey?: { ... }
      targetStepId?: { ... }
      inputId?: { ... }
      detail?: { ... }
    }>
    tested_revision_id?: string
    skip_reason?: "up_to_date" | "no_permission" | "draft_in_progress" | "cancelled" | "not_selected"
    revision_id?: string
    error?: string
    error_code?: "PARTIALS_NOT_ENABLED" | "JOURNEY_NOT_FOUND" | "NOT_TESTED" | "JOURNEY_CHANGED" | "NOT_PUBLISHED" | "NOT_APPLIED" | "NOT_QUEUED" | "NOT_PROCESSED"
  }>
}
```

### `PartialRolloutItem`

```ts
type PartialRolloutItem = {
  journey_id: string
  name: string
  pinned_version?: number
  target_version?: number
  is_rollback?: boolean
  can_edit: boolean
  status: "pending" | "testing" | "tested" | "applying" | "published" | "revision_saved" | "skipped" | "failed"
  level?: "ok" | "warn" | "err"
  findings?: Array<{
    severity: "error" | "warning" | "info"
    code: string
    message: string
    instanceId?: string
    partialId?: string
    stepId?: string
    blockId?: string
    sourceBlockId?: string
    logicId?: string
    paramKey?: string
    targetStepId?: string
    inputId?: string
    detail?: {
      kind?: { ... }
      inputId?: { ... }
      reason?: { ... }
      blockIds?: { ... }
      site?: { ... }
      missing?: { ... }
      newlyMissing?: { ... }
    }
  }>
  tested_revision_id?: string
  skip_reason?: "up_to_date" | "no_permission" | "draft_in_progress" | "cancelled" | "not_selected"
  revision_id?: string
  error?: string
  error_code?: "PARTIALS_NOT_ENABLED" | "JOURNEY_NOT_FOUND" | "NOT_TESTED" | "JOURNEY_CHANGED" | "NOT_PUBLISHED" | "NOT_APPLIED" | "NOT_QUEUED" | "NOT_PROCESSED"
}
```

### `ExtractedPartialResult`

```ts
type ExtractedPartialResult = {
  partialId: string
  revisionId: string
  published: boolean
  version?: number
  issues: Array<{
    severity: "error" | "warning" | "info"
    code: string
    message: string
    instanceId?: string
    partialId?: string
    stepId?: string
    blockId?: string
    sourceBlockId?: string
    logicId?: string
    paramKey?: string
    targetStepId?: string
    inputId?: string
    detail?: {
      kind?: { ... }
      inputId?: { ... }
      reason?: { ... }
      blockIds?: { ... }
      site?: { ... }
      missing?: { ... }
      newlyMissing?: { ... }
    }
  }>
}
```

### `PartialIssue`

```ts
type PartialIssue = {
  severity: "error" | "warning" | "info"
  code: string
  message: string
  instanceId?: string
  partialId?: string
  stepId?: string
  blockId?: string
  sourceBlockId?: string
  logicId?: string
  paramKey?: string
  targetStepId?: string
  inputId?: string
  detail?: {
    kind?: string
    inputId?: string
    reason?: string
    blockIds?: string[]
    site?: string
    missing?: string[]
    newlyMissing?: string[]
  }
}
```

### `JourneyCreationRequest`

```ts
type JourneyCreationRequest = {
  journeyId?: string
  organizationId: string
  brandId?: string
  name: string
  steps: Array<{
    showStepName?: boolean
    displayName?: string | Record<string, string>
    title?: string | Record<string, string>
    subTitle?: string | Record<string, string>
    showStepSubtitle?: boolean
    showStepper?: boolean
    showStepperLabels?: boolean
    stepperType?: "numbers" | "progress bar"
    hideNextButton?: boolean
    guestVisible?: boolean
    name: string
    stepId?: string
    schema: unknown
    uischema: unknown
    partialOrigin?: {
      instanceId: { ... }
      partialId: { ... }
      originalStepId: { ... }
    }
    maxWidth?: "small" | "medium" | "large" | "extra large"
  }>
  partialContract?: {
    exits?: Record<string, {
      label: { ... }
    }>
    requiresLogin: boolean
    description?: string
    inputs?: Array<{
      id: { ... }
      name: { ... }
      expects: { ... }
      hint?: { ... }
      defaultValue?: { ... }
    }>
  }
  partials?: Record<string, {
    partialId: string
    afterStepId?: string
    version?: number
    exits?: Record<string, string>
    produced?: {
      stepIds: { ... }
      logicIds: { ... }
      datasourceIds: { ... }
      contextParameterIds: { ... }
      raisedRequiredParameterIds: { ... }
    }
    exceptions?: Record<string, {
      controlName: { ... }
      values: { ... }
      bases?: { ... }
    }>
    keptVersion?: {
      version: { ... }
      liveVersion: { ... }
      keptAt?: { ... }
    }
    wires?: Record<string, {
      blockId: { ... }
      stepId: { ... }
      expects?: { ... }
    }>
    values?: Record<string, string | Record<string, string>>
    brokenReferences?: Array<{
      code: { ... }
      by: { ... }
      key: { ... }
      field?: { ... }
      option?: { ... }
      site: { ... }
      stepId?: { ... }
      sourceBlockId?: { ... }
      logicId?: { ... }
      blockId: { ... }
      blockName?: { ... }
      controlName?: { ... }
    }>
  }>
  design?: {
    logoUrl?: string
    theme?: Record<string, unknown>
    designTokens?: object
  }
  rules?: Array<{
    type: "inject" | "injectWithKey"
    sourceType: "journey" | "step" | "block"
    source: string
    target: string
  }>
  logics?: Array<{
    autoGeneratedId?: string
    conditions: string[]
    actions: string[]
  }>
  // ...
}
```

### `JourneyCreationRequestV2`

```ts
type JourneyCreationRequestV2 = {
  journeyId?: string
  brandId?: string
  name: string
  steps: Array<{
    showStepName?: boolean
    displayName?: string | Record<string, string>
    title?: string | Record<string, string>
    subTitle?: string | Record<string, string>
    showStepSubtitle?: boolean
    showStepper?: boolean
    showStepperLabels?: boolean
    stepperType?: "numbers" | "progress bar"
    hideNextButton?: boolean
    guestVisible?: boolean
    name: string
    stepId?: string
    schema: unknown
    uischema: unknown
    partialOrigin?: {
      instanceId: { ... }
      partialId: { ... }
      originalStepId: { ... }
    }
    maxWidth?: "small" | "medium" | "large" | "extra large"
  }>
  partialContract?: {
    exits?: Record<string, {
      label: { ... }
    }>
    requiresLogin: boolean
    description?: string
    inputs?: Array<{
      id: { ... }
      name: { ... }
      expects: { ... }
      hint?: { ... }
      defaultValue?: { ... }
    }>
  }
  partials?: Record<string, {
    partialId: string
    afterStepId?: string
    version?: number
    exits?: Record<string, string>
    produced?: {
      stepIds: { ... }
      logicIds: { ... }
      datasourceIds: { ... }
      contextParameterIds: { ... }
      raisedRequiredParameterIds: { ... }
    }
    exceptions?: Record<string, {
      controlName: { ... }
      values: { ... }
      bases?: { ... }
    }>
    keptVersion?: {
      version: { ... }
      liveVersion: { ... }
      keptAt?: { ... }
    }
    wires?: Record<string, {
      blockId: { ... }
      stepId: { ... }
      expects?: { ... }
    }>
    values?: Record<string, string | Record<string, string>>
    brokenReferences?: Array<{
      code: { ... }
      by: { ... }
      key: { ... }
      field?: { ... }
      option?: { ... }
      site: { ... }
      stepId?: { ... }
      sourceBlockId?: { ... }
      logicId?: { ... }
      blockId: { ... }
      blockName?: { ... }
      controlName?: { ... }
    }>
  }>
  design?: {
    logoUrl?: string
    theme?: Record<string, unknown>
    designTokens?: object
  }
  rules?: Array<{
    type: "inject" | "injectWithKey"
    sourceType: "journey" | "step" | "block"
    source: string
    target: string
  }>
  logics?: Array<{
    autoGeneratedId?: string
    conditions: string[]
    actions: string[]
  }>
  logicsV4?: Record<string, {
  // ...
}
```

### `SearchJourneysQueryRequest`

```ts
type SearchJourneysQueryRequest = {
  q?: string
  from?: number
  size?: number
  sort?: string
}
```

### `SearchJourneysResponse`

```ts
type SearchJourneysResponse = {
  hits?: number
  results?: Array<{
    _id?: string // uuid
    _schema?: string
    _title?: string
    _org?: string
    _created_at?: string // date-time
    _updated_at?: string // date-time
    _tags?: string[]
    _manifest?: string // uuid[]
    journey_name?: string
    journey_id?: string // uuid
    journey_type?: string
    design?: string
    created_by?: Array<{
      id?: { ... }
    }>
    journey_version?: "Flex"
  }>
}
```

### `Journey`

```ts
type Journey = {
  journeyId?: string
  organizationId: string
  brandId?: string
  name: string
  steps: Array<{
    showStepName?: boolean
    displayName?: string | Record<string, string>
    title?: string | Record<string, string>
    subTitle?: string | Record<string, string>
    showStepSubtitle?: boolean
    showStepper?: boolean
    showStepperLabels?: boolean
    stepperType?: "numbers" | "progress bar"
    hideNextButton?: boolean
    guestVisible?: boolean
    name: string
    stepId?: string
    schema: unknown
    uischema: unknown
    partialOrigin?: {
      instanceId: { ... }
      partialId: { ... }
      originalStepId: { ... }
    }
    maxWidth?: "small" | "medium" | "large" | "extra large"
  }>
  partialContract?: {
    exits?: Record<string, {
      label: { ... }
    }>
    requiresLogin: boolean
    description?: string
    inputs?: Array<{
      id: { ... }
      name: { ... }
      expects: { ... }
      hint?: { ... }
      defaultValue?: { ... }
    }>
  }
  partials?: Record<string, {
    partialId: string
    afterStepId?: string
    version?: number
    exits?: Record<string, string>
    produced?: {
      stepIds: { ... }
      logicIds: { ... }
      datasourceIds: { ... }
      contextParameterIds: { ... }
      raisedRequiredParameterIds: { ... }
    }
    exceptions?: Record<string, {
      controlName: { ... }
      values: { ... }
      bases?: { ... }
    }>
    keptVersion?: {
      version: { ... }
      liveVersion: { ... }
      keptAt?: { ... }
    }
    wires?: Record<string, {
      blockId: { ... }
      stepId: { ... }
      expects?: { ... }
    }>
    values?: Record<string, string | Record<string, string>>
    brokenReferences?: Array<{
      code: { ... }
      by: { ... }
      key: { ... }
      field?: { ... }
      option?: { ... }
      site: { ... }
      stepId?: { ... }
      sourceBlockId?: { ... }
      logicId?: { ... }
      blockId: { ... }
      blockName?: { ... }
      controlName?: { ... }
    }>
  }>
  design?: {
    logoUrl?: string
    theme?: Record<string, unknown>
    designTokens?: object
  }
  rules?: Array<{
    type: "inject" | "injectWithKey"
    sourceType: "journey" | "step" | "block"
    source: string
    target: string
  }>
  logics?: Array<{
    autoGeneratedId?: string
    conditions: string[]
    actions: string[]
  }>
  // ...
}
```

### `JourneyServedRevision`

Which revision the runtime read served: the requested one, or the published version when no revision was requested. Absent while the journey has not adopted versioning and on legacy `version` reads.


```ts
type JourneyServedRevision = {
  revision_id?: string
}
```

### `JourneyActivationGuarantee`

Journeys read from the API always carry an explicit `settings.isActive`. The flag remains optional in request bodies.


```ts
type JourneyActivationGuarantee = {
  settings: {
    isActive: boolean
  }
}
```

### `JourneyFeatureFlags`

```ts
type JourneyFeatureFlags = {
  featureFlags?: Record<string, unknown>
}
```

### `JourneyAuditInfo`

```ts
type JourneyAuditInfo = {
  createdAt: string
  lastModifiedAt: string
  deletedAt?: string
  version: number
  revisions: number
}
```

### `JourneyRevisionRequest`

The complete journey configuration a revision is created from, same shape as the `PUT` body. Server-managed attributes of the journey record (`revisions`, `version`, publish metadata) are ignored.


```ts
type JourneyRevisionRequest = {
  journeyId?: string
  organizationId: string
  brandId?: string
  name: string
  steps: Array<{
    showStepName?: boolean
    displayName?: string | Record<string, string>
    title?: string | Record<string, string>
    subTitle?: string | Record<string, string>
    showStepSubtitle?: boolean
    showStepper?: boolean
    showStepperLabels?: boolean
    stepperType?: "numbers" | "progress bar"
    hideNextButton?: boolean
    guestVisible?: boolean
    name: string
    stepId?: string
    schema: unknown
    uischema: unknown
    partialOrigin?: {
      instanceId: { ... }
      partialId: { ... }
      originalStepId: { ... }
    }
    maxWidth?: "small" | "medium" | "large" | "extra large"
  }>
  partialContract?: {
    exits?: Record<string, {
      label: { ... }
    }>
    requiresLogin: boolean
    description?: string
    inputs?: Array<{
      id: { ... }
      name: { ... }
      expects: { ... }
      hint?: { ... }
      defaultValue?: { ... }
    }>
  }
  partials?: Record<string, {
    partialId: string
    afterStepId?: string
    version?: number
    exits?: Record<string, string>
    produced?: {
      stepIds: { ... }
      logicIds: { ... }
      datasourceIds: { ... }
      contextParameterIds: { ... }
      raisedRequiredParameterIds: { ... }
    }
    exceptions?: Record<string, {
      controlName: { ... }
      values: { ... }
      bases?: { ... }
    }>
    keptVersion?: {
      version: { ... }
      liveVersion: { ... }
      keptAt?: { ... }
    }
    wires?: Record<string, {
      blockId: { ... }
      stepId: { ... }
      expects?: { ... }
    }>
    values?: Record<string, string | Record<string, string>>
    brokenReferences?: Array<{
      code: { ... }
      by: { ... }
      key: { ... }
      field?: { ... }
      option?: { ... }
      site: { ... }
      stepId?: { ... }
      sourceBlockId?: { ... }
      logicId?: { ... }
      blockId: { ... }
      blockName?: { ... }
      controlName?: { ... }
    }>
  }>
  design?: {
    logoUrl?: string
    theme?: Record<string, unknown>
    designTokens?: object
  }
  rules?: Array<{
    type: "inject" | "injectWithKey"
    sourceType: "journey" | "step" | "block"
    source: string
    target: string
  }>
  logics?: Array<{
    autoGeneratedId?: string
    conditions: string[]
    actions: string[]
  }>
  // ...
}
```

### `PublishRevisionRequest`

```ts
type PublishRevisionRequest = {
  revision_id: string
  name?: string
  description?: string
}
```

### `RevisionMetadataUpdate`

```ts
type RevisionMetadataUpdate = {
  name?: string
  description?: string
}
```

### `JourneyRevisionSummary`

```ts
type JourneyRevisionSummary = {
  revision_id: string
  created_at: string // date-time
  created_by?: string
  name?: string
  description?: string
  published_at?: string // date-time
  is_published: boolean
  metadata_updated_at?: string // date-time
  metadata_updated_by?: string
  mapping_config_version?: number
  base_published_revision_id?: string
  partial_error_count?: number
  partial_warnings?: Array<{
    severity: "error" | "warning" | "info"
    code: string
    message: string
    instanceId?: string
    partialId?: string
    stepId?: string
    blockId?: string
    sourceBlockId?: string
    logicId?: string
    paramKey?: string
    targetStepId?: string
    inputId?: string
    detail?: {
      kind?: { ... }
      inputId?: { ... }
      reason?: { ... }
      blockIds?: { ... }
      site?: { ... }
      missing?: { ... }
      newlyMissing?: { ... }
    }
  }>
}
```

### `JourneyRevisionList`

```ts
type JourneyRevisionList = {
  results: Array<{
    revision_id: string
    created_at: string // date-time
    created_by?: string
    name?: string
    description?: string
    published_at?: string // date-time
    is_published: boolean
    metadata_updated_at?: string // date-time
    metadata_updated_by?: string
    mapping_config_version?: number
    base_published_revision_id?: string
    partial_error_count?: number
    partial_warnings?: Array<{
      severity: { ... }
      code: { ... }
      message: { ... }
      instanceId?: { ... }
      partialId?: { ... }
      stepId?: { ... }
      blockId?: { ... }
      sourceBlockId?: { ... }
      logicId?: { ... }
      paramKey?: { ... }
      targetStepId?: { ... }
      inputId?: { ... }
      detail?: { ... }
    }>
  }>
  next_cursor?: string
}
```

### `JourneyRevision`

```ts
type JourneyRevision = {
  revision_id: string
  created_at: string // date-time
  created_by?: string
  name?: string
  description?: string
  published_at?: string // date-time
  is_published: boolean
  metadata_updated_at?: string // date-time
  metadata_updated_by?: string
  mapping_config_version?: number
  base_published_revision_id?: string
  partial_error_count?: number
  partial_warnings?: Array<{
    severity: "error" | "warning" | "info"
    code: string
    message: string
    instanceId?: string
    partialId?: string
    stepId?: string
    blockId?: string
    sourceBlockId?: string
    logicId?: string
    paramKey?: string
    targetStepId?: string
    inputId?: string
    detail?: {
      kind?: { ... }
      inputId?: { ... }
      reason?: { ... }
      blockIds?: { ... }
      site?: { ... }
      missing?: { ... }
      newlyMissing?: { ... }
    }
  }>
  configuration: {
    journeyId?: string
    organizationId: string
    brandId?: string
    name: string
    steps: Array<{
      showStepName?: { ... }
      displayName?: { ... }
      title?: { ... }
      subTitle?: { ... }
      showStepSubtitle?: { ... }
      showStepper?: { ... }
      showStepperLabels?: { ... }
      stepperType?: { ... }
      hideNextButton?: { ... }
      guestVisible?: { ... }
      name: { ... }
      stepId?: { ... }
      schema: { ... }
      uischema: { ... }
      partialOrigin?: { ... }
      maxWidth?: { ... }
    }>
    partialContract?: {
      exits?: { ... }
      requiresLogin: { ... }
      description?: { ... }
      inputs?: { ... }
    }
    partials?: Record<string, {
      partialId: { ... }
      afterStepId?: { ... }
      version?: { ... }
      exits?: { ... }
      produced?: { ... }
      exceptions?: { ... }
      keptVersion?: { ... }
      wires?: { ... }
      values?: { ... }
      brokenReferences?: { ... }
    }>
    design?: {
      logoUrl?: { ... }
      theme?: { ... }
      designTokens?: { ... }
    }
    rules?: Array<{
      type: { ... }
      sourceType: { ... }
      source: { ... }
      target: { ... }
    }>
    logics?: Array<{
      autoGeneratedId?: { ... }
      conditions: { ... }
      actions: { ... }
    }>
    logicsV4?: Record<string, {
      id?: { ... }
      protected?: { ... }
      action?: { ... }
      triggeredOn?: { ... }
      conditions?: { ... }
      settings?: { ... }
  // ...
}
```

### `JourneyRevisionConflict`

```ts
type JourneyRevisionConflict = {
  message: string
  latest_revision: {
    revision_id: string
    created_at: string // date-time
    created_by?: string
    name?: string
    description?: string
    published_at?: string // date-time
    is_published: boolean
    metadata_updated_at?: string // date-time
    metadata_updated_by?: string
    mapping_config_version?: number
    base_published_revision_id?: string
    partial_error_count?: number
    partial_warnings?: Array<{
      severity: { ... }
      code: { ... }
      message: { ... }
      instanceId?: { ... }
      partialId?: { ... }
      stepId?: { ... }
      blockId?: { ... }
      sourceBlockId?: { ... }
      logicId?: { ... }
      paramKey?: { ... }
      targetStepId?: { ... }
      inputId?: { ... }
      detail?: { ... }
    }>
  }
}
```

### `JourneyPublishState`

```ts
type JourneyPublishState = {
  journey_id: string // uuid
  published_revision_id: string
  latest_revision_id?: string
  published_at?: string // date-time
  published_by?: string
}
```

### `PublishResult`

```ts
type PublishResult = {
  revision_id: string
  name: string
  published_at: string // date-time
  published_by?: string
  post_publish_warnings: string[]
}
```

### `JourneyDryRunResult`

What a save would report, from a dry run (`dryRun=true`). Nothing was written. Where the id rules or the context parameter rules answer a save with `400`, the dry run answers `200` and lists that `400` in `rejections`. Permissions (`403`), an update of a journey that is not stored (`404`) and partia

```ts
type JourneyDryRunResult = {
  dryRun: true
  journeyId?: string
  valid: boolean
  rejections: Array<{
    message: string
    details?: {
      errors?: { ... }
      logicsV4?: { ... }
    }
  }>
  errors: Array<{
    pattern: string
    message: string
    count?: number
    introduced: boolean
  }>
  findings: Array<{
    code: string
    severity: "warning"
    message: string
    blockId?: string
    blockName?: string
    blockType?: string
    stepId?: string
    stepName?: string
    datasourceId?: string
    datasourcePath?: string
    logicId?: string
    validationRuleId?: string
    replacedBy?: string[]
    hint?: string
  }>
  partial_warnings?: Array<{
    severity: "error" | "warning" | "info"
    code: string
    message: string
    instanceId?: string
    partialId?: string
    stepId?: string
    blockId?: string
    sourceBlockId?: string
    logicId?: string
    paramKey?: string
    targetStepId?: string
    inputId?: string
    detail?: {
      kind?: { ... }
      inputId?: { ... }
      reason?: { ... }
      blockIds?: { ... }
      site?: { ... }
      missing?: { ... }
      newlyMissing?: { ... }
    }
  }>
}
```

### `JourneyValidationResponse`

```ts
type JourneyValidationResponse = {
  valid: boolean
  errors: Array<{
    type?: string
    severity?: "critical" | "high" | "medium" | "low"
    message?: string
    affectedStepIds?: string[]
    count?: number
    autoFix?: {
      feasible?: { ... }
      confidence?: { ... }
      reason?: { ... }
      details?: { ... }
    }
  }>
  warnings?: Array<{
    type?: string
    message?: string
  }>
}
```

### `JourneyValidationError`

```ts
type JourneyValidationError = {
  error: string
  message: string
  details: Array<{
    pattern?: string
    severity?: "critical" | "high" | "medium" | "low"
    message?: string
    count?: number
  }>
}
```

### `S3Reference`

```ts
type S3Reference = {
  bucket: string
  key: string
}
```

### `TemplateSettings`

Template Settings for document generation

```ts
type TemplateSettings = {
  custom_margins?: {
    top?: number
    bottom?: number
  }
  suggested_margins?: {
    top?: number
    bottom?: number
  }
  display_margin_guidelines?: boolean
  enable_data_table_margin_autofix?: boolean
  template_with_datatable?: boolean
  enabled_template_settings_persistence?: boolean
  misconfigured_margins?: boolean
  file_entity_id?: string // uuid
}
```

### `GenerateDocumentResponse`

```ts
type GenerateDocumentResponse = {
  job_id?: string // uuid
  job_status?: "STARTED" | "PROCESSING" | "SUCCESS" | "FAILED"
  message?: string
  pdf_output?: {
    preview_url?: string
    output_document?: {
      filename?: { ... }
      s3ref?: { ... }
    }
  }
  docx_output?: {
    preview_url?: string
    output_document?: {
      filename?: { ... }
      s3ref?: { ... }
    }
  }
  variable_payload?: {
    additionalProperties?: string
  }
  template_settings?: {
    custom_margins?: {
      top?: { ... }
      bottom?: { ... }
    }
    suggested_margins?: {
      top?: { ... }
      bottom?: { ... }
    }
    display_margin_guidelines?: boolean
    enable_data_table_margin_autofix?: boolean
    template_with_datatable?: boolean
    enabled_template_settings_persistence?: boolean
    misconfigured_margins?: boolean
    file_entity_id?: string // uuid
  }
}
```

### `GenerateDocumentRequest`

```ts
type GenerateDocumentRequest = {
  file_id: string
  context_data: {
    additionalProperties?: string
  }
  context_entity_id?: string // uuid
  language?: string
}
```

### `GetSettingsForJourney`

```ts
type GetSettingsForJourney = {
  organizationId?: string
  canary?: boolean
  thirdPartyCookies?: boolean
  offline?: boolean
}
```

### `ButtonOption`

A single button option data

```ts
type ButtonOption = {
  value?: string
  label?: string
}
```

### `ValidationRuleRef`

References to validation rules organized by blocks and fields.
Maps block IDs to either one or more ordered rule IDs (for block-level rules)
or rule references (for field-level rules).


```ts
type ValidationRuleRef = Record<string, string | string[] | Record<string, string | string[]>>
```

### `RuleRef`

Field-level rule references within a block.
Maps field names to one or more ordered rule IDs.


```ts
type RuleRef = Record<string, string | string[]>
```

### `JourneyV4`

A journey in config v4. Everything outside `config` is owned by journey-api and read-only; `config` is what a person configures, and the only part a write carries.


```ts
type JourneyV4 = {
  id: string // uuid
  organization_id: string
  entity_id?: string
  created_at: string // date-time
  created_by?: string
  updated_at: string // date-time
  updated_by?: string
  revision_id?: string
  published_revision_id?: string
  latest_revision_id?: string
  is_active: boolean
  access_mode: "public" | "private"
  public_token?: string
  tags: string[]
  config: {
    __schemaVersion: "v4"
    type: "regular" | "launcher" | "post-qualification"
    status: "published" | "draft"
    name: string
    protected?: boolean
    protectedEditable?: string[]
    settings: {
      language: { ... }
    }
    firstStepId?: string
    steps?: Record<string, {
      id: { ... }
      name: { ... }
      orderIndex: { ... }
      settings: { ... }
      layout: { ... }
    }>
    blocks?: Record<string, {
      id: { ... }
      stepId: { ... }
      type: { ... }
      name: { ... }
      orderIndex: { ... }
      parent?: { ... }
      settings?: { ... }
    }>
    logics?: Record<string, {
      id: { ... }
      action: { ... }
      orderIndex?: { ... }
    }>
    contextParameters?: Record<string, {
      id: { ... }
      type: { ... }
      paramKey: { ... }
    }>
    journeys?: Record<string, {
      journeyId: { ... }
      orderIndex: { ... }
    }>
    datasources?: Record<string, unknown>[]
  }
}
```

### `PublicJourneyV4`

```ts
type PublicJourneyV4 = {
  id: string // uuid
  organization_id: string
  entity_id?: string
  created_at: string // date-time
  created_by?: string
  updated_at: string // date-time
  updated_by?: string
  revision_id?: string
  published_revision_id?: string
  latest_revision_id?: string
  is_active: boolean
  access_mode: "public" | "private"
  public_token?: string
  tags: string[]
  config: {
    __schemaVersion: "v4"
    type: "regular" | "launcher" | "post-qualification"
    status: "published" | "draft"
    name: string
    protected?: boolean
    protectedEditable?: string[]
    settings: {
      language: { ... }
    }
    firstStepId?: string
    steps?: Record<string, {
      id: { ... }
      name: { ... }
      orderIndex: { ... }
      settings: { ... }
      layout: { ... }
    }>
    blocks?: Record<string, {
      id: { ... }
      stepId: { ... }
      type: { ... }
      name: { ... }
      orderIndex: { ... }
      parent?: { ... }
      settings?: { ... }
    }>
    logics?: Record<string, {
      id: { ... }
      action: { ... }
      orderIndex?: { ... }
    }>
    contextParameters?: Record<string, {
      id: { ... }
      type: { ... }
      paramKey: { ... }
    }>
    journeys?: Record<string, {
      journeyId: { ... }
      orderIndex: { ... }
    }>
    datasources?: Record<string, unknown>[]
  }
  feature_flags: Record<string, boolean>
}
```

### `JourneyConfigV4`

Config v4 as it is stored: steps, blocks, logics and context parameters keyed by their ids, and the settings a person configures. Property names inside are camelCase, as in the builder and the journey app. The settings of each block type are not described here.


```ts
type JourneyConfigV4 = {
  __schemaVersion: "v4"
  type: "regular" | "launcher" | "post-qualification"
  status: "published" | "draft"
  name: string
  protected?: boolean
  protectedEditable?: string[]
  settings: {
    language: string
  }
  firstStepId?: string
  steps?: Record<string, {
    id: string
    name: string
    orderIndex: number
    settings: Record<string, unknown>
    layout: {
      type: { ... }
      content: { ... }
      header?: { ... }
      sidebar?: { ... }
      footer?: { ... }
    }
  }>
  blocks?: Record<string, {
    id: string
    stepId: string
    type: string
    name: string
    orderIndex: number
    parent?: string
    settings?: Record<string, unknown>
  }>
  logics?: Record<string, {
    id: string
    action: string
    orderIndex?: number
  }>
  contextParameters?: Record<string, {
    id: string
    type: string
    paramKey: string
  }>
  journeys?: Record<string, {
    journeyId: string
    orderIndex: number
  }>
  datasources?: Record<string, unknown>[]
}
```

### `JourneyStepV4`

```ts
type JourneyStepV4 = {
  id: string
  name: string
  orderIndex: number
  settings: Record<string, unknown>
  layout: {
    type: string
    content: {
      children: { ... }
    }
    header?: {
      children: { ... }
    }
    sidebar?: {
      children: { ... }
    }
    footer?: {
      children: { ... }
    }
  }
}
```

### `JourneyLayoutZoneV4`

```ts
type JourneyLayoutZoneV4 = {
  children: string[]
}
```

### `JourneyBlockV4`

```ts
type JourneyBlockV4 = {
  id: string
  stepId: string
  type: string
  name: string
  orderIndex: number
  parent?: string
  settings?: Record<string, unknown>
}
```

### `JourneyLogicV4`

```ts
type JourneyLogicV4 = {
  id: string
  action: string
  orderIndex?: number
}
```

### `JourneyContextParameterV4`

```ts
type JourneyContextParameterV4 = {
  id: string
  type: string
  paramKey: string
}
```

### `JourneyV4CreateRequest`

```ts
type JourneyV4CreateRequest = {
  config: {
    __schemaVersion: "v4"
    type: "regular" | "launcher" | "post-qualification"
    status: "published" | "draft"
    name: string
    protected?: boolean
    protectedEditable?: string[]
    settings: {
      language: { ... }
    }
    firstStepId?: string
    steps?: Record<string, {
      id: { ... }
      name: { ... }
      orderIndex: { ... }
      settings: { ... }
      layout: { ... }
    }>
    blocks?: Record<string, {
      id: { ... }
      stepId: { ... }
      type: { ... }
      name: { ... }
      orderIndex: { ... }
      parent?: { ... }
      settings?: { ... }
    }>
    logics?: Record<string, {
      id: { ... }
      action: { ... }
      orderIndex?: { ... }
    }>
    contextParameters?: Record<string, {
      id: { ... }
      type: { ... }
      paramKey: { ... }
    }>
    journeys?: Record<string, {
      journeyId: { ... }
      orderIndex: { ... }
    }>
    datasources?: Record<string, unknown>[]
  }
  options?: {
    create_automation?: boolean
    use_default_design?: boolean
  }
}
```

### `JourneyV4ReplaceRequest`

```ts
type JourneyV4ReplaceRequest = {
  config: {
    __schemaVersion: "v4"
    type: "regular" | "launcher" | "post-qualification"
    status: "published" | "draft"
    name: string
    protected?: boolean
    protectedEditable?: string[]
    settings: {
      language: { ... }
    }
    firstStepId?: string
    steps?: Record<string, {
      id: { ... }
      name: { ... }
      orderIndex: { ... }
      settings: { ... }
      layout: { ... }
    }>
    blocks?: Record<string, {
      id: { ... }
      stepId: { ... }
      type: { ... }
      name: { ... }
      orderIndex: { ... }
      parent?: { ... }
      settings?: { ... }
    }>
    logics?: Record<string, {
      id: { ... }
      action: { ... }
      orderIndex?: { ... }
    }>
    contextParameters?: Record<string, {
      id: { ... }
      type: { ... }
      paramKey: { ... }
    }>
    journeys?: Record<string, {
      journeyId: { ... }
      orderIndex: { ... }
    }>
    datasources?: Record<string, unknown>[]
  }
  parent_revision_id?: string
}
```

### `ErrorV4`

```ts
type ErrorV4 = {
  status: number
  error: string | Record<string, unknown>[]
}
```
