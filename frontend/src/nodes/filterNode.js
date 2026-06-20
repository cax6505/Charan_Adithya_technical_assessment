// filterNode.js
// Demonstrates: single text field, 1 input, 2 outputs (branching)

import { BaseNode } from './BaseNode';
import { Sliders } from 'lucide-react';
import { useStore } from '../store';

export const FilterNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const condition = data?.condition || '';

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon={<Sliders size={14} strokeWidth={2.2} />}
      className="node-filter"
      inputs={[{ id: 'data' }]}
      outputs={[
        { id: 'pass' },
        { id: 'reject' },
      ]}
    >
      <label>
        Condition:
        <input
          type="text"
          value={condition}
          onChange={(e) => updateNodeField(id, 'condition', e.target.value)}
          className="nodrag"
        />
      </label>
    </BaseNode>
  );
};

