# HR Workflow Designer

A visual, drag-and-drop HR workflow builder built with React, TypeScript, React Flow, and Tailwind CSS. Design, configure, and simulate multi-step HR processes without writing any code.

---

## Features

- **Visual Canvas** — drag nodes from the palette onto a React Flow canvas, connect them with edges, and reposition freely
- **5 Node Types** — Start, Task, Approval, Automated Step, and End nodes
- **Dynamic Config Panel** — click any node to open a context-sensitive form with full CRUD for all fields
- **Key-Value Editors** — editable metadata, custom fields, and dynamic action parameters
- **Mock API Layer** — `getAutomations()` returns available actions; `simulateWorkflow()` returns step-by-step logs
- **Simulation Panel** — run the workflow and watch per-node execution logs stream in real time
- **Live Validation** — errors and warnings update as you edit (missing Start node, disconnected nodes, missing task title, etc.)
- **Export to JSON** — serialize the entire workflow graph to a downloadable `.json` file
- **MiniMap** — bottom-right overview of the full canvas
- **Keyboard delete** — select a node or edge and press `Backspace` / `Delete` to remove it

---

## Tech Stack

| Layer | Library |
|---|---|
| UI Framework | React 18 + Vite |
| Language | TypeScript (strict) |
| Canvas / Graph | @xyflow/react v12 |
| Styling | Tailwind CSS v4 |
| State Management | Zustand v5 |
| Icons | Lucide React |
| Backend | None (mock API functions) |

---

## Folder Structure

```
src/
├── api/
│   └── mockApi.ts          # GET /automations, POST /simulate
├── components/
│   ├── forms/
│   │   ├── FormField.tsx   # Reusable Input, Select, Toggle, Field, Section
│   │   ├── KeyValueEditor.tsx
│   │   └── NodeForms.tsx   # Per-kind form components (Start/Task/Approval/Auto/End)
│   ├── nodes/
│   │   ├── BaseNode.tsx    # Shared node shell with handles + delete button
│   │   └── CustomNodes.tsx # StartNode, TaskNode, ApprovalNode, AutomatedNode, EndNode
│   ├── NodeConfigPanel.tsx # Right-side config panel (renders correct form by kind)
│   ├── NodePalette.tsx     # Left sidebar — draggable node items
│   ├── SimulationPanel.tsx # Bottom drawer — execution log output
│   ├── TopBar.tsx          # Title, validation badge, Run + Export buttons
│   ├── ValidationToast.tsx # Floating warning/error summary overlay
│   └── WorkflowCanvas.tsx  # ReactFlow instance, drag-drop handler, node registration
├── hooks/
│   ├── useAutomations.ts   # Fetches mock automation actions on mount
│   └── useSimulation.ts    # Wraps simulateWorkflow with loading/result state
├── store/
│   └── workflowStore.ts    # Zustand store — nodes, edges, selection, simulation, validation
├── types/
│   └── index.ts            # WorkflowNodeData union, AutomationAction, SimulationLog, etc.
├── utils/
│   ├── exportWorkflow.ts   # Serialises graph → JSON file download
│   └── validation.ts       # Pure validation function + generateId helper
├── App.tsx                 # Root layout: TopBar + Palette + Canvas + ConfigPanel
├── index.css               # CSS variables, React Flow overrides, animations
└── main.tsx
```

---

## How to Run

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install & start

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

### Build for production

```bash
npm run build
npm run preview
```

---

## Usage Guide

1. **Add nodes** — drag any node type from the left palette onto the canvas
2. **Connect nodes** — hover a node to reveal its handles (top = target, bottom = source), then drag between them
3. **Configure a node** — click a node to open its config panel on the right; edit fields live
4. **Delete** — hover a node and click the trash icon, or select and press `Backspace`
5. **Validate** — the top bar shows a live error/warning badge; click to expand details
6. **Simulate** — click **Run Workflow** to execute a BFS traversal of the graph with per-node logs
7. **Export** — click **Export JSON** to download the full graph as a `.json` file

---

## Architecture Decisions

### Zustand over Context/Redux
Zustand gives a flat, hook-based store with no boilerplate. For a single-page tool this is ideal — all workflow state (nodes, edges, selected node, simulation result, validation) lives in one place and is consumed directly by any component without prop drilling.

### Union discriminated type for node data
`WorkflowNodeData` is a discriminated union on `kind`. This gives exhaustive type-narrowing in switch statements (mock API, validation) while keeping the type system honest about which fields exist per node type. The `extends Record<string, unknown>` constraint is required by React Flow's generic `Node<T>` type.

### Mock API as pure async functions
`getAutomations` and `simulateWorkflow` are just `async` functions with `setTimeout` delays — no fetch, no server. This makes the data layer trivially replaceable: swap the bodies for real `fetch()` calls and nothing else changes.

### Separation of concerns
- **API layer** (`src/api/`) — data fetching / simulation logic only
- **Store** (`src/store/`) — state mutations only
- **Hooks** (`src/hooks/`) — side-effect coordination (loading flags, triggering API calls)
- **Components** — pure render; read from store, dispatch to store, no local business logic

### React Flow node registration
Custom nodes are registered via the `nodeTypes` map in `WorkflowCanvas`. Each node component receives `id`, `selected`, and `data` via React Flow's props — then casts `data` to the correct typed interface. This avoids any global node registry pattern.

---

## What Can Be Improved

| Area | Improvement |
|---|---|
| Persistence | Save/load workflow to `localStorage` or a real backend |
| Conditional edges | Support "yes/no" branching with labeled edge conditions |
| Undo / Redo | Integrate `useUndoable` or a history stack in Zustand |
| Auth & roles | Tie approver roles to a real user directory |
| Real simulation | Replace BFS mock with a proper workflow engine (Temporal, AWS Step Functions) |
| Edge labels | Display transition conditions on edges |
| Drag-to-reorder | Multi-select with box selection and group movement |
| Accessibility | Full keyboard navigation for palette and config panel |
| Tests | Unit tests for validation, mock API, and store mutations |
| Dark/light theme | CSS variable toggle for a light mode |
