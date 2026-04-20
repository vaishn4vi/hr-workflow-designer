import { useWorkflowStore } from '../store/workflowStore'
import { simulateWorkflow } from '../api/mockApi'

export function useSimulation() {
  const { nodes, edges, isSimulating, simulationResult, setSimulating, setSimulationResult } =
    useWorkflowStore()

  const runSimulation = async () => {
    setSimulating(true)
    setSimulationResult(null)
    try {
      const result = await simulateWorkflow(nodes, edges)
      setSimulationResult(result)
    } catch (err) {
      setSimulationResult({
        success: false,
        logs: [
          {
            step: 0,
            nodeId: '',
            nodeLabel: 'System',
            message: `Unexpected error: ${String(err)}`,
            level: 'error',
            timestamp: new Date().toLocaleTimeString(),
          },
        ],
        summary: 'Simulation failed with an unexpected error.',
      })
    } finally {
      setSimulating(false)
    }
  }

  const clearSimulation = () => setSimulationResult(null)

  return { runSimulation, clearSimulation, isSimulating, simulationResult }
}
