
import React, { useState } from 'react';
import type { useMatrixState } from '../hooks/useMatrixState';
import PlusIcon from './icons/PlusIcon';
import SwitchIcon from './icons/SwitchIcon';

type MatrixControlsProps = ReturnType<typeof useMatrixState>;

const ControlInput: React.FC<{
  label: string;
  onAdd: (name: string) => void;
}> = ({ label, onAdd }) => {
  const [name, setName] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim());
      setName('');
    }
  };

  return (
    <form onSubmit={handleAdd} className="flex items-center gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={`New ${label}...`}
        className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md transition-colors duration-200 flex items-center justify-center"
      >
        <PlusIcon />
      </button>
    </form>
  );
};


export default function MatrixControls({
  dimensions,
  addDimensionItem,
  addFactors,
  removeFactors,
}: MatrixControlsProps): React.ReactElement {
  const hasFactors = dimensions.factors.length > 0;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-4 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <ControlInput label="Decision" onAdd={(name) => addDimensionItem('decisions', name)} />
        <ControlInput label="World" onAdd={(name) => addDimensionItem('worlds', name)} />
      </div>
      <button
        onClick={hasFactors ? removeFactors : addFactors}
        className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-md transition-all duration-200 transform hover:scale-105"
      >
        <SwitchIcon />
        {hasFactors ? 'Back to 2D (Aggregate Factors)' : 'Add Factors (Go to 3D)'}
      </button>
    </div>
  );
}
