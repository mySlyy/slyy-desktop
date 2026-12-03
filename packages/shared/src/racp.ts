/**
 * PI Remote Agent Control Protocol (RACP) contract.
 *
 * Normative source: `docs/spec/03-runtime/19-remote-agent-control-protocol.md`
 * (D373, amended by D374 and D375). The schemas come from the Slyy hub
 * contract (ADR racp-contract-from-hub): `racp.generated.ts` is generated from
 * the vendored `contracts/racp.v1.schema.json` and this module re-exports it
 * under the historical names. Catalogs and logic below stay hand-written and
 * are tested against the hub catalog.
 *
 * The module is transport-neutral. `RACP-WS` is the normative v1 binding,
 * first deployed over an SSH tunnel; `RACP-HTTP` is the browser profile and
 * unscheduled; `RACP-GRPC` is reserved.
 */
import Type from "typebox";

import * as R from "./racp.generated.js";

import { ErrorCodes } from "./errors.js";
import type { AgentEvent } from "./types.js";

type Static<T extends Type.TSchema> = Type.Static<T>;

// ---------------------------------------------------------------------------
// Versions, bindings, roles
// ---------------------------------------------------------------------------

export const RACP_PROTOCOL_VERSION = "1.0" as const;

export const RACP_BINDINGS = ["RACP-WS", "RACP-HTTP", "RACP-GRPC"] as const;
export type RacpBinding = (typeof RACP_BINDINGS)[number];

/** Bindings a v1 Host may advertise. HTTP and gRPC stay in the enum so the
 * contract does not drift while their milestones are unscheduled. */
export const RACP_SHIPPED_BINDINGS: readonly RacpBinding[] = ["RACP-WS"];

export const RACP_WS_SUBPROTOCOL = "pi-racp.v1.jsonrpc" as const;

export const RACP_ROLES = ["viewer", "controller", "approver", "owner"] as const;
export type RacpRole = (typeof RACP_ROLES)[number];

// ---------------------------------------------------------------------------
// Primitive vocabularies
// ---------------------------------------------------------------------------


export const RACP_PERMISSION_MODES = ["ask", "accept-edits", "auto"] as const;
export type RacpPermissionMode = (typeof RACP_PERMISSION_MODES)[number];
export const RacpPermissionModeSchema = R.Session.properties.permissionMode;

export const RACP_SESSION_MODES = ["agent", "plan", "goal"] as const;
export type RacpSessionMode = (typeof RACP_SESSION_MODES)[number];
export const RacpSessionModeSchema = R.Session.properties.mode;

export const RACP_SESSION_STATUSES = [
  "idle",
  "running",
  "waiting_permission",
  "aborted",
  "error",
] as const;
export type RacpSessionStatus = (typeof RACP_SESSION_STATUSES)[number];
export const RacpSessionStatusSchema = R.Session.properties.status;

export const RACP_PLANNING_STATES = ["inactive", "planning", "awaiting_approval"] as const;
export type RacpPlanningState = (typeof RACP_PLANNING_STATES)[number];
export const RacpPlanningStateSchema = R.Session.properties.planningState;

export const RACP_TURN_STATUSES = [
  "queued",
  "running",
  "waiting_approval",
  "waiting_input",
  "completed",
  "interrupted",
  "failed",
  "canceled",
] as const;
export type RacpTurnStatus = (typeof RACP_TURN_STATUSES)[number];
export const RacpTurnStatusSchema = R.Turn.properties.status;

/** Statuses in which a turn still occupies the session. */
export const RACP_ACTIVE_TURN_STATUSES: readonly RacpTurnStatus[] = [
  "running",
  "waiting_approval",
  "waiting_input",
];

export const RACP_TURN_ADMISSIONS = ["reject_if_busy", "queue"] as const;
export type RacpTurnAdmission = (typeof RACP_TURN_ADMISSIONS)[number];
export const RacpTurnAdmissionSchema = R.Turn.properties.admission;

export const RACP_ITEM_TYPES = ["message", "tool", "compaction"] as const;
export type RacpItemType = (typeof RACP_ITEM_TYPES)[number];
export const RacpItemTypeSchema = R.ItemSummary.properties.itemType;

