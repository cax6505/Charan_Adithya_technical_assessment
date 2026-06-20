// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

/**
 * Generates the default state parameters for a newly spawned node.
 * This guarantees consistency between drag-drop, right-click, and click spawning.
 */
export const getInitNodeData = (nodeID, type) => {
  let nodeData = { id: nodeID, nodeType: `${type}` };
  if (type === 'customInput') {
    nodeData.inputName = nodeID.replace('customInput-', 'input_');
    nodeData.inputType = 'Text';
  } else if (type === 'customOutput') {
    nodeData.outputName = nodeID.replace('customOutput-', 'output_');
    nodeData.outputType = 'Text';
  } else if (type === 'text') {
    nodeData.text = '{{input}}';
  } else if (type === 'api') {
    nodeData.url = 'https://api.example.com';
    nodeData.method = 'GET';
  } else if (type === 'filter') {
    nodeData.condition = 'value > 0';
  } else if (type === 'merge') {
    nodeData.strategy = 'concat';
  } else if (type === 'timer') {
    nodeData.delay = 5;
    nodeData.repeat = false;
  } else if (type === 'note') {
    nodeData.content = 'Add your notes here...';
  }
  return nodeData;
};

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {},
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    addNodeWithType: (type, position) => {
        const nodeID = get().getNodeID(type);
        const data = getInitNodeData(nodeID, type);
        const newNode = {
            id: nodeID,
            type,
            position,
            data,
        };
        get().addNode(newNode);
    },
    deleteNode: (nodeId) => {
        set({
            nodes: get().nodes.filter((node) => node.id !== nodeId),
            edges: get().edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
        });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    onConnect: (connection) => {
      set({
        edges: addEdge({...connection, type: 'button', animated: true, markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}}, get().edges),
      });
    },
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            return {
              ...node,
              data: {
                ...node.data,
                [fieldName]: fieldValue,
              },
            };
          }
          return node;
        }),
      });
    },
  }));

