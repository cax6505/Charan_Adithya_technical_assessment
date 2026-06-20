# ⚡ NodeFlow: Interactive Pipeline & Workflow Builder

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge&logo=react&logoColor=white)](https://github.com/pmndrs/zustand)
[![React Flow](https://img.shields.io/badge/React_Flow-FF007F?style=for-the-badge&logo=reactflow&logoColor=white)](https://reactflow.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

An advanced, full-stack visual workspace for designing modular computational workflows, automated AI pipelines, and data-routing graphs. Features an ultra-responsive, glassmorphic UI canvas on the frontend and topological cycle-validation services powered by a Python backend.

---

##  Core System Capabilities

### Dynamic Handle & Variable Extraction
Writing standard parameters can be slow and error-prone. The **Text Node** incorporates a regex-driven parser that extracts template variables wrapped in double curly braces (e.g., `{{ my_variable }}`) on every keypress. The node dynamically generates matching left-side input handles on the DOM and automatically resizes its canvas area to fit the text content perfectly.

### Interactive Neon Edge Routing
Connections between nodes are rendered using a custom multi-layer SVG pathing mechanism (`ButtonEdge`). The paths emulate flowing data lines with a CSS dash-offset keyframe animation. To streamline canvas management, each connection includes an interactive deletion control positioned precisely at its geometric midpoint.

### Right-Click Context Spawner
In addition to the top toolbar, the editor implements an asynchronous, mouse-positioned context menu. Right-clicking anywhere on the grid spawns a searchable list with fuzzy text filtering, allowing developers to type and press Enter to drop nodes precisely under the cursor.

### Topological Validation (DAG check)
Workflows are sent to the backend as serialized adjacency lists. The system runs **Kahn's Topological Sort** in $O(V + E)$ time to confirm the graph is a Directed Acyclic Graph (DAG) before execution, preventing infinite loops and visual bottlenecks.

---

## Technology Stack

| Layer | Technology | Primary Role |
| :--- | :--- | :--- |
| **Frontend UI** | React 18, React Flow v11 | Canvas render, drag-and-drop actions, node port routing. |
| **State Management** | Zustand (Shallow selectors) | Global single source of truth, atomic node field updates. |
| **Styling & Theme** | Vanilla CSS, Google Fonts | Glassmorphism, neon flow animations, responsive overlays. |
| **Backend Framework** | FastAPI (ASGI), Pydantic | Schema validation, REST API routing, high-concurrency requests. |
| **Graph Algorithms** | Python standard library | Kahn's algorithm cycle validation using adjacency mapping. |

---

## Repository Structure

```
├── backend/
│   ├── main.py              # FastAPI server, request schemas & Kahn's validation algorithm
│   └── venv/                # Configured Python 3 virtual environment
├── frontend/
│   ├── src/
│   │   ├── nodes/           # Specialized canvas node modules
│   │   │   ├── BaseNode.js  # Main node wrapper (collapse, delete, port spacing)
│   │   │   ├── textNode.js  # Dynamic variable parser & self-resizing textarea
│   │   │   └── index.js     # Barrel export for easy imports
│   │   ├── App.js           # Structural container loading the editor modules
│   │   ├── ButtonEdge.js    # Multi-layer custom edges with inline removal controls
│   │   ├── store.js         # Zustand global state store (immutability patterns)
│   │   ├── ui.js            # React Flow canvas wrapper & context-menu logic
│   │   ├── submit.js        # Graph serialization layer & API client modal
│   │   └── index.css        # Theme constants, CSS variables, glassmorphic layout
│   └── package.json         # Frontend configuration & script hooks
└── CODE_WALKTHROUGH.md      # Professional design defense & interview guide
```

---

## Development Environment Setup

Ensure you have **Node.js (v16+)** and **Python (v3.9+)** installed on your system.

### 1. Run the Python Validation Backend
The backend utilizes FastAPI to validate visual graphs.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Activate the pre-configured virtual environment:
   * **macOS / Linux**:
     ```bash
     source venv/bin/activate
     ```
   * **Windows (Command Prompt)**:
     ```cmd
     venv\Scripts\activate.bat
     ```
   * **Windows (PowerShell)**:
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
3. Install the dependencies (if you are setting up a fresh machine):
   ```bash
   pip install -r requirements.txt
   # Or install directly: pip install fastapi uvicorn pydantic
   ```
4. Start the development server using Uvicorn:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   * The API server will boot at `http://localhost:8000`
   * You can test validation requests directly via the Interactive Swagger docs at `http://localhost:8000/docs`

### 2. Run the React Frontend
The frontend renders the interactive visual grid.

1. Open a new terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Boot the development web server:
   ```bash
   npm start
   ```
   * The web page will automatically load at `http://localhost:3000`.

---

## API Endpoints & Request Schema

### **POST** `/pipelines/parse`
Validates a serialized React Flow graph and evaluates it for cyclic routes.

* **Request Body** (`application/json`):
  ```json
  {
    "nodes": [
      { "id": "input-1", "type": "customInput", "data": { "inputName": "input_1", "inputType": "Text" } },
      { "id": "text-1", "type": "text", "data": { "text": "Hello {{input_1}}" } }
    ],
    "edges": [
      { "id": "e1-2", "source": "input-1", "target": "text-1" }
    ]
  }
  ```

* **Success Response** (`200 OK`):
  ```json
  {
    "num_nodes": 2,
    "num_edges": 1,
    "is_dag": true
  }
  ```

---

## Graph Algorithm: Kahn's Cycle Detection

To confirm that the node structures are acyclic, the FastAPI backend processes the graph via **Kahn's Topological Sort (Breadth-First Search)**:

1. **Calculate In-Degrees**: Computes the number of incoming edges pointing into each node.
2. **Queue Initial Nodes**: Gathers all nodes that have an in-degree of `0` (entry parameters with no parent dependencies) and pushes them to a traversal queue.
3. **Decrement & Propagate**: Pops a node, increments the visited count, and traverses its outgoing connections, decrementing the in-degree of downstream target nodes. If a target node's in-degree drops to `0`, it is added to the queue.
4. **Evaluate Cycle**: If the total count of visited nodes is less than the number of nodes in the graph, a cycle exists (resulting in `is_dag: false`).

$$\text{Time Complexity: } O(V + E) \quad | \quad \text{Space Complexity: } O(V + E)$$


