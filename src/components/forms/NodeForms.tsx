import React from 'react'
import { Field, Input, TextArea, Select, Toggle, Section } from './FormField'
import { KeyValueEditor } from './KeyValueEditor'
import type {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
} from '../../types'
import { useAutomations } from '../../hooks/useAutomations'

// ─── Shared update helpers ────────────────────────────────────────────────────

// ─── Start Node Form ─────────────────────────────────────────────────────────

interface StartFormProps {
  data: StartNodeData
  onChange: (partial: Partial<StartNodeData>) => void
}

export const StartNodeForm: React.FC<StartFormProps> = ({ data, onChange }) => (
  <div className="flex flex-col gap-5">
    <Section title="Basic Info">
      <Field label="Workflow Title">
        <Input
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. New Employee Onboarding"
        />
      </Field>
    </Section>
    <Section title="Metadata">
      <KeyValueEditor
        pairs={data.metadata || []}
        onChange={(metadata) => onChange({ metadata })}
        keyPlaceholder="e.g. department"
        valuePlaceholder="e.g. Engineering"
      />
    </Section>
  </div>
)

// ─── Task Node Form ───────────────────────────────────────────────────────────

interface TaskFormProps {
  data: TaskNodeData
  onChange: (partial: Partial<TaskNodeData>) => void
}

export const TaskNodeForm: React.FC<TaskFormProps> = ({ data, onChange }) => (
  <div className="flex flex-col gap-5">
    <Section title="Task Details">
      <Field label="Title" required>
        <Input
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Complete background check"
        />
      </Field>
      <Field label="Description">
        <TextArea
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Describe what needs to be done..."
        />
      </Field>
    </Section>
    <Section title="Assignment">
      <Field label="Assignee">
        <Input
          value={data.assignee}
          onChange={(e) => onChange({ assignee: e.target.value })}
          placeholder="e.g. HR Manager / john@company.com"
        />
      </Field>
      <Field label="Due Date">
        <Input
          type="date"
          value={data.dueDate}
          onChange={(e) => onChange({ dueDate: e.target.value })}
        />
      </Field>
    </Section>
    <Section title="Custom Fields">
      <KeyValueEditor
        pairs={data.customFields || []}
        onChange={(customFields) => onChange({ customFields })}
        keyPlaceholder="Field name"
        valuePlaceholder="Field value"
      />
    </Section>
  </div>
)

// ─── Approval Node Form ───────────────────────────────────────────────────────

interface ApprovalFormProps {
  data: ApprovalNodeData
  onChange: (partial: Partial<ApprovalNodeData>) => void
}

export const ApprovalNodeForm: React.FC<ApprovalFormProps> = ({ data, onChange }) => (
  <div className="flex flex-col gap-5">
    <Section title="Approval Details">
      <Field label="Title">
        <Input
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Manager Sign-off"
        />
      </Field>
      <Field label="Approver Role">
        <Input
          value={data.approverRole}
          onChange={(e) => onChange({ approverRole: e.target.value })}
          placeholder="e.g. HR Director, Team Lead"
        />
      </Field>
    </Section>
    <Section title="Auto-Approval">
      <Field
        label="Auto-approve Threshold (%)"
        hint="Set to 100 to always auto-approve. 0 = always manual."
      >
        <Input
          type="number"
          min={0}
          max={100}
          value={data.autoApproveThreshold}
          onChange={(e) => onChange({ autoApproveThreshold: Number(e.target.value) })}
        />
      </Field>
      <div className="flex items-center gap-3 mt-1">
        <div
          className="flex-1 h-2 rounded-full bg-[var(--border)] overflow-hidden"
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${data.autoApproveThreshold || 0}%`,
              background: (data.autoApproveThreshold || 0) >= 100 ? 'var(--accent-green)' : 'var(--accent-orange)',
            }}
          />
        </div>
        <span className="text-[12px] font-semibold text-[var(--text-secondary)] w-8 text-right">
          {data.autoApproveThreshold || 0}%
        </span>
      </div>
    </Section>
  </div>
)

// ─── Automated Step Node Form ─────────────────────────────────────────────────

interface AutomatedFormProps {
  data: AutomatedNodeData
  onChange: (partial: Partial<AutomatedNodeData>) => void
}

export const AutomatedNodeForm: React.FC<AutomatedFormProps> = ({ data, onChange }) => {
  const { automations, loading } = useAutomations()

  const selectedAction = automations.find((a) => a.id === data.actionId)

  const handleActionChange = (actionId: string) => {
    onChange({ actionId, params: {} })
  }

  const handleParamChange = (param: string, value: string) => {
    onChange({ params: { ...data.params, [param]: value } })
  }

  return (
    <div className="flex flex-col gap-5">
      <Section title="Automation">
        <Field label="Title">
          <Input
            value={data.title}
            onChange={(e) => onChange({ title: e.target.value })}
            placeholder="e.g. Send Welcome Email"
          />
        </Field>
        <Field label="Action">
          <Select
            value={data.actionId}
            onChange={(e) => handleActionChange(e.target.value)}
            disabled={loading}
          >
            <option value="">
              {loading ? 'Loading actions...' : '— Select an action —'}
            </option>
            {automations.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </Select>
        </Field>
      </Section>

      {selectedAction && selectedAction.params.length > 0 && (
        <Section title="Parameters">
          {selectedAction.params.map((param) => (
            <Field key={param} label={param.replace(/_/g, ' ')}>
              <Input
                value={data.params?.[param] || ''}
                onChange={(e) => handleParamChange(param, e.target.value)}
                placeholder={`Enter ${param}`}
              />
            </Field>
          ))}
        </Section>
      )}
    </div>
  )
}

// ─── End Node Form ────────────────────────────────────────────────────────────

interface EndFormProps {
  data: EndNodeData
  onChange: (partial: Partial<EndNodeData>) => void
}

export const EndNodeForm: React.FC<EndFormProps> = ({ data, onChange }) => (
  <div className="flex flex-col gap-5">
    <Section title="Completion">
      <Field label="End Message">
        <TextArea
          value={data.endMessage}
          onChange={(e) => onChange({ endMessage: e.target.value })}
          placeholder="e.g. Onboarding workflow completed successfully."
        />
      </Field>
    </Section>
    <Section title="Options">
      <Toggle
        label="Show execution summary"
        checked={data.showSummary}
        onChange={(showSummary) => onChange({ showSummary })}
      />
    </Section>
  </div>
)
