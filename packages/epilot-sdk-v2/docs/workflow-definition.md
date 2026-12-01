# Workflows Definitions

- **Base URL:** `https://workflows-definition.sls.epilot.io`
- **Full API Docs:** [https://docs.epilot.io/api/workflow-definition](https://docs.epilot.io/api/workflow-definition)

## Usage

```ts
import { epilot } from '@epilot/sdk'

epilot.authorize(() => '<token>')
const { data } = await epilot.workflowDefinition.getMaxAllowedLimit(...)
```

### Tree-shakeable import

```ts
import { getClient, authorize } from '@epilot/sdk/workflow-definition'

const workflowDefinitionClient = getClient()
authorize(workflowDefinitionClient, () => '<token>')
const { data } = await workflowDefinitionClient.getMaxAllowedLimit(...)
```

## Operations

**Workflows**
- [`getMaxAllowedLimit`](#getmaxallowedlimit)
- [`getDefinitions`](#getdefinitions)
- [`createDefinition`](#createdefinition)
- [`getDefinition`](#getdefinition)
- [`updateDefinition`](#updatedefinition)
- [`deleteDefinition`](#deletedefinition)
- [`getWorkflowClosingReasons`](#getworkflowclosingreasons)
- [`setWorkflowClosingReasons`](#setworkflowclosingreasons)

**Flows V2**
- [`listFlowTemplates`](#listflowtemplates)
- [`createFlowTemplate`](#createflowtemplate)
- [`validateFlowTemplate`](#validateflowtemplate)
- [`searchFlowTemplates`](#searchflowtemplates)
- [`getFlowTemplate`](#getflowtemplate)
- [`updateFlowTemplate`](#updateflowtemplate)
- [`deleteFlowTemplate`](#deleteflowtemplate)
- [`createFlowRevision`](#createflowrevision)
- [`listFlowRevisions`](#listflowrevisions)
- [`getFlowRevision`](#getflowrevision)
- [`publishFlowRevision`](#publishflowrevision)
- [`getFlowScheduledRunsSummary`](#getflowscheduledrunssummary)
- [`duplicateFlowTemplate`](#duplicateflowtemplate)

**Closing Reason**
- [`getAllClosingReasons`](#getallclosingreasons)
- [`createClosingReason`](#createclosingreason)
- [`getClosingReason`](#getclosingreason)
- [`updateClosingReason`](#updateclosingreason)
- [`deleteClosingReason`](#deleteclosingreason)
- [`changeReasonStatus`](#changereasonstatus)
- [`getAllClosingReasonCategories`](#getallclosingreasoncategories)
- [`createClosingReasonCategory`](#createclosingreasoncategory)
- [`getClosingReasonCategory`](#getclosingreasoncategory)
- [`updateClosingReasonCategory`](#updateclosingreasoncategory)
- [`deleteClosingReasonCategory`](#deleteclosingreasoncategory)

**Schemas**
- [`FlowTemplateBase`](#flowtemplatebase)
- [`FlowDisableDetails`](#flowdisabledetails)
- [`FlowLimitWarning`](#flowlimitwarning)
- [`FlowStructuralWarning`](#flowstructuralwarning)
- [`FlowValidationResult`](#flowvalidationresult)
- [`FlowValidationIssue`](#flowvalidationissue)
- [`FlowValidationChange`](#flowvalidationchange)
- [`FlowTemplate`](#flowtemplate)
- [`FlowRevisionMetadata`](#flowrevisionmetadata)
- [`FlowRevision`](#flowrevision)
- [`FlowRevisionList`](#flowrevisionlist)
- [`CreateFlowRevisionReq`](#createflowrevisionreq)
- [`PublishSavedRevisionReq`](#publishsavedrevisionreq)
- [`PublishFlowRevisionReq`](#publishflowrevisionreq)
- [`Version`](#version)
- [`Trigger`](#trigger)
- [`ManualTrigger`](#manualtrigger)
- [`AutomationTrigger`](#automationtrigger)
- [`ScheduleTrigger`](#scheduletrigger)
- [`ScheduledRunsSummary`](#scheduledrunssummary)
- [`TriggerSchedule`](#triggerschedule)
- [`TriggerScheduleOffset`](#triggerscheduleoffset)
- [`JourneyAutomationTrigger`](#journeyautomationtrigger)
- [`JourneySubmissionTrigger`](#journeysubmissiontrigger)
- [`CreateFlowTemplate`](#createflowtemplate)
- [`SearchFlowTemplates`](#searchflowtemplates)
- [`FlowTemplatesList`](#flowtemplateslist)
- [`FlowTemplateId`](#flowtemplateid)
- [`Task`](#task)
- [`ManualTask`](#manualtask)
- [`AutomationTask`](#automationtask)
- [`AutomationFailurePolicy`](#automationfailurepolicy)
- [`AutomationConfig`](#automationconfig)
- [`EmailReviewConfig`](#emailreviewconfig)
- [`LegacyAutomationDefinition`](#legacyautomationdefinition)
- [`AutomationInputContext`](#automationinputcontext)
- [`AutomationInputExtraContextRef`](#automationinputextracontextref)
- [`AutomationInputExtraTaskRef`](#automationinputextrataskref)
- [`AutomationInputExtraLinkedEntityRef`](#automationinputextralinkedentityref)
- [`FlowContextSettings`](#flowcontextsettings)
- [`MainContextSetting`](#maincontextsetting)
- [`FlowDisplayRule`](#flowdisplayrule)
- [`FlowRuleAnchor`](#flowruleanchor)
- [`MainContextAnchor`](#maincontextanchor)
- [`RuleAnchor`](#ruleanchor)
- [`AutomationOutputContext`](#automationoutputcontext)
- [`AiAgentTask`](#aiagenttask)
- [`AgentConfig`](#agentconfig)
- [`TriggerMode`](#triggermode)
- [`ActionSchedule`](#actionschedule)
- [`ImmediateSchedule`](#immediateschedule)
- [`DelayedSchedule`](#delayedschedule)
- [`RelativeSchedule`](#relativeschedule)
- [`DecisionTask`](#decisiontask)
- [`LoopDefinition`](#loopdefinition)
- [`TaskAudience`](#taskaudience)
- [`TaskBase`](#taskbase)
- [`Phase`](#phase)
- [`Stage`](#stage)
- [`AssigneeSync`](#assigneesync)
- [`AssigneeFilterCondition`](#assigneefiltercondition)
- [`AssigneeFilter`](#assigneefilter)
- [`VariableAssignment`](#variableassignment)
- [`TaskType`](#tasktype)
- [`Edge`](#edge)
- [`Condition`](#condition)
- [`Statement`](#statement)
- [`EvaluationSource`](#evaluationsource)
- [`Operator`](#operator)
- [`DueDateConfig`](#duedateconfig)
- [`StartDateConfig`](#startdateconfig)
- [`OnHoldConfig`](#onholdconfig)
- [`OnHoldResumeAfter`](#onholdresumeafter)
- [`OnHoldFieldMode`](#onholdfieldmode)
- [`OnHoldReasonOption`](#onholdreasonoption)
- [`TimeUnit`](#timeunit)
- [`EnableRequirement`](#enablerequirement)
- [`Subtask`](#subtask)
- [`WorkflowDefinition`](#workflowdefinition)
- [`Step`](#step)
- [`Section`](#section)
- [`TriggerType`](#triggertype)
- [`ItemType`](#itemtype)
- [`StepType`](#steptype)
- [`StepJourney`](#stepjourney)
- [`AiPrefillConfig`](#aiprefillconfig)
- [`AiPrefillExtractionField`](#aiprefillextractionfield)
- [`AiPrefillMapping`](#aiprefillmapping)
- [`JourneyContextParameter`](#journeycontextparameter)
- [`ECPDetails`](#ecpdetails)
- [`PartnerDetails`](#partnerdetails)
- [`StepDescription`](#stepdescription)
- [`MaxAllowedLimit`](#maxallowedlimit)
- [`DefinitionNotFoundResp`](#definitionnotfoundresp)
- [`ClosingReasonNotFoundResp`](#closingreasonnotfoundresp)
- [`ChangeReasonStatusReq`](#changereasonstatusreq)
- [`ClosingReasons`](#closingreasons)
- [`ClosingReason`](#closingreason)
- [`ClosingReasonCategoryRef`](#closingreasoncategoryref)
- [`ClosingReasonCategories`](#closingreasoncategories)
- [`ClosingReasonCategory`](#closingreasoncategory)
- [`ClosingReasonCategoryPayload`](#closingreasoncategorypayload)
- [`ClosingReasonCategoryNotFoundResp`](#closingreasoncategorynotfoundresp)
- [`ClosingReasonsStatus`](#closingreasonsstatus)
- [`ClosingReasonsIds`](#closingreasonsids)
- [`ClosingReasonId`](#closingreasonid)
- [`ErrorResp`](#errorresp)
- [`UpdateEntityAttributes`](#updateentityattributes)
- [`EntitySync`](#entitysync)
- [`DynamicDueDate`](#dynamicduedate)
- [`StepRequirement`](#steprequirement)
- [`JourneyContextUsagesReq`](#journeycontextusagesreq)
- [`JourneyContextUsage`](#journeycontextusage)
- [`JourneyContextUsagesResp`](#journeycontextusagesresp)

### `getMaxAllowedLimit`

Get limits and number of created executions for an Organization.

`GET /v1/workflows/limits/max-allowed`

```ts
const { data } = await client.getMaxAllowedLimit()
```

<details>
<summary>Response</summary>

```json
{
  "currentNoOfWorkflows": 0,
  "maxAllowed": 0
}
```

</details>

---

### `getDefinitions`

Retrieve all V1 workflow definitions belonging to the authenticated organization.

`GET /v1/workflows/definitions`

```ts
const { data } = await client.getDefinitions()
```

<details>
<summary>Response</summary>

```json
[
  {
    "id": "string",
    "name": "string",
    "description": "string",
    "creationTime": "2021-04-27T12:01:13.000Z",
    "enabled": true,
    "lastUpdateTime": "2021-04-27T12:01:13.000Z",
    "dueDate": "2021-04-27T12:00:00.000Z",
    "dynamicDueDate": {
      "numberOfUnits": 0,
      "timePeriod": "minutes",
      "actionTypeCondition": "WORKFLOW_STARTED",
      "stepId": "string",
      "phaseId": "string"
    },
    "userIds": [0],
    "assignedTo": ["string"],
    "enableECPWorkflow": true,
    "flow": [
      {},
      {}
    ],
    "closingReasons": [
      {}
    ],
    "updateEntityAttributes": [
      {}
    ],
    "taxonomies": ["string"],
    "singleClosingReasonSelection": true,
    "_manifest": ["string"]
  }
]
```

</details>

---

### `createDefinition`

Create a new V1 workflow definition. The definition consists of sections and steps
that define the structure of the workflow. Once created, the definition can be used
to start workflow executions.

`POST /v1/workflows/definitions`

```ts
const { data } = await client.createDefinition(
  null,
  {
    id: 'string',
    name: 'string',
    description: 'string',
    creationTime: '2021-04-27T12:01:13.000Z',
    enabled: true,
    lastUpdateTime: '2021-04-27T12:01:13.000Z',
    dueDate: '2021-04-27T12:00:00.000Z',
    dynamicDueDate: {
      numberOfUnits: 0,
      timePeriod: 'minutes',
      actionTypeCondition: 'WORKFLOW_STARTED',
      stepId: 'string',
      phaseId: 'string'
    },
    userIds: [0],
    assignedTo: ['string'],
    enableECPWorkflow: true,
    flow: [
      {
        id: 'string',
        name: 'string',
        order: 0,
        type: 'STEP',
        dueDate: '2021-04-27T12:00:00.000Z',
        dynamicDueDate: { /* ... */ },
        assignedTo: ['string'],
        steps: [ /* ... */ ],
        taxonomies: ['string']
      },
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        executionType: 'MANUAL',
        automationConfig: { /* ... */ },
        journey: { /* ... */ },
        order: 0,
        dueDate: '2021-04-27T12:00:00.000Z',
        dynamicDueDate: { /* ... */ },
        userIds: [0],
        requirements: [ /* ... */ ],
        assignedTo: ['string'],
        type: 'STEP',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        taxonomies: ['string']
      }
    ],
    closingReasons: [
      {
        id: 'x739cew'
      }
    ],
    updateEntityAttributes: [
      {
        source: 'workflow_status',
        target: { /* ... */ }
      }
    ],
    taxonomies: ['string'],
    singleClosingReasonSelection: true,
    _manifest: ['string']
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "creationTime": "2021-04-27T12:01:13.000Z",
  "enabled": true,
  "lastUpdateTime": "2021-04-27T12:01:13.000Z",
  "dueDate": "2021-04-27T12:00:00.000Z",
  "dynamicDueDate": {
    "numberOfUnits": 0,
    "timePeriod": "minutes",
    "actionTypeCondition": "WORKFLOW_STARTED",
    "stepId": "string",
    "phaseId": "string"
  },
  "userIds": [0],
  "assignedTo": ["string"],
  "enableECPWorkflow": true,
  "flow": [
    {
      "id": "string",
      "name": "string",
      "order": 0,
      "type": "STEP",
      "dueDate": "2021-04-27T12:00:00.000Z",
      "dynamicDueDate": {},
      "assignedTo": ["string"],
      "steps": [],
      "taxonomies": ["string"]
    },
    {
      "id": "string",
      "name": "string",
      "description": {},
      "executionType": "MANUAL",
      "automationConfig": {},
      "journey": {},
      "order": 0,
      "dueDate": "2021-04-27T12:00:00.000Z",
      "dynamicDueDate": {},
      "userIds": [0],
      "requirements": [],
      "assignedTo": ["string"],
      "type": "STEP",
      "ecp": {},
      "installer": {},
      "partner": {},
      "taxonomies": ["string"]
    }
  ],
  "closingReasons": [
    {
      "id": "x739cew"
    }
  ],
  "updateEntityAttributes": [
    {
      "source": "workflow_status",
      "target": {}
    }
  ],
  "taxonomies": ["string"],
  "singleClosingReasonSelection": true,
  "_manifest": ["string"]
}
```

</details>

---

### `listFlowTemplates`

List all Flow Templates for a customer. Optionally, you can filter flow templates by trigger values. A stored template that cannot be read is left out and logged.

`GET /v2/flows/templates`

```ts
const { data } = await client.listFlowTemplates({
  trigger_type: 'example',
  trigger_source_id: 'example',
  trigger_schema: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "results": [
    {
      "id": "string",
      "org_id": "string",
      "name": "string",
      "description": "string",
      "portal_titles": {},
      "trigger": {},
      "enabled": true,
      "version": 2,
      "created_at": "2021-04-27T12:01:13.000Z",
      "updated_at": "2021-04-27T12:01:13.000Z",
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "available_in_ecp": true,
      "additional_triggers": [],
      "phases": [],
      "stages": [],
      "tasks": [],
      "edges": [],
      "closing_reasons": [],
      "entity_sync": [],
      "taxonomies": ["string"],
      "singleClosingReasonSelection": true,
      "_manifest": ["string"],
      "linear": true,
      "context_settings": {},
      "limit_warnings": [],
      "structural_warnings": [],
      "keep_task_automations_in_sync": true,
      "protected": true,
      "max_starts_per_minute": 1,
      "revision_id": "string",
      "published_at": "string",
      "published_by": "string",
      "disable_details": {}
    }
  ]
}
```

</details>

---

### `createFlowTemplate`

Create a new Flow Template (V2 workflow definition).

`POST /v2/flows/templates`

```ts
const { data } = await client.createFlowTemplate(
  {
    enforce_limits: true,
    client_supports_adv_loops: true,
  },
  {
    id: 'string',
    org_id: 'string',
    name: 'string',
    description: 'string',
    portal_titles: {
      ecp: 'string',
      installer: 'string'
    },
    trigger: {
      type: 'automation',
      automation_id: 'g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg'
    },
    enabled: true,
    version: 2,
    created_at: '2021-04-27T12:01:13.000Z',
    updated_at: '2021-04-27T12:01:13.000Z',
    due_date: '2021-04-27T12:00:00.000Z',
    due_date_config: {
      duration: 0,
      unit: 'minutes',
      type: 'WORKFLOW_STARTED',
      task_id: 'string',
      phase_id: 'string'
    },
    assigned_to: ['string'],
    assignee_sync: 'follow_attribute',
    available_in_ecp: true,
    additional_triggers: [
      {
        id: 'string',
        type: 'manual',
        entity_schema: 'string'
      },
      {
        id: 'string',
        type: 'automation',
        automation_id: 'string',
        input_entity: 'thread',
        trigger_config: [ /* ... */ ],
        duplicated_automation_id: 'string'
      },
      /* ... 3 more */
    ],
    phases: [
      {
        id: 'string',
        name: 'string',
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        taxonomies: ['string']
      }
    ],
    stages: [
      {
        id: 'string',
        name: 'string',
        description: 'string',
        entry_node_id: 'string',
        cut_edge_ids: ['string'],
        color: 'string',
        portal_names: { /* ... */ },
        portal_descriptions: { /* ... */ }
      }
    ],
    tasks: [
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        journey: { /* ... */ },
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        start_date: '2021-04-27T12:00:00.000Z',
        start_date_config: { /* ... */ },
        on_hold_config: { /* ... */ },
        requirements: [ /* ... */ ],
        required: false,
        only_assignee_can_complete: true,
        subtasks: [ /* ... */ ],
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        audience_order: ['description'],
        taxonomies: ['string'],
        phase_id: 'string',
        task_type: 'MANUAL'
      },
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        journey: { /* ... */ },
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        start_date: '2021-04-27T12:00:00.000Z',
        start_date_config: { /* ... */ },
        on_hold_config: { /* ... */ },
        requirements: [ /* ... */ ],
        required: false,
        only_assignee_can_complete: true,
        subtasks: [ /* ... */ ],
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        audience_order: ['description'],
        taxonomies: ['string'],
        phase_id: 'string',
        task_type: 'MANUAL',
        automation_config: { /* ... */ },
        on_failure: 'stop',
        trigger_mode: 'manual',
        schedule: { /* ... */ },
        created_automatically: false
      },
      /* ... 2 more */
    ],
    edges: [
      {
        id: 'string',
        from_id: 'string',
        to_id: 'string',
        condition_id: 'string',
        loop_id: 'string',
        none_met: true
      }
    ],
    closing_reasons: [
      {
        id: 'string',
        title: 'string',
        status: 'ACTIVE',
        categoryId: 'c9wq81x',
        category: { /* ... */ },
        lastUpdateTime: 'string',
        creationTime: 'string'
      }
    ],
    entity_sync: [
      {
        trigger: { /* ... */ },
        target: { /* ... */ },
        value: { /* ... */ }
      }
    ],
    taxonomies: ['string'],
    singleClosingReasonSelection: true,
    _manifest: ['string'],
    linear: true,
    context_settings: {
      visibility: 'entity_views',
      main_context: {
        schema: 'string',
        relation_labels: ['string']
      },
      displays: [
        { /* ... */ }
      ]
    },
    limit_warnings: [
      {
        i18nKey: 'string',
        message: 'string',
        max: 0,
        current: 0,
        node_id: 'string',
        task_name: 'string',
        branch_name: 'string',
        param_name: 'string',
        path: [ /* ... */ ]
      }
    ],
    structural_warnings: [
      {
        i18nKey: 'string',
        message: 'string',
        node_id: 'string',
        edge_id: 'string',
        path: [ /* ... */ ]
      }
    ],
    keep_task_automations_in_sync: true,
    protected: true,
    max_starts_per_minute: 1
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "org_id": "string",
  "name": "string",
  "description": "string",
  "portal_titles": {
    "ecp": "string",
    "installer": "string"
  },
  "trigger": {
    "type": "automation",
    "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
  },
  "enabled": true,
  "version": 2,
  "created_at": "2021-04-27T12:01:13.000Z",
  "updated_at": "2021-04-27T12:01:13.000Z",
  "due_date": "2021-04-27T12:00:00.000Z",
  "due_date_config": {
    "duration": 0,
    "unit": "minutes",
    "type": "WORKFLOW_STARTED",
    "task_id": "string",
    "phase_id": "string"
  },
  "assigned_to": ["string"],
  "assignee_sync": "follow_attribute",
  "available_in_ecp": true,
  "additional_triggers": [
    {
      "id": "string",
      "type": "manual",
      "entity_schema": "string"
    },
    {
      "id": "string",
      "type": "automation",
      "automation_id": "string",
      "input_entity": "thread",
      "trigger_config": [],
      "duplicated_automation_id": "string"
    }
  ],
  "phases": [
    {
      "id": "string",
      "name": "string",
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "taxonomies": ["string"]
    }
  ],
  "stages": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "entry_node_id": "string",
      "cut_edge_ids": ["string"],
      "color": "string",
      "portal_names": {},
      "portal_descriptions": {}
    }
  ],
  "tasks": [
    {
      "id": "string",
      "name": "string",
      "description": {},
      "journey": {},
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "start_date": "2021-04-27T12:00:00.000Z",
      "start_date_config": {},
      "on_hold_config": {},
      "requirements": [],
      "required": false,
      "only_assignee_can_complete": true,
      "subtasks": [],
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "ecp": {},
      "installer": {},
      "partner": {},
      "audience_order": ["description"],
      "taxonomies": ["string"],
      "phase_id": "string",
      "task_type": "MANUAL"
    },
    {
      "id": "string",
      "name": "string",
      "description": {},
      "journey": {},
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "start_date": "2021-04-27T12:00:00.000Z",
      "start_date_config": {},
      "on_hold_config": {},
      "requirements": [],
      "required": false,
      "only_assignee_can_complete": true,
      "subtasks": [],
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "ecp": {},
      "installer": {},
      "partner": {},
      "audience_order": ["description"],
      "taxonomies": ["string"],
      "phase_id": "string",
      "task_type": "MANUAL",
      "automation_config": {},
      "on_failure": "stop",
      "trigger_mode": "manual",
      "schedule": {},
      "created_automatically": false
    }
  ],
  "edges": [
    {
      "id": "string",
      "from_id": "string",
      "to_id": "string",
      "condition_id": "string",
      "loop_id": "string",
      "none_met": true
    }
  ],
  "closing_reasons": [
    {
      "id": "string",
      "title": "string",
      "status": "ACTIVE",
      "categoryId": "c9wq81x",
      "category": {},
      "lastUpdateTime": "string",
      "creationTime": "string"
    }
  ],
  "entity_sync": [
    {
      "trigger": {},
      "target": {},
      "value": {}
    }
  ],
  "taxonomies": ["string"],
  "singleClosingReasonSelection": true,
  "_manifest": ["string"],
  "linear": true,
  "context_settings": {
    "visibility": "entity_views",
    "main_context": {
      "schema": "string",
      "relation_labels": ["string"]
    },
    "displays": [
      {}
    ]
  },
  "limit_warnings": [
    {
      "i18nKey": "string",
      "message": "string",
      "max": 0,
      "current": 0,
      "node_id": "string",
      "task_name": "string",
      "branch_name": "string",
      "param_name": "string",
      "path": []
    }
  ],
  "structural_warnings": [
    {
      "i18nKey": "string",
      "message": "string",
      "node_id": "string",
      "edge_id": "string",
      "path": []
    }
  ],
  "keep_task_automations_in_sync": true,
  "protected": true,
  "max_starts_per_minute": 1,
  "revision_id": "string",
  "published_at": "string",
  "published_by": "string",
  "disable_details": {
    "disabled_by": "system",
    "reason": "hot_flow",
    "disabled_at": "2026-11-24T12:01:13.000Z",
    "max_starts_per_minute": 1
  }
}
```

</details>

---

### `validateFlowTemplate`

Checks a flow template the way a save checks it, without saving anything.

`POST /v2/flows/templates:validate`

```ts
const { data } = await client.validateFlowTemplate(
  {
    flow_id: 'example',
    enforce_limits: true,
    client_supports_adv_loops: true,
    scheduled_runs: 'example',
  },
  {
    id: 'string',
    org_id: 'string',
    name: 'string',
    description: 'string',
    portal_titles: {
      ecp: 'string',
      installer: 'string'
    },
    trigger: {
      type: 'automation',
      automation_id: 'g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg'
    },
    enabled: true,
    version: 2,
    created_at: '2021-04-27T12:01:13.000Z',
    updated_at: '2021-04-27T12:01:13.000Z',
    due_date: '2021-04-27T12:00:00.000Z',
    due_date_config: {
      duration: 0,
      unit: 'minutes',
      type: 'WORKFLOW_STARTED',
      task_id: 'string',
      phase_id: 'string'
    },
    assigned_to: ['string'],
    assignee_sync: 'follow_attribute',
    available_in_ecp: true,
    additional_triggers: [
      {
        id: 'string',
        type: 'manual',
        entity_schema: 'string'
      },
      {
        id: 'string',
        type: 'automation',
        automation_id: 'string',
        input_entity: 'thread',
        trigger_config: [ /* ... */ ],
        duplicated_automation_id: 'string'
      },
      /* ... 3 more */
    ],
    phases: [
      {
        id: 'string',
        name: 'string',
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        taxonomies: ['string']
      }
    ],
    stages: [
      {
        id: 'string',
        name: 'string',
        description: 'string',
        entry_node_id: 'string',
        cut_edge_ids: ['string'],
        color: 'string',
        portal_names: { /* ... */ },
        portal_descriptions: { /* ... */ }
      }
    ],
    tasks: [
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        journey: { /* ... */ },
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        start_date: '2021-04-27T12:00:00.000Z',
        start_date_config: { /* ... */ },
        on_hold_config: { /* ... */ },
        requirements: [ /* ... */ ],
        required: false,
        only_assignee_can_complete: true,
        subtasks: [ /* ... */ ],
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        audience_order: ['description'],
        taxonomies: ['string'],
        phase_id: 'string',
        task_type: 'MANUAL'
      },
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        journey: { /* ... */ },
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        start_date: '2021-04-27T12:00:00.000Z',
        start_date_config: { /* ... */ },
        on_hold_config: { /* ... */ },
        requirements: [ /* ... */ ],
        required: false,
        only_assignee_can_complete: true,
        subtasks: [ /* ... */ ],
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        audience_order: ['description'],
        taxonomies: ['string'],
        phase_id: 'string',
        task_type: 'MANUAL',
        automation_config: { /* ... */ },
        on_failure: 'stop',
        trigger_mode: 'manual',
        schedule: { /* ... */ },
        created_automatically: false
      },
      /* ... 2 more */
    ],
    edges: [
      {
        id: 'string',
        from_id: 'string',
        to_id: 'string',
        condition_id: 'string',
        loop_id: 'string',
        none_met: true
      }
    ],
    closing_reasons: [
      {
        id: 'string',
        title: 'string',
        status: 'ACTIVE',
        categoryId: 'c9wq81x',
        category: { /* ... */ },
        lastUpdateTime: 'string',
        creationTime: 'string'
      }
    ],
    entity_sync: [
      {
        trigger: { /* ... */ },
        target: { /* ... */ },
        value: { /* ... */ }
      }
    ],
    taxonomies: ['string'],
    singleClosingReasonSelection: true,
    _manifest: ['string'],
    linear: true,
    context_settings: {
      visibility: 'entity_views',
      main_context: {
        schema: 'string',
        relation_labels: ['string']
      },
      displays: [
        { /* ... */ }
      ]
    },
    limit_warnings: [
      {
        i18nKey: 'string',
        message: 'string',
        max: 0,
        current: 0,
        node_id: 'string',
        task_name: 'string',
        branch_name: 'string',
        param_name: 'string',
        path: [ /* ... */ ]
      }
    ],
    structural_warnings: [
      {
        i18nKey: 'string',
        message: 'string',
        node_id: 'string',
        edge_id: 'string',
        path: [ /* ... */ ]
      }
    ],
    keep_task_automations_in_sync: true,
    protected: true,
    max_starts_per_minute: 1,
    revision_id: 'string',
    published_at: 'string',
    published_by: 'string',
    disable_details: {
      disabled_by: 'system',
      reason: 'hot_flow',
      disabled_at: '2026-11-24T12:01:13.000Z',
      max_starts_per_minute: 1
    }
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "valid": true,
  "issues": [
    {
      "code": "automation_reference_missing",
      "severity": "error",
      "message": "string",
      "path": [
        {}
      ],
      "node_id": "string",
      "edge_id": "string",
      "suggestion": "string"
    }
  ],
  "warnings": [
    {
      "code": "automation_reference_missing",
      "severity": "error",
      "message": "string",
      "path": [
        {}
      ],
      "node_id": "string",
      "edge_id": "string",
      "suggestion": "string"
    }
  ],
  "changes": [
    {
      "code": "missing_on_failure",
      "count": 0
    }
  ]
}
```

</details>

---

### `searchFlowTemplates`

Search for flow templates by name, trigger type, enabled status, and more. A stored template that cannot be read is left out and logged.

`POST /v2/flows/templates:search`

```ts
const { data } = await client.searchFlowTemplates(
  null,
  {
    name: 'string',
    definition_id: 'string',
    trigger_type: 'journey_submission',
    enabled: true,
    manual_trigger_entity_schema: 'opportunity',
    from: 0,
    size: 0,
    sort_by: 'updated_at',
    sort_order: 'desc'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "hits": 0,
  "results": [
    {
      "id": "string",
      "org_id": "string",
      "name": "string",
      "description": "string",
      "portal_titles": {},
      "trigger": {},
      "enabled": true,
      "version": 2,
      "created_at": "2021-04-27T12:01:13.000Z",
      "updated_at": "2021-04-27T12:01:13.000Z",
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "available_in_ecp": true,
      "additional_triggers": [],
      "phases": [],
      "stages": [],
      "tasks": [],
      "edges": [],
      "closing_reasons": [],
      "entity_sync": [],
      "taxonomies": ["string"],
      "singleClosingReasonSelection": true,
      "_manifest": ["string"],
      "linear": true,
      "context_settings": {},
      "limit_warnings": [],
      "structural_warnings": [],
      "keep_task_automations_in_sync": true,
      "protected": true,
      "max_starts_per_minute": 1,
      "revision_id": "string",
      "published_at": "string",
      "published_by": "string",
      "disable_details": {}
    }
  ]
}
```

</details>

---

### `getFlowTemplate`

Retrieve a specific flow template by its unique identifier.

`GET /v2/flows/templates/{flowId}`

```ts
const { data } = await client.getFlowTemplate({
  flowId: 'example',
  skip_heal: true,
  include_revision: true,
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "org_id": "string",
  "name": "string",
  "description": "string",
  "portal_titles": {
    "ecp": "string",
    "installer": "string"
  },
  "trigger": {
    "type": "automation",
    "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
  },
  "enabled": true,
  "version": 2,
  "created_at": "2021-04-27T12:01:13.000Z",
  "updated_at": "2021-04-27T12:01:13.000Z",
  "due_date": "2021-04-27T12:00:00.000Z",
  "due_date_config": {
    "duration": 0,
    "unit": "minutes",
    "type": "WORKFLOW_STARTED",
    "task_id": "string",
    "phase_id": "string"
  },
  "assigned_to": ["string"],
  "assignee_sync": "follow_attribute",
  "available_in_ecp": true,
  "additional_triggers": [
    {
      "id": "string",
      "type": "manual",
      "entity_schema": "string"
    },
    {
      "id": "string",
      "type": "automation",
      "automation_id": "string",
      "input_entity": "thread",
      "trigger_config": [],
      "duplicated_automation_id": "string"
    }
  ],
  "phases": [
    {
      "id": "string",
      "name": "string",
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "taxonomies": ["string"]
    }
  ],
  "stages": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "entry_node_id": "string",
      "cut_edge_ids": ["string"],
      "color": "string",
      "portal_names": {},
      "portal_descriptions": {}
    }
  ],
  "tasks": [
    {
      "id": "string",
      "name": "string",
      "description": {},
      "journey": {},
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "start_date": "2021-04-27T12:00:00.000Z",
      "start_date_config": {},
      "on_hold_config": {},
      "requirements": [],
      "required": false,
      "only_assignee_can_complete": true,
      "subtasks": [],
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "ecp": {},
      "installer": {},
      "partner": {},
      "audience_order": ["description"],
      "taxonomies": ["string"],
      "phase_id": "string",
      "task_type": "MANUAL"
    },
    {
      "id": "string",
      "name": "string",
      "description": {},
      "journey": {},
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "start_date": "2021-04-27T12:00:00.000Z",
      "start_date_config": {},
      "on_hold_config": {},
      "requirements": [],
      "required": false,
      "only_assignee_can_complete": true,
      "subtasks": [],
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "ecp": {},
      "installer": {},
      "partner": {},
      "audience_order": ["description"],
      "taxonomies": ["string"],
      "phase_id": "string",
      "task_type": "MANUAL",
      "automation_config": {},
      "on_failure": "stop",
      "trigger_mode": "manual",
      "schedule": {},
      "created_automatically": false
    }
  ],
  "edges": [
    {
      "id": "string",
      "from_id": "string",
      "to_id": "string",
      "condition_id": "string",
      "loop_id": "string",
      "none_met": true
    }
  ],
  "closing_reasons": [
    {
      "id": "string",
      "title": "string",
      "status": "ACTIVE",
      "categoryId": "c9wq81x",
      "category": {},
      "lastUpdateTime": "string",
      "creationTime": "string"
    }
  ],
  "entity_sync": [
    {
      "trigger": {},
      "target": {},
      "value": {}
    }
  ],
  "taxonomies": ["string"],
  "singleClosingReasonSelection": true,
  "_manifest": ["string"],
  "linear": true,
  "context_settings": {
    "visibility": "entity_views",
    "main_context": {
      "schema": "string",
      "relation_labels": ["string"]
    },
    "displays": [
      {}
    ]
  },
  "limit_warnings": [
    {
      "i18nKey": "string",
      "message": "string",
      "max": 0,
      "current": 0,
      "node_id": "string",
      "task_name": "string",
      "branch_name": "string",
      "param_name": "string",
      "path": []
    }
  ],
  "structural_warnings": [
    {
      "i18nKey": "string",
      "message": "string",
      "node_id": "string",
      "edge_id": "string",
      "path": []
    }
  ],
  "keep_task_automations_in_sync": true,
  "protected": true,
  "max_starts_per_minute": 1,
  "revision_id": "string",
  "published_at": "string",
  "published_by": "string",
  "disable_details": {
    "disabled_by": "system",
    "reason": "hot_flow",
    "disabled_at": "2026-11-24T12:01:13.000Z",
    "max_starts_per_minute": 1
  }
}
```

</details>

---

### `updateFlowTemplate`

Update Flow Template.

`PUT /v2/flows/templates/{flowId}`

```ts
const { data } = await client.updateFlowTemplate(
  {
    flowId: 'example',
    enforce_limits: true,
    client_supports_adv_loops: true,
    scheduled_runs: 'example',
  },
  {
    id: 'string',
    org_id: 'string',
    name: 'string',
    description: 'string',
    portal_titles: {
      ecp: 'string',
      installer: 'string'
    },
    trigger: {
      type: 'automation',
      automation_id: 'g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg'
    },
    enabled: true,
    version: 2,
    created_at: '2021-04-27T12:01:13.000Z',
    updated_at: '2021-04-27T12:01:13.000Z',
    due_date: '2021-04-27T12:00:00.000Z',
    due_date_config: {
      duration: 0,
      unit: 'minutes',
      type: 'WORKFLOW_STARTED',
      task_id: 'string',
      phase_id: 'string'
    },
    assigned_to: ['string'],
    assignee_sync: 'follow_attribute',
    available_in_ecp: true,
    additional_triggers: [
      {
        id: 'string',
        type: 'manual',
        entity_schema: 'string'
      },
      {
        id: 'string',
        type: 'automation',
        automation_id: 'string',
        input_entity: 'thread',
        trigger_config: [ /* ... */ ],
        duplicated_automation_id: 'string'
      },
      /* ... 3 more */
    ],
    phases: [
      {
        id: 'string',
        name: 'string',
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        taxonomies: ['string']
      }
    ],
    stages: [
      {
        id: 'string',
        name: 'string',
        description: 'string',
        entry_node_id: 'string',
        cut_edge_ids: ['string'],
        color: 'string',
        portal_names: { /* ... */ },
        portal_descriptions: { /* ... */ }
      }
    ],
    tasks: [
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        journey: { /* ... */ },
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        start_date: '2021-04-27T12:00:00.000Z',
        start_date_config: { /* ... */ },
        on_hold_config: { /* ... */ },
        requirements: [ /* ... */ ],
        required: false,
        only_assignee_can_complete: true,
        subtasks: [ /* ... */ ],
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        audience_order: ['description'],
        taxonomies: ['string'],
        phase_id: 'string',
        task_type: 'MANUAL'
      },
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        journey: { /* ... */ },
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        start_date: '2021-04-27T12:00:00.000Z',
        start_date_config: { /* ... */ },
        on_hold_config: { /* ... */ },
        requirements: [ /* ... */ ],
        required: false,
        only_assignee_can_complete: true,
        subtasks: [ /* ... */ ],
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        audience_order: ['description'],
        taxonomies: ['string'],
        phase_id: 'string',
        task_type: 'MANUAL',
        automation_config: { /* ... */ },
        on_failure: 'stop',
        trigger_mode: 'manual',
        schedule: { /* ... */ },
        created_automatically: false
      },
      /* ... 2 more */
    ],
    edges: [
      {
        id: 'string',
        from_id: 'string',
        to_id: 'string',
        condition_id: 'string',
        loop_id: 'string',
        none_met: true
      }
    ],
    closing_reasons: [
      {
        id: 'string',
        title: 'string',
        status: 'ACTIVE',
        categoryId: 'c9wq81x',
        category: { /* ... */ },
        lastUpdateTime: 'string',
        creationTime: 'string'
      }
    ],
    entity_sync: [
      {
        trigger: { /* ... */ },
        target: { /* ... */ },
        value: { /* ... */ }
      }
    ],
    taxonomies: ['string'],
    singleClosingReasonSelection: true,
    _manifest: ['string'],
    linear: true,
    context_settings: {
      visibility: 'entity_views',
      main_context: {
        schema: 'string',
        relation_labels: ['string']
      },
      displays: [
        { /* ... */ }
      ]
    },
    limit_warnings: [
      {
        i18nKey: 'string',
        message: 'string',
        max: 0,
        current: 0,
        node_id: 'string',
        task_name: 'string',
        branch_name: 'string',
        param_name: 'string',
        path: [ /* ... */ ]
      }
    ],
    structural_warnings: [
      {
        i18nKey: 'string',
        message: 'string',
        node_id: 'string',
        edge_id: 'string',
        path: [ /* ... */ ]
      }
    ],
    keep_task_automations_in_sync: true,
    protected: true,
    max_starts_per_minute: 1,
    revision_id: 'string',
    published_at: 'string',
    published_by: 'string',
    disable_details: {
      disabled_by: 'system',
      reason: 'hot_flow',
      disabled_at: '2026-11-24T12:01:13.000Z',
      max_starts_per_minute: 1
    }
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "org_id": "string",
  "name": "string",
  "description": "string",
  "portal_titles": {
    "ecp": "string",
    "installer": "string"
  },
  "trigger": {
    "type": "automation",
    "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
  },
  "enabled": true,
  "version": 2,
  "created_at": "2021-04-27T12:01:13.000Z",
  "updated_at": "2021-04-27T12:01:13.000Z",
  "due_date": "2021-04-27T12:00:00.000Z",
  "due_date_config": {
    "duration": 0,
    "unit": "minutes",
    "type": "WORKFLOW_STARTED",
    "task_id": "string",
    "phase_id": "string"
  },
  "assigned_to": ["string"],
  "assignee_sync": "follow_attribute",
  "available_in_ecp": true,
  "additional_triggers": [
    {
      "id": "string",
      "type": "manual",
      "entity_schema": "string"
    },
    {
      "id": "string",
      "type": "automation",
      "automation_id": "string",
      "input_entity": "thread",
      "trigger_config": [],
      "duplicated_automation_id": "string"
    }
  ],
  "phases": [
    {
      "id": "string",
      "name": "string",
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "taxonomies": ["string"]
    }
  ],
  "stages": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "entry_node_id": "string",
      "cut_edge_ids": ["string"],
      "color": "string",
      "portal_names": {},
      "portal_descriptions": {}
    }
  ],
  "tasks": [
    {
      "id": "string",
      "name": "string",
      "description": {},
      "journey": {},
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "start_date": "2021-04-27T12:00:00.000Z",
      "start_date_config": {},
      "on_hold_config": {},
      "requirements": [],
      "required": false,
      "only_assignee_can_complete": true,
      "subtasks": [],
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "ecp": {},
      "installer": {},
      "partner": {},
      "audience_order": ["description"],
      "taxonomies": ["string"],
      "phase_id": "string",
      "task_type": "MANUAL"
    },
    {
      "id": "string",
      "name": "string",
      "description": {},
      "journey": {},
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "start_date": "2021-04-27T12:00:00.000Z",
      "start_date_config": {},
      "on_hold_config": {},
      "requirements": [],
      "required": false,
      "only_assignee_can_complete": true,
      "subtasks": [],
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "ecp": {},
      "installer": {},
      "partner": {},
      "audience_order": ["description"],
      "taxonomies": ["string"],
      "phase_id": "string",
      "task_type": "MANUAL",
      "automation_config": {},
      "on_failure": "stop",
      "trigger_mode": "manual",
      "schedule": {},
      "created_automatically": false
    }
  ],
  "edges": [
    {
      "id": "string",
      "from_id": "string",
      "to_id": "string",
      "condition_id": "string",
      "loop_id": "string",
      "none_met": true
    }
  ],
  "closing_reasons": [
    {
      "id": "string",
      "title": "string",
      "status": "ACTIVE",
      "categoryId": "c9wq81x",
      "category": {},
      "lastUpdateTime": "string",
      "creationTime": "string"
    }
  ],
  "entity_sync": [
    {
      "trigger": {},
      "target": {},
      "value": {}
    }
  ],
  "taxonomies": ["string"],
  "singleClosingReasonSelection": true,
  "_manifest": ["string"],
  "linear": true,
  "context_settings": {
    "visibility": "entity_views",
    "main_context": {
      "schema": "string",
      "relation_labels": ["string"]
    },
    "displays": [
      {}
    ]
  },
  "limit_warnings": [
    {
      "i18nKey": "string",
      "message": "string",
      "max": 0,
      "current": 0,
      "node_id": "string",
      "task_name": "string",
      "branch_name": "string",
      "param_name": "string",
      "path": []
    }
  ],
  "structural_warnings": [
    {
      "i18nKey": "string",
      "message": "string",
      "node_id": "string",
      "edge_id": "string",
      "path": []
    }
  ],
  "keep_task_automations_in_sync": true,
  "protected": true,
  "max_starts_per_minute": 1,
  "revision_id": "string",
  "published_at": "string",
  "published_by": "string",
  "disable_details": {
    "disabled_by": "system",
    "reason": "hot_flow",
    "disabled_at": "2026-11-24T12:01:13.000Z",
    "max_starts_per_minute": 1
  }
}
```

</details>

---

### `deleteFlowTemplate`

Delete Flow Template.

`DELETE /v2/flows/templates/{flowId}`

```ts
const { data } = await client.deleteFlowTemplate({
  flowId: 'example',
})
```

---

### `createFlowRevision`

Save a flow as a new revision on top of its latest one. The published flow does not change.
The revision holds `enabled` and `keep_task_automations_in_sync` like every other field of the flow.
The bod

`POST /v2/flows/templates/{flowId}/revisions`

```ts
const { data } = await client.createFlowRevision(
  {
    flowId: 'example',
    enforce_limits: true,
    client_supports_adv_loops: true,
  },
  {
    id: 'string',
    org_id: 'string',
    name: 'string',
    description: 'string',
    portal_titles: {
      ecp: 'string',
      installer: 'string'
    },
    trigger: {
      type: 'automation',
      automation_id: 'g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg'
    },
    enabled: true,
    version: 2,
    created_at: '2021-04-27T12:01:13.000Z',
    updated_at: '2021-04-27T12:01:13.000Z',
    due_date: '2021-04-27T12:00:00.000Z',
    due_date_config: {
      duration: 0,
      unit: 'minutes',
      type: 'WORKFLOW_STARTED',
      task_id: 'string',
      phase_id: 'string'
    },
    assigned_to: ['string'],
    assignee_sync: 'follow_attribute',
    available_in_ecp: true,
    additional_triggers: [
      {
        id: 'string',
        type: 'manual',
        entity_schema: 'string'
      },
      {
        id: 'string',
        type: 'automation',
        automation_id: 'string',
        input_entity: 'thread',
        trigger_config: [ /* ... */ ],
        duplicated_automation_id: 'string'
      },
      /* ... 3 more */
    ],
    phases: [
      {
        id: 'string',
        name: 'string',
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        taxonomies: ['string']
      }
    ],
    stages: [
      {
        id: 'string',
        name: 'string',
        description: 'string',
        entry_node_id: 'string',
        cut_edge_ids: ['string'],
        color: 'string',
        portal_names: { /* ... */ },
        portal_descriptions: { /* ... */ }
      }
    ],
    tasks: [
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        journey: { /* ... */ },
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        start_date: '2021-04-27T12:00:00.000Z',
        start_date_config: { /* ... */ },
        on_hold_config: { /* ... */ },
        requirements: [ /* ... */ ],
        required: false,
        only_assignee_can_complete: true,
        subtasks: [ /* ... */ ],
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        audience_order: ['description'],
        taxonomies: ['string'],
        phase_id: 'string',
        task_type: 'MANUAL'
      },
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        journey: { /* ... */ },
        due_date: '2021-04-27T12:00:00.000Z',
        due_date_config: { /* ... */ },
        start_date: '2021-04-27T12:00:00.000Z',
        start_date_config: { /* ... */ },
        on_hold_config: { /* ... */ },
        requirements: [ /* ... */ ],
        required: false,
        only_assignee_can_complete: true,
        subtasks: [ /* ... */ ],
        assigned_to: ['string'],
        assignee_sync: 'follow_attribute',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        audience_order: ['description'],
        taxonomies: ['string'],
        phase_id: 'string',
        task_type: 'MANUAL',
        automation_config: { /* ... */ },
        on_failure: 'stop',
        trigger_mode: 'manual',
        schedule: { /* ... */ },
        created_automatically: false
      },
      /* ... 2 more */
    ],
    edges: [
      {
        id: 'string',
        from_id: 'string',
        to_id: 'string',
        condition_id: 'string',
        loop_id: 'string',
        none_met: true
      }
    ],
    closing_reasons: [
      {
        id: 'string',
        title: 'string',
        status: 'ACTIVE',
        categoryId: 'c9wq81x',
        category: { /* ... */ },
        lastUpdateTime: 'string',
        creationTime: 'string'
      }
    ],
    entity_sync: [
      {
        trigger: { /* ... */ },
        target: { /* ... */ },
        value: { /* ... */ }
      }
    ],
    taxonomies: ['string'],
    singleClosingReasonSelection: true,
    _manifest: ['string'],
    linear: true,
    context_settings: {
      visibility: 'entity_views',
      main_context: {
        schema: 'string',
        relation_labels: ['string']
      },
      displays: [
        { /* ... */ }
      ]
    },
    limit_warnings: [
      {
        i18nKey: 'string',
        message: 'string',
        max: 0,
        current: 0,
        node_id: 'string',
        task_name: 'string',
        branch_name: 'string',
        param_name: 'string',
        path: [ /* ... */ ]
      }
    ],
    structural_warnings: [
      {
        i18nKey: 'string',
        message: 'string',
        node_id: 'string',
        edge_id: 'string',
        path: [ /* ... */ ]
      }
    ],
    keep_task_automations_in_sync: true,
    protected: true,
    max_starts_per_minute: 1,
    revision_id: 'string',
    published_at: 'string',
    published_by: 'string',
    disable_details: {
      disabled_by: 'system',
      reason: 'hot_flow',
      disabled_at: '2026-11-24T12:01:13.000Z',
      max_starts_per_minute: 1
    },
    parent_revision_id: 'string',
    publish: {
      name: 'string',
      description: 'string',
      expected_published_revision_id: 'string',
      force: true
    }
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "string",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "source": "builder",
  "parent_revision_id": "string",
  "is_base": true,
  "name": "string",
  "description": "string",
  "published_at": "1970-01-01T00:00:00.000Z",
  "published_by": "string",
  "flow": {
    "id": "string",
    "org_id": "string",
    "name": "string",
    "description": "string",
    "portal_titles": {
      "ecp": "string",
      "installer": "string"
    },
    "trigger": {
      "type": "automation",
      "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
    },
    "enabled": true,
    "version": 2,
    "created_at": "2021-04-27T12:01:13.000Z",
    "updated_at": "2021-04-27T12:01:13.000Z",
    "due_date": "2021-04-27T12:00:00.000Z",
    "due_date_config": {
      "duration": 0,
      "unit": "minutes",
      "type": "WORKFLOW_STARTED",
      "task_id": "string",
      "phase_id": "string"
    },
    "assigned_to": ["string"],
    "assignee_sync": "follow_attribute",
    "available_in_ecp": true,
    "additional_triggers": [
      {},
      {}
    ],
    "phases": [
      {}
    ],
    "stages": [
      {}
    ],
    "tasks": [
      {},
      {}
    ],
    "edges": [
      {}
    ],
    "closing_reasons": [
      {}
    ],
    "entity_sync": [
      {}
    ],
    "taxonomies": ["string"],
    "singleClosingReasonSelection": true,
    "_manifest": ["string"],
    "linear": true,
    "context_settings": {
      "visibility": "entity_views",
      "main_context": {},
      "displays": []
    },
    "limit_warnings": [
      {}
    ],
    "structural_warnings": [
      {}
    ],
    "keep_task_automations_in_sync": true,
    "protected": true,
    "max_starts_per_minute": 1,
    "revision_id": "string",
    "published_at": "string",
    "published_by": "string",
    "disable_details": {
      "disabled_by": "system",
      "reason": "hot_flow",
      "disabled_at": "2026-11-24T12:01:13.000Z",
      "max_starts_per_minute": 1
    }
  }
}
```

</details>

---

### `listFlowRevisions`

List the revisions of a flow, newest first, without their content.
Answers 404 while flow versioning is off for the organization.

`GET /v2/flows/templates/{flowId}/revisions`

```ts
const { data } = await client.listFlowRevisions({
  flowId: 'example',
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
      "revision_id": "string",
      "created_at": "1970-01-01T00:00:00.000Z",
      "created_by": "string",
      "source": "builder",
      "parent_revision_id": "string",
      "is_base": true,
      "name": "string",
      "description": "string",
      "published_at": "1970-01-01T00:00:00.000Z",
      "published_by": "string"
    }
  ],
  "next_cursor": "string",
  "meta": {
    "latest_revision_id": "string",
    "published_revision_id": "string",
    "previous_published_revision_id": "string",
    "base_revision_id": "string"
  }
}
```

</details>

---

### `getFlowRevision`

Get one revision of a flow with its content. `base` in place of the id returns the base revision,
also after the flow was deleted.
Answers 404 while flow versioning is off for the organization.

`GET /v2/flows/templates/{flowId}/revisions/{revisionId}`

```ts
const { data } = await client.getFlowRevision({
  flowId: 'example',
  revisionId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "string",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "source": "builder",
  "parent_revision_id": "string",
  "is_base": true,
  "name": "string",
  "description": "string",
  "published_at": "1970-01-01T00:00:00.000Z",
  "published_by": "string",
  "flow": {
    "id": "string",
    "org_id": "string",
    "name": "string",
    "description": "string",
    "portal_titles": {
      "ecp": "string",
      "installer": "string"
    },
    "trigger": {
      "type": "automation",
      "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
    },
    "enabled": true,
    "version": 2,
    "created_at": "2021-04-27T12:01:13.000Z",
    "updated_at": "2021-04-27T12:01:13.000Z",
    "due_date": "2021-04-27T12:00:00.000Z",
    "due_date_config": {
      "duration": 0,
      "unit": "minutes",
      "type": "WORKFLOW_STARTED",
      "task_id": "string",
      "phase_id": "string"
    },
    "assigned_to": ["string"],
    "assignee_sync": "follow_attribute",
    "available_in_ecp": true,
    "additional_triggers": [
      {},
      {}
    ],
    "phases": [
      {}
    ],
    "stages": [
      {}
    ],
    "tasks": [
      {},
      {}
    ],
    "edges": [
      {}
    ],
    "closing_reasons": [
      {}
    ],
    "entity_sync": [
      {}
    ],
    "taxonomies": ["string"],
    "singleClosingReasonSelection": true,
    "_manifest": ["string"],
    "linear": true,
    "context_settings": {
      "visibility": "entity_views",
      "main_context": {},
      "displays": []
    },
    "limit_warnings": [
      {}
    ],
    "structural_warnings": [
      {}
    ],
    "keep_task_automations_in_sync": true,
    "protected": true,
    "max_starts_per_minute": 1,
    "revision_id": "string",
    "published_at": "string",
    "published_by": "string",
    "disable_details": {
      "disabled_by": "system",
      "reason": "hot_flow",
      "disabled_at": "2026-11-24T12:01:13.000Z",
      "max_starts_per_minute": 1
    }
  }
}
```

</details>

---

### `publishFlowRevision`

Make a revision the published flow. Publishing an older revision rolls the flow back to it.
The flow takes `enabled` and `keep_task_automations_in_sync` of the revision, and its automations
follow `en

`POST /v2/flows/templates/{flowId}/publish`

```ts
const { data } = await client.publishFlowRevision(
  {
    flowId: 'example',
    scheduled_runs: 'example',
  },
  {
    revision_id: 'string',
    name: 'string',
    description: 'string',
    expected_published_revision_id: 'string',
    force: true
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "revision_id": "string",
  "created_at": "1970-01-01T00:00:00.000Z",
  "created_by": "string",
  "source": "builder",
  "parent_revision_id": "string",
  "is_base": true,
  "name": "string",
  "description": "string",
  "published_at": "1970-01-01T00:00:00.000Z",
  "published_by": "string",
  "flow": {
    "id": "string",
    "org_id": "string",
    "name": "string",
    "description": "string",
    "portal_titles": {
      "ecp": "string",
      "installer": "string"
    },
    "trigger": {
      "type": "automation",
      "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
    },
    "enabled": true,
    "version": 2,
    "created_at": "2021-04-27T12:01:13.000Z",
    "updated_at": "2021-04-27T12:01:13.000Z",
    "due_date": "2021-04-27T12:00:00.000Z",
    "due_date_config": {
      "duration": 0,
      "unit": "minutes",
      "type": "WORKFLOW_STARTED",
      "task_id": "string",
      "phase_id": "string"
    },
    "assigned_to": ["string"],
    "assignee_sync": "follow_attribute",
    "available_in_ecp": true,
    "additional_triggers": [
      {},
      {}
    ],
    "phases": [
      {}
    ],
    "stages": [
      {}
    ],
    "tasks": [
      {},
      {}
    ],
    "edges": [
      {}
    ],
    "closing_reasons": [
      {}
    ],
    "entity_sync": [
      {}
    ],
    "taxonomies": ["string"],
    "singleClosingReasonSelection": true,
    "_manifest": ["string"],
    "linear": true,
    "context_settings": {
      "visibility": "entity_views",
      "main_context": {},
      "displays": []
    },
    "limit_warnings": [
      {}
    ],
    "structural_warnings": [
      {}
    ],
    "keep_task_automations_in_sync": true,
    "protected": true,
    "max_starts_per_minute": 1,
    "revision_id": "string",
    "published_at": "string",
    "published_by": "string",
    "disable_details": {
      "disabled_by": "system",
      "reason": "hot_flow",
      "disabled_at": "2026-11-24T12:01:13.000Z",
      "max_starts_per_minute": 1
    }
  }
}
```

</details>

---

### `getFlowScheduledRunsSummary`

Scheduled flows (AL-3800): the planned runs of the flow's schedule triggers, for the Flow Builder's question on disable (keep or cancel them, `scheduled_runs` of `updateFlowTemplate`). Needs the permi

`GET /v2/flows/{flowId}/scheduled-runs/summary`

```ts
const { data } = await client.getFlowScheduledRunsSummary({
  flowId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "pending": 0,
  "paused": 0,
  "next_start_at": "1970-01-01T00:00:00.000Z"
}
```

</details>

---

### `duplicateFlowTemplate`

Create a copy of an existing flow template. The duplicated template will have a new
unique identifier and can be modified independently of the original. This is useful
for creating variations of exist

`POST /v2/flows/templates/{flowId}/duplicate`

```ts
const { data } = await client.duplicateFlowTemplate({
  flowId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "org_id": "string",
  "name": "string",
  "description": "string",
  "portal_titles": {
    "ecp": "string",
    "installer": "string"
  },
  "trigger": {
    "type": "automation",
    "automation_id": "g92j2-sg9ug92hjt1gh-9s9gajgs-a979gg"
  },
  "enabled": true,
  "version": 2,
  "created_at": "2021-04-27T12:01:13.000Z",
  "updated_at": "2021-04-27T12:01:13.000Z",
  "due_date": "2021-04-27T12:00:00.000Z",
  "due_date_config": {
    "duration": 0,
    "unit": "minutes",
    "type": "WORKFLOW_STARTED",
    "task_id": "string",
    "phase_id": "string"
  },
  "assigned_to": ["string"],
  "assignee_sync": "follow_attribute",
  "available_in_ecp": true,
  "additional_triggers": [
    {
      "id": "string",
      "type": "manual",
      "entity_schema": "string"
    },
    {
      "id": "string",
      "type": "automation",
      "automation_id": "string",
      "input_entity": "thread",
      "trigger_config": [],
      "duplicated_automation_id": "string"
    }
  ],
  "phases": [
    {
      "id": "string",
      "name": "string",
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "taxonomies": ["string"]
    }
  ],
  "stages": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "entry_node_id": "string",
      "cut_edge_ids": ["string"],
      "color": "string",
      "portal_names": {},
      "portal_descriptions": {}
    }
  ],
  "tasks": [
    {
      "id": "string",
      "name": "string",
      "description": {},
      "journey": {},
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "start_date": "2021-04-27T12:00:00.000Z",
      "start_date_config": {},
      "on_hold_config": {},
      "requirements": [],
      "required": false,
      "only_assignee_can_complete": true,
      "subtasks": [],
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "ecp": {},
      "installer": {},
      "partner": {},
      "audience_order": ["description"],
      "taxonomies": ["string"],
      "phase_id": "string",
      "task_type": "MANUAL"
    },
    {
      "id": "string",
      "name": "string",
      "description": {},
      "journey": {},
      "due_date": "2021-04-27T12:00:00.000Z",
      "due_date_config": {},
      "start_date": "2021-04-27T12:00:00.000Z",
      "start_date_config": {},
      "on_hold_config": {},
      "requirements": [],
      "required": false,
      "only_assignee_can_complete": true,
      "subtasks": [],
      "assigned_to": ["string"],
      "assignee_sync": "follow_attribute",
      "ecp": {},
      "installer": {},
      "partner": {},
      "audience_order": ["description"],
      "taxonomies": ["string"],
      "phase_id": "string",
      "task_type": "MANUAL",
      "automation_config": {},
      "on_failure": "stop",
      "trigger_mode": "manual",
      "schedule": {},
      "created_automatically": false
    }
  ],
  "edges": [
    {
      "id": "string",
      "from_id": "string",
      "to_id": "string",
      "condition_id": "string",
      "loop_id": "string",
      "none_met": true
    }
  ],
  "closing_reasons": [
    {
      "id": "string",
      "title": "string",
      "status": "ACTIVE",
      "categoryId": "c9wq81x",
      "category": {},
      "lastUpdateTime": "string",
      "creationTime": "string"
    }
  ],
  "entity_sync": [
    {
      "trigger": {},
      "target": {},
      "value": {}
    }
  ],
  "taxonomies": ["string"],
  "singleClosingReasonSelection": true,
  "_manifest": ["string"],
  "linear": true,
  "context_settings": {
    "visibility": "entity_views",
    "main_context": {
      "schema": "string",
      "relation_labels": ["string"]
    },
    "displays": [
      {}
    ]
  },
  "limit_warnings": [
    {
      "i18nKey": "string",
      "message": "string",
      "max": 0,
      "current": 0,
      "node_id": "string",
      "task_name": "string",
      "branch_name": "string",
      "param_name": "string",
      "path": []
    }
  ],
  "structural_warnings": [
    {
      "i18nKey": "string",
      "message": "string",
      "node_id": "string",
      "edge_id": "string",
      "path": []
    }
  ],
  "keep_task_automations_in_sync": true,
  "protected": true,
  "max_starts_per_minute": 1,
  "revision_id": "string",
  "published_at": "string",
  "published_by": "string",
  "disable_details": {
    "disabled_by": "system",
    "reason": "hot_flow",
    "disabled_at": "2026-11-24T12:01:13.000Z",
    "max_starts_per_minute": 1
  }
}
```

</details>

---

### `getDefinition`

Get specific Definition by id from the Organization.

`GET /v1/workflows/definitions/{definitionId}`

```ts
const { data } = await client.getDefinition({
  definitionId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "creationTime": "2021-04-27T12:01:13.000Z",
  "enabled": true,
  "lastUpdateTime": "2021-04-27T12:01:13.000Z",
  "dueDate": "2021-04-27T12:00:00.000Z",
  "dynamicDueDate": {
    "numberOfUnits": 0,
    "timePeriod": "minutes",
    "actionTypeCondition": "WORKFLOW_STARTED",
    "stepId": "string",
    "phaseId": "string"
  },
  "userIds": [0],
  "assignedTo": ["string"],
  "enableECPWorkflow": true,
  "flow": [
    {
      "id": "string",
      "name": "string",
      "order": 0,
      "type": "STEP",
      "dueDate": "2021-04-27T12:00:00.000Z",
      "dynamicDueDate": {},
      "assignedTo": ["string"],
      "steps": [],
      "taxonomies": ["string"]
    },
    {
      "id": "string",
      "name": "string",
      "description": {},
      "executionType": "MANUAL",
      "automationConfig": {},
      "journey": {},
      "order": 0,
      "dueDate": "2021-04-27T12:00:00.000Z",
      "dynamicDueDate": {},
      "userIds": [0],
      "requirements": [],
      "assignedTo": ["string"],
      "type": "STEP",
      "ecp": {},
      "installer": {},
      "partner": {},
      "taxonomies": ["string"]
    }
  ],
  "closingReasons": [
    {
      "id": "x739cew"
    }
  ],
  "updateEntityAttributes": [
    {
      "source": "workflow_status",
      "target": {}
    }
  ],
  "taxonomies": ["string"],
  "singleClosingReasonSelection": true,
  "_manifest": ["string"]
}
```

</details>

---

### `updateDefinition`

Update Workflow Definition.

`PUT /v1/workflows/definitions/{definitionId}`

```ts
const { data } = await client.updateDefinition(
  {
    definitionId: 'example',
  },
  {
    id: 'string',
    name: 'string',
    description: 'string',
    creationTime: '2021-04-27T12:01:13.000Z',
    enabled: true,
    lastUpdateTime: '2021-04-27T12:01:13.000Z',
    dueDate: '2021-04-27T12:00:00.000Z',
    dynamicDueDate: {
      numberOfUnits: 0,
      timePeriod: 'minutes',
      actionTypeCondition: 'WORKFLOW_STARTED',
      stepId: 'string',
      phaseId: 'string'
    },
    userIds: [0],
    assignedTo: ['string'],
    enableECPWorkflow: true,
    flow: [
      {
        id: 'string',
        name: 'string',
        order: 0,
        type: 'STEP',
        dueDate: '2021-04-27T12:00:00.000Z',
        dynamicDueDate: { /* ... */ },
        assignedTo: ['string'],
        steps: [ /* ... */ ],
        taxonomies: ['string']
      },
      {
        id: 'string',
        name: 'string',
        description: { /* ... */ },
        executionType: 'MANUAL',
        automationConfig: { /* ... */ },
        journey: { /* ... */ },
        order: 0,
        dueDate: '2021-04-27T12:00:00.000Z',
        dynamicDueDate: { /* ... */ },
        userIds: [0],
        requirements: [ /* ... */ ],
        assignedTo: ['string'],
        type: 'STEP',
        ecp: { /* ... */ },
        installer: { /* ... */ },
        partner: { /* ... */ },
        taxonomies: ['string']
      }
    ],
    closingReasons: [
      {
        id: 'x739cew'
      }
    ],
    updateEntityAttributes: [
      {
        source: 'workflow_status',
        target: { /* ... */ }
      }
    ],
    taxonomies: ['string'],
    singleClosingReasonSelection: true,
    _manifest: ['string']
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "creationTime": "2021-04-27T12:01:13.000Z",
  "enabled": true,
  "lastUpdateTime": "2021-04-27T12:01:13.000Z",
  "dueDate": "2021-04-27T12:00:00.000Z",
  "dynamicDueDate": {
    "numberOfUnits": 0,
    "timePeriod": "minutes",
    "actionTypeCondition": "WORKFLOW_STARTED",
    "stepId": "string",
    "phaseId": "string"
  },
  "userIds": [0],
  "assignedTo": ["string"],
  "enableECPWorkflow": true,
  "flow": [
    {
      "id": "string",
      "name": "string",
      "order": 0,
      "type": "STEP",
      "dueDate": "2021-04-27T12:00:00.000Z",
      "dynamicDueDate": {},
      "assignedTo": ["string"],
      "steps": [],
      "taxonomies": ["string"]
    },
    {
      "id": "string",
      "name": "string",
      "description": {},
      "executionType": "MANUAL",
      "automationConfig": {},
      "journey": {},
      "order": 0,
      "dueDate": "2021-04-27T12:00:00.000Z",
      "dynamicDueDate": {},
      "userIds": [0],
      "requirements": [],
      "assignedTo": ["string"],
      "type": "STEP",
      "ecp": {},
      "installer": {},
      "partner": {},
      "taxonomies": ["string"]
    }
  ],
  "closingReasons": [
    {
      "id": "x739cew"
    }
  ],
  "updateEntityAttributes": [
    {
      "source": "workflow_status",
      "target": {}
    }
  ],
  "taxonomies": ["string"],
  "singleClosingReasonSelection": true,
  "_manifest": ["string"]
}
```

</details>

---

### `deleteDefinition`

Delete Workflow Definition.

`DELETE /v1/workflows/definitions/{definitionId}`

```ts
const { data } = await client.deleteDefinition({
  definitionId: 'example',
})
```

---

### `getAllClosingReasons`

Get all Closing Reasons defined in the organization by default all Active.

`GET /v1/workflows/closing-reasons`

```ts
const { data } = await client.getAllClosingReasons({
  includeInactive: true,
})
```

<details>
<summary>Response</summary>

```json
{
  "reasons": [
    {
      "id": "string",
      "title": "string",
      "status": "ACTIVE",
      "categoryId": "c9wq81x",
      "category": {
        "id": "string",
        "title": "string"
      },
      "lastUpdateTime": "string",
      "creationTime": "string"
    }
  ]
}
```

</details>

---

### `createClosingReason`

A created Closing Reason is stored for the organization and will be displayed in the library of reasons.

`POST /v1/workflows/closing-reasons`

```ts
const { data } = await client.createClosingReason(
  null,
  {
    id: 'string',
    title: 'string',
    status: 'ACTIVE',
    categoryId: 'c9wq81x',
    category: {
      id: 'string',
      title: 'string'
    },
    lastUpdateTime: 'string',
    creationTime: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "title": "string",
  "status": "ACTIVE",
  "categoryId": "c9wq81x",
  "category": {
    "id": "string",
    "title": "string"
  },
  "lastUpdateTime": "string",
  "creationTime": "string"
}
```

</details>

---

### `getClosingReason`

Get specific closing reason by id from the organisation.

`GET /v2/workflows/closing-reasons/{reasonId}`

```ts
const { data } = await client.getClosingReason({
  reasonId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "title": "string",
  "status": "ACTIVE",
  "categoryId": "c9wq81x",
  "category": {
    "id": "string",
    "title": "string"
  },
  "lastUpdateTime": "string",
  "creationTime": "string"
}
```

</details>

---

### `updateClosingReason`

Update an existing closing reason

`PATCH /v2/workflows/closing-reasons/{reasonId}`

```ts
const { data } = await client.updateClosingReason(
  {
    reasonId: 'example',
  },
  {
    id: 'string',
    title: 'string',
    status: 'ACTIVE',
    categoryId: 'c9wq81x',
    category: {
      id: 'string',
      title: 'string'
    },
    lastUpdateTime: 'string',
    creationTime: 'string'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "title": "string",
  "status": "ACTIVE",
  "categoryId": "c9wq81x",
  "category": {
    "id": "string",
    "title": "string"
  },
  "lastUpdateTime": "string",
  "creationTime": "string"
}
```

</details>

---

### `deleteClosingReason`

Permanently delete a closing reason (Using INACTIVE status is recommended instead)

`DELETE /v2/workflows/closing-reasons/{reasonId}`

```ts
const { data } = await client.deleteClosingReason({
  reasonId: 'example',
})
```

---

### `changeReasonStatus`

Change the status of a Closing Reason (eg. ACTIVE to INACTIVE).

`PATCH /v1/workflows/closing-reasons/{reasonId}`

```ts
const { data } = await client.changeReasonStatus(
  {
    reasonId: 'example',
  },
  {
    status: 'ACTIVE'
  },
)
```

---

### `getAllClosingReasonCategories`

Get all closing reason categories defined in the organization.

`GET /v1/workflows/closing-reason-categories`

```ts
const { data } = await client.getAllClosingReasonCategories()
```

<details>
<summary>Response</summary>

```json
{
  "categories": [
    {
      "id": "string",
      "title": "Wirtschaftlichkeit",
      "lastUpdateTime": "string",
      "creationTime": "string"
    }
  ]
}
```

</details>

---

### `createClosingReasonCategory`

Create a category that closing reasons can be grouped under. Titles are unique per organization, ignoring case and surrounding whitespace.

`POST /v1/workflows/closing-reason-categories`

```ts
const { data } = await client.createClosingReasonCategory(
  null,
  {
    title: 'Wirtschaftlichkeit'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "title": "Wirtschaftlichkeit",
  "lastUpdateTime": "string",
  "creationTime": "string"
}
```

</details>

---

### `getClosingReasonCategory`

Get a closing reason category by id.

`GET /v1/workflows/closing-reason-categories/{categoryId}`

```ts
const { data } = await client.getClosingReasonCategory({
  categoryId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "title": "Wirtschaftlichkeit",
  "lastUpdateTime": "string",
  "creationTime": "string"
}
```

</details>

---

### `updateClosingReasonCategory`

Rename a closing reason category. Running flows keep the title they started with.

`PATCH /v1/workflows/closing-reason-categories/{categoryId}`

```ts
const { data } = await client.updateClosingReasonCategory(
  {
    categoryId: 'example',
  },
  {
    title: 'Wirtschaftlichkeit'
  },
)
```

<details>
<summary>Response</summary>

```json
{
  "id": "string",
  "title": "Wirtschaftlichkeit",
  "lastUpdateTime": "string",
  "creationTime": "string"
}
```

</details>

---

### `deleteClosingReasonCategory`

Delete a closing reason category. Its reasons are kept and lose their category.

`DELETE /v1/workflows/closing-reason-categories/{categoryId}`

```ts
const { data } = await client.deleteClosingReasonCategory({
  categoryId: 'example',
})
```

---

### `getWorkflowClosingReasons`

Returns all closing reasons defined for the workflow.

`GET /v1/workflows/definitions/{definitionId}/closing-reasons`

```ts
const { data } = await client.getWorkflowClosingReasons({
  definitionId: 'example',
})
```

<details>
<summary>Response</summary>

```json
{
  "reasons": [
    {
      "id": "x739cew"
    }
  ]
}
```

</details>

---

### `setWorkflowClosingReasons`

Sets which closing reasons are defined for this workflow, based on the entire closing reasons catalog.

`PATCH /v1/workflows/definitions/{definitionId}/closing-reasons`

```ts
const { data } = await client.setWorkflowClosingReasons(
  {
    definitionId: 'example',
  },
  {
    reasons: [
      {
        id: 'x739cew'
      }
    ]
  },
)
```

---

## Schemas

### `FlowTemplateBase`

Base schema for V2 flow templates. A flow template defines the structure of a workflow
including phases, tasks, edges, triggers, and other configuration. Flow templates serve
as blueprints that can be instantiated as flow executions.


```ts
type FlowTemplateBase = {
  id?: string
  org_id?: string
  name: string
  description?: string
  portal_titles?: {
    ecp?: string
    installer?: string
  }
  trigger?: {
    id?: string
    type: "manual"
    entity_schema?: string
  } | {
    id?: string
    type: "automation"
    automation_id?: string
    input_entity?: "thread" | "first_email" | "last_email"
    trigger_config?: Array<{
      type: { ... }
      configuration?: { ... }
    }>
    duplicated_automation_id?: string
  } | {
    id?: string
    type: "journey_submission"
    journey_id: string
    journey_name?: string
    automation_id?: string
  } | {
    id?: string
    type: "journey_automation"
    entity_schema?: string
  } | {
    id?: string
    type: "schedule"
    entity_schema: string
    schedule: {
      attribute: { ... }
      offset: { ... }
    }
  }
  enabled?: boolean
  version?: "v1" | "v2" | "v3"
  created_at?: string
  updated_at?: string
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  available_in_ecp?: boolean
  additional_triggers?: Array<{
    id?: string
    type: "manual"
    entity_schema?: string
  } | {
    id?: string
    type: "automation"
    automation_id?: string
    input_entity?: "thread" | "first_email" | "last_email"
    trigger_config?: Array<{
      type: { ... }
      configuration?: { ... }
    }>
    duplicated_automation_id?: string
  } | {
    id?: string
    type: "journey_submission"
    journey_id: string
    journey_name?: string
    automation_id?: string
  } | {
    id?: string
    type: "journey_automation"
    entity_schema?: string
  } | {
    id?: string
    type: "schedule"
    entity_schema: string
    schedule: {
      attribute: { ... }
      offset: { ... }
    }
  }>
  phases?: Array<{
    id: string
    name: string
    due_date?: string
    due_date_config?: {
      duration: { ... }
      unit: { ... }
  // ...
}
```

### `FlowDisableDetails`

Why and when the system disabled the flow. Written only by the system when it disables the flow (hot-flow protection), removed as soon as the flow is enabled again, and kept while the flow stays disabled. Ignored in requests: create, update, duplicate, draft saves and publishes never set it, and cre

```ts
type FlowDisableDetails = {
  disabled_by: "system"
  reason: "hot_flow"
  disabled_at: string // date-time
  max_starts_per_minute: number
}
```

### `FlowLimitWarning`

A configuration limit that the flow currently exceeds. Returned by the get-flow endpoint and by create/update responses so the UI can show a non-blocking banner. Size/count limit violations never cause a 400 — only structural errors do. The flow remains fully usable; users are encouraged to bring va

```ts
type FlowLimitWarning = {
  i18nKey: string
  message: string
  max: number
  current?: number
  node_id?: string
  task_name?: string
  branch_name?: string
  param_name?: string
  path: unknown[]
}
```

### `FlowStructuralWarning`

A structural problem the flow has that does not block a save. Returned by the get-flow endpoint and by create/update responses. Today the only one is errors.loop_id_after_exit: a loop connection can be reached from its loop's exit branch, so leaving the loop leads back into it.

```ts
type FlowStructuralWarning = {
  i18nKey: string
  message: string
  node_id?: string
  edge_id?: string
  path: unknown[]
}
```

### `FlowValidationResult`

What a save of a flow template would do with it, from `validateFlowTemplate`.

```ts
type FlowValidationResult = {
  valid: boolean
  issues: Array<{
    code: string
    severity: "error" | "warning"
    message: string
    path: unknown[]
    node_id?: string
    edge_id?: string
    suggestion?: string
  }>
  warnings: Array<{
    code: string
    severity: "error" | "warning"
    message: string
    path: unknown[]
    node_id?: string
    edge_id?: string
    suggestion?: string
  }>
  changes: Array<{
    code: string
    count: number
  }>
}
```

### `FlowValidationIssue`

One problem found in a flow template.

```ts
type FlowValidationIssue = {
  code: string
  severity: "error" | "warning"
  message: string
  path: unknown[]
  node_id?: string
  edge_id?: string
  suggestion?: string
}
```

### `FlowValidationChange`

One kind of change a save would make to a flow template before storing it.

```ts
type FlowValidationChange = {
  code: string
  count: number
}
```

### `FlowTemplate`

```ts
type FlowTemplate = {
  id?: string
  org_id?: string
  name: string
  description?: string
  portal_titles?: {
    ecp?: string
    installer?: string
  }
  trigger?: {
    id?: string
    type: "manual"
    entity_schema?: string
  } | {
    id?: string
    type: "automation"
    automation_id?: string
    input_entity?: "thread" | "first_email" | "last_email"
    trigger_config?: Array<{
      type: { ... }
      configuration?: { ... }
    }>
    duplicated_automation_id?: string
  } | {
    id?: string
    type: "journey_submission"
    journey_id: string
    journey_name?: string
    automation_id?: string
  } | {
    id?: string
    type: "journey_automation"
    entity_schema?: string
  } | {
    id?: string
    type: "schedule"
    entity_schema: string
    schedule: {
      attribute: { ... }
      offset: { ... }
    }
  }
  enabled?: boolean
  version?: "v1" | "v2" | "v3"
  created_at?: string
  updated_at?: string
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  available_in_ecp?: boolean
  additional_triggers?: Array<{
    id?: string
    type: "manual"
    entity_schema?: string
  } | {
    id?: string
    type: "automation"
    automation_id?: string
    input_entity?: "thread" | "first_email" | "last_email"
    trigger_config?: Array<{
      type: { ... }
      configuration?: { ... }
    }>
    duplicated_automation_id?: string
  } | {
    id?: string
    type: "journey_submission"
    journey_id: string
    journey_name?: string
    automation_id?: string
  } | {
    id?: string
    type: "journey_automation"
    entity_schema?: string
  } | {
    id?: string
    type: "schedule"
    entity_schema: string
    schedule: {
      attribute: { ... }
      offset: { ... }
    }
  }>
  phases?: Array<{
    id: string
    name: string
    due_date?: string
    due_date_config?: {
      duration: { ... }
      unit: { ... }
  // ...
}
```

### `FlowRevisionMetadata`

A revision of a flow, without its content.

```ts
type FlowRevisionMetadata = {
  revision_id: string
  created_at: string // date-time
  created_by: string
  source: "builder" | "api" | "blueprint_sync" | "system"
  parent_revision_id?: string
  is_base: boolean
  name?: string
  description?: string
  published_at?: string // date-time
  published_by?: string
}
```

### `FlowRevision`

```ts
type FlowRevision = {
  revision_id: string
  created_at: string // date-time
  created_by: string
  source: "builder" | "api" | "blueprint_sync" | "system"
  parent_revision_id?: string
  is_base: boolean
  name?: string
  description?: string
  published_at?: string // date-time
  published_by?: string
  flow: {
    id?: string
    org_id?: string
    name: string
    description?: string
    portal_titles?: {
      ecp?: { ... }
      installer?: { ... }
    }
    trigger?: {
      id?: { ... }
      type: { ... }
      entity_schema?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      automation_id?: { ... }
      input_entity?: { ... }
      trigger_config?: { ... }
      duplicated_automation_id?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      journey_id: { ... }
      journey_name?: { ... }
      automation_id?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      entity_schema?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      entity_schema: { ... }
      schedule: { ... }
    }
    enabled?: boolean
    version?: "v1" | "v2" | "v3"
    created_at?: string
    updated_at?: string
    due_date?: string
    due_date_config?: {
      duration: { ... }
      unit: { ... }
      type: { ... }
      task_id?: { ... }
      phase_id?: { ... }
    }
    assigned_to?: Array<string | {
      variable: { ... }
      value?: { ... }
    }>
    assignee_sync?: "follow_attribute" | "fill_empty"
    available_in_ecp?: boolean
    additional_triggers?: Array<{
      id?: { ... }
      type: { ... }
      entity_schema?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      automation_id?: { ... }
      input_entity?: { ... }
      trigger_config?: { ... }
      duplicated_automation_id?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      journey_id: { ... }
      journey_name?: { ... }
      automation_id?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      entity_schema?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      entity_schema: { ... }
      schedule: { ... }
    }>
    phases?: Array<{
      id: { ... }
      name: { ... }
      due_date?: { ... }
      due_date_config?: { ... }
      assigned_to?: { ... }
      assignee_sync?: { ... }
      taxonomies?: { ... }
  // ...
}
```

### `FlowRevisionList`

```ts
type FlowRevisionList = {
  results: Array<{
    revision_id: string
    created_at: string // date-time
    created_by: string
    source: "builder" | "api" | "blueprint_sync" | "system"
    parent_revision_id?: string
    is_base: boolean
    name?: string
    description?: string
    published_at?: string // date-time
    published_by?: string
  }>
  next_cursor?: string
  meta: {
    latest_revision_id?: string
    published_revision_id?: string
    previous_published_revision_id?: string
    base_revision_id?: string
  }
}
```

### `CreateFlowRevisionReq`

```ts
type CreateFlowRevisionReq = {
  parent_revision_id?: string
  publish?: {
    name?: string
    description?: string
    expected_published_revision_id?: string
    force?: boolean
  }
}
```

### `PublishSavedRevisionReq`

Publishes the saved revision in the same request.

```ts
type PublishSavedRevisionReq = {
  name?: string
  description?: string
  expected_published_revision_id?: string
  force?: boolean
}
```

### `PublishFlowRevisionReq`

```ts
type PublishFlowRevisionReq = {
  revision_id: string
  name?: string
  description?: string
  expected_published_revision_id?: string
  force?: boolean
}
```

### `Version`

Version of the workflow schema.

- `v1` – *Deprecated*. The initial version of workflows with limited structure and automation capabilities.
- `v2` – Linear workflows. Supports sequential task execution with basic automation triggers.
- `v3` – Advanced workflows. Adds support for branching logic (co

```ts
type Version = "v1" | "v2" | "v3"
```

### `Trigger`

```ts
type Trigger = {
  id?: string
  type: "manual"
  entity_schema?: string
} | {
  id?: string
  type: "automation"
  automation_id?: string
  input_entity?: "thread" | "first_email" | "last_email"
  trigger_config?: Array<{
    type: string
    configuration?: Record<string, unknown>
  }>
  duplicated_automation_id?: string
} | {
  id?: string
  type: "journey_submission"
  journey_id: string
  journey_name?: string
  automation_id?: string
} | {
  id?: string
  type: "journey_automation"
  entity_schema?: string
} | {
  id?: string
  type: "schedule"
  entity_schema: string
  schedule: {
    attribute: string
    offset: {
      value: { ... }
      unit: { ... }
      direction: { ... }
    }
  }
}
```

### `ManualTrigger`

```ts
type ManualTrigger = {
  id?: string
  type: "manual"
  entity_schema?: string
}
```

### `AutomationTrigger`

```ts
type AutomationTrigger = {
  id?: string
  type: "automation"
  automation_id?: string
  input_entity?: "thread" | "first_email" | "last_email"
  trigger_config?: Array<{
    type: string
    configuration?: Record<string, unknown>
  }>
  duplicated_automation_id?: string
}
```

### `ScheduleTrigger`

Starts the flow for a record of `entity_schema` on a date attribute of that record, or a number of days, weeks or months before or after it (AL-3800). Only the published version of a flow is scheduled: when a revision goes live its schedule triggers are registered with the execution service, and a r

```ts
type ScheduleTrigger = {
  id?: string
  type: "schedule"
  entity_schema: string
  schedule: {
    attribute: string
    offset: {
      value: { ... }
      unit: { ... }
      direction: { ... }
    }
  }
}
```

### `ScheduledRunsSummary`

```ts
type ScheduledRunsSummary = {
  pending: number
  paused: number
  next_start_at: string // date-time
}
```

### `TriggerSchedule`

```ts
type TriggerSchedule = {
  attribute: string
  offset: {
    value: number
    unit: "days" | "weeks" | "months"
    direction: "before" | "after"
  }
}
```

### `TriggerScheduleOffset`

When the flow starts, relative to the date. `value` 0 starts it on the date.

```ts
type TriggerScheduleOffset = {
  value: number
  unit: "days" | "weeks" | "months"
  direction: "before" | "after"
}
```

### `JourneyAutomationTrigger`

```ts
type JourneyAutomationTrigger = {
  id?: string
  type: "journey_automation"
  entity_schema?: string
}
```

### `JourneySubmissionTrigger`

```ts
type JourneySubmissionTrigger = {
  id?: string
  type: "journey_submission"
  journey_id: string
  journey_name?: string
  automation_id?: string
}
```

### `CreateFlowTemplate`

```ts
type CreateFlowTemplate = {
  id?: string
  org_id?: string
  name: string
  description?: string
  portal_titles?: {
    ecp?: string
    installer?: string
  }
  trigger?: {
    id?: string
    type: "manual"
    entity_schema?: string
  } | {
    id?: string
    type: "automation"
    automation_id?: string
    input_entity?: "thread" | "first_email" | "last_email"
    trigger_config?: Array<{
      type: { ... }
      configuration?: { ... }
    }>
    duplicated_automation_id?: string
  } | {
    id?: string
    type: "journey_submission"
    journey_id: string
    journey_name?: string
    automation_id?: string
  } | {
    id?: string
    type: "journey_automation"
    entity_schema?: string
  } | {
    id?: string
    type: "schedule"
    entity_schema: string
    schedule: {
      attribute: { ... }
      offset: { ... }
    }
  }
  enabled?: boolean
  version?: "v1" | "v2" | "v3"
  created_at?: string
  updated_at?: string
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  available_in_ecp?: boolean
  additional_triggers?: Array<{
    id?: string
    type: "manual"
    entity_schema?: string
  } | {
    id?: string
    type: "automation"
    automation_id?: string
    input_entity?: "thread" | "first_email" | "last_email"
    trigger_config?: Array<{
      type: { ... }
      configuration?: { ... }
    }>
    duplicated_automation_id?: string
  } | {
    id?: string
    type: "journey_submission"
    journey_id: string
    journey_name?: string
    automation_id?: string
  } | {
    id?: string
    type: "journey_automation"
    entity_schema?: string
  } | {
    id?: string
    type: "schedule"
    entity_schema: string
    schedule: {
      attribute: { ... }
      offset: { ... }
    }
  }>
  phases?: Array<{
    id: string
    name: string
    due_date?: string
    due_date_config?: {
      duration: { ... }
      unit: { ... }
  // ...
}
```

### `SearchFlowTemplates`

```ts
type SearchFlowTemplates = {
  name?: string
  definition_id?: string
  trigger_type?: "journey_submission" | "manual" | "automation" | "schedule"
  enabled?: boolean
  manual_trigger_entity_schema?: string
  from?: number
  size?: number
  sort_by?: "created_at" | "updated_at" | "name" | "enabled" | "id"
  sort_order?: "asc" | "desc"
}
```

### `FlowTemplatesList`

```ts
type FlowTemplatesList = {
  results: Array<{
    id?: string
    org_id?: string
    name: string
    description?: string
    portal_titles?: {
      ecp?: { ... }
      installer?: { ... }
    }
    trigger?: {
      id?: { ... }
      type: { ... }
      entity_schema?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      automation_id?: { ... }
      input_entity?: { ... }
      trigger_config?: { ... }
      duplicated_automation_id?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      journey_id: { ... }
      journey_name?: { ... }
      automation_id?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      entity_schema?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      entity_schema: { ... }
      schedule: { ... }
    }
    enabled?: boolean
    version?: "v1" | "v2" | "v3"
    created_at?: string
    updated_at?: string
    due_date?: string
    due_date_config?: {
      duration: { ... }
      unit: { ... }
      type: { ... }
      task_id?: { ... }
      phase_id?: { ... }
    }
    assigned_to?: Array<string | {
      variable: { ... }
      value?: { ... }
    }>
    assignee_sync?: "follow_attribute" | "fill_empty"
    available_in_ecp?: boolean
    additional_triggers?: Array<{
      id?: { ... }
      type: { ... }
      entity_schema?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      automation_id?: { ... }
      input_entity?: { ... }
      trigger_config?: { ... }
      duplicated_automation_id?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      journey_id: { ... }
      journey_name?: { ... }
      automation_id?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      entity_schema?: { ... }
    } | {
      id?: { ... }
      type: { ... }
      entity_schema: { ... }
      schedule: { ... }
    }>
    phases?: Array<{
      id: { ... }
      name: { ... }
      due_date?: { ... }
      due_date_config?: { ... }
      assigned_to?: { ... }
      assignee_sync?: { ... }
      taxonomies?: { ... }
    }>
    stages?: Array<{
      id: { ... }
      name: { ... }
      description?: { ... }
      entry_node_id?: { ... }
      cut_edge_ids?: { ... }
      color?: { ... }
      portal_names?: { ... }
      portal_descriptions?: { ... }
  // ...
}
```

### `FlowTemplateId`

Short unique id (length 8) to identify the Flow Template.

```ts
type FlowTemplateId = string
```

### `Task`

```ts
type Task = {
  id: string
  name: string
  description?: {
    enabled?: boolean
    value?: string
  }
  journey?: {
    id?: string
    journeyId?: string
    name?: string
    portal_button_label?: string
    complete_task_automatically?: boolean
    journey_submission_required?: boolean
    context_parameters?: Array<{
      key: { ... }
      value: { ... }
    }>
    ai_prefill?: {
      enabled?: { ... }
      source?: { ... }
      extraction_fields?: { ... }
      mappings?: { ... }
      min_confidence?: { ... }
      instructions?: { ... }
    }
  }
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  start_date?: string
  start_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "THIS_TASK_LAST_COMPLETED"
    task_id?: string
  }
  on_hold_config?: {
    resume_after?: {
      duration: { ... }
      unit: { ... }
    }
    reason?: "disabled" | "optional" | "required"
    reason_input?: "text" | "options" | "options_and_text"
    reason_options?: Array<{
      id: { ... }
      label: { ... }
    }>
  }
  requirements?: Array<{
    task_id?: string
    phase_id?: string
    when: "TASK_FINISHED" | "PHASE_FINISHED"
  }>
  required?: boolean
  only_assignee_can_complete?: boolean
  subtasks?: Array<{
    id: string
    name?: string
    party: "description" | "ecp" | "installer" | "partner"
    required?: boolean
  }>
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  ecp?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
  }
  installer?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
  // ...
}
```

### `ManualTask`

```ts
type ManualTask = {
  id: string
  name: string
  description?: {
    enabled?: boolean
    value?: string
  }
  journey?: {
    id?: string
    journeyId?: string
    name?: string
    portal_button_label?: string
    complete_task_automatically?: boolean
    journey_submission_required?: boolean
    context_parameters?: Array<{
      key: { ... }
      value: { ... }
    }>
    ai_prefill?: {
      enabled?: { ... }
      source?: { ... }
      extraction_fields?: { ... }
      mappings?: { ... }
      min_confidence?: { ... }
      instructions?: { ... }
    }
  }
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  start_date?: string
  start_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "THIS_TASK_LAST_COMPLETED"
    task_id?: string
  }
  on_hold_config?: {
    resume_after?: {
      duration: { ... }
      unit: { ... }
    }
    reason?: "disabled" | "optional" | "required"
    reason_input?: "text" | "options" | "options_and_text"
    reason_options?: Array<{
      id: { ... }
      label: { ... }
    }>
  }
  requirements?: Array<{
    task_id?: string
    phase_id?: string
    when: "TASK_FINISHED" | "PHASE_FINISHED"
  }>
  required?: boolean
  only_assignee_can_complete?: boolean
  subtasks?: Array<{
    id: string
    name?: string
    party: "description" | "ecp" | "installer" | "partner"
    required?: boolean
  }>
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  ecp?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
  }
  installer?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
  // ...
}
```

### `AutomationTask`

```ts
type AutomationTask = {
  id: string
  name: string
  description?: {
    enabled?: boolean
    value?: string
  }
  journey?: {
    id?: string
    journeyId?: string
    name?: string
    portal_button_label?: string
    complete_task_automatically?: boolean
    journey_submission_required?: boolean
    context_parameters?: Array<{
      key: { ... }
      value: { ... }
    }>
    ai_prefill?: {
      enabled?: { ... }
      source?: { ... }
      extraction_fields?: { ... }
      mappings?: { ... }
      min_confidence?: { ... }
      instructions?: { ... }
    }
  }
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  start_date?: string
  start_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "THIS_TASK_LAST_COMPLETED"
    task_id?: string
  }
  on_hold_config?: {
    resume_after?: {
      duration: { ... }
      unit: { ... }
    }
    reason?: "disabled" | "optional" | "required"
    reason_input?: "text" | "options" | "options_and_text"
    reason_options?: Array<{
      id: { ... }
      label: { ... }
    }>
  }
  requirements?: Array<{
    task_id?: string
    phase_id?: string
    when: "TASK_FINISHED" | "PHASE_FINISHED"
  }>
  required?: boolean
  only_assignee_can_complete?: boolean
  subtasks?: Array<{
    id: string
    name?: string
    party: "description" | "ecp" | "installer" | "partner"
    required?: boolean
  }>
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  ecp?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
  }
  installer?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
  // ...
}
```

### `AutomationFailurePolicy`

What the flow does when this automation ends in a failed state. `stop` waits on the failed task until it is retried or skipped. `continue` proceeds to the next task. An absent value means `stop`.

```ts
type AutomationFailurePolicy = "stop" | "continue"
```

### `AutomationConfig`

Configuration for automation execution to run

```ts
type AutomationConfig = {
  flow_id?: string
  action_config?: {
    type: string
    config?: Record<string, unknown>
  }
  duplicated_flow_id?: string
  action_definition?: {
    type: string
    config?: Record<string, unknown>
  }
  legacy_definition?: {
    actions?: Record<string, unknown>[]
    conditions?: Record<string, unknown>[]
    schedules?: Record<string, unknown>[]
    loops?: Record<string, unknown>[]
  }
  input_context?: {
    source: "main_context" | "task" | "trigger" | "linked_entity"
    task_id?: string
    trigger_id?: string
    rule_id?: string
    schema?: string
    with_relations?: boolean
    also_pass?: Array<{
      source: { ... }
    } | {
      source: { ... }
      task_id: { ... }
    } | {
      source: { ... }
      rule_id: { ... }
      schema: { ... }
    }>
  }
  output_context?: {
    set_as_primary?: boolean
    attach_to_contexts?: boolean
  }
  eligible_closing_reason_ids?: string[]
  email_review?: {
    enabled?: boolean
    allow_document_selection?: boolean
    allow_subject_and_body_edit?: boolean
  }
  allow_execution_note?: boolean
}
```

### `EmailReviewConfig`

Whether the person running a semi-automated send-email step may adjust the email before it goes out, and what they may adjust. Meaningful only on a task a person triggers — the engine's own dispatch has nobody to review — so the template healer clears it from an `automatic` task. With `enabled` fals

```ts
type EmailReviewConfig = {
  enabled?: boolean
  allow_document_selection?: boolean
  allow_subject_and_body_edit?: boolean
}
```

### `LegacyAutomationDefinition`

The task's automation when it is more than one plain action: several actions, or conditions, schedules or loops. Set from the automation `flow_id` points to on every save. Read from a request as described on `action_definition`.

```ts
type LegacyAutomationDefinition = {
  actions?: Record<string, unknown>[]
  conditions?: Record<string, unknown>[]
  schedules?: Record<string, unknown>[]
  loops?: Record<string, unknown>[]
}
```

### `AutomationInputContext`

Optional. Source of the entity fed into this automation task. If omitted, the run's current main context is used.


```ts
type AutomationInputContext = {
  source: "main_context" | "task" | "trigger" | "linked_entity"
  task_id?: string
  trigger_id?: string
  rule_id?: string
  schema?: string
  with_relations?: boolean
  also_pass?: Array<{
    source: "main_context"
  } | {
    source: "task"
    task_id: string
  } | {
    source: "linked_entity"
    rule_id: string
    schema: string
  }>
}
```

### `AutomationInputExtraContextRef`

One of the run's own entities. `main_context` = the run's current main context.


```ts
type AutomationInputExtraContextRef = {
  source: "main_context"
}
```

### `AutomationInputExtraTaskRef`

Every entity produced by an upstream task.

```ts
type AutomationInputExtraTaskRef = {
  source: "task"
  task_id: string
}
```

### `AutomationInputExtraLinkedEntityRef`

Every entity a display rule of the flow's Contexts settings finds by relation (an additional entity), resolved from the run's main context when the task runs. The rule must be one the workflow uses (`attach_to_contexts`). A rule matching nothing passes nothing.


```ts
type AutomationInputExtraLinkedEntityRef = {
  source: "linked_entity"
  rule_id: string
  schema: string
}
```

### `FlowContextSettings`

Where a flow runs, and where people see it.
A run is ALWAYS visible on the entities it runs on — the entity its trigger supplied and every context it picks up. That is not configurable: it is what running there means, and hiding a run from its own entity is what `visibility: background` is for.
`dis

```ts
type FlowContextSettings = {
  visibility?: "entity_views" | "background"
  main_context?: {
    schema: string
    relation_labels?: string[]
  }
  displays?: Array<{
    id: string
    entity_schema: string
    from?: {
      role: { ... }
    } | {
      role: { ... }
      rule_id: { ... }
    }
    relation_labels?: string[]
    attach_to_contexts?: boolean
  }>
}
```

### `MainContextSetting`

Which of a flow's contexts owns the run: the entity conditions, automations and entity sync resolve against by default.
ABSENT means the default — the primary trigger's entity. A flow has ONE main context, not one per trigger (STABLE360-13503): a run started by another trigger resolves the default a

```ts
type MainContextSetting = {
  schema: string
  relation_labels?: string[]
}
```

### `FlowDisplayRule`

One additional entity kind the flow should be visible on, found by relation from the main context or from an earlier entry.
An entity reached this way has no context of its own: it shows the main context's run, and acting on it acts on the main context. Nothing is copied and no second run starts.
Th

```ts
type FlowDisplayRule = {
  id: string
  entity_schema: string
  from?: {
    role: "main_context"
  } | {
    role: "rule"
    rule_id: string
  }
  relation_labels?: string[]
  attach_to_contexts?: boolean
}
```

### `FlowRuleAnchor`

Where an entry starts looking. Absent means `main_context`.
A ROLE, not a schema: an entry anchored on `main_context` follows the primary when a task promotes another entity, where naming a schema would freeze it on the old one.


```ts
type FlowRuleAnchor = {
  role: "main_context"
} | {
  role: "rule"
  rule_id: string
}
```

### `MainContextAnchor`

The run's primary context, whatever it currently is.

```ts
type MainContextAnchor = {
  role: "main_context"
}
```

### `RuleAnchor`

An earlier entry in `displays`, by its id: this entry searches from whatever that one matched. Chaining ticket -> contact -> account this way keeps both hops DISPLAY-only; making the contact a real context first is a separate decision (`attach_to_contexts`), not a prerequisite for reaching the accou

```ts
type RuleAnchor = {
  role: "rule"
  rule_id: string
}
```

### `AutomationOutputContext`

Optional. What happens to the entity produced by this automation task (the last successful entity-producing action of its automation).


```ts
type AutomationOutputContext = {
  set_as_primary?: boolean
  attach_to_contexts?: boolean
}
```

### `AiAgentTask`

```ts
type AiAgentTask = {
  id: string
  name: string
  description?: {
    enabled?: boolean
    value?: string
  }
  journey?: {
    id?: string
    journeyId?: string
    name?: string
    portal_button_label?: string
    complete_task_automatically?: boolean
    journey_submission_required?: boolean
    context_parameters?: Array<{
      key: { ... }
      value: { ... }
    }>
    ai_prefill?: {
      enabled?: { ... }
      source?: { ... }
      extraction_fields?: { ... }
      mappings?: { ... }
      min_confidence?: { ... }
      instructions?: { ... }
    }
  }
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  start_date?: string
  start_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "THIS_TASK_LAST_COMPLETED"
    task_id?: string
  }
  on_hold_config?: {
    resume_after?: {
      duration: { ... }
      unit: { ... }
    }
    reason?: "disabled" | "optional" | "required"
    reason_input?: "text" | "options" | "options_and_text"
    reason_options?: Array<{
      id: { ... }
      label: { ... }
    }>
  }
  requirements?: Array<{
    task_id?: string
    phase_id?: string
    when: "TASK_FINISHED" | "PHASE_FINISHED"
  }>
  required?: boolean
  only_assignee_can_complete?: boolean
  subtasks?: Array<{
    id: string
    name?: string
    party: "description" | "ecp" | "installer" | "partner"
    required?: boolean
  }>
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  ecp?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
  }
  installer?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
  // ...
}
```

### `AgentConfig`

Configuration for AI Agent to run

```ts
type AgentConfig = {
  agent_id: string
}
```

### `TriggerMode`

```ts
type TriggerMode = "manual" | "automatic"
```

### `ActionSchedule`

```ts
type ActionSchedule = {
  mode?: "immediate"
} | {
  mode: "delayed"
  duration: number
  unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
} | {
  mode: "relative"
  direction: "before" | "after"
  duration: number
  unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
  reference: {
    id: string
    origin: "flow_started" | "task_completed" | "trigger_entity_attribute" | "all_preceding_tasks_completed"
    schema?: string
    attribute?: string
  }
}
```

### `ImmediateSchedule`

```ts
type ImmediateSchedule = {
  mode?: "immediate"
}
```

### `DelayedSchedule`

```ts
type DelayedSchedule = {
  mode: "delayed"
  duration: number
  unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
}
```

### `RelativeSchedule`

```ts
type RelativeSchedule = {
  mode: "relative"
  direction: "before" | "after"
  duration: number
  unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
  reference: {
    id: string
    origin: "flow_started" | "task_completed" | "trigger_entity_attribute" | "all_preceding_tasks_completed"
    schema?: string
    attribute?: string
  }
}
```

### `DecisionTask`

```ts
type DecisionTask = {
  id: string
  name: string
  description?: {
    enabled?: boolean
    value?: string
  }
  journey?: {
    id?: string
    journeyId?: string
    name?: string
    portal_button_label?: string
    complete_task_automatically?: boolean
    journey_submission_required?: boolean
    context_parameters?: Array<{
      key: { ... }
      value: { ... }
    }>
    ai_prefill?: {
      enabled?: { ... }
      source?: { ... }
      extraction_fields?: { ... }
      mappings?: { ... }
      min_confidence?: { ... }
      instructions?: { ... }
    }
  }
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  start_date?: string
  start_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "THIS_TASK_LAST_COMPLETED"
    task_id?: string
  }
  on_hold_config?: {
    resume_after?: {
      duration: { ... }
      unit: { ... }
    }
    reason?: "disabled" | "optional" | "required"
    reason_input?: "text" | "options" | "options_and_text"
    reason_options?: Array<{
      id: { ... }
      label: { ... }
    }>
  }
  requirements?: Array<{
    task_id?: string
    phase_id?: string
    when: "TASK_FINISHED" | "PHASE_FINISHED"
  }>
  required?: boolean
  only_assignee_can_complete?: boolean
  subtasks?: Array<{
    id: string
    name?: string
    party: "description" | "ecp" | "installer" | "partner"
    required?: boolean
  }>
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  ecp?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
  }
  installer?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
  // ...
}
```

### `LoopDefinition`

```ts
type LoopDefinition = {
  entry_branch_ids: string[]
  exit_branch_id: string
  max_iterations: number
}
```

### `TaskAudience`

A task audience, named after the task field holding its description: co-workers (description), end customers (ecp), installers and partners.

```ts
type TaskAudience = "description" | "ecp" | "installer" | "partner"
```

### `TaskBase`

```ts
type TaskBase = {
  id: string
  name: string
  description?: {
    enabled?: boolean
    value?: string
  }
  journey?: {
    id?: string
    journeyId?: string
    name?: string
    portal_button_label?: string
    complete_task_automatically?: boolean
    journey_submission_required?: boolean
    context_parameters?: Array<{
      key: { ... }
      value: { ... }
    }>
    ai_prefill?: {
      enabled?: { ... }
      source?: { ... }
      extraction_fields?: { ... }
      mappings?: { ... }
      min_confidence?: { ... }
      instructions?: { ... }
    }
  }
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  start_date?: string
  start_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "THIS_TASK_LAST_COMPLETED"
    task_id?: string
  }
  on_hold_config?: {
    resume_after?: {
      duration: { ... }
      unit: { ... }
    }
    reason?: "disabled" | "optional" | "required"
    reason_input?: "text" | "options" | "options_and_text"
    reason_options?: Array<{
      id: { ... }
      label: { ... }
    }>
  }
  requirements?: Array<{
    task_id?: string
    phase_id?: string
    when: "TASK_FINISHED" | "PHASE_FINISHED"
  }>
  required?: boolean
  only_assignee_can_complete?: boolean
  subtasks?: Array<{
    id: string
    name?: string
    party: "description" | "ecp" | "installer" | "partner"
    required?: boolean
  }>
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  ecp?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
  }
  installer?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
  // ...
}
```

### `Phase`

```ts
type Phase = {
  id: string
  name: string
  due_date?: string
  due_date_config?: {
    duration: number
    unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
    task_id?: string
    phase_id?: string
  }
  assigned_to?: Array<string | {
    variable: string
    value?: string[]
  }>
  assignee_sync?: "follow_attribute" | "fill_empty"
  taxonomies?: string[]
}
```

### `Stage`

A customer-facing progress segment layered on top of the flow graph. Unlike phases (internal task grouping), stages exist to communicate progress to outside users (e.g. end customers) with a title and description. Stages form a strict total order; the array order is the boundary order and must match

```ts
type Stage = {
  id: string
  name: string
  description?: string
  entry_node_id?: string
  cut_edge_ids?: string[]
  color?: string
  portal_names?: {
    ecp?: string
    installer?: string
  }
  portal_descriptions?: {
    ecp?: string
    installer?: string
  }
}
```

### `AssigneeSync`

`fill_empty` (also when absent) only resolves a variable that has no
value yet. `follow_attribute` re-resolves a variable whenever its
entity attribute changes, and clears it when the attribute is
emptied or the entity is unshared from every partner. Only the
variable's own entries change; other ass

```ts
type AssigneeSync = "follow_attribute" | "fill_empty"
```

### `AssigneeFilterCondition`

One condition of an AssigneeFilter. `relation_tags`, `partner_tags` and `partner_purposes` take `any_of` and at least one value. `contact_attribute` (Installer / End customer only) and `partner_attribute` (Shared with only) compare the respective Contact or Partner attribute named in `attribute` as 

```ts
type AssigneeFilterCondition = {
  field: "relation_tags" | "partner_tags" | "partner_purposes" | "contact_attribute" | "partner_attribute"
  attribute?: string
  operator: "equals" | "not_equals" | "any_of" | "none_of" | "contains" | "not_contains" | "starts_with" | "ends_with" | "greater_than" | "less_than" | "greater_than_or_equals" | "less_than_or_equals" | "is_empty" | "is_not_empty"
  values: string[]
  value_type?: "static" | "relative_date"
  value_offset?: {
    amount: number
    unit: "days" | "weeks" | "months" | "years"
  }
}
```

### `AssigneeFilter`

Narrows one placeholder (the `filter` of a VariableAssignment, AL-3730). Values within a condition match any value; `match` combines the conditions.

```ts
type AssigneeFilter = {
  id: string
  match: "all" | "any"
  conditions: Array<{
    field: "relation_tags" | "partner_tags" | "partner_purposes" | "contact_attribute" | "partner_attribute"
    attribute?: string
    operator: "equals" | "not_equals" | "any_of" | "none_of" | "contains" | "not_contains" | "starts_with" | "ends_with" | "greater_than" | "less_than" | "greater_than_or_equals" | "less_than_or_equals" | "is_empty" | "is_not_empty"
    values: string[]
    value_type?: "static" | "relative_date"
    value_offset?: {
      amount: { ... }
      unit: { ... }
    }
  }>
}
```

### `VariableAssignment`

Represents a variable assignment with its expression and optional resolved value. Used for dynamic user assignments that get resolved during workflow execution. May carry a `filter` (AssigneeFilter) narrowing `placeholder_ecp_installers`, `placeholder_ecp_customers` or `{{`<schema>`._acl.view}}`; any 

```ts
type VariableAssignment = {
  variable: string
  value?: string[]
}
```

### `TaskType`

```ts
type TaskType = "MANUAL" | "AUTOMATION" | "DECISION" | "AI_AGENT"
```

### `Edge`

```ts
type Edge = {
  id: string
  from_id: string
  to_id?: string
  condition_id?: string
  loop_id?: string
  none_met?: boolean
}
```

### `Condition`

```ts
type Condition = {
  id: string
  branch_name: string
  logical_operator: "AND" | "OR"
  statements: Array<{
    id: string
    source: {
      id?: { ... }
      origin?: { ... }
      origin_type?: { ... }
      schema?: { ... }
      attribute?: { ... }
      attribute_type?: { ... }
      attribute_repeatable?: { ... }
      attribute_operation?: { ... }
      attributes?: { ... }
      attributes_match?: { ... }
      attribute_sub_field?: { ... }
      date_offset?: { ... }
    }
    operator: "equals" | "not_equals" | "any_of" | "none_of" | "contains" | "not_contains" | "starts_with" | "ends_with" | "greater_than" | "less_than" | "greater_than_or_equals" | "less_than_or_equals" | "is_empty" | "is_not_empty"
    values: string[]
    value_type?: "static" | "relative_date"
  }>
}
```

### `Statement`

```ts
type Statement = {
  id: string
  source: {
    id?: string
    origin?: "trigger" | "action" | "flow_runtime"
    origin_type?: "entity" | "workflow" | "journey_block" | "trigger_source" | "main_context" | "flow_trait" | "linked_entity"
    schema?: string
    attribute?: string
    attribute_type?: "string" | "text" | "number" | "boolean" | "date" | "datetime" | "tags" | "country" | "email" | "phone" | "product" | "price" | "status" | "relation" | "multiselect" | "select" | "radio" | "relation_user" | "purpose" | "label" | "message_email_address" | "consent"
    attribute_repeatable?: boolean
    attribute_operation?: "all" | "updated" | "added" | "deleted"
    attributes?: string[]
    attributes_match?: "any" | "all"
    attribute_sub_field?: string
    date_offset?: {
      amount?: { ... }
      unit?: { ... }
    }
  }
  operator: "equals" | "not_equals" | "any_of" | "none_of" | "contains" | "not_contains" | "starts_with" | "ends_with" | "greater_than" | "less_than" | "greater_than_or_equals" | "less_than_or_equals" | "is_empty" | "is_not_empty"
  values: string[]
  value_type?: "static" | "relative_date"
}
```

### `EvaluationSource`

```ts
type EvaluationSource = {
  id?: string
  origin?: "trigger" | "action" | "flow_runtime"
  origin_type?: "entity" | "workflow" | "journey_block" | "trigger_source" | "main_context" | "flow_trait" | "linked_entity"
  schema?: string
  attribute?: string
  attribute_type?: "string" | "text" | "number" | "boolean" | "date" | "datetime" | "tags" | "country" | "email" | "phone" | "product" | "price" | "status" | "relation" | "multiselect" | "select" | "radio" | "relation_user" | "purpose" | "label" | "message_email_address" | "consent"
  attribute_repeatable?: boolean
  attribute_operation?: "all" | "updated" | "added" | "deleted"
  attributes?: string[]
  attributes_match?: "any" | "all"
  attribute_sub_field?: string
  date_offset?: {
    amount?: number
    unit?: "days" | "months" | "years"
  }
}
```

### `Operator`

```ts
type Operator = "equals" | "not_equals" | "any_of" | "none_of" | "contains" | "not_contains" | "starts_with" | "ends_with" | "greater_than" | "less_than" | "greater_than_or_equals" | "less_than_or_equals" | "is_empty" | "is_not_empty"
```

### `DueDateConfig`

Set due date for the task based on a dynamic condition. `START_DATE` counts from the task's own start date (AL-3678) and is valid only on a task that has a start date.

```ts
type DueDateConfig = {
  duration: number
  unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
  type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "PHASE_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "START_DATE"
  task_id?: string
  phase_id?: string
}
```

### `StartDateConfig`

Relative start date of a task (AL-3678): `duration` `unit` after the most recent occurrence of the reference event. `THIS_TASK_LAST_COMPLETED` is the task's own previous completion (a loop's earlier pass); there is no wait while the reference event has not happened. Durations are positive whole numb

```ts
type StartDateConfig = {
  duration: number
  unit: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
  type: "WORKFLOW_STARTED" | "TASK_FINISHED" | "A_PRECEDING_TASK_COMPLETED" | "ALL_PRECEDING_TASKS_COMPLETED" | "THIS_TASK_LAST_COMPLETED"
  task_id?: string
}
```

### `OnHoldConfig`

What happens when a person puts the running task on hold (AL-3320). `resume_after` is how long after that the task resumes in progress on its own and its assignees are notified; an absent one never resumes it. `reason` is why it is on hold: `disabled` (not asked), `optional` or `required`, and absen

```ts
type OnHoldConfig = {
  resume_after?: {
    duration: number
    unit: "hours" | "days" | "weeks"
  }
  reason?: "disabled" | "optional" | "required"
  reason_input?: "text" | "options" | "options_and_text"
  reason_options?: Array<{
    id: string
    label: string
  }>
}
```

### `OnHoldResumeAfter`

How long after a task is put on hold it resumes in progress on its own (AL-3320), counted from the moment it is put on hold. A day is 24 hours and a week 7 days.

```ts
type OnHoldResumeAfter = {
  duration: number
  unit: "hours" | "days" | "weeks"
}
```

### `OnHoldFieldMode`

```ts
type OnHoldFieldMode = "disabled" | "optional" | "required"
```

### `OnHoldReasonOption`

```ts
type OnHoldReasonOption = {
  id: string
  label: string
}
```

### `TimeUnit`

```ts
type TimeUnit = "minutes" | "hours" | "days" | "weeks" | "months" | "years"
```

### `EnableRequirement`

describe the requirement for a task to be enabled

```ts
type EnableRequirement = {
  task_id?: string
  phase_id?: string
  when: "TASK_FINISHED" | "PHASE_FINISHED"
}
```

### `Subtask`

One checklist item of a task, derived from the checklist markup in the party descriptions. Identity is the stable data-subtask-id the editor mints into the markup.

```ts
type Subtask = {
  id: string
  name?: string
  party: "description" | "ecp" | "installer" | "partner"
  required?: boolean
}
```

### `WorkflowDefinition`

V1 workflow definition schema. Defines a linear workflow structure with sections
and steps. Sections group related steps together, and steps represent individual
tasks that need to be completed. This is the legacy workflow model; for new
implementations, consider using V2 flow templates instead.


```ts
type WorkflowDefinition = {
  id?: string
  name: string
  description?: string
  creationTime?: string
  enabled?: boolean
  lastUpdateTime?: string
  dueDate?: string
  dynamicDueDate?: {
    numberOfUnits: number
    timePeriod: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    actionTypeCondition: "WORKFLOW_STARTED" | "STEP_CLOSED" | "PHASE_FINISHED"
    stepId?: string
    phaseId?: string
  }
  userIds?: number[]
  assignedTo?: string[]
  enableECPWorkflow?: boolean
  flow: Array<{
    id?: string
    name: string
    order: number
    type: "STEP" | "SECTION"
    dueDate?: string
    dynamicDueDate?: {
      numberOfUnits: { ... }
      timePeriod: { ... }
      actionTypeCondition: { ... }
      stepId?: { ... }
      phaseId?: { ... }
    }
    assignedTo?: string[]
    steps: Array<{
      id?: { ... }
      name: { ... }
      description?: { ... }
      executionType?: { ... }
      automationConfig?: { ... }
      journey?: { ... }
      order: { ... }
      dueDate?: { ... }
      dynamicDueDate?: { ... }
      userIds?: { ... }
      requirements?: { ... }
      assignedTo?: { ... }
      type: { ... }
      ecp?: { ... }
      installer?: { ... }
      partner?: { ... }
      taxonomies?: { ... }
    }>
    taxonomies?: string[]
  } | {
    id?: string
    name: string
    description?: {
      enabled?: { ... }
      value?: { ... }
    }
    executionType?: "MANUAL" | "AUTOMATION"
    automationConfig?: {
      flowId: { ... }
    }
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
    order: number
    dueDate?: string
    dynamicDueDate?: {
      numberOfUnits: { ... }
      timePeriod: { ... }
      actionTypeCondition: { ... }
      stepId?: { ... }
      phaseId?: { ... }
    }
    userIds?: number[]
    requirements?: Array<{
      definitionId: { ... }
      type: { ... }
      condition: { ... }
    }>
    assignedTo?: string[]
    type: "STEP" | "SECTION"
    ecp?: {
      enabled?: { ... }
      label?: { ... }
      description?: { ... }
      journey?: { ... }
    }
    installer?: {
      enabled?: { ... }
      label?: { ... }
      description?: { ... }
  // ...
}
```

### `Step`

Action that needs to be done in a Workflow

```ts
type Step = {
  id?: string
  name: string
  description?: {
    enabled?: boolean
    value?: string
  }
  executionType?: "MANUAL" | "AUTOMATION"
  automationConfig?: {
    flowId: string
  }
  journey?: {
    id?: string
    journeyId?: string
    name?: string
    portal_button_label?: string
    complete_task_automatically?: boolean
    journey_submission_required?: boolean
    context_parameters?: Array<{
      key: { ... }
      value: { ... }
    }>
    ai_prefill?: {
      enabled?: { ... }
      source?: { ... }
      extraction_fields?: { ... }
      mappings?: { ... }
      min_confidence?: { ... }
      instructions?: { ... }
    }
  }
  order: number
  dueDate?: string
  dynamicDueDate?: {
    numberOfUnits: number
    timePeriod: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    actionTypeCondition: "WORKFLOW_STARTED" | "STEP_CLOSED" | "PHASE_FINISHED"
    stepId?: string
    phaseId?: string
  }
  userIds?: number[]
  requirements?: Array<{
    definitionId: string
    type: "STEP" | "SECTION"
    condition: "CLOSED"
  }>
  assignedTo?: string[]
  type: "STEP" | "SECTION"
  ecp?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
  }
  installer?: {
    enabled?: boolean
    label?: string
    description?: string
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
  }
  partner?: {
    enabled?: boolean
    label?: string
    description?: string
  }
  taxonomies?: string[]
}
```

### `Section`

A group of Steps that define the progress of the Workflow

```ts
type Section = {
  id?: string
  name: string
  order: number
  type: "STEP" | "SECTION"
  dueDate?: string
  dynamicDueDate?: {
    numberOfUnits: number
    timePeriod: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
    actionTypeCondition: "WORKFLOW_STARTED" | "STEP_CLOSED" | "PHASE_FINISHED"
    stepId?: string
    phaseId?: string
  }
  assignedTo?: string[]
  steps: Array<{
    id?: string
    name: string
    description?: {
      enabled?: { ... }
      value?: { ... }
    }
    executionType?: "MANUAL" | "AUTOMATION"
    automationConfig?: {
      flowId: { ... }
    }
    journey?: {
      id?: { ... }
      journeyId?: { ... }
      name?: { ... }
      portal_button_label?: { ... }
      complete_task_automatically?: { ... }
      journey_submission_required?: { ... }
      context_parameters?: { ... }
      ai_prefill?: { ... }
    }
    order: number
    dueDate?: string
    dynamicDueDate?: {
      numberOfUnits: { ... }
      timePeriod: { ... }
      actionTypeCondition: { ... }
      stepId?: { ... }
      phaseId?: { ... }
    }
    userIds?: number[]
    requirements?: Array<{
      definitionId: { ... }
      type: { ... }
      condition: { ... }
    }>
    assignedTo?: string[]
    type: "STEP" | "SECTION"
    ecp?: {
      enabled?: { ... }
      label?: { ... }
      description?: { ... }
      journey?: { ... }
    }
    installer?: {
      enabled?: { ... }
      label?: { ... }
      description?: { ... }
      journey?: { ... }
    }
    partner?: {
      enabled?: { ... }
      label?: { ... }
      description?: { ... }
    }
    taxonomies?: string[]
  }>
  taxonomies?: string[]
}
```

### `TriggerType`

```ts
type TriggerType = "MANUAL" | "AUTOMATIC"
```

### `ItemType`

```ts
type ItemType = "STEP" | "SECTION"
```

### `StepType`

```ts
type StepType = "MANUAL" | "AUTOMATION"
```

### `StepJourney`

```ts
type StepJourney = {
  id?: string
  journeyId?: string
  name?: string
  portal_button_label?: string
  complete_task_automatically?: boolean
  journey_submission_required?: boolean
  context_parameters?: Array<{
    key: string
    value: string
  }>
  ai_prefill?: {
    enabled?: boolean
    source?: {
      type?: { ... }
      input_entity?: { ... }
    }
    extraction_fields?: Array<{
      key: { ... }
      type: { ... }
      description?: { ... }
      description_overridden?: { ... }
      enum?: { ... }
    }>
    mappings?: Array<{
      source: { ... }
      block_id: { ... }
      block_type: { ... }
      block_field?: { ... }
      country_code?: { ... }
    }>
    min_confidence?: number
    instructions?: string
  }
}
```

### `AiPrefillConfig`

AI extraction + prefill configuration for the attached journey (Flows v2 only)

```ts
type AiPrefillConfig = {
  enabled?: boolean
  source?: {
    type?: "flow_context"
    input_entity?: "thread" | "first_email" | "last_email"
  }
  extraction_fields?: Array<{
    key: string
    type: "string" | "number" | "boolean" | "date" | "enum"
    description?: string
    description_overridden?: boolean
    enum?: string[]
  }>
  mappings?: Array<{
    source: string
    block_id: string
    block_type: "text-input" | "number-input" | "personal-information" | "meter-reading" | "contact" | "single-choice" | "date-input" | "binary-input" | "address" | "payment-method" | "multiple-choice" | "availability-check"
    block_field?: string
    country_code?: string
  }>
  min_confidence?: number
  instructions?: string
}
```

### `AiPrefillExtractionField`

```ts
type AiPrefillExtractionField = {
  key: string
  type: "string" | "number" | "boolean" | "date" | "enum"
  description?: string
  description_overridden?: boolean
  enum?: string[]
}
```

### `AiPrefillMapping`

```ts
type AiPrefillMapping = {
  source: string
  block_id: string
  block_type: "text-input" | "number-input" | "personal-information" | "meter-reading" | "contact" | "single-choice" | "date-input" | "binary-input" | "address" | "payment-method" | "multiple-choice" | "availability-check"
  block_field?: string
  country_code?: string
}
```

### `JourneyContextParameter`

```ts
type JourneyContextParameter = {
  key: string
  value: string
}
```

### `ECPDetails`

Details regarding ECP for the workflow step

```ts
type ECPDetails = {
  enabled?: boolean
  label?: string
  description?: string
  journey?: {
    id?: string
    journeyId?: string
    name?: string
    portal_button_label?: string
    complete_task_automatically?: boolean
    journey_submission_required?: boolean
    context_parameters?: Array<{
      key: { ... }
      value: { ... }
    }>
    ai_prefill?: {
      enabled?: { ... }
      source?: { ... }
      extraction_fields?: { ... }
      mappings?: { ... }
      min_confidence?: { ... }
      instructions?: { ... }
    }
  }
}
```

### `PartnerDetails`

Details regarding partner for the workflow step

```ts
type PartnerDetails = {
  enabled?: boolean
  label?: string
  description?: string
}
```

### `StepDescription`

Longer information regarding Task

```ts
type StepDescription = {
  enabled?: boolean
  value?: string
}
```

### `MaxAllowedLimit`

```ts
type MaxAllowedLimit = {
  currentNoOfWorkflows?: number
  maxAllowed?: number
}
```

### `DefinitionNotFoundResp`

Error response returned when a workflow definition or flow template is not found.

```ts
type DefinitionNotFoundResp = {
  message?: string
}
```

### `ClosingReasonNotFoundResp`

Error response returned when a closing reason is not found.

```ts
type ClosingReasonNotFoundResp = {
  message?: string
}
```

### `ChangeReasonStatusReq`

```ts
type ChangeReasonStatusReq = {
  status: "ACTIVE" | "INACTIVE"
}
```

### `ClosingReasons`

```ts
type ClosingReasons = {
  reasons: Array<{
    id?: string
    title?: string
    status?: "ACTIVE" | "INACTIVE"
    categoryId?: string
    category?: {
      id: { ... }
      title: { ... }
    }
    lastUpdateTime?: string
    creationTime?: string
  }>
}
```

### `ClosingReason`

One Closing reason for a workflow

```ts
type ClosingReason = {
  id?: string
  title?: string
  status?: "ACTIVE" | "INACTIVE"
  categoryId?: string
  category?: {
    id: string
    title: string
  }
  lastUpdateTime?: string
  creationTime?: string
}
```

### `ClosingReasonCategoryRef`

The reason's category, resolved when a flow template is read. Ignored on writes.

```ts
type ClosingReasonCategoryRef = {
  id: string
  title: string
}
```

### `ClosingReasonCategories`

```ts
type ClosingReasonCategories = {
  categories: Array<{
    id?: string
    title?: string
    lastUpdateTime?: string
    creationTime?: string
  }>
}
```

### `ClosingReasonCategory`

A category that groups closing reasons, e.g. "Wirtschaftlichkeit" for several economic reasons

```ts
type ClosingReasonCategory = {
  id?: string
  title?: string
  lastUpdateTime?: string
  creationTime?: string
}
```

### `ClosingReasonCategoryPayload`

```ts
type ClosingReasonCategoryPayload = {
  title: string
}
```

### `ClosingReasonCategoryNotFoundResp`

Error response returned when a closing reason category is not found.

```ts
type ClosingReasonCategoryNotFoundResp = {
  message?: string
}
```

### `ClosingReasonsStatus`

```ts
type ClosingReasonsStatus = "ACTIVE" | "INACTIVE"
```

### `ClosingReasonsIds`

```ts
type ClosingReasonsIds = {
  reasons: Array<{
    id: string
  }>
}
```

### `ClosingReasonId`

```ts
type ClosingReasonId = {
  id: string
}
```

### `ErrorResp`

Standard error response returned when an API request fails.

```ts
type ErrorResp = {
  message?: string
}
```

### `UpdateEntityAttributes`

```ts
type UpdateEntityAttributes = {
  source: "workflow_status" | "current_section" | "current_step"
  target: {
    entitySchema: string
    entityAttribute: string
  }
}
```

### `EntitySync`

```ts
type EntitySync = {
  trigger: {
    event: "FlowStarted" | "FlowCompleted" | "FlowCancelled" | "FlowReopened" | "FlowDeleted" | "FlowAssigned" | "FlowDueDateChanged" | "FlowContextsChanged" | "TaskUpdated" | "CurrTaskChanged" | "TaskCompleted" | "TaskSkipped" | "TaskMarkedInProgress" | "TaskMarkedOnHold" | "PhaseUpdated" | "PhaseCompleted" | "PhaseSkipped" | "PhaseMarkedInProgress"
    filter?: {
      task_template_id?: { ... }
      phase_template_id?: { ... }
    }
  }
  value: {
    source: "workflow_name" | "workflow_status" | "workflow_assigned_to" | "task_name" | "task_status" | "task_assigned_to" | "phase_name" | "phase_status" | "phase_assigned_to" | "custom_value"
    value?: string
  }
  target: {
    entitySchema: string
    entityAttribute: string
  }
}
```

### `DynamicDueDate`

Configuration for calculating a due date dynamically based on workflow events.
The due date is computed by adding a duration (numberOfUnits + timePeriod) to
a reference point defined by actionTypeCondition (e.g., when workflow started,
when a step closed, or when a phase finished).


```ts
type DynamicDueDate = {
  numberOfUnits: number
  timePeriod: "minutes" | "hours" | "days" | "weeks" | "months" | "years"
  actionTypeCondition: "WORKFLOW_STARTED" | "STEP_CLOSED" | "PHASE_FINISHED"
  stepId?: string
  phaseId?: string
}
```

### `StepRequirement`

describe the requirement for step enablement

```ts
type StepRequirement = {
  definitionId: string
  type: "STEP" | "SECTION"
  condition: "CLOSED"
}
```

### `JourneyContextUsagesReq`

Request payload for getJourneyContextUsages.

```ts
type JourneyContextUsagesReq = {
  journey_id: string
  param_keys: string[]
  param_ids?: string[]
}
```

### `JourneyContextUsage`

One place a flow template task presets one of the requested context parameters.

```ts
type JourneyContextUsage = {
  kind: "workflow-task"
  resource: {
    type: "workflow_template"
    id: string
    name?: string
  }
  location?: {
    task_id?: string
    task_name?: string
  }
  matched_as: {
    dialect: "name"
    token: string
    at: string
  }
  link_hint?: {
    route: "workflows-hub-flow"
    params: {
      template_id: { ... }
    }
  }
}
```

### `JourneyContextUsagesResp`

Response payload for getJourneyContextUsages.

```ts
type JourneyContextUsagesResp = {
  usages: Array<{
    kind: "workflow-task"
    resource: {
      type: { ... }
      id: { ... }
      name?: { ... }
    }
    location?: {
      task_id?: { ... }
      task_name?: { ... }
    }
    matched_as: {
      dialect: { ... }
      token: { ... }
      at: { ... }
    }
    link_hint?: {
      route: { ... }
      params: { ... }
    }
  }>
  status: "ok" | "partial"
  scanned: number
}
```
