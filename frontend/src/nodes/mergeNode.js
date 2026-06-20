// mergeNode.js
// Demonstrates: multiple inputs converging into 1 output, dropdown strategy

import { BaseNode } from './BaseNode';
import { GitMerge } from 'lucide-react';
import { useStore } from '../store';

export const MergeNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const strategy = data?.strategy || 'concat';

  return (
    <BaseNode
      id={id}
      title="Merge"
      icon={<GitMerge size={14} strokeWidth={2.2} />}
      className="node-merge"
      inputs={[
        { id: 'inputA' },
        { id: 'inputB' },
      ]}
      outputs={[{ id: 'merged' }]}
    >
      <label>
        Strategy:
        <select value={strategy} onChange={(e) => updateNodeField(id, 'strategy', e.target.value)} className="nodrag">
          <option value="concat">Concat</option>
          <option value="zip">Zip</option>
          <option value="interleave">Interleave</option>
        </select>
      </label>
    </BaseNode>
  );
};

