// inputNode.js

import { BaseNode } from './BaseNode';
import { Download } from 'lucide-react';
import { useStore } from '../store';

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const currName = data?.inputName || '';
  const inputType = data?.inputType || 'Text';

  return (
    <BaseNode
      id={id}
      title="Input"
      icon={<Download size={14} strokeWidth={2.2} />}
      className="node-input"
      outputs={[{ id: 'value' }]}
    >
      <label>
        Name:
        <input
          type="text"
          value={currName}
          onChange={(e) => updateNodeField(id, 'inputName', e.target.value)}
          className="nodrag"
        />
      </label>
      <label>
        Type:
        <select value={inputType} onChange={(e) => updateNodeField(id, 'inputType', e.target.value)} className="nodrag">
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};