// ---------------------------------------------------------------------------
// Request context
// ---------------------------------------------------------------------------

export const RacpRequestContextSchema = R.RequestContext;
export type RacpRequestContext = Static<typeof RacpRequestContextSchema>;

export const WorkspaceFilesRequestSchema = Type.Object({
  path: Type.String({ minLength: 1, maxLength: 4096 }),
  operation: Type.Union([Type.Literal("list"), Type.Literal("read"), Type.Literal("index"), Type.Literal("resolve"), Type.Literal("image"), Type.Literal("diff"), Type.Literal("instructions")]),
  ref: Type.Optional(Type.String({ maxLength: 4096 })),
  mimeType: Type.Optional(Type.String({ maxLength: 256 })),
}, { additionalProperties: false });
export type WorkspaceFilesRequest = Static<typeof WorkspaceFilesRequestSchema>;

/** Plugin reads carry the admitted read scope; no remote write operation exists. */
export const WorkspacePluginFilesRequestSchema = R.WorkspacePluginFilesRequest;
export type WorkspacePluginFilesRequest = Static<typeof WorkspacePluginFilesRequestSchema>;

export const WorkspacePluginFilesResultSchema = R.WorkspacePluginFilesResult;
export type WorkspacePluginFilesResult = Static<typeof WorkspacePluginFilesResultSchema>;

/** Narrow owner-only tool service; model configuration and credentials never cross it. */
export const WorkspaceToolExecuteSchema = Type.Object({
  path: Type.String({ minLength: 1, maxLength: 4096 }),
  sessionId: Type.String({ minLength: 1, maxLength: 256 }),
  turnId: Type.String({ minLength: 1, maxLength: 256 }),
  toolCallId: Type.String({ minLength: 1, maxLength: 256 }),
  toolName: Type.Union([Type.Literal("Read"), Type.Literal("Glob"), Type.Literal("Grep"), Type.Literal("Write"), Type.Literal("Edit"), Type.Literal("Bash")]),
  args: Type.Record(Type.String(), Type.Unknown()),
  timeoutMs: Type.Optional(Type.Integer({ minimum: 1, maximum: 21_600_000 })),
  expectedCommandShellId: Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
  expectedCommandShellDialect: Type.Optional(Type.Union([Type.Literal("posix"), Type.Literal("powershell"), Type.Literal("cmd")])),
}, { additionalProperties: false });
export type WorkspaceToolExecute = Static<typeof WorkspaceToolExecuteSchema>;
export const WorkspaceToolAbortSchema = Type.Object({
  sessionId: Type.String({ minLength: 1, maxLength: 256 }),
  toolCallId: Type.String({ minLength: 1, maxLength: 256 }),
}, { additionalProperties: false });
export type WorkspaceToolAbort = Static<typeof WorkspaceToolAbortSchema>;
export type WorkspaceToolResult = { ok: boolean; content: unknown; isError?: boolean; errorCode?: string; toolCallId?: string };

// ---------------------------------------------------------------------------
// Canonical resources (spec §5)
// ---------------------------------------------------------------------------

export const RacpSessionSchema = R.Session;
export type RacpSession = Static<typeof RacpSessionSchema>;

export const RacpRemoteErrorSchema = R.RemoteError;
export type RacpRemoteError = Static<typeof RacpRemoteErrorSchema>;

export const RacpTurnSchema = R.Turn;
export type RacpTurn = Static<typeof RacpTurnSchema>;

export const RacpCursorSchema = R.Cursor;
export type RacpCursor = Static<typeof RacpCursorSchema>;

export const RACP_EVENT_SCOPES = ["session", "host"] as const;
export const RacpEventScopeSchema = R.EventEnvelope.properties.scope;

export const RACP_EVENT_KINDS = [
  "session.created",
  "session.changed",
  "session.archived",
  "host.changed",
  "turn.queued",
  "turn.started",
  "turn.completed",
  "turn.interrupted",
  "turn.failed",
  "turn.canceled",
  "turn.activity",
  "item.started",
  "item.delta",
  "item.completed",
  "tool.progress",
  "terminal.changed",
  "terminal.output",
  "approval.requested",
  "approval.resolved",
  "input.requested",
  "input.resolved",
  "resync.required",
] as const;
export type RacpEventKind = (typeof RACP_EVENT_KINDS)[number];
export const RacpEventKindSchema = R.EventEnvelope.properties.kind;

