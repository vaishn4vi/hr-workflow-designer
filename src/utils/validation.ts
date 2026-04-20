import type { Node, Edge } from '@xyflow/react'
import type { WorkflowNodeData, ValidationResult } from '../types'

export function validateWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): ValidationResult {
  const errors: string[] = []
  const warnings: string[] = []

  const startNodes = nodes.filter((n) => n.data.kind === 'start')
  const endNodes = nodes.filter((n) => n.data.kind === 'end')

  if (startNodes.length === 0) {
    errors.push('Workflow must have a Start node.')
  } else if (startNodes.length > 1) {
    errors.push('Only one Start node is allowed.')
  }

  if (endNodes.length === 0) {
    warnings.push('No End node found. Consider adding one.')
  }

  // Check for nodes with no connections
  for (const node of nodes) {
    const hasIncoming = edges.some((e) => e.target === node.id)
    const hasOutgoing = edges.some((e) => e.source === node.id)
    const nodeTitle = (node.data as { title?: string }).title

    if (node.data.kind !== 'start' && !hasIncoming) {
      warnings.push(`Node "${nodeTitle || node.data.kind}" has no incoming connections.`)
    }
    if (node.data.kind !== 'end' && !hasOutgoing) {
      warnings.push(`Node "${nodeTitle || node.data.kind}" has no outgoing connections.`)
    }
  }

  // Check task nodes for required title
  for (const node of nodes) {
    if (node.data.kind === 'task' && !(node.data as { title?: string }).title?.trim()) {
      errors.push('A Task node is missing a title (required).')
    }
  }

  return {
    valid: errors.length === 0,
    warnings,
    errors,
  }
}

export function generateId(): string {
  return `node_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}
