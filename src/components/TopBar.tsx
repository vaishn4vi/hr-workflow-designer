import React from 'react'
import { Play, Download, AlertTriangle, CheckCircle, Loader2, Workflow } from 'lucide-react'
import { useWorkflowStore } from '../store/workflowStore'
import { useSimulation } from '../hooks/useSimulation'
import { exportWorkflowJSON } from '../utils/exportWorkflow'

export const TopBar: React.FC = () => {
  const { nodes, edges, validation } = useWorkflowStore()
  const { runSimulation, isSimulating } = useSimulation()

  const handleExport = () => exportWorkflowJSON(nodes, edges)

  return (
    <div className="h-12 shrink-0 flex items-center gap-3 px-4 border-b border-[var(--border)] bg-[var(--bg-panel)]">
      {/* Brand */}
      <div className="flex items-center gap-2 mr-2">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-purple)] flex items-center justify-center">
          <Workflow size={14} className="text-white" />
        </div>
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">HR Workflow</span>
        <span className="text-[13px] text-[var(--text-muted)]">Designer</span>
      </div>

      <div className="h-5 w-px bg-[var(--border)]" />

      {/* Node count */}
      <span className="text-[12px] text-[var(--text-muted)]">
        {nodes.length} node{nodes.length !== 1 ? 's' : ''}
        {edges.length > 0 && ` · ${edges.length} edge${edges.length !== 1 ? 's' : ''}`}
      </span>

      {/* Validation badge */}
      {nodes.length > 0 && (
        <>
          {validation.errors.length > 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-500/10 border border-red-500/20">
              <AlertTriangle size={11} className="text-red-400" />
              <span className="text-[11px] text-red-400 font-medium">
                {validation.errors.length} error{validation.errors.length > 1 ? 's' : ''}
              </span>
            </div>
          )}
          {validation.errors.length === 0 && validation.warnings.length > 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20">
              <AlertTriangle size={11} className="text-orange-400" />
              <span className="text-[11px] text-orange-400 font-medium">
                {validation.warnings.length} warning{validation.warnings.length > 1 ? 's' : ''}
              </span>
            </div>
          )}
          {validation.valid && validation.warnings.length === 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-green-500/10 border border-green-500/20">
              <CheckCircle size={11} className="text-green-400" />
              <span className="text-[11px] text-green-400 font-medium">Valid</span>
            </div>
          )}
        </>
      )}

      {/* Validation details tooltip-like */}
      {(validation.errors.length > 0 || validation.warnings.length > 0) && (
        <div className="hidden group-hover:block absolute top-12 left-1/2 -translate-x-1/2 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-3 shadow-xl z-50 w-72">
          {validation.errors.map((e, i) => (
            <p key={i} className="text-[12px] text-red-400">{e}</p>
          ))}
          {validation.warnings.map((w, i) => (
            <p key={i} className="text-[12px] text-orange-400">{w}</p>
          ))}
        </div>
      )}

      <div className="flex-1" />

      {/* Actions */}
      <button
        onClick={handleExport}
        disabled={nodes.length === 0}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] border border-[var(--border)] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Download size={13} />
        Export JSON
      </button>

      <button
        onClick={runSimulation}
        disabled={isSimulating || nodes.length === 0}
        className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-[12px] font-semibold bg-[var(--accent-blue)] text-white hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {isSimulating ? (
          <Loader2 size={13} className="animate-spin" />
        ) : (
          <Play size={13} />
        )}
        {isSimulating ? 'Simulating…' : 'Run Workflow'}
      </button>
    </div>
  )
}
