// llmNode.js

import { BaseNode } from './BaseNode';
import { Cpu } from 'lucide-react';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon={<Cpu size={14} strokeWidth={2.2} />}
      className="node-llm"
      inputs={[
        { id: 'system' },
        { id: 'prompt' },
      ]}
      outputs={[{ id: 'response' }]}
    >
      <span>This is a LLM.</span>
    </BaseNode>
  );
};
