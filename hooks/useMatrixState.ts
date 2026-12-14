
import { useState, useCallback, useMemo } from 'react';
import type { Decision, World, Factor, Cell, Dimensions, AggregatedScore } from '../types';

const generateId = (): string => `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

const initialDecisions: Decision[] = [
  { id: generateId(), name: 'Invest in Project A' },
  { id: generateId(), name: 'Invest in Project B' },
];

const initialWorlds: World[] = [
  { id: generateId(), name: 'High Growth', probability: 0.3 },
  { id: generateId(), name: 'Moderate Growth', probability: 0.5 },
  { id: generateId(), name: 'Recession', probability: 0.2 },
];

const initialCells: Cell[] = initialDecisions.flatMap(d => 
  initialWorlds.map(w => ({
    decisionId: d.id,
    worldId: w.id,
    value: Math.round(Math.random() * 200 - 50)
  }))
);

interface MatrixState {
  dimensions: Dimensions;
  cells: Cell[];
}

export const useMatrixState = () => {
  const [state, setState] = useState<MatrixState>({
    dimensions: {
      decisions: initialDecisions,
      worlds: initialWorlds,
      factors: [],
    },
    cells: initialCells,
  });

  const { dimensions, cells } = state;

  const updateDimension = useCallback(<T extends Decision | World | Factor>(
    dim: keyof Dimensions, 
    id: string, 
    updates: Partial<T>
  ) => {
    setState(prev => ({
      ...prev,
      dimensions: {
        ...prev.dimensions,
        [dim]: prev.dimensions[dim].map(item => item.id === id ? { ...item, ...updates } : item)
      }
    }));
  }, []);
  
  const addDimensionItem = useCallback((dim: keyof Dimensions, name: string) => {
    setState(prev => {
      const newItem = {
        id: generateId(),
        name,
        ...(dim === 'worlds' && { probability: 0 }),
        ...(dim === 'factors' && { weight: 0 }),
      };

      const newDimensions = {
        ...prev.dimensions,
        [dim]: [...prev.dimensions[dim], newItem],
      };

      let addedCells: Cell[] = [];
      if (dim === 'decisions') {
        addedCells = newDimensions.worlds.flatMap(w => 
          newDimensions.factors.length > 0
            ? newDimensions.factors.map(f => ({ decisionId: newItem.id, worldId: w.id, factorId: f.id, value: 0 }))
            : [{ decisionId: newItem.id, worldId: w.id, value: 0 }]
        );
      } else if (dim === 'worlds') {
        addedCells = newDimensions.decisions.flatMap(d => 
          newDimensions.factors.length > 0
            ? newDimensions.factors.map(f => ({ decisionId: d.id, worldId: newItem.id, factorId: f.id, value: 0 }))
            : [{ decisionId: d.id, worldId: newItem.id, value: 0 }]
        );
      }

      return {
        dimensions: newDimensions,
        cells: [...prev.cells, ...addedCells],
      };
    });
  }, []);

  const removeDimensionItem = useCallback((dim: keyof Dimensions, id: string) => {
    const idKey = `${dim.slice(0, -1)}Id` as keyof Cell;
    setState(prev => ({
      dimensions: {
        ...prev.dimensions,
        [dim]: prev.dimensions[dim].filter(item => item.id !== id)
      },
      cells: prev.cells.filter(cell => cell[idKey] !== id)
    }));
  }, []);
  
  const addFactors = useCallback(() => {
    setState(prev => {
      if (prev.dimensions.factors.length > 0) return prev;
      const newFactor = { id: generateId(), name: 'Financial Outcome', weight: 1 };

      return {
        dimensions: { ...prev.dimensions, factors: [newFactor] },
        cells: prev.cells.map(cell => ({ ...cell, factorId: newFactor.id })),
      };
    });
  }, []);

  const removeFactors = useCallback(() => {
    // Aggregates factor values back into a single value for 2D view
    setState(prev => {
      const { decisions, worlds, factors } = prev.dimensions;
      const newCells: Cell[] = decisions.flatMap(decision =>
        worlds.map(world => {
          const aggregatedValue = factors.reduce((acc, factor) => {
            const cell = prev.cells.find(
              c => c.decisionId === decision.id && c.worldId === world.id && c.factorId === factor.id
            );
            return acc + (cell ? cell.value : 0) * factor.weight;
          }, 0);
          return { decisionId: decision.id, worldId: world.id, value: Math.round(aggregatedValue) };
        })
      );

      return {
        dimensions: { ...prev.dimensions, factors: [] },
        cells: newCells,
      };
    });
  }, []);

  const addNewFactor = useCallback((name: string) => {
    setState(prev => {
      const newFactor = { id: generateId(), name, weight: 0 };
      const newDimensions = { ...prev.dimensions, factors: [...prev.dimensions.factors, newFactor] };
      
      const newCells = newDimensions.decisions.flatMap(d => 
        newDimensions.worlds.map(w => ({
          decisionId: d.id,
          worldId: w.id,
          factorId: newFactor.id,
          value: 0
        }))
      );

      return {
        dimensions: newDimensions,
        cells: [...prev.cells, ...newCells],
      };
    });
  }, []);

  const updateCell = useCallback((decisionId: string, worldId: string, factorId: string | undefined, value: number) => {
    setState(prev => ({
      ...prev,
      cells: prev.cells.map(cell => 
        cell.decisionId === decisionId && 
        cell.worldId === worldId && 
        cell.factorId === factorId
        ? { ...cell, value }
        : cell
      )
    }));
  }, []);

  const getCellValue = useCallback((decisionId: string, worldId: string, factorId?: string) => {
    return cells.find(c => c.decisionId === decisionId && c.worldId === worldId && c.factorId === factorId)?.value ?? 0;
  }, [cells]);

  const aggregatedScores = useMemo<AggregatedScore[]>(() => {
    if (dimensions.factors.length === 0) return [];

    return dimensions.decisions.map(decision => {
      const totalScore = dimensions.worlds.reduce((worldAcc, world) => {
        const utilityInWorld = dimensions.factors.reduce((factorAcc, factor) => {
          const cellValue = getCellValue(decision.id, world.id, factor.id);
          return factorAcc + cellValue * factor.weight;
        }, 0);
        return worldAcc + utilityInWorld * world.probability;
      }, 0);
      return { decisionId: decision.id, score: totalScore };
    });
  }, [dimensions, getCellValue]);

  return {
    dimensions,
    cells,
    updateDimension,
    addDimensionItem,
    removeDimensionItem,
    addFactors,
    removeFactors,
    addNewFactor,
    updateCell,
    getCellValue,
    aggregatedScores
  };
};
