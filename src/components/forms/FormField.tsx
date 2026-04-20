import React from 'react'

interface FieldProps {
  label: string
  required?: boolean
  children: React.ReactNode
  hint?: string
}

export const Field: React.FC<FieldProps> = ({ label, required, children, hint }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
      {label}
      {required && <span className="text-red-400 ml-1">*</span>}
    </label>
    {children}
    {hint && <p className="text-[11px] text-[var(--text-muted)]">{hint}</p>}
  </div>
)

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input: React.FC<InputProps> = (props) => (
  <input
    {...props}
    className={`w-full px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-blue)] transition-colors ${props.className || ''}`}
  />
)

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const TextArea: React.FC<TextAreaProps> = (props) => (
  <textarea
    {...props}
    rows={3}
    className={`w-full px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-blue)] transition-colors resize-none ${props.className || ''}`}
  />
)

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode
}

export const Select: React.FC<SelectProps> = ({ children, ...props }) => (
  <select
    {...props}
    className={`w-full px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-[13px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-blue)] transition-colors ${props.className || ''}`}
  >
    {children}
  </select>
)

interface ToggleProps {
  label: string
  checked: boolean
  onChange: (val: boolean) => void
}

export const Toggle: React.FC<ToggleProps> = ({ label, checked, onChange }) => (
  <div className="flex items-center justify-between py-1">
    <span className="text-[13px] text-[var(--text-primary)]">{label}</span>
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${checked ? 'bg-[var(--accent-blue)]' : 'bg-[var(--border-light)]'}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0'}`}
      />
    </button>
  </div>
)

interface SectionProps {
  title: string
  children: React.ReactNode
}

export const Section: React.FC<SectionProps> = ({ title, children }) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">{title}</span>
      <div className="flex-1 h-px bg-[var(--border)]" />
    </div>
    {children}
  </div>
)
