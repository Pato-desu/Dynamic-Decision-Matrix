
import React from 'react';
import { useMatrixState } from './hooks/useMatrixState';
import MatrixControls from './components/MatrixControls';
import SimpleMatrixView from './components/SimpleMatrixView';
import FactorMatrixView from './components/FactorMatrixView';
import AggregatedResults from './components/AggregatedResults';

export default function App(): React.ReactElement {
  const matrixState = useMatrixState();
  const { dimensions, aggregatedScores } = matrixState;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            Dynamic Decision Matrix
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
            Visualize complex decisions in 1D, 2D, or 3D.
          </p>
        </header>

        <main className="flex flex-col gap-8">
          <MatrixControls {...matrixState} />
          
          <div className="w-full bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6">
            {dimensions.factors.length > 0 ? (
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-grow">
                  <h2 className="text-2xl font-semibold mb-4 text-gray-200">3D Matrix View</h2>
                  <FactorMatrixView {...matrixState} />
                </div>
                <div className="lg:w-1/3 xl:w-1/4 flex-shrink-0">
                  <h2 className="text-2xl font-semibold mb-4 text-gray-200">Aggregated Results</h2>
                  <AggregatedResults scores={aggregatedScores} decisions={dimensions.decisions} />
                </div>
              </div>
            ) : (
               <div>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-200">2D Matrix View</h2>
                  <SimpleMatrixView {...matrixState} />
               </div>
            )}
          </div>
        </main>
        
        <footer className="text-center mt-12 text-gray-500">
            <p>Built for complex decision-making.</p>
        </footer>
      </div>
    </div>
  );
}
