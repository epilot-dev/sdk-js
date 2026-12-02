---
"@epilot/workflow-definition-client": minor
"@epilot/sdk": minor
"@epilot/cli": patch
---

Add `validateFlowTemplate` to the Workflow Definition API: `POST /v2/flows/templates:validate` checks a flow template as a create would, or as an update of `flow_id`, without storing anything, and answers `FlowValidationResult` (`valid`, `issues`, `warnings` and the `changes` a save would make). Also brings the client up to the published spec: schedule triggers, hot-flow protection (`max_starts_per_minute`, `disable_details`), assignee placeholder filters, publishing a saved revision in the same request and the scheduled-runs summary
