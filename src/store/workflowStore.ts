import { create } from 'zustand'
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type Node,
  type Edge,
  type NodeChange,
  type EdgeChange,
  type Connection,
} from '@xyflow/react'
import type { WorkflowNodeData, SimulationResult, ValidationResult } from '../types'
import { validateWorkflow } from '../utils/validation'

interface WorkflowState {
  nodes: Node<WorkflowNodeData>[]
  edges: Edge[]
  selectedNodeId: string | null
  simulationResult: SimulationResult | null
  isSimulating: boolean
  validation: ValidationResult

  // Nodes
  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  onConnect: (connection: Connection) => void
  addNode: (node: Node<WorkflowNodeData>) => void
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void
  deleteNode: (nodeId: string) => void

  // Selection
  selectNode: (id: string | null) => void
  getSelectedNode: () => Node<WorkflowNodeData> | undefined

  // Simulation
  setSimulating: (val: boolean) => void
  setSimulationResult: (result: SimulationResult | null) => void

  // Validation
  runValidation: () => void
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  simulationResult: null,
  isSimulating: false,
  validation: { valid: true, warnings: [], errors: [] },

  onNodesChange: (changes) => {
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes as unknown as Node[]) as unknown as Node<WorkflowNodeData>[],
    }))
    get().runValidation()
  },

  onEdgesChange: (changes) => {
    set((state) => ({ edges: applyEdgeChanges(changes, state.edges) }))
    get().runValidation()
  },

  onConnect: (connection) => {
    set((state) => ({
      edges: addEdge({ ...connection, type: 'smoothstep', animated: false }, state.edges),
    }))
    get().runValidation()
  },

  addNode: (node) => {
    set((state) => ({ nodes: [...state.nodes, node] }))
    get().runValidation()
  },

  updateNodeData: (nodeId, data) => {
    set((state) => ({
      nodes: state.nodes.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, ...data } as WorkflowNodeData } : n
      ),
    }))
    get().runValidation()
  },

  deleteNode: (nodeId) => {
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== nodeId),
      edges: state.edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
      selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
    }))
    get().runValidation()
  },

  selectNode: (id) => set({ selectedNodeId: id }),

  getSelectedNode: () => {
    const { nodes, selectedNodeId } = get()
    return nodes.find((n) => n.id === selectedNodeId)
  },

  setSimulating: (val) => set({ isSimulating: val }),
  setSimulationResult: (result) => set({ simulationResult: result }),

  runValidation: () => {
    const { nodes, edges } = get()
    set({ validation: validateWorkflow(nodes, edges) })
  },
}))
