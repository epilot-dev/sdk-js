import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

declare namespace Components {
    namespace Schemas {
        /**
         * Optional precondition on a condition: the condition only takes part in the
         * validation when this comparison over context holds. Examples: apply the
         * dual-tariff reference only when `contract.htnt` is not empty, or run a
         * plausibility check only when a context value reaches a threshold.
         *
         */
        export interface AppliesWhen {
            /**
             * Dot-separated context path whose first segment must match a declared context schema.
             */
            path: string; // ^[a-zA-Z_][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+)*$
            /**
             * Comparison applied to the resolved context value. `isEmpty` / `isNotEmpty`
             * take no `value`; all other operators require one.
             *
             */
            operator: "equal" | "notEqual" | "greaterThan" | "greaterThanInclusive" | "lessThan" | "lessThanInclusive" | "isEmpty" | "isNotEmpty";
            /**
             * Comparison value for binary operators: a static number, string or boolean, or a
             * reference resolved at evaluation time. Accepted reference sources: `environment` (a
             * `Number`, `Text` or `Boolean` organisation environment variable), so a precondition
             * can act as a per-organisation switch or threshold, and `parameter` (a value the
             * consuming surface supplies, e.g. another field's answer). Any other source is rejected
             * at write time, and the reference must not carry an `adjust`.
             *
             */
            value?: /**
             * Comparison value for binary operators: a static number, string or boolean, or a
             * reference resolved at evaluation time. Accepted reference sources: `environment` (a
             * `Number`, `Text` or `Boolean` organisation environment variable), so a precondition
             * can act as a per-organisation switch or threshold, and `parameter` (a value the
             * consuming surface supplies, e.g. another field's answer). Any other source is rejected
             * at write time, and the reference must not carry an `adjust`.
             *
             */
            number | string | boolean | /**
             * A value resolved at evaluation time instead of written into the rule, identified by
             * `source`. Each field that accepts a reference lists the sources it allows; a rule using
             * any other source is rejected when it is saved.
             *
             */
            ValueReference;
        }
        /**
         * Declarative validation rule (schema version v2). Supports predefined comparison operators
         * over number, date and text inputs, with static, dynamic (context path), relative-date and
         * external (app-provided) comparison values.
         *
         */
        export interface ComparisonRuleType {
            /**
             * The kind of input value the rule validates. Determines which operators are allowed.
             */
            input_type: "number" | "date" | "text";
            /**
             * The comparisons the input value must satisfy. All blocking conditions must pass
             * for the input to be valid; `allow_failure` conditions are advisory and excluded
             * from the verdict. Must contain at least one condition (enforced at write time).
             *
             */
            conditions: /* A single comparison the input value must satisfy. */ Condition[];
        }
        /**
         * A single comparison the input value must satisfy.
         */
        export interface Condition {
            /**
             * Stable identifier of the condition within the rule, used for editing and error reporting.
             */
            id: string;
            operator: /**
             * Predefined comparison operator. Compatibility (enforced at write time):
             * - number: equal, notEqual, greaterThan, greaterThanInclusive, lessThan, lessThanInclusive, between, regexMatch,
             *   matchesFormat, maxDigits, maxDecimals
             * - date: dateBefore, dateOnOrBefore, dateAfter, dateOnOrAfter, dateBetween, notInFuture, notInPast, regexMatch
             * - text: equal, notEqual, contains, doesNotContain, startsWith, endsWith, regexMatch, matchesFormat, lengthBetween,
             *   greaterThan, greaterThanInclusive, lessThan, lessThanInclusive, between, maxDigits, maxDecimals
             * Range operators (between, dateBetween, lengthBetween) require a `range` value;
             * unary operators (notInFuture, notInPast) require a `none` value; all others require a scalar value.
             * regexMatch validates the raw input string's format and always takes a static string pattern.
             * matchesFormat validates the raw input against a known identifier format (checksum, length,
             * characters) and always takes a static value naming a `FormatId`. The input is normalized
             * (whitespace stripped, IBAN upper-cased) before checking; the operator never bounds the value domain.
             * Numeric comparison operators on text rules parse the input as a number at evaluation time
             * (free-text fields often hold numbers); unparsable input fails the condition.
             * maxDigits limits how many digits the written input may contain in total (grouping
             * separators, sign and the decimal separator are not counted); maxDecimals limits how many
             * digits may follow the decimal separator. Both take a non-negative integer comparison value
             * and, like the other numeric operators, are also allowed on text rules.
             *
             */
            Operator;
            value: /* The comparison value of a condition - a scalar, a range of scalars, or nothing (unary operators). */ ConditionValue;
            /**
             * Message shown to the end user when this condition fails.
             */
            error_message: string;
            applies_when?: /**
             * Optional precondition on a condition: the condition only takes part in the
             * validation when this comparison over context holds. Examples: apply the
             * dual-tariff reference only when `contract.htnt` is not empty, or run a
             * plausibility check only when a context value reaches a threshold.
             *
             */
            AppliesWhen;
            /**
             * When true, the condition is advisory: it is always evaluated and reported
             * when it fails, but it never takes part in the validity verdict.
             * The input is valid when every blocking (non-advisory) condition passes.
             * A rule whose conditions are all advisory is always valid (warnings only).
             *
             * A parameter (e.g. `{ "source": "parameter", "name": "warn_only" }`) lets the consumer
             * decide at evaluation time, e.g. blocking for end customers but advisory for service agents.
             * The condition is advisory only when the consumer binds the parameter to the boolean `true`;
             * an unbound, empty or any other value keeps it blocking. The parameter must not carry an
             * adjustment.
             *
             */
            allow_failure?: /**
             * When true, the condition is advisory: it is always evaluated and reported
             * when it fails, but it never takes part in the validity verdict.
             * The input is valid when every blocking (non-advisory) condition passes.
             * A rule whose conditions are all advisory is always valid (warnings only).
             *
             * A parameter (e.g. `{ "source": "parameter", "name": "warn_only" }`) lets the consumer
             * decide at evaluation time, e.g. blocking for end customers but advisory for service agents.
             * The condition is advisory only when the consumer binds the parameter to the boolean `true`;
             * an unbound, empty or any other value keeps it blocking. The parameter must not carry an
             * adjustment.
             *
             */
            boolean | /**
             * A comparison value supplied by the consumer that evaluates the rule, identified by a name
             * the rule chooses (e.g. `start_date`). The rule stores the name only. The consumer binds the
             * name to a source of its own - a journey binds it to the value of another block - and
             * resolves it at evaluation time, so the rule never references the consumer's objects and
             * stays reusable across journeys and forms.
             *
             * A parameter's kind is determined by the field it is used in: `number`, `text` or `date`
             * for comparison values, range bounds, adjustment amounts and relative date offsets, a
             * number, string or boolean as an `applies_when` value, a boolean as a condition's
             * `allow_failure`, or the `value_type` of the External Values hook input it supplies
             * (`ExternalValue.inputs`). One name is compared as one kind
             * throughout a rule; a rule using a name as two kinds is rejected at write time. A parameter
             * the consumer leaves unbound or empty leaves the comparison unresolved.
             *
             */
            ParameterValue;
        }
        /**
         * The comparison value of a condition - a scalar, a range of scalars, or nothing (unary operators).
         */
        export type ConditionValue = /* The comparison value of a condition - a scalar, a range of scalars, or nothing (unary operators). */ /* A fixed comparison value. */ StaticValue | /**
         * A dynamic comparison value resolved from runtime context, e.g. `contract.installment_amount`
         * or `previous_reading.value`. The first path segment must match the `name` of a declared
         * context requirement.
         *
         */
        ContextValue | /* A date relative to the evaluation moment, e.g. "today minus 30 days". Only valid for date rules. */ RelativeDateValue | /**
         * A comparison value resolved at evaluation time from an organisation environment variable
         * (environments-api). The rule stores the key, never the value, so one change to the variable
         * reaches every rule that references it and a blueprint install never overwrites the
         * organisation's own value.
         *
         * Only browser-safe variable types are allowed: `Number` for numeric comparisons, adjustment
         * amounts and relative-date offsets, `Text` for text comparisons and for dates (ISO 8601
         * string), `Boolean` for `applies_when` values.
         * `String` and `SecretString` variables are rejected at write time. Write-time validation also
         * checks that the variable exists in the organisation; a variable that exists without a value
         * (for example seeded by a blueprint install) is accepted and resolves as unavailable until set.
         *
         */
        EnvironmentValue | /**
         * A comparison value produced at evaluation time by an External Values hook of an installed
         * app (component type `EXTERNAL_VALUES`). The rule stores the reference only; the value is
         * resolved server-side by the external-values-api, which executes the hook's HTTP call with
         * the app's credentials and returns the typed result identified by `result_id`.
         *
         * Write-time validation checks that the app is installed in the organisation, that the hook
         * and result exist, and that the result's type is compatible with the compared kind
         * (`number` results for numeric comparisons, `text` for text, `date` for date). External values
         * are resolved only for authenticated consumers (epilot 360 users and portal end customers);
         * in public journeys the dependent conditions are skipped.
         *
         * A hook may declare value inputs (`contexts` entries `{ "type": "value", "name", "value_type" }`)
         * besides the entities it receives. `inputs` supplies them from rule parameters, which the
         * consumer binds like any other parameter and sends to the hook as `Context.<name>`.
         *
         */
        ExternalValue | /**
         * A comparison value supplied by the consumer that evaluates the rule, identified by a name
         * the rule chooses (e.g. `start_date`). The rule stores the name only. The consumer binds the
         * name to a source of its own - a journey binds it to the value of another block - and
         * resolves it at evaluation time, so the rule never references the consumer's objects and
         * stays reusable across journeys and forms.
         *
         * A parameter's kind is determined by the field it is used in: `number`, `text` or `date`
         * for comparison values, range bounds, adjustment amounts and relative date offsets, a
         * number, string or boolean as an `applies_when` value, a boolean as a condition's
         * `allow_failure`, or the `value_type` of the External Values hook input it supplies
         * (`ExternalValue.inputs`). One name is compared as one kind
         * throughout a rule; a rule using a name as two kinds is rejected at write time. A parameter
         * the consumer leaves unbound or empty leaves the comparison unresolved.
         *
         */
        ParameterValue | /* A lower and upper bound for range operators (between, dateBetween, lengthBetween). Bounds are inclusive. */ RangeValue | /* No comparison value - used by unary operators such as notInFuture / notInPast. */ NoValue;
        /**
         * An entity context source the rule needs at evaluation time, referenced by `context`
         * value paths via the schema slug as their first segment (e.g. `contract.installment_amount`).
         * How the source is resolved (which entity instance) is decided by the consuming surface,
         * not by the rule. Meter reading comparisons use the meter/meter_counter entity schemas
         * (e.g. `meter_counter.current_consumption` for the previous reading value).
         *
         */
        export interface ContextRequirement {
            /**
             * Entity schema slug.
             * example:
             * contract
             */
            schema: string;
        }
        /**
         * A dynamic comparison value resolved from runtime context, e.g. `contract.installment_amount`
         * or `previous_reading.value`. The first path segment must match the `name` of a declared
         * context requirement.
         *
         */
        export interface ContextValue {
            source: "context";
            /**
             * Dot-separated path into the resolved context.
             */
            path: string; // ^[a-zA-Z_][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+)*$
            adjust?: /**
             * Adjusts a context-resolved numeric value before comparison, e.g. "context value plus 10 percent".
             * Used to express tolerance bands such as "at most 10% above the current instalment amount".
             *
             */
            ValueAdjustment;
        }
        export interface CreateValidationRuleRequest {
            /**
             * Title of the validation rule.
             */
            title: string;
            /**
             * Placeholder shown to end customers in the input field the rule is applied to.
             */
            placeholder?: string;
            /**
             * Internal note describing the rule. Only shown to users configuring rules, never to end customers.
             */
            description?: string;
            /**
             * Describes where and how a validation rule is applied.
             */
            used_by?: /**
             * Describes where and how a validation rule is applied. Used to track associations between rules and the journeys, entity schemas or portals that reference them.
             * example:
             * {
             *   "type": "journey",
             *   "source_id": "journey-xyz789"
             * }
             */
            UsedBy[];
            rule: /* Validation rule that uses a regular expression to validate input. */ RegexRuleType | /* Validation rule that uses a sequence of patterns to validate input. */ PatternRuleType | /* Validation rule for numeric values, supporting range and digit count constraints. */ NumericRuleType | /**
             * Declarative validation rule (schema version v2). Supports predefined comparison operators
             * over number, date and text inputs, with static, dynamic (context path), relative-date and
             * external (app-provided) comparison values.
             *
             */
            ComparisonRuleType | /**
             * Declarative validation rule (schema version v2) for uploaded files. The rule declares how deep
             * the check goes (`check.level`) and the conditions the file must satisfy. Property conditions
             * (file type, size, page count, image resolution, blank and password-protected detection) are
             * deterministic and available at every level; the `meetsCriteria` condition judges a free-text
             * requirement against the document's extracted content and is available from level `standard`.
             *
             * Evaluation semantics for content conditions differ from scalar rules: each condition resolves to
             * pass, fail or uncertain. A confident fail on a blocking condition fails the input; an uncertain
             * result is always reported as advisory and never fails the input, regardless of `allow_failure`.
             * Document rules carry no `contexts` yet.
             *
             */
            DocumentRuleType;
            /**
             * Declares the dynamic context a v2 rule needs at evaluation time.
             * `context` condition values reference these sources by using the schema slug
             * as the first segment of their `path`. Only applicable to v2 rules.
             *
             */
            contexts?: /**
             * An entity context source the rule needs at evaluation time, referenced by `context`
             * value paths via the schema slug as their first segment (e.g. `contract.installment_amount`).
             * How the source is resolved (which entity instance) is decided by the consuming surface,
             * not by the rule. Meter reading comparisons use the meter/meter_counter entity schemas
             * (e.g. `meter_counter.current_consumption` for the previous reading value).
             *
             */
            ContextRequirement[];
        }
        /**
         * A free-text requirement judged against the document's extracted content, e.g. "The photo shows
         * an electricity meter with the meter number and the current reading fully legible." One requirement
         * per condition keeps results specific and lets each requirement be graded separately.
         *
         */
        export interface CriteriaValue {
            source: "criteria";
            text: string;
        }
        /**
         * How deep the document check goes. Levels are cumulative.
         */
        export interface DocumentCheck {
            /**
             * - `basic`: file properties only (type, size, page count, resolution, blank, password). Instant, no extraction.
             * - `standard`: basic checks plus a quick scan of the content. A few seconds.
             * - `advanced`: basic checks plus a thorough reading of the fully extracted content. Roughly 5 to 10 seconds.
             *
             */
            level: "basic" | "standard" | "advanced";
        }
        /**
         * A single check the uploaded file must satisfy.
         */
        export interface DocumentCondition {
            /**
             * Stable identifier of the condition within the rule, used for editing and error reporting.
             */
            id: string;
            operator: /**
             * Predefined document check. Value compatibility (enforced at write time):
             * - fileTypeIn: `file_types` value listing the accepted file categories.
             * - sizeBelow: static integer, maximum file size in bytes.
             * - pageCountBetween: `range` of static non-negative integers (inclusive).
             * - resolutionAtLeast / resolutionAtMost: static positive integer, the image's longer edge in pixels.
             * - isNotBlank / isNotPasswordProtected: `none` value (unary).
             * - meetsCriteria: `criteria` value with the free-text requirement. Requires check level `standard` or `advanced`.
             *
             */
            DocumentOperator;
            value: /* The value of a document condition - a static scalar, a range, nothing, accepted file categories, or a free-text criterion. */ DocumentConditionValue;
            /**
             * Message shown to the end user when this condition fails.
             */
            error_message: string;
            /**
             * When true, the condition is advisory: a failure is reported but never takes part in the
             * validity verdict. Recommended for `meetsCriteria` until the organisation has reviewed
             * results on real files.
             *
             */
            allow_failure?: boolean;
        }
        /**
         * The value of a document condition - a static scalar, a range, nothing, accepted file categories, or a free-text criterion.
         */
        export type DocumentConditionValue = /* The value of a document condition - a static scalar, a range, nothing, accepted file categories, or a free-text criterion. */ /* A fixed comparison value. */ StaticValue | /* A lower and upper bound for range operators (between, dateBetween, lengthBetween). Bounds are inclusive. */ RangeValue | /* No comparison value - used by unary operators such as notInFuture / notInPast. */ NoValue | /* Accepted file categories; each category expands to a mime list at check time. */ FileTypesValue | /**
         * A free-text requirement judged against the document's extracted content, e.g. "The photo shows
         * an electricity meter with the meter number and the current reading fully legible." One requirement
         * per condition keeps results specific and lets each requirement be graded separately.
         *
         */
        CriteriaValue;
        /**
         * Predefined document check. Value compatibility (enforced at write time):
         * - fileTypeIn: `file_types` value listing the accepted file categories.
         * - sizeBelow: static integer, maximum file size in bytes.
         * - pageCountBetween: `range` of static non-negative integers (inclusive).
         * - resolutionAtLeast / resolutionAtMost: static positive integer, the image's longer edge in pixels.
         * - isNotBlank / isNotPasswordProtected: `none` value (unary).
         * - meetsCriteria: `criteria` value with the free-text requirement. Requires check level `standard` or `advanced`.
         *
         */
        export type DocumentOperator = "fileTypeIn" | "sizeBelow" | "pageCountBetween" | "resolutionAtLeast" | "resolutionAtMost" | "isNotBlank" | "isNotPasswordProtected" | "meetsCriteria";
        /**
         * Declarative validation rule (schema version v2) for uploaded files. The rule declares how deep
         * the check goes (`check.level`) and the conditions the file must satisfy. Property conditions
         * (file type, size, page count, image resolution, blank and password-protected detection) are
         * deterministic and available at every level; the `meetsCriteria` condition judges a free-text
         * requirement against the document's extracted content and is available from level `standard`.
         *
         * Evaluation semantics for content conditions differ from scalar rules: each condition resolves to
         * pass, fail or uncertain. A confident fail on a blocking condition fails the input; an uncertain
         * result is always reported as advisory and never fails the input, regardless of `allow_failure`.
         * Document rules carry no `contexts` yet.
         *
         */
        export interface DocumentRuleType {
            /**
             * Identifies the rule as a document rule. Determines which operators are allowed.
             */
            input_type: "document";
            check: /* How deep the document check goes. Levels are cumulative. */ DocumentCheck;
            /**
             * The checks the uploaded file must satisfy. All blocking conditions must pass for the
             * file to be valid; `allow_failure` conditions are advisory. Must contain at least one
             * condition (enforced at write time).
             *
             */
            conditions: /* A single check the uploaded file must satisfy. */ DocumentCondition[];
        }
        /**
         * A comparison value resolved at evaluation time from an organisation environment variable
         * (environments-api). The rule stores the key, never the value, so one change to the variable
         * reaches every rule that references it and a blueprint install never overwrites the
         * organisation's own value.
         *
         * Only browser-safe variable types are allowed: `Number` for numeric comparisons, adjustment
         * amounts and relative-date offsets, `Text` for text comparisons and for dates (ISO 8601
         * string), `Boolean` for `applies_when` values.
         * `String` and `SecretString` variables are rejected at write time. Write-time validation also
         * checks that the variable exists in the organisation; a variable that exists without a value
         * (for example seeded by a blueprint install) is accepted and resolves as unavailable until set.
         *
         */
        export interface EnvironmentValue {
            source: "environment";
            /**
             * Environment variable key, e.g. `abschlag.max`.
             */
            key: string; // ^[a-z0-9][a-z0-9_.\-]{0,127}$
            adjust?: /**
             * Adjusts a context-resolved numeric value before comparison, e.g. "context value plus 10 percent".
             * Used to express tolerance bands such as "at most 10% above the current instalment amount".
             *
             */
            ValueAdjustment;
        }
        /**
         * A comparison value produced at evaluation time by an External Values hook of an installed
         * app (component type `EXTERNAL_VALUES`). The rule stores the reference only; the value is
         * resolved server-side by the external-values-api, which executes the hook's HTTP call with
         * the app's credentials and returns the typed result identified by `result_id`.
         *
         * Write-time validation checks that the app is installed in the organisation, that the hook
         * and result exist, and that the result's type is compatible with the compared kind
         * (`number` results for numeric comparisons, `text` for text, `date` for date). External values
         * are resolved only for authenticated consumers (epilot 360 users and portal end customers);
         * in public journeys the dependent conditions are skipped.
         *
         * A hook may declare value inputs (`contexts` entries `{ "type": "value", "name", "value_type" }`)
         * besides the entities it receives. `inputs` supplies them from rule parameters, which the
         * consumer binds like any other parameter and sends to the hook as `Context.<name>`.
         *
         */
        export interface ExternalValue {
            source: "external";
            /**
             * ID of the installed app that provides the External Values component.
             */
            app_id: string;
            /**
             * ID of the hook within the app's External Values component.
             */
            hook_id: string; // ^[a-zA-Z0-9_-]+$
            /**
             * ID of the result entry within the hook whose value is compared.
             */
            result_id: string; // ^[a-zA-Z0-9_-]+$
            /**
             * Values for the hook's value inputs, keyed by the input name the hook declares
             * (`contexts` entry of type `value`), e.g. `{ "reading_date": { "source": "parameter", "name": "reading_date" } }`.
             * Only parameters are supported. Write-time validation checks that every key is a value input the
             * hook declares and uses the input's `value_type` (`number`, `text`, `date` or `boolean`) as the
             * parameter's kind, so the parameter must not be compared as another kind elsewhere in the rule.
             * An input parameter must not carry an adjustment. Declared inputs without an entry are allowed;
             * the consumer omits an input that has no value.
             *
             */
            inputs?: {
                [name: string]: /**
                 * A comparison value supplied by the consumer that evaluates the rule, identified by a name
                 * the rule chooses (e.g. `start_date`). The rule stores the name only. The consumer binds the
                 * name to a source of its own - a journey binds it to the value of another block - and
                 * resolves it at evaluation time, so the rule never references the consumer's objects and
                 * stays reusable across journeys and forms.
                 *
                 * A parameter's kind is determined by the field it is used in: `number`, `text` or `date`
                 * for comparison values, range bounds, adjustment amounts and relative date offsets, a
                 * number, string or boolean as an `applies_when` value, a boolean as a condition's
                 * `allow_failure`, or the `value_type` of the External Values hook input it supplies
                 * (`ExternalValue.inputs`). One name is compared as one kind
                 * throughout a rule; a rule using a name as two kinds is rejected at write time. A parameter
                 * the consumer leaves unbound or empty leaves the comparison unresolved.
                 *
                 */
                ParameterValue;
            };
            adjust?: /**
             * Adjusts a context-resolved numeric value before comparison, e.g. "context value plus 10 percent".
             * Used to express tolerance bands such as "at most 10% above the current instalment amount".
             *
             */
            ValueAdjustment;
        }
        /**
         * Accepted file categories; each category expands to a mime list at check time.
         */
        export interface FileTypesValue {
            source: "file_types";
            types: [
                ("image" | "pdf" | "document" | "spreadsheet"),
                ...("image" | "pdf" | "document" | "spreadsheet")[]
            ];
        }
        /**
         * A known identifier format, the static comparison value of a `matchesFormat` condition.
         * The raw input is normalized (whitespace stripped, IBAN upper-cased) and then checked for
         * checksum, length and allowed characters:
         * - iban: ISO 13616 IBAN with ISO 7064 mod 97-10 checksum and the per-country length
         *   from the SWIFT registry. Example: `DE89 3704 0044 0532 0130 00`
         * - malo_id: German Marktlokations-ID - 11 digits, issuer digit 1-9, BDEW check digit.
         *   Example: `41373567898`
         *
         * example:
         * iban
         */
        export type FormatId = "iban" | "malo_id";
        /**
         * Response envelope for listing all validation rules within an organization.
         */
        export interface GetValidationRulesResponse {
            /**
             * Flat list of all validation rules belonging to the authenticated organization.
             */
            results?: /* The Validation rule definition. */ ValidationRule[];
        }
        /**
         * No comparison value - used by unary operators such as notInFuture / notInPast.
         */
        export interface NoValue {
            source: "none";
        }
        /**
         * Condition definition for a numeric-based validation rule (2 levels deep)
         */
        export type NumericCondition = /* Condition definition for a numeric-based validation rule (2 levels deep) */ {
            all: (/* Fact-based condition for numeric validation */ NumericFactCondition | /* Nested condition with logical operators (level 2 only) */ NumericNestedCondition)[];
        } | {
            any: (/* Fact-based condition for numeric validation */ NumericFactCondition | /* Nested condition with logical operators (level 2 only) */ NumericNestedCondition)[];
        } | {
            not: /* Fact-based condition for numeric validation */ NumericFactCondition | /* Nested condition with logical operators (level 2 only) */ NumericNestedCondition;
        };
        /**
         * Fact-based condition for numeric validation
         */
        export type NumericFactCondition = /* Fact-based condition for numeric validation */ {
            /**
             * The numeric value extracted from input; The amount of digits
             */
            fact: "numeric-value" | "total-length";
            /**
             * Numeric comparison operator
             */
            operator: "equal" | "notEqual" | "lessThan" | "lessThanInclusive" | "greaterThan" | "greaterThanInclusive";
            /**
             * Numeric value to compare against
             */
            value: number;
            /**
             * Additional parameters for the condition
             */
            params?: {
                /**
                 * Custom error message
                 */
                errorMessage?: string;
            };
        } | {
            /**
             * Count of integer digits (excludes leading zeros unless allowed)
             */
            fact: "integer-digits-count";
            /**
             * Digit count comparison operator
             */
            operator: "equal" | "exactlyNDigits" | "minIntegerDigits" | "maxIntegerDigits";
            /**
             * Expected number of integer digits
             */
            value: number;
            /**
             * Additional parameters for the condition
             */
            params?: {
                /**
                 * Custom error message
                 */
                errorMessage?: string;
                /**
                 * Whether to count leading zeroes in digit count
                 */
                allowLeadingZeroes?: boolean;
            };
        } | {
            /**
             * Count of decimal digits
             */
            fact: "decimal-digits-count";
            /**
             * Decimal digit count comparison operator
             */
            operator: "equal" | "minDecimalDigits" | "maxDecimalDigits";
            /**
             * Expected number of decimal digits
             */
            value: number;
            /**
             * Additional parameters for the condition
             */
            params?: {
                /**
                 * Custom error message
                 */
                errorMessage?: string;
            };
        } | {
            /**
             * Whether the input has leading zeros
             */
            fact: "has-leading-zeroes";
            /**
             * Leading zeros check operator
             */
            operator: "equal" | "notAllowed";
            /**
             * Whether leading zeros should be present or not
             */
            value: boolean;
            /**
             * Additional parameters for the condition
             */
            params?: {
                /**
                 * Custom error message
                 */
                errorMessage?: string;
            };
        };
        /**
         * Nested condition with logical operators (level 2 only)
         */
        export type NumericNestedCondition = /* Nested condition with logical operators (level 2 only) */ {
            all: /* Fact-based condition for numeric validation */ NumericFactCondition[];
        } | {
            any: /* Fact-based condition for numeric validation */ NumericFactCondition[];
        } | {
            not: /* Fact-based condition for numeric validation */ NumericFactCondition;
        };
        /**
         * Validation rule for numeric values, supporting range and digit count constraints.
         */
        export interface NumericRuleType {
            /**
             * Indicates this is a numeric-based validation rule.
             */
            type: "numeric";
            /**
             * The conditions that must be met for the rule to trigger
             */
            conditions: /* Condition definition for a numeric-based validation rule (2 levels deep) */ NumericCondition;
        }
        /**
         * Predefined comparison operator. Compatibility (enforced at write time):
         * - number: equal, notEqual, greaterThan, greaterThanInclusive, lessThan, lessThanInclusive, between, regexMatch,
         *   matchesFormat, maxDigits, maxDecimals
         * - date: dateBefore, dateOnOrBefore, dateAfter, dateOnOrAfter, dateBetween, notInFuture, notInPast, regexMatch
         * - text: equal, notEqual, contains, doesNotContain, startsWith, endsWith, regexMatch, matchesFormat, lengthBetween,
         *   greaterThan, greaterThanInclusive, lessThan, lessThanInclusive, between, maxDigits, maxDecimals
         * Range operators (between, dateBetween, lengthBetween) require a `range` value;
         * unary operators (notInFuture, notInPast) require a `none` value; all others require a scalar value.
         * regexMatch validates the raw input string's format and always takes a static string pattern.
         * matchesFormat validates the raw input against a known identifier format (checksum, length,
         * characters) and always takes a static value naming a `FormatId`. The input is normalized
         * (whitespace stripped, IBAN upper-cased) before checking; the operator never bounds the value domain.
         * Numeric comparison operators on text rules parse the input as a number at evaluation time
         * (free-text fields often hold numbers); unparsable input fails the condition.
         * maxDigits limits how many digits the written input may contain in total (grouping
         * separators, sign and the decimal separator are not counted); maxDecimals limits how many
         * digits may follow the decimal separator. Both take a non-negative integer comparison value
         * and, like the other numeric operators, are also allowed on text rules.
         *
         */
        export type Operator = "equal" | "notEqual" | "greaterThan" | "greaterThanInclusive" | "lessThan" | "lessThanInclusive" | "between" | "dateBefore" | "dateOnOrBefore" | "dateAfter" | "dateOnOrAfter" | "dateBetween" | "notInFuture" | "notInPast" | "contains" | "doesNotContain" | "startsWith" | "endsWith" | "regexMatch" | "matchesFormat" | "lengthBetween" | "maxDigits" | "maxDecimals";
        /**
         * A comparison value supplied by the consumer that evaluates the rule, identified by a name
         * the rule chooses (e.g. `start_date`). The rule stores the name only. The consumer binds the
         * name to a source of its own - a journey binds it to the value of another block - and
         * resolves it at evaluation time, so the rule never references the consumer's objects and
         * stays reusable across journeys and forms.
         *
         * A parameter's kind is determined by the field it is used in: `number`, `text` or `date`
         * for comparison values, range bounds, adjustment amounts and relative date offsets, a
         * number, string or boolean as an `applies_when` value, a boolean as a condition's
         * `allow_failure`, or the `value_type` of the External Values hook input it supplies
         * (`ExternalValue.inputs`). One name is compared as one kind
         * throughout a rule; a rule using a name as two kinds is rejected at write time. A parameter
         * the consumer leaves unbound or empty leaves the comparison unresolved.
         *
         */
        export interface ParameterValue {
            source: "parameter";
            /**
             * Parameter name, e.g. `start_date`.
             */
            name: string; // ^[a-z][a-z0-9_]{0,63}$
            adjust?: /**
             * Adjusts a context-resolved numeric value before comparison, e.g. "context value plus 10 percent".
             * Used to express tolerance bands such as "at most 10% above the current instalment amount".
             *
             */
            ValueAdjustment;
        }
        /**
         * Condition definition for a pattern-based validation rule (2 levels deep)
         */
        export type PatternCondition = /* Condition definition for a pattern-based validation rule (2 levels deep) */ {
            all: (/* Fact-based condition for pattern validation */ PatternFactCondition | /* Nested condition with logical operators (level 2 only) */ PatternNestedCondition)[];
        } | {
            any: (/* Fact-based condition for pattern validation */ PatternFactCondition | /* Nested condition with logical operators (level 2 only) */ PatternNestedCondition)[];
        } | {
            not: /* Fact-based condition for pattern validation */ PatternFactCondition | /* Nested condition with logical operators (level 2 only) */ PatternNestedCondition;
        };
        /**
         * Fact-based condition for pattern validation
         */
        export type PatternFactCondition = /* Fact-based condition for pattern validation */ {
            /**
             * The name of the value to validate.
             */
            fact: "total-length";
            /**
             * Numeric comparison operator
             */
            operator: "equal" | "notEqual" | "lessThan" | "lessThanInclusive" | "greaterThan" | "greaterThanInclusive";
            /**
             * Numeric value to compare against
             */
            value: number;
            /**
             * Additional parameters for the condition
             */
            params?: {
                /**
                 * Custom error message
                 */
                errorMessage?: string;
                /**
                 * From where to check
                 */
                start?: number;
                /**
                 * To where to check
                 */
                end?: number;
            };
        } | {
            /**
             * The name of the value to validate.
             */
            fact: "static-check" | "total-length";
            /**
             * Exact digit count operator
             */
            operator: "exactlyNDigits";
            /**
             * Number of digits required
             */
            value: number;
            /**
             * Additional parameters for the condition
             */
            params?: {
                /**
                 * Custom error message
                 */
                errorMessage?: string;
                /**
                 * From where to check
                 */
                start?: number;
                /**
                 * To where to check
                 */
                end?: number;
            };
        } | {
            /**
             * The name of the value to validate.
             */
            fact: "static-check";
            /**
             * Array-based comparison operator
             */
            operator: "in" | "notIn" | "contains" | "doesNotContain";
            /**
             * Array of string values for array-based operators
             */
            value: string[];
            /**
             * Additional parameters for the condition
             */
            params?: {
                /**
                 * Custom error message
                 */
                errorMessage?: string;
                /**
                 * From where to check
                 */
                start?: number;
                /**
                 * To where to check
                 */
                end?: number;
            };
        } | {
            /**
             * The name of the value to validate.
             */
            fact: "static-check";
            /**
             * String comparison operator
             */
            operator: "equal" | "notEqual";
            /**
             * String value to compare against
             */
            value: string;
            /**
             * Additional parameters for the condition
             */
            params?: {
                /**
                 * Custom error message
                 */
                errorMessage?: string;
                /**
                 * From where to check
                 */
                start?: number;
                /**
                 * To where to check
                 */
                end?: number;
            };
        };
        /**
         * Nested condition with logical operators (level 2 only)
         */
        export type PatternNestedCondition = /* Nested condition with logical operators (level 2 only) */ {
            all: /* Fact-based condition for pattern validation */ PatternFactCondition[];
        } | {
            any: /* Fact-based condition for pattern validation */ PatternFactCondition[];
        } | {
            not: /* Fact-based condition for pattern validation */ PatternFactCondition;
        };
        /**
         * Validation rule that uses a sequence of patterns to validate input.
         */
        export interface PatternRuleType {
            /**
             * Indicates this is a pattern-based validation rule.
             */
            type: "pattern";
            /**
             * The conditions that must be met for the rule to trigger
             */
            conditions: /* Condition definition for a pattern-based validation rule (2 levels deep) */ PatternCondition;
        }
        /**
         * A lower and upper bound for range operators (between, dateBetween, lengthBetween). Bounds are inclusive.
         */
        export interface RangeValue {
            source: "range";
            min: /* A single comparison value - static, resolved from context, a relative date, an organisation environment variable, an external value, or a parameter the consuming surface supplies. */ ScalarValue;
            max: /* A single comparison value - static, resolved from context, a relative date, an organisation environment variable, an external value, or a parameter the consuming surface supplies. */ ScalarValue;
        }
        /**
         * Condition definition for a regex-based validation rule (2 levels deep)
         */
        export type RegexCondition = /* Condition definition for a regex-based validation rule (2 levels deep) */ {
            all: (/* Fact-based condition for regex validation */ RegexFactCondition | /* Nested condition with logical operators (level 2 only) */ RegexNestedCondition)[];
        } | {
            any: (/* Fact-based condition for regex validation */ RegexFactCondition | /* Nested condition with logical operators (level 2 only) */ RegexNestedCondition)[];
        } | {
            not: /* Fact-based condition for regex validation */ RegexFactCondition | /* Nested condition with logical operators (level 2 only) */ RegexNestedCondition;
        };
        /**
         * Fact-based condition for regex validation
         */
        export interface RegexFactCondition {
            /**
             * The name of the value to validate. Should always be 'inputValue' because this property name is passed to the engine
             */
            fact: "inputValue";
            /**
             * The operator to use for comparison
             */
            operator: "regexMatch";
            /**
             * The actual regex
             */
            value: string;
            /**
             * Additional parameters for the condition
             */
            params?: {
                /**
                 * Custom error message
                 */
                errorMessage?: string;
            };
        }
        /**
         * Nested condition with logical operators (level 2 only)
         */
        export type RegexNestedCondition = /* Nested condition with logical operators (level 2 only) */ {
            all: /* Fact-based condition for regex validation */ RegexFactCondition[];
        } | {
            any: /* Fact-based condition for regex validation */ RegexFactCondition[];
        } | {
            not: /* Fact-based condition for regex validation */ RegexFactCondition;
        };
        /**
         * Validation rule that uses a regular expression to validate input.
         */
        export interface RegexRuleType {
            /**
             * Indicates this is a regex-based validation rule.
             */
            type: "regex";
            /**
             * The conditions that must be met for the rule to trigger
             */
            conditions: /* Condition definition for a regex-based validation rule (2 levels deep) */ RegexCondition;
        }
        /**
         * A date relative to the evaluation moment, e.g. "today minus 30 days". Only valid for date rules.
         */
        export interface RelativeDateValue {
            source: "relative_date";
            /**
             * Offset from the anchor. Negative values are in the past, positive in the future, 0 is the anchor itself.
             * Either a fixed whole number, or a reference resolved at evaluation time. Accepted reference sources:
             * `environment` (a `Number` organisation environment variable) and `parameter` (a number the consuming
             * surface supplies). Any other source is rejected at write time, and the reference must not carry an
             * `adjust`. If the referenced value is missing or is not a whole number within ±36500, the comparison
             * is unresolved.
             *
             */
            offset: /**
             * Offset from the anchor. Negative values are in the past, positive in the future, 0 is the anchor itself.
             * Either a fixed whole number, or a reference resolved at evaluation time. Accepted reference sources:
             * `environment` (a `Number` organisation environment variable) and `parameter` (a number the consuming
             * surface supplies). Any other source is rejected at write time, and the reference must not carry an
             * `adjust`. If the referenced value is missing or is not a whole number within ±36500, the comparison
             * is unresolved.
             *
             */
            number | /**
             * A value resolved at evaluation time instead of written into the rule, identified by
             * `source`. Each field that accepts a reference lists the sources it allows; a rule using
             * any other source is rejected when it is saved.
             *
             */
            ValueReference;
            unit: "days" | "months" | "years";
            /**
             * The date the offset is applied to. `today` (the default) is the evaluation moment. A
             * reference resolves to a date at evaluation time - for example a `parameter` bound to
             * another field's date, so "at least one day after the start date" is `offset: 1`,
             * `unit: days` on that anchor. Accepted reference sources: `context`, `environment` (a
             * `Text` variable holding an ISO 8601 date), `external` (a `date` result) and `parameter`.
             * The reference must not carry an `adjust`; if it does not resolve to a date, the
             * comparison is unresolved.
             *
             */
            anchor?: /**
             * The date the offset is applied to. `today` (the default) is the evaluation moment. A
             * reference resolves to a date at evaluation time - for example a `parameter` bound to
             * another field's date, so "at least one day after the start date" is `offset: 1`,
             * `unit: days` on that anchor. Accepted reference sources: `context`, `environment` (a
             * `Text` variable holding an ISO 8601 date), `external` (a `date` result) and `parameter`.
             * The reference must not carry an `adjust`; if it does not resolve to a date, the
             * comparison is unresolved.
             *
             */
            ("today") | /**
             * A value resolved at evaluation time instead of written into the rule, identified by
             * `source`. Each field that accepts a reference lists the sources it allows; a rule using
             * any other source is rejected when it is saved.
             *
             */
            ValueReference;
        }
        /**
         * A single comparison value - static, resolved from context, a relative date, an organisation environment variable, an external value, or a parameter the consuming surface supplies.
         */
        export type ScalarValue = /* A single comparison value - static, resolved from context, a relative date, an organisation environment variable, an external value, or a parameter the consuming surface supplies. */ /* A fixed comparison value. */ StaticValue | /**
         * A dynamic comparison value resolved from runtime context, e.g. `contract.installment_amount`
         * or `previous_reading.value`. The first path segment must match the `name` of a declared
         * context requirement.
         *
         */
        ContextValue | /* A date relative to the evaluation moment, e.g. "today minus 30 days". Only valid for date rules. */ RelativeDateValue | /**
         * A comparison value resolved at evaluation time from an organisation environment variable
         * (environments-api). The rule stores the key, never the value, so one change to the variable
         * reaches every rule that references it and a blueprint install never overwrites the
         * organisation's own value.
         *
         * Only browser-safe variable types are allowed: `Number` for numeric comparisons, adjustment
         * amounts and relative-date offsets, `Text` for text comparisons and for dates (ISO 8601
         * string), `Boolean` for `applies_when` values.
         * `String` and `SecretString` variables are rejected at write time. Write-time validation also
         * checks that the variable exists in the organisation; a variable that exists without a value
         * (for example seeded by a blueprint install) is accepted and resolves as unavailable until set.
         *
         */
        EnvironmentValue | /**
         * A comparison value produced at evaluation time by an External Values hook of an installed
         * app (component type `EXTERNAL_VALUES`). The rule stores the reference only; the value is
         * resolved server-side by the external-values-api, which executes the hook's HTTP call with
         * the app's credentials and returns the typed result identified by `result_id`.
         *
         * Write-time validation checks that the app is installed in the organisation, that the hook
         * and result exist, and that the result's type is compatible with the compared kind
         * (`number` results for numeric comparisons, `text` for text, `date` for date). External values
         * are resolved only for authenticated consumers (epilot 360 users and portal end customers);
         * in public journeys the dependent conditions are skipped.
         *
         * A hook may declare value inputs (`contexts` entries `{ "type": "value", "name", "value_type" }`)
         * besides the entities it receives. `inputs` supplies them from rule parameters, which the
         * consumer binds like any other parameter and sends to the hook as `Context.<name>`.
         *
         */
        ExternalValue | /**
         * A comparison value supplied by the consumer that evaluates the rule, identified by a name
         * the rule chooses (e.g. `start_date`). The rule stores the name only. The consumer binds the
         * name to a source of its own - a journey binds it to the value of another block - and
         * resolves it at evaluation time, so the rule never references the consumer's objects and
         * stays reusable across journeys and forms.
         *
         * A parameter's kind is determined by the field it is used in: `number`, `text` or `date`
         * for comparison values, range bounds, adjustment amounts and relative date offsets, a
         * number, string or boolean as an `applies_when` value, a boolean as a condition's
         * `allow_failure`, or the `value_type` of the External Values hook input it supplies
         * (`ExternalValue.inputs`). One name is compared as one kind
         * throughout a rule; a rule using a name as two kinds is rejected at write time. A parameter
         * the consumer leaves unbound or empty leaves the comparison unresolved.
         *
         */
        ParameterValue;
        /**
         * A fixed comparison value.
         */
        export interface StaticValue {
            source: "static";
            /**
             * The literal value. Numbers for numeric comparisons, ISO 8601 date strings for date comparisons, strings for text comparisons.
             */
            data: /* The literal value. Numbers for numeric comparisons, ISO 8601 date strings for date comparisons, strings for text comparisons. */ number | string | boolean;
        }
        export interface UpdateValidationRuleRequest {
            /**
             * Title of the validation rule.
             */
            title?: string;
            /**
             * Placeholder shown to end customers in the input field the rule is applied to.
             */
            placeholder?: string;
            /**
             * Internal note describing the rule. Only shown to users configuring rules, never to end customers.
             */
            description?: string;
            /**
             * Describes where and how a validation rule is applied.
             */
            used_by?: /**
             * Describes where and how a validation rule is applied. Used to track associations between rules and the journeys, entity schemas or portals that reference them.
             * example:
             * {
             *   "type": "journey",
             *   "source_id": "journey-xyz789"
             * }
             */
            UsedBy[];
            rule?: /* Validation rule that uses a regular expression to validate input. */ RegexRuleType | /* Validation rule that uses a sequence of patterns to validate input. */ PatternRuleType | /* Validation rule for numeric values, supporting range and digit count constraints. */ NumericRuleType | /**
             * Declarative validation rule (schema version v2). Supports predefined comparison operators
             * over number, date and text inputs, with static, dynamic (context path), relative-date and
             * external (app-provided) comparison values.
             *
             */
            ComparisonRuleType | /**
             * Declarative validation rule (schema version v2) for uploaded files. The rule declares how deep
             * the check goes (`check.level`) and the conditions the file must satisfy. Property conditions
             * (file type, size, page count, image resolution, blank and password-protected detection) are
             * deterministic and available at every level; the `meetsCriteria` condition judges a free-text
             * requirement against the document's extracted content and is available from level `standard`.
             *
             * Evaluation semantics for content conditions differ from scalar rules: each condition resolves to
             * pass, fail or uncertain. A confident fail on a blocking condition fails the input; an uncertain
             * result is always reported as advisory and never fails the input, regardless of `allow_failure`.
             * Document rules carry no `contexts` yet.
             *
             */
            DocumentRuleType;
            /**
             * Declares the dynamic context a v2 rule needs at evaluation time.
             * `context` condition values reference these sources by using the schema slug
             * as the first segment of their `path`. Only applicable to v2 rules.
             *
             */
            contexts?: /**
             * An entity context source the rule needs at evaluation time, referenced by `context`
             * value paths via the schema slug as their first segment (e.g. `contract.installment_amount`).
             * How the source is resolved (which entity instance) is decided by the consuming surface,
             * not by the rule. Meter reading comparisons use the meter/meter_counter entity schemas
             * (e.g. `meter_counter.current_consumption` for the previous reading value).
             *
             */
            ContextRequirement[];
        }
        /**
         * Describes where and how a validation rule is applied. Used to track associations between rules and the journeys, entity schemas or portals that reference them.
         * example:
         * {
         *   "type": "journey",
         *   "source_id": "journey-xyz789"
         * }
         */
        export interface UsedBy {
            /**
             * The context in which the rule is used - a journey block, an entity schema attribute or a portal registration field.
             * example:
             * journey
             */
            type: "journey" | "entity" | "portal";
            /**
             * Slug of the entity schema using this rule. Only applicable when `type` is `entity`.
             * example:
             * contact
             */
            schema_slug?: string;
            /**
             * Unique identifier of the source that references this rule: the journey ID for `journey`, the entity
             * attribute key for `entity`, the portal ID for `portal`.
             *
             * example:
             * journey-xyz789
             */
            source_id?: string;
        }
        /**
         * The Validation rule definition.
         */
        export interface ValidationRule {
            /**
             * Title of the validation rule.
             */
            title: string;
            /**
             * Placeholder shown to end customers in the input field the rule is applied to.
             */
            placeholder?: string;
            /**
             * Internal note describing the rule. Only shown to users configuring rules, never to end customers.
             */
            description?: string;
            /**
             * Describes where and how a validation rule is applied.
             */
            used_by?: /**
             * Describes where and how a validation rule is applied. Used to track associations between rules and the journeys, entity schemas or portals that reference them.
             * example:
             * {
             *   "type": "journey",
             *   "source_id": "journey-xyz789"
             * }
             */
            UsedBy[];
            rule?: /* Validation rule that uses a regular expression to validate input. */ RegexRuleType | /* Validation rule that uses a sequence of patterns to validate input. */ PatternRuleType | /* Validation rule for numeric values, supporting range and digit count constraints. */ NumericRuleType | /**
             * Declarative validation rule (schema version v2). Supports predefined comparison operators
             * over number, date and text inputs, with static, dynamic (context path), relative-date and
             * external (app-provided) comparison values.
             *
             */
            ComparisonRuleType | /**
             * Declarative validation rule (schema version v2) for uploaded files. The rule declares how deep
             * the check goes (`check.level`) and the conditions the file must satisfy. Property conditions
             * (file type, size, page count, image resolution, blank and password-protected detection) are
             * deterministic and available at every level; the `meetsCriteria` condition judges a free-text
             * requirement against the document's extracted content and is available from level `standard`.
             *
             * Evaluation semantics for content conditions differ from scalar rules: each condition resolves to
             * pass, fail or uncertain. A confident fail on a blocking condition fails the input; an uncertain
             * result is always reported as advisory and never fails the input, regardless of `allow_failure`.
             * Document rules carry no `contexts` yet.
             *
             */
            DocumentRuleType;
            /**
             * Declares the dynamic context a v2 rule needs at evaluation time.
             * `context` condition values reference these sources by using the schema slug
             * as the first segment of their `path`. Only applicable to v2 rules.
             *
             */
            contexts?: /**
             * An entity context source the rule needs at evaluation time, referenced by `context`
             * value paths via the schema slug as their first segment (e.g. `contract.installment_amount`).
             * How the source is resolved (which entity instance) is decided by the consuming surface,
             * not by the rule. Meter reading comparisons use the meter/meter_counter entity schemas
             * (e.g. `meter_counter.current_consumption` for the previous reading value).
             *
             */
            ContextRequirement[];
            /**
             * Schema version of the validation rule.
             */
            _schema_version: string;
            /**
             * Unique identifier for the validation rule.
             */
            _id: string;
            /**
             * Organization ID that owns this rule.
             */
            _organization_id: string;
            /**
             * ISO timestamp when the rule was created.
             */
            created_at: string;
            /**
             * ISO timestamp when the rule was last updated.
             */
            updated_at: string;
            /**
             * User ID of the creator.
             */
            created_by: string;
            /**
             * User ID of the last updater.
             */
            updated_by: string;
        }
        export interface ValidationRuleBase {
            /**
             * Title of the validation rule.
             */
            title?: string;
            /**
             * Placeholder shown to end customers in the input field the rule is applied to.
             */
            placeholder?: string;
            /**
             * Internal note describing the rule. Only shown to users configuring rules, never to end customers.
             */
            description?: string;
            /**
             * Describes where and how a validation rule is applied.
             */
            used_by?: /**
             * Describes where and how a validation rule is applied. Used to track associations between rules and the journeys, entity schemas or portals that reference them.
             * example:
             * {
             *   "type": "journey",
             *   "source_id": "journey-xyz789"
             * }
             */
            UsedBy[];
            rule?: /* Validation rule that uses a regular expression to validate input. */ RegexRuleType | /* Validation rule that uses a sequence of patterns to validate input. */ PatternRuleType | /* Validation rule for numeric values, supporting range and digit count constraints. */ NumericRuleType | /**
             * Declarative validation rule (schema version v2). Supports predefined comparison operators
             * over number, date and text inputs, with static, dynamic (context path), relative-date and
             * external (app-provided) comparison values.
             *
             */
            ComparisonRuleType | /**
             * Declarative validation rule (schema version v2) for uploaded files. The rule declares how deep
             * the check goes (`check.level`) and the conditions the file must satisfy. Property conditions
             * (file type, size, page count, image resolution, blank and password-protected detection) are
             * deterministic and available at every level; the `meetsCriteria` condition judges a free-text
             * requirement against the document's extracted content and is available from level `standard`.
             *
             * Evaluation semantics for content conditions differ from scalar rules: each condition resolves to
             * pass, fail or uncertain. A confident fail on a blocking condition fails the input; an uncertain
             * result is always reported as advisory and never fails the input, regardless of `allow_failure`.
             * Document rules carry no `contexts` yet.
             *
             */
            DocumentRuleType;
            /**
             * Declares the dynamic context a v2 rule needs at evaluation time.
             * `context` condition values reference these sources by using the schema slug
             * as the first segment of their `path`. Only applicable to v2 rules.
             *
             */
            contexts?: /**
             * An entity context source the rule needs at evaluation time, referenced by `context`
             * value paths via the schema slug as their first segment (e.g. `contract.installment_amount`).
             * How the source is resolved (which entity instance) is decided by the consuming surface,
             * not by the rule. Meter reading comparisons use the meter/meter_counter entity schemas
             * (e.g. `meter_counter.current_consumption` for the previous reading value).
             *
             */
            ContextRequirement[];
        }
        /**
         * Adjusts a context-resolved numeric value before comparison, e.g. "context value plus 10 percent".
         * Used to express tolerance bands such as "at most 10% above the current instalment amount".
         *
         */
        export interface ValueAdjustment {
            type: "percent" | "absolute";
            /**
             * The adjustment amount - a fixed non-negative number, or a reference resolving to a
             * number at evaluation time. Accepted reference sources: `context` (e.g. a per-contract
             * percentage limit), `environment` (a `Number` organisation environment variable) and
             * `parameter` (a number the consuming surface supplies). Any other source is rejected at
             * write time, and the reference must not carry its own `adjust`.
             *
             */
            value: /**
             * The adjustment amount - a fixed non-negative number, or a reference resolving to a
             * number at evaluation time. Accepted reference sources: `context` (e.g. a per-contract
             * percentage limit), `environment` (a `Number` organisation environment variable) and
             * `parameter` (a number the consuming surface supplies). Any other source is rejected at
             * write time, and the reference must not carry its own `adjust`.
             *
             */
            number | /**
             * A value resolved at evaluation time instead of written into the rule, identified by
             * `source`. Each field that accepts a reference lists the sources it allows; a rule using
             * any other source is rejected when it is saved.
             *
             */
            ValueReference;
            direction: "increase" | "decrease";
            /**
             * Rounds the adjusted result to a whole number - `up` (ceiling) or `down` (floor).
             * Omitted means no rounding. Used for bounds like "round up(current × 0.9) to whole euros".
             *
             */
            rounding?: "up" | "down";
        }
        /**
         * A value resolved at evaluation time instead of written into the rule, identified by
         * `source`. Each field that accepts a reference lists the sources it allows; a rule using
         * any other source is rejected when it is saved.
         *
         */
        export type ValueReference = /**
         * A value resolved at evaluation time instead of written into the rule, identified by
         * `source`. Each field that accepts a reference lists the sources it allows; a rule using
         * any other source is rejected when it is saved.
         *
         */
        /**
         * A dynamic comparison value resolved from runtime context, e.g. `contract.installment_amount`
         * or `previous_reading.value`. The first path segment must match the `name` of a declared
         * context requirement.
         *
         */
        ContextValue | /**
         * A comparison value resolved at evaluation time from an organisation environment variable
         * (environments-api). The rule stores the key, never the value, so one change to the variable
         * reaches every rule that references it and a blueprint install never overwrites the
         * organisation's own value.
         *
         * Only browser-safe variable types are allowed: `Number` for numeric comparisons, adjustment
         * amounts and relative-date offsets, `Text` for text comparisons and for dates (ISO 8601
         * string), `Boolean` for `applies_when` values.
         * `String` and `SecretString` variables are rejected at write time. Write-time validation also
         * checks that the variable exists in the organisation; a variable that exists without a value
         * (for example seeded by a blueprint install) is accepted and resolves as unavailable until set.
         *
         */
        EnvironmentValue | /**
         * A comparison value produced at evaluation time by an External Values hook of an installed
         * app (component type `EXTERNAL_VALUES`). The rule stores the reference only; the value is
         * resolved server-side by the external-values-api, which executes the hook's HTTP call with
         * the app's credentials and returns the typed result identified by `result_id`.
         *
         * Write-time validation checks that the app is installed in the organisation, that the hook
         * and result exist, and that the result's type is compatible with the compared kind
         * (`number` results for numeric comparisons, `text` for text, `date` for date). External values
         * are resolved only for authenticated consumers (epilot 360 users and portal end customers);
         * in public journeys the dependent conditions are skipped.
         *
         * A hook may declare value inputs (`contexts` entries `{ "type": "value", "name", "value_type" }`)
         * besides the entities it receives. `inputs` supplies them from rule parameters, which the
         * consumer binds like any other parameter and sends to the hook as `Context.<name>`.
         *
         */
        ExternalValue | /**
         * A comparison value supplied by the consumer that evaluates the rule, identified by a name
         * the rule chooses (e.g. `start_date`). The rule stores the name only. The consumer binds the
         * name to a source of its own - a journey binds it to the value of another block - and
         * resolves it at evaluation time, so the rule never references the consumer's objects and
         * stays reusable across journeys and forms.
         *
         * A parameter's kind is determined by the field it is used in: `number`, `text` or `date`
         * for comparison values, range bounds, adjustment amounts and relative date offsets, a
         * number, string or boolean as an `applies_when` value, a boolean as a condition's
         * `allow_failure`, or the `value_type` of the External Values hook input it supplies
         * (`ExternalValue.inputs`). One name is compared as one kind
         * throughout a rule; a rule using a name as two kinds is rejected at write time. A parameter
         * the consumer leaves unbound or empty leaves the comparison unresolved.
         *
         */
        ParameterValue;
    }
}
declare namespace Paths {
    namespace AddUsedByReference {
        namespace Parameters {
            export type RuleId = string;
        }
        export interface PathParameters {
            ruleId: Parameters.RuleId;
        }
        export type RequestBody = /**
         * Describes where and how a validation rule is applied. Used to track associations between rules and the journeys, entity schemas or portals that reference them.
         * example:
         * {
         *   "type": "journey",
         *   "source_id": "journey-xyz789"
         * }
         */
        Components.Schemas.UsedBy;
        namespace Responses {
            export type $200 = /* The Validation rule definition. */ Components.Schemas.ValidationRule;
            export interface $400 {
                /**
                 * example:
                 * Invalid request body
                 */
                message?: string;
            }
            export interface $401 {
                /**
                 * example:
                 * Unauthorized
                 */
                message?: string;
            }
            export interface $403 {
                /**
                 * example:
                 * Forbidden
                 */
                message?: string;
            }
            export interface $404 {
                /**
                 * example:
                 * Validation rule not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace CreateValidationRule {
        export type RequestBody = Components.Schemas.CreateValidationRuleRequest;
        namespace Responses {
            export type $201 = /* The Validation rule definition. */ Components.Schemas.ValidationRule;
            export interface $400 {
                /**
                 * example:
                 * Invalid request body
                 */
                message?: string;
                code?: "external_value_not_found" | "external_value_incompatible" | "environment_variable_not_found" | "environment_variable_incompatible";
            }
            export interface $401 {
                /**
                 * example:
                 * Unauthorized
                 */
                message?: string;
            }
            export interface $403 {
                /**
                 * example:
                 * Forbidden
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace DeleteValidationRule {
        namespace Parameters {
            export type RuleId = string;
        }
        export interface PathParameters {
            ruleId: Parameters.RuleId;
        }
        namespace Responses {
            export interface $204 {
            }
            export interface $401 {
                /**
                 * example:
                 * Unauthorized
                 */
                message?: string;
            }
            export interface $403 {
                /**
                 * example:
                 * Forbidden
                 */
                message?: string;
            }
            export interface $404 {
                /**
                 * example:
                 * Validation rule not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace GetValidationRuleById {
        namespace Parameters {
            export type RuleId = string;
        }
        export interface PathParameters {
            ruleId: Parameters.RuleId;
        }
        namespace Responses {
            export type $200 = /* The Validation rule definition. */ Components.Schemas.ValidationRule;
            export interface $401 {
                /**
                 * example:
                 * Unauthorized
                 */
                message?: string;
            }
            export interface $403 {
                /**
                 * example:
                 * Forbidden
                 */
                message?: string;
            }
            export interface $404 {
                /**
                 * example:
                 * Validation rule not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace GetValidationRules {
        namespace Responses {
            export type $200 = /* Response envelope for listing all validation rules within an organization. */ Components.Schemas.GetValidationRulesResponse;
            export interface $400 {
                /**
                 * example:
                 * Invalid request body
                 */
                message?: string;
            }
            export interface $401 {
                /**
                 * example:
                 * Unauthorized
                 */
                message?: string;
            }
            export interface $403 {
                /**
                 * example:
                 * Forbidden
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace RemoveUsedByReference {
        namespace Parameters {
            export type RuleId = string;
        }
        export interface PathParameters {
            ruleId: Parameters.RuleId;
        }
        export type RequestBody = /**
         * Describes where and how a validation rule is applied. Used to track associations between rules and the journeys, entity schemas or portals that reference them.
         * example:
         * {
         *   "type": "journey",
         *   "source_id": "journey-xyz789"
         * }
         */
        Components.Schemas.UsedBy;
        namespace Responses {
            export type $200 = /* The Validation rule definition. */ Components.Schemas.ValidationRule;
            export interface $400 {
                /**
                 * example:
                 * Invalid request body
                 */
                message?: string;
            }
            export interface $401 {
                /**
                 * example:
                 * Unauthorized
                 */
                message?: string;
            }
            export interface $403 {
                /**
                 * example:
                 * Forbidden
                 */
                message?: string;
            }
            export interface $404 {
                /**
                 * example:
                 * Validation rule not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
    namespace UpdateValidationRule {
        namespace Parameters {
            export type RuleId = string;
        }
        export interface PathParameters {
            ruleId: Parameters.RuleId;
        }
        export type RequestBody = Components.Schemas.UpdateValidationRuleRequest;
        namespace Responses {
            export type $200 = /* The Validation rule definition. */ Components.Schemas.ValidationRule;
            export interface $400 {
                /**
                 * example:
                 * Invalid request body
                 */
                message?: string;
                code?: "external_value_not_found" | "external_value_incompatible" | "environment_variable_not_found" | "environment_variable_incompatible";
            }
            export interface $401 {
                /**
                 * example:
                 * Unauthorized
                 */
                message?: string;
            }
            export interface $403 {
                /**
                 * example:
                 * Forbidden
                 */
                message?: string;
            }
            export interface $404 {
                /**
                 * example:
                 * Validation rule not found
                 */
                message?: string;
            }
            export interface $500 {
                /**
                 * example:
                 * Unknown API Error
                 */
                message?: string;
            }
        }
    }
}


export interface OperationMethods {
  /**
   * getValidationRules - getValidationRules
   * 
   * Returns all validation rules belonging to the authenticated user's organization.
   * 
   * Results are returned as a flat list. Use this endpoint to list available rules when configuring journeys or entity schemas.
   * 
   */
  'getValidationRules'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetValidationRules.Responses.$200>
  /**
   * createValidationRule - createValidationRule
   * 
   * Creates a new validation rule for the authenticated organization.
   */
  'createValidationRule'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.CreateValidationRule.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.CreateValidationRule.Responses.$201>
  /**
   * getValidationRuleById - getValidationRuleById
   * 
   * Retrieves a specific validation rule by its unique ID.
   */
  'getValidationRuleById'(
    parameters?: Parameters<Paths.GetValidationRuleById.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetValidationRuleById.Responses.$200>
  /**
   * updateValidationRule - updateValidationRule
   * 
   * Partially updates an existing validation rule by ID. Only the fields provided in the request body are updated.
   */
  'updateValidationRule'(
    parameters?: Parameters<Paths.UpdateValidationRule.PathParameters> | null,
    data?: Paths.UpdateValidationRule.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.UpdateValidationRule.Responses.$200>
  /**
   * deleteValidationRule - deleteValidationRule
   * 
   * Permanently deletes a validation rule by ID. Any journeys or entity attributes referencing this rule should be updated before deletion.
   */
  'deleteValidationRule'(
    parameters?: Parameters<Paths.DeleteValidationRule.PathParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DeleteValidationRule.Responses.$204>
  /**
   * addUsedByReference - addUsedByReference
   * 
   * Adds a single `used_by` reference to an existing validation rule.
   * 
   * Use this endpoint when attaching a validation rule to a journey block, entity attribute or portal registration field to track where the rule is applied.
   * 
   * Journey and entity references require the `entity:edit` permission on `journey`. Portal references
   * (`type: portal`) are managed by the Customer Portal API when a portal configuration is saved or published,
   * and accept only internal service-to-service tokens.
   * 
   */
  'addUsedByReference'(
    parameters?: Parameters<Paths.AddUsedByReference.PathParameters> | null,
    data?: Paths.AddUsedByReference.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.AddUsedByReference.Responses.$200>
  /**
   * removeUsedByReference - removeUsedByReference
   * 
   * Removes a specific `used_by` reference from an existing validation rule.
   * 
   * Use this endpoint when detaching a validation rule from a journey block, entity attribute or portal registration field.
   * 
   * Journey and entity references require the `entity:edit` permission on `journey`. Portal references
   * (`type: portal`) are managed by the Customer Portal API and accept only internal service-to-service tokens.
   * 
   */
  'removeUsedByReference'(
    parameters?: Parameters<Paths.RemoveUsedByReference.PathParameters> | null,
    data?: Paths.RemoveUsedByReference.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.RemoveUsedByReference.Responses.$200>
}

export interface PathsDictionary {
  ['/v1/validation-rules']: {
    /**
     * getValidationRules - getValidationRules
     * 
     * Returns all validation rules belonging to the authenticated user's organization.
     * 
     * Results are returned as a flat list. Use this endpoint to list available rules when configuring journeys or entity schemas.
     * 
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetValidationRules.Responses.$200>
    /**
     * createValidationRule - createValidationRule
     * 
     * Creates a new validation rule for the authenticated organization.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.CreateValidationRule.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.CreateValidationRule.Responses.$201>
  }
  ['/v1/validation-rules/{ruleId}']: {
    /**
     * getValidationRuleById - getValidationRuleById
     * 
     * Retrieves a specific validation rule by its unique ID.
     */
    'get'(
      parameters?: Parameters<Paths.GetValidationRuleById.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetValidationRuleById.Responses.$200>
    /**
     * updateValidationRule - updateValidationRule
     * 
     * Partially updates an existing validation rule by ID. Only the fields provided in the request body are updated.
     */
    'patch'(
      parameters?: Parameters<Paths.UpdateValidationRule.PathParameters> | null,
      data?: Paths.UpdateValidationRule.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.UpdateValidationRule.Responses.$200>
    /**
     * deleteValidationRule - deleteValidationRule
     * 
     * Permanently deletes a validation rule by ID. Any journeys or entity attributes referencing this rule should be updated before deletion.
     */
    'delete'(
      parameters?: Parameters<Paths.DeleteValidationRule.PathParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DeleteValidationRule.Responses.$204>
  }
  ['/v1/validation-rules/{ruleId}/used-by']: {
    /**
     * addUsedByReference - addUsedByReference
     * 
     * Adds a single `used_by` reference to an existing validation rule.
     * 
     * Use this endpoint when attaching a validation rule to a journey block, entity attribute or portal registration field to track where the rule is applied.
     * 
     * Journey and entity references require the `entity:edit` permission on `journey`. Portal references
     * (`type: portal`) are managed by the Customer Portal API when a portal configuration is saved or published,
     * and accept only internal service-to-service tokens.
     * 
     */
    'post'(
      parameters?: Parameters<Paths.AddUsedByReference.PathParameters> | null,
      data?: Paths.AddUsedByReference.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.AddUsedByReference.Responses.$200>
    /**
     * removeUsedByReference - removeUsedByReference
     * 
     * Removes a specific `used_by` reference from an existing validation rule.
     * 
     * Use this endpoint when detaching a validation rule from a journey block, entity attribute or portal registration field.
     * 
     * Journey and entity references require the `entity:edit` permission on `journey`. Portal references
     * (`type: portal`) are managed by the Customer Portal API and accept only internal service-to-service tokens.
     * 
     */
    'delete'(
      parameters?: Parameters<Paths.RemoveUsedByReference.PathParameters> | null,
      data?: Paths.RemoveUsedByReference.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.RemoveUsedByReference.Responses.$200>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type AppliesWhen = Components.Schemas.AppliesWhen;
export type ComparisonRuleType = Components.Schemas.ComparisonRuleType;
export type Condition = Components.Schemas.Condition;
export type ConditionValue = Components.Schemas.ConditionValue;
export type ContextRequirement = Components.Schemas.ContextRequirement;
export type ContextValue = Components.Schemas.ContextValue;
export type CreateValidationRuleRequest = Components.Schemas.CreateValidationRuleRequest;
export type CriteriaValue = Components.Schemas.CriteriaValue;
export type DocumentCheck = Components.Schemas.DocumentCheck;
export type DocumentCondition = Components.Schemas.DocumentCondition;
export type DocumentConditionValue = Components.Schemas.DocumentConditionValue;
export type DocumentOperator = Components.Schemas.DocumentOperator;
export type DocumentRuleType = Components.Schemas.DocumentRuleType;
export type EnvironmentValue = Components.Schemas.EnvironmentValue;
export type ExternalValue = Components.Schemas.ExternalValue;
export type FileTypesValue = Components.Schemas.FileTypesValue;
export type FormatId = Components.Schemas.FormatId;
export type GetValidationRulesResponse = Components.Schemas.GetValidationRulesResponse;
export type NoValue = Components.Schemas.NoValue;
export type NumericCondition = Components.Schemas.NumericCondition;
export type NumericFactCondition = Components.Schemas.NumericFactCondition;
export type NumericNestedCondition = Components.Schemas.NumericNestedCondition;
export type NumericRuleType = Components.Schemas.NumericRuleType;
export type Operator = Components.Schemas.Operator;
export type ParameterValue = Components.Schemas.ParameterValue;
export type PatternCondition = Components.Schemas.PatternCondition;
export type PatternFactCondition = Components.Schemas.PatternFactCondition;
export type PatternNestedCondition = Components.Schemas.PatternNestedCondition;
export type PatternRuleType = Components.Schemas.PatternRuleType;
export type RangeValue = Components.Schemas.RangeValue;
export type RegexCondition = Components.Schemas.RegexCondition;
export type RegexFactCondition = Components.Schemas.RegexFactCondition;
export type RegexNestedCondition = Components.Schemas.RegexNestedCondition;
export type RegexRuleType = Components.Schemas.RegexRuleType;
export type RelativeDateValue = Components.Schemas.RelativeDateValue;
export type ScalarValue = Components.Schemas.ScalarValue;
export type StaticValue = Components.Schemas.StaticValue;
export type UpdateValidationRuleRequest = Components.Schemas.UpdateValidationRuleRequest;
export type UsedBy = Components.Schemas.UsedBy;
export type ValidationRule = Components.Schemas.ValidationRule;
export type ValidationRuleBase = Components.Schemas.ValidationRuleBase;
export type ValueAdjustment = Components.Schemas.ValueAdjustment;
export type ValueReference = Components.Schemas.ValueReference;
