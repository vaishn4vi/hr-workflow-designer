import React, { useCallback, useRef } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  type Node,
  useReactFlow,
} from '@xyflow/react'
import { useWorkflowStore } from '../store/workflowStore'
import { StartNode, TaskNode, ApprovalNode, AutomatedNode, EndNode } from './nodes/CustomNodes'
import { generateId } from '../utils/validation'
import type { NodeKind, WorkflowNodeData } from '../types'

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
}

const defaultNodeData: Record<NodeKind, WorkflowNodeData> = {
  start: { kind: 'start', title: 'Start', metadata: [] },
  task: { kind: 'task', title: 'New Task', description: '', assignee: '', dueDate: '', customFields: [] },
  approval: { kind: 'approval', title: 'Approval', approverRole: '', autoApproveThreshold: 0 },
  automated: { kind: 'automated', title: 'Automated Step', actionId: '', params: {} },
  end: { kind: 'end', endMessage: 'Workflow complete.', showSummary: false },
}

export const WorkflowCanvas: React.FC = () => {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode, selectNode } =
    useWorkflowStore()
  const { screenToFlowPosition } = useReactFlow()
  const wrapperRef = useRef<HTMLDivElement>(null)

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const kind = e.dataTransfer.getData('nodeKind') as NodeKind
      if (!kind) return

      const position = screenToFlowPosition({ x: e.clientX, y: e.clientY })

      const newNode: Node<WorkflowNodeData> = {
        id: generateId(),
        type: kind,
        position,
        data: { ...defaultNodeData[kind] },
      }

      addNode(newNode)
      selectNode(newNode.id)
    },
    [screenToFlowPosition, addNode, selectNode]
  )

  const onPaneClick = useCallback(() => {
    selectNode(null)
  }, [selectNode])

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      selectNode(node.id)
    },
    [selectNode]
  )

  return (
    <div ref={wrapperRef} className="flex-1 relative overflow-hidden">
      <ReactFlow
        nodes={nodes as unknown as Node[]}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onPaneClick={onPaneClick}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        defaultEdgeOptions={{ type: 'smoothstep', animated: false }}
        deleteKeyCode={['Backspace', 'Delete']}
        multiSelectionKeyCode="Shift"
        minZoom={0.3}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.5}
          color="var(--border)"
        />
        <Controls showFitView showZoom showInteractive={false} />
        <MiniMap
          nodeColor={(node) => {
            const colorMap: Record<string, string> = {
              start: '#4ff788',
              task: '#4f8ef7',
              approval: '#f7a04f',
              automated: '#9d7cf4',
              end: '#f74f4f',
            }
            return colorMap[node.type || ''] || '#555870'
          }}
          maskColor="rgba(13,14,20,0.7)"
          style={{ bottom: 8, right: 8 }}
        />

        {/* Empty state */}
        {nodes.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <p className="text-[15px] font-semibold text-[var(--text-secondary)]">
                Drop nodes to start
              </p>
              <p className="text-[13px] text-[var(--text-muted)] mt-1">
                Drag from the palette on the left
              </p>
            </div>
          </div>
        )}
      </ReactFlow>
    </div>
  )
}