/**
 * Ephemeral kinds are delivered live, never sequenced, never replayed, and
 * never counted against the replay window (spec §5.3, §8). Everything else
 * is durable and carries a `sequence`.
 */
export const RACP_EPHEMERAL_EVENT_KINDS: readonly RacpEventKind[] = [
  "turn.activity",
  "item.delta",
  "tool.progress",
  "terminal.output",
];

export function isDurableEventKind(kind: RacpEventKind): boolean {
  return !RACP_EPHEMERAL_EVENT_KINDS.includes(kind);
}

export const RacpEventEnvelopeSchema = R.EventEnvelope;
export type RacpEventEnvelope = Static<typeof RacpEventEnvelopeSchema>;

/**
 * Structural rule that JSON Schema cannot express: a durable event carries
 * `sequence` and no `afterSequence`; an ephemeral event the reverse.
 */
export function eventEnvelopeSequencingIsValid(envelope: RacpEventEnvelope): boolean {
  const durable = isDurableEventKind(envelope.kind);
  const hasSequence = typeof envelope.sequence === "number";
  const hasAfter = typeof envelope.afterSequence === "number";
  return durable ? hasSequence && !hasAfter : hasAfter && !hasSequence;
}

export const RacpItemSummarySchema = R.ItemSummary;
export type RacpItemSummary = Static<typeof RacpItemSummarySchema>;

export const RACP_TOOL_APPROVAL_DECISIONS = ["allow-once", "allow-session", "deny"] as const;
export type RacpToolApprovalDecision = (typeof RACP_TOOL_APPROVAL_DECISIONS)[number];
export const RACP_CONTRACT_APPROVAL_DECISIONS = ["approve", "reject"] as const;
export type RacpContractApprovalDecision = (typeof RACP_CONTRACT_APPROVAL_DECISIONS)[number];
export const RacpApprovalDecisionSchema = R.ApprovalResponse.properties.decision;
export type RacpApprovalDecision = RacpToolApprovalDecision | RacpContractApprovalDecision;

export const RACP_APPROVAL_KINDS = ["tool", "plan", "goal"] as const;
export type RacpApprovalKind = (typeof RACP_APPROVAL_KINDS)[number];

export const RacpApprovalRequestSchema = R.ApprovalRequest;
export type RacpApprovalRequest = Static<typeof RacpApprovalRequestSchema>;

/** The decisions a request of each kind may offer (spec §5.5). */
export function allowedDecisionsAreCoherent(request: RacpApprovalRequest): boolean {
  const toolDecisions = new Set<string>(RACP_TOOL_APPROVAL_DECISIONS);
  const contractDecisions = new Set<string>(RACP_CONTRACT_APPROVAL_DECISIONS);
  if (request.kind === "tool") {
    return (
      request.allowedDecisions.every((decision) => toolDecisions.has(decision)) &&
      request.allowedPermissionModes === undefined
    );
  }
  return (
    request.allowedDecisions.every((decision) => contractDecisions.has(decision)) &&
    Array.isArray(request.allowedPermissionModes) &&
    request.allowedPermissionModes.length > 0
  );
}

export const RacpApprovalResponseSchema = R.ApprovalResponse;
export type RacpApprovalResponse = Static<typeof RacpApprovalResponseSchema>;

export const RacpApprovalResultSchema = R.ApprovalResult;
export type RacpApprovalResult = Static<typeof RacpApprovalResultSchema>;

export const RacpInputRequestSchema = R.InputRequest;
export type RacpInputRequest = Static<typeof RacpInputRequestSchema>;

export const RacpInputResponseSchema = R.InputResponse;
export type RacpInputResponse = Static<typeof RacpInputResponseSchema>;

export const RacpAttachmentSchema = R.Attachment;
export type RacpAttachment = Static<typeof RacpAttachmentSchema>;

