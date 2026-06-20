// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { APINode } from './nodes/apiNode';
import { FilterNode } from './nodes/filterNode';
import { MergeNode } from './nodes/mergeNode';
import { TimerNode } from './nodes/timerNode';
import { NoteNode } from './nodes/noteNode';
import { ButtonEdge } from './ButtonEdge';
import {
  Download,
  Cpu,
  Upload,
  Type,
  Globe,
  Sliders,
  GitMerge,
  Clock,
  StickyNote,
  Search,
  HelpCircle,
  Sparkles,
  Command,
  X,
} from 'lucide-react';

import 'reactflow/dist/style.css';

const nodeIcons = {
  customInput: <Download size={13} strokeWidth={2.2} />,
  llm: <Cpu size={13} strokeWidth={2.2} />,
  customOutput: <Upload size={13} strokeWidth={2.2} />,
  text: <Type size={13} strokeWidth={2.2} />,
  api: <Globe size={13} strokeWidth={2.2} />,
  filter: <Sliders size={13} strokeWidth={2.2} />,
  merge: <GitMerge size={13} strokeWidth={2.2} />,
  timer: <Clock size={13} strokeWidth={2.2} />,
  note: <StickyNote size={13} strokeWidth={2.2} />,
};

const nodeLabels = {
  customInput: 'Input',
  llm: 'LLM',
  customOutput: 'Output',
  text: 'Text',
  api: 'API',
  filter: 'Filter',
  merge: 'Merge',
  timer: 'Timer',
  note: 'Note',
};

const nodeDescriptions = {
  customInput: 'Spawns starting entry parameters',
  llm: 'Processes prompts with AI models',
  customOutput: 'Logs final workflow results',
  text: 'Variable-injected prompt template',
  api: 'Queries JSON service endpoints',
  filter: 'Conditional branching & routing',
  merge: 'Combines multiple streams',
  timer: 'Periodic execution scheduler',
  note: 'Canvas sticky documentation notes',
};

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  api: APINode,
  filter: FilterNode,
  merge: MergeNode,
  timer: TimerNode,
  note: NoteNode,
};

