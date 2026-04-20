import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import type { KeyValuePair } from '../../types'

interface Props {
  pairs: KeyValuePair[]
  onChange: (pairs: KeyValuePair[]) => void
  keyPlaceholder?: string
  valuePlaceholder?: string
}

export const KeyValueEditor: React.FC<Props> = ({
  pairs,
  onChange,
  keyPlaceholder = 'Key',
  valuePlaceholder = 'Value',
}) => {
  const addPair = () => {
    onChange([...pairs, { id: `kv_${Date.now()}`, key: '', value: '' }])
  }

  const removePair = (id: string) => {
    onChange(pairs.filter((p) => p.id !== id))
  }

  const updatePair = (id: string, field: 'key' | 'value', val: string) => {
    onChange(pairs.map((p) => (p.id === id ? { ...p, [field]: val } : p)))
  }

  return (
    <div className="flex flex-col gap-2">
      {pairs.map((pair) => (
        <div key={pair.id} className="flex gap-2 items-center">
          <input
            value={pair.key}
            onChange={(e) => updatePair(pair.id, 'key', e.target.value)}
            placeholder={keyPlaceholder}
            className="flex-1 px-2 py-1.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-blue)] transition-colors"
          />
          <span className="text-[var(--text-muted)] text-xs">:</span>
          <input
            value={pair.value}
            onChange={(e) => updatePair(pair.id, 'value', e.target.value)}
            placeholder={valuePlaceholder}
            className="flex-1 px-2 py-1.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-blue)] transition-colors"
          />
          <button
            onClick={() => removePair(pair.id)}
            className="p-1 rounded-md hover:bg-red-500/20 hover:text-red-400 text-[var(--text-muted)] transition-colors"
          >
            <Trash2 size={12} />
          </button>
        </div>
      ))}
      <button
        onClick={addPair}
        className="flex items-center gap-1.5 text-[12px] text-[var(--accent-blue)] hover:text-[var(--text-primary)] transition-colors py-1"
      >
        <Plus size={13} />
        Add entry
      </button>
    </div>
  )
}