export const RacpHostSummarySchema = R.HostSummary;
export type RacpHostSummary = Static<typeof RacpHostSummarySchema>;

export const RacpProjectSummarySchema = R.ProjectSummary;
export type RacpProjectSummary = Static<typeof RacpProjectSummarySchema>;

export const RacpSessionSnapshotSchema = R.SessionSnapshot;
export type RacpSessionSnapshot = Static<typeof RacpSessionSnapshotSchema>;

// ---------------------------------------------------------------------------
// Initialization (spec §3)
// ---------------------------------------------------------------------------

export const RacpClientCapabilitiesSchema = R.InitializeParams.properties.capabilities;

export const RacpServerCapabilitiesSchema = R.InitializeResult.properties.capabilities;
export type RacpServerCapabilities = Static<typeof RacpServerCapabilitiesSchema>;

export const RacpLimitsSchema = R.Limits;
export type RacpLimits = Static<typeof RacpLimitsSchema>;

/** Initial target limits from spec §12 and security §9. */
export const RACP_DEFAULT_LIMITS: RacpLimits = {
  maxFrameBytes: 1024 * 1024,
  maxPromptBytes: 256 * 1024,
  maxAttachmentBytes: 50 * 1024 * 1024,
  maxSubscriptionsPerConnection: 8,
  maxQueuedTurnsPerSession: 8,
  replayWindowEvents: 10_000,
  replayWindowMs: 24 * 60 * 60 * 1000,
  maxConnectedClients: 16,
  terminalReplayRingBytes: 128 * 1024,
  maxOpenTerminalsPerSession: 2,
};

export const RacpPolicySchema = R.Policy;
export type RacpPolicy = Static<typeof RacpPolicySchema>;

/** Local approval lifetime: frozen decision 17, 120 seconds then deny. */
export const RACP_LOCAL_APPROVAL_LIFETIME_MS = 120_000;
/** Default lifetime while a remote subscriber is attached (D375). */
export const RACP_REMOTE_APPROVAL_LIFETIME_MS = 30 * 60 * 1000;

export const RACP_DEFAULT_POLICY: RacpPolicy = {
  remoteMaxPermissionMode: "ask",
  applyCeilingToPairedDevices: false,
  approvalLifetimeMs: RACP_REMOTE_APPROVAL_LIFETIME_MS,
};

export const RacpInitializeParamsSchema = R.InitializeParams;
export type RacpInitializeParams = Static<typeof RacpInitializeParamsSchema>;

export const RacpInitializeResultSchema = R.InitializeResult;
export type RacpInitializeResult = Static<typeof RacpInitializeResultSchema>;

/**
 * Major/minor compatibility (spec §3): the same major is compatible, a
 * different major is `PROTOCOL_MISMATCH`.
 */
export function protocolVersionsCompatible(server: string, client: string): boolean {
  const major = (value: string) => value.split(".")[0];
  return major(server) === major(client) && /^\d+\.\d+$/.test(client);
}

// ---------------------------------------------------------------------------
// Operation catalog (spec §6)
// ---------------------------------------------------------------------------

export type RacpOperationRole = RacpRole | "authenticated";

export type RacpOperationSpec = {
  role: RacpOperationRole;
  /** `v1` ships first; `remote-host` is the v1.1 profile required by rollout R2. */
  profile: "v1" | "remote-host";
  mutation: boolean;
};

