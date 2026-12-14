/* Auto-copied from pipelines-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Schemas {
        export interface CreatePipelineReq {
            name: string;
            stages: [
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                },
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?
            ];
            outcomes?: [
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?
            ];
        }
        export interface DeletePipelineReq {
            portal_replacements?: /* Flow id -> pipeline id (or null for none) for every portal that uses the pipeline being removed */ PortalReplacement;
        }
        export interface DisconnectReq {
            portal_replacements?: /* Flow id -> pipeline id (or null for none) for every portal that uses the pipeline being removed */ PortalReplacement;
        }
        export interface FlowPipeline {
            pipeline: Pipeline;
            connection: PipelineConnection;
            versions: PipelineVersionFit[];
        }
        export interface FlowPipelinesResp {
            flow_id: string;
            pipelines: FlowPipeline[];
            portals: FlowPortals;
        }
        export interface FlowPortals {
            flow_id: string;
            ecp: string | null;
            installer: string | null;
            version: number;
        }
        export interface ListPipelinesResp {
            results: Pipeline[];
        }
        export interface Pipeline {
            id: string;
            name: string;
            stages: [
                PipelineStage,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?,
                PipelineStage?
            ];
            outcomes: [
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?,
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?,
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?,
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?,
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?,
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?,
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?,
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?,
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?,
                /* End state such as Won or Lost. Not a stage. */ PipelineOutcome?
            ];
            version: number;
            /**
             * Number of Flows connected
             */
            used_in_flows?: number;
            created_at: string;
            updated_at: string;
        }
        export interface PipelineConnection {
            flow_id: string;
            pipeline_id: string;
            version: number;
            starts: {
                [name: string]: PipelineStart;
            };
            ends?: {
                entries: [
                    string,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?
                ];
            } | null;
            outcomes: {
                [name: string]: {
                    entries: [
                        string,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?
                    ];
                };
            };
            updated_at: string;
        }
        export interface PipelineIssue {
            code: string;
            severity: "error" | "warning";
            target?: string;
            node_id?: string;
            message: string;
        }
        /**
         * End state such as Won or Lost. Not a stage.
         */
        export interface PipelineOutcome {
            id: string;
            name: string;
            /**
             * example:
             * #4920F2
             */
            color: string; // ^#[0-9a-fA-F]{6}$
        }
        export interface PipelineStage {
            id: string;
            name: string;
            /**
             * example:
             * #4920F2
             */
            color: string; // ^#[0-9a-fA-F]{6}$
        }
        export interface PipelineStart {
            entries: [
                string,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?,
                string?
            ];
            /**
             * Previous start, used by Flow versions that lack the current entries. Kept by the server.
             */
            fallback_entries: string[];
        }
        export interface PipelineVersionFit {
            /**
             * `current` for the Flow as it is now
             */
            revision_id: string;
            name?: string;
            published_at?: string;
            fit: "placed" | "earlier_start" | "partial" | "invalid";
            starts: {
                [name: string]: "placed" | "earlier_start" | "not_placed" | "unconfigured";
            };
            issues: PipelineIssue[];
        }
        export interface PipelinesErrorResp {
            error: string;
            message: string;
            issues?: PipelineIssue[];
            portals?: {
                flow_id: string;
                portal: "ecp" | "installer";
            }[];
        }
        /**
         * Flow id -> pipeline id (or null for none) for every portal that uses the pipeline being removed
         */
        export interface PortalReplacement {
            [name: string]: string | null;
        }
        export interface PutConnectionReq {
            /**
             * The version read; omit when connecting
             */
            version?: number;
            starts?: {
                [name: string]: {
                    entries: [
                        string,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?
                    ];
                };
            };
            ends?: {
                entries: [
                    string,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?,
                    string?
                ];
            } | null;
            outcomes?: {
                [name: string]: {
                    entries: [
                        string,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?,
                        string?
                    ];
                };
            };
        }
        export interface PutFlowPortalsReq {
            ecp: string | null;
            installer: string | null;
            version?: number;
        }
        export interface UpdatePipelineReq {
            name: string;
            stages: [
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                },
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?
            ];
            outcomes?: [
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?,
                {
                    id?: string;
                    name: string;
                    /**
                     * example:
                     * #4920F2
                     */
                    color: string; // ^#[0-9a-fA-F]{6}$
                }?
            ];
            /**
             * The version read; 409 when it is no longer current
             */
            version: number;
            /**
             * For each removed outcome, the outcome its tasks move to (null drops them). Removed stages need no redirect: their tasks fall into the previous stage.
             */
            redirects?: {
                [name: string]: string | null;
            };
        }
    }
}
export declare namespace Paths {
    namespace CreatePipeline {
        export type RequestBody = Components.Schemas.CreatePipelineReq;
        namespace Responses {
            export type $201 = Components.Schemas.Pipeline;
            export type $401 = Components.Schemas.PipelinesErrorResp;
            export type $403 = Components.Schemas.PipelinesErrorResp;
            export type $404 = Components.Schemas.PipelinesErrorResp;
            export type $422 = Components.Schemas.PipelinesErrorResp;
        }
    }
    namespace DeleteFlowPipeline {
        namespace Parameters {
            export type FlowId = string;
            export type PipelineId = string;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
            pipelineId: Parameters.PipelineId;
        }
        export type RequestBody = Components.Schemas.DisconnectReq;
        namespace Responses {
            export interface $204 {
            }
            export type $401 = Components.Schemas.PipelinesErrorResp;
            export type $403 = Components.Schemas.PipelinesErrorResp;
            export type $404 = Components.Schemas.PipelinesErrorResp;
            export type $409 = Components.Schemas.PipelinesErrorResp;
        }
    }
    namespace DeletePipeline {
        namespace Parameters {
            export type PipelineId = string;
        }
        export interface PathParameters {
            pipelineId: Parameters.PipelineId;
        }
        export type RequestBody = Components.Schemas.DeletePipelineReq;
        namespace Responses {
            export interface $204 {
            }
            export type $401 = Components.Schemas.PipelinesErrorResp;
            export type $403 = Components.Schemas.PipelinesErrorResp;
            export type $404 = Components.Schemas.PipelinesErrorResp;
            export type $409 = Components.Schemas.PipelinesErrorResp;
        }
    }
    namespace GetFlowPipelines {
        namespace Parameters {
            export type FlowId = string;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FlowPipelinesResp;
            export type $401 = Components.Schemas.PipelinesErrorResp;
            export type $403 = Components.Schemas.PipelinesErrorResp;
            export type $404 = Components.Schemas.PipelinesErrorResp;
        }
    }
    namespace GetPipeline {
        namespace Parameters {
            export type PipelineId = string;
        }
        export interface PathParameters {
            pipelineId: Parameters.PipelineId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.Pipeline;
            export type $401 = Components.Schemas.PipelinesErrorResp;
            export type $403 = Components.Schemas.PipelinesErrorResp;
            export type $404 = Components.Schemas.PipelinesErrorResp;
        }
    }
    namespace ListPipelines {
        namespace Responses {
            export type $200 = Components.Schemas.ListPipelinesResp;
            export type $401 = Components.Schemas.PipelinesErrorResp;
            export type $403 = Components.Schemas.PipelinesErrorResp;
            export type $404 = Components.Schemas.PipelinesErrorResp;
        }
    }
    namespace PutFlowPipeline {
        namespace Parameters {
            export type FlowId = string;
            export type PipelineId = string;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
            pipelineId: Parameters.PipelineId;
        }
        export type RequestBody = Components.Schemas.PutConnectionReq;
        namespace Responses {
            export type $200 = Components.Schemas.FlowPipeline;
            export type $401 = Components.Schemas.PipelinesErrorResp;
            export type $403 = Components.Schemas.PipelinesErrorResp;
            export type $404 = Components.Schemas.PipelinesErrorResp;
            export type $409 = Components.Schemas.PipelinesErrorResp;
            export type $422 = Components.Schemas.PipelinesErrorResp;
        }
    }
    namespace PutFlowPortals {
        namespace Parameters {
            export type FlowId = string;
        }
        export interface PathParameters {
            flowId: Parameters.FlowId;
        }
        export type RequestBody = Components.Schemas.PutFlowPortalsReq;
        namespace Responses {
            export type $200 = Components.Schemas.FlowPortals;
            export type $401 = Components.Schemas.PipelinesErrorResp;
            export type $403 = Components.Schemas.PipelinesErrorResp;
            export type $404 = Components.Schemas.PipelinesErrorResp;
            export type $409 = Components.Schemas.PipelinesErrorResp;
            export type $422 = Components.Schemas.PipelinesErrorResp;
        }
    }
    namespace UpdatePipeline {
        namespace Parameters {
            export type PipelineId = string;
        }
        export interface PathParameters {
            pipelineId: Parameters.PipelineId;
        }
        export type RequestBody = Components.Schemas.UpdatePipelineReq;
        namespace Responses {
            export type $200 = Components.Schemas.Pipeline;
            export type $401 = Components.Schemas.PipelinesErrorResp;
            export type $403 = Components.Schemas.PipelinesErrorResp;
            export type $404 = Components.Schemas.PipelinesErrorResp;
            export type $409 = Components.Schemas.PipelinesErrorResp;
            export type $422 = Components.Schemas.PipelinesErrorResp;
        }
    }
}