const edgeTypes = {
  button: ButtonEdge,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  addNodeWithType: state.addNodeWithType,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      addNodeWithType,
      onNodesChange,
      onEdgesChange,
      onConnect,
    } = useStore(selector, shallow);

    const [menuVisible, setMenuVisible] = useState(false);
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
    const [spawnPosition, setSpawnPosition] = useState({ x: 0, y: 0 });
    const [menuSearch, setMenuSearch] = useState('');
    const [shortcutsOpen, setShortcutsOpen] = useState(false);


    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            addNodeWithType(type, position);
          }
        },
        [reactFlowInstance, addNodeWithType]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onContextMenu = useCallback(
        (event) => {
            event.preventDefault();
            if (!reactFlowInstance) return;

            const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
            
            // Client coordinates for position styling
            setMenuPosition({
                x: event.clientX - reactFlowBounds.left,
                y: event.clientY - reactFlowBounds.top,
            });

            // Projection coordinates for node spawning
            const canvasCoords = reactFlowInstance.project({
                x: event.clientX - reactFlowBounds.left,
                y: event.clientY - reactFlowBounds.top,
            });
            setSpawnPosition(canvasCoords);
            setMenuVisible(true);
            setMenuSearch('');
        },
        [reactFlowInstance]
    );

    const handleCloseMenu = () => {
        setMenuVisible(false);
        setMenuSearch('');
    };

    const handleAddNodeFromMenu = (type) => {
        addNodeWithType(type, spawnPosition);
        handleCloseMenu();
    };

    const filteredNodeTypes = Object.keys(nodeTypes).filter((type) =>
        nodeLabels[type].toLowerCase().includes(menuSearch.toLowerCase())
    );

    return (
        <div ref={reactFlowWrapper} className="pipeline-canvas">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                onPaneClick={handleCloseMenu}
                onPaneContextMenu={onContextMenu}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
            >
                <Background
                  variant="dots"
                  color="rgba(255, 255, 255, 0.18)"
                  gap={gridSize}
                  size={1.5}
                />
                <Controls />
                <MiniMap
                  nodeColor={(node) => {
                    switch (node.type) {
                      case 'customInput': return '#10b981';
                      case 'customOutput': return '#f59e0b';
                      case 'llm': return '#8b5cf6';
                      case 'text': return '#3b82f6';
                      case 'api': return '#ec4899';
                      case 'filter': return '#14b8a6';
                      case 'merge': return '#ef4444';
                      case 'timer': return '#06b6d4';
                      case 'note': return '#84cc16';
                      default: return 'rgba(156, 163, 175, 0.5)';
                    }
                  }}
                  maskColor="rgba(10, 13, 20, 0.65)"
                  nodeStrokeWidth={0}
                  nodeBorderRadius={4}
                />
            </ReactFlow>

            {/* ── Empty Canvas Guide ── */}
            {nodes.length === 0 && (
                <div className="canvas-welcome-guide">
                    <Sparkles size={20} className="welcome-icon" />
                    <h3>Create your pipeline</h3>
                    <p>Right-click anywhere on the grid or drag nodes from the toolbar above to start building.</p>
                </div>
            )}

            {/* ── Context Menu with Search ── */}
            {menuVisible && (
                <div
                    className="canvas-context-menu"
                    style={{
                        position: 'absolute',
                        top: menuPosition.y,
                        left: menuPosition.x,
                        zIndex: 1000,
                    }}
                >
                    <div className="context-menu-search">
                        <Search size={12} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search nodes..."
                            value={menuSearch}
                            onChange={(e) => setMenuSearch(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <div className="context-menu-list">
                        {filteredNodeTypes.length > 0 ? (
                            filteredNodeTypes.map((type) => (
                                <button
                                    key={type}
                                    className="context-menu-item"
                                    type="button"
                                    onClick={() => handleAddNodeFromMenu(type)}
                                >
                                    <span className="context-menu-item-icon">
                                        {nodeIcons[type]}
                                    </span>
                                    <div className="context-menu-item-content">
                                        <span className="context-menu-item-label">
                                            {nodeLabels[type]}
                                        </span>
                                        <span className="context-menu-item-desc">
                                            {nodeDescriptions[type]}
                                        </span>
                                    </div>
                                </button>
                            ))
                        ) : (
                            <div className="context-menu-no-results">No nodes found</div>
                        )}
                    </div>
                </div>
            )}

            {/* ── Keyboard Shortcuts Guide ── */}
            <button
                className={`shortcuts-toggle-btn ${shortcutsOpen ? 'active' : ''}`}
                type="button"
                onClick={() => setShortcutsOpen(!shortcutsOpen)}
                title="Keyboard Shortcuts Cheat-sheet"
            >
                <HelpCircle size={20} />
            </button>

            {shortcutsOpen && (
                <div className="shortcuts-panel">
                    <div className="shortcuts-header">
                        <h4>Keyboard Controls</h4>
                        <button type="button" onClick={() => setShortcutsOpen(false)}>
                            <X size={14} />
                        </button>
                    </div>
                    <div className="shortcuts-list">
                        <div className="shortcut-row">
                            <span className="shortcut-key"><Command size={10} style={{ marginRight: 2 }} />/ Del</span>
                            <span className="shortcut-desc">Delete selected card</span>
                        </div>
                        <div className="shortcut-row">
                            <span className="shortcut-key">Right Click</span>
                            <span className="shortcut-desc">Open Context Spawn menu</span>
                        </div>
                        <div className="shortcut-row">
                            <span className="shortcut-key">Scroll</span>
                            <span className="shortcut-desc">Zoom Canvas in / out</span>
                        </div>
                        <div className="shortcut-row">
                            <span className="shortcut-key">Drag Space</span>
                            <span className="shortcut-desc">Pan canvas viewport</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
