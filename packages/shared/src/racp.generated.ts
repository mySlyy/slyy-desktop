// Generated from contracts/racp/v1/racp.schema.json (sha256 ba7f0e42d90788eb3cd1fd63cb19fff5b7fad7202f051b3e562e42f8e1a2aa52) by mySlyy/.github
// scripts/gen_contracts.py v1. Do not edit: change the hub schema and regenerate.
/* eslint-disable */
import Type from "typebox";

type Static<T extends Type.TSchema> = Type.Static<T>;

export const WorkspacePluginFilesRequest = Type.Object({ path: Type.String({ minLength: 1, maxLength: 4096 }), ref: Type.String({ maxLength: 4096 }), operation: Type.Union([Type.Literal("list"), Type.Literal("preview")]), scope: Type.Array(Type.String()) }, { additionalProperties: false });
export type WorkspacePluginFilesRequest = Static<typeof WorkspacePluginFilesRequest>;

export const WorkspacePluginFilesResult = Type.Union([Type.Object({ kind: Type.Literal("list"), entries: Type.Array(Type.Object({ name: Type.String({ minLength: 1 }), path: Type.String({ minLength: 1 }), isDirectory: Type.Boolean(), size: Type.Optional(Type.Integer({ minimum: 0 })), mtimeMs: Type.Optional(Type.Number()) }, { additionalProperties: false })) }, { additionalProperties: false }), Type.Object({ kind: Type.Literal("text"), content: Type.String(), size: Type.Integer({ minimum: 0 }), mtimeMs: Type.Number() }, { additionalProperties: false }), Type.Object({ kind: Type.Literal("image"), dataUrl: Type.String({ pattern: "^data:image/[a-zA-Z0-9.+-]+;base64," }), size: Type.Integer({ minimum: 0 }), mtimeMs: Type.Number() }, { additionalProperties: false }), Type.Object({ kind: Type.Union([Type.Literal("binary"), Type.Literal("tooLarge")]), size: Type.Integer({ minimum: 0 }), mtimeMs: Type.Number() }, { additionalProperties: false })]);
export type WorkspacePluginFilesResult = Static<typeof WorkspacePluginFilesResult>;

export const RequestContext = Type.Object({ requestId: Type.String({ minLength: 1 }), idempotencyKey: Type.Optional(Type.String({ minLength: 1 })), expectedRevision: Type.Optional(Type.Integer({ minimum: 0 })), traceparent: Type.Optional(Type.String()) });
export type RequestContext = Static<typeof RequestContext>;