export interface OperationMethods {
  /**
   * listPipelines - listPipelines
   * 
   * All pipelines of the organization, with the number of Flows each is connected to.
   */
  'listPipelines'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListPipelines.Responses.$200>
  /**
   * createPipeline - createPipeline
   * 
   * Creates a pipeline. Stage and outcome ids are assigned by the server.
   */
  'createPipeline'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreatePipeline.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreatePipeline.Responses.$201>
  /**
   * getPipeline - getPipeline
   * 
   * A pipeline with its stages and outcomes, and the number of Flows it is connected to.
   */
  'getPipeline'(
    parameters?: Parameters<Paths.GetPipeline.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetPipeline.Responses.$200>
  /**
   * updatePipeline - updatePipeline
   * 
   * Renames, recolours, reorders, adds and removes stages and outcomes, for every connected Flow at once. Removed ids are never reused. A removed stage's start is dropped from every connection; a removed outcome's tasks move to the outcome named in `redirects`.
   */
  'updatePipeline'(
    parameters?: Parameters<Paths.UpdatePipeline.PathParameters> | null,
    data?: Paths.UpdatePipeline.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdatePipeline.Responses.$200>
  /**
   * deletePipeline - deletePipeline
   * 
   * Deletes a pipeline and disconnects it from every Flow. Refused with 409 `portal_in_use` while a portal shows it, unless `portal_replacements` names a replacement (or null) for each of those Flows.
   */
  'deletePipeline'(
    parameters?: Parameters<Paths.DeletePipeline.PathParameters> | null,
    data?: Paths.DeletePipeline.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeletePipeline.Responses.$204>
  /**
   * getFlowPipelines - getFlowPipelines
   * 
   * Pipelines connected to a Flow with their connections, the fit of each on the current Flow and its newest published versions, and the pipelines the customer and installer portals show.
   */
  'getFlowPipelines'(
    parameters?: Parameters<Paths.GetFlowPipelines.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFlowPipelines.Responses.$200>
  /**
   * putFlowPipeline - putFlowPipeline
   * 
   * Connects a pipeline to a Flow, or saves where its stages start, its optional end and its outcomes. Checked against the Flow as it is now (422 with `issues` when a start is not a valid boundary). A start that moves keeps its previous entries in `fallback_entries` for older Flow versions.
   */
  'putFlowPipeline'(
    parameters?: Parameters<Paths.PutFlowPipeline.PathParameters> | null,
    data?: Paths.PutFlowPipeline.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PutFlowPipeline.Responses.$200>
  /**
   * deleteFlowPipeline - deleteFlowPipeline
   * 
   * Disconnects a pipeline from a Flow. Refused with 409 `portal_in_use` while a portal of this Flow shows it, unless `portal_replacements` names a replacement or null.
   */
  'deleteFlowPipeline'(
    parameters?: Parameters<Paths.DeleteFlowPipeline.PathParameters> | null,
    data?: Paths.DeleteFlowPipeline.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteFlowPipeline.Responses.$204>
  /**
   * putFlowPortals - putFlowPortals
   * 
   * Chooses the pipeline the customer portal (`ecp`) and the installer portal show for this Flow, or none. The pipeline must be connected to the Flow.
   */
  'putFlowPortals'(
    parameters?: Parameters<Paths.PutFlowPortals.PathParameters> | null,
    data?: Paths.PutFlowPortals.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PutFlowPortals.Responses.$200>
}

export interface PathsDictionary {
  ['/v1/pipelines']: {
    /**
     * listPipelines - listPipelines
     * 
     * All pipelines of the organization, with the number of Flows each is connected to.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListPipelines.Responses.$200>
    /**
     * createPipeline - createPipeline
     * 
     * Creates a pipeline. Stage and outcome ids are assigned by the server.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreatePipeline.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreatePipeline.Responses.$201>
  }
  ['/v1/pipelines/{pipelineId}']: {
    /**
     * getPipeline - getPipeline
     * 
     * A pipeline with its stages and outcomes, and the number of Flows it is connected to.
     */
    'get'(
      parameters?: Parameters<Paths.GetPipeline.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetPipeline.Responses.$200>
    /**
     * updatePipeline - updatePipeline
     * 
     * Renames, recolours, reorders, adds and removes stages and outcomes, for every connected Flow at once. Removed ids are never reused. A removed stage's start is dropped from every connection; a removed outcome's tasks move to the outcome named in `redirects`.
     */
    'put'(
      parameters?: Parameters<Paths.UpdatePipeline.PathParameters> | null,
      data?: Paths.UpdatePipeline.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdatePipeline.Responses.$200>
    /**
     * deletePipeline - deletePipeline
     * 
     * Deletes a pipeline and disconnects it from every Flow. Refused with 409 `portal_in_use` while a portal shows it, unless `portal_replacements` names a replacement (or null) for each of those Flows.
     */
    'delete'(
      parameters?: Parameters<Paths.DeletePipeline.PathParameters> | null,
      data?: Paths.DeletePipeline.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeletePipeline.Responses.$204>
  }
  ['/v1/flows/{flowId}/pipelines']: {
    /**
     * getFlowPipelines - getFlowPipelines
     * 
     * Pipelines connected to a Flow with their connections, the fit of each on the current Flow and its newest published versions, and the pipelines the customer and installer portals show.
     */
    'get'(
      parameters?: Parameters<Paths.GetFlowPipelines.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFlowPipelines.Responses.$200>
  }
  ['/v1/flows/{flowId}/pipelines/{pipelineId}']: {
    /**
     * putFlowPipeline - putFlowPipeline
     * 
     * Connects a pipeline to a Flow, or saves where its stages start, its optional end and its outcomes. Checked against the Flow as it is now (422 with `issues` when a start is not a valid boundary). A start that moves keeps its previous entries in `fallback_entries` for older Flow versions.
     */
    'put'(
      parameters?: Parameters<Paths.PutFlowPipeline.PathParameters> | null,
      data?: Paths.PutFlowPipeline.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PutFlowPipeline.Responses.$200>
    /**
     * deleteFlowPipeline - deleteFlowPipeline
     * 
     * Disconnects a pipeline from a Flow. Refused with 409 `portal_in_use` while a portal of this Flow shows it, unless `portal_replacements` names a replacement or null.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteFlowPipeline.PathParameters> | null,
      data?: Paths.DeleteFlowPipeline.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteFlowPipeline.Responses.$204>
  }
  ['/v1/flows/{flowId}/portals']: {
    /**
     * putFlowPortals - putFlowPortals
     * 
     * Chooses the pipeline the customer portal (`ecp`) and the installer portal show for this Flow, or none. The pipeline must be connected to the Flow.
     */
    'put'(
      parameters?: Parameters<Paths.PutFlowPortals.PathParameters> | null,
      data?: Paths.PutFlowPortals.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PutFlowPortals.Responses.$200>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type CreatePipelineReq = Components.Schemas.CreatePipelineReq;
export type DeletePipelineReq = Components.Schemas.DeletePipelineReq;
export type DisconnectReq = Components.Schemas.DisconnectReq;
export type FlowPipeline = Components.Schemas.FlowPipeline;
export type FlowPipelinesResp = Components.Schemas.FlowPipelinesResp;
export type FlowPortals = Components.Schemas.FlowPortals;
export type ListPipelinesResp = Components.Schemas.ListPipelinesResp;
export type Pipeline = Components.Schemas.Pipeline;
export type PipelineConnection = Components.Schemas.PipelineConnection;
export type PipelineIssue = Components.Schemas.PipelineIssue;
export type PipelineOutcome = Components.Schemas.PipelineOutcome;
export type PipelineStage = Components.Schemas.PipelineStage;
export type PipelineStart = Components.Schemas.PipelineStart;
export type PipelineVersionFit = Components.Schemas.PipelineVersionFit;
export type PipelinesErrorResp = Components.Schemas.PipelinesErrorResp;
export type PortalReplacement = Components.Schemas.PortalReplacement;
export type PutConnectionReq = Components.Schemas.PutConnectionReq;
export type PutFlowPortalsReq = Components.Schemas.PutFlowPortalsReq;
export type UpdatePipelineReq = Components.Schemas.UpdatePipelineReq;
