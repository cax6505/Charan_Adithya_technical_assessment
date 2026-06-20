// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div className="toolbar">
            <div className="toolbar-title">Pipeline Nodes</div>
            <div className="toolbar-nodes">
                <div className="toolbar-group">
                    <span className="toolbar-group-label">Data</span>
                    <DraggableNode type='customInput' label='Input' />
                    <DraggableNode type='customOutput' label='Output' />
                    <DraggableNode type='text' label='Text' />
                    <DraggableNode type='note' label='Note' />
                </div>
                <div className="toolbar-group">
                    <span className="toolbar-group-label">Logic</span>
                    <DraggableNode type='llm' label='LLM' />
                    <DraggableNode type='api' label='API' />
                    <DraggableNode type='filter' label='Filter' />
                    <DraggableNode type='merge' label='Merge' />
                </div>
                <div className="toolbar-group">
                    <span className="toolbar-group-label">Utilities</span>
                    <DraggableNode type='timer' label='Timer' />
                </div>
            </div>
        </div>
    );
};
