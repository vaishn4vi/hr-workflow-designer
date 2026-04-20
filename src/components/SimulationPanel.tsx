import React, { useRef, useEffect } from 'react'
import { X, CheckCircle, XCircle, AlertTriangle, Info, Terminal } from 'lucide-react'
import { useSimulation } from '../hooks/useSimulation'
import type { SimulationLog } from '../types'

const levelIcon = {
  info: <Info size={12} className="shrink-0 text-[var(--accent-blue)]" />,
  success: <CheckCircle size={12} className="shrink-0 text-[var(--accent-green)]" />,
  warning: <AlertTriangle size={12} className="shrink-0 text-[var(--accent-orange)]" />,
  error: <XCircle size={12} className="shrink-0 text-[var(--accent-red)]" />,
}

const levelColor: Record<SimulationLog['level'], string> = {
  info: 'text-[var(--text-secondary)]',
  success: 'text-[var(--accent-green)]',
  warning: 'text-[var(--accent-orange)]',
  error: 'text-[var(--accent-red)]',
}

export const SimulationPanel: React.FC = () => {
  const { simulationResult, clearSimulation, isSimulating } = useSimulation()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [simulationResult?.logs.length])

  if (!simulationResult && !isSimulating) return null

  return (
    <div className="absolute bottom-0 left-[200px] right-0 h-[260px] bg-[var(--bg-panel)] border-t border-[var(--border)] flex flex-col z-10 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-[var(--border)] shrink-0">
        <Terminal size={13} className="text-[var(--accent-purple)]" />
        <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
          Simulation Log
        </span>
        {isSimulating && (
          <span className="flex items-center gap-1.5 text-[11px] text-[var(--accent-blue)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)] animate-pulse" />
            Running…
          </span>
        )}
        {simulationResult && (
          <span
            className={`flex items-center gap-1.5 text-[11px] ${simulationResult.success ? 'text-[var(--accent-green)]' : 'text-[var(--accent-red)]'}`}
          >
            {simulationResult.success ? <CheckCircle size={12} /> : <XCircle size={12} />}
            {simulationResult.summary}
          </span>
        )}
        <div className="flex-1" />
        <button
          onClick={clearSimulation}
          className="p-1 rounded-md hover:bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Logs */}
      <div className="flex-1 overflow-y-auto px-4 py-2 font-mono">
        {isSimulating && !simulationResult && (
          <div className="flex items-center gap-2 text-[12px] text-[var(--text-muted)] py-2">
            <span className="animate-pulse">Initializing simulation…</span>
          </div>
        )}
        {simulationResult?.logs.map((log, i) => (
          <div
            key={i}
            className="log-entry flex items-start gap-2.5 py-1 border-b border-[var(--border)] border-opacity-50 last:border-0"
            style={{ animationDelay: `${i * 30}ms` }}
          >
            <span className="text-[10px] text-[var(--text-muted)] w-12 shrink-0 pt-px tabular-nums">
              {log.timestamp}
            </span>
            <span className="w-5 shrink-0 pt-px">{levelIcon[log.level]}</span>
            <span className="text-[11px] font-semibold text-[var(--text-secondary)] w-24 shrink-0 truncate">
              {log.nodeLabel}
            </span>
            <span className={`text-[12px] leading-relaxed ${levelColor[log.level]}`}>
              {log.message}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
