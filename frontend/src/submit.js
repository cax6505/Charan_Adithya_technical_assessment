// submit.js
// ─────────────────────────────────────────────────────────
// Part 4: Submit pipeline to backend
//   - Sends nodes and edges to /pipelines/parse
//   - Displays response in a styled alert modal
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { Zap, Loader2, AlertTriangle, BarChart3, CheckCircle2, XCircle } from 'lucide-react';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [alertData, setAlertData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async () => {
        if (isLoading) return;
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();
            setAlertData(data);
        } catch (error) {
            // Show error in a user-friendly way
            setAlertData({
                error: true,
                message: error.message || 'Failed to connect to backend. Is the server running?',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const closeAlert = () => {
        setAlertData(null);
    };

    return (
        <>
            <div className="submit-bar">
                <button
                    className="submit-btn"
                    type="button"
                    onClick={handleSubmit}
                    disabled={isLoading}
                >
                    <span className="submit-btn-icon">
                        {isLoading ? <Loader2 size={14} className="spin-icon" /> : <Zap size={13} fill="currentColor" />}
                    </span>
                    {isLoading ? 'Analyzing...' : 'Submit Pipeline'}
                </button>
            </div>

            {/* ── Alert Modal ── */}
            {alertData && (
                <div className="alert-overlay" onClick={closeAlert}>
                    <div className="alert-modal" onClick={(e) => e.stopPropagation()}>
                        {alertData.error ? (
                            <>
                                <div className="alert-title">
                                    <span className="alert-title-icon">
                                        <AlertTriangle size={20} color="#ef4444" />
                                    </span>
                                    Error
                                </div>
                                <div className="alert-stats">
                                    <div className="alert-stat">
                                        <span className="alert-stat-label">Message</span>
                                        <span className="alert-stat-value" style={{ color: '#ef4444' }}>{alertData.message}</span>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="alert-title">
                                    <span className="alert-title-icon">
                                        <BarChart3 size={20} />
                                    </span>
                                    Pipeline Analysis
                                </div>
                                <div className="alert-stats">
                                    <div className="alert-stat">
                                        <span className="alert-stat-label">Nodes</span>
                                        <span className="alert-stat-value">{alertData.num_nodes}</span>
                                    </div>
                                    <div className="alert-stat">
                                        <span className="alert-stat-label">Edges</span>
                                        <span className="alert-stat-value">{alertData.num_edges}</span>
                                    </div>
                                    <div className="alert-stat">
                                        <span className="alert-stat-label">Is DAG?</span>
                                        <span className={`alert-stat-value ${alertData.is_dag ? 'is-dag' : 'not-dag'}`}>
                                            {alertData.is_dag ? (
                                                <>
                                                    <CheckCircle2 size={13} strokeWidth={2.5} /> Yes
                                                </>
                                            ) : (
                                                <>
                                                    <XCircle size={13} strokeWidth={2.5} /> No
                                                </>
                                            )}
                                        </span>
                                    </div>
                                </div>
                            </>
                        )}
                        <button className="alert-close-btn" onClick={closeAlert}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};