export const Session = Type.Object({ id: Type.String({ minLength: 1 }), title: Type.String(), projectId: Type.Optional(Type.String()), workspaceLabel: Type.Optional(Type.String()), mode: Type.Union([Type.Literal("agent"), Type.Literal("plan"), Type.Literal("goal")]), status: Type.Union([Type.Literal("idle"), Type.Literal("running"), Type.Literal("waiting_permission"), Type.Literal("aborted"), Type.Literal("error")]), planningState: Type.Union([Type.Literal("inactive"), Type.Literal("planning"), Type.Literal("awaiting_approval")]), permissionMode: Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")]), activeTurnId: Type.Optional(Type.String()), queuedTurnIds: Type.Array(Type.String()), revision: Type.Integer({ minimum: 0 }), createdAt: Type.String(), updatedAt: Type.String() });
export type Session = Static<typeof Session>;

export const Turn = Type.Object({ id: Type.String({ minLength: 1 }), sessionId: Type.String({ minLength: 1 }), status: Type.Union([Type.Literal("queued"), Type.Literal("running"), Type.Literal("waiting_approval"), Type.Literal("waiting_input"), Type.Literal("completed"), Type.Literal("interrupted"), Type.Literal("failed"), Type.Literal("canceled")]), admission: Type.Union([Type.Literal("reject_if_busy"), Type.Literal("queue")]), queuePosition: Type.Optional(Type.Integer({ minimum: 1 })), effectivePermissionMode: Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")]), idempotencyKey: Type.Optional(Type.String()), startedAt: Type.Optional(Type.String()), endedAt: Type.Optional(Type.String()), error: Type.Optional(Type.Object({ code: Type.String({ minLength: 1 }), message: Type.String(), retriable: Type.Boolean(), traceId: Type.String(), details: Type.Optional(Type.Unknown()) })) });
export type Turn = Static<typeof Turn>;

export const Cursor = Type.Object({ epoch: Type.String({ minLength: 1 }), sequence: Type.Integer({ minimum: 0 }) });
export type Cursor = Static<typeof Cursor>;

export const EventEnvelope = Type.Object({ eventId: Type.String({ minLength: 1 }), scope: Type.Union([Type.Literal("session"), Type.Literal("host")]), sessionId: Type.Optional(Type.String()), turnId: Type.Optional(Type.String()), epoch: Type.String({ minLength: 1 }), sequence: Type.Optional(Type.Integer({ minimum: 1 })), afterSequence: Type.Optional(Type.Integer({ minimum: 0 })), revision: Type.Integer({ minimum: 0 }), kind: Type.Union([Type.Literal("session.created"), Type.Literal("session.changed"), Type.Literal("session.archived"), Type.Literal("host.changed"), Type.Literal("turn.queued"), Type.Literal("turn.started"), Type.Literal("turn.completed"), Type.Literal("turn.interrupted"), Type.Literal("turn.failed"), Type.Literal("turn.canceled"), Type.Literal("turn.activity"), Type.Literal("item.started"), Type.Literal("item.delta"), Type.Literal("item.completed"), Type.Literal("tool.progress"), Type.Literal("terminal.changed"), Type.Literal("terminal.output"), Type.Literal("approval.requested"), Type.Literal("approval.resolved"), Type.Literal("input.requested"), Type.Literal("input.resolved"), Type.Literal("resync.required")]), occurredAt: Type.String(), parentToolCallId: Type.Optional(Type.String()), nestedParentToolCallId: Type.Optional(Type.String()), agentName: Type.Optional(Type.String()), payload: Type.Unknown() });
export type EventEnvelope = Static<typeof EventEnvelope>;

export const ItemSummary = Type.Object({ id: Type.String({ minLength: 1 }), turnId: Type.String({ minLength: 1 }), itemType: Type.Union([Type.Literal("message"), Type.Literal("tool"), Type.Literal("compaction")]), status: Type.Union([Type.Literal("streaming"), Type.Literal("completed")]), sequence: Type.Optional(Type.Integer({ minimum: 1 })), createdAt: Type.String(), parentToolCallId: Type.Optional(Type.String()), nestedParentToolCallId: Type.Optional(Type.String()), agentName: Type.Optional(Type.String()), content: Type.Unknown() });
export type ItemSummary = Static<typeof ItemSummary>;

export const SessionSnapshot = Type.Object({ session: Type.Object({ id: Type.String({ minLength: 1 }), title: Type.String(), projectId: Type.Optional(Type.String()), workspaceLabel: Type.Optional(Type.String()), mode: Type.Union([Type.Literal("agent"), Type.Literal("plan"), Type.Literal("goal")]), status: Type.Union([Type.Literal("idle"), Type.Literal("running"), Type.Literal("waiting_permission"), Type.Literal("aborted"), Type.Literal("error")]), planningState: Type.Union([Type.Literal("inactive"), Type.Literal("planning"), Type.Literal("awaiting_approval")]), permissionMode: Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")]), activeTurnId: Type.Optional(Type.String()), queuedTurnIds: Type.Array(Type.String()), revision: Type.Integer({ minimum: 0 }), createdAt: Type.String(), updatedAt: Type.String() }), activeTurn: Type.Optional(Type.Object({ id: Type.String({ minLength: 1 }), sessionId: Type.String({ minLength: 1 }), status: Type.Union([Type.Literal("queued"), Type.Literal("running"), Type.Literal("waiting_approval"), Type.Literal("waiting_input"), Type.Literal("completed"), Type.Literal("interrupted"), Type.Literal("failed"), Type.Literal("canceled")]), admission: Type.Union([Type.Literal("reject_if_busy"), Type.Literal("queue")]), queuePosition: Type.Optional(Type.Integer({ minimum: 1 })), effectivePermissionMode: Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")]), idempotencyKey: Type.Optional(Type.String()), startedAt: Type.Optional(Type.String()), endedAt: Type.Optional(Type.String()), error: Type.Optional(Type.Object({ code: Type.String({ minLength: 1 }), message: Type.String(), retriable: Type.Boolean(), traceId: Type.String(), details: Type.Optional(Type.Unknown()) })) })), queuedTurns: Type.Array(Type.Object({ id: Type.String({ minLength: 1 }), sessionId: Type.String({ minLength: 1 }), status: Type.Union([Type.Literal("queued"), Type.Literal("running"), Type.Literal("waiting_approval"), Type.Literal("waiting_input"), Type.Literal("completed"), Type.Literal("interrupted"), Type.Literal("failed"), Type.Literal("canceled")]), admission: Type.Union([Type.Literal("reject_if_busy"), Type.Literal("queue")]), queuePosition: Type.Optional(Type.Integer({ minimum: 1 })), effectivePermissionMode: Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")]), idempotencyKey: Type.Optional(Type.String()), startedAt: Type.Optional(Type.String()), endedAt: Type.Optional(Type.String()), error: Type.Optional(Type.Object({ code: Type.String({ minLength: 1 }), message: Type.String(), retriable: Type.Boolean(), traceId: Type.String(), details: Type.Optional(Type.Unknown()) })) })), items: Type.Array(Type.Object({ id: Type.String({ minLength: 1 }), turnId: Type.String({ minLength: 1 }), itemType: Type.Union([Type.Literal("message"), Type.Literal("tool"), Type.Literal("compaction")]), status: Type.Union([Type.Literal("streaming"), Type.Literal("completed")]), sequence: Type.Optional(Type.Integer({ minimum: 1 })), createdAt: Type.String(), parentToolCallId: Type.Optional(Type.String()), nestedParentToolCallId: Type.Optional(Type.String()), agentName: Type.Optional(Type.String()), content: Type.Unknown() })), activeItems: Type.Array(Type.Object({ id: Type.String({ minLength: 1 }), turnId: Type.String({ minLength: 1 }), itemType: Type.Union([Type.Literal("message"), Type.Literal("tool"), Type.Literal("compaction")]), status: Type.Union([Type.Literal("streaming"), Type.Literal("completed")]), sequence: Type.Optional(Type.Integer({ minimum: 1 })), createdAt: Type.String(), parentToolCallId: Type.Optional(Type.String()), nestedParentToolCallId: Type.Optional(Type.String()), agentName: Type.Optional(Type.String()), content: Type.Unknown() })), pendingApprovals: Type.Array(Type.Object({ id: Type.String({ minLength: 1 }), sessionId: Type.String({ minLength: 1 }), turnId: Type.String({ minLength: 1 }), kind: Type.Union([Type.Literal("tool"), Type.Literal("plan"), Type.Literal("goal")]), summary: Type.String(), expiresAt: Type.String(), revision: Type.Integer({ minimum: 0 }), toolName: Type.Optional(Type.String()), risk: Type.Optional(Type.Union([Type.Literal("low"), Type.Literal("medium"), Type.Literal("high")])), agentName: Type.Optional(Type.String()), parentToolCallId: Type.Optional(Type.String()), nestedParentToolCallId: Type.Optional(Type.String()), title: Type.Optional(Type.String()), question: Type.Optional(Type.String()), artifact: Type.Optional(Type.Object({ relativePath: Type.String(), sha256: Type.String(), sizeBytes: Type.Integer({ minimum: 0 }) })), allowedDecisions: Type.Array(Type.Union([Type.Literal("allow-once"), Type.Literal("allow-session"), Type.Literal("deny"), Type.Literal("approve"), Type.Literal("reject")]), { minItems: 1 }), allowedPermissionModes: Type.Optional(Type.Array(Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")]))) })), pendingInputs: Type.Array(Type.Object({ id: Type.String({ minLength: 1 }), sessionId: Type.String({ minLength: 1 }), turnId: Type.String({ minLength: 1 }), expiresAt: Type.String(), agentName: Type.Optional(Type.String()), parentToolCallId: Type.Optional(Type.String()), nestedParentToolCallId: Type.Optional(Type.String()), questions: Type.Array(Type.Object({ id: Type.String({ minLength: 1 }), question: Type.String(), options: Type.Array(Type.String()), multiSelect: Type.Boolean() }), { minItems: 1 }) })), hasMoreHistory: Type.Boolean(), cursor: Type.Object({ epoch: Type.String({ minLength: 1 }), sequence: Type.Integer({ minimum: 0 }) }), revision: Type.Integer({ minimum: 0 }), generatedAt: Type.String() });
export type SessionSnapshot = Static<typeof SessionSnapshot>;

