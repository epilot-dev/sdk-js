/* Auto-copied from file-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    namespace Parameters {
        export type ActivityIdQueryParam = /**
         * See https://github.com/ulid/spec
         * example:
         * 01F130Q52Q6MWSNS8N2AVXV4JN
         */
        Schemas.ActivityId /* ulid */;
        export type AsyncOperationQueryParam = boolean;
        export type DeleteTempFileQueryParam = boolean;
        export type EntityIdPathParam = /**
         * example:
         * ef7d985c-2385-44f4-9c71-ae06a52264f8
         */
        Schemas.EntityId;
        export type FillActivityQueryParam = boolean;
        export type StrictQueryParam = boolean;
        export type VersionOnlyQueryParam = boolean;
    }
    export interface PathParameters {
        EntityIdPathParam?: Parameters.EntityIdPathParam;
    }
    export interface QueryParameters {
        StrictQueryParam?: Parameters.StrictQueryParam;
        ActivityIdQueryParam?: Parameters.ActivityIdQueryParam;
        FillActivityQueryParam?: Parameters.FillActivityQueryParam;
        AsyncOperationQueryParam?: Parameters.AsyncOperationQueryParam;
        DeleteTempFileQueryParam?: Parameters.DeleteTempFileQueryParam;
        VersionOnlyQueryParam?: Parameters.VersionOnlyQueryParam;
    }
    namespace Responses {
        /**
         * A generic error returned by the API
         * example:
         * {
         *   "status": 400,
         *   "error": "Bad Request: filename is required"
         * }
         */
        export interface BadRequestError {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
        }
        /**
         * A generic error returned by the API
         * example:
         * {
         *   "status": 409,
         *   "error": "Extracted file content is still being prepared"
         * }
         */
        export interface ConflictError {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
        }
        export type FileAttributeSuggestionErrorResponse = /* A generic error returned by the API */ Schemas.FileAttributeSuggestionError;
        /**
         * A generic error returned by the API
         * example:
         * {
         *   "status": 403,
         *   "error": "Forbidden: You do not have permission to access this file"
         * }
         */
        export interface ForbiddenError {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
        }
        /**
         * A generic error returned by the API
         * example:
         * {
         *   "status": 500,
         *   "error": "Internal Server Error"
         * }
         */
        export interface InternalServerError {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
        }
        export type MeterReadingSuggestionErrorResponse = /* A generic error returned by the API */ Schemas.MeterReadingSuggestionError;
        /**
         * A generic error returned by the API
         * example:
         * {
         *   "status": 404,
         *   "error": "Not Found: File entity not found"
         * }
         */
        export interface NotFoundError {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
        }
        /**
         * A generic error returned by the API
         * example:
         * {
         *   "status": 401,
         *   "error": "Unauthorized: Invalid or expired token"
         * }
         */
        export interface UnauthorizedError {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
        }
        /**
         * A generic error returned by the API
         * example:
         * {
         *   "status": 422,
         *   "error": "File type not allowed"
         * }
         */
        export interface UnprocessableEntityError {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
        }
    }
    namespace Schemas {
        /**
         * See https://github.com/ulid/spec
         * example:
         * 01F130Q52Q6MWSNS8N2AVXV4JN
         */
        export type ActivityId = string; // ulid
        /**
         * Access control list (ACL) for an entity. Defines sharing access to external orgs or users.
         */
        export interface BaseEntityAcl {
            view?: string[];
            edit?: string[];
            delete?: string[];
        }
        /**
         * The user / organization owning this entity.
         *
         * Note: Owner implicitly has access to the entity regardless of ACLs.
         *
         */
        export interface BaseEntityOwner {
            /**
             * example:
             * 123
             */
            org_id: string;
            /**
             * example:
             * 123
             */
            user_id?: string;
        }
        /**
         * Payload for batch version save. Only s3ref payloads are supported.
         */
        export interface BatchSaveFileVersionPayload {
            /**
             * Target file entity to add version to
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            _id?: /**
             * Target file entity to add version to
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            string | string /* uuid */;
            /**
             * Deprecated, use _id instead
             */
            file_entity_id?: string;
            /**
             * example:
             * document.pdf
             */
            filename?: string;
            /**
             * example:
             * application/pdf
             */
            mime_type?: string;
            access_control?: "private" | "public-read";
            s3ref: S3Ref;
        }
        export interface CommonSaveFilePayload {
            [name: string]: any;
            /**
             * if passed, adds a new version to existing file entity
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            _id?: /**
             * if passed, adds a new version to existing file entity
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            string | string /* uuid */;
            /**
             * Deprecated, use _id instead
             */
            file_entity_id?: string;
            /**
             * List of entities to relate the file to
             */
            relations?: FileRelationItem[];
        }
        export interface CreateFileAttributeSuggestionJobRequest {
            /**
             * Schema slug of the entity to suggest values for
             * example:
             * opportunity
             */
            entity_slug: string; // ^[a-zA-Z0-9_-]+$
            /**
             * The entity to suggest values for
             */
            entity_id: string; // uuid
        }
        export interface CreateMeterReadingSuggestionJobRequest {
            /**
             * The meter entity id
             */
            meter_id: string;
            /**
             * The file entity id of the photo
             */
            file_id: string;
            /**
             * Schema slug of the meter entity
             */
            schema?: string;
        }
        /**
         * Request payload to create a ZIP job for bulk file download.
         * Provide either an explicit list of `file_entity_ids` (up to 1000) or an
         * `entity_query` that resolves to file entities (up to 100000).
         *
         */
        export type CreateZipJobPayload = /**
         * Request payload to create a ZIP job for bulk file download.
         * Provide either an explicit list of `file_entity_ids` (up to 1000) or an
         * `entity_query` that resolves to file entities (up to 100000).
         *
         */
        {
            /**
             * List of file entity IDs to include in the ZIP
             * example:
             * [
             *   "ef7d985c-2385-44f4-9c71-ae06a52264f8",
             *   "3fa85f64-5717-4562-b3fc-2c963f66afa6"
             * ]
             */
            file_entity_ids: [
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
             * Entity search query used to resolve files to include in the ZIP
             */
            entity_query?: {
                /**
                 * Lucene-style search query (same syntax as entity search)
                 * example:
                 * _schema:file AND _tags:invoice
                 */
                q: string;
                /**
                 * Sort expression forwarded to the entity search
                 * example:
                 * _created_at:desc
                 */
                sort?: string;
            };
            /**
             * Name of the generated ZIP file
             * example:
             * Documents.zip
             */
            zip_filename?: string;
            /**
             * Email address to notify when the ZIP is ready. Omit to skip the email notification.
             * example:
             * user@example.com
             */
            notify_email?: string; // email
        } | {
            /**
             * List of file entity IDs to include in the ZIP
             * example:
             * [
             *   "ef7d985c-2385-44f4-9c71-ae06a52264f8",
             *   "3fa85f64-5717-4562-b3fc-2c963f66afa6"
             * ]
             */
            file_entity_ids?: [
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
             * Entity search query used to resolve files to include in the ZIP
             */
            entity_query: {
                /**
                 * Lucene-style search query (same syntax as entity search)
                 * example:
                 * _schema:file AND _tags:invoice
                 */
                q: string;
                /**
                 * Sort expression forwarded to the entity search
                 * example:
                 * _created_at:desc
                 */
                sort?: string;
            };
            /**
             * Name of the generated ZIP file
             * example:
             * Documents.zip
             */
            zip_filename?: string;
            /**
             * Email address to notify when the ZIP is ready. Omit to skip the email notification.
             * example:
             * user@example.com
             */
            notify_email?: string; // email
        };
        /**
         * Custom external download url used for the file
         * example:
         * https://some-api-url.com/download?file_id=123
         */
        export type CustomDownloadUrl = string; // uri
        /**
         * Authorization mode for the custom_download_url. `presigned` (the default) uses an HMAC-signed URL; `token` authorizes the download via the caller's bearer token, matched against the exact stored custom_download_url. In token mode the File API returns the unsigned custom_download_url (no expires_at/signature query params) so the stored url matches exactly.
         * example:
         * token
         */
        export type CustomDownloadUrlAuth = "presigned" | "token";
        export type DownloadFilesPayload = {
            id: /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            FileEntityId;
            /**
             * File version
             * example:
             * 0
             */
            version?: number;
        }[];
        /**
         * example:
         * ef7d985c-2385-44f4-9c71-ae06a52264f8
         */
        export type EntityId = string;
        /**
         * URL-friendly identifier for the entity schema
         * example:
         * contact
         */
        export type EntitySlug = string;
        /**
         * A generic error returned by the API
         */
        export interface ErrorObject {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
        }
        export interface FileAttributeSuggestion {
            /**
             * Schema attribute name (field key on the entity)
             */
            attribute_name?: string;
            /**
             * Human readable attribute label
             */
            attribute_label?: string;
            attribute_type?: "date" | "number" | "boolean" | "select" | "string";
            /**
             * Scalar matching the attribute schema. Dates as `YYYY-MM-DD`.
             */
            suggested_value?: /* Scalar matching the attribute schema. Dates as `YYYY-MM-DD`. */ string | number | boolean;
            confidence?: "high" | "medium" | "low";
            /**
             * Page number in the document where the value was found
             */
            source_page?: number;
            /**
             * Quote from the document followed by a short explanation of the mapping
             */
            evidence?: string;
            status?: "suggested" | "accepted" | "discarded";
            /**
             * User id that last updated the suggestion status
             */
            status_updated_by?: string;
            /**
             * Epoch milliseconds of the last status update
             */
            status_updated_at?: number;
            /**
             * Reason given when the suggestion was discarded
             */
            discard_reason?: string;
            /**
             * Whether a user copied the suggested value
             */
            is_copied?: boolean;
            /**
             * User id that copied the suggested value
             */
            copied_by?: string;
            /**
             * Epoch milliseconds when the value was copied
             */
            copied_at?: number;
            /**
             * `new_value` when the entity field is empty, `update` when the suggestion proposes a change
             */
            suggestion_type?: "new_value" | "update";
        }
        /**
         * A generic error returned by the API
         */
        export interface FileAttributeSuggestionError {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
            error_code?: "entity_or_schema_unavailable" | "file_not_extracted" | "extraction_unsupported" | "extraction_failed" | "extraction_status_unavailable" | "processing_enqueue_failed" | "no_file_attribute_suggestions_job" | "job_not_found";
        }
        export interface FileAttributeSuggestionJob {
            /**
             * Attribute suggestion job ID (ULID)
             */
            jobId: string;
            jobStatus: FileAttributeSuggestionJobStatus;
            payload: FileAttributeSuggestionsPayload;
            /**
             * Epoch milliseconds
             */
            createdAt: number;
            /**
             * Epoch milliseconds
             */
            updatedAt: number;
        }
        export interface FileAttributeSuggestionJobStatus {
            status: "INITIATED" | "IN_PROGRESS" | "COMPLETED" | "FAILED";
            /**
             * Progress in percent (0-100)
             */
            progress: number;
            /**
             * Failure reason when status is FAILED
             */
            error?: string;
        }
        export interface FileAttributeSuggestionsPayload {
            file_id: string;
            entity_id: string;
            entity_slug: string;
            /**
             * User id that requested the job
             */
            generated_by?: string;
            /**
             * Epoch milliseconds when the job was requested
             */
            generated_at?: number;
            suggestions: FileAttributeSuggestion[];
        }
        export interface FileAttributes {
            /**
             * example:
             * [
             *   "tag1",
             *   "tag2"
             * ]
             */
            _tags?: string[];
            /**
             * example:
             * [
             *   "8d396871-95a0-4c9d-bb4d-9eda9c35776c",
             *   "da7cdf9a-01be-40c9-a29c-9a8f9f0de6f8"
             * ]
             */
            _purpose?: string[];
            /**
             * Manifest ID used to create/update the entity
             */
            _manifest?: string /* uuid */[];
            /**
             * example:
             * document.pdf
             */
            filename?: string;
            type?: FileType;
            /**
             * MIME type of the file
             * example:
             * application/pdf
             */
            mime_type?: string;
            /**
             * File size in bytes
             * example:
             * 1234
             */
            size_bytes?: number;
            /**
             * Human readable file size
             * example:
             * 1.2 MB
             */
            readable_size?: string;
            /**
             * Content hash (S3 ETag) of the latest file version. For single-part uploads this is the hex MD5 of the content and is stable across orgs, so identical content yields an identical etag. Used to detect real content changes without re-downloading the bytes.
             * example:
             * 9bb58f26192e4ba00f01e2e7b136bbd8
             */
            etag?: string;
            access_control?: "private" | "public-read";
            /**
             * Direct URL for file (public only if file access control is public-read)
             * example:
             * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf
             */
            public_url?: string; // url
            custom_download_url?: /**
             * Custom external download url used for the file
             * example:
             * https://some-api-url.com/download?file_id=123
             */
            CustomDownloadUrl /* uri */;
            custom_download_url_auth?: /**
             * Authorization mode for the custom_download_url. `presigned` (the default) uses an HMAC-signed URL; `token` authorizes the download via the caller's bearer token, matched against the exact stored custom_download_url. In token mode the File API returns the unsigned custom_download_url (no expires_at/signature query params) so the stored url matches exactly.
             * example:
             * token
             */
            CustomDownloadUrlAuth;
            /**
             * Compact German summary for hover and list preview surfaces.
             */
            preview_summary_de?: string;
            /**
             * Short German paragraph summary for file preview surfaces.
             */
            short_summary_de?: string;
            /**
             * Compact English summary for hover and list preview surfaces.
             */
            preview_summary_en?: string;
            /**
             * Short English paragraph summary for file preview surfaces.
             */
            short_summary_en?: string;
            /**
             * AI execution that produced the current summary. Used to correlate user feedback.
             */
            file_summary_execution_id?: string; // uuid
        }
        export interface FileCollectionAttributes {
            /**
             * Name of the collection
             */
            name?: string;
            /**
             * Array of parent collection slugs, empty array if top-level collection
             */
            parents?: string[];
            /**
             * Whether the collection is starred / favorited
             */
            starred?: boolean;
            /**
             * List of location slugs where the collection is enabled. If empty, enabled for all.
             */
            enabled_locations?: string[];
            /**
             * List of purpose IDs where the collection is enabled. If empty, enabled for all.
             */
            enabled_purposes?: string[];
        }
        /**
         * Request body for creating a file collection
         */
        export interface FileCollectionCreateRequest {
            /**
             * Name of the collection
             */
            name: string;
            /**
             * Array of parent collection slugs, empty array if top-level collection
             */
            parents?: string[];
            /**
             * Whether the collection is starred / favorited
             */
            starred?: boolean;
            /**
             * List of location slugs where the collection is enabled. If empty, enabled for all.
             */
            enabled_locations?: string[];
            /**
             * List of purpose IDs where the collection is enabled. If empty, enabled for all.
             */
            enabled_purposes?: string[];
        }
        /**
         * Generated uuid for a file collection
         */
        export type FileCollectionId = string; // uuid
        /**
         * A file collection with identifiers and timestamps
         */
        export interface FileCollectionItem {
            /**
             * Full slug for the collection. Format depends on collection type:
             * - User collection: `_system_files_collection_{entity_uuid}_{user_id}:{collection_name}`
             *   Example: `_system_files_collection_3fa85f64-5717-4562-b3fc-2c963f66afa6_10234:documents`
             * - Global collection: `_system_files_collection_schema_{schema_slug}:{collection_name}`
             *   Example: `_system_files_collection_schema_opportunity:templates`
             *
             * example:
             * _system_files_collection_3fa85f64-5717-4562-b3fc-2c963f66afa6_10234:documents
             */
            slug?: string;
            /**
             * Display name of the collection
             * example:
             * Documents
             */
            name: string;
            id?: /* Generated uuid for a file collection */ FileCollectionId /* uuid */;
            /**
             * Array of parent collection slugs, empty array if top-level collection. Format depends on collection type:
             * - User collection: `_system_files_collection_{entity_uuid}_{user_id}`
             *   Example: `["_system_files_collection_3fa85f64-5717-4562-b3fc-2c963f66afa6_10234"]`
             * - Global collection: `_system_files_collection_schema_{schema_slug}`
             *   Example: `["_system_files_collection_schema_opportunity"]`
             *
             * example:
             * [
             *   "_system_files_collection_3fa85f64-5717-4562-b3fc-2c963f66afa6_10234"
             * ]
             */
            parents?: string[];
            /**
             * Whether the collection is starred / favorited
             * example:
             * false
             */
            starred?: boolean;
            /**
             * Display order for the collection
             * example:
             * 0
             */
            order?: number;
            /**
             * List of location slugs where the collection is enabled. If empty, enabled for all.
             */
            enabled_locations?: string[];
            /**
             * List of purpose slugs where the collection is enabled. If empty, enabled for all.
             * example:
             * [
             *   "9eefcb98-93cf-4c5b-a040-f1d26d57c177",
             *   "5c544c09-a691-43ed-a7fa-0a8b44b5b161"
             * ]
             */
            enabled_purposes?: string[];
            /**
             * Timestamp when the collection was created
             * example:
             * 2024-01-01T12:00:00Z
             */
            created_at?: string; // date-time
            /**
             * Timestamp when the collection was last updated
             * example:
             * 2024-01-02T12:00:00Z
             */
            updated_at?: string; // date-time
        }
        export interface FileEntity {
            /**
             * example:
             * document.pdf
             */
            _title: string;
            _schema: "file";
            /**
             * example:
             * 123
             */
            _org: string;
            _id: /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            FileEntityId;
            /**
             * example:
             * [
             *   "tag1",
             *   "tag2"
             * ]
             */
            _tags?: string[];
            /**
             * example:
             * [
             *   "8d396871-95a0-4c9d-bb4d-9eda9c35776c",
             *   "da7cdf9a-01be-40c9-a29c-9a8f9f0de6f8"
             * ]
             */
            _purpose?: string[];
            /**
             * Manifest ID used to create/update the entity
             */
            _manifest?: string /* uuid */[];
            /**
             * example:
             * document.pdf
             */
            filename: string;
            type: FileType;
            /**
             * MIME type of the file
             * example:
             * application/pdf
             */
            mime_type?: string;
            /**
             * File size in bytes
             * example:
             * 1234
             */
            size_bytes?: number;
            /**
             * Human readable file size
             * example:
             * 1.2 MB
             */
            readable_size?: string;
            /**
             * Content hash (S3 ETag) of the latest file version. For single-part uploads this is the hex MD5 of the content and is stable across orgs, so identical content yields an identical etag. Used to detect real content changes without re-downloading the bytes.
             * example:
             * 9bb58f26192e4ba00f01e2e7b136bbd8
             */
            etag?: string;
            access_control: "private" | "public-read";
            /**
             * Direct URL for file (public only if file access control is public-read)
             * example:
             * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf
             */
            public_url?: string; // url
            custom_download_url?: /**
             * Custom external download url used for the file
             * example:
             * https://some-api-url.com/download?file_id=123
             */
            CustomDownloadUrl /* uri */;
            custom_download_url_auth?: /**
             * Authorization mode for the custom_download_url. `presigned` (the default) uses an HMAC-signed URL; `token` authorizes the download via the caller's bearer token, matched against the exact stored custom_download_url. In token mode the File API returns the unsigned custom_download_url (no expires_at/signature query params) so the stored url matches exactly.
             * example:
             * token
             */
            CustomDownloadUrlAuth;
            /**
             * Compact German summary for hover and list preview surfaces.
             */
            preview_summary_de?: string;
            /**
             * Short German paragraph summary for file preview surfaces.
             */
            short_summary_de?: string;
            /**
             * Compact English summary for hover and list preview surfaces.
             */
            preview_summary_en?: string;
            /**
             * Short English paragraph summary for file preview surfaces.
             */
            short_summary_en?: string;
            /**
             * AI execution that produced the current summary. Used to correlate user feedback.
             */
            file_summary_execution_id?: string; // uuid
            /**
             * Source URL for the file. Included if the entity was created from source_url, or when ?source_url=true
             * example:
             * https://productengineer-content.s3.eu-west-1.amazonaws.com/product-engineer-checklist.pdf
             */
            source_url?: string;
            s3ref?: S3Reference;
            versions: FileItem[];
            _updated_at?: string; // date-time
            _created_at?: string; // date-time
            _acl?: /* Access control list (ACL) for an entity. Defines sharing access to external orgs or users. */ BaseEntityAcl;
            _owners?: /**
             * The user / organization owning this entity.
             *
             * Note: Owner implicitly has access to the entity regardless of ACLs.
             *
             */
            BaseEntityOwner[];
            /**
             * Additional fields that are not part of the schema
             */
            __additional?: {
                [name: string]: any;
            } | null;
        }
        /**
         * example:
         * ef7d985c-2385-44f4-9c71-ae06a52264f8
         */
        export type FileEntityId = /**
         * example:
         * ef7d985c-2385-44f4-9c71-ae06a52264f8
         */
        string | string /* uuid */;
        export interface FileItem {
            s3ref?: S3Ref;
            /**
             * example:
             * document.pdf
             */
            filename?: string;
            /**
             * example:
             * 1234
             */
            size_bytes?: number;
            /**
             * example:
             * 1.2 MB
             */
            readable_size?: string;
            /**
             * example:
             * image/jpeg
             */
            mime_type?: string;
            /**
             * Content hash (S3 ETag) of this file version
             * example:
             * 9bb58f26192e4ba00f01e2e7b136bbd8
             */
            etag?: string;
        }
        export interface FileRelationItem {
            entity_id: /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            EntityId;
            _schema?: /**
             * URL-friendly identifier for the entity schema
             * example:
             * contact
             */
            EntitySlug;
            _tags?: string[];
        }
        export interface FileSummary {
            status?: /* Current state of a file summary job. */ FileSummaryJobStatus;
            /**
             * Current summary job ID when available.
             */
            job_id?: string; // uuid
            /**
             * Whether the current summary can receive user feedback.
             */
            feedback_available?: boolean;
            /**
             * Compact German summary for hover and list preview surfaces.
             */
            preview_summary_de?: string | null;
            /**
             * Short German paragraph summary for file preview surfaces.
             */
            short_summary_de?: string | null;
            /**
             * Compact English summary for hover and list preview surfaces.
             */
            preview_summary_en?: string | null;
            /**
             * Short English paragraph summary for file preview surfaces.
             */
            short_summary_en?: string | null;
        }
        export interface FileSummaryFeedback {
            rating: "up" | "down";
            comment?: string;
            user_id: string;
            submitted_at: string; // date-time
        }
        export interface FileSummaryFeedbackResponse {
            feedback: {
                rating: "up" | "down";
                comment?: string;
                user_id: string;
                submitted_at: string; // date-time
            } | null;
        }
        export interface FileSummaryJob {
            /**
             * File summary job ID.
             */
            job_id: string; // uuid
            file_id: /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            FileEntityId;
            status: /* Current state of a file summary job. */ FileSummaryJobStatus;
            /**
             * Human-readable failure or unsupported reason when available.
             */
            error?: string;
            created_at: string; // date-time
            updated_at: string; // date-time
            completed_at?: string; // date-time
        }
        /**
         * Current state of a file summary job.
         */
        export type FileSummaryJobStatus = "queued" | "waiting_for_extraction" | "processing" | "completed" | "failed" | "unsupported" | "stale";
        export type FileText = {
            status: /* Availability of the plain-text representation for a file entity. */ FileTextStatus;
            text?: string;
            truncated?: boolean;
            total_chars?: number;
        } & (FileTextReady | FileTextNotReady | FileTextUnsupported);
        export interface FileTextNotReady {
            status: "not_ready";
        }
        export interface FileTextReady {
            status: "ready";
            /**
             * Plain-text representation, trimmed and truncated to a server-side limit of 50000 characters.
             */
            text: string;
            /**
             * True when the returned text was cut off by the character limit.
             */
            truncated: boolean;
            /**
             * Length of the full text before truncation.
             */
            total_chars: number;
        }
        /**
         * Availability of the plain-text representation for a file entity.
         */
        export type FileTextStatus = "ready" | "not_ready" | "unsupported";
        export interface FileTextUnsupported {
            status: "unsupported";
        }
        export type FileType = "document" | "document_template" | "text" | "image" | "video" | "audio" | "spreadsheet" | "presentation" | "font" | "archive" | "application" | "unknown";
        export interface FileUpload {
            s3ref?: S3Reference;
            /**
             * example:
             * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/temp/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf?AWSParams=123
             */
            upload_url?: string; // url
            /**
             * Returned only if file is permanent i.e. file_entity_id is passed
             * example:
             * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf
             */
            public_url?: string; // url
        }
        export interface FileValidation {
            /**
             * Identifier of this validation run.
             */
            id: string;
            /**
             * `completed` when every rule was evaluated. `pending` is reserved for check levels that
             * need asynchronous content extraction; `failed` when the observation could not be produced;
             * `skipped` when document validation is not enabled for the organisation - the file was not
             * read and `results` is empty, so callers treat the file as accepted.
             *
             */
            status: "completed" | "pending" | "failed" | "skipped";
            file: /* The file that was validated, with the identity facts collected from its content. */ FileValidationFile;
            observation: /* Everything observed about the file, as passed to the validation rules engine. */ FileValidationObservation;
            results: FileValidationRuleResult[];
            created_at: string; // date-time
        }
        export interface FileValidationConditionResult {
            id: string;
            operator: string;
            outcome: "pass" | "fail" | "uncertain" | "skipped";
            /**
             * True when this outcome makes the file invalid.
             */
            blocking: boolean;
            /**
             * The condition's configured error message.
             */
            message: string;
            evidence?: string;
            explanation?: string;
        }
        /**
         * Deterministic properties of the file. A property that is absent could not be determined
         * (for example the resolution of an image the service cannot decode); conditions that need it
         * are skipped rather than failed.
         *
         */
        export interface FileValidationFacts {
            mime_type?: string;
            size_bytes?: number;
            /**
             * Pages of a PDF; 1 for images.
             */
            page_count?: number;
            /**
             * Longer edge of an image in pixels.
             */
            longer_edge_px?: number;
            is_blank?: boolean;
            is_password_protected?: boolean;
        }
        /**
         * The file that was validated, with the identity facts collected from its content.
         */
        export interface FileValidationFile {
            entity_id?: /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            FileEntityId;
            s3ref?: S3Ref;
            filename?: string;
            /**
             * Mime type detected from the file content, falling back to the declared type.
             */
            mime_type?: string;
            size_bytes?: number;
        }
        /**
         * The file to validate - a saved file entity, or an uploaded object not saved as an entity yet.
         */
        export type FileValidationFileReference = /* The file to validate - a saved file entity, or an uploaded object not saved as an entity yet. */ {
            entity_id: /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            FileEntityId;
        } | {
            s3ref: S3Ref;
        };
        export interface FileValidationJudgement {
            result: "pass" | "fail" | "uncertain";
            confidence?: number;
            evidence?: string;
            explanation?: string;
        }
        /**
         * Everything observed about the file, as passed to the validation rules engine.
         */
        export interface FileValidationObservation {
            facts: /**
             * Deterministic properties of the file. A property that is absent could not be determined
             * (for example the resolution of an image the service cannot decode); conditions that need it
             * are skipped rather than failed.
             *
             */
            FileValidationFacts;
            /**
             * Content judgements keyed by condition id, produced by the document requirements
             * check for `meetsCriteria` conditions at the `standard` and `advanced` levels.
             * Absent when no content check ran (basic level, unsupported file, or the check
             * did not finish within its budget).
             *
             */
            judgements?: {
                [name: string]: FileValidationJudgement;
            };
            /**
             * Document type detected by the content check, when it ran.
             */
            document_type?: {
                slug?: string;
                confidence?: number;
            };
        }
        export interface FileValidationRequest {
            file: /* The file to validate - a saved file entity, or an uploaded object not saved as an entity yet. */ FileValidationFileReference;
            /**
             * Document validation rules to evaluate. Rules of another input type are rejected.
             */
            rule_ids: [
                string,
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
        }
        export interface FileValidationRuleResult {
            rule_id: string;
            rule_title?: string;
            /**
             * The rule's check level.
             */
            level: "basic" | "standard" | "advanced";
            /**
             * True when every blocking condition passed or was skipped.
             */
            is_valid: boolean;
            /**
             * Error messages of blocking conditions that failed.
             */
            failed_parts?: string[];
            /**
             * Error messages of advisory conditions that failed and of uncertain judgements.
             */
            warnings?: string[];
            conditions: FileValidationConditionResult[];
        }
        /**
         * An organization-wide file collection shell scoped to one entity schema
         */
        export interface GlobalFileCollection {
            id: /* Generated uuid for a file collection */ FileCollectionId /* uuid */;
            /**
             * Full immutable taxonomy classification slug
             * example:
             * _system_files_collection_schema_opportunity:customer_documents
             */
            slug: string;
            /**
             * Display name of the collection
             * example:
             * Customer Documents
             */
            name: string;
            /**
             * Bare purpose classification UUIDs. An empty array enables the collection for all purposes.
             */
            enabled_purposes: string /* uuid */[];
            created_at?: string; // date-time
            updated_at?: string; // date-time
        }
        /**
         * Request body for creating a global file collection shell
         */
        export interface GlobalFileCollectionCreateRequest {
            /**
             * Display name; leading and trailing whitespace is removed
             */
            name: string; // .*\S.*
            /**
             * Stable local slug. If omitted, one is derived from the normalized name.
             */
            collection_slug?: string; // ^[a-z0-9][a-z0-9_-]*$
            /**
             * Bare purpose classification UUIDs. An empty array enables the collection for all purposes.
             */
            enabled_purposes?: string /* uuid */[];
        }
        /**
         * Entity API taxonomy bulk job deleting a global file collection
         */
        export interface GlobalFileCollectionDeleteJob {
            /**
             * Entity API taxonomy bulk job ID
             */
            job_id: string; // uuid
            /**
             * Job status as reported by Entity API
             * example:
             * PENDING
             */
            status?: string;
        }
        /**
         * Merge-style request body for updating a global file collection shell
         */
        export interface GlobalFileCollectionUpdateRequest {
            /**
             * Display name; leading and trailing whitespace is removed. Omit to preserve the current name.
             */
            name?: string; // .*\S.*
            /**
             * Bare purpose classification UUIDs. Omit to preserve; pass an empty array to clear restrictions.
             */
            enabled_purposes?: string /* uuid */[];
        }
        /**
         * Another reading to offer instead of `value`. `decimal_shift`: a decimal shift of `value` that is
         * consistent with `last_value` (between it and twice it), offered when `value` itself is implausible and
         * exactly one shift (×0.01, ×0.1 or ×10) fits. `decimal_unverified`: `value` / 10, offered when there is
         * no last reading and `value` is a whole number of at least 6 digits. Null otherwise.
         *
         */
        export type MeterReadingSuggestedAlternative = {
            /**
             * The shifted reading, rounded to 3 decimals
             */
            value: number;
            /**
             * The shifted reading as a string
             */
            value_raw: string;
            reason: "decimal_shift" | "decimal_unverified";
        } | null;
        export interface MeterReadingSuggestion {
            /**
             * ULID of the suggestion
             */
            suggestion_id: string;
            /**
             * The meter counter the reading is for
             */
            counter_id: string;
            /**
             * The suggested reading
             */
            value: number;
            /**
             * The reading as the model returned it
             */
            value_raw: string;
            confidence: "high" | "medium" | "low";
            /**
             * The passage of the photo's transcription the reading was taken from. May be empty when the model
             * read the value from the photo itself (`photo_attached: true`) and it is not in the transcription.
             *
             */
            verbatim_span: string;
            /**
             * Why the model chose this reading
             */
            evidence: string;
            /**
             * Checks against the counter's last reading. `below_last_reading`: the value is below it;
             * `unusually_high`: the value is at least 5 times it; `possible_decimal_shift`: the value looks
             * implausible and exactly one decimal shift of it is plausible (see `suggested_alternative`);
             * `meter_number_mismatch`: the meter number on the photo differs from the meter's;
             * `decimal_unverified`: there is no last reading to compare with and the value is a whole number of
             * at least 6 digits, so the decimal position could not be checked (see `suggested_alternative`).
             * New codes may be added; clients should ignore codes they do not know.
             *
             */
            warnings: ("below_last_reading" | "meter_number_mismatch" | "unusually_high" | "possible_decimal_shift" | "decimal_unverified")[];
            status: "pending" | "accepted" | "dismissed";
            decided_at: string | null; // date-time
            decided_by: string | null;
            /**
             * The counter's latest reading before the job ran, as sent to the model. Null when the counter has
             * no reading or the job was stored before this field existed.
             *
             */
            last_value: number | null;
            /**
             * Timestamp of `last_value`. Null when unknown.
             */
            last_read_at: string | null; // date-time
            suggested_alternative: /**
             * Another reading to offer instead of `value`. `decimal_shift`: a decimal shift of `value` that is
             * consistent with `last_value` (between it and twice it), offered when `value` itself is implausible and
             * exactly one shift (×0.01, ×0.1 or ×10) fits. `decimal_unverified`: `value` / 10, offered when there is
             * no last reading and `value` is a whole number of at least 6 digits. Null otherwise.
             *
             */
            MeterReadingSuggestedAlternative;
            /**
             * Whether the model saw the photo itself (not only its transcription). Null for jobs stored before
             * this field existed.
             *
             */
            photo_attached: boolean | null;
        }
        /**
         * A generic error returned by the API
         */
        export interface MeterReadingSuggestionError {
            /**
             * The HTTP status code of the error
             * example:
             * 400
             */
            status?: number;
            /**
             * The error message
             * example:
             * Bad Request
             */
            error?: string;
            error_code?: "feature_disabled" | "file_not_found" | "not_an_image" | "schema_not_supported" | "file_not_attached" | "job_not_found" | "job_not_completed" | "suggestion_not_found" | "processing_enqueue_failed";
        }
        export interface MeterReadingSuggestionJob {
            meter_id: string;
            file_id: string;
            /**
             * Schema slug of the meter entity
             */
            schema: string;
            file_name: string | null;
            status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "FAILED";
            error: string | null;
            /**
             * When the photo was taken, from its EXIF DateTimeOriginal (or CreateDate). Interpreted as Europe/Berlin time when the photo carries no UTC offset.
             */
            read_at: string | null; // date-time
            read_at_source: "exif" | "none";
            is_meter_photo: boolean | null;
            meter_number_on_image: string | null;
            /**
             * The meter number read from the photo differs from the meter's meter number
             */
            meter_number_mismatch: boolean;
            suggestions: MeterReadingSuggestion[];
            created_at: string; // date-time
            updated_at: string; // date-time
        }
        export interface PublicLink {
            /**
             * ID of the public link
             * example:
             * 3ef5c6d9-818d-45e6-8efb-b1de59079a1c
             */
            id?: string;
            /**
             * Public link of the file
             * example:
             * https://file.sls.epilot.io/v1/files/public/links/3ef5c6d9-818d-45e6-8efb-b1de59079a1c
             */
            link?: string;
            /**
             * The most recent timestamp when the file was accessed
             */
            last_accessed_at?: string;
        }
        export interface PutFileSummaryFeedbackRequest {
            rating: "up" | "down";
            comment?: string;
        }
        export type S3Ref = S3Reference;
        export interface S3Reference {
            /**
             * example:
             * epilot-prod-user-content
             */
            bucket: string;
            /**
             * example:
             * 123/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf
             */
            key: string;
        }
        export interface SaveCustomFilePayload {
            [name: string]: any;
            /**
             * if passed, adds a new version to existing file entity
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            _id?: /**
             * if passed, adds a new version to existing file entity
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            string | string /* uuid */;
            /**
             * Deprecated, use _id instead
             */
            file_entity_id?: string;
            /**
             * List of entities to relate the file to
             */
            relations?: FileRelationItem[];
            /**
             * example:
             * [
             *   "tag1",
             *   "tag2"
             * ]
             */
            _tags?: string[];
            /**
             * example:
             * [
             *   "8d396871-95a0-4c9d-bb4d-9eda9c35776c",
             *   "da7cdf9a-01be-40c9-a29c-9a8f9f0de6f8"
             * ]
             */
            _purpose?: string[];
            /**
             * Manifest ID used to create/update the entity
             */
            _manifest?: string /* uuid */[];
            /**
             * example:
             * document.pdf
             */
            filename?: string;
            type?: FileType;
            /**
             * MIME type of the file
             * example:
             * application/pdf
             */
            mime_type?: string;
            /**
             * File size in bytes
             * example:
             * 1234
             */
            size_bytes?: number;
            /**
             * Human readable file size
             * example:
             * 1.2 MB
             */
            readable_size?: string;
            /**
             * Content hash (S3 ETag) of the latest file version. For single-part uploads this is the hex MD5 of the content and is stable across orgs, so identical content yields an identical etag. Used to detect real content changes without re-downloading the bytes.
             * example:
             * 9bb58f26192e4ba00f01e2e7b136bbd8
             */
            etag?: string;
            access_control?: "private" | "public-read";
            /**
             * Direct URL for file (public only if file access control is public-read)
             * example:
             * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf
             */
            public_url?: string; // url
            custom_download_url?: /**
             * Custom external download url used for the file
             * example:
             * https://some-api-url.com/download?file_id=123
             */
            CustomDownloadUrl /* uri */;
            custom_download_url_auth?: /**
             * Authorization mode for the custom_download_url. `presigned` (the default) uses an HMAC-signed URL; `token` authorizes the download via the caller's bearer token, matched against the exact stored custom_download_url. In token mode the File API returns the unsigned custom_download_url (no expires_at/signature query params) so the stored url matches exactly.
             * example:
             * token
             */
            CustomDownloadUrlAuth;
            /**
             * Compact German summary for hover and list preview surfaces.
             */
            preview_summary_de?: string;
            /**
             * Short German paragraph summary for file preview surfaces.
             */
            short_summary_de?: string;
            /**
             * Compact English summary for hover and list preview surfaces.
             */
            preview_summary_en?: string;
            /**
             * Short English paragraph summary for file preview surfaces.
             */
            short_summary_en?: string;
            /**
             * AI execution that produced the current summary. Used to correlate user feedback.
             */
            file_summary_execution_id?: string; // uuid
        }
        export interface SaveFileFromSourceURLPayload {
            [name: string]: any;
            /**
             * if passed, adds a new version to existing file entity
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            _id?: /**
             * if passed, adds a new version to existing file entity
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            string | string /* uuid */;
            /**
             * Deprecated, use _id instead
             */
            file_entity_id?: string;
            /**
             * List of entities to relate the file to
             */
            relations?: FileRelationItem[];
            /**
             * example:
             * [
             *   "tag1",
             *   "tag2"
             * ]
             */
            _tags?: string[];
            /**
             * example:
             * [
             *   "8d396871-95a0-4c9d-bb4d-9eda9c35776c",
             *   "da7cdf9a-01be-40c9-a29c-9a8f9f0de6f8"
             * ]
             */
            _purpose?: string[];
            /**
             * Manifest ID used to create/update the entity
             */
            _manifest?: string /* uuid */[];
            /**
             * example:
             * document.pdf
             */
            filename?: string;
            type?: FileType;
            /**
             * MIME type of the file
             * example:
             * application/pdf
             */
            mime_type?: string;
            /**
             * File size in bytes
             * example:
             * 1234
             */
            size_bytes?: number;
            /**
             * Human readable file size
             * example:
             * 1.2 MB
             */
            readable_size?: string;
            /**
             * Content hash (S3 ETag) of the latest file version. For single-part uploads this is the hex MD5 of the content and is stable across orgs, so identical content yields an identical etag. Used to detect real content changes without re-downloading the bytes.
             * example:
             * 9bb58f26192e4ba00f01e2e7b136bbd8
             */
            etag?: string;
            access_control?: "private" | "public-read";
            /**
             * Direct URL for file (public only if file access control is public-read)
             * example:
             * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf
             */
            public_url?: string; // url
            custom_download_url?: /**
             * Custom external download url used for the file
             * example:
             * https://some-api-url.com/download?file_id=123
             */
            CustomDownloadUrl /* uri */;
            custom_download_url_auth?: /**
             * Authorization mode for the custom_download_url. `presigned` (the default) uses an HMAC-signed URL; `token` authorizes the download via the caller's bearer token, matched against the exact stored custom_download_url. In token mode the File API returns the unsigned custom_download_url (no expires_at/signature query params) so the stored url matches exactly.
             * example:
             * token
             */
            CustomDownloadUrlAuth;
            /**
             * Compact German summary for hover and list preview surfaces.
             */
            preview_summary_de?: string;
            /**
             * Short German paragraph summary for file preview surfaces.
             */
            short_summary_de?: string;
            /**
             * Compact English summary for hover and list preview surfaces.
             */
            preview_summary_en?: string;
            /**
             * Short English paragraph summary for file preview surfaces.
             */
            short_summary_en?: string;
            /**
             * AI execution that produced the current summary. Used to correlate user feedback.
             */
            file_summary_execution_id?: string; // uuid
            source_url?: /**
             * Custom external download url used for the file
             * example:
             * https://some-api-url.com/download?file_id=123
             */
            CustomDownloadUrl /* uri */;
        }
        export type SaveFilePayload = SaveS3FilePayload | SaveFileFromSourceURLPayload | SaveCustomFilePayload;
        export type SaveFilePayloadV2 = SaveS3FilePayload | SaveFileFromSourceURLPayload | SaveCustomFilePayload;
        export interface SaveS3FilePayload {
            [name: string]: any;
            /**
             * if passed, adds a new version to existing file entity
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            _id?: /**
             * if passed, adds a new version to existing file entity
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            string | string /* uuid */;
            /**
             * Deprecated, use _id instead
             */
            file_entity_id?: string;
            /**
             * List of entities to relate the file to
             */
            relations?: FileRelationItem[];
            /**
             * example:
             * [
             *   "tag1",
             *   "tag2"
             * ]
             */
            _tags?: string[];
            /**
             * example:
             * [
             *   "8d396871-95a0-4c9d-bb4d-9eda9c35776c",
             *   "da7cdf9a-01be-40c9-a29c-9a8f9f0de6f8"
             * ]
             */
            _purpose?: string[];
            /**
             * Manifest ID used to create/update the entity
             */
            _manifest?: string /* uuid */[];
            /**
             * example:
             * document.pdf
             */
            filename?: string;
            type?: FileType;
            /**
             * MIME type of the file
             * example:
             * application/pdf
             */
            mime_type?: string;
            /**
             * File size in bytes
             * example:
             * 1234
             */
            size_bytes?: number;
            /**
             * Human readable file size
             * example:
             * 1.2 MB
             */
            readable_size?: string;
            /**
             * Content hash (S3 ETag) of the latest file version. For single-part uploads this is the hex MD5 of the content and is stable across orgs, so identical content yields an identical etag. Used to detect real content changes without re-downloading the bytes.
             * example:
             * 9bb58f26192e4ba00f01e2e7b136bbd8
             */
            etag?: string;
            access_control?: "private" | "public-read";
            /**
             * Direct URL for file (public only if file access control is public-read)
             * example:
             * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf
             */
            public_url?: string; // url
            custom_download_url?: /**
             * Custom external download url used for the file
             * example:
             * https://some-api-url.com/download?file_id=123
             */
            CustomDownloadUrl /* uri */;
            custom_download_url_auth?: /**
             * Authorization mode for the custom_download_url. `presigned` (the default) uses an HMAC-signed URL; `token` authorizes the download via the caller's bearer token, matched against the exact stored custom_download_url. In token mode the File API returns the unsigned custom_download_url (no expires_at/signature query params) so the stored url matches exactly.
             * example:
             * token
             */
            CustomDownloadUrlAuth;
            /**
             * Compact German summary for hover and list preview surfaces.
             */
            preview_summary_de?: string;
            /**
             * Short German paragraph summary for file preview surfaces.
             */
            short_summary_de?: string;
            /**
             * Compact English summary for hover and list preview surfaces.
             */
            preview_summary_en?: string;
            /**
             * Short English paragraph summary for file preview surfaces.
             */
            short_summary_en?: string;
            /**
             * AI execution that produced the current summary. Used to correlate user feedback.
             */
            file_summary_execution_id?: string; // uuid
            s3ref?: S3Ref;
        }
        export interface UpdateFileAttributeSuggestionStatusRequest {
            suggestionStatusUpdates: [
                ({
                    /**
                     * The attribute_name of the suggestion to update
                     */
                    attribute_name: string;
                    status: "accepted" | "discarded";
                    /**
                     * Set to true when the user copied the suggested value
                     */
                    is_copied?: boolean;
                    /**
                     * Optional reason when status is discarded
                     */
                    discard_reason?: string;
                } | {
                    /**
                     * The attribute_name of the suggestion to update
                     */
                    attribute_name: string;
                    status?: "accepted" | "discarded";
                    /**
                     * Set to true when the user copied the suggested value
                     */
                    is_copied: boolean;
                    /**
                     * Optional reason when status is discarded
                     */
                    discard_reason?: string;
                }),
                ...({
                    /**
                     * The attribute_name of the suggestion to update
                     */
                    attribute_name: string;
                    status: "accepted" | "discarded";
                    /**
                     * Set to true when the user copied the suggested value
                     */
                    is_copied?: boolean;
                    /**
                     * Optional reason when status is discarded
                     */
                    discard_reason?: string;
                } | {
                    /**
                     * The attribute_name of the suggestion to update
                     */
                    attribute_name: string;
                    status?: "accepted" | "discarded";
                    /**
                     * Set to true when the user copied the suggested value
                     */
                    is_copied: boolean;
                    /**
                     * Optional reason when status is discarded
                     */
                    discard_reason?: string;
                })[]
            ];
        }
        export interface UpdateMeterReadingSuggestionStatusRequest {
            status: "accepted" | "dismissed";
        }
        export interface UploadFilePayload {
            /**
             * example:
             * document.pdf
             */
            filename: string;
            /**
             * MIME type of file
             * example:
             * application/pdf
             */
            mime_type?: string;
            /**
             * Used to index the file at the storage layer, which helps when browsing for this file
             * example:
             * 2f6a377c8e78
             */
            index_tag?: string;
            /**
             * Allows passing in custom metadata for the file, expects key-value pairs of string type
             * example:
             * {
             *   "color": "blue"
             * }
             */
            metadata?: {
                [name: string]: string;
            };
        }
        export interface VerifyCustomDownloadUrlPayload {
            /**
             * Custom external download url with signature and expiration time
             * example:
             * https://some-api-url.com?file_id=123&expires_at=1699273500029&signature=abcdefg
             */
            custom_download_url: string;
        }
        /**
         * ZIP job status and result
         */
        export interface ZipJob {
            /**
             * Unique identifier for the ZIP job
             * example:
             * 3fa85f64-5717-4562-b3fc-2c963f66afa6
             */
            job_id?: string; // uuid
            /**
             * Current status of the ZIP job
             * example:
             * completed
             */
            status?: "queued" | "downloading" | "zipping" | "uploading" | "sending_notification" | "completed" | "failed";
            /**
             * Progress information for the job
             */
            progress?: {
                /**
                 * Total number of files to process
                 * example:
                 * 100
                 */
                total_files?: number;
                /**
                 * Number of files successfully downloaded
                 * example:
                 * 75
                 */
                downloaded_files?: number;
                /**
                 * Number of files that failed to download
                 * example:
                 * 2
                 */
                failed_files?: number;
            };
            /**
             * Result of the completed ZIP job
             */
            result?: {
                /**
                 * File entity ID of the generated ZIP
                 * example:
                 * ef7d985c-2385-44f4-9c71-ae06a52264f8
                 */
                file_entity_id?: string; // uuid
                /**
                 * Presigned download URL (expires in 24 hours)
                 * example:
                 * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/files.zip?X-Amz-...
                 */
                download_url?: string; // uri
                /**
                 * When the download URL expires
                 * example:
                 * 2024-01-02T12:00:00Z
                 */
                expires_at?: string; // date-time
                /**
                 * Size of the generated ZIP file in bytes
                 * example:
                 * 104857600
                 */
                zip_size_bytes?: number;
            };
            /**
             * Error message if job failed
             * example:
             * Failed to download file: access denied
             */
            error?: string;
            /**
             * When the job was created
             * example:
             * 2024-01-01T12:00:00Z
             */
            created_at?: string; // date-time
            /**
             * User ID who created the job
             * example:
             * 10234
             */
            created_by?: string;
            /**
             * Organization ID
             * example:
             * 123
             */
            org_id?: string;
            /**
             * When the job was last updated
             * example:
             * 2024-01-01T12:05:00Z
             */
            updated_at?: string; // date-time
        }
    }
}
export declare namespace Paths {
    namespace AccessPublicLink {
        namespace Parameters {
            export type Filename = string;
            export type Hash = string;
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
            filename: Parameters.Filename;
        }
        export interface QueryParameters {
            hash?: Parameters.Hash;
        }
        namespace Responses {
            export interface $302 {
            }
            export type $404 = /* A generic error returned by the API */ Components.Schemas.ErrorObject;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace CreateFileAttributeSuggestionJob {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = Components.Schemas.CreateFileAttributeSuggestionJobRequest;
        namespace Responses {
            export type $202 = Components.Schemas.FileAttributeSuggestionJob;
            export type $400 = Components.Responses.FileAttributeSuggestionErrorResponse;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = Components.Responses.FileAttributeSuggestionErrorResponse;
            export type $422 = Components.Responses.FileAttributeSuggestionErrorResponse;
            export type $500 = Components.Responses.FileAttributeSuggestionErrorResponse;
            export type $503 = Components.Responses.FileAttributeSuggestionErrorResponse;
        }
    }
    namespace CreateFileSummaryJob {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $202 = Components.Schemas.FileSummaryJob;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace CreateGlobalFileCollection {
        namespace Parameters {
            export type SchemaSlug = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            schemaSlug: Parameters.SchemaSlug /* ^[a-zA-Z0-9_-]+$ */;
        }
        export type RequestBody = /* Request body for creating a global file collection shell */ Components.Schemas.GlobalFileCollectionCreateRequest;
        namespace Responses {
            export type $200 = /* An organization-wide file collection shell scoped to one entity schema */ Components.Schemas.GlobalFileCollection;
            export type $201 = /* An organization-wide file collection shell scoped to one entity schema */ Components.Schemas.GlobalFileCollection;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $409 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 409,
             *   "error": "Extracted file content is still being prepared"
             * }
             */
            Components.Responses.ConflictError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace CreateMeterReadingSuggestionJob {
        export type RequestBody = Components.Schemas.CreateMeterReadingSuggestionJobRequest;
        namespace Responses {
            export type $202 = Components.Schemas.MeterReadingSuggestionJob;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = Components.Responses.MeterReadingSuggestionErrorResponse;
            export type $409 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 409,
             *   "error": "Extracted file content is still being prepared"
             * }
             */
            Components.Responses.ConflictError;
            export type $422 = Components.Responses.MeterReadingSuggestionErrorResponse;
            export type $500 = Components.Responses.MeterReadingSuggestionErrorResponse;
        }
    }
    namespace CreateUserSchemaFileCollection {
        namespace Parameters {
            export type Slug = string;
        }
        export interface PathParameters {
            slug: Parameters.Slug;
        }
        export type RequestBody = /* Request body for creating a file collection */ Components.Schemas.FileCollectionCreateRequest;
        namespace Responses {
            export type $201 = /* A file collection with identifiers and timestamps */ Components.Schemas.FileCollectionItem;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace CreateZipJob {
        export type RequestBody = /**
         * Request payload to create a ZIP job for bulk file download.
         * Provide either an explicit list of `file_entity_ids` (up to 1000) or an
         * `entity_query` that resolves to file entities (up to 100000).
         *
         */
        Components.Schemas.CreateZipJobPayload;
        namespace Responses {
            export type $202 = /* ZIP job status and result */ Components.Schemas.ZipJob;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace DeleteFile {
        namespace Parameters {
            export type ActivityId = /**
             * See https://github.com/ulid/spec
             * example:
             * 01F130Q52Q6MWSNS8N2AVXV4JN
             */
            Components.Schemas.ActivityId /* ulid */;
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
            /**
             * Provide `true` to permanently delete the file from storage, otherwise it will be soft-deleted
             */
            export type Purge = boolean;
            export type Strict = boolean;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            purge?: /* Provide `true` to permanently delete the file from storage, otherwise it will be soft-deleted */ Parameters.Purge;
            activity_id?: Parameters.ActivityId;
            strict?: Parameters.Strict;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileEntity;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace DeleteGlobalFileCollection {
        namespace Responses {
            export type $202 = /* Entity API taxonomy bulk job deleting a global file collection */ Components.Schemas.GlobalFileCollectionDeleteJob;
            export interface $204 {
            }
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace DeleteSession {
        namespace Responses {
            export interface $200 {
            }
        }
    }
    namespace DeleteUserSchemaFileCollection {
        namespace Parameters {
            export type CollectionSlug = string;
            export type Slug = string;
        }
        export interface PathParameters {
            slug: Parameters.Slug;
            collectionSlug: Parameters.CollectionSlug;
        }
        namespace Responses {
            export interface $200 {
            }
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace DownloadFile {
        namespace Parameters {
            export type Attachment = boolean;
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
            export type Version = number;
            export interface XTrack {
                [name: string]: string;
            }
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            version?: Parameters.Version;
            attachment?: Parameters.Attachment;
            "x-track"?: Parameters.XTrack;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * Pre-signed S3 URL valid for downloading the file
                 * example:
                 * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/temp/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf?AWSParams=123
                 */
                download_url?: string; // uri
            }
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace DownloadFiles {
        export type RequestBody = Components.Schemas.DownloadFilesPayload;
        namespace Responses {
            export type $200 = {
                /**
                 * Pre-signed S3 URL for downloading the file
                 * example:
                 * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/temp/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf?AWSParams=123
                 */
                download_url?: string; // uri
                /**
                 * The file entity ID (matches the requested ID)
                 */
                file_entity_id?: string; // uuid
            }[];
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace DownloadS3File {
        namespace Parameters {
            export type Attachment = boolean;
            export type S3Bucket = string;
            export type S3Key = string;
        }
        export interface QueryParameters {
            s3_key: Parameters.S3Key;
            s3_bucket: Parameters.S3Bucket;
            attachment?: Parameters.Attachment;
        }
        namespace Responses {
            export interface $200 {
                /**
                 * Pre-signed S3 URL valid for downloading the file
                 * example:
                 * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/temp/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf?AWSParams=123
                 */
                download_url?: string; // uri
            }
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GenerateFileSummary {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $202 = Components.Schemas.FileSummaryJob;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GeneratePublicLink {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            /**
             * The public URL that can be shared externally
             */
            export type $201 = string;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetCurrentFileSummaryJob {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileSummaryJob;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetFile {
        namespace Parameters {
            export type Async = boolean;
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
            /**
             * Generate a source_url for the file entity, if it doesn't have one
             */
            export type SourceUrl = boolean;
            export type Strict = boolean;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            source_url?: /* Generate a source_url for the file entity, if it doesn't have one */ Parameters.SourceUrl;
            strict?: Parameters.Strict;
            async?: Parameters.Async;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileEntity;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetFileAttributeSuggestionJob {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
            export type JobId = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
            job_id: Parameters.JobId;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileAttributeSuggestionJob;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = Components.Responses.FileAttributeSuggestionErrorResponse;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetFileSummary {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileSummary;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetFileSummaryFeedback {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileSummaryFeedbackResponse;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetFileSummaryJob {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
            export type JobId = string; // uuid
        }
        export interface PathParameters {
            id: Parameters.Id;
            job_id: Parameters.JobId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileSummaryJob;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetFileText {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileText;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetFilesInCollection {
        namespace Parameters {
            export type CollectionSlug = string;
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.EntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
            collectionSlug: Parameters.CollectionSlug;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileEntity[];
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /* A generic error returned by the API */ Components.Schemas.ErrorObject;
            export type $404 = /* A generic error returned by the API */ Components.Schemas.ErrorObject;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetGlobalFileCollection {
        namespace Responses {
            export type $200 = /* An organization-wide file collection shell scoped to one entity schema */ Components.Schemas.GlobalFileCollection;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetGlobalFileCollections {
        namespace Parameters {
            export type SchemaSlug = string;
        }
        export interface PathParameters {
            schemaSlug: Parameters.SchemaSlug;
        }
        namespace Responses {
            export type $200 = /* A file collection with identifiers and timestamps */ Components.Schemas.FileCollectionItem[];
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetLatestFileAttributeSuggestions {
        namespace Parameters {
            export type EntityId = string; // uuid
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            entity_id: Parameters.EntityId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.FileAttributeSuggestionJob;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = Components.Responses.FileAttributeSuggestionErrorResponse;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetSession {
        namespace Responses {
            export interface $200 {
            }
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
        }
    }
    namespace GetUserSchemaFileCollections {
        namespace Parameters {
            export type Slug = string;
        }
        export interface PathParameters {
            slug: Parameters.Slug;
        }
        namespace Responses {
            export type $200 = /* A file collection with identifiers and timestamps */ Components.Schemas.FileCollectionItem[];
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace GetZipJob {
        namespace Parameters {
            export type JobId = string; // uuid
        }
        export interface PathParameters {
            job_id: Parameters.JobId /* uuid */;
        }
        namespace Responses {
            export type $200 = /* ZIP job status and result */ Components.Schemas.ZipJob;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace ListMeterReadingSuggestions {
        namespace Parameters {
            export type MeterId = string;
            export type Schema = string;
        }
        export interface QueryParameters {
            meter_id: Parameters.MeterId;
            schema?: Parameters.Schema;
        }
        namespace Responses {
            export interface $200 {
                results: Components.Schemas.MeterReadingSuggestionJob[];
            }
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = Components.Responses.MeterReadingSuggestionErrorResponse;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace ListPublicLinksForFile {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $200 {
                results?: Components.Schemas.PublicLink[];
            }
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $501 = /* A generic error returned by the API */ Components.Schemas.ErrorObject;
        }
    }
    namespace PreviewFile {
        namespace Parameters {
            export type H = number;
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
            export type Version = number;
            export type W = number;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            version?: Parameters.Version;
            w?: Parameters.W;
            h?: Parameters.H;
        }
        namespace Responses {
            export type $200 = string; // binary
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace PreviewPublicFile {
        namespace Parameters {
            export type H = number;
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
            export type KeepOriginal = boolean;
            export type OrgId = string;
            export type Version = number;
            export type W = number;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export interface QueryParameters {
            version?: Parameters.Version;
            w?: Parameters.W;
            h?: Parameters.H;
            keep_original?: Parameters.KeepOriginal;
            org_id?: Parameters.OrgId;
        }
        namespace Responses {
            export type $200 = string; // binary
            export interface $204 {
            }
            export interface $302 {
            }
            export interface $304 {
            }
            export type $403 = /* A generic error returned by the API */ Components.Schemas.ErrorObject;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace PreviewS3File {
        namespace Parameters {
            export type H = number;
            export type W = number;
        }
        export interface QueryParameters {
            w?: Parameters.W;
            h?: Parameters.H;
        }
        export type RequestBody = Components.Schemas.S3Ref;
        namespace Responses {
            export type $200 = string; // binary
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace PreviewS3FileGet {
        namespace Parameters {
            export type Bucket = string;
            export type H = number;
            export type Key = string;
            export type W = number;
        }
        export interface QueryParameters {
            key: Parameters.Key;
            bucket: Parameters.Bucket;
            w?: Parameters.W;
            h?: Parameters.H;
        }
        namespace Responses {
            export type $200 = string; // binary
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace PutFileSummaryFeedback {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        export type RequestBody = Components.Schemas.PutFileSummaryFeedbackRequest;
        namespace Responses {
            export type $200 = Components.Schemas.FileSummaryFeedbackResponse;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $409 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 409,
             *   "error": "Extracted file content is still being prepared"
             * }
             */
            Components.Responses.ConflictError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace RevokePublicLink {
        namespace Parameters {
            export type Id = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
        }
        namespace Responses {
            export interface $204 {
            }
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $501 = /* A generic error returned by the API */ Components.Schemas.ErrorObject;
        }
    }
    namespace SaveFile {
        namespace Parameters {
            export type ActivityId = /**
             * See https://github.com/ulid/spec
             * example:
             * 01F130Q52Q6MWSNS8N2AVXV4JN
             */
            Components.Schemas.ActivityId /* ulid */;
            export type Async = boolean;
            export type VersionOnly = boolean;
        }
        export interface QueryParameters {
            activity_id?: Parameters.ActivityId;
            async?: Parameters.Async;
            version_only?: Parameters.VersionOnly;
        }
        export type RequestBody = Components.Schemas.SaveFilePayload;
        namespace Responses {
            export type $201 = Components.Schemas.FileEntity;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $422 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 422,
             *   "error": "File type not allowed"
             * }
             */
            Components.Responses.UnprocessableEntityError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace SaveFileV2 {
        namespace Parameters {
            export type ActivityId = /**
             * See https://github.com/ulid/spec
             * example:
             * 01F130Q52Q6MWSNS8N2AVXV4JN
             */
            Components.Schemas.ActivityId /* ulid */;
            export type Async = boolean;
            export type DeleteTempFile = boolean;
            export type FillActivity = boolean;
            export type Strict = boolean;
            export type VersionOnly = boolean;
        }
        export interface QueryParameters {
            activity_id?: Parameters.ActivityId;
            fill_activity?: Parameters.FillActivity;
            strict?: Parameters.Strict;
            async?: Parameters.Async;
            delete_temp_file?: Parameters.DeleteTempFile;
            version_only?: Parameters.VersionOnly;
        }
        export type RequestBody = Components.Schemas.SaveFilePayloadV2 | [
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?,
            /* Payload for batch version save. Only s3ref payloads are supported. */ Components.Schemas.BatchSaveFileVersionPayload?
        ];
        namespace Responses {
            export type $200 = Components.Schemas.FileEntity;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $422 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 422,
             *   "error": "File type not allowed"
             * }
             */
            Components.Responses.UnprocessableEntityError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace UpdateFileAttributeSuggestionStatus {
        namespace Parameters {
            export type Id = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
            export type JobId = string;
        }
        export interface PathParameters {
            id: Parameters.Id;
            job_id: Parameters.JobId;
        }
        export type RequestBody = Components.Schemas.UpdateFileAttributeSuggestionStatusRequest;
        namespace Responses {
            export type $200 = Components.Schemas.FileAttributeSuggestionJob;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = Components.Responses.FileAttributeSuggestionErrorResponse;
            export type $409 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 409,
             *   "error": "Extracted file content is still being prepared"
             * }
             */
            Components.Responses.ConflictError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace UpdateGlobalFileCollection {
        export type RequestBody = /* Merge-style request body for updating a global file collection shell */ Components.Schemas.GlobalFileCollectionUpdateRequest;
        namespace Responses {
            export type $200 = /* An organization-wide file collection shell scoped to one entity schema */ Components.Schemas.GlobalFileCollection;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace UpdateMeterReadingSuggestionStatus {
        namespace Parameters {
            export type FileId = string;
            export type MeterId = string;
            export type SuggestionId = string;
        }
        export interface PathParameters {
            meter_id: Parameters.MeterId;
            file_id: Parameters.FileId;
            suggestion_id: Parameters.SuggestionId;
        }
        export type RequestBody = Components.Schemas.UpdateMeterReadingSuggestionStatusRequest;
        namespace Responses {
            export type $200 = Components.Schemas.MeterReadingSuggestionJob;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = Components.Responses.MeterReadingSuggestionErrorResponse;
            export type $409 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 409,
             *   "error": "Extracted file content is still being prepared"
             * }
             */
            Components.Responses.ConflictError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace UpdateUserSchemaFileCollection {
        namespace Parameters {
            export type CollectionSlug = string;
            export type Slug = string;
        }
        export interface PathParameters {
            slug: Parameters.Slug;
            collectionSlug: Parameters.CollectionSlug;
        }
        export type RequestBody = Components.Schemas.FileCollectionAttributes;
        namespace Responses {
            export type $200 = /* A file collection with identifiers and timestamps */ Components.Schemas.FileCollectionItem;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace UploadFile {
        namespace Parameters {
            export type FileEntityId = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface QueryParameters {
            file_entity_id?: Parameters.FileEntityId;
        }
        export type RequestBody = Components.Schemas.UploadFilePayload;
        namespace Responses {
            export interface $201 {
                s3ref?: Components.Schemas.S3Reference;
                /**
                 * example:
                 * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/temp/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf?AWSParams=123
                 */
                upload_url?: string; // url
                /**
                 * Returned only if file is permanent i.e. file_entity_id is passed
                 * example:
                 * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf
                 */
                public_url?: string; // url
            }
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $422 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 422,
             *   "error": "File type not allowed"
             * }
             */
            Components.Responses.UnprocessableEntityError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace UploadFilePublic {
        export type RequestBody = Components.Schemas.UploadFilePayload;
        namespace Responses {
            export interface $201 {
                s3ref?: Components.Schemas.S3Reference;
                /**
                 * Pre-signed URL for uploading the file via PUT request
                 * example:
                 * https://epilot-prod-user-content.s3.eu-central-1.amazonaws.com/123/temp/4d689aeb-1497-4410-a9fe-b36ca9ac4389/document.pdf?AWSParams=123
                 */
                upload_url?: string; // url
                /**
                 * Error message if the upload preparation failed
                 * example:
                 * File entity not found
                 */
                error?: string;
            }
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $422 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 422,
             *   "error": "File type not allowed"
             * }
             */
            Components.Responses.UnprocessableEntityError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace UploadFileV2 {
        namespace Parameters {
            export type FileEntityId = /**
             * example:
             * ef7d985c-2385-44f4-9c71-ae06a52264f8
             */
            Components.Schemas.FileEntityId;
        }
        export interface QueryParameters {
            file_entity_id?: Parameters.FileEntityId;
        }
        export type RequestBody = Components.Schemas.UploadFilePayload;
        namespace Responses {
            export type $201 = Components.Schemas.FileUpload;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $422 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 422,
             *   "error": "File type not allowed"
             * }
             */
            Components.Responses.UnprocessableEntityError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace V1Collections$SchemaSlug$CollectionId {
        namespace Parameters {
            export type CollectionId = /* Generated uuid for a file collection */ Components.Schemas.FileCollectionId /* uuid */;
            export type SchemaSlug = string; // ^[a-zA-Z0-9_-]+$
        }
        export interface PathParameters {
            schemaSlug: Parameters.SchemaSlug /* ^[a-zA-Z0-9_-]+$ */;
            collectionId: Parameters.CollectionId;
        }
    }
    namespace ValidateFile {
        export type RequestBody = Components.Schemas.FileValidationRequest;
        namespace Responses {
            export type $200 = Components.Schemas.FileValidation;
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $403 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 403,
             *   "error": "Forbidden: You do not have permission to access this file"
             * }
             */
            Components.Responses.ForbiddenError;
            export type $404 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 404,
             *   "error": "Not Found: File entity not found"
             * }
             */
            Components.Responses.NotFoundError;
            export type $413 = /* A generic error returned by the API */ Components.Schemas.ErrorObject;
            export type $422 = /* A generic error returned by the API */ Components.Schemas.ErrorObject;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
    namespace VerifyCustomDownloadUrl {
        export type RequestBody = Components.Schemas.VerifyCustomDownloadUrlPayload;
        namespace Responses {
            export interface $200 {
                /**
                 * Whether the URL is valid and not expired
                 */
                valid?: boolean;
            }
            export type $400 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 400,
             *   "error": "Bad Request: filename is required"
             * }
             */
            Components.Responses.BadRequestError;
            export type $401 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 401,
             *   "error": "Unauthorized: Invalid or expired token"
             * }
             */
            Components.Responses.UnauthorizedError;
            export type $500 = /**
             * A generic error returned by the API
             * example:
             * {
             *   "status": 500,
             *   "error": "Internal Server Error"
             * }
             */
            Components.Responses.InternalServerError;
        }
    }
}


export interface OperationMethods {
  /**
   * uploadFileV2 - uploadFileV2
   * 
   * Create pre-signed S3 URL to upload a file to keep temporarily (one week).
   * 
   * Use the saveFileV2 operation to store file file permanently.
   * 
   */
  'uploadFileV2'(
    parameters?: Parameters<Paths.UploadFileV2.QueryParameters> | null,
    data?: Paths.UploadFileV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UploadFileV2.Responses.$201>
  /**
   * saveFileV2 - saveFileV2
   * 
   * Saves a permanent file entity. Updates an existing file entity when `_id` is passed.
   * 
   * Saves metadata to file entity and stores a version when `s3ref` or `source_url` is passed.
   * 
   */
  'saveFileV2'(
    parameters?: Parameters<Paths.SaveFileV2.QueryParameters> | null,
    data?: Paths.SaveFileV2.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SaveFileV2.Responses.$200>
  /**
   * uploadFile - uploadFile
   * 
   * **DEPRECATED** - Will be removed on **2025-06-30**. Use `POST /v2/files/upload` instead.
   * 
   * ## Migration Guide
   * Replace calls to this endpoint with `uploadFileV2`:
   * 
   * | v1 Parameter | v2 Parameter | Notes |
   * |--------------|--------------|-------|
   * | `file_entity_id` | `file_entity_id` | No change |
   * 
   * The v2 response includes the same fields with improved structure.
   * 
   * ---
   * 
   * Create pre-signed S3 URL to upload a file to keep temporarily (one week).
   * 
   * Use the saveFile operation to store file file permanently.
   * 
   */
  'uploadFile'(
    parameters?: Parameters<Paths.UploadFile.QueryParameters> | null,
    data?: Paths.UploadFile.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UploadFile.Responses.$201>
  /**
   * saveFile - saveFile
   * 
   * **DEPRECATED** - Will be removed on **2025-06-30**. Use `POST /v2/files` instead.
   * 
   * ## Migration Guide
   * Replace calls to this endpoint with `saveFileV2`:
   * 
   * | v1 Feature | v2 Feature | Notes |
   * |------------|------------|-------|
   * | `activity_id` param | `activity_id` param | No change |
   * | `async` param | `async` param | No change |
   * | - | `fill_activity` param | New in v2 |
   * | - | `strict` param | New in v2 |
   * | - | `delete_temp_file` param | New in v2, defaults to true |
   * 
   * The v2 endpoint supports additional parameters for better control over file saving behavior.
   * 
   * ---
   * 
   * Create / Update a permanent File entity.
   * 
   * Makes file object permanent and saves metadata to file entity.
   * 
   */
  'saveFile'(
    parameters?: Parameters<Paths.SaveFile.QueryParameters> | null,
    data?: Paths.SaveFile.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SaveFile.Responses.$201>
  /**
   * getFile - getFile
   * 
   * Get a file entity by id
   */
  'getFile'(
    parameters?: Parameters<Paths.GetFile.QueryParameters & Paths.GetFile.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFile.Responses.$200>
  /**
   * deleteFile - deleteFile
   * 
   * Delete a file entity by id
   */
  'deleteFile'(
    parameters?: Parameters<Paths.DeleteFile.QueryParameters & Paths.DeleteFile.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteFile.Responses.$200>
  /**
   * downloadFile - downloadFile
   * 
   * Generate a pre-signed download URL for a file.
   * 
   * The returned URL is valid for a limited time (typically 15 minutes) and can be used to download the file directly.
   * 
   * **Download attribution (`x-track-*`):** any query parameter whose name starts with
   * `x-track-` is treated as opaque tracking metadata and signed into the returned URL, so it
   * shows up in the S3 access logs / CloudTrail data events when the link is actually opened.
   * This is a generic, service-agnostic channel — e.g. the customer portal sends
   * `x-track-portal-id` and `x-track-contact-id`. Only the `x-track-` namespace is forwarded;
   * the values cannot affect how S3 resolves or serves the object. Parameter names must match
   * `^x-track-[a-z0-9](?:[a-z0-9_-]{0,38}[a-z0-9])?$`, values are capped at 256 characters, and
   * at most 10 such parameters are honoured (see the `x-track` parameter below).
   * 
   */
  'downloadFile'(
    parameters?: Parameters<Paths.DownloadFile.QueryParameters & Paths.DownloadFile.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DownloadFile.Responses.$200>
  /**
   * downloadS3File - downloadS3File
   * 
   * Generate a pre-signed download URL for a file using its S3 reference.
   * 
   * Use this endpoint when you have the S3 bucket and key but not the file entity ID.
   * 
   */
  'downloadS3File'(
    parameters?: Parameters<Paths.DownloadS3File.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DownloadS3File.Responses.$200>
  /**
   * downloadFiles - downloadFiles
   * 
   * Bulk generate pre-signed download URLs for multiple files in a single request.
   * 
   * This is more efficient than calling `downloadFile` multiple times when you need to download several files.
   * 
   */
  'downloadFiles'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.DownloadFiles.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DownloadFiles.Responses.$200>
  /**
   * createZipJob - createZipJob
   * 
   * Create a background job to ZIP multiple files and send a download link via email.
   * 
   * For bulk downloads of more than 50 files, use this async endpoint instead of client-side zipping.
   * The job will:
   * 1. Download all requested files from S3
   * 2. Create a ZIP archive
   * 3. Upload the ZIP to temporary storage
   * 4. Send an email notification with the download link
   * 
   * Permissions: requires `entity:download` on files. With `file_entity_ids` every file must be
   * viewable by the caller, otherwise the request is rejected with 403. An `entity_query` is
   * resolved with the caller's permissions when the job is created (restricted to `_schema:file`);
   * only the files it returns are zipped. A query that matches no viewable files returns 400.
   * 
   * The ZIP file will be available for 7 days.
   * 
   */
  'createZipJob'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateZipJob.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateZipJob.Responses.$202>
  /**
   * getZipJob - getZipJob
   * 
   * Get the status of a ZIP job
   */
  'getZipJob'(
    parameters?: Parameters<Paths.GetZipJob.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetZipJob.Responses.$200>
  /**
   * getFileSummary - getFileSummary
   * 
   * Get summary text for a file entity together with the current summary job status when available.
   */
  'getFileSummary'(
    parameters?: Parameters<Paths.GetFileSummary.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFileSummary.Responses.$200>
  /**
   * getFileSummaryFeedback - Get file summary feedback
   * 
   * Get the authenticated user's feedback for the current generated file summary.
   */
  'getFileSummaryFeedback'(
    parameters?: Parameters<Paths.GetFileSummaryFeedback.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFileSummaryFeedback.Responses.$200>
  /**
   * putFileSummaryFeedback - Submit file summary feedback
   * 
   * Upsert thumbs up/down feedback for the current generated file summary.
   */
  'putFileSummaryFeedback'(
    parameters?: Parameters<Paths.PutFileSummaryFeedback.PathParameters> | null,
    data?: Paths.PutFileSummaryFeedback.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PutFileSummaryFeedback.Responses.$200>
  /**
   * createFileSummaryJob - createFileSummaryJob
   * 
   * Create or return the current AI summary job for a file entity.
   */
  'createFileSummaryJob'(
    parameters?: Parameters<Paths.CreateFileSummaryJob.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateFileSummaryJob.Responses.$202>
  /**
   * getCurrentFileSummaryJob - getCurrentFileSummaryJob
   * 
   * Get the latest AI summary job for the file entity's current source.
   */
  'getCurrentFileSummaryJob'(
    parameters?: Parameters<Paths.GetCurrentFileSummaryJob.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetCurrentFileSummaryJob.Responses.$200>
  /**
   * getFileSummaryJob - getFileSummaryJob
   * 
   * Get an AI summary job by id.
   */
  'getFileSummaryJob'(
    parameters?: Parameters<Paths.GetFileSummaryJob.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFileSummaryJob.Responses.$200>
  /**
   * generateFileSummary - generateFileSummary
   * 
   * Compatibility alias for creating or returning the current AI summary job for a file entity.
   */
  'generateFileSummary'(
    parameters?: Parameters<Paths.GenerateFileSummary.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GenerateFileSummary.Responses.$202>
  /**
   * createFileAttributeSuggestionJob - createFileAttributeSuggestionJob
   * 
   * Start an auto-fill job that reads the file's extracted text and suggests values for the related entity's attributes. Requires `entity:view` on the file and on the related entity. Returns 404 with `error_code: file_not_extracted` while the file has not been extracted yet; callers retry until the extraction is ready.
   */
  'createFileAttributeSuggestionJob'(
    parameters?: Parameters<Paths.CreateFileAttributeSuggestionJob.PathParameters> | null,
    data?: Paths.CreateFileAttributeSuggestionJob.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateFileAttributeSuggestionJob.Responses.$202>
  /**
   * getLatestFileAttributeSuggestions - getLatestFileAttributeSuggestions
   * 
   * Get the most recent attribute suggestion job of any status for the file and the given entity. Returns 404 with `error_code: no_file_attribute_suggestions_job` when auto-fill has not run yet.
   */
  'getLatestFileAttributeSuggestions'(
    parameters?: Parameters<Paths.GetLatestFileAttributeSuggestions.QueryParameters & Paths.GetLatestFileAttributeSuggestions.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetLatestFileAttributeSuggestions.Responses.$200>
  /**
   * getFileAttributeSuggestionJob - getFileAttributeSuggestionJob
   * 
   * Get an attribute suggestion job of the file. Poll until `jobStatus.status` is `COMPLETED` or `FAILED`.
   */
  'getFileAttributeSuggestionJob'(
    parameters?: Parameters<Paths.GetFileAttributeSuggestionJob.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFileAttributeSuggestionJob.Responses.$200>
  /**
   * updateFileAttributeSuggestionStatus - updateFileAttributeSuggestionStatus
   * 
   * Record that suggestions were accepted, discarded or copied. Only the suggestion entries named in the request change; unknown attribute names are ignored. Applying a value to the entity stays with the caller.
   */
  'updateFileAttributeSuggestionStatus'(
    parameters?: Parameters<Paths.UpdateFileAttributeSuggestionStatus.PathParameters> | null,
    data?: Paths.UpdateFileAttributeSuggestionStatus.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateFileAttributeSuggestionStatus.Responses.$200>
  /**
   * listMeterReadingSuggestions - listMeterReadingSuggestions
   * 
   * List the meter reading suggestion jobs of a meter, newest first: one job per photo attached to the meter. Requires `entity:view` on the meter.
   */
  'listMeterReadingSuggestions'(
    parameters?: Parameters<Paths.ListMeterReadingSuggestions.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListMeterReadingSuggestions.Responses.$200>
  /**
   * createMeterReadingSuggestionJob - createMeterReadingSuggestionJob
   * 
   * Start (or re-run) reading suggestions for one photo of a meter. Resets any previous job of the same meter and file. Requires `entity:edit` on the meter and `entity:view` on the file. The file must be attached to the meter (422 `file_not_attached` otherwise).
   */
  'createMeterReadingSuggestionJob'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateMeterReadingSuggestionJob.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateMeterReadingSuggestionJob.Responses.$202>
  /**
   * updateMeterReadingSuggestionStatus - updateMeterReadingSuggestionStatus
   * 
   * Record that a suggestion was accepted or dismissed. Saving the reading itself stays with the caller. Requires `entity:edit` on the meter.
   */
  'updateMeterReadingSuggestionStatus'(
    parameters?: Parameters<Paths.UpdateMeterReadingSuggestionStatus.PathParameters> | null,
    data?: Paths.UpdateMeterReadingSuggestionStatus.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateMeterReadingSuggestionStatus.Responses.$200>
  /**
   * getFileText - getFileText
   * 
   * Get the plain-text representation of a file entity. Returns status `not_ready` while text is being prepared and `unsupported` when text is unavailable for the file or organization.
   */
  'getFileText'(
    parameters?: Parameters<Paths.GetFileText.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFileText.Responses.$200>
  /**
   * validateFile - validateFile
   * 
   * Validate an uploaded file against one or more document validation rules
   * (validation-rules-api rules with `input_type: document`).
   * 
   * The file is referenced either by its file entity id or, for an upload that has not been
   * saved as an entity yet (e.g. a journey upload in the temporary prefix), by its S3 reference.
   * The service collects an observation of the file - deterministic facts such as the sniffed
   * mime type, size, page count, image resolution, blank and password-protection detection -
   * and evaluates every rule against it with the shared validation rules engine.
   * 
   * The response carries one result per rule with a per-condition outcome (`pass`, `fail`,
   * `uncertain`, `skipped`), plus the observation the results were derived from. `status` is
   * `completed` for checks that finish synchronously; `pending` is reserved for check levels
   * that need asynchronous content extraction.
   * 
   */
  'validateFile'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.ValidateFile.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ValidateFile.Responses.$200>
  /**
   * previewFile - previewFile
   * 
   * Generate a thumbnail preview for a file entity.
   * 
   * Supported file types include images (PNG, JPEG, GIF, WebP), PDFs, and common document formats.
   * The preview is returned as an image (PNG or JPEG).
   * 
   * **Tip:** Use with CookieAuth to embed previews directly in `<img>` tags.
   * 
   */
  'previewFile'(
    parameters?: Parameters<Paths.PreviewFile.QueryParameters & Paths.PreviewFile.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PreviewFile.Responses.$200>
  /**
   * previewS3FileGet - previewS3FileGet
   * 
   * Get a thumbnail preview from an S3 reference using query parameters.
   * 
   * This GET variant is useful for embedding previews directly in `<img>` tags.
   * 
   */
  'previewS3FileGet'(
    parameters?: Parameters<Paths.PreviewS3FileGet.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PreviewS3FileGet.Responses.$200>
  /**
   * previewS3File - previewS3File
   * 
   * Generate a thumbnail preview from an S3 reference.
   * 
   * Use this endpoint when you have the S3 bucket and key but not the file entity ID.
   * 
   */
  'previewS3File'(
    parameters?: Parameters<Paths.PreviewS3File.QueryParameters> | null,
    data?: Paths.PreviewS3File.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PreviewS3File.Responses.$200>
  /**
   * previewPublicFile - previewPublicFile
   * 
   * Generate a thumbnail preview for a public file entity.
   * 
   * **No authentication required.** This endpoint only works for files with `access_control: public-read`.
   * 
   * SVG files are rasterized to PNG by default. With `keep_original=true`, SVG files redirect
   * to the selected version's original S3 object, preserving vector rendering. Width and
   * height parameters are ignored only for SVG files when this option is enabled.
   * This option only applies to SVG files; previews of other file formats are unchanged.
   * 
   */
  'previewPublicFile'(
    parameters?: Parameters<Paths.PreviewPublicFile.QueryParameters & Paths.PreviewPublicFile.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.PreviewPublicFile.Responses.$200 | Paths.PreviewPublicFile.Responses.$204>
  /**
   * getSession - getSession
   * 
   * Start a browser session by converting a Bearer token into a server-side cookie.
   * 
   * **Use case:** After calling this endpoint, you can use preview URLs directly in `<img>` tags
   * without needing to set the Authorization header manually.
   * 
   * **Example flow:**
   * 1. Call this endpoint with your Bearer token: `GET /v1/files/session` with `Authorization: Bearer <token>`
   * 2. The server sets an HTTP-only cookie named `token`
   * 3. Use preview URLs directly: `<img src="https://file.sls.epilot.io/v1/files/{id}/preview" />`
   * 
   */
  'getSession'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetSession.Responses.$200>
  /**
   * deleteSession - deleteSession
   * 
   * End a browser session by deleting the token cookie.
   * 
   * Call this endpoint to log out and clear the session cookie.
   * 
   */
  'deleteSession'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteSession.Responses.$200>
  /**
   * listPublicLinksForFile - listPublicLinksForFile
   * 
   * Fetches all public links previously generated for a file
   */
  'listPublicLinksForFile'(
    parameters?: Parameters<Paths.ListPublicLinksForFile.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListPublicLinksForFile.Responses.$200>
  /**
   * generatePublicLink - generatePublicLink
   * 
   * Generate a public link to share a private file externally.
   * 
   * The generated link:
   * - Is permanent until explicitly revoked
   * - Includes the filename for user-friendly URLs
   * - Does not require authentication to access
   * - Redirects to a signed download URL when accessed
   * 
   * **Use case:** Share invoices, contracts, or documents with external parties who don't have epilot accounts.
   * 
   */
  'generatePublicLink'(
    parameters?: Parameters<Paths.GeneratePublicLink.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GeneratePublicLink.Responses.$201>
  /**
   * accessPublicLink - accessPublicLink
   * 
   * Access a file via its public link.
   * 
   * **No authentication required.** This endpoint redirects to a signed S3 URL for downloading the file.
   * 
   * The filename in the URL is for user-friendliness and SEO; the actual file is identified by the link ID.
   * 
   */
  'accessPublicLink'(
    parameters?: Parameters<Paths.AccessPublicLink.QueryParameters & Paths.AccessPublicLink.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<any>
  /**
   * revokePublicLink - revokePublicLink
   * 
   * Revokes a given public link by ID
   */
  'revokePublicLink'(
    parameters?: Parameters<Paths.RevokePublicLink.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RevokePublicLink.Responses.$204>
  /**
   * verifyCustomDownloadUrl - verifyCustomDownloadUrl
   * 
   * Verify that a custom download URL is valid and has not expired.
   * 
   * Use this endpoint to validate custom download URLs before redirecting users.
   * Custom download URLs include a signature and expiration time for security.
   * 
   */
  'verifyCustomDownloadUrl'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.VerifyCustomDownloadUrl.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.VerifyCustomDownloadUrl.Responses.$200>
  /**
   * uploadFilePublic - uploadFilePublic
   * 
   * Create a pre-signed S3 URL for uploading a file without authentication.
   * 
   * **No authentication required.** This endpoint is intended for public-facing forms and journeys
   * where end-users need to upload files without logging in.
   * 
   * The uploaded file is stored temporarily (one week). Use `saveFileV2` with proper authentication
   * to store the file permanently.
   * 
   * **Security note:** Files uploaded via this endpoint are temporary and require authenticated
   * access to be saved permanently.
   * 
   */
  'uploadFilePublic'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.UploadFilePublic.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UploadFilePublic.Responses.$201>
  /**
   * getUserSchemaFileCollections - getUserSchemaFileCollections
   * 
   * Get all file collections for the current user within a specific schema.
   * 
   * Collections help organize files into logical groups (e.g., "Contracts", "Invoices").
   * User collections are private to the creating user.
   * 
   */
  'getUserSchemaFileCollections'(
    parameters?: Parameters<Paths.GetUserSchemaFileCollections.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetUserSchemaFileCollections.Responses.$200>
  /**
   * createUserSchemaFileCollection - createUserSchemaFileCollection
   * 
   * Create a new file collection for the current user within a specific schema.
   * 
   * The collection will be private to the creating user and associated with the specified schema.
   * 
   */
  'createUserSchemaFileCollection'(
    parameters?: Parameters<Paths.CreateUserSchemaFileCollection.PathParameters> | null,
    data?: Paths.CreateUserSchemaFileCollection.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateUserSchemaFileCollection.Responses.$201>
  /**
   * updateUserSchemaFileCollection - updateUserSchemaFileCollection
   * 
   * Update an existing file collection.
   * 
   * You can update the name, parent relationships, starred status, and enabled locations/purposes.
   * 
   */
  'updateUserSchemaFileCollection'(
    parameters?: Parameters<Paths.UpdateUserSchemaFileCollection.PathParameters> | null,
    data?: Paths.UpdateUserSchemaFileCollection.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateUserSchemaFileCollection.Responses.$200>
  /**
   * deleteUserSchemaFileCollection - deleteUserSchemaFileCollection
   * 
   * Delete a file collection.
   * 
   * **Note:** Deleting a collection does not delete the files within it.
   * Files will remain but will no longer be associated with this collection.
   * 
   */
  'deleteUserSchemaFileCollection'(
    parameters?: Parameters<Paths.DeleteUserSchemaFileCollection.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteUserSchemaFileCollection.Responses.$200>
  /**
   * getFilesInCollection - getFilesInCollection
   * 
   * Get all files within a specific collection for an entity.
   * 
   * The schema is automatically derived from the entity. This endpoint requires
   * view permission on the parent entity to access its files.
   * 
   */
  'getFilesInCollection'(
    parameters?: Parameters<Paths.GetFilesInCollection.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetFilesInCollection.Responses.$200>
  /**
   * getGlobalFileCollections - getGlobalFileCollections
   * 
   * Get all global file collections for a specific schema.
   * 
   * Global collections are shared across all users in the organization for the specified schema.
   * Unlike user collections, these are visible to everyone with access to entities of that schema.
   * 
   */
  'getGlobalFileCollections'(
    parameters?: Parameters<Paths.GetGlobalFileCollections.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetGlobalFileCollections.Responses.$200>
  /**
   * createGlobalFileCollection - createGlobalFileCollection
   * 
   * Create an organization-wide file collection shell for a schema.
   * 
   * This endpoint creates only the collection classification; it does not copy, move, or delete files.
   * Repeating an identical request for the same `collection_slug` returns the existing collection with 200.
   * A request that reuses the slug with different values returns 409.
   * 
   */
  'createGlobalFileCollection'(
    parameters?: Parameters<Paths.CreateGlobalFileCollection.PathParameters> | null,
    data?: Paths.CreateGlobalFileCollection.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateGlobalFileCollection.Responses.$200 | Paths.CreateGlobalFileCollection.Responses.$201>
  /**
   * getGlobalFileCollection - getGlobalFileCollection
   * 
   * Get one global file collection within the requested schema namespace.
   */
  'getGlobalFileCollection'(
    parameters?: Parameters<Paths.V1Collections$SchemaSlug$CollectionId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetGlobalFileCollection.Responses.$200>
  /**
   * updateGlobalFileCollection - updateGlobalFileCollection
   * 
   * Update a global file collection using merge semantics.
   * 
   * Omitted fields are preserved. Passing `enabled_purposes: []` explicitly clears purpose restrictions.
   * The collection slug and schema namespace cannot be changed.
   * 
   */
  'updateGlobalFileCollection'(
    parameters?: Parameters<Paths.V1Collections$SchemaSlug$CollectionId.PathParameters> | null,
    data?: Paths.UpdateGlobalFileCollection.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateGlobalFileCollection.Responses.$200>
  /**
   * deleteGlobalFileCollection - deleteGlobalFileCollection
   * 
   * Delete a global file collection. Files and file relationships are not deleted.
   * 
   * Deletion runs as an asynchronous Entity API taxonomy bulk job, which also removes the collection tag
   * from every file in it. Returns 202 with the job, or 204 when the collection is already absent.
   * Track the job with Entity API `GET /v1/entity/taxonomies/bulk-jobs/{job_id}`.
   * 
   */
  'deleteGlobalFileCollection'(
    parameters?: Parameters<Paths.V1Collections$SchemaSlug$CollectionId.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteGlobalFileCollection.Responses.$202 | Paths.DeleteGlobalFileCollection.Responses.$204>
}

export interface PathsDictionary {
  ['/v2/files/upload']: {
    /**
     * uploadFileV2 - uploadFileV2
     * 
     * Create pre-signed S3 URL to upload a file to keep temporarily (one week).
     * 
     * Use the saveFileV2 operation to store file file permanently.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.UploadFileV2.QueryParameters> | null,
      data?: Paths.UploadFileV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UploadFileV2.Responses.$201>
  }
  ['/v2/files']: {
    /**
     * saveFileV2 - saveFileV2
     * 
     * Saves a permanent file entity. Updates an existing file entity when `_id` is passed.
     * 
     * Saves metadata to file entity and stores a version when `s3ref` or `source_url` is passed.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.SaveFileV2.QueryParameters> | null,
      data?: Paths.SaveFileV2.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SaveFileV2.Responses.$200>
  }
  ['/v1/files/upload']: {
    /**
     * uploadFile - uploadFile
     * 
     * **DEPRECATED** - Will be removed on **2025-06-30**. Use `POST /v2/files/upload` instead.
     * 
     * ## Migration Guide
     * Replace calls to this endpoint with `uploadFileV2`:
     * 
     * | v1 Parameter | v2 Parameter | Notes |
     * |--------------|--------------|-------|
     * | `file_entity_id` | `file_entity_id` | No change |
     * 
     * The v2 response includes the same fields with improved structure.
     * 
     * ---
     * 
     * Create pre-signed S3 URL to upload a file to keep temporarily (one week).
     * 
     * Use the saveFile operation to store file file permanently.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.UploadFile.QueryParameters> | null,
      data?: Paths.UploadFile.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UploadFile.Responses.$201>
  }
  ['/v1/files']: {
    /**
     * saveFile - saveFile
     * 
     * **DEPRECATED** - Will be removed on **2025-06-30**. Use `POST /v2/files` instead.
     * 
     * ## Migration Guide
     * Replace calls to this endpoint with `saveFileV2`:
     * 
     * | v1 Feature | v2 Feature | Notes |
     * |------------|------------|-------|
     * | `activity_id` param | `activity_id` param | No change |
     * | `async` param | `async` param | No change |
     * | - | `fill_activity` param | New in v2 |
     * | - | `strict` param | New in v2 |
     * | - | `delete_temp_file` param | New in v2, defaults to true |
     * 
     * The v2 endpoint supports additional parameters for better control over file saving behavior.
     * 
     * ---
     * 
     * Create / Update a permanent File entity.
     * 
     * Makes file object permanent and saves metadata to file entity.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.SaveFile.QueryParameters> | null,
      data?: Paths.SaveFile.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SaveFile.Responses.$201>
  }
  ['/v2/files/{id}']: {
    /**
     * getFile - getFile
     * 
     * Get a file entity by id
     */
    'get'(
      parameters?: Parameters<Paths.GetFile.QueryParameters & Paths.GetFile.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFile.Responses.$200>
    /**
     * deleteFile - deleteFile
     * 
     * Delete a file entity by id
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteFile.QueryParameters & Paths.DeleteFile.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteFile.Responses.$200>
  }
  ['/v1/files/{id}/download']: {
    /**
     * downloadFile - downloadFile
     * 
     * Generate a pre-signed download URL for a file.
     * 
     * The returned URL is valid for a limited time (typically 15 minutes) and can be used to download the file directly.
     * 
     * **Download attribution (`x-track-*`):** any query parameter whose name starts with
     * `x-track-` is treated as opaque tracking metadata and signed into the returned URL, so it
     * shows up in the S3 access logs / CloudTrail data events when the link is actually opened.
     * This is a generic, service-agnostic channel — e.g. the customer portal sends
     * `x-track-portal-id` and `x-track-contact-id`. Only the `x-track-` namespace is forwarded;
     * the values cannot affect how S3 resolves or serves the object. Parameter names must match
     * `^x-track-[a-z0-9](?:[a-z0-9_-]{0,38}[a-z0-9])?$`, values are capped at 256 characters, and
     * at most 10 such parameters are honoured (see the `x-track` parameter below).
     * 
     */
    'get'(
      parameters?: Parameters<Paths.DownloadFile.QueryParameters & Paths.DownloadFile.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DownloadFile.Responses.$200>
  }
  ['/v1/files:downloadS3']: {
    /**
     * downloadS3File - downloadS3File
     * 
     * Generate a pre-signed download URL for a file using its S3 reference.
     * 
     * Use this endpoint when you have the S3 bucket and key but not the file entity ID.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.DownloadS3File.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DownloadS3File.Responses.$200>
  }
  ['/v1/files:downloadFiles']: {
    /**
     * downloadFiles - downloadFiles
     * 
     * Bulk generate pre-signed download URLs for multiple files in a single request.
     * 
     * This is more efficient than calling `downloadFile` multiple times when you need to download several files.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.DownloadFiles.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DownloadFiles.Responses.$200>
  }
  ['/v1/files:zipJob']: {
    /**
     * createZipJob - createZipJob
     * 
     * Create a background job to ZIP multiple files and send a download link via email.
     * 
     * For bulk downloads of more than 50 files, use this async endpoint instead of client-side zipping.
     * The job will:
     * 1. Download all requested files from S3
     * 2. Create a ZIP archive
     * 3. Upload the ZIP to temporary storage
     * 4. Send an email notification with the download link
     * 
     * Permissions: requires `entity:download` on files. With `file_entity_ids` every file must be
     * viewable by the caller, otherwise the request is rejected with 403. An `entity_query` is
     * resolved with the caller's permissions when the job is created (restricted to `_schema:file`);
     * only the files it returns are zipped. A query that matches no viewable files returns 400.
     * 
     * The ZIP file will be available for 7 days.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateZipJob.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateZipJob.Responses.$202>
  }
  ['/v1/files:zipJob/{job_id}']: {
    /**
     * getZipJob - getZipJob
     * 
     * Get the status of a ZIP job
     */
    'get'(
      parameters?: Parameters<Paths.GetZipJob.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetZipJob.Responses.$200>
  }
  ['/v1/files/{id}/summary']: {
    /**
     * getFileSummary - getFileSummary
     * 
     * Get summary text for a file entity together with the current summary job status when available.
     */
    'get'(
      parameters?: Parameters<Paths.GetFileSummary.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFileSummary.Responses.$200>
  }
  ['/v1/files/{id}/summary/feedback']: {
    /**
     * getFileSummaryFeedback - Get file summary feedback
     * 
     * Get the authenticated user's feedback for the current generated file summary.
     */
    'get'(
      parameters?: Parameters<Paths.GetFileSummaryFeedback.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFileSummaryFeedback.Responses.$200>
    /**
     * putFileSummaryFeedback - Submit file summary feedback
     * 
     * Upsert thumbs up/down feedback for the current generated file summary.
     */
    'put'(
      parameters?: Parameters<Paths.PutFileSummaryFeedback.PathParameters> | null,
      data?: Paths.PutFileSummaryFeedback.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PutFileSummaryFeedback.Responses.$200>
  }
  ['/v1/files/{id}/summary-jobs']: {
    /**
     * createFileSummaryJob - createFileSummaryJob
     * 
     * Create or return the current AI summary job for a file entity.
     */
    'post'(
      parameters?: Parameters<Paths.CreateFileSummaryJob.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateFileSummaryJob.Responses.$202>
  }
  ['/v1/files/{id}/summary-jobs/current']: {
    /**
     * getCurrentFileSummaryJob - getCurrentFileSummaryJob
     * 
     * Get the latest AI summary job for the file entity's current source.
     */
    'get'(
      parameters?: Parameters<Paths.GetCurrentFileSummaryJob.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetCurrentFileSummaryJob.Responses.$200>
  }
  ['/v1/files/{id}/summary-jobs/{job_id}']: {
    /**
     * getFileSummaryJob - getFileSummaryJob
     * 
     * Get an AI summary job by id.
     */
    'get'(
      parameters?: Parameters<Paths.GetFileSummaryJob.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFileSummaryJob.Responses.$200>
  }
  ['/v1/files/{id}/summary:generate']: {
    /**
     * generateFileSummary - generateFileSummary
     * 
     * Compatibility alias for creating or returning the current AI summary job for a file entity.
     */
    'post'(
      parameters?: Parameters<Paths.GenerateFileSummary.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GenerateFileSummary.Responses.$202>
  }
  ['/v1/files/{id}/attribute-suggestion-jobs']: {
    /**
     * createFileAttributeSuggestionJob - createFileAttributeSuggestionJob
     * 
     * Start an auto-fill job that reads the file's extracted text and suggests values for the related entity's attributes. Requires `entity:view` on the file and on the related entity. Returns 404 with `error_code: file_not_extracted` while the file has not been extracted yet; callers retry until the extraction is ready.
     */
    'post'(
      parameters?: Parameters<Paths.CreateFileAttributeSuggestionJob.PathParameters> | null,
      data?: Paths.CreateFileAttributeSuggestionJob.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateFileAttributeSuggestionJob.Responses.$202>
  }
  ['/v1/files/{id}/attribute-suggestion-jobs/latest']: {
    /**
     * getLatestFileAttributeSuggestions - getLatestFileAttributeSuggestions
     * 
     * Get the most recent attribute suggestion job of any status for the file and the given entity. Returns 404 with `error_code: no_file_attribute_suggestions_job` when auto-fill has not run yet.
     */
    'get'(
      parameters?: Parameters<Paths.GetLatestFileAttributeSuggestions.QueryParameters & Paths.GetLatestFileAttributeSuggestions.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetLatestFileAttributeSuggestions.Responses.$200>
  }
  ['/v1/files/{id}/attribute-suggestion-jobs/{job_id}']: {
    /**
     * getFileAttributeSuggestionJob - getFileAttributeSuggestionJob
     * 
     * Get an attribute suggestion job of the file. Poll until `jobStatus.status` is `COMPLETED` or `FAILED`.
     */
    'get'(
      parameters?: Parameters<Paths.GetFileAttributeSuggestionJob.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFileAttributeSuggestionJob.Responses.$200>
    /**
     * updateFileAttributeSuggestionStatus - updateFileAttributeSuggestionStatus
     * 
     * Record that suggestions were accepted, discarded or copied. Only the suggestion entries named in the request change; unknown attribute names are ignored. Applying a value to the entity stays with the caller.
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateFileAttributeSuggestionStatus.PathParameters> | null,
      data?: Paths.UpdateFileAttributeSuggestionStatus.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateFileAttributeSuggestionStatus.Responses.$200>
  }
  ['/v1/files:meterReadingSuggestions']: {
    /**
     * listMeterReadingSuggestions - listMeterReadingSuggestions
     * 
     * List the meter reading suggestion jobs of a meter, newest first: one job per photo attached to the meter. Requires `entity:view` on the meter.
     */
    'get'(
      parameters?: Parameters<Paths.ListMeterReadingSuggestions.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListMeterReadingSuggestions.Responses.$200>
    /**
     * createMeterReadingSuggestionJob - createMeterReadingSuggestionJob
     * 
     * Start (or re-run) reading suggestions for one photo of a meter. Resets any previous job of the same meter and file. Requires `entity:edit` on the meter and `entity:view` on the file. The file must be attached to the meter (422 `file_not_attached` otherwise).
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateMeterReadingSuggestionJob.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateMeterReadingSuggestionJob.Responses.$202>
  }
  ['/v1/files:meterReadingSuggestions/{meter_id}/{file_id}/{suggestion_id}']: {
    /**
     * updateMeterReadingSuggestionStatus - updateMeterReadingSuggestionStatus
     * 
     * Record that a suggestion was accepted or dismissed. Saving the reading itself stays with the caller. Requires `entity:edit` on the meter.
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateMeterReadingSuggestionStatus.PathParameters> | null,
      data?: Paths.UpdateMeterReadingSuggestionStatus.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateMeterReadingSuggestionStatus.Responses.$200>
  }
  ['/v1/files/{id}/text']: {
    /**
     * getFileText - getFileText
     * 
     * Get the plain-text representation of a file entity. Returns status `not_ready` while text is being prepared and `unsupported` when text is unavailable for the file or organization.
     */
    'get'(
      parameters?: Parameters<Paths.GetFileText.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFileText.Responses.$200>
  }
  ['/v1/files/validations']: {
    /**
     * validateFile - validateFile
     * 
     * Validate an uploaded file against one or more document validation rules
     * (validation-rules-api rules with `input_type: document`).
     * 
     * The file is referenced either by its file entity id or, for an upload that has not been
     * saved as an entity yet (e.g. a journey upload in the temporary prefix), by its S3 reference.
     * The service collects an observation of the file - deterministic facts such as the sniffed
     * mime type, size, page count, image resolution, blank and password-protection detection -
     * and evaluates every rule against it with the shared validation rules engine.
     * 
     * The response carries one result per rule with a per-condition outcome (`pass`, `fail`,
     * `uncertain`, `skipped`), plus the observation the results were derived from. `status` is
     * `completed` for checks that finish synchronously; `pending` is reserved for check levels
     * that need asynchronous content extraction.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.ValidateFile.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ValidateFile.Responses.$200>
  }
  ['/v1/files/{id}/preview']: {
    /**
     * previewFile - previewFile
     * 
     * Generate a thumbnail preview for a file entity.
     * 
     * Supported file types include images (PNG, JPEG, GIF, WebP), PDFs, and common document formats.
     * The preview is returned as an image (PNG or JPEG).
     * 
     * **Tip:** Use with CookieAuth to embed previews directly in `<img>` tags.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.PreviewFile.QueryParameters & Paths.PreviewFile.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PreviewFile.Responses.$200>
  }
  ['/v1/files:previewS3']: {
    /**
     * previewS3File - previewS3File
     * 
     * Generate a thumbnail preview from an S3 reference.
     * 
     * Use this endpoint when you have the S3 bucket and key but not the file entity ID.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.PreviewS3File.QueryParameters> | null,
      data?: Paths.PreviewS3File.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PreviewS3File.Responses.$200>
    /**
     * previewS3FileGet - previewS3FileGet
     * 
     * Get a thumbnail preview from an S3 reference using query parameters.
     * 
     * This GET variant is useful for embedding previews directly in `<img>` tags.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.PreviewS3FileGet.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PreviewS3FileGet.Responses.$200>
  }
  ['/v1/files/public/{id}/preview']: {
    /**
     * previewPublicFile - previewPublicFile
     * 
     * Generate a thumbnail preview for a public file entity.
     * 
     * **No authentication required.** This endpoint only works for files with `access_control: public-read`.
     * 
     * SVG files are rasterized to PNG by default. With `keep_original=true`, SVG files redirect
     * to the selected version's original S3 object, preserving vector rendering. Width and
     * height parameters are ignored only for SVG files when this option is enabled.
     * This option only applies to SVG files; previews of other file formats are unchanged.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.PreviewPublicFile.QueryParameters & Paths.PreviewPublicFile.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.PreviewPublicFile.Responses.$200 | Paths.PreviewPublicFile.Responses.$204>
  }
  ['/v1/files/session']: {
    /**
     * getSession - getSession
     * 
     * Start a browser session by converting a Bearer token into a server-side cookie.
     * 
     * **Use case:** After calling this endpoint, you can use preview URLs directly in `<img>` tags
     * without needing to set the Authorization header manually.
     * 
     * **Example flow:**
     * 1. Call this endpoint with your Bearer token: `GET /v1/files/session` with `Authorization: Bearer <token>`
     * 2. The server sets an HTTP-only cookie named `token`
     * 3. Use preview URLs directly: `<img src="https://file.sls.epilot.io/v1/files/{id}/preview" />`
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetSession.Responses.$200>
    /**
     * deleteSession - deleteSession
     * 
     * End a browser session by deleting the token cookie.
     * 
     * Call this endpoint to log out and clear the session cookie.
     * 
     */
    'delete'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteSession.Responses.$200>
  }
  ['/v1/files/{id}/public/links']: {
    /**
     * generatePublicLink - generatePublicLink
     * 
     * Generate a public link to share a private file externally.
     * 
     * The generated link:
     * - Is permanent until explicitly revoked
     * - Includes the filename for user-friendly URLs
     * - Does not require authentication to access
     * - Redirects to a signed download URL when accessed
     * 
     * **Use case:** Share invoices, contracts, or documents with external parties who don't have epilot accounts.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.GeneratePublicLink.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GeneratePublicLink.Responses.$201>
    /**
     * listPublicLinksForFile - listPublicLinksForFile
     * 
     * Fetches all public links previously generated for a file
     */
    'get'(
      parameters?: Parameters<Paths.ListPublicLinksForFile.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListPublicLinksForFile.Responses.$200>
  }
  ['/v1/files/public/links/{id}/{filename}']: {
    /**
     * accessPublicLink - accessPublicLink
     * 
     * Access a file via its public link.
     * 
     * **No authentication required.** This endpoint redirects to a signed S3 URL for downloading the file.
     * 
     * The filename in the URL is for user-friendliness and SEO; the actual file is identified by the link ID.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.AccessPublicLink.QueryParameters & Paths.AccessPublicLink.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<any>
  }
  ['/v1/files/public/links/{id}']: {
    /**
     * revokePublicLink - revokePublicLink
     * 
     * Revokes a given public link by ID
     */
    'delete'(
      parameters?: Parameters<Paths.RevokePublicLink.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RevokePublicLink.Responses.$204>
  }
  ['/v1/files/download:verify']: {
    /**
     * verifyCustomDownloadUrl - verifyCustomDownloadUrl
     * 
     * Verify that a custom download URL is valid and has not expired.
     * 
     * Use this endpoint to validate custom download URLs before redirecting users.
     * Custom download URLs include a signature and expiration time for security.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.VerifyCustomDownloadUrl.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.VerifyCustomDownloadUrl.Responses.$200>
  }
  ['/v1/files/public/upload']: {
    /**
     * uploadFilePublic - uploadFilePublic
     * 
     * Create a pre-signed S3 URL for uploading a file without authentication.
     * 
     * **No authentication required.** This endpoint is intended for public-facing forms and journeys
     * where end-users need to upload files without logging in.
     * 
     * The uploaded file is stored temporarily (one week). Use `saveFileV2` with proper authentication
     * to store the file permanently.
     * 
     * **Security note:** Files uploaded via this endpoint are temporary and require authenticated
     * access to be saved permanently.
     * 
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.UploadFilePublic.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UploadFilePublic.Responses.$201>
  }
  ['/v1/{slug}/collections']: {
    /**
     * getUserSchemaFileCollections - getUserSchemaFileCollections
     * 
     * Get all file collections for the current user within a specific schema.
     * 
     * Collections help organize files into logical groups (e.g., "Contracts", "Invoices").
     * User collections are private to the creating user.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetUserSchemaFileCollections.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetUserSchemaFileCollections.Responses.$200>
    /**
     * createUserSchemaFileCollection - createUserSchemaFileCollection
     * 
     * Create a new file collection for the current user within a specific schema.
     * 
     * The collection will be private to the creating user and associated with the specified schema.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CreateUserSchemaFileCollection.PathParameters> | null,
      data?: Paths.CreateUserSchemaFileCollection.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateUserSchemaFileCollection.Responses.$201>
  }
  ['/v1/{slug}/collections/{collectionSlug}']: {
    /**
     * updateUserSchemaFileCollection - updateUserSchemaFileCollection
     * 
     * Update an existing file collection.
     * 
     * You can update the name, parent relationships, starred status, and enabled locations/purposes.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.UpdateUserSchemaFileCollection.PathParameters> | null,
      data?: Paths.UpdateUserSchemaFileCollection.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateUserSchemaFileCollection.Responses.$200>
    /**
     * deleteUserSchemaFileCollection - deleteUserSchemaFileCollection
     * 
     * Delete a file collection.
     * 
     * **Note:** Deleting a collection does not delete the files within it.
     * Files will remain but will no longer be associated with this collection.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteUserSchemaFileCollection.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteUserSchemaFileCollection.Responses.$200>
  }
  ['/v1/entity/{id}/collections/{collectionSlug}/files']: {
    /**
     * getFilesInCollection - getFilesInCollection
     * 
     * Get all files within a specific collection for an entity.
     * 
     * The schema is automatically derived from the entity. This endpoint requires
     * view permission on the parent entity to access its files.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetFilesInCollection.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetFilesInCollection.Responses.$200>
  }
  ['/v1/collections/{schemaSlug}']: {
    /**
     * getGlobalFileCollections - getGlobalFileCollections
     * 
     * Get all global file collections for a specific schema.
     * 
     * Global collections are shared across all users in the organization for the specified schema.
     * Unlike user collections, these are visible to everyone with access to entities of that schema.
     * 
     */
    'get'(
      parameters?: Parameters<Paths.GetGlobalFileCollections.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetGlobalFileCollections.Responses.$200>
    /**
     * createGlobalFileCollection - createGlobalFileCollection
     * 
     * Create an organization-wide file collection shell for a schema.
     * 
     * This endpoint creates only the collection classification; it does not copy, move, or delete files.
     * Repeating an identical request for the same `collection_slug` returns the existing collection with 200.
     * A request that reuses the slug with different values returns 409.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.CreateGlobalFileCollection.PathParameters> | null,
      data?: Paths.CreateGlobalFileCollection.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateGlobalFileCollection.Responses.$200 | Paths.CreateGlobalFileCollection.Responses.$201>
  }
  ['/v1/collections/{schemaSlug}/{collectionId}']: {
    /**
     * getGlobalFileCollection - getGlobalFileCollection
     * 
     * Get one global file collection within the requested schema namespace.
     */
    'get'(
      parameters?: Parameters<Paths.V1Collections$SchemaSlug$CollectionId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetGlobalFileCollection.Responses.$200>
    /**
     * updateGlobalFileCollection - updateGlobalFileCollection
     * 
     * Update a global file collection using merge semantics.
     * 
     * Omitted fields are preserved. Passing `enabled_purposes: []` explicitly clears purpose restrictions.
     * The collection slug and schema namespace cannot be changed.
     * 
     */
    'put'(
      parameters?: Parameters<Paths.V1Collections$SchemaSlug$CollectionId.PathParameters> | null,
      data?: Paths.UpdateGlobalFileCollection.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateGlobalFileCollection.Responses.$200>
    /**
     * deleteGlobalFileCollection - deleteGlobalFileCollection
     * 
     * Delete a global file collection. Files and file relationships are not deleted.
     * 
     * Deletion runs as an asynchronous Entity API taxonomy bulk job, which also removes the collection tag
     * from every file in it. Returns 202 with the job, or 204 when the collection is already absent.
     * Track the job with Entity API `GET /v1/entity/taxonomies/bulk-jobs/{job_id}`.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.V1Collections$SchemaSlug$CollectionId.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteGlobalFileCollection.Responses.$202 | Paths.DeleteGlobalFileCollection.Responses.$204>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type ActivityId = Components.Schemas.ActivityId;
export type BaseEntityAcl = Components.Schemas.BaseEntityAcl;
export type BaseEntityOwner = Components.Schemas.BaseEntityOwner;
export type BatchSaveFileVersionPayload = Components.Schemas.BatchSaveFileVersionPayload;
export type CommonSaveFilePayload = Components.Schemas.CommonSaveFilePayload;
export type CreateFileAttributeSuggestionJobRequest = Components.Schemas.CreateFileAttributeSuggestionJobRequest;
export type CreateMeterReadingSuggestionJobRequest = Components.Schemas.CreateMeterReadingSuggestionJobRequest;
export type CreateZipJobPayload = Components.Schemas.CreateZipJobPayload;
export type CustomDownloadUrl = Components.Schemas.CustomDownloadUrl;
export type CustomDownloadUrlAuth = Components.Schemas.CustomDownloadUrlAuth;
export type DownloadFilesPayload = Components.Schemas.DownloadFilesPayload;
export type EntityId = Components.Schemas.EntityId;
export type EntitySlug = Components.Schemas.EntitySlug;
export type ErrorObject = Components.Schemas.ErrorObject;
export type FileAttributeSuggestion = Components.Schemas.FileAttributeSuggestion;
export type FileAttributeSuggestionError = Components.Schemas.FileAttributeSuggestionError;
export type FileAttributeSuggestionJob = Components.Schemas.FileAttributeSuggestionJob;
export type FileAttributeSuggestionJobStatus = Components.Schemas.FileAttributeSuggestionJobStatus;
export type FileAttributeSuggestionsPayload = Components.Schemas.FileAttributeSuggestionsPayload;
export type FileAttributes = Components.Schemas.FileAttributes;
export type FileCollectionAttributes = Components.Schemas.FileCollectionAttributes;
export type FileCollectionCreateRequest = Components.Schemas.FileCollectionCreateRequest;
export type FileCollectionId = Components.Schemas.FileCollectionId;
export type FileCollectionItem = Components.Schemas.FileCollectionItem;
export type FileEntity = Components.Schemas.FileEntity;
export type FileEntityId = Components.Schemas.FileEntityId;
export type FileItem = Components.Schemas.FileItem;
export type FileRelationItem = Components.Schemas.FileRelationItem;
export type FileSummary = Components.Schemas.FileSummary;
export type FileSummaryFeedback = Components.Schemas.FileSummaryFeedback;
export type FileSummaryFeedbackResponse = Components.Schemas.FileSummaryFeedbackResponse;
export type FileSummaryJob = Components.Schemas.FileSummaryJob;
export type FileSummaryJobStatus = Components.Schemas.FileSummaryJobStatus;
export type FileText = Components.Schemas.FileText;
export type FileTextNotReady = Components.Schemas.FileTextNotReady;
export type FileTextReady = Components.Schemas.FileTextReady;
export type FileTextStatus = Components.Schemas.FileTextStatus;
export type FileTextUnsupported = Components.Schemas.FileTextUnsupported;
export type FileType = Components.Schemas.FileType;
export type FileUpload = Components.Schemas.FileUpload;
export type FileValidation = Components.Schemas.FileValidation;
export type FileValidationConditionResult = Components.Schemas.FileValidationConditionResult;
export type FileValidationFacts = Components.Schemas.FileValidationFacts;
export type FileValidationFile = Components.Schemas.FileValidationFile;
export type FileValidationFileReference = Components.Schemas.FileValidationFileReference;
export type FileValidationJudgement = Components.Schemas.FileValidationJudgement;
export type FileValidationObservation = Components.Schemas.FileValidationObservation;
export type FileValidationRequest = Components.Schemas.FileValidationRequest;
export type FileValidationRuleResult = Components.Schemas.FileValidationRuleResult;
export type GlobalFileCollection = Components.Schemas.GlobalFileCollection;
export type GlobalFileCollectionCreateRequest = Components.Schemas.GlobalFileCollectionCreateRequest;
export type GlobalFileCollectionDeleteJob = Components.Schemas.GlobalFileCollectionDeleteJob;
export type GlobalFileCollectionUpdateRequest = Components.Schemas.GlobalFileCollectionUpdateRequest;
export type MeterReadingSuggestedAlternative = Components.Schemas.MeterReadingSuggestedAlternative;
export type MeterReadingSuggestion = Components.Schemas.MeterReadingSuggestion;
export type MeterReadingSuggestionError = Components.Schemas.MeterReadingSuggestionError;
export type MeterReadingSuggestionJob = Components.Schemas.MeterReadingSuggestionJob;
export type PublicLink = Components.Schemas.PublicLink;
export type PutFileSummaryFeedbackRequest = Components.Schemas.PutFileSummaryFeedbackRequest;
export type S3Ref = Components.Schemas.S3Ref;
export type S3Reference = Components.Schemas.S3Reference;
export type SaveCustomFilePayload = Components.Schemas.SaveCustomFilePayload;
export type SaveFileFromSourceURLPayload = Components.Schemas.SaveFileFromSourceURLPayload;
export type SaveFilePayload = Components.Schemas.SaveFilePayload;
export type SaveFilePayloadV2 = Components.Schemas.SaveFilePayloadV2;
export type SaveS3FilePayload = Components.Schemas.SaveS3FilePayload;
export type UpdateFileAttributeSuggestionStatusRequest = Components.Schemas.UpdateFileAttributeSuggestionStatusRequest;
export type UpdateMeterReadingSuggestionStatusRequest = Components.Schemas.UpdateMeterReadingSuggestionStatusRequest;
export type UploadFilePayload = Components.Schemas.UploadFilePayload;
export type VerifyCustomDownloadUrlPayload = Components.Schemas.VerifyCustomDownloadUrlPayload;
export type ZipJob = Components.Schemas.ZipJob;