export const RACP_OPERATIONS = {
  "connection/initialize": { role: "authenticated", profile: "v1", mutation: false },
  "connection/ping": { role: "authenticated", profile: "v1", mutation: false },
  "host/list": { role: "authenticated", profile: "v1", mutation: false },
  "project/list": { role: "viewer", profile: "v1", mutation: false },
  "session/list": { role: "viewer", profile: "v1", mutation: false },
  "session/get": { role: "viewer", profile: "v1", mutation: false },
  "session/create": { role: "controller", profile: "v1", mutation: true },
  "session/attach": { role: "viewer", profile: "v1", mutation: false },
  "session/history": { role: "viewer", profile: "v1", mutation: false },
  "events/subscribe": { role: "viewer", profile: "v1", mutation: false },
  "events/unsubscribe": { role: "viewer", profile: "v1", mutation: false },
  "events/ack": { role: "viewer", profile: "v1", mutation: false },
  "turn/start": { role: "controller", profile: "v1", mutation: true },
  "turn/get": { role: "viewer", profile: "v1", mutation: false },
  "turn/stop": { role: "controller", profile: "v1", mutation: true },
  "turn/interrupt": { role: "controller", profile: "v1", mutation: true },
  "turn/cancel": { role: "controller", profile: "v1", mutation: true },
  "turn/prioritize": { role: "controller", profile: "v1", mutation: true },
  "approval/respond": { role: "approver", profile: "v1", mutation: true },
  "input/respond": { role: "controller", profile: "v1", mutation: true },
  "attachment/create": { role: "controller", profile: "v1", mutation: true },
  "attachment/complete": { role: "controller", profile: "v1", mutation: true },
  "tools/advertise": { role: "owner", profile: "v1", mutation: true },
  "session/revoke": { role: "owner", profile: "v1", mutation: true },
  "session/archive": { role: "owner", profile: "v1", mutation: true },
  "session/configure": { role: "controller", profile: "remote-host", mutation: true },
  "session/fork": { role: "controller", profile: "remote-host", mutation: true },
  "session/rename": { role: "controller", profile: "remote-host", mutation: true },
  /** The Host's own deterministic first-prompt title; never a controller choice. */
  "session/deriveTitle": { role: "controller", profile: "remote-host", mutation: true },
  "session/delete": { role: "owner", profile: "remote-host", mutation: true },
  "session/compact": { role: "controller", profile: "remote-host", mutation: true },
  "workspace/list": { role: "viewer", profile: "remote-host", mutation: false },
  "workspace/read": { role: "viewer", profile: "remote-host", mutation: false },
  "workspace/diff": { role: "viewer", profile: "remote-host", mutation: false },
  "workspace/toolExecute": { role: "owner", profile: "remote-host", mutation: true },
  "workspace/toolAbort": { role: "owner", profile: "remote-host", mutation: true },
  "workspace/toolShell": { role: "owner", profile: "remote-host", mutation: false },
  "workspace/files": { role: "owner", profile: "remote-host", mutation: false },
  "workspace/pluginFiles": { role: "owner", profile: "remote-host", mutation: false },
  "terminal/open": { role: "controller", profile: "remote-host", mutation: true },
  "terminal/input": { role: "controller", profile: "remote-host", mutation: true },
  "terminal/resize": { role: "controller", profile: "remote-host", mutation: true },
  "terminal/close": { role: "controller", profile: "remote-host", mutation: true },
  /** Exchange a single-use pairing token for a device credential (security §3.4). */
  "connection/pair": { role: "authenticated", profile: "remote-host", mutation: true },
  /** Register a Host directory as a project; the Host canonicalizes and validates the path. */
  "project/register": { role: "owner", profile: "remote-host", mutation: true },
  /** List directories under a Host path, for the remote folder picker; bounded and owner-only. */
  "project/browse": { role: "owner", profile: "remote-host", mutation: false },
  /** Mint a single-use pairing token whose device gets the roles the owner chose (e.g. a phone). */
  "device/issuePairing": { role: "owner", profile: "remote-host", mutation: true },
  /** Paired devices without credential material, for Settings › Devices. */
  "device/list": { role: "owner", profile: "remote-host", mutation: false },
  /** Revoke a device credential and drop its live connections. */
  "device/revoke": { role: "owner", profile: "remote-host", mutation: true },
} as const satisfies Record<string, RacpOperationSpec>;
export type RacpOperation = keyof typeof RACP_OPERATIONS;

/** Server-initiated requests on the WebSocket binding (spec §4.3, §9). */
export const RACP_SERVER_REQUESTS = ["approval/request", "input/request", "tool/execute"] as const;
export type RacpServerRequest = (typeof RACP_SERVER_REQUESTS)[number];