export const ApprovalRequest = Type.Object({ id: Type.String({ minLength: 1 }), sessionId: Type.String({ minLength: 1 }), turnId: Type.String({ minLength: 1 }), kind: Type.Union([Type.Literal("tool"), Type.Literal("plan"), Type.Literal("goal")]), summary: Type.String(), expiresAt: Type.String(), revision: Type.Integer({ minimum: 0 }), toolName: Type.Optional(Type.String()), risk: Type.Optional(Type.Union([Type.Literal("low"), Type.Literal("medium"), Type.Literal("high")])), agentName: Type.Optional(Type.String()), parentToolCallId: Type.Optional(Type.String()), nestedParentToolCallId: Type.Optional(Type.String()), title: Type.Optional(Type.String()), question: Type.Optional(Type.String()), artifact: Type.Optional(Type.Object({ relativePath: Type.String(), sha256: Type.String(), sizeBytes: Type.Integer({ minimum: 0 }) })), allowedDecisions: Type.Array(Type.Union([Type.Literal("allow-once"), Type.Literal("allow-session"), Type.Literal("deny"), Type.Literal("approve"), Type.Literal("reject")]), { minItems: 1 }), allowedPermissionModes: Type.Optional(Type.Array(Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")]))) });
export type ApprovalRequest = Static<typeof ApprovalRequest>;

export const ApprovalResponse = Type.Object({ approvalId: Type.String({ minLength: 1 }), decision: Type.Union([Type.Literal("allow-once"), Type.Literal("allow-session"), Type.Literal("deny"), Type.Literal("approve"), Type.Literal("reject")]), permissionMode: Type.Optional(Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")])), context: Type.Object({ requestId: Type.String({ minLength: 1 }), idempotencyKey: Type.Optional(Type.String({ minLength: 1 })), expectedRevision: Type.Optional(Type.Integer({ minimum: 0 })), traceparent: Type.Optional(Type.String()) }) });
export type ApprovalResponse = Static<typeof ApprovalResponse>;

export const ApprovalResult = Type.Object({ approvalId: Type.String({ minLength: 1 }), status: Type.Union([Type.Literal("resolved"), Type.Literal("expired"), Type.Literal("canceled")]), decision: Type.Optional(Type.Union([Type.Literal("allow-once"), Type.Literal("allow-session"), Type.Literal("deny"), Type.Literal("approve"), Type.Literal("reject")])), permissionMode: Type.Optional(Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")])), alreadyResolved: Type.Boolean(), revision: Type.Integer({ minimum: 0 }) });
export type ApprovalResult = Static<typeof ApprovalResult>;

export const InputRequest = Type.Object({ id: Type.String({ minLength: 1 }), sessionId: Type.String({ minLength: 1 }), turnId: Type.String({ minLength: 1 }), expiresAt: Type.String(), agentName: Type.Optional(Type.String()), parentToolCallId: Type.Optional(Type.String()), nestedParentToolCallId: Type.Optional(Type.String()), questions: Type.Array(Type.Object({ id: Type.String({ minLength: 1 }), question: Type.String(), options: Type.Array(Type.String()), multiSelect: Type.Boolean() }), { minItems: 1 }) });
export type InputRequest = Static<typeof InputRequest>;

export const InputResponse = Type.Object({ inputId: Type.String({ minLength: 1 }), answers: Type.Array(Type.Union([Type.Array(Type.String()), Type.Null()])), context: Type.Object({ requestId: Type.String({ minLength: 1 }), idempotencyKey: Type.Optional(Type.String({ minLength: 1 })), expectedRevision: Type.Optional(Type.Integer({ minimum: 0 })), traceparent: Type.Optional(Type.String()) }) });
export type InputResponse = Static<typeof InputResponse>;

export const Attachment = Type.Object({ id: Type.String({ minLength: 1 }), sessionId: Type.String({ minLength: 1 }), name: Type.String(), mimeType: Type.String(), sizeBytes: Type.Integer({ minimum: 0 }), sha256: Type.String({ minLength: 64, maxLength: 64 }), status: Type.Union([Type.Literal("pending"), Type.Literal("ready"), Type.Literal("expired"), Type.Literal("rejected")]), expiresAt: Type.String() });
export type Attachment = Static<typeof Attachment>;

export const HostSummary = Type.Object({ id: Type.String({ minLength: 1 }), label: Type.String(), status: Type.Union([Type.Literal("online"), Type.Literal("offline")]), lastSeenAt: Type.String(), protocolVersion: Type.String() });
export type HostSummary = Static<typeof HostSummary>;

export const ProjectSummary = Type.Object({ id: Type.String({ minLength: 1 }), label: Type.String(), archived: Type.Boolean() });
export type ProjectSummary = Static<typeof ProjectSummary>;

export const InitializeParams = Type.Object({ protocolVersion: Type.String({ minLength: 1 }), client: Type.Object({ name: Type.String(), version: Type.String() }), bindings: Type.Array(Type.Union([Type.Literal("RACP-WS"), Type.Literal("RACP-HTTP"), Type.Literal("RACP-GRPC")])), capabilities: Type.Object({ eventReplay: Type.Optional(Type.Boolean()), approvals: Type.Optional(Type.Boolean()), inputRequests: Type.Optional(Type.Boolean()), attachments: Type.Optional(Type.Boolean()), turnQueue: Type.Optional(Type.Boolean()), hostEvents: Type.Optional(Type.Boolean()), history: Type.Optional(Type.Boolean()), toolRelay: Type.Optional(Type.Boolean()), terminal: Type.Optional(Type.Boolean()) }), maxReceiveBytes: Type.Optional(Type.Integer({ minimum: 1 })) });
export type InitializeParams = Static<typeof InitializeParams>;

export const InitializeResult = Type.Object({ protocolVersion: Type.String({ minLength: 1 }), server: Type.Object({ name: Type.String(), version: Type.String(), hostId: Type.Optional(Type.String({ minLength: 1 })) }), connectionId: Type.String({ minLength: 1 }), principal: Type.Object({ subject: Type.String({ minLength: 1 }), roles: Type.Array(Type.Union([Type.Literal("viewer"), Type.Literal("controller"), Type.Literal("approver"), Type.Literal("owner")])) }), capabilities: Type.Object({ eventReplay: Type.Boolean(), snapshot: Type.Boolean(), approvals: Type.Boolean(), inputRequests: Type.Boolean(), attachments: Type.Boolean(), serverRequests: Type.Boolean(), turnQueue: Type.Boolean(), hostEvents: Type.Boolean(), history: Type.Boolean(), remoteHostProfile: Type.Boolean(), toolRelay: Type.Boolean(), terminal: Type.Boolean(), workspaceTools: Type.Optional(Type.Boolean()), workspaceFiles: Type.Optional(Type.Boolean()), workspacePluginFiles: Type.Optional(Type.Boolean()), notifications: Type.Boolean(), bindings: Type.Array(Type.Union([Type.Literal("RACP-WS"), Type.Literal("RACP-HTTP"), Type.Literal("RACP-GRPC")])) }), limits: Type.Object({ maxFrameBytes: Type.Integer({ minimum: 1 }), maxPromptBytes: Type.Integer({ minimum: 1 }), maxAttachmentBytes: Type.Integer({ minimum: 1 }), maxSubscriptionsPerConnection: Type.Integer({ minimum: 1 }), maxQueuedTurnsPerSession: Type.Integer({ minimum: 0 }), replayWindowEvents: Type.Integer({ minimum: 1 }), replayWindowMs: Type.Integer({ minimum: 1 }), maxConnectedClients: Type.Integer({ minimum: 1 }), terminalReplayRingBytes: Type.Integer({ minimum: 0 }), maxOpenTerminalsPerSession: Type.Integer({ minimum: 0 }) }), policy: Type.Object({ remoteMaxPermissionMode: Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")]), applyCeilingToPairedDevices: Type.Boolean(), approvalLifetimeMs: Type.Integer({ minimum: 1 }) }) });
export type InitializeResult = Static<typeof InitializeResult>;

export const RemoteError = Type.Object({ code: Type.String({ minLength: 1 }), message: Type.String(), retriable: Type.Boolean(), traceId: Type.String(), details: Type.Optional(Type.Unknown()) });
export type RemoteError = Static<typeof RemoteError>;

export const Limits = Type.Object({ maxFrameBytes: Type.Integer({ minimum: 1 }), maxPromptBytes: Type.Integer({ minimum: 1 }), maxAttachmentBytes: Type.Integer({ minimum: 1 }), maxSubscriptionsPerConnection: Type.Integer({ minimum: 1 }), maxQueuedTurnsPerSession: Type.Integer({ minimum: 0 }), replayWindowEvents: Type.Integer({ minimum: 1 }), replayWindowMs: Type.Integer({ minimum: 1 }), maxConnectedClients: Type.Integer({ minimum: 1 }), terminalReplayRingBytes: Type.Integer({ minimum: 0 }), maxOpenTerminalsPerSession: Type.Integer({ minimum: 0 }) });
export type Limits = Static<typeof Limits>;

export const Policy = Type.Object({ remoteMaxPermissionMode: Type.Union([Type.Literal("ask"), Type.Literal("accept-edits"), Type.Literal("auto")]), applyCeilingToPairedDevices: Type.Boolean(), approvalLifetimeMs: Type.Integer({ minimum: 1 }) });
export type Policy = Static<typeof Policy>;

export const DeviceSummary = Type.Object({ deviceId: Type.String({ minLength: 1 }), label: Type.String(), roles: Type.Array(Type.Union([Type.Literal("viewer"), Type.Literal("controller"), Type.Literal("approver"), Type.Literal("owner")])), createdAt: Type.String(), lastSeenAt: Type.Optional(Type.String()), revokedAt: Type.Optional(Type.String()) });
export type DeviceSummary = Static<typeof DeviceSummary>;

export const IssuePairingParams = Type.Object({ roles: Type.Optional(Type.Array(Type.Union([Type.Literal("viewer"), Type.Literal("controller"), Type.Literal("approver"), Type.Literal("owner")]), { minItems: 1, maxItems: 4 })), lifetimeMs: Type.Optional(Type.Integer({ minimum: 30000, maximum: 600000 })) }, { additionalProperties: false });
export type IssuePairingParams = Static<typeof IssuePairingParams>;

export const IssuePairingResult = Type.Object({ token: Type.String({ minLength: 1 }), expiresAt: Type.String(), roles: Type.Array(Type.Union([Type.Literal("viewer"), Type.Literal("controller"), Type.Literal("approver"), Type.Literal("owner")]), { minItems: 1 }) });
export type IssuePairingResult = Static<typeof IssuePairingResult>;

export const PairResult = Type.Object({ deviceId: Type.String({ minLength: 1 }), deviceToken: Type.String({ minLength: 1 }), roles: Type.Array(Type.Union([Type.Literal("viewer"), Type.Literal("controller"), Type.Literal("approver"), Type.Literal("owner")]), { minItems: 1 }) });
export type PairResult = Static<typeof PairResult>;

export const CompletionMessage = Type.Object({ role: Type.Union([Type.Literal("system"), Type.Literal("user"), Type.Literal("assistant")]), content: Type.String() }, { additionalProperties: false });
export type CompletionMessage = Static<typeof CompletionMessage>;

export const CompletionStreamParams = Type.Object({ context: Type.Object({ requestId: Type.String({ minLength: 1 }), idempotencyKey: Type.String({ minLength: 1 }), expectedRevision: Type.Optional(Type.Integer({ minimum: 0 })), traceparent: Type.Optional(Type.String()) }), class: Type.Union([Type.Literal("fast"), Type.Literal("smart")]), messages: Type.Array(Type.Object({ role: Type.Union([Type.Literal("system"), Type.Literal("user"), Type.Literal("assistant")]), content: Type.String() }, { additionalProperties: false }), { minItems: 1 }), maxTokens: Type.Optional(Type.Integer({ minimum: 1 })), app: Type.Optional(Type.String({ minLength: 1 })) }, { additionalProperties: false });
export type CompletionStreamParams = Static<typeof CompletionStreamParams>;

export const CompletionStreamResult = Type.Object({ streamId: Type.String({ minLength: 1 }) }, { additionalProperties: false });
export type CompletionStreamResult = Static<typeof CompletionStreamResult>;

export const CompletionDeltaParams = Type.Object({ streamId: Type.String({ minLength: 1 }), text: Type.Optional(Type.String()), finish: Type.Optional(Type.Union([Type.Literal("stop"), Type.Literal("length"), Type.Literal("cancelled"), Type.Literal("error")])), error: Type.Optional(Type.Object({ code: Type.String({ minLength: 1 }), message: Type.String(), retriable: Type.Boolean(), traceId: Type.String(), details: Type.Optional(Type.Unknown()) })) }, { additionalProperties: false });
export type CompletionDeltaParams = Static<typeof CompletionDeltaParams>;

export const CompletionCancelParams = Type.Object({ context: Type.Object({ requestId: Type.String({ minLength: 1 }), idempotencyKey: Type.Optional(Type.String({ minLength: 1 })), expectedRevision: Type.Optional(Type.Integer({ minimum: 0 })), traceparent: Type.Optional(Type.String()) }), streamId: Type.String({ minLength: 1 }) }, { additionalProperties: false });
export type CompletionCancelParams = Static<typeof CompletionCancelParams>;

export const CompletionCancelResult = Type.Object({ cancelled: Type.Boolean() }, { additionalProperties: false });
export type CompletionCancelResult = Static<typeof CompletionCancelResult>;

/** Every $def by name; JSON.stringify of each equals the hub schema's $defs entry. */
export const DEFS = { WorkspacePluginFilesRequest, WorkspacePluginFilesResult, RequestContext, Session, Turn, Cursor, EventEnvelope, ItemSummary, SessionSnapshot, ApprovalRequest, ApprovalResponse, ApprovalResult, InputRequest, InputResponse, Attachment, HostSummary, ProjectSummary, InitializeParams, InitializeResult, RemoteError, Limits, Policy, DeviceSummary, IssuePairingParams, IssuePairingResult, PairResult, CompletionMessage, CompletionStreamParams, CompletionStreamResult, CompletionDeltaParams, CompletionCancelParams, CompletionCancelResult } as const;

/** `x-methods` catalog as authored in the hub. */
export const METHODS = {
  "connection/initialize": {
    "role": "authenticated",
    "profile": "v1",
    "mutation": false,
    "params": "InitializeParams",
    "result": "InitializeResult",
    "spec": "§3"
  },
  "connection/ping": {
    "role": "authenticated",
    "profile": "v1",
    "mutation": false
  },
  "host/list": {
    "role": "authenticated",
    "profile": "v1",
    "mutation": false,
    "result": "HostSummary[]",
    "spec": "§7.7; Gateway only, a direct Host answers METHOD_NOT_FOUND"
  },
  "project/list": {
    "role": "viewer",
    "profile": "v1",
    "mutation": false,
    "result": "ProjectSummary[]",
    "spec": "§7.7"
  },
  "session/list": {
    "role": "viewer",
    "profile": "v1",
    "mutation": false
  },
  "session/get": {
    "role": "viewer",
    "profile": "v1",
    "mutation": false
  },
  "session/create": {
    "role": "controller",
    "profile": "v1",
    "mutation": true
  },
  "session/attach": {
    "role": "viewer",
    "profile": "v1",
    "mutation": false,
    "spec": "§7.1; result carries Session + SessionSnapshot"
  },
  "session/history": {
    "role": "viewer",
    "profile": "v1",
    "mutation": false,
    "spec": "§7.6; result { items: ItemSummary[], hasMore, revision }, limit <= 200"
  },
  "events/subscribe": {
    "role": "viewer",
    "profile": "v1",
    "mutation": false,
    "spec": "§7.2; from a Cursor"
  },
  "events/unsubscribe": {
    "role": "viewer",
    "profile": "v1",
    "mutation": false
  },
  "events/ack": {
    "role": "viewer",
    "profile": "v1",
    "mutation": false
  },
  "turn/start": {
    "role": "controller",
    "profile": "v1",
    "mutation": true,
    "spec": "§7.3; admission result with Turn + Cursor, not the model answer"
  },
  "turn/get": {
    "role": "viewer",
    "profile": "v1",
    "mutation": false
  },
  "turn/stop": {
    "role": "controller",
    "profile": "v1",
    "mutation": true,
    "spec": "§7.4; idempotent"
  },
  "turn/interrupt": {
    "role": "controller",
    "profile": "v1",
    "mutation": true,
    "spec": "§7.4; idempotent"
  },
  "turn/cancel": {
    "role": "controller",
    "profile": "v1",
    "mutation": true,
    "spec": "§7.4; idempotent"
  },
  "turn/prioritize": {
    "role": "controller",
    "profile": "v1",
    "mutation": true
  },
  "approval/respond": {
    "role": "approver",
    "profile": "v1",
    "mutation": true,
    "params": "ApprovalResponse",
    "result": "ApprovalResult",
    "spec": "§7.5"
  },
  "input/respond": {
    "role": "controller",
    "profile": "v1",
    "mutation": true,
    "params": "InputResponse",
    "spec": "§7.5"
  },
  "attachment/create": {
    "role": "controller",
    "profile": "v1",
    "mutation": true,
    "spec": "§10"
  },
  "attachment/complete": {
    "role": "controller",
    "profile": "v1",
    "mutation": true,
    "spec": "§10"
  },
  "tools/advertise": {
    "role": "owner",
    "profile": "v1",
    "mutation": true
  },
  "session/revoke": {
    "role": "owner",
    "profile": "v1",
    "mutation": true
  },
  "session/archive": {
    "role": "owner",
    "profile": "v1",
    "mutation": true
  },
  "session/configure": {
    "role": "controller",
    "profile": "remote-host (v1.1)",
    "mutation": true
  },
  "session/fork": {
    "role": "controller",
    "profile": "remote-host (v1.1)",
    "mutation": true
  },
  "session/rename": {
    "role": "controller",
    "profile": "remote-host (v1.1)",
    "mutation": true
  },
  "session/deriveTitle": {
    "role": "controller",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "spec": "result { updated }"
  },
  "session/delete": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": true
  },
  "session/compact": {
    "role": "controller",
    "profile": "remote-host (v1.1)",
    "mutation": true
  },
  "workspace/list": {
    "role": "viewer",
    "profile": "remote-host (v1.1)",
    "mutation": false
  },
  "workspace/read": {
    "role": "viewer",
    "profile": "remote-host (v1.1)",
    "mutation": false
  },
  "workspace/diff": {
    "role": "viewer",
    "profile": "remote-host (v1.1)",
    "mutation": false
  },
  "workspace/toolExecute": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "spec": "§6.2.1"
  },
  "workspace/toolAbort": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "spec": "§6.2.1"
  },
  "workspace/toolShell": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": false,
    "spec": "§6.2.1"
  },
  "workspace/files": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": false,
    "spec": "§6.2.1"
  },
  "workspace/pluginFiles": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": false,
    "params": "WorkspacePluginFilesRequest",
    "result": "WorkspacePluginFilesResult",
    "spec": "§6.2.1"
  },
  "terminal/open": {
    "role": "controller",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "spec": "Role is the minimum only. Non-owners also need the per-device 'terminal' scope, granted only by the owner, default none (ADR 0007; desktop security spec §4.1, §7); else FORBIDDEN"
  },
  "terminal/input": {
    "role": "controller",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "spec": "Role is the minimum only. Non-owners also need the per-device 'terminal' scope, granted only by the owner, default none (ADR 0007; desktop security spec §4.1, §7); else FORBIDDEN"
  },
  "terminal/resize": {
    "role": "controller",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "spec": "Role is the minimum only. Non-owners also need the per-device 'terminal' scope, granted only by the owner, default none (ADR 0007; desktop security spec §4.1, §7); else FORBIDDEN"
  },
  "terminal/close": {
    "role": "controller",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "spec": "Role is the minimum only. Non-owners also need the per-device 'terminal' scope, granted only by the owner, default none (ADR 0007; desktop security spec §4.1, §7); else FORBIDDEN"
  },
  "connection/pair": {
    "role": "authenticated",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "result": "PairResult",
    "spec": "only on a pairing connection (ppt1. bearer)"
  },
  "project/register": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": true
  },
  "project/browse": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": false
  },
  "device/issuePairing": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "params": "IssuePairingParams",
    "result": "IssuePairingResult",
    "spec": "phone pairing, ADR slyy-gateway-mode"
  },
  "device/list": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": false,
    "spec": "DeviceSummary items; never token hashes"
  },
  "device/revoke": {
    "role": "owner",
    "profile": "remote-host (v1.1)",
    "mutation": true,
    "spec": "closes the device's connections with 4401"
  },
  "completion/stream": {
    "role": "controller",
    "profile": "v1",
    "mutation": true,
    "params": "CompletionStreamParams",
    "result": "CompletionStreamResult",
    "spec": "hub specs/001: context.idempotencyKey required (same key, same streamId); classes fast, smart; max 4 open streams per device (RATE_LIMITED). Older servers answer METHOD_NOT_FOUND"
  },
  "completion/cancel": {
    "role": "controller",
    "profile": "v1",
    "mutation": true,
    "params": "CompletionCancelParams",
    "result": "CompletionCancelResult",
    "spec": "hub specs/001"
  }
} as const;

export const SERVER_REQUESTS = {
  "approval/request": {
    "params": "{ approval: ApprovalRequest }",
    "result": "ApprovalResponse",
    "spec": "§9.1"
  },
  "input/request": {
    "params": "InputRequest",
    "result": "InputResponse",
    "spec": "§9"
  },
  "tool/execute": {
    "spec": "§9.4 relayed tool execution"
  }
} as const;

export const NOTIFICATIONS = {
  "session/event": {
    "direction": "server->client",
    "params": "EventEnvelope",
    "spec": "§5.3"
  },
  "events/closed": {
    "direction": "server->client",
    "params": "{ subscriptionId, error: RemoteError, cursor: Cursor }",
    "spec": "§8, §14a"
  },
  "notifications/initialized": {
    "direction": "client->server",
    "params": null,
    "spec": "§3"
  },
  "completion/delta": {
    "direction": "server->client",
    "params": "CompletionDeltaParams",
    "spec": "hub specs/001: zero or more deltas with text, then exactly one with finish; error only with finish=error"
  }
} as const;

export const ERRORS = {
  "envelope": "JSON-RPC error.data = RemoteError. error.code: -32601 METHOD_NOT_FOUND, -32602 INVALID_ARGUMENT, -32000 every other code.",
  "codes": {
    "UNAUTHORIZED": false,
    "FORBIDDEN": false,
    "PROTOCOL_MISMATCH": false,
    "METHOD_NOT_FOUND": false,
    "INVALID_ARGUMENT": false,
    "NOT_FOUND": false,
    "AGENT_UNAVAILABLE": true,
    "AGENT_BUSY": false,
    "CONFLICT": true,
    "IDEMPOTENCY_CONFLICT": false,
    "CURSOR_EXPIRED": false,
    "CLIENT_TOO_SLOW": true,
    "APPROVAL_EXPIRED": false,
    "APPROVAL_STALE": false,
    "PAYLOAD_TOO_LARGE": false,
    "RATE_LIMITED": true,
    "TOOL_FAILED": false,
    "PAIRING_FAILED": false,
    "PAIRING_TOKEN_EXPIRED": false,
    "CAPABILITY_UNAVAILABLE": false,
    "REMOTE_PATH_NOT_FOUND": false,
    "REMOTE_PATH_FORBIDDEN": false,
    "INTERNAL": "maybe"
  },
  "codes_note": "value = retriable",
  "spec": "§13"
} as const;
