# backend/main.py
# ─────────────────────────────────────────────────────────
# Part 4: Pipeline parsing endpoint
#   - Accepts nodes and edges from the frontend
#   - Counts nodes and edges
#   - Checks if the pipeline forms a DAG (Directed Acyclic Graph)
# ─────────────────────────────────────────────────────────

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque


app = FastAPI()

# ── CORS — allow the React dev server to call this API ──
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Request / Response Models ──
class PipelineRequest(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


def is_dag(nodes: List[Dict], edges: List[Dict]) -> bool:
    """
    Check if the graph formed by nodes and edges is a Directed Acyclic Graph.
    
    Uses Kahn's algorithm (BFS-based topological sort):
    1. Build adjacency list and in-degree count from edges
    2. Start BFS from all nodes with in-degree 0
    3. For each visited node, decrement in-degree of its neighbors
    4. If all nodes are visited → DAG; otherwise → has cycle(s)
    """
    # Collect all node IDs
    node_ids = set(node.get('id') for node in nodes)

    if len(node_ids) == 0:
        return True  # Empty graph is trivially a DAG

    # Build adjacency list and in-degree map
    adj = defaultdict(list)
    in_degree = defaultdict(int)

    # Initialize in-degree for all nodes to 0
    for node_id in node_ids:
        in_degree[node_id] = in_degree.get(node_id, 0)

    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source in node_ids and target in node_ids:
            adj[source].append(target)
            in_degree[target] += 1

    # BFS with nodes that have in-degree 0
    queue = deque([n for n in node_ids if in_degree[n] == 0])
    visited_count = 0

    while queue:
        node = queue.popleft()
        visited_count += 1
        for neighbor in adj[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If we visited all nodes, there's no cycle → it's a DAG
    return visited_count == len(node_ids)


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineRequest):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag = is_dag(pipeline.nodes, pipeline.edges)

    return PipelineResponse(
        num_nodes=num_nodes,
        num_edges=num_edges,
        is_dag=dag,
    )