/** Notification method that carries an `EventEnvelope` on the WS binding. */
export const RACP_EVENT_NOTIFICATION = "session/event" as const;
/** Notification the Host sends when it closes one subscription (`CLIENT_TOO_SLOW`, §8). */
export const RACP_SUBSCRIPTION_CLOSED_NOTIFICATION = "events/closed" as const;
/** Client notification that completes initialization (§3). */
export const RACP_INITIALIZED_NOTIFICATION = "notifications/initialized" as const;

/** Bearer scheme prefixes on the upgrade request (security §3.4). */
export const RACP_DEVICE_TOKEN_PREFIX = "pdt1." as const;
export const RACP_PAIRING_TOKEN_PREFIX = "ppt1." as const;

/** Operations the desktop offers locally that RACP reserves but does not expose. */
export const RACP_DEFERRED_OPERATIONS = [
  "turn/override",
  "provider/*",
  "secret/*",
] as const;

const ROLE_RANK: Record<RacpRole, number> = { viewer: 0, controller: 1, approver: 2, owner: 3 };

/**
 * Whether a principal's roles admit an operation. Roles are additive
 * (spec §6.2): `owner` implies every other role, `approver` and
 * `controller` imply `viewer`, but `approver` does not imply `controller`
 * and vice versa.
 */
export function rolesAllowOperation(roles: readonly RacpRole[], operation: RacpOperation): boolean {
  const required = RACP_OPERATIONS[operation].role;
  if (required === "authenticated") return true;
  if (roles.includes("owner")) return true;
  if (required === "viewer") return roles.length > 0;
  return roles.includes(required);
}

export { ROLE_RANK as RACP_ROLE_RANK };

// ---------------------------------------------------------------------------
// HTTP mapping (spec §11.2; browser profile, unscheduled)
// ---------------------------------------------------------------------------

export const RACP_HTTP_ROUTES: Partial<Record<RacpOperation, { method: "GET" | "POST"; path: string }>> = {
  "host/list": { method: "GET", path: "/v1/hosts" },
  "project/list": { method: "GET", path: "/v1/projects" },
  "session/list": { method: "GET", path: "/v1/sessions" },
  "session/create": { method: "POST", path: "/v1/sessions" },
  "session/get": { method: "GET", path: "/v1/sessions/{sessionId}" },
  "session/attach": { method: "POST", path: "/v1/sessions/{sessionId}:attach" },
  "session/history": { method: "GET", path: "/v1/sessions/{sessionId}/history" },
  "turn/start": { method: "POST", path: "/v1/sessions/{sessionId}/turns" },
  "turn/get": { method: "GET", path: "/v1/turns/{turnId}" },
  "turn/stop": { method: "POST", path: "/v1/turns/{turnId}:stop" },
  "turn/interrupt": { method: "POST", path: "/v1/turns/{turnId}:interrupt" },
  "turn/cancel": { method: "POST", path: "/v1/turns/{turnId}:cancel" },
  "turn/prioritize": { method: "POST", path: "/v1/turns/{turnId}:prioritize" },
  "events/subscribe": { method: "GET", path: "/v1/sessions/{sessionId}/events" },
  "approval/respond": { method: "POST", path: "/v1/approvals/{approvalId}:respond" },
  "input/respond": { method: "POST", path: "/v1/inputs/{inputId}:respond" },
};

export const RACP_HTTP_HOST_EVENTS_PATH = "/v1/events" as const;
export const RACP_WS_PATH = "/v1/racp/ws" as const;

// ---------------------------------------------------------------------------
// Cursors (spec §7.2, §11.2)
// ---------------------------------------------------------------------------

/** SSE `id` and `Last-Event-ID` form: `<epoch>:<sequence>`. */
export function formatRacpCursor(cursor: RacpCursor): string {
  return `${cursor.epoch}:${cursor.sequence}`;
}

export function parseRacpCursor(value: string): RacpCursor | null {
  const separator = value.lastIndexOf(":");
  if (separator <= 0) return null;
  const epoch = value.slice(0, separator);
  const sequenceText = value.slice(separator + 1);
  if (!/^\d+$/.test(sequenceText)) return null;
  const sequence = Number(sequenceText);
  if (!Number.isSafeInteger(sequence)) return null;
  return { epoch, sequence };
}

