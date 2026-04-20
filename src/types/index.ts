// ─── Node Types ────────────────────────────────────────────────────────────

export type NodeKind = 'start' | 'task' | 'approval' | 'automated' | 'end'

export interface KeyValuePair {
  id: string
  key: string
  value: string
}

// Per-kind data shapes — extend Record<string,unknown> for React Flow compat
export interface StartNodeData extends Record<string, unknown> {
  kind: 'start'
  title: string
  metadata: KeyValuePair[]
}

export interface TaskNodeData extends Record<string, unknown> {
  kind: 'task'
  title: string
  description: string
  assignee: string
  dueDate: string
  customFields: KeyValuePair[]
}

export interface ApprovalNodeData extends Record<string, unknown> {
  kind: 'approval'
  title: string
  approverRole: string
  autoApproveThreshold: number
}

export interface AutomatedNodeData extends Record<string, unknown> {
  kind: 'automated'
  title: string
  actionId: string
  params: Record<string, string>
}

export interface EndNodeData extends Record<string, unknown> {
  kind: 'end'
  endMessage: string
  showSummary: boolean
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData

// ─── Mock API Types ─────────────────────────────────────────────────────────

export interface AutomationAction {
  id: string
  label: string
  params: string[]
}

// ─── Simulation Types ───────────────────────────────────────────────────────

export type LogLevel = 'info' | 'success' | 'warning' | 'error'

export interface SimulationLog {
  step: number
  nodeId: string
  nodeLabel: string
  message: string
  level: LogLevel
  timestamp: string
}

export interface SimulationResult {
  success: boolean
  logs: SimulationLog[]
  summary: string
}

// ─── Validation ─────────────────────────────────────────────────────────────

export interface ValidationResult {
  valid: boolean
  warnings: string[]
  errors: string[]
}
