// timerNode.js
// Demonstrates: number input + checkbox toggle, pass-through handles

import { BaseNode } from './BaseNode';
import { Clock } from 'lucide-react';
import { useStore } from '../store';

export const TimerNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const delay = data?.delay !== undefined ? data.delay : 5;
  const repeat = !!data?.repeat;

  return (
    <BaseNode
      id={id}
      title="Timer"
      icon={<Clock size={14} strokeWidth={2.2} />}
      className="node-timer"
      inputs={[{ id: 'trigger' }]}
      outputs={[{ id: 'output' }]}
    >
      <label>
        Delay (s):
        <input
          type="number"
          min="0"
          value={delay}
          onChange={(e) => updateNodeField(id, 'delay', Number(e.target.value))}
          className="nodrag"
        />
      </label>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={repeat}
          onChange={(e) => updateNodeField(id, 'repeat', e.target.checked)}
          className="nodrag"
        />
        Repeat
      </label>
    </BaseNode>
  );
};

