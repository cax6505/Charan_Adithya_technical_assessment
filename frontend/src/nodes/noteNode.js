// noteNode.js
// Demonstrates: zero handles (standalone sticky note), textarea body

import { BaseNode } from './BaseNode';
import { StickyNote } from 'lucide-react';
import { useStore } from '../store';

export const NoteNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const content = data?.content || '';

  return (
    <BaseNode
      id={id}
      title="Note"
      icon={<StickyNote size={14} strokeWidth={2.2} />}
      className="note-node node-note"
    >
      <textarea
        value={content}
        onChange={(e) => updateNodeField(id, 'content', e.target.value)}
        rows={3}
        placeholder="Write a note..."
        className="nodrag"
      />
    </BaseNode>
  );
};

