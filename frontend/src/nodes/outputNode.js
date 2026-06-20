// outputNode.js

import { BaseNode } from './BaseNode';
import { Upload } from 'lucide-react';
import { useStore } from '../store';

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const currName = data?.outputName || '';
  const outputType = data?.outputType || 'Text';

  return (
    <BaseNode
      id={id}
      title="Output"
      icon={<Upload size={14} strokeWidth={2.2} />}
      className="node-output"
      inputs={[{ id: 'value' }]}
    >
      <label>
        Name:
        <input
          type="text"
          value={currName}
          onChange={(e) => updateNodeField(id, 'outputName', e.target.value)}
          className="nodrag"
        />
      </label>
      <label>
        Type:
        <select value={outputType} onChange={(e) => updateNodeField(id, 'outputType', e.target.value)} className="nodrag">
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};
