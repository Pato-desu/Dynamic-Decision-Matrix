
import React, { useState } from 'react';
import type { useMatrixState } from '../hooks/useMatrixState';
import TrashIcon from './icons/TrashIcon';
import PlusIcon from './icons/PlusIcon';

type FactorMatrixViewProps = ReturnType<typeof useMatrixState>;

const EditableHeader: React.FC<{
    value: string;
    onChange: (value: string) => void;
    className?: string;
}> = ({ value, onChange, className }) => (
    <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`bg-transparent p-1 w-full font-semibold focus:outline-none focus:bg-gray-600 rounded ${className}`}
    />
);

const NumberInput: React.FC<{
    value: number;
    onChange: (value: number) => void;
    className?: string;
    step?: number;
    min?: number;
    max?: number;
}> = ({ value, onChange, className, ...props }) => (
    <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className={`bg-gray-700 border border-gray-600 rounded-md p-1 text-center w-24 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        {...props}
    />
);

const AddFactorControl: React.FC<{ onAdd: (name: string) => void }> = ({ onAdd }) => {
    const [name, setName] = useState('');
    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onAdd(name.trim());
            setName('');
        }
    };
    return (
        <form onSubmit={handleAdd} className="flex items-center gap-2 mt-4 p-2">
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="New Factor Name..."
                className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md transition-colors"><PlusIcon /></button>
        </form>
    );
};

export default function FactorMatrixView({ dimensions, updateDimension, removeDimensionItem, addNewFactor, getCellValue, updateCell }: FactorMatrixViewProps) {
    const { decisions, worlds, factors } = dimensions;
    const [activeDecisionId, setActiveDecisionId] = useState<string | null>(decisions[0]?.id || null);

    const effectiveDecisionId = decisions.some(d => d.id === activeDecisionId)
        ? activeDecisionId
        : (decisions[0]?.id ?? null);

    return (
        <div>
            <div className="flex flex-wrap border-b-2 border-gray-600 mb-4">
                {decisions.map(decision => (
                    <button
                        key={decision.id}
                        onClick={() => setActiveDecisionId(decision.id)}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${effectiveDecisionId === decision.id ? 'border-b-2 border-purple-500 text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        {decision.name}
                    </button>
                ))}
            </div>
            {effectiveDecisionId && (
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b-2 border-gray-600">
                                <th className="p-2 text-left w-1/4">Factor (Weight)</th>
                                {worlds.map(world => (
                                    <th key={world.id} className="p-2 text-center align-top">
                                        <EditableHeader value={world.name} onChange={(name) => updateDimension('worlds', world.id, { name })} />
                                        <div className="mt-1">
                                            <NumberInput value={world.probability} onChange={(p) => updateDimension('worlds', world.id, { probability: p })} step={0.01} min={0} max={1} />
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {factors.map(factor => (
                                <tr key={factor.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                                    <td className="p-2 font-semibold">
                                        <div className="flex items-center gap-2">
                                            <EditableHeader value={factor.name} onChange={(name) => updateDimension('factors', factor.id, { name })} className="flex-grow" />
                                            <NumberInput value={factor.weight} onChange={(w) => updateDimension('factors', factor.id, { weight: w })} step={0.01} min={0} max={1} />
                                            <button onClick={() => removeDimensionItem('factors', factor.id)} className="text-gray-400 hover:text-red-500 transition-colors"><TrashIcon /></button>
                                        </div>
                                    </td>
                                    {worlds.map(world => (
                                        <td key={world.id} className="p-2 text-center">
                                            <NumberInput value={getCellValue(effectiveDecisionId, world.id, factor.id)} onChange={(val) => updateCell(effectiveDecisionId, world.id, factor.id, val)} />
                                        </td>
                                    ))}
</tr>
                            ))}
                        </tbody>
                    </table>
                    <AddFactorControl onAdd={addNewFactor} />
                </div>
            )}
        </div>
    );
}