// ---------------------------------------------------------------------------
// Local event mapping (spec §5.3)
// ---------------------------------------------------------------------------

export type RacpEventMapping = {
  kind: RacpEventKind;
  durable: boolean;
  itemType?: RacpItemType;
};

/**
 * Fixed mapping from the shared normalized `AgentEvent` to the RACP kind.
 * `turn.completed` maps to the local `agent_end`, never to `turn_end`, which
 * only closes one model round. The caller says whether the Host recorded the
 * turn as aborted or stopped so `agent_end` becomes `turn.interrupted`.
 */
export function racpKindForAgentEvent(
  type: AgentEvent["type"],
  options: { interrupted?: boolean } = {},
): RacpEventMapping {
  switch (type) {
    case "agent_start":
      return { kind: "turn.started", durable: true };
    case "agent_end":
      return { kind: options.interrupted ? "turn.interrupted" : "turn.completed", durable: true };
    case "error":
      return { kind: "turn.failed", durable: true };
    case "usage":
      return { kind: "turn.activity", durable: false };
    case "turn_start":
    case "turn_end":
    case "status":
      return { kind: "turn.activity", durable: false };
    case "message_start":
      return { kind: "item.started", durable: true, itemType: "message" };
    case "message_update":
      return { kind: "item.delta", durable: false, itemType: "message" };
    case "message_end":
    case "user_message_persisted":
      return { kind: "item.completed", durable: true, itemType: "message" };
    case "tool_start":
      return { kind: "item.started", durable: true, itemType: "tool" };
    case "tool_update":
      return { kind: "tool.progress", durable: false, itemType: "tool" };
    case "tool_end":
      return { kind: "item.completed", durable: true, itemType: "tool" };
    case "compaction_start":
      return { kind: "item.started", durable: true, itemType: "compaction" };
    case "compaction_end":
      return { kind: "item.completed", durable: true, itemType: "compaction" };
    case "planning_state":
      return { kind: "session.changed", durable: true };
    case "tool_permission_request":
      return { kind: "approval.requested", durable: true };
    case "asktool_request":
      return { kind: "input.requested", durable: true };
    default: {
      const exhaustive: never = type;
      throw new Error(`unmapped agent event type: ${String(exhaustive)}`);
    }
  }
}

/** Every local `AgentEvent.type`, for completeness tests and generators. */
export const LOCAL_AGENT_EVENT_TYPES: readonly AgentEvent["type"][] = [
  "agent_start",
  "agent_end",
  "turn_start",
  "turn_end",
  "usage",
  "message_start",
  "message_update",
  "message_end",
  "user_message_persisted",
  "tool_start",
  "tool_update",
  "tool_end",
  "planning_state",
  "tool_permission_request",
  "asktool_request",
  "compaction_start",
  "compaction_end",
  "error",
  "status",
];

// ---------------------------------------------------------------------------
// Remote permission ceiling (spec §7.3, security §4.3)
// ---------------------------------------------------------------------------

const PERMISSION_MODE_RANK: Record<RacpPermissionMode, number> = {
  ask: 0,
  "accept-edits": 1,
  auto: 2,
};

export type RacpCeilingInput = {
  sessionMode: RacpPermissionMode;
  policy: Pick<RacpPolicy, "remoteMaxPermissionMode" | "applyCeilingToPairedDevices">;
  /** True for the SSH-paired desktop device that owns the Host. */
  pairedDevice: boolean;
  /** True when the principal holds `approver` and Host policy lets approvers
   * use the session's own mode. */
  approverOverride: boolean;
};

/**
 * The mode a remote-initiated turn actually runs under: the lower of the
 * session mode and the ceiling, unless the principal is exempt.
 */
export function effectiveRemotePermissionMode(input: RacpCeilingInput): RacpPermissionMode {
  const exempt =
    (input.pairedDevice && !input.policy.applyCeilingToPairedDevices) || input.approverOverride;
  if (exempt) return input.sessionMode;
  const ceiling = input.policy.remoteMaxPermissionMode;
  return PERMISSION_MODE_RANK[input.sessionMode] <= PERMISSION_MODE_RANK[ceiling]
    ? input.sessionMode
    : ceiling;
}

