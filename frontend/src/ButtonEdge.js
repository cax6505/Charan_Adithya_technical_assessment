import React from 'react';
import { getSmoothStepPath, EdgeLabelRenderer } from 'reactflow';
import { useStore } from './store';
import { X } from 'lucide-react';

export const ButtonEdge = ({
  id,
  source,
  target,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}) => {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  const onEdgesChange = useStore((state) => state.onEdgesChange);

  return (
    <>
      {/* Conduit pipe background line */}
      <path
        id={`${id}-bg`}
        className="edge-conduit-bg"
        d={edgePath}
      />

      {/* Fluid stream animated white foreground line */}
      <path
        id={id}
        style={style}
        className="edge-glow-path"
        d={edgePath}
        markerEnd={markerEnd}
      />

      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: 'all',
          }}
          className="edge-delete-container"
        >
          <button
            className="edge-delete-btn"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onEdgesChange([{ id, type: 'remove' }]);
            }}
            title="Delete Connection"
          >
            <X size={10} strokeWidth={3} />
          </button>
        </div>
      </EdgeLabelRenderer>
    </>
  );
};
