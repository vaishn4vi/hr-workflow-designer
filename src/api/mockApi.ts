import type { AutomationAction, SimulationResult, SimulationLog } from '../types'
import type { Node, Edge } from '@xyflow/react'
import type { WorkflowNodeData } from '../types'

// Simulated network delay
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms))

// ─── GET /automations ────────────────────────────────────────────────────────

export async function getAutomations(): Promise<AutomationAction[]> {
  await delay(300)
  return [
    { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
    { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
    { id: 'slack_notify', label: 'Slack Notification', params: ['channel', 'message'] },
    { id: 'update_record', label: 'Update HR Record', params: ['employeeId', 'field', 'value'] },
    { id: 'schedule_meeting', label: 'Schedule Meeting', params: ['title', 'attendees', 'duration'] },
    { id: 'run_script', label: 'Run Background Script', params: ['scriptId', 'args'] },
  ]
}

// ─── POST /simulate ──────────────────────────────────────────────────────────

export async function simulateWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): Promise<SimulationResult> {
  await delay(600)

  const logs: SimulationLog[] = []
  let step = 0

  // Build adjacency map
  const adjacency: Record<string, string[]> = {}
  for (const edge of edges) {
    if (!adjacency[edge.source]) adjacency[edge.source] = []
    adjacency[edge.source].push(edge.target)
  }

  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]))

  // Find start node
  const startNode = nodes.find((n) => n.data.kind === 'start')
  if (!startNode) {
    return {
      success: false,
      logs: [{ step: 0, nodeId: '', nodeLabel: 'System', message: 'No Start node found. Cannot simulate.', level: 'error', timestamp: now() }],
      summary: 'Simulation failed: missing Start node.',
    }
  }

  // Traverse BFS
  const queue: string[] = [startNode.id]
  const visited = new Set<string>()

  while (queue.length > 0) {
    const nodeId = queue.shift()!
    if (visited.has(nodeId)) continue
    visited.add(nodeId)

    const node = nodeMap[nodeId]
    if (!node) continue

    step++
    const data = node.data
    const nodeTitle = (data as { title?: string }).title

    await delay(150) // Simulate per-step processing

    switch (data.kind) {
      case 'start':
        logs.push(log(step, nodeId, nodeTitle || 'Start', `Workflow initiated. ${(data.metadata || []).length} metadata entries loaded.`, 'info'))
        break

      case 'task': {
        const hasAssignee = data.assignee?.trim()
        logs.push(log(step, nodeId, nodeTitle || 'Task', `Task assigned to "${hasAssignee || 'Unassigned'}". Due: ${data.dueDate || 'No deadline set'}.`, hasAssignee ? 'success' : 'warning'))
        if (!nodeTitle?.trim()) {
          logs.push(log(step, nodeId, 'Task', 'Warning: Task has no title configured.', 'warning'))
        }
        break
      }

      case 'approval': {
        const threshold = data.autoApproveThreshold ?? 0
        const autoApproved = threshold >= 100
        logs.push(log(step, nodeId, nodeTitle || 'Approval', `Approval requested from "${data.approverRole || 'Unknown Role'}". Threshold: ${threshold}%.`, 'info'))
        if (autoApproved) {
          logs.push(log(step, nodeId, nodeTitle || 'Approval', 'Auto-approved due to threshold ≥ 100%.', 'success'))
        } else {
          logs.push(log(step, nodeId, nodeTitle || 'Approval', 'Pending manual approval from approver.', 'info'))
        }
        break
      }

      case 'automated': {
        if (!data.actionId) {
          logs.push(log(step, nodeId, nodeTitle || 'Automated Step', 'No action configured. Step skipped.', 'warning'))
        } else {
          logs.push(log(step, nodeId, nodeTitle || 'Automated Step', `Executing action: "${data.actionId}" with ${Object.keys(data.params || {}).length} parameter(s).`, 'info'))
          await delay(200)
          logs.push(log(step, nodeId, nodeTitle || 'Automated Step', `Action "${data.actionId}" completed successfully.`, 'success'))
        }
        break
      }

      case 'end':
        logs.push(log(step, nodeId, 'End', `Workflow completed. ${data.endMessage || 'No closing message.'}`, 'success'))
        if (data.showSummary) {
          logs.push(log(step, nodeId, 'End', `Summary: ${visited.size} node(s) executed across ${edges.length} transition(s).`, 'info'))
        }
        break
    }

    // Enqueue next nodes
    const nextIds = adjacency[nodeId] || []
    for (const nextId of nextIds) {
      if (!visited.has(nextId)) queue.push(nextId)
    }
  }

  // Check for orphaned nodes
  const orphans = nodes.filter((n) => !visited.has(n.id))
  for (const orphan of orphans) {
    const orphanTitle = (orphan.data as { title?: string }).title
    logs.push(log(step++, orphan.id, orphanTitle || orphan.data.kind, 'Node is unreachable from Start node.', 'warning'))
  }

  const hasErrors = logs.some((l) => l.level === 'error')
  return {
    success: !hasErrors,
    logs,
    summary: hasErrors
      ? `Simulation completed with errors after ${step} step(s).`
      : `Workflow simulated successfully — ${step} step(s), ${edges.length} transition(s).`,
  }
}

function log(step: number, nodeId: string, nodeLabel: string, message: string, level: SimulationLog['level']): SimulationLog {
  return { step, nodeId, nodeLabel, message, level, timestamp: now() }
}

function now() {
  return new Date().toLocaleTimeString('en-US', { hour12: false })
}
