import React from 'react'
import { X, Play, CheckSquare, ShieldCheck, Zap, StopCircle } from 'lucide-react'
import { useWorkflowStore } from '../store/workflowStore'
import {
  StartNodeForm,
  TaskNodeForm,
  ApprovalNodeForm,
  AutomatedNodeForm,
  EndNodeForm,
} from './forms/NodeForms'
import type { WorkflowNodeData } from '../types'

const kindMeta: Record<
  string,
  { label: string; color: string; icon: React.ReactNode }
> = {
  start: { label: 'Start Node', color: '#4ff788', icon: <Play size={14} /> },
  task: { label: 'Task Node', color: '#4f8ef7', icon: <CheckSquare size={14} /> },
  approval: { label: 'Approval Node', color: '#f7a04f', icon: <ShieldCheck size={14} /> },
  automated: { label: 'Automated Step', color: '#9d7cf4', icon: <Zap size={14} /> },
  end: { label: 'End Node', color: '#f74f4f', icon: <StopCircle size={14} /> },
}

export const NodeConfigPanel: React.FC = () => {
  const { getSelectedNode, updateNodeData, selectNode } = useWorkflowStore()
  const node = getSelectedNode()

  if (!node) return null

  const data = node.data
  const meta = kindMeta[data.kind]

  const handleChange = (partial: Partial<WorkflowNodeData>) => {
    updateNodeData(node.id, partial)
  }

  return (
    <div
      className="w-[300px] shrink-0 flex flex-col bg-[var(--bg-panel)] border-l border-[var(--border)] overflow-hidden animate-fade-in"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)]">
        <div
          style={{ background: `${meta.color}20`, color: meta.color }}
          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
        >
          {meta.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] text-[var(--text-muted)] uppercase tracking-widest font-semibold">Configure</p>
          <p className="text-[13px] font-semibold text-[var(--text-primary)] truncate">{meta.label}</p>
        </div>
        <button
          onClick={() => selectNode(null)}
          className="p-1.5 rounded-lg hover:bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          <X size={15} />
        </button>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-4">
        {data.kind === 'start' && (
          <StartNodeForm
            data={data}
            onChange={(p) => handleChange(p as Partial<WorkflowNodeData>)}
          />
        )}
        {data.kind === 'task' && (
          <TaskNodeForm
            data={data}
            onChange={(p) => handleChange(p as Partial<WorkflowNodeData>)}
          />
        )}
        {data.kind === 'approval' && (
          <ApprovalNodeForm
            data={data}
            onChange={(p) => handleChange(p as Partial<WorkflowNodeData>)}
          />
        )}
        {data.kind === 'automated' && (
          <AutomatedNodeForm
            data={data}
            onChange={(p) => handleChange(p as Partial<WorkflowNodeData>)}
          />
        )}
        {data.kind === 'end' && (
          <EndNodeForm
            data={data}
            onChange={(p) => handleChange(p as Partial<WorkflowNodeData>)}
          />
        )}
      </div>

      {/* Node ID footer */}
      <div className="px-4 py-2 border-t border-[var(--border)]">
        <p className="text-[10px] text-[var(--text-muted)] font-mono truncate">ID: {node.id}</p>
      </div>
    </div>
  )
}
