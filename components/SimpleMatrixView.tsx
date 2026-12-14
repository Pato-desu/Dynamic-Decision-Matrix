
import React from 'react';
import type { useMatrixState } from '../hooks/useMatrixState';
import TrashIcon from './icons/TrashIcon';

type SimpleMatrixViewProps = ReturnType<typeof useMatrixState>;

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

export default function SimpleMatrixView({ dimensions, updateDimension, removeDimensionItem, getCellValue, updateCell }: SimpleMatrixViewProps) {
    const { decisions, worlds } = dimensions;

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="border-b-2 border-gray-600">
                        <th className="p-2 text-left w-1/4"></th>
                        {worlds.map(world => (
                            <th key={world.id} className="p-2 text-center align-top">
                                <div className="flex items-center gap-2 justify-center">
                                    <EditableHeader value={world.name} onChange={(name) => updateDimension('worlds', world.id, { name })} />
                                    <button onClick={() => removeDimensionItem('worlds', world.id)} className="text-gray-400 hover:text-red-500 transition-colors"><TrashIcon /></button>
                                </div>
                                <div className="mt-1">
                                    <NumberInput value={world.probability} onChange={(p) => updateDimension('worlds', world.id, { probability: p })} step={0.01} min={0} max={1} />
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {decisions.map(decision => (
                        <tr key={decision.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                            <td className="p-2 font-semibold text-left">
                                <div className="flex items-center gap-2">
                                    <EditableHeader value={decision.name} onChange={(name) => updateDimension('decisions', decision.id, { name })} />
                                    <button onClick={() => removeDimensionItem('decisions', decision.id)} className="text-gray-400 hover:text-red-500 transition-colors"><TrashIcon /></button>
                                </div>
                            </td>
                            {worlds.map(world => (
                                <td key={world.id} className="p-2 text-center">
                                    <NumberInput value={getCellValue(decision.id, world.id, undefined)} onChange={(val) => updateCell(decision.id, world.id, undefined, val)} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
