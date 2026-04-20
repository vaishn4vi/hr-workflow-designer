import type { Node, Edge } from '@xyflow/react'
import type { WorkflowNodeData } from '../types'

export function exportWorkflowJSON(nodes: Node<WorkflowNodeData>[], edges: Edge[]): void {
  const payload = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    nodes: nodes.map((n) => ({ id: n.id, type: n.data.kind, position: n.position, data: n.data })),
    edges: edges.map((e) => ({ id: e.id, source: e.source, target: e.target })),
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `workflow-${Date.now()}.json`
  link.click()
  URL.revokeObjectURL(url)
}
