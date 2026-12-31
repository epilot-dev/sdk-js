/* Auto-copied from journey-session-client */
import type {
  OpenAPIClient,
  Parameters,
  UnknownParamsObject,
  OperationResponse,
  AxiosRequestConfig,
} from 'openapi-client-axios';

export declare namespace Components {
    export interface HeaderParameters {
        SessionSecret?: Parameters.SessionSecret;
        AiAgentId?: Parameters.AiAgentId;
        ConversationId?: Parameters.ConversationId;
        HandoffLease?: Parameters.HandoffLease;
    }
    namespace Parameters {
        export type AiAgentId = string;
        export type BlockId = string;
        export type ConversationId = string;
        export type HandoffLease = string;
        export type Include = "questions";
        export type OptionsInstance = number;
        export type OptionsSearch = string;
        export type RecordsPage = number;
        export type RecordsSearch = string;
        export type SessionId = string; // uuid
        export type SessionRevisionId = string; // uuid
        export type SessionSecret = string;
    }
    export interface PathParameters {
        SessionId?: Parameters.SessionId /* uuid */;
        SessionRevisionId?: Parameters.SessionRevisionId /* uuid */;
        BlockId?: Parameters.BlockId;
    }
    export interface QueryParameters {
        RecordsPage?: Parameters.RecordsPage;
        RecordsSearch?: Parameters.RecordsSearch;
        OptionsSearch?: Parameters.OptionsSearch;
        OptionsInstance?: Parameters.OptionsInstance;
        Include?: Parameters.Include;
    }
    namespace Responses {
        export type BadRequest = Schemas.Error;
        export type ContextNotAccepted = Schemas.ContextError;
        export type DecisionNotAccepted = Schemas.Error | Schemas.JourneyNotSupported;
        export type DocumentUnavailable = Schemas.Error;
        export type Forbidden = Schemas.Error;
        export type HandedOffOrFinished = Schemas.Error;
        export type HandoffGone = Schemas.Error;
        export type HandoverRefused = Schemas.Error;
        export type IdentityRequired = Schemas.Error;
        export type InternalError = Schemas.Error;
        export type JourneyInactive = Schemas.Error;
        export type JourneyNotSupported = Schemas.JourneyNotSupported;
        export type JourneyVersionGone = Schemas.Error;
        export type NotAJourneyTask = Schemas.Error;
        export type NotFound = Schemas.Error;
        export type NotFoundOrContextEntityNotFound = Schemas.Error;
        export type OptionsUnavailable = Schemas.Error;
        export type ProgressNotResumable = Schemas.Error;
        export type RecordsUnavailable = Schemas.Error;
        export type ReviewConflict = Schemas.Error;
        export type ReviewForbidden = Schemas.Error;
        export type ReviewNotAccepted = Schemas.Error;
        export type RevisionTooLarge = Schemas.Error;
        export type SessionChanged = Schemas.Error;
        export type SessionChangedOrHandedOff = Schemas.Error;
        export type SessionChangedOrJourneyInactive = Schemas.Error;
        export type SessionOrRevisionTooLarge = Schemas.Error;
        export type SessionSchemaTooNew = Schemas.Error;
        export type SessionTooLarge = Schemas.Error;
        export type SubmissionNotCopied = Schemas.Error;
        export type TaskNotFound = Schemas.Error;
        export interface Unauthorized {
            message?: string;
        }
        export type UpstreamFailed = Schemas.Error;
        export type UpstreamTimeout = Schemas.Error;
    }
    namespace Schemas {
        export interface AnswerChange {
            block_id: string;
            /**
             * The step the block was answered on, where the session recorded it. In a history, it is else the step the journey has the block on, where its version still exists.
             */
            step_id?: string;
            /**
             * The answer before, or null where there was none.
             */
            before: any;
            /**
             * The answer now, or null where it was removed.
             */
            after: any;
        }
        /**
         * The entity the Journey Session is attached to, the one the journey's `sessionAttachment` context parameter loads. Absent, the session belongs to its customer.
         */
        export interface AttachedEntity {
            entity_id: string;
            schema: string;
        }
        export interface Block {
            id: string;
            name: string;
            /**
             * The block's name as a visitor sees it: the display name the journey sets, else its name.
             */
            displayName: string;
            type: string;
            required: boolean;
            /**
             * The block's settings as the journey configures them, in the journey's own keys.
             */
            settings?: {
                [name: string]: any;
            };
            /**
             * What the block takes as an answer, as JSON Schema: the value its form in the Journey App keeps, by the names it keeps it under, narrowed to the fields and options this journey sets, with the fields the form requires. A contact form takes `{ "firstName": "Val", "telephone": "0301234567" }`, for example. It names what a caller sends and leaves out what the Journey Engine fills in itself. An answer that does not fit, such as a key the block does not keep or an option a field does not offer, is refused as invalid with a message saying what the block takes. Not set for a block that takes no answer.
             */
            answer?: {
                [name: string]: any;
            };
            value?: any;
            warnings?: string[];
            /**
             * The products a product block offers, each with the price it is offered at.
             */
            offers?: /* A product a block offers, with the price it is offered at. */ Offer[];
            /**
             * The product the customer has now, which a product recommendations block recommends its offers against, described as an offer. It is only shown: answer with one of the offers.
             */
            currentOffer?: {
                /**
                 * The product to answer the block with.
                 */
                productId: string;
                /**
                 * The price to answer the block with.
                 */
                priceId: string;
                name: string;
                description?: string;
                currency: string;
                /**
                 * How the journey shows the price.
                 */
                priceDisplay: "price" | "starting_price" | "on_request" | "estimated";
                /**
                 * What one piece costs, a charge per billing period.
                 */
                charges: Charge[];
                /**
                 * For a price that depends on conditions, the reference of its resolution, as the Pricing API gives it. Where several variants of a price apply, each is its own offer; the answer names the one it means.
                 */
                catalogReference?: {
                    [name: string]: any;
                };
            };
            /**
             * The promo codes the block's promo code field shows: those redeemed for a coupon of its products, also where they were entered in another block. Set where the block shows the field. Enter codes by answering the block with `{ "promoCodes": ["CODE"] }`; a code the field showed that the answer no longer lists is let go of.
             */
            promoCodes?: string[];
            /**
             * Set where the address a product block prices its products for has several grid operators, so the block asks for the street, as its form does. Answer the block with `{ "products", "street": { "streetName", "houseNumber" } }`.
             */
            asksForStreet?: {
                zipCode: string;
                city: string;
            };
            /**
             * The checkboxes of a consents block, in the order the journey shows them. Answer the block by topic, one entry for each topic of a ticked checkbox with the text shown, `{ "GTC": { "agreed": true, "text": "<text shown>" } }`, and leave a topic out to untick it.
             */
            consents?: Consent[];
            /**
             * The first page of the records a Cards block lets the visitor choose from. A record is chosen by answering the block with its id and schema. Further pages and searches are read from the block's records.
             */
            records?: CardRecord[];
            /**
             * Whether the Cards block has more records than its first page.
             */
            hasMoreRecords?: boolean;
            /**
             * The records the Cards block's answer chooses, also those its first page does not list.
             */
            selectedRecords?: CardRecord[];
            /**
             * Whether the Cards block's records can be searched when they are read.
             */
            canSearchRecords?: boolean;
            /**
             * Set when the records of a Cards block could not be fetched, to tell that from a block with no records. Reading the Journey Session again fetches them again.
             */
            recordsUnavailable?: boolean;
            /**
             * The meters a meter reading block takes readings for, where it takes them from the customer's records.
             */
            meters?: Meter[];
            /**
             * The entities an entity finder offers, as the customer's portal found them: each with its `_id`, its `_schema` and the attributes the finder searches with. Answer with the `id` of the entity chosen, or a list of them where the finder lets the customer choose several. An entity the search did not find is refused as invalid.
             */
            entities?: {
                [name: string]: any;
            }[];
            /**
             * The options a choice block, or an entity attribute block for a choice attribute, offers, as logics leave them. For a block that searches its options in a connector, their first page; further pages and searches are read from the block's options.
             */
            options?: ChoiceOption[];
            /**
             * Whether a choice block that searches its options has more than their first page.
             */
            hasMoreOptions?: boolean;
            /**
             * Whether the block's options are searched when they are read: a choice block that searches its options in a connector, or a previous provider block, whose options are the providers a search for their name suggests.
             */
            canSearchOptions?: boolean;
            /**
             * The options a choice block that searches its options holds, with their labels, also those its first page does not list.
             */
            selectedOptions?: ChoiceOption[];
            /**
             * The devices an input calculator offers, in order, the other device last where it offers one. Answer the calculator with its rows, `{ "devices": [{ "name", "quantity", "unitaryConsumption", "otherName" }] }`, quantity and demand as text as a visitor types them; the Journey Engine works out each row's consumption and the total.
             */
            devices?: CalculatorDevice[];
            /**
             * Set on a block only a screen can answer, such as a signature or the PV rooftop planner. An answer to it is refused with needs_screen: hand the Journey Session over to the Journey App instead (handOffJourneySession).
             */
            needsScreen?: boolean;
            /**
             * Set on a login block whose customer is signed in, where the Journey App shows a welcome instead of the login form. The block asks nothing; the step it is on is still the journey's own, with its texts and other blocks, and moves on with a continue command.
             */
            signedIn?: boolean;
            /**
             * Set where a PDF generator offers a document, which is read from the block's document. It has the text of the block's link where the block sets one.
             */
            document?: {
                linkText?: string;
            };
            attribute?: /* The attribute an entity attribute block shows, of the entity it is set up for: the contract an entity finder chose, the entity the session is opened for, or the customer's contact. The block's value holds the attribute's value on the entity (`oldValue`), its new value (`newValue`), the entity's ID (`entityId`) and schema (`slug`). Answer with the new value as `{ "newValue": ... }`, in the shape the block holds it: a choice attribute takes one of the block's `options`, a number the number as the customer types it, as text (`"92,50"`), a date ISO 8601 text (`"2027-01-15"`, or a moment where the journey asks for a time), and an address the entity's address entry (`[{ "country": "DE", "postal_code": "50667", "city": "Köln", "street": "Musterstraße", "street_number": "12" }]`). A new value the journey's form could not give is refused as invalid; one the form does not let the customer continue with, such as a number out of range, holds them on the step. The entity itself is not changed: the journey's automation updates it after submission, as it does for the web. */ EntityAttribute;
            /**
             * Set on a summary block: what it summarises, one section per step the customer went through or that data filled in, unless the summary hides it, each with a row per answered block, in the order the journey shows them. An answer the journey shows as nothing is left out, as it is on the web: a login without an outcome, cards without a chosen card, an empty text. A section whose rows are all left out stays.
             */
            summary?: SummarySection[];
            /**
             * Set where a reviewer flagged the block's answer, in a session opened for correction or review, with the reviewer's comment.
             */
            flag?: {
                comment: string;
            };
            /**
             * The instances of a repeatable group, in order, each with the blocks the customer sees in it. The group is answered with the list of its instances, not each block on its own.
             */
            instances?: Instance[];
        }
        export interface CalculatorDevice {
            /**
             * What a row is answered with to hold the device.
             */
            name: string;
            /**
             * Whether the device's factor fixes the demand per piece, so the demand a row gives is replaced.
             */
            hasFixedDemand: boolean;
            /**
             * Set on the other device, whose rows also need the device's name as `otherName`.
             */
            isOther?: boolean;
        }
        export interface CardRecord {
            id: string;
            schema: string;
            /**
             * The card's title, where the block titles its cards with a template: rendered with this record and the answers where the journey renders templates (journey-templating), the template as configured where it does not. A block that titles its cards by attributes gives none; its title reads the attributes in values.
             */
            title?: string;
            /**
             * The values of the attributes the block is set up to show, by attribute.
             */
            values: {
                [name: string]: any;
            };
            /**
             * The rows of the table the card shows under its fields, where the block is set up to show related records, such as the meters of a contract. Each row holds the values of the table's columns, by attribute.
             */
            tableRows?: {
                [name: string]: any;
            }[];
        }
        export interface CardRecordsPage {
            records: CardRecord[];
            /**
             * Whether a further page has more records.
             */
            has_more_records: boolean;
            /**
             * Why nothing is listed, if so: the block is not known (`unknown_block`), lists no records on the step the Journey Session is on (`no_records_to_list`), or waits for data that could not be fetched (`requests_pending`).
             */
            issues: Issue[];
        }
        export interface Charge {
            charged: "once" | "weekly" | "monthly" | "every_quarter" | "every_6_months" | "yearly";
            total: number;
            beforeTax: number;
            tax: number;
        }
        export interface ChoiceOption {
            /**
             * What the block is answered with to choose the option.
             */
            value: string;
            label: string;
        }
        export interface ChoiceOptionsPage {
            options: ChoiceOption[];
            /**
             * Whether a further page has more options.
             */
            has_more_options: boolean;
            /**
             * Why nothing is listed, if so: the block is not known (`unknown_block`), or it searches no options on the step the Journey Session is on, or in the instance named for a block in a repeatable group (`no_options_to_list`).
             */
            issues: Issue[];
        }
        export interface Command {
            type: "answer" | "continue" | "back" | "submit";
            /**
             * The answers by block ID, required for an answer command. Each answer takes the shape its block's `answer` in the view describes; a block without one takes no answer. The Journey Engine checks every answer against the journey's rules as well. A block on another step can be answered too: the engine completes and checks that answer once the visitor is on its step.
             */
            answers?: {
                [name: string]: any;
            };
            /**
             * The visit the journey statistics know the caller by. Sent with a submit that hands the Journey Session over for review, the submission is counted for this visit once it is approved and sent.
             */
            analytics_session_id?: string; // uuid
            /**
             * The `save_count` of the Journey Session as the caller last saw it. Where the session was saved since, the command is refused with session_changed and does nothing. Left out, the command is carried out on the session however often it was saved since.
             */
            last_seen_save_count?: number;
        }
        export interface Consent {
            /**
             * The topics a tick agrees to.
             */
            topics: string[];
            /**
             * The checkbox's text as configured, rich text whose variables a surface renders before it shows the text and hands it back.
             */
            text: string;
            /**
             * Whether the checkbox must be ticked to go on.
             */
            required: boolean;
            /**
             * Whether the checkbox is ticked.
             */
            isAgreed: boolean;
        }
        export interface ContextError {
            error: "not_a_context_parameter" | "context_parameter_missing";
            context_parameters: string[];
        }
        export interface DecisionToTake {
            decision: "approved" | "changes_requested";
        }
        /**
         * The attribute an entity attribute block shows, of the entity it is set up for: the contract an entity finder chose, the entity the session is opened for, or the customer's contact. The block's value holds the attribute's value on the entity (`oldValue`), its new value (`newValue`), the entity's ID (`entityId`) and schema (`slug`). Answer with the new value as `{ "newValue": ... }`, in the shape the block holds it: a choice attribute takes one of the block's `options`, a number the number as the customer types it, as text (`"92,50"`), a date ISO 8601 text (`"2027-01-15"`, or a moment where the journey asks for a time), and an address the entity's address entry (`[{ "country": "DE", "postal_code": "50667", "city": "Köln", "street": "Musterstraße", "street_number": "12" }]`). A new value the journey's form could not give is refused as invalid; one the form does not let the customer continue with, such as a number out of range, holds them on the step. The entity itself is not changed: the journey's automation updates it after submission, as it does for the web.
         */
        export interface EntityAttribute {
            name: string;
            /**
             * The label the journey shows the attribute with.
             */
            label: string;
            /**
             * The attribute's type, such as string, boolean, select, multiselect, number, date, datetime or address.
             */
            type: string;
            /**
             * Whether the customer may give the attribute a new value. A block that only shows its attribute, or whose attribute the journey offers no editor for, is refused as read_only, one without an entity yet as invalid.
             */
            editable: boolean;
        }
        export interface Error {
            error: string;
        }
        export interface FlagsToSet {
            /**
             * The flags, at most 50 (`too_many_flags`).
             */
            flags: {
                block_id: string;
                step_id: string;
                /**
                 * The reviewer's annotation, which may be empty.
                 */
                comment: string;
            }[];
        }
        /**
         * A handoff of the Journey Session to a browser, while it lasts: until its link expires where nobody opened it, or until its lease ends where a browser did.
         */
        export interface Handoff {
            /**
             * Whether a browser opened the handoff link and holds the session now.
             */
            opened: boolean;
            expires_at: string; // date-time
        }
        export interface HandoffLink {
            /**
             * The link that opens the Journey Session in the Journey App. Its token is in the fragment, so it reaches no server log. Hand it to the visitor as it is, and do not log it.
             */
            url: string; // uri
            /**
             * Until when the link can be opened.
             */
            expires_at: string; // date-time
        }
        export interface HandoffToOpen {
            /**
             * The token from the fragment of the handoff link (`ep_handoff`).
             */
            token: string;
        }
        export interface Health {
            status: "ok";
        }
        export interface Instance {
            blocks: Block[];
        }
        export interface Issue {
            code: string;
            blockId?: string;
            /**
             * The fields that are missing or not accepted, for a contact, personal information, an account, an address or a typed-in meter reading.
             */
            fields?: {
                /**
                 * The field, by its name in the answer.
                 */
                field: string;
                status: "missing" | "invalid";
                message?: string;
            }[];
            /**
             * The step of the block the issue is about.
             */
            stepId?: string;
            message?: string;
            /**
             * For a block in a repeatable group, the instance the issue is about, by its position from 0.
             */
            instance?: number;
            /**
             * The context parameters the journey requires and was opened without.
             */
            parameters?: string[];
        }
        export interface JourneyNotSupported {
            error: string;
            issues: Issue[];
            /**
             * Why the journey cannot be run at all, where it is not about single blocks: it could not be loaded (journey-not-loadable) or it only launches other journeys (journey-is-launcher).
             */
            reason?: string;
        }
        export interface JourneySession {
            id: string; // uuid
            journey_id: string;
            revision_id?: string;
            /**
             * Where the Journey Session stands. It is finished once it has submitted and reached a step that leads nowhere.
             */
            status: "open" | "finished" | "expired" | "discarded";
            /**
             * How often the Journey Session was saved, by anyone, whether or not its answers changed.
             */
            save_count: number;
            started_at: string; // date-time
            changed_at: string; // date-time
            finished_at?: string; // date-time
            /**
             * When the answers of the Journey Session are deleted, unless it changes before: at the latest seven days after its last submission was created, once it is finished and all it submitted is known to be created. While one of its submissions has failed, they are kept whatever this says.
             */
            expires_at: string; // date-time
            /**
             * The submissions the Journey Session has sent, one for each step that submits.
             */
            submissions: Submission[];
            handoff?: /* A handoff of the Journey Session to a browser, while it lasts: until its link expires where nobody opened it, or until its lease ends where a browser did. */ Handoff;
            attached_entity?: /* The entity the Journey Session is attached to, the one the journey's `sessionAttachment` context parameter loads. Absent, the session belongs to its customer. */ AttachedEntity;
            flow?: /* The flow the Journey Session runs in, for a session opened for a task. */ SessionFlow;
            latest_revision?: /* The latest session revision of the Journey Session. While it waits for its review or for corrections, the answers are kept whatever `expires_at` says. */ RevisionSummary;
        }
        export interface JourneySessionDocument {
            /**
             * Where the document can be seen, for a while, as the Journey App opens it.
             */
            preview_url?: string;
            /**
             * Why there is no document, if so: the block is not known (`unknown_block`), or makes no document on the step the Journey Session is on (`no_document_to_generate`).
             */
            issues: Issue[];
        }
        export interface JourneySessionList {
            results: JourneySession[];
        }
        export interface JourneySessionProgress {
            session: JourneySession;
            /**
             * The Journey Session's progress as the Journey Engine saves it: its answers, its path and what it submitted.
             */
            progress: {
                [name: string]: any;
            };
            review?: /* What a handoff a flow's task gave was opened for: the mode, the flags to show, as the Journey Engine takes them on resume, and the session revision under review or to correct. */ OpenedReview;
        }
        export interface JourneySessionState {
            session: JourneySession;
            view: View;
            issues: Issue[];
            /**
             * Set where the request asks for them with `include=questions`. After a command they are those of the Journey Session as it was saved. While nobody has signed in on a journey with a login, everything after the login is not decided yet and lacks what only a customer may see. They are missing after a command where they could not be worked out, which does not undo the command: read the Journey Session to get them.
             */
            questions?: {
                /**
                 * Whether nothing holds a submission up. Submitting checks everything again. Optional questions may still be unanswered.
                 */
                isComplete: boolean;
                /**
                 * Every question of the journey, answered or not, in the order the customer is asked. Steps the journey does not take are left out.
                 */
                questions: /* A block of the journey that takes an answer, with how its answer stands. */ Question[];
                /**
                 * What else holds a submission up, or why the journey was not checked.
                 */
                issues: Issue[];
            };
        }
        export interface KeptJourneySession {
            session: JourneySession;
        }
        export interface Meter {
            id: string;
            meterNumber: string;
            counters: MeterCounter[];
        }
        export interface MeterCounter {
            id: string;
            obisNumber?: string;
            direction: "feed-in" | "feed-out";
            tariffType?: string;
            unit?: string;
            /**
             * What was last read. A new reading may not be lower.
             */
            lastReading?: {
                value: number;
                readAt?: string; // date-time
            };
            /**
             * The highest reading that is accepted.
             */
            highestReading?: number;
        }
        /**
         * A product a block offers, with the price it is offered at.
         */
        export interface Offer {
            /**
             * The product to answer the block with.
             */
            productId: string;
            /**
             * The price to answer the block with.
             */
            priceId: string;
            name: string;
            description?: string;
            currency: string;
            /**
             * How the journey shows the price.
             */
            priceDisplay: "price" | "starting_price" | "on_request" | "estimated";
            /**
             * What one piece costs, a charge per billing period.
             */
            charges: Charge[];
            /**
             * For a price that depends on conditions, the reference of its resolution, as the Pricing API gives it. Where several variants of a price apply, each is its own offer; the answer names the one it means.
             */
            catalogReference?: {
                [name: string]: any;
            };
        }
        export interface OpenedHandoff {
            session: JourneySession;
            /**
             * The Journey Session's progress as the Journey Engine saves it: its answers, its path and what it submitted.
             */
            progress: {
                [name: string]: any;
            };
            review?: /* What a handoff a flow's task gave was opened for: the mode, the flags to show, as the Journey Engine takes them on resume, and the session revision under review or to correct. */ OpenedReview;
            /**
             * Shown once. Present it as x-journey-session-secret while the handoff lasts.
             */
            lease: string;
        }
        /**
         * What a handoff a flow's task gave was opened for: the mode, the flags to show, as the Journey Engine takes them on resume, and the session revision under review or to correct.
         */
        export interface OpenedReview {
            mode: "fill" | "review";
            /**
             * Whether the customer reviews a session revision they handed over themselves, which they may neither flag nor decide on (`own_handover`) and whose flags they do not see. Always false to fill in.
             */
            own_handover: boolean;
            flags: {
                blockId: string;
                stepId: string;
                comment: string;
            }[];
            /**
             * What whoever sent the session back in 360 says about it.
             */
            message?: string;
            session_revision_id?: string; // uuid
        }
        export interface ProgressToSave {
            /**
             * The journey the session runs on.
             */
            journey_id: string;
            /**
             * The Journey Session's progress as the Journey Engine saves it: its answers, its path and what it submitted.
             */
            progress: {
                [name: string]: any;
            };
            /**
             * The `save_count` of the Journey Session as the caller last saw it. Where the session was saved since, the progress is refused with session_changed. 0 expects no session under the ID yet. Left out, the progress replaces the session however often it was saved since.
             */
            last_seen_save_count?: number;
            /**
             * The ID of the single-use link the journey was opened from, as the link's token names it. The session keeps it from the first save that names it, and its submission names it, so that the link submits once. A save without it keeps the one the session has, and one that names another is refused with opened_from_another_link.
             */
            nonce?: string;
        }
        /**
         * A block of the journey that takes an answer, with how its answer stands.
         */
        export interface Question {
            /**
             * The step the block is on.
             */
            stepId: string;
            /**
             * For a block in a repeatable group, the ID of the group, which is answered with the list of its instances, not each block on its own.
             */
            groupId?: string;
            /**
             * For a block in a repeatable group, the instance the question is about, by its position from 0.
             */
            instance?: number;
            /**
             * How the answer stands: not given (`missing`), not accepted (`invalid`), given and accepted (`valid`), or not known yet whether the journey asks for it (`not_decided`), which the answers in `dependsOn` decide.
             */
            status: "missing" | "invalid" | "not_decided" | "valid";
            /**
             * Why the answer is not accepted, where it is known.
             */
            message?: string;
            /**
             * The fields that are missing or not accepted, for a contact, personal information, an account, an address or a typed-in meter reading.
             */
            fields?: {
                /**
                 * The field, by its name in the answer.
                 */
                field: string;
                status: "missing" | "invalid";
                message?: string;
            }[];
            /**
             * The blocks whose missing answers decide whether the journey asks the question.
             */
            dependsOn?: string[];
            /**
             * The block that asks, described as in the view. It is also `required` where only one of its fields is, so a question that is not required may stay unanswered. A question that is not decided yet lacks what the journey fetches once it is, such as options from a file.
             */
            block: {
                id: string;
                name: string;
                /**
                 * The block's name as a visitor sees it: the display name the journey sets, else its name.
                 */
                displayName: string;
                type: string;
                required: boolean;
                /**
                 * The block's settings as the journey configures them, in the journey's own keys.
                 */
                settings?: {
                    [name: string]: any;
                };
                /**
                 * What the block takes as an answer, as JSON Schema: the value its form in the Journey App keeps, by the names it keeps it under, narrowed to the fields and options this journey sets, with the fields the form requires. A contact form takes `{ "firstName": "Val", "telephone": "0301234567" }`, for example. It names what a caller sends and leaves out what the Journey Engine fills in itself. An answer that does not fit, such as a key the block does not keep or an option a field does not offer, is refused as invalid with a message saying what the block takes. Not set for a block that takes no answer.
                 */
                answer?: {
                    [name: string]: any;
                };
                value?: any;
                warnings?: string[];
                /**
                 * The products a product block offers, each with the price it is offered at.
                 */
                offers?: /* A product a block offers, with the price it is offered at. */ Offer[];
                /**
                 * The product the customer has now, which a product recommendations block recommends its offers against, described as an offer. It is only shown: answer with one of the offers.
                 */
                currentOffer?: {
                    /**
                     * The product to answer the block with.
                     */
                    productId: string;
                    /**
                     * The price to answer the block with.
                     */
                    priceId: string;
                    name: string;
                    description?: string;
                    currency: string;
                    /**
                     * How the journey shows the price.
                     */
                    priceDisplay: "price" | "starting_price" | "on_request" | "estimated";
                    /**
                     * What one piece costs, a charge per billing period.
                     */
                    charges: Charge[];
                    /**
                     * For a price that depends on conditions, the reference of its resolution, as the Pricing API gives it. Where several variants of a price apply, each is its own offer; the answer names the one it means.
                     */
                    catalogReference?: {
                        [name: string]: any;
                    };
                };
                /**
                 * The promo codes the block's promo code field shows: those redeemed for a coupon of its products, also where they were entered in another block. Set where the block shows the field. Enter codes by answering the block with `{ "promoCodes": ["CODE"] }`; a code the field showed that the answer no longer lists is let go of.
                 */
                promoCodes?: string[];
                /**
                 * Set where the address a product block prices its products for has several grid operators, so the block asks for the street, as its form does. Answer the block with `{ "products", "street": { "streetName", "houseNumber" } }`.
                 */
                asksForStreet?: {
                    zipCode: string;
                    city: string;
                };
                /**
                 * The checkboxes of a consents block, in the order the journey shows them. Answer the block by topic, one entry for each topic of a ticked checkbox with the text shown, `{ "GTC": { "agreed": true, "text": "<text shown>" } }`, and leave a topic out to untick it.
                 */
                consents?: Consent[];
                /**
                 * The first page of the records a Cards block lets the visitor choose from. A record is chosen by answering the block with its id and schema. Further pages and searches are read from the block's records.
                 */
                records?: CardRecord[];
                /**
                 * Whether the Cards block has more records than its first page.
                 */
                hasMoreRecords?: boolean;
                /**
                 * The records the Cards block's answer chooses, also those its first page does not list.
                 */
                selectedRecords?: CardRecord[];
                /**
                 * Whether the Cards block's records can be searched when they are read.
                 */
                canSearchRecords?: boolean;
                /**
                 * Set when the records of a Cards block could not be fetched, to tell that from a block with no records. Reading the Journey Session again fetches them again.
                 */
                recordsUnavailable?: boolean;
                /**
                 * The meters a meter reading block takes readings for, where it takes them from the customer's records.
                 */
                meters?: Meter[];
                /**
                 * The entities an entity finder offers, as the customer's portal found them: each with its `_id`, its `_schema` and the attributes the finder searches with. Answer with the `id` of the entity chosen, or a list of them where the finder lets the customer choose several. An entity the search did not find is refused as invalid.
                 */
                entities?: {
                    [name: string]: any;
                }[];
                /**
                 * The options a choice block, or an entity attribute block for a choice attribute, offers, as logics leave them. For a block that searches its options in a connector, their first page; further pages and searches are read from the block's options.
                 */
                options?: ChoiceOption[];
                /**
                 * Whether a choice block that searches its options has more than their first page.
                 */
                hasMoreOptions?: boolean;
                /**
                 * Whether the block's options are searched when they are read: a choice block that searches its options in a connector, or a previous provider block, whose options are the providers a search for their name suggests.
                 */
                canSearchOptions?: boolean;
                /**
                 * The options a choice block that searches its options holds, with their labels, also those its first page does not list.
                 */
                selectedOptions?: ChoiceOption[];
                /**
                 * The devices an input calculator offers, in order, the other device last where it offers one. Answer the calculator with its rows, `{ "devices": [{ "name", "quantity", "unitaryConsumption", "otherName" }] }`, quantity and demand as text as a visitor types them; the Journey Engine works out each row's consumption and the total.
                 */
                devices?: CalculatorDevice[];
                /**
                 * Set on a block only a screen can answer, such as a signature or the PV rooftop planner. An answer to it is refused with needs_screen: hand the Journey Session over to the Journey App instead (handOffJourneySession).
                 */
                needsScreen?: boolean;
                /**
                 * Set on a login block whose customer is signed in, where the Journey App shows a welcome instead of the login form. The block asks nothing; the step it is on is still the journey's own, with its texts and other blocks, and moves on with a continue command.
                 */
                signedIn?: boolean;
                /**
                 * Set where a PDF generator offers a document, which is read from the block's document. It has the text of the block's link where the block sets one.
                 */
                document?: {
                    linkText?: string;
                };
                attribute?: /* The attribute an entity attribute block shows, of the entity it is set up for: the contract an entity finder chose, the entity the session is opened for, or the customer's contact. The block's value holds the attribute's value on the entity (`oldValue`), its new value (`newValue`), the entity's ID (`entityId`) and schema (`slug`). Answer with the new value as `{ "newValue": ... }`, in the shape the block holds it: a choice attribute takes one of the block's `options`, a number the number as the customer types it, as text (`"92,50"`), a date ISO 8601 text (`"2027-01-15"`, or a moment where the journey asks for a time), and an address the entity's address entry (`[{ "country": "DE", "postal_code": "50667", "city": "Köln", "street": "Musterstraße", "street_number": "12" }]`). A new value the journey's form could not give is refused as invalid; one the form does not let the customer continue with, such as a number out of range, holds them on the step. The entity itself is not changed: the journey's automation updates it after submission, as it does for the web. */ EntityAttribute;
                /**
                 * Set on a summary block: what it summarises, one section per step the customer went through or that data filled in, unless the summary hides it, each with a row per answered block, in the order the journey shows them. An answer the journey shows as nothing is left out, as it is on the web: a login without an outcome, cards without a chosen card, an empty text. A section whose rows are all left out stays.
                 */
                summary?: SummarySection[];
                /**
                 * Set where a reviewer flagged the block's answer, in a session opened for correction or review, with the reviewer's comment.
                 */
                flag?: {
                    comment: string;
                };
                /**
                 * The instances of a repeatable group, in order, each with the blocks the customer sees in it. The group is answered with the list of its instances, not each block on its own.
                 */
                instances?: Instance[];
            };
        }
        /**
         * The questions of the whole journey, also those of steps the customer has not reached.
         */
        export interface Questions {
            /**
             * Whether nothing holds a submission up. Submitting checks everything again. Optional questions may still be unanswered.
             */
            isComplete: boolean;
            /**
             * Every question of the journey, answered or not, in the order the customer is asked. Steps the journey does not take are left out.
             */
            questions: /* A block of the journey that takes an answer, with how its answer stands. */ Question[];
            /**
             * What else holds a submission up, or why the journey was not checked.
             */
            issues: Issue[];
        }
        export type ReviewDecision = "pending" | "changes_requested" | "approved";
        export interface ReviewedRevision {
            revision: /* A Journey Session as it stood when it was handed over for review, which never changes but for its review. */ SessionRevision;
        }
        export interface ReviewedStep {
            step: {
                id: string;
                name: string;
                /**
                 * The step's name as a visitor sees it: the display name the journey sets, else its name.
                 */
                displayName: string;
                /**
                 * The step's title as a visitor sees it: its title, else its name, with templates rendered where the journey templates.
                 */
                title?: string;
                /**
                 * The step's subtitle as a visitor sees it, where the step shows one.
                 */
                subtitle?: string;
            };
            /**
             * The blocks the customer saw on the step.
             */
            blocks: Block[];
        }
        export interface RevisionFlag {
            block_id: string;
            step_id: string;
            comment: string;
            /**
             * Who set the flag: a reviewer, or `system` where the answer no longer fitted when the approved session revision was submitted.
             */
            by: string;
            at: string; // date-time
        }
        /**
         * The latest session revision of the Journey Session. While it waits for its review or for corrections, the answers are kept whatever `expires_at` says.
         */
        export interface RevisionSummary {
            session_revision_id: string; // uuid
            decision: ReviewDecision;
            /**
             * How many flags the session revision was decided with, and 0 while it waits for its review.
             */
            flag_count: number;
        }
        /**
         * The flow the Journey Session runs in, for a session opened for a task.
         */
        export interface SessionFlow {
            execution_id: string;
            journey_id: string;
            /**
             * The task the session was opened for last.
             */
            task_id: string;
        }
        /**
         * A Journey Session as it stood when it was handed over for review, which never changes but for its review.
         */
        export interface SessionRevision {
            session_revision_id: string; // uuid
            session_id: string; // uuid
            created_at: string; // date-time
            created_by: string;
            /**
             * The step the session was handed over from.
             */
            step_id: string;
            decision: ReviewDecision;
            decided_at?: string; // date-time
            decided_by?: string;
            /**
             * The flags the session revision was decided with. Before the decision they are a draft that only the reviewer who holds the lease sees, and empty for everyone else.
             */
            flags: RevisionFlag[];
        }
        /**
         * A Journey Session as it stood when it was handed over for review, which never changes but for its review.
         */
        export interface SessionRevisionDetail {
            session_revision_id: string; // uuid
            session_id: string; // uuid
            created_at: string; // date-time
            created_by: string;
            /**
             * The step the session was handed over from.
             */
            step_id: string;
            decision: ReviewDecision;
            decided_at?: string; // date-time
            decided_by?: string;
            /**
             * The flags the session revision was decided with. Before the decision they are a draft that only the reviewer who holds the lease sees, and empty for everyone else.
             */
            flags: RevisionFlag[];
            /**
             * The Journey Session's progress as the Journey Engine saved it then.
             */
            progress: {
                [name: string]: any;
            };
            /**
             * The answers that changed since the session revision before, an answer given or removed included. None for the first.
             */
            changes: AnswerChange[];
        }
        export interface SessionRevisionList {
            results: /* A Journey Session as it stood when it was handed over for review, which never changes but for its review. */ SessionRevision[];
        }
        export interface StartJourneySession {
            journey_id: string;
            language?: "de" | "en" | "fr";
            /**
             * The context the journey is opened with, as a link passes it: the value of each of the journey's context parameters by its key, whatever the case of the key, such as a campaign code or the ID of the contract a meter reading is for. An empty value counts as none. The entity of a parameter that loads one is loaded as the customer who is logged in, as their portal gives it to them.
             */
            context?: {
                [name: string]: string;
            };
        }
        export interface StartedJourneySession {
            session: JourneySession;
            view: View;
            issues: Issue[];
            /**
             * Set where the request asks for them with `include=questions`. After a command they are those of the Journey Session as it was saved. While nobody has signed in on a journey with a login, everything after the login is not decided yet and lacks what only a customer may see. They are missing after a command where they could not be worked out, which does not undo the command: read the Journey Session to get them.
             */
            questions?: {
                /**
                 * Whether nothing holds a submission up. Submitting checks everything again. Optional questions may still be unanswered.
                 */
                isComplete: boolean;
                /**
                 * Every question of the journey, answered or not, in the order the customer is asked. Steps the journey does not take are left out.
                 */
                questions: /* A block of the journey that takes an answer, with how its answer stands. */ Question[];
                /**
                 * What else holds a submission up, or why the journey was not checked.
                 */
                issues: Issue[];
            };
            /**
             * Shown once. Present it as x-journey-session-secret on every later request.
             */
            secret: string;
        }
        export interface Submission {
            step_id: string;
            at: string; // date-time
            state?: /* What became of a submission this API sent. `submitting`: accepted and not created yet. `created`: created. `not_created`: failed, with nothing created. `unclear`: failed, or not heard of for ten minutes, and it may have been created. Absent for one a browser sent, one sent before this was recorded, and in the answer to the submit itself. */ SubmissionState;
            /**
             * The ID of the submission's entity, once it is created.
             */
            submission_id?: string;
        }
        /**
         * What became of a submission this API sent. `submitting`: accepted and not created yet. `created`: created. `not_created`: failed, with nothing created. `unclear`: failed, or not heard of for ten minutes, and it may have been created. Absent for one a browser sent, one sent before this was recorded, and in the answer to the submit itself.
         */
        export type SubmissionState = "submitting" | "created" | "not_created" | "unclear";
        /**
         * A summarised answer, or a repeatable group with the rows of each of its instances.
         */
        export interface SummaryRow {
            blockId: string;
            /**
             * The title the summary shows the row under: the title it sets for the block, rendered where the journey renders templates, else the block's name. In a repeatable group's instances, the title as configured, as the journey shows it.
             */
            title: string;
            /**
             * The block's answer, which the journey words for the customer. Absent on a repeatable group's row.
             */
            value?: any;
            /**
             * The rows of each instance of a repeatable group, set on the group's row only. An instance whose answers are all left out is an empty list, so each instance keeps the place the journey numbers it by.
             */
            instances?: /* A summarised answer, or a repeatable group with the rows of each of its instances. */ SummaryRow[][];
        }
        export interface SummarySection {
            stepId: string;
            stepName: string;
            rows: /* A summarised answer, or a repeatable group with the rows of each of its instances. */ SummaryRow[];
        }
        export interface TaskToOpen {
            flow_execution_id: string;
            task_id: string;
        }
        export interface View {
            journeyId?: string;
            /**
             * What the Journey Session is opened for: to be filled in, to correct the answers a reviewer flagged (`correction`), which passes by the steps nobody flagged, or to be reviewed, read-only (`review`).
             */
            mode: "fill" | "correction" | "review";
            step?: {
                id: string;
                name: string;
                /**
                 * The step's name as a visitor sees it: the display name the journey sets, else its name.
                 */
                displayName: string;
                /**
                 * The step's title as a visitor sees it: its title, else its name, with templates rendered where the journey templates.
                 */
                title?: string;
                /**
                 * The step's subtitle as a visitor sees it, where the step shows one.
                 */
                subtitle?: string;
            };
            blocks: Block[];
            /**
             * Set in review: every step of the path the customer took, in order, each with the blocks they saw on it.
             */
            steps?: ReviewedStep[];
            isSubmitStep: boolean;
            /**
             * Whether the journey has submitted and reached a step that leads nowhere.
             */
            isFinished: boolean;
            canGoBack: boolean;
        }
    }
}
export declare namespace Paths {
    namespace DecideJourneySessionRevision {
        export type RequestBody = Components.Schemas.DecisionToTake;
        namespace Responses {
            export type $200 = Components.Schemas.ReviewedRevision;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.ReviewForbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.ReviewConflict;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $413 = Components.Responses.SessionOrRevisionTooLarge;
            export type $422 = Components.Responses.DecisionNotAccepted;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $503 = Components.Responses.SubmissionNotCopied;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace DiscardJourneySession {
        namespace Responses {
            export interface $204 {
            }
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionChangedOrHandedOff;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace DiscardPublicJourneySession {
        namespace Responses {
            export interface $204 {
            }
            export type $400 = Components.Responses.BadRequest;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionChangedOrHandedOff;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace GetHealth {
        namespace Responses {
            export type $200 = Components.Schemas.Health;
            export type $500 = Components.Responses.InternalError;
        }
    }
    namespace GetJourneySession {
        namespace Parameters {
            export type Include = "questions";
        }
        export interface QueryParameters {
            include?: Parameters.Include;
        }
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionState;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace GetJourneySessionDocument {
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionDocument;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.DocumentUnavailable;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace GetJourneySessionProgress {
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionProgress;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace GetJourneySessionRevision {
        namespace Responses {
            export type $200 = /* A Journey Session as it stood when it was handed over for review, which never changes but for its review. */ Components.Schemas.SessionRevisionDetail;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.ReviewForbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace GetPublicJourneySession {
        namespace Parameters {
            export type Include = "questions";
        }
        export interface QueryParameters {
            include?: Parameters.Include;
        }
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionState;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.IdentityRequired;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace GetPublicJourneySessionDocument {
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionDocument;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.IdentityRequired;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.DocumentUnavailable;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace GetPublicJourneySessionProgress {
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionProgress;
            export type $400 = Components.Responses.BadRequest;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace HandOffJourneySession {
        namespace Responses {
            export type $201 = Components.Schemas.HandoffLink;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.HandedOffOrFinished;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace HandOffPublicJourneySession {
        namespace Responses {
            export type $201 = Components.Schemas.HandoffLink;
            export type $400 = Components.Responses.BadRequest;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.HandedOffOrFinished;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace IdentifyJourneySession {
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionState;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionChangedOrJourneyInactive;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $413 = Components.Responses.SessionTooLarge;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace ListJourneySessionOptions {
        namespace Parameters {
            export type Instance = number;
            export type Page = number;
            export type Search = string;
        }
        export interface QueryParameters {
            page?: Parameters.Page;
            search?: Parameters.Search;
            instance?: Parameters.Instance;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ChoiceOptionsPage;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.OptionsUnavailable;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace ListJourneySessionRecords {
        namespace Parameters {
            export type Page = number;
            export type Search = string;
        }
        export interface QueryParameters {
            page?: Parameters.Page;
            search?: Parameters.Search;
        }
        namespace Responses {
            export type $200 = Components.Schemas.CardRecordsPage;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.RecordsUnavailable;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace ListJourneySessionRevisions {
        namespace Responses {
            export type $200 = Components.Schemas.SessionRevisionList;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.ReviewForbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace ListJourneySessions {
        namespace Parameters {
            export type EntityId = string; // uuid
            export type JourneyId = string;
        }
        export interface QueryParameters {
            journey_id?: Parameters.JourneyId;
            entity_id?: Parameters.EntityId /* uuid */;
        }
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionList;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace ListPublicJourneySessionOptions {
        namespace Parameters {
            export type Instance = number;
            export type Page = number;
            export type Search = string;
        }
        export interface QueryParameters {
            page?: Parameters.Page;
            search?: Parameters.Search;
            instance?: Parameters.Instance;
        }
        namespace Responses {
            export type $200 = Components.Schemas.ChoiceOptionsPage;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.IdentityRequired;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.OptionsUnavailable;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace ListPublicJourneySessionRecords {
        namespace Parameters {
            export type Page = number;
            export type Search = string;
        }
        export interface QueryParameters {
            page?: Parameters.Page;
            search?: Parameters.Search;
        }
        namespace Responses {
            export type $200 = Components.Schemas.CardRecordsPage;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.IdentityRequired;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.RecordsUnavailable;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace OpenJourneySessionForTask {
        export type RequestBody = Components.Schemas.TaskToOpen;
        namespace Responses {
            export type $201 = Components.Schemas.HandoffLink;
            export type $400 = Components.Responses.ContextNotAccepted;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.ReviewForbidden;
            export type $404 = Components.Responses.TaskNotFound;
            export type $409 = Components.Responses.ReviewConflict;
            export type $413 = Components.Responses.SessionTooLarge;
            export type $422 = Components.Responses.NotAJourneyTask;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $503 = Components.Responses.SubmissionNotCopied;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace OpenJourneySessionHandoff {
        export type RequestBody = Components.Schemas.HandoffToOpen;
        namespace Responses {
            export type $200 = Components.Schemas.OpenedHandoff;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.HandoffGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace OpenPublicJourneySessionHandoff {
        export type RequestBody = Components.Schemas.HandoffToOpen;
        namespace Responses {
            export type $200 = Components.Schemas.OpenedHandoff;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.IdentityRequired;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionSchemaTooNew;
            export type $410 = Components.Responses.HandoffGone;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace ReturnJourneySessionHandoff {
        namespace Responses {
            export interface $204 {
            }
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionChanged;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace ReturnPublicJourneySessionHandoff {
        namespace Responses {
            export interface $204 {
            }
            export type $400 = Components.Responses.BadRequest;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionChanged;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace SaveJourneySessionProgress {
        export type RequestBody = Components.Schemas.ProgressToSave;
        namespace Responses {
            export type $200 = Components.Schemas.KeptJourneySession;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFoundOrContextEntityNotFound;
            export type $409 = Components.Responses.SessionChangedOrJourneyInactive;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $413 = Components.Responses.SessionTooLarge;
            export type $422 = Components.Responses.ProgressNotResumable;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace SavePublicJourneySessionProgress {
        export type RequestBody = Components.Schemas.ProgressToSave;
        namespace Responses {
            export type $200 = Components.Schemas.KeptJourneySession;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.IdentityRequired;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionChangedOrJourneyInactive;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $413 = Components.Responses.SessionTooLarge;
            export type $422 = Components.Responses.ProgressNotResumable;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace SendJourneySessionCommand {
        namespace Parameters {
            export type Include = "questions";
        }
        export interface QueryParameters {
            include?: Parameters.Include;
        }
        export type RequestBody = Components.Schemas.Command;
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionState;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionChangedOrJourneyInactive;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $413 = Components.Responses.SessionOrRevisionTooLarge;
            export type $422 = Components.Responses.HandoverRefused;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $503 = Components.Responses.SubmissionNotCopied;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace SendPublicJourneySessionCommand {
        namespace Parameters {
            export type Include = "questions";
        }
        export interface QueryParameters {
            include?: Parameters.Include;
        }
        export type RequestBody = Components.Schemas.Command;
        namespace Responses {
            export type $200 = Components.Schemas.JourneySessionState;
            export type $400 = Components.Responses.BadRequest;
            export type $403 = Components.Responses.IdentityRequired;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.SessionChangedOrJourneyInactive;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $413 = Components.Responses.SessionOrRevisionTooLarge;
            export type $422 = Components.Responses.HandoverRefused;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $503 = Components.Responses.SubmissionNotCopied;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace SetJourneySessionRevisionFlags {
        export type RequestBody = Components.Schemas.FlagsToSet;
        namespace Responses {
            export type $200 = Components.Schemas.ReviewedRevision;
            export type $400 = Components.Responses.BadRequest;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.ReviewForbidden;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.ReviewConflict;
            export type $410 = Components.Responses.JourneyVersionGone;
            export type $413 = Components.Responses.RevisionTooLarge;
            export type $422 = Components.Responses.ReviewNotAccepted;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace StartJourneySession {
        export interface HeaderParameters {
            "x-epilot-ai-agent-id"?: Parameters.XEpilotAiAgentId;
            "x-epilot-conversation-id"?: Parameters.XEpilotConversationId;
        }
        namespace Parameters {
            export type XEpilotAiAgentId = string;
            export type XEpilotConversationId = string;
        }
        export type RequestBody = Components.Schemas.StartJourneySession;
        namespace Responses {
            export type $201 = Components.Schemas.JourneySessionState;
            export type $400 = Components.Responses.ContextNotAccepted;
            export type $401 = Components.Responses.Unauthorized;
            export type $403 = Components.Responses.Forbidden;
            export type $404 = Components.Responses.NotFoundOrContextEntityNotFound;
            export type $409 = Components.Responses.JourneyInactive;
            export type $413 = Components.Responses.SessionTooLarge;
            export type $422 = Components.Responses.JourneyNotSupported;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace StartPublicJourneySession {
        export interface HeaderParameters {
            "x-epilot-ai-agent-id"?: Parameters.XEpilotAiAgentId;
            "x-epilot-conversation-id"?: Parameters.XEpilotConversationId;
        }
        namespace Parameters {
            export type XEpilotAiAgentId = string;
            export type XEpilotConversationId = string;
        }
        export type RequestBody = Components.Schemas.StartJourneySession;
        namespace Responses {
            export type $201 = Components.Schemas.StartedJourneySession;
            export type $400 = Components.Responses.ContextNotAccepted;
            export type $403 = Components.Responses.IdentityRequired;
            export type $404 = Components.Responses.NotFound;
            export type $409 = Components.Responses.JourneyInactive;
            export type $413 = Components.Responses.SessionTooLarge;
            export type $422 = Components.Responses.JourneyNotSupported;
            export type $500 = Components.Responses.InternalError;
            export type $502 = Components.Responses.UpstreamFailed;
            export type $504 = Components.Responses.UpstreamTimeout;
        }
    }
    namespace V1JourneySessions$SessionId {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.HandoffLease;
        }
    }
    namespace V1JourneySessions$SessionIdBlocks$BlockIdDocument {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.BlockId;
            export type $2 = Components.Parameters.HandoffLease;
        }
    }
    namespace V1JourneySessions$SessionIdBlocks$BlockIdOptions {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.BlockId;
            export type $2 = Components.Parameters.HandoffLease;
        }
    }
    namespace V1JourneySessions$SessionIdBlocks$BlockIdRecords {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.BlockId;
            export type $2 = Components.Parameters.HandoffLease;
        }
    }
    namespace V1JourneySessions$SessionIdCommands {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.HandoffLease;
            export type $2 = Components.Parameters.AiAgentId;
            export type $3 = Components.Parameters.ConversationId;
        }
    }
    namespace V1JourneySessions$SessionIdHandoff {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
        }
    }
    namespace V1JourneySessions$SessionIdHandoffReturn {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.HandoffLease;
        }
    }
    namespace V1JourneySessions$SessionIdIdentify {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.SessionSecret;
        }
    }
    namespace V1JourneySessions$SessionIdProgress {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.HandoffLease;
        }
    }
    namespace V1JourneySessions$SessionIdRevisions {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.HandoffLease;
        }
    }
    namespace V1JourneySessions$SessionIdRevisions$SessionRevisionId {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.SessionRevisionId /* uuid */;
            export type $2 = Components.Parameters.HandoffLease;
        }
    }
    namespace V1JourneySessions$SessionIdRevisions$SessionRevisionIdDecision {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.SessionRevisionId /* uuid */;
            export type $2 = Components.Parameters.SessionSecret;
        }
    }
    namespace V1JourneySessions$SessionIdRevisions$SessionRevisionIdFlags {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.SessionRevisionId /* uuid */;
            export type $2 = Components.Parameters.SessionSecret;
        }
    }
    namespace V1JourneySessionsPublic$SessionId {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.SessionSecret;
        }
    }
    namespace V1JourneySessionsPublic$SessionIdBlocks$BlockIdDocument {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.BlockId;
            export type $2 = Components.Parameters.SessionSecret;
        }
    }
    namespace V1JourneySessionsPublic$SessionIdBlocks$BlockIdOptions {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.BlockId;
            export type $2 = Components.Parameters.SessionSecret;
        }
    }
    namespace V1JourneySessionsPublic$SessionIdBlocks$BlockIdRecords {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.BlockId;
            export type $2 = Components.Parameters.SessionSecret;
        }
    }
    namespace V1JourneySessionsPublic$SessionIdCommands {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.SessionSecret;
            export type $2 = Components.Parameters.AiAgentId;
            export type $3 = Components.Parameters.ConversationId;
        }
    }
    namespace V1JourneySessionsPublic$SessionIdHandoff {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.SessionSecret;
        }
    }
    namespace V1JourneySessionsPublic$SessionIdHandoffReturn {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.SessionSecret;
        }
    }
    namespace V1JourneySessionsPublic$SessionIdProgress {
        namespace Parameters {
            export type $0 = Components.Parameters.SessionId /* uuid */;
            export type $1 = Components.Parameters.SessionSecret;
        }
    }
}


export interface OperationMethods {
  /**
   * getHealth - getHealth
   * 
   * Tells whether the service is up.
   */
  'getHealth'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetHealth.Responses.$200>
  /**
   * listJourneySessions - listJourneySessions
   * 
   * Lists the Journey Sessions of the customer who is logged in that can still be carried on, the one changed last first. With entity_id, lists instead every Journey Session attached to that entity (filtered by journey_id where given), whatever its status, where the customer's portal lets them read the entity and the journey's organisation reviews Journey Sessions (`journey-session-reviews`); a portal token of a contact who was only identified lists none.
   */
  'listJourneySessions'(
    parameters?: Parameters<Paths.ListJourneySessions.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListJourneySessions.Responses.$200>
  /**
   * startJourneySession - startJourneySession
   * 
   * Starts a Journey Session for the customer who is logged in, on a journey of their organisation, and returns what to show or ask first. The session belongs to that customer. The entities the journey's context parameters load are loaded as the customer.
   */
  'startJourneySession'(
    parameters?: Parameters<Paths.StartJourneySession.HeaderParameters> | null,
    data?: Paths.StartJourneySession.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.StartJourneySession.Responses.$201>
  /**
   * openJourneySessionHandoff - openJourneySessionHandoff
   * 
   * Opens a Journey Session handed over to the Journey App, by the token of its handoff link. The customer who owns the session opens it signed in; a session of a visitor nobody knows opens by the token alone. The token is swapped for a lease once: present the lease as x-journey-session-secret, beside the portal token, to save progress and send commands while the handoff lasts.
   */
  'openJourneySessionHandoff'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.OpenJourneySessionHandoff.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.OpenJourneySessionHandoff.Responses.$200>
  /**
   * openJourneySessionForTask - openJourneySessionForTask
   * 
   * Opens the Journey Session of a flow's journey task for the customer the task is assigned to, and returns a handoff link that opens it in the Journey App. The task is read from the Flows API by this API itself, with a token the internal-auth API issued it for the customer's organisation: it must be one of the flow's current tasks, pending, in progress or waiting for a journey submission (`task_not_open`), run a journey a person runs and be assigned to the customer's portal user. A task that was closed, by itself or with its flow, or reopened without taking the flow back to it, still opens a session that waits for its review or, unless the flow's correction rounds ran out, for corrections, and has an approved one submitted that was not submitted yet. Its `mode` decides whether the session is opened to be filled in (or corrected) or to be reviewed. The flow has one Journey Session for each journey, which its first task starts, attached to the flow's entity the journey names (`sessionAttachment`); the customer's portal must let them read that entity. A session whose latest session revision waits for its review is not filled in (`awaiting_review`), one that waits for corrections is not reviewed (`awaiting_corrections`), one with nothing handed over is not reviewed (`nothing_to_review`), and an approved one is opened no more (`session_approved`). Where the session was handed over from this very task, or decided in it, the flow may never have heard of it, so it is told again, and the task is refused all the same: the flow moves on a moment later. Once the task is assigned to someone else, the next change by whoever opened it before is refused (`not_found`), which ends their lease. Needs `journey-session-reviews` on for the journey's organisation (`feature_disabled`). A portal token of a contact who was only identified is refused.
   */
  'openJourneySessionForTask'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.OpenJourneySessionForTask.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.OpenJourneySessionForTask.Responses.$201>
  /**
   * getJourneySession - getJourneySession
   * 
   * Returns what a Journey Session of the customer who is logged in shows or asks now.
   */
  'getJourneySession'(
    parameters?: Parameters<Paths.GetJourneySession.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneySession.Responses.$200>
  /**
   * discardJourneySession - discardJourneySession
   * 
   * Discards a Journey Session of the customer who is logged in. Its answers are deleted at once. What stays is that there was a session, where it stood and when it was discarded. While the session is handed over to a browser, only that browser can discard it, with its lease. A Journey Session handed over for review is not discarded, by its reviewer or by whoever handed it over.
   */
  'discardJourneySession'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DiscardJourneySession.Responses.$204>
  /**
   * sendJourneySessionCommand - sendJourneySessionCommand
   * 
   * Does what the customer who is logged in wants to do in their Journey Session: answer, continue, go back or submit. The response says what to show or ask next and what is wrong with what was entered. A command that is held back changes nothing, apart from a submit held back by an earlier step, which takes the visitor back to that step. A submit that hands the Journey Session over for review keeps a session revision and tells the flow's task; sent again while the session waits for its review, it answers as the first and tells the task again. A submit after a change that was made once the submission had been sent is not sent as another: the `submission_failed` issue says that an earlier version was sent.
   */
  'sendJourneySessionCommand'(
    parameters?: Parameters<Paths.SendJourneySessionCommand.QueryParameters> | null,
    data?: Paths.SendJourneySessionCommand.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SendJourneySessionCommand.Responses.$200>
  /**
   * handOffJourneySession - handOffJourneySession
   * 
   * Hands the rest of a Journey Session of the customer who is logged in over to the Journey App in a browser, for a step with a block that needs a screen (`needsScreen`), such as a signature. Returns a link to open within 30 minutes, once. Only the customer who owns the session can open it, signed in in that browser. From then on the browser holds the session until it is finished or its lease ends, two hours after the browser opened or last saved it: commands, identify and progress saves from anyone else get 409 handed_off, and reading still works, so the caller can follow it until its status is finished. A new handoff replaces one nobody opened yet. A finished session is not handed over.
   */
  'handOffJourneySession'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.HandOffJourneySession.Responses.$201>
  /**
   * returnJourneySessionHandoff - returnJourneySessionHandoff
   * 
   * Gives a Journey Session handed over to a browser back at once, instead of when the handoff's lease ends, so that the caller who handed it over can carry on. The browser that holds it does so after its last save, and the customer who owns the session does so to carry on without that browser. Neither the handoff's link nor its lease opens the session afterwards: a browser that still saves or submits with the lease gets 409 session_changed. Answers 204 too where no handoff is running.
   */
  'returnJourneySessionHandoff'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ReturnJourneySessionHandoff.Responses.$204>
  /**
   * listJourneySessionRecords - listJourneySessionRecords
   * 
   * Lists one page of the records a Cards block of the logged-in customer's Journey Session lets the visitor choose from, searched for a text where the block can be searched. Reading changes nothing in the Journey Session: page and search as often as needed, then choose with an answer command. The first page is also part of the Journey Session's view.
   */
  'listJourneySessionRecords'(
    parameters?: Parameters<Paths.ListJourneySessionRecords.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListJourneySessionRecords.Responses.$200>
  /**
   * listJourneySessionOptions - listJourneySessionOptions
   * 
   * Lists one page of the options a choice block of the logged-in customer's Journey Session searches in a connector, such as the list of electricity suppliers, searched for a text where one is given. Reading changes nothing in the Journey Session: page and search as often as needed, then choose with an answer command. The first page is also part of the Journey Session's view. For a previous provider block, the providers a search for their name suggests, on one page: each option's value is the provider's BDEW code and its label the provider's name, and the block is answered with `{ "company_name": label, "bdew_code": value }`. Without a search it lists none.
   */
  'listJourneySessionOptions'(
    parameters?: Parameters<Paths.ListJourneySessionOptions.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListJourneySessionOptions.Responses.$200>
  /**
   * getJourneySessionDocument - getJourneySessionDocument
   * 
   * Generates the document a PDF generator of the logged-in customer's Journey Session makes from its template and the answers given, as the Journey App does when the visitor clicks its link, and says where it can be seen. Reading changes nothing in the Journey Session. The view says which blocks offer a document (`document`).
   */
  'getJourneySessionDocument'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneySessionDocument.Responses.$200>
  /**
   * identifyJourneySession - identifyJourneySession
   * 
   * Hands a Journey Session that was started without a login over to the customer who has logged in since, as a journey with a login step asks for. The caller shows both: the session's secret and the customer's portal token. From then on the session is the customer's alone, its secret opens it no longer, and it is read and driven through the operations for customers. The response says what to show or ask next.
   */
  'identifyJourneySession'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.IdentifyJourneySession.Responses.$200>
  /**
   * getJourneySessionProgress - getJourneySessionProgress
   * 
   * Returns the progress of a Journey Session of the customer who is logged in, as the Journey Engine saves it, so a surface that runs the engine itself can resume it, on another device as well. Whoever holds the lease a flow's task gave gets what it was opened for too, with the flags as they are now.
   */
  'getJourneySessionProgress'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneySessionProgress.Responses.$200>
  /**
   * saveJourneySessionProgress - saveJourneySessionProgress
   * 
   * Saves the progress of a Journey Session that a surface runs itself with the Journey Engine, such as the Journey App in a browser, for the customer who is logged in. The surface sends the progress as its engine saves it, under an ID it chose. A session that is not there yet is created and is the customer's from then on; one that is there is replaced, if it is theirs. The progress is only kept if this API's own engine can resume it on the journey it names. The entities it was opened for are loaded again as the customer, and the progress is refused with context_entity_not_found where one cannot be. A session opened for a flow's task keeps the context the flow opened it with, whichever the surface sends.
   */
  'saveJourneySessionProgress'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SaveJourneySessionProgress.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SaveJourneySessionProgress.Responses.$200>
  /**
   * listJourneySessionRevisions - listJourneySessionRevisions
   * 
   * Lists the session revisions of a Journey Session, the oldest first, without their progress, for a customer whose portal lets them read the entity the session is attached to, or who holds the session.
   */
  'listJourneySessionRevisions'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListJourneySessionRevisions.Responses.$200>
  /**
   * getJourneySessionRevision - getJourneySessionRevision
   * 
   * Returns a session revision with its progress and the answers that changed since the session revision before it, for a customer whose portal lets them read the entity the session is attached to, or who holds the session.
   */
  'getJourneySessionRevision'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetJourneySessionRevision.Responses.$200>
  /**
   * setJourneySessionRevisionFlags - setJourneySessionRevisionFlags
   * 
   * Replaces the flags of the session revision under review, each a comment on an answer, for the reviewer who holds the lease of a handoff opened for its review. A flag that stays as it was keeps who set it and when. The flags are a draft that only the reviewer sees until the decision. Nobody flags what they handed over themselves (`own_handover`).
   */
  'setJourneySessionRevisionFlags'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SetJourneySessionRevisionFlags.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SetJourneySessionRevisionFlags.Responses.$200>
  /**
   * decideJourneySessionRevision - decideJourneySessionRevision
   * 
   * Decides on the session revision under review, for the reviewer who holds the lease of a handoff opened for its review, unless they handed it over themselves (`own_handover`): approves it, which needs no flag left (`review_has_flags`), or asks for corrections, which needs at least one flag (`flags_required`). The flow's review task is completed by an event with the decision as its outcome. An approval is submitted by the flow while that task is open, and right away where the task or its flow was closed in the meantime, unless the task says that an approval submits nothing. Where an answer no longer fits by then, the session revision waits for its review again with that answer flagged (`returned_to_review`). The same decision sent again by the reviewer answers as the first and tells the flow again.
   */
  'decideJourneySessionRevision'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.DecideJourneySessionRevision.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DecideJourneySessionRevision.Responses.$200>
  /**
   * startPublicJourneySession - startPublicJourneySession
   * 
   * Starts a Journey Session for a visitor nobody knows yet, on a public journey, and returns what to show or ask first. The response carries the session's secret once; every later request has to present it. A visitor nobody knows can give the journey's context, such as a campaign code, but cannot open it for entities: a value for a context parameter that loads an entity is refused with identity_required.
   */
  'startPublicJourneySession'(
    parameters?: Parameters<Paths.StartPublicJourneySession.HeaderParameters> | null,
    data?: Paths.StartPublicJourneySession.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.StartPublicJourneySession.Responses.$201>
  /**
   * openPublicJourneySessionHandoff - openPublicJourneySessionHandoff
   * 
   * Opens a Journey Session handed over to the Journey App, by the token of its handoff link. A session of a visitor nobody knows opens by the token alone. A customer's session opens only through openJourneySessionHandoff, for its owner (identity_required). The token is swapped for a lease once: present the lease as x-journey-session-secret to save progress and send commands while the handoff lasts.
   */
  'openPublicJourneySessionHandoff'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.OpenPublicJourneySessionHandoff.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.OpenPublicJourneySessionHandoff.Responses.$200>
  /**
   * getPublicJourneySession - getPublicJourneySession
   * 
   * Returns what a Journey Session shows or asks now, to whoever holds its secret.
   */
  'getPublicJourneySession'(
    parameters?: Parameters<Paths.GetPublicJourneySession.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetPublicJourneySession.Responses.$200>
  /**
   * discardPublicJourneySession - discardPublicJourneySession
   * 
   * Discards a Journey Session for whoever holds its secret. Its answers are deleted at once. What stays is that there was a session, where it stood and when it was discarded. While the session is handed over to a browser, only that browser can discard it, with its lease.
   */
  'discardPublicJourneySession'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.DiscardPublicJourneySession.Responses.$204>
  /**
   * sendPublicJourneySessionCommand - sendPublicJourneySessionCommand
   * 
   * Does what whoever holds the secret wants to do in a Journey Session: answer, continue, go back or submit. The response says what to show or ask next and what is wrong with what was entered. A command that is held back changes nothing, apart from a submit held back by an earlier step, which takes the visitor back to that step. A submit after a change that was made once the submission had been sent is not sent as another: the `submission_failed` issue says that an earlier version was sent.
   */
  'sendPublicJourneySessionCommand'(
    parameters?: Parameters<Paths.SendPublicJourneySessionCommand.QueryParameters> | null,
    data?: Paths.SendPublicJourneySessionCommand.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SendPublicJourneySessionCommand.Responses.$200>
  /**
   * getPublicJourneySessionProgress - getPublicJourneySessionProgress
   * 
   * Returns the progress of a Journey Session as the Journey Engine saves it, to whoever holds its secret.
   */
  'getPublicJourneySessionProgress'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetPublicJourneySessionProgress.Responses.$200>
  /**
   * savePublicJourneySessionProgress - savePublicJourneySessionProgress
   * 
   * Saves the progress of a Journey Session that a surface runs itself with the Journey Engine, for a visitor who is not logged in. The surface chooses the session's ID and its secret, and sends the same secret with every later request. Progress of a session opened for entities is refused with identity_required.
   */
  'savePublicJourneySessionProgress'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: Paths.SavePublicJourneySessionProgress.RequestBody,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.SavePublicJourneySessionProgress.Responses.$200>
  /**
   * handOffPublicJourneySession - handOffPublicJourneySession
   * 
   * Hands the rest of a Journey Session held by its secret over to the Journey App in a browser, for a step with a block that needs a screen (`needsScreen`), such as a signature. Returns a link to open within 30 minutes, once. Whoever opens it first carries the session on there. From then on the browser holds the session until it is finished or its lease ends, two hours after the browser opened or last saved it: commands, identify and progress saves from anyone else get 409 handed_off, and reading still works, so the caller can follow it until its status is finished. A new handoff replaces one nobody opened yet. A finished session is not handed over.
   */
  'handOffPublicJourneySession'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.HandOffPublicJourneySession.Responses.$201>
  /**
   * returnPublicJourneySessionHandoff - returnPublicJourneySessionHandoff
   * 
   * Gives a Journey Session handed over to a browser back at once, instead of when the handoff's lease ends, so that whoever handed it over can carry on. The browser that holds it does so with the lease after its last save, and whoever has the session's own secret does so to carry on without that browser. Neither the handoff's link nor its lease opens the session afterwards: a browser that still saves or submits with the lease gets 409 session_changed. Answers 204 too where no handoff is running.
   */
  'returnPublicJourneySessionHandoff'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ReturnPublicJourneySessionHandoff.Responses.$204>
  /**
   * listPublicJourneySessionRecords - listPublicJourneySessionRecords
   * 
   * Lists one page of the records a Cards block of a visitor's Journey Session lets the visitor choose from, searched for a text where the block can be searched. Reading changes nothing in the Journey Session: page and search as often as needed, then choose with an answer command. The first page is also part of the Journey Session's view.
   */
  'listPublicJourneySessionRecords'(
    parameters?: Parameters<Paths.ListPublicJourneySessionRecords.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListPublicJourneySessionRecords.Responses.$200>
  /**
   * listPublicJourneySessionOptions - listPublicJourneySessionOptions
   * 
   * Lists one page of the options a choice block of a visitor's Journey Session searches in a connector, such as the list of electricity suppliers, searched for a text where one is given. Reading changes nothing in the Journey Session: page and search as often as needed, then choose with an answer command. The first page is also part of the Journey Session's view. For a previous provider block, the providers a search for their name suggests, on one page: each option's value is the provider's BDEW code and its label the provider's name, and the block is answered with `{ "company_name": label, "bdew_code": value }`. Without a search it lists none.
   */
  'listPublicJourneySessionOptions'(
    parameters?: Parameters<Paths.ListPublicJourneySessionOptions.QueryParameters> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.ListPublicJourneySessionOptions.Responses.$200>
  /**
   * getPublicJourneySessionDocument - getPublicJourneySessionDocument
   * 
   * Generates the document a PDF generator of a visitor's Journey Session makes from its template and the answers given, as the Journey App does when the visitor clicks its link, and says where it can be seen. Reading changes nothing in the Journey Session. The view says which blocks offer a document (`document`).
   */
  'getPublicJourneySessionDocument'(
    parameters?: Parameters<UnknownParamsObject> | null,
    data?: any,
    config?: AxiosRequestConfig  
  ): OperationResponse<Paths.GetPublicJourneySessionDocument.Responses.$200>
}

export interface PathsDictionary {
  ['/v1/health']: {
    /**
     * getHealth - getHealth
     * 
     * Tells whether the service is up.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetHealth.Responses.$200>
  }
  ['/v1/journey_sessions']: {
    /**
     * startJourneySession - startJourneySession
     * 
     * Starts a Journey Session for the customer who is logged in, on a journey of their organisation, and returns what to show or ask first. The session belongs to that customer. The entities the journey's context parameters load are loaded as the customer.
     */
    'post'(
      parameters?: Parameters<Paths.StartJourneySession.HeaderParameters> | null,
      data?: Paths.StartJourneySession.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.StartJourneySession.Responses.$201>
    /**
     * listJourneySessions - listJourneySessions
     * 
     * Lists the Journey Sessions of the customer who is logged in that can still be carried on, the one changed last first. With entity_id, lists instead every Journey Session attached to that entity (filtered by journey_id where given), whatever its status, where the customer's portal lets them read the entity and the journey's organisation reviews Journey Sessions (`journey-session-reviews`); a portal token of a contact who was only identified lists none.
     */
    'get'(
      parameters?: Parameters<Paths.ListJourneySessions.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListJourneySessions.Responses.$200>
  }
  ['/v1/journey_sessions/handoff/open']: {
    /**
     * openJourneySessionHandoff - openJourneySessionHandoff
     * 
     * Opens a Journey Session handed over to the Journey App, by the token of its handoff link. The customer who owns the session opens it signed in; a session of a visitor nobody knows opens by the token alone. The token is swapped for a lease once: present the lease as x-journey-session-secret, beside the portal token, to save progress and send commands while the handoff lasts.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.OpenJourneySessionHandoff.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.OpenJourneySessionHandoff.Responses.$200>
  }
  ['/v1/journey_sessions/open_for_task']: {
    /**
     * openJourneySessionForTask - openJourneySessionForTask
     * 
     * Opens the Journey Session of a flow's journey task for the customer the task is assigned to, and returns a handoff link that opens it in the Journey App. The task is read from the Flows API by this API itself, with a token the internal-auth API issued it for the customer's organisation: it must be one of the flow's current tasks, pending, in progress or waiting for a journey submission (`task_not_open`), run a journey a person runs and be assigned to the customer's portal user. A task that was closed, by itself or with its flow, or reopened without taking the flow back to it, still opens a session that waits for its review or, unless the flow's correction rounds ran out, for corrections, and has an approved one submitted that was not submitted yet. Its `mode` decides whether the session is opened to be filled in (or corrected) or to be reviewed. The flow has one Journey Session for each journey, which its first task starts, attached to the flow's entity the journey names (`sessionAttachment`); the customer's portal must let them read that entity. A session whose latest session revision waits for its review is not filled in (`awaiting_review`), one that waits for corrections is not reviewed (`awaiting_corrections`), one with nothing handed over is not reviewed (`nothing_to_review`), and an approved one is opened no more (`session_approved`). Where the session was handed over from this very task, or decided in it, the flow may never have heard of it, so it is told again, and the task is refused all the same: the flow moves on a moment later. Once the task is assigned to someone else, the next change by whoever opened it before is refused (`not_found`), which ends their lease. Needs `journey-session-reviews` on for the journey's organisation (`feature_disabled`). A portal token of a contact who was only identified is refused.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.OpenJourneySessionForTask.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.OpenJourneySessionForTask.Responses.$201>
  }
  ['/v1/journey_sessions/{session_id}']: {
    /**
     * getJourneySession - getJourneySession
     * 
     * Returns what a Journey Session of the customer who is logged in shows or asks now.
     */
    'get'(
      parameters?: Parameters<Paths.GetJourneySession.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneySession.Responses.$200>
    /**
     * discardJourneySession - discardJourneySession
     * 
     * Discards a Journey Session of the customer who is logged in. Its answers are deleted at once. What stays is that there was a session, where it stood and when it was discarded. While the session is handed over to a browser, only that browser can discard it, with its lease. A Journey Session handed over for review is not discarded, by its reviewer or by whoever handed it over.
     */
    'delete'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DiscardJourneySession.Responses.$204>
  }
  ['/v1/journey_sessions/{session_id}/commands']: {
    /**
     * sendJourneySessionCommand - sendJourneySessionCommand
     * 
     * Does what the customer who is logged in wants to do in their Journey Session: answer, continue, go back or submit. The response says what to show or ask next and what is wrong with what was entered. A command that is held back changes nothing, apart from a submit held back by an earlier step, which takes the visitor back to that step. A submit that hands the Journey Session over for review keeps a session revision and tells the flow's task; sent again while the session waits for its review, it answers as the first and tells the task again. A submit after a change that was made once the submission had been sent is not sent as another: the `submission_failed` issue says that an earlier version was sent.
     */
    'post'(
      parameters?: Parameters<Paths.SendJourneySessionCommand.QueryParameters> | null,
      data?: Paths.SendJourneySessionCommand.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SendJourneySessionCommand.Responses.$200>
  }
  ['/v1/journey_sessions/{session_id}/handoff']: {
    /**
     * handOffJourneySession - handOffJourneySession
     * 
     * Hands the rest of a Journey Session of the customer who is logged in over to the Journey App in a browser, for a step with a block that needs a screen (`needsScreen`), such as a signature. Returns a link to open within 30 minutes, once. Only the customer who owns the session can open it, signed in in that browser. From then on the browser holds the session until it is finished or its lease ends, two hours after the browser opened or last saved it: commands, identify and progress saves from anyone else get 409 handed_off, and reading still works, so the caller can follow it until its status is finished. A new handoff replaces one nobody opened yet. A finished session is not handed over.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.HandOffJourneySession.Responses.$201>
  }
  ['/v1/journey_sessions/{session_id}/handoff/return']: {
    /**
     * returnJourneySessionHandoff - returnJourneySessionHandoff
     * 
     * Gives a Journey Session handed over to a browser back at once, instead of when the handoff's lease ends, so that the caller who handed it over can carry on. The browser that holds it does so after its last save, and the customer who owns the session does so to carry on without that browser. Neither the handoff's link nor its lease opens the session afterwards: a browser that still saves or submits with the lease gets 409 session_changed. Answers 204 too where no handoff is running.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ReturnJourneySessionHandoff.Responses.$204>
  }
  ['/v1/journey_sessions/{session_id}/blocks/{block_id}/records']: {
    /**
     * listJourneySessionRecords - listJourneySessionRecords
     * 
     * Lists one page of the records a Cards block of the logged-in customer's Journey Session lets the visitor choose from, searched for a text where the block can be searched. Reading changes nothing in the Journey Session: page and search as often as needed, then choose with an answer command. The first page is also part of the Journey Session's view.
     */
    'get'(
      parameters?: Parameters<Paths.ListJourneySessionRecords.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListJourneySessionRecords.Responses.$200>
  }
  ['/v1/journey_sessions/{session_id}/blocks/{block_id}/options']: {
    /**
     * listJourneySessionOptions - listJourneySessionOptions
     * 
     * Lists one page of the options a choice block of the logged-in customer's Journey Session searches in a connector, such as the list of electricity suppliers, searched for a text where one is given. Reading changes nothing in the Journey Session: page and search as often as needed, then choose with an answer command. The first page is also part of the Journey Session's view. For a previous provider block, the providers a search for their name suggests, on one page: each option's value is the provider's BDEW code and its label the provider's name, and the block is answered with `{ "company_name": label, "bdew_code": value }`. Without a search it lists none.
     */
    'get'(
      parameters?: Parameters<Paths.ListJourneySessionOptions.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListJourneySessionOptions.Responses.$200>
  }
  ['/v1/journey_sessions/{session_id}/blocks/{block_id}/document']: {
    /**
     * getJourneySessionDocument - getJourneySessionDocument
     * 
     * Generates the document a PDF generator of the logged-in customer's Journey Session makes from its template and the answers given, as the Journey App does when the visitor clicks its link, and says where it can be seen. Reading changes nothing in the Journey Session. The view says which blocks offer a document (`document`).
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneySessionDocument.Responses.$200>
  }
  ['/v1/journey_sessions/{session_id}/identify']: {
    /**
     * identifyJourneySession - identifyJourneySession
     * 
     * Hands a Journey Session that was started without a login over to the customer who has logged in since, as a journey with a login step asks for. The caller shows both: the session's secret and the customer's portal token. From then on the session is the customer's alone, its secret opens it no longer, and it is read and driven through the operations for customers. The response says what to show or ask next.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.IdentifyJourneySession.Responses.$200>
  }
  ['/v1/journey_sessions/{session_id}/progress']: {
    /**
     * saveJourneySessionProgress - saveJourneySessionProgress
     * 
     * Saves the progress of a Journey Session that a surface runs itself with the Journey Engine, such as the Journey App in a browser, for the customer who is logged in. The surface sends the progress as its engine saves it, under an ID it chose. A session that is not there yet is created and is the customer's from then on; one that is there is replaced, if it is theirs. The progress is only kept if this API's own engine can resume it on the journey it names. The entities it was opened for are loaded again as the customer, and the progress is refused with context_entity_not_found where one cannot be. A session opened for a flow's task keeps the context the flow opened it with, whichever the surface sends.
     */
    'put'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SaveJourneySessionProgress.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SaveJourneySessionProgress.Responses.$200>
    /**
     * getJourneySessionProgress - getJourneySessionProgress
     * 
     * Returns the progress of a Journey Session of the customer who is logged in, as the Journey Engine saves it, so a surface that runs the engine itself can resume it, on another device as well. Whoever holds the lease a flow's task gave gets what it was opened for too, with the flags as they are now.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneySessionProgress.Responses.$200>
  }
  ['/v1/journey_sessions/{session_id}/revisions']: {
    /**
     * listJourneySessionRevisions - listJourneySessionRevisions
     * 
     * Lists the session revisions of a Journey Session, the oldest first, without their progress, for a customer whose portal lets them read the entity the session is attached to, or who holds the session.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListJourneySessionRevisions.Responses.$200>
  }
  ['/v1/journey_sessions/{session_id}/revisions/{session_revision_id}']: {
    /**
     * getJourneySessionRevision - getJourneySessionRevision
     * 
     * Returns a session revision with its progress and the answers that changed since the session revision before it, for a customer whose portal lets them read the entity the session is attached to, or who holds the session.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetJourneySessionRevision.Responses.$200>
  }
  ['/v1/journey_sessions/{session_id}/revisions/{session_revision_id}/flags']: {
    /**
     * setJourneySessionRevisionFlags - setJourneySessionRevisionFlags
     * 
     * Replaces the flags of the session revision under review, each a comment on an answer, for the reviewer who holds the lease of a handoff opened for its review. A flag that stays as it was keeps who set it and when. The flags are a draft that only the reviewer sees until the decision. Nobody flags what they handed over themselves (`own_handover`).
     */
    'put'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SetJourneySessionRevisionFlags.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SetJourneySessionRevisionFlags.Responses.$200>
  }
  ['/v1/journey_sessions/{session_id}/revisions/{session_revision_id}/decision']: {
    /**
     * decideJourneySessionRevision - decideJourneySessionRevision
     * 
     * Decides on the session revision under review, for the reviewer who holds the lease of a handoff opened for its review, unless they handed it over themselves (`own_handover`): approves it, which needs no flag left (`review_has_flags`), or asks for corrections, which needs at least one flag (`flags_required`). The flow's review task is completed by an event with the decision as its outcome. An approval is submitted by the flow while that task is open, and right away where the task or its flow was closed in the meantime, unless the task says that an approval submits nothing. Where an answer no longer fits by then, the session revision waits for its review again with that answer flagged (`returned_to_review`). The same decision sent again by the reviewer answers as the first and tells the flow again.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.DecideJourneySessionRevision.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DecideJourneySessionRevision.Responses.$200>
  }
  ['/v1/journey_sessions/public']: {
    /**
     * startPublicJourneySession - startPublicJourneySession
     * 
     * Starts a Journey Session for a visitor nobody knows yet, on a public journey, and returns what to show or ask first. The response carries the session's secret once; every later request has to present it. A visitor nobody knows can give the journey's context, such as a campaign code, but cannot open it for entities: a value for a context parameter that loads an entity is refused with identity_required.
     */
    'post'(
      parameters?: Parameters<Paths.StartPublicJourneySession.HeaderParameters> | null,
      data?: Paths.StartPublicJourneySession.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.StartPublicJourneySession.Responses.$201>
  }
  ['/v1/journey_sessions/public/handoff/open']: {
    /**
     * openPublicJourneySessionHandoff - openPublicJourneySessionHandoff
     * 
     * Opens a Journey Session handed over to the Journey App, by the token of its handoff link. A session of a visitor nobody knows opens by the token alone. A customer's session opens only through openJourneySessionHandoff, for its owner (identity_required). The token is swapped for a lease once: present the lease as x-journey-session-secret to save progress and send commands while the handoff lasts.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.OpenPublicJourneySessionHandoff.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.OpenPublicJourneySessionHandoff.Responses.$200>
  }
  ['/v1/journey_sessions/public/{session_id}']: {
    /**
     * getPublicJourneySession - getPublicJourneySession
     * 
     * Returns what a Journey Session shows or asks now, to whoever holds its secret.
     */
    'get'(
      parameters?: Parameters<Paths.GetPublicJourneySession.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetPublicJourneySession.Responses.$200>
    /**
     * discardPublicJourneySession - discardPublicJourneySession
     * 
     * Discards a Journey Session for whoever holds its secret. Its answers are deleted at once. What stays is that there was a session, where it stood and when it was discarded. While the session is handed over to a browser, only that browser can discard it, with its lease.
     */
    'delete'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.DiscardPublicJourneySession.Responses.$204>
  }
  ['/v1/journey_sessions/public/{session_id}/commands']: {
    /**
     * sendPublicJourneySessionCommand - sendPublicJourneySessionCommand
     * 
     * Does what whoever holds the secret wants to do in a Journey Session: answer, continue, go back or submit. The response says what to show or ask next and what is wrong with what was entered. A command that is held back changes nothing, apart from a submit held back by an earlier step, which takes the visitor back to that step. A submit after a change that was made once the submission had been sent is not sent as another: the `submission_failed` issue says that an earlier version was sent.
     */
    'post'(
      parameters?: Parameters<Paths.SendPublicJourneySessionCommand.QueryParameters> | null,
      data?: Paths.SendPublicJourneySessionCommand.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SendPublicJourneySessionCommand.Responses.$200>
  }
  ['/v1/journey_sessions/public/{session_id}/progress']: {
    /**
     * savePublicJourneySessionProgress - savePublicJourneySessionProgress
     * 
     * Saves the progress of a Journey Session that a surface runs itself with the Journey Engine, for a visitor who is not logged in. The surface chooses the session's ID and its secret, and sends the same secret with every later request. Progress of a session opened for entities is refused with identity_required.
     */
    'put'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: Paths.SavePublicJourneySessionProgress.RequestBody,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.SavePublicJourneySessionProgress.Responses.$200>
    /**
     * getPublicJourneySessionProgress - getPublicJourneySessionProgress
     * 
     * Returns the progress of a Journey Session as the Journey Engine saves it, to whoever holds its secret.
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetPublicJourneySessionProgress.Responses.$200>
  }
  ['/v1/journey_sessions/public/{session_id}/handoff']: {
    /**
     * handOffPublicJourneySession - handOffPublicJourneySession
     * 
     * Hands the rest of a Journey Session held by its secret over to the Journey App in a browser, for a step with a block that needs a screen (`needsScreen`), such as a signature. Returns a link to open within 30 minutes, once. Whoever opens it first carries the session on there. From then on the browser holds the session until it is finished or its lease ends, two hours after the browser opened or last saved it: commands, identify and progress saves from anyone else get 409 handed_off, and reading still works, so the caller can follow it until its status is finished. A new handoff replaces one nobody opened yet. A finished session is not handed over.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.HandOffPublicJourneySession.Responses.$201>
  }
  ['/v1/journey_sessions/public/{session_id}/handoff/return']: {
    /**
     * returnPublicJourneySessionHandoff - returnPublicJourneySessionHandoff
     * 
     * Gives a Journey Session handed over to a browser back at once, instead of when the handoff's lease ends, so that whoever handed it over can carry on. The browser that holds it does so with the lease after its last save, and whoever has the session's own secret does so to carry on without that browser. Neither the handoff's link nor its lease opens the session afterwards: a browser that still saves or submits with the lease gets 409 session_changed. Answers 204 too where no handoff is running.
     */
    'post'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ReturnPublicJourneySessionHandoff.Responses.$204>
  }
  ['/v1/journey_sessions/public/{session_id}/blocks/{block_id}/records']: {
    /**
     * listPublicJourneySessionRecords - listPublicJourneySessionRecords
     * 
     * Lists one page of the records a Cards block of a visitor's Journey Session lets the visitor choose from, searched for a text where the block can be searched. Reading changes nothing in the Journey Session: page and search as often as needed, then choose with an answer command. The first page is also part of the Journey Session's view.
     */
    'get'(
      parameters?: Parameters<Paths.ListPublicJourneySessionRecords.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListPublicJourneySessionRecords.Responses.$200>
  }
  ['/v1/journey_sessions/public/{session_id}/blocks/{block_id}/options']: {
    /**
     * listPublicJourneySessionOptions - listPublicJourneySessionOptions
     * 
     * Lists one page of the options a choice block of a visitor's Journey Session searches in a connector, such as the list of electricity suppliers, searched for a text where one is given. Reading changes nothing in the Journey Session: page and search as often as needed, then choose with an answer command. The first page is also part of the Journey Session's view. For a previous provider block, the providers a search for their name suggests, on one page: each option's value is the provider's BDEW code and its label the provider's name, and the block is answered with `{ "company_name": label, "bdew_code": value }`. Without a search it lists none.
     */
    'get'(
      parameters?: Parameters<Paths.ListPublicJourneySessionOptions.QueryParameters> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.ListPublicJourneySessionOptions.Responses.$200>
  }
  ['/v1/journey_sessions/public/{session_id}/blocks/{block_id}/document']: {
    /**
     * getPublicJourneySessionDocument - getPublicJourneySessionDocument
     * 
     * Generates the document a PDF generator of a visitor's Journey Session makes from its template and the answers given, as the Journey App does when the visitor clicks its link, and says where it can be seen. Reading changes nothing in the Journey Session. The view says which blocks offer a document (`document`).
     */
    'get'(
      parameters?: Parameters<UnknownParamsObject> | null,
      data?: any,
      config?: AxiosRequestConfig  
    ): OperationResponse<Paths.GetPublicJourneySessionDocument.Responses.$200>
  }
}

export type Client = OpenAPIClient<OperationMethods, PathsDictionary>


export type AnswerChange = Components.Schemas.AnswerChange;
export type AttachedEntity = Components.Schemas.AttachedEntity;
export type Block = Components.Schemas.Block;
export type CalculatorDevice = Components.Schemas.CalculatorDevice;
export type CardRecord = Components.Schemas.CardRecord;
export type CardRecordsPage = Components.Schemas.CardRecordsPage;
export type Charge = Components.Schemas.Charge;
export type ChoiceOption = Components.Schemas.ChoiceOption;
export type ChoiceOptionsPage = Components.Schemas.ChoiceOptionsPage;
export type Command = Components.Schemas.Command;
export type Consent = Components.Schemas.Consent;
export type ContextError = Components.Schemas.ContextError;
export type DecisionToTake = Components.Schemas.DecisionToTake;
export type EntityAttribute = Components.Schemas.EntityAttribute;
export type Error = Components.Schemas.Error;
export type FlagsToSet = Components.Schemas.FlagsToSet;
export type Handoff = Components.Schemas.Handoff;
export type HandoffLink = Components.Schemas.HandoffLink;
export type HandoffToOpen = Components.Schemas.HandoffToOpen;
export type Health = Components.Schemas.Health;
export type Instance = Components.Schemas.Instance;
export type Issue = Components.Schemas.Issue;
export type JourneyNotSupported = Components.Schemas.JourneyNotSupported;
export type JourneySession = Components.Schemas.JourneySession;
export type JourneySessionDocument = Components.Schemas.JourneySessionDocument;
export type JourneySessionList = Components.Schemas.JourneySessionList;
export type JourneySessionProgress = Components.Schemas.JourneySessionProgress;
export type JourneySessionState = Components.Schemas.JourneySessionState;
export type KeptJourneySession = Components.Schemas.KeptJourneySession;
export type Meter = Components.Schemas.Meter;
export type MeterCounter = Components.Schemas.MeterCounter;
export type Offer = Components.Schemas.Offer;
export type OpenedHandoff = Components.Schemas.OpenedHandoff;
export type OpenedReview = Components.Schemas.OpenedReview;
export type ProgressToSave = Components.Schemas.ProgressToSave;
export type Question = Components.Schemas.Question;
export type Questions = Components.Schemas.Questions;
export type ReviewDecision = Components.Schemas.ReviewDecision;
export type ReviewedRevision = Components.Schemas.ReviewedRevision;
export type ReviewedStep = Components.Schemas.ReviewedStep;
export type RevisionFlag = Components.Schemas.RevisionFlag;
export type RevisionSummary = Components.Schemas.RevisionSummary;
export type SessionFlow = Components.Schemas.SessionFlow;
export type SessionRevision = Components.Schemas.SessionRevision;
export type SessionRevisionDetail = Components.Schemas.SessionRevisionDetail;
export type SessionRevisionList = Components.Schemas.SessionRevisionList;
export type StartJourneySession = Components.Schemas.StartJourneySession;
export type StartedJourneySession = Components.Schemas.StartedJourneySession;
export type Submission = Components.Schemas.Submission;
export type SubmissionState = Components.Schemas.SubmissionState;
export type SummaryRow = Components.Schemas.SummaryRow;
export type SummarySection = Components.Schemas.SummarySection;
export type TaskToOpen = Components.Schemas.TaskToOpen;
export type View = Components.Schemas.View;
