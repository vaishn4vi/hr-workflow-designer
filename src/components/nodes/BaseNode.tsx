import React from 'react'
import { Handle, Position } from '@xyflow/react'
import { Trash2 } from 'lucide-react'
import { useWorkflowStore } from '../../store/workflowStore'

interface BaseNodeProps {
  id: string
  selected: boolean
  accentColor: string
  icon: React.ReactNode
  label: string
  subtitle?: string
  showSource?: boolean
  showTarget?: boolean
  badge?: string
  badgeColor?: string
}

export const BaseNode: React.FC<BaseNodeProps> = ({
  id,
  selected,
  accentColor,
  icon,
  label,
  subtitle,
  showSource = true,
  showTarget = true,
  badge,
  badgeColor,
}) => {
  const { deleteNode, selectNode } = useWorkflowStore()

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    deleteNode(id)
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    selectNode(id)
  }

  return (
    <div
      onClick={handleClick}
      style={{
        borderColor: selected ? accentColor : 'var(--border)',
        boxShadow: selected ? `0 0 0 2px ${accentColor}33, 0 4px 24px rgba(0,0,0,0.4)` : '0 2px 12px rgba(0,0,0,0.3)',
      }}
      className="relative min-w-[180px] max-w-[220px] rounded-xl border bg-[var(--bg-card)] transition-all duration-150 cursor-pointer group"
    >
      {/* Top accent bar */}
      <div
        style={{ background: accentColor }}
        className="h-[3px] rounded-t-xl w-full"
      />

      <div className="px-3 py-3">
        <div className="flex items-start gap-2">
          {/* Icon */}
          <div
            style={{ background: `${accentColor}20`, color: accentColor }}
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
          >
            {icon}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              {badge && (
                <span
                  style={{ background: `${badgeColor || accentColor}20`, color: badgeColor || accentColor }}
                  className="text-[9px] font-semibold uppercase tracking-widest px-1.5 py-0.5 rounded"
                >
                  {badge}
                </span>
              )}
            </div>
            <p className="text-[13px] font-semibold text-[var(--text-primary)] leading-tight mt-0.5 truncate">
              {label || <span className="text-[var(--text-muted)] italic">Untitled</span>}
            </p>
            {subtitle && (
              <p className="text-[11px] text-[var(--text-secondary)] mt-0.5 truncate">{subtitle}</p>
            )}
          </div>

          {/* Delete btn */}
          <button
            onClick={handleDelete}
            className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-red-500/20 hover:text-red-400 text-[var(--text-muted)] transition-all duration-150 shrink-0"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      {/* Handles */}
      {showTarget && (
        <Handle
          type="target"
          position={Position.Top}
          className="!top-[-5px]"
        />
      )}
      {showSource && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="!bottom-[-5px]"
        />
      )}
    </div>
  )
}
