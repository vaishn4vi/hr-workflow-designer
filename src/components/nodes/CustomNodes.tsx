import React from 'react'
import { type NodeProps } from '@xyflow/react'
import { Play, CheckSquare, ShieldCheck, Zap, StopCircle } from 'lucide-react'
import { BaseNode } from './BaseNode'
import type {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
} from '../../types'

// ─── Start Node ──────────────────────────────────────────────────────────────

export const StartNode: React.FC<NodeProps> = ({ id, selected, data }) => {
  const d = data as unknown as StartNodeData
  return (
    <BaseNode
      id={id}
      selected={!!selected}
      accentColor="#4ff788"
      icon={<Play size={14} />}
      label={d.title || 'Start'}
      badge="START"
      badgeColor="#4ff788"
      showTarget={false}
    />
  )
}

// ─── Task Node ───────────────────────────────────────────────────────────────

export const TaskNode: React.FC<NodeProps> = ({ id, selected, data }) => {
  const d = data as unknown as TaskNodeData
  return (
    <BaseNode
      id={id}
      selected={!!selected}
      accentColor="#4f8ef7"
      icon={<CheckSquare size={14} />}
      label={d.title || 'Task'}
      subtitle={d.assignee ? `Assignee: ${d.assignee}` : undefined}
      badge="TASK"
      badgeColor="#4f8ef7"
    />
  )
}

// ─── Approval Node ───────────────────────────────────────────────────────────

export const ApprovalNode: React.FC<NodeProps> = ({ id, selected, data }) => {
  const d = data as unknown as ApprovalNodeData
  return (
    <BaseNode
      id={id}
      selected={!!selected}
      accentColor="#f7a04f"
      icon={<ShieldCheck size={14} />}
      label={d.title || 'Approval'}
      subtitle={d.approverRole ? `Role: ${d.approverRole}` : undefined}
      badge="APPROVAL"
      badgeColor="#f7a04f"
    />
  )
}

// ─── Automated Step Node ─────────────────────────────────────────────────────

export const AutomatedNode: React.FC<NodeProps> = ({ id, selected, data }) => {
  const d = data as unknown as AutomatedNodeData
  return (
    <BaseNode
      id={id}
      selected={!!selected}
      accentColor="#9d7cf4"
      icon={<Zap size={14} />}
      label={d.title || 'Automated Step'}
      subtitle={d.actionId ? `Action: ${d.actionId}` : 'No action set'}
      badge="AUTO"
      badgeColor="#9d7cf4"
    />
  )
}

// ─── End Node ────────────────────────────────────────────────────────────────

export const EndNode: React.FC<NodeProps> = ({ id, selected, data }) => {
  const d = data as unknown as EndNodeData
  return (
    <BaseNode
      id={id}
      selected={!!selected}
      accentColor="#f74f4f"
      icon={<StopCircle size={14} />}
      label={d.endMessage || 'End'}
      badge="END"
      badgeColor="#f74f4f"
      showSource={false}
    />
  )
}
