// draggableNode.js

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
} from 'lucide-react';
import { useStore } from './store';

// Icon map for each node type — gives visual identity in the toolbar
const nodeIcons = {
  customInput: <Download size={14} strokeWidth={2.2} />,
  llm: <Cpu size={14} strokeWidth={2.2} />,
  customOutput: <Upload size={14} strokeWidth={2.2} />,
  text: <Type size={14} strokeWidth={2.2} />,
  api: <Globe size={14} strokeWidth={2.2} />,
  filter: <Sliders size={14} strokeWidth={2.2} />,
  merge: <GitMerge size={14} strokeWidth={2.2} />,
  timer: <Clock size={14} strokeWidth={2.2} />,
  note: <StickyNote size={14} strokeWidth={2.2} />,
};

// Maps node type keys → CSS accent class names
const nodeAccentClass = {
  customInput: 'node-input',
  llm: 'node-llm',
  customOutput: 'node-output',
  text: 'node-text',
  api: 'node-api',
  filter: 'node-filter',
  merge: 'node-merge',
  timer: 'node-timer',
  note: 'node-note',
};

const nodeTooltips = {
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

export const DraggableNode = ({ type, label }) => {
  const addNodeWithType = useStore((state) => state.addNodeWithType);

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleSpawn = () => {
    const position = {
      x: 150 + Math.random() * 100,
      y: 150 + Math.random() * 100,
    };
    addNodeWithType(type, position);
  };

  return (
    <div
      className={`draggable-node ${nodeAccentClass[type] || ''}`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      onClick={handleSpawn}
      draggable
      data-tooltip={nodeTooltips[type] || ''}
      title="Click or drag to add to canvas"
    >
      <span className="draggable-node-icon">{nodeIcons[type] || '⚡'}</span>
      <span className="draggable-node-label">{label}</span>
    </div>
  );
};