
import React from 'react';
import type { AggregatedScore, Decision } from '../types';

interface AggregatedResultsProps {
    scores: AggregatedScore[];
    decisions: Decision[];
}

export default function AggregatedResults({ scores, decisions }: AggregatedResultsProps): React.ReactElement {
    if (!scores || scores.length === 0) {
        return (
            <div className="bg-gray-700/50 rounded-lg p-4 text-center text-gray-400">
                <p>No factors added yet. Add factors to see aggregated results.</p>
            </div>
        );
    }
    
    const maxScore = Math.max(...scores.map(s => s.score));
    
    return (
        <div className="space-y-3 bg-gray-700/50 rounded-lg p-4">
            {[...scores]
                .sort((a, b) => b.score - a.score)
                .map(({ decisionId, score }) => {
                    const decision = decisions.find(d => d.id === decisionId);
                    const isBest = score === maxScore && scores.length > 1;

                    return (
                        <div
                            key={decisionId}
                            className={`p-4 rounded-lg transition-all duration-300 ${
                                isBest
                                ? 'bg-green-500/20 border-2 border-green-500 shadow-lg'
                                : 'bg-gray-800 border border-gray-600'
                            }`}
                        >
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-lg text-gray-200">{decision?.name ?? 'Unknown Decision'}</span>
                                <span className={`font-bold text-xl ${
                                    isBest ? 'text-green-400' : 'text-purple-400'
                                }`}>
                                    {score.toFixed(2)}
                                </span>
                            </div>
                             {isBest && <p className="text-xs text-green-400 mt-1 font-semibold">BEST OPTION</p>}
                        </div>
                    );
                })
            }
        </div>
    );
}
