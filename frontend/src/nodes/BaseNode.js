// BaseNode.js
// ─────────────────────────────────────────────────────────
// A reusable abstraction for pipeline nodes.
// Every node in the canvas delegates to this component,
// passing a declarative config (title, icon, handles, body).
// This eliminates boilerplate and ensures visual consistency.
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import { X, ChevronDown } from 'lucide-react';

/**
 * BaseNode — the single source of truth for node rendering.
 *
 * Props
 * ─────
 * @param {string}   id        — ReactFlow node id (passed automatically)
 * @param {string}   title     — Display name shown in the header
 * @param {string}   [icon]    — Emoji or text icon for the header
 * @param {Array}    [inputs]  — Left-side target handles
 *        Each entry: { id: string, label?: string, style?: object }
 * @param {Array}    [outputs] — Right-side source handles
 *        Each entry: { id: string, label?: string, style?: object }
 * @param {React.ReactNode} children — Body content (forms, text, etc.)
 * @param {string}   [className] — Extra CSS class on the wrapper
 * @param {object}   [style]     — Extra inline styles on the wrapper
 */
export const BaseNode = ({
  id,
  title,
  icon,
  inputs = [],
  outputs = [],
  children,
  className = '',
  style = {},
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const deleteNode = useStore((state) => state.deleteNode);

  // Evenly space handles when there are multiple on the same side
  const getHandleTopPercent = (index, total) => {
    if (total === 1) return 50;
    return ((index + 1) / (total + 1)) * 100;
  };

  return (
    <div className={`base-node ${className}`} style={style}>
      {/* ── Header ── */}
      <div className="node-header">
        <button
          className={`node-collapse-btn nodrag ${isCollapsed ? 'collapsed' : ''}`}
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? "Expand Node" : "Collapse Node"}
        >
          <ChevronDown size={12} strokeWidth={2.5} />
        </button>
        {icon && <span className="node-icon">{icon}</span>}
        <div className="node-title-container">
          <span className="node-title">{title}</span>
          <span className="node-subtitle">{id}</span>
        </div>
        <button
          className="node-delete-btn nodrag"
          type="button"
          onClick={() => deleteNode(id)}
          title="Delete Node"
        >
          <X size={12} strokeWidth={2.5} />
        </button>
      </div>

      {/* ── Body ── */}
      {!isCollapsed && (
        <div className="node-body">
          {children}
        </div>
      )}

      {/* ── Input Handles (left / target) ── */}
      {inputs.map((input, idx) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{
            top: `${getHandleTopPercent(idx, inputs.length)}%`,
            ...input.style,
          }}
        />
      ))}

      {/* ── Output Handles (right / source) ── */}
      {outputs.map((output, idx) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{
            top: `${getHandleTopPercent(idx, outputs.length)}%`,
            ...output.style,
          }}
        />
      ))}
    </div>
  );
};
