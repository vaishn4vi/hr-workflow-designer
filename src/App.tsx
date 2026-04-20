import React from 'react'
import { ReactFlowProvider } from '@xyflow/react'
import { TopBar } from './components/TopBar'
import { NodePalette } from './components/NodePalette'
import { WorkflowCanvas } from './components/WorkflowCanvas'
import { NodeConfigPanel } from './components/NodeConfigPanel'
import { SimulationPanel } from './components/SimulationPanel'
import { ValidationToast } from './components/ValidationToast'
import { useWorkflowStore } from './store/workflowStore'

function App() {
  const { selectedNodeId } = useWorkflowStore()

  return (
    <ReactFlowProvider>
      <div className="flex flex-col h-screen bg-[var(--bg-primary)] overflow-hidden">
        {/* Top bar */}
        <TopBar />

        {/* Main layout */}
        <div className="flex flex-1 overflow-hidden relative">
          {/* Left: Node palette */}
          <NodePalette />

          {/* Center: Canvas */}
          <div className="flex-1 relative flex flex-col overflow-hidden">
            <WorkflowCanvas />
            <SimulationPanel />
            <ValidationToast />
          </div>

          {/* Right: Config panel (conditional) */}
          {selectedNodeId && <NodeConfigPanel />}
        </div>
      </div>
    </ReactFlowProvider>
  )
}

export default App
