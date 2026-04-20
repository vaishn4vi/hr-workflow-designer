import React from 'react'
import { Play, CheckSquare, ShieldCheck, Zap, StopCircle, Info } from 'lucide-react'
import type { NodeKind } from '../types'

interface PaletteItem {
  kind: NodeKind
  label: string
  description: string
  color: string
  icon: React.ReactNode
}

const PALETTE_ITEMS: PaletteItem[] = [
  {
    kind: 'start',
    label: 'Start',
    description: 'Entry point',
    color: '#4ff788',
    icon: <Play size={14} />,
  },
  {
    kind: 'task',
    label: 'Task',
    description: 'Manual work item',
    color: '#4f8ef7',
    icon: <CheckSquare size={14} />,
  },
  {
    kind: 'approval',
    label: 'Approval',
    description: 'Requires sign-off',
    color: '#f7a04f',
    icon: <ShieldCheck size={14} />,
  },
  {
    kind: 'automated',
    label: 'Automated',
    description: 'System action',
    color: '#9d7cf4',
    icon: <Zap size={14} />,
  },
  {
    kind: 'end',
    label: 'End',
    description: 'Workflow exit',
    color: '#f74f4f',
    icon: <StopCircle size={14} />,
  },
]

export const NodePalette: React.FC = () => {
  const onDragStart = (e: React.DragEvent, kind: NodeKind) => {
    e.dataTransfer.setData('nodeKind', kind)
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="w-[200px] shrink-0 flex flex-col bg-[var(--bg-panel)] border-r border-[var(--border)] overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[var(--border)]">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Node Palette</p>
      </div>

      {/* Items */}
      <div className="flex-1 p-3 flex flex-col gap-2 overflow-y-auto">
        {PALETTE_ITEMS.map((item) => (
          <div
            key={item.kind}
            draggable
            onDragStart={(e) => onDragStart(e, item.kind)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] cursor-grab active:cursor-grabbing hover:border-[var(--border-light)] hover:bg-[var(--bg-secondary)] transition-all duration-150 select-none group"
          >
            <div
              style={{ background: `${item.color}20`, color: item.color }}
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            >
              {item.icon}
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[var(--text-primary)] leading-none">{item.label}</p>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-none">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Hint */}
      <div className="p-3 border-t border-[var(--border)]">
        <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)]">
          <Info size={12} className="text-[var(--accent-blue)] mt-0.5 shrink-0" />
          <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
            Drag nodes onto the canvas to build your workflow.
          </p>
        </div>
      </div>
    </div>
  )
}
