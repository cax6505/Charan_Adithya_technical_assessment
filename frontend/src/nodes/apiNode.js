// apiNode.js
// Demonstrates: multiple field types (text input + dropdown), 1 input, 1 output

import { BaseNode } from './BaseNode';
import { Globe } from 'lucide-react';
import { useStore } from '../store';

export const APINode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const url = data?.url || '';
  const method = data?.method || 'GET';

  return (
    <BaseNode
      id={id}
      title="API"
      icon={<Globe size={14} strokeWidth={2.2} />}
      className="node-api"
      inputs={[{ id: 'body' }]}
      outputs={[{ id: 'response' }]}
    >
      <label>
        URL:
        <input
          type="text"
          value={url}
          onChange={(e) => updateNodeField(id, 'url', e.target.value)}
          className="nodrag"
        />
      </label>
      <label>
        Method:
        <select value={method} onChange={(e) => updateNodeField(id, 'method', e.target.value)} className="nodrag">
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </label>
    </BaseNode>
  );
};