// ---------------------------------------------------------------------------
// Errors (spec §13)
// ---------------------------------------------------------------------------

export type RacpErrorSpec = { retriable: boolean | "maybe" };

export const RACP_ERROR_CODES = {
  UNAUTHORIZED: { retriable: false },
  PAIRING_FAILED: { retriable: false },
  PAIRING_TOKEN_EXPIRED: { retriable: false },
  CAPABILITY_UNAVAILABLE: { retriable: false },
  REMOTE_PATH_NOT_FOUND: { retriable: false },
  REMOTE_PATH_FORBIDDEN: { retriable: false },
  FORBIDDEN: { retriable: false },
  PROTOCOL_MISMATCH: { retriable: false },
  METHOD_NOT_FOUND: { retriable: false },
  INVALID_ARGUMENT: { retriable: false },
  NOT_FOUND: { retriable: false },
  AGENT_UNAVAILABLE: { retriable: true },
  AGENT_BUSY: { retriable: false },
  CONFLICT: { retriable: true },
  IDEMPOTENCY_CONFLICT: { retriable: false },
  CURSOR_EXPIRED: { retriable: false },
  CLIENT_TOO_SLOW: { retriable: true },
  APPROVAL_EXPIRED: { retriable: false },
  APPROVAL_STALE: { retriable: false },
  PAYLOAD_TOO_LARGE: { retriable: false },
  RATE_LIMITED: { retriable: true },
  TOOL_FAILED: { retriable: false },
  INTERNAL: { retriable: "maybe" },
} as const satisfies Record<string, RacpErrorSpec>;
export type RacpErrorCode = keyof typeof RACP_ERROR_CODES;

/**
 * Local outcomes that surface remotely under a RACP code (spec §5.5 rule 5,
 * §13). Anything not listed keeps its shared `AppError` code.
 */
export const RACP_ERROR_CODE_ALIASES: Record<string, RacpErrorCode> = {
  PERMISSION_TIMEOUT: "APPROVAL_EXPIRED",
  PLAN_APPROVAL_TIMEOUT: "APPROVAL_EXPIRED",
  PLAN_APPROVAL_STALE: "APPROVAL_STALE",
  SESSION_NOT_FOUND: "NOT_FOUND",
  TURN_NOT_FOUND: "NOT_FOUND",
  HOST_UNAVAILABLE: "AGENT_UNAVAILABLE",
};

export function toRacpErrorCode(localCode: string): string {
  return RACP_ERROR_CODE_ALIASES[localCode] ?? localCode;
}

export function racpErrorIsRegistered(code: RacpErrorCode): boolean {
  return Object.values(ErrorCodes).includes(code);
}

// ---------------------------------------------------------------------------
// Schema bundle (the hub `$defs`, generated)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Devices (remote-host profile; Slyy mobile pairing)
// ---------------------------------------------------------------------------

/** Pairing tokens live at most ten minutes; the QR code says five. */
export const RACP_PAIRING_MAX_LIFETIME_MS = 10 * 60 * 1000;
/** A phone may watch, start turns and approve, but not manage the Host. */
export const RACP_MOBILE_DEVICE_ROLES: readonly RacpRole[] = ["controller", "approver"];

export const RacpDeviceSummarySchema = R.DeviceSummary;
export type RacpDeviceSummary = Static<typeof RacpDeviceSummarySchema>;

export const RacpIssuePairingParamsSchema = R.IssuePairingParams;
export type RacpIssuePairingParams = Static<typeof RacpIssuePairingParamsSchema>;

export const RacpIssuePairingResultSchema = R.IssuePairingResult;
export type RacpIssuePairingResult = Static<typeof RacpIssuePairingResultSchema>;

export const RacpPairResultSchema = R.PairResult;
export type RacpPairResult = Static<typeof RacpPairResultSchema>;

/** Every named hub `$defs` entry (generated). */
export const RACP_SCHEMAS = R.DEFS;
export type RacpSchemaName = keyof typeof RACP_SCHEMAS;
