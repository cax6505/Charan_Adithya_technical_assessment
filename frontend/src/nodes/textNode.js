// textNode.js
// ─────────────────────────────────────────────────────────
// Part 3: Enhanced Text Node
//   1. Dynamic resizing — width/height grow as text increases
//   2. Variable extraction — {{ varName }} creates input handles
// ─────────────────────────────────────────────────────────

import { useState, useEffect, useRef, useMemo } from 'react';
import { BaseNode } from './BaseNode';
import { Type } from 'lucide-react';
import { useStore } from '../store';

// Regex to match valid JS variable names inside double curly braces
// Matches: {{ input }}, {{myVar}}, {{ _private }}, {{ $special }}
// Won't match: {{ 123 }}, {{ my-var }}, {{ }}
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

/**
 * Extracts unique variable names from text.
 * "Hello {{ name }}, your {{ age }} is {{ name }}" → ["name", "age"]
 */
const extractVariables = (text) => {
  const variables = [];
  const seen = new Set();
  let match;

  // Reset regex lastIndex (because of the 'g' flag)
  VARIABLE_REGEX.lastIndex = 0;

  while ((match = VARIABLE_REGEX.exec(text)) !== null) {
    const varName = match[1];
    if (!seen.has(varName)) {
      seen.add(varName);
      variables.push(varName);
    }
  }

  return variables;
};

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const currText = data?.text || '';
  const textareaRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 220, height: 'auto' });

  // ── 1. Extract variables → dynamic input handles ──
  const variables = useMemo(() => extractVariables(currText), [currText]);

  // Convert variables to BaseNode input handle config
  const dynamicInputs = useMemo(
    () => variables.map((varName) => ({ id: varName })),
    [variables]
  );

  // ── 2. Dynamic resizing ──
  useEffect(() => {
    if (!textareaRef.current) return;

    const textarea = textareaRef.current;

    // Reset height to auto to get the correct scrollHeight
    textarea.style.height = 'auto';
    const scrollHeight = textarea.scrollHeight;
    textarea.style.height = `${scrollHeight}px`;

    // Calculate width based on longest line
    const lines = currText.split('\n');
    const longestLine = Math.max(...lines.map((line) => line.length));

    // Min width 220, grow by ~7.5px per character, max 500
    const newWidth = Math.min(Math.max(220, longestLine * 7.5 + 40), 500);

    setDimensions({
      width: newWidth,
      height: 'auto', // Let CSS handle it through textarea auto-grow
    });
  }, [currText]);

  const handleTextChange = (e) => {
    updateNodeField(id, 'text', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Text"
      icon={<Type size={14} strokeWidth={2.2} />}
      className="node-text"
      inputs={dynamicInputs}
      outputs={[{ id: 'output' }]}
      style={{ width: dimensions.width }}
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          className="text-node-textarea nodrag"
          placeholder="Type text... use {{ variable }} for inputs"
          rows={1}
        />
      </label>
      {variables.length > 0 && (
        <div className="text-node-variables">
          {variables.map((v) => (
            <span key={v} className="text-node-variable-tag">
              {v}
            </span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};

