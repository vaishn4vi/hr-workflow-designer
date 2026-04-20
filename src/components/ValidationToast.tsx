import React, { useState } from 'react'
import { AlertTriangle, ChevronDown, ChevronUp, XCircle, CheckCircle } from 'lucide-react'
import { useWorkflowStore } from '../store/workflowStore'

export const ValidationToast: React.FC = () => {
  const { validation, nodes } = useWorkflowStore()
  const [expanded, setExpanded] = useState(false)

  if (nodes.length === 0) return null
  if (validation.valid && validation.warnings.length === 0) return null

  const hasErrors = validation.errors.length > 0
  const color = hasErrors ? '#f74f4f' : '#f7a04f'

  return (
    <div
      className="absolute top-3 left-1/2 -translate-x-1/2 z-20 animate-fade-in"
      style={{ minWidth: 280, maxWidth: 380 }}
    >
      <div
        style={{ borderColor: `${color}40`, background: `${color}12` }}
        className="rounded-xl border backdrop-blur-sm overflow-hidden"
      >
        <button
          onClick={() => setExpanded((v) => !v)}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 text-left"
        >
          <AlertTriangle size={13} style={{ color }} className="shrink-0" />
          <span className="text-[12px] font-semibold flex-1" style={{ color }}>
            {hasErrors
              ? `${validation.errors.length} validation error${validation.errors.length > 1 ? 's' : ''}`
              : `${validation.warnings.length} warning${validation.warnings.length > 1 ? 's' : ''}`}
          </span>
          {expanded ? (
            <ChevronUp size={12} style={{ color }} />
          ) : (
            <ChevronDown size={12} style={{ color }} />
          )}
        </button>

        {expanded && (
          <div className="px-3 pb-3 flex flex-col gap-1.5 border-t border-[var(--border)]">
            <div className="pt-2" />
            {validation.errors.map((e, i) => (
              <div key={i} className="flex items-start gap-2">
                <XCircle size={11} className="text-red-400 shrink-0 mt-0.5" />
                <span className="text-[11px] text-red-300">{e}</span>
              </div>
            ))}
            {validation.warnings.map((w, i) => (
              <div key={i} className="flex items-start gap-2">
                <AlertTriangle size={11} className="text-orange-400 shrink-0 mt-0.5" />
                <span className="text-[11px] text-orange-300">{w}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
