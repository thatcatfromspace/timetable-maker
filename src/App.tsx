import { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { TimetableGrid } from './components/TimetableGrid';
import { Controls } from './components/Controls';
import { HowToUse } from './components/HowToUse';
import type { TimetableEntry } from './utils/parser';

function App() {
  const [data, setData] = useState<TimetableEntry[]>([]);
  const [showGrid, setShowGrid] = useState(false);

  const handleDataLoaded = (parsedData: TimetableEntry[]) => {
    setData(parsedData);
    setShowGrid(true);
  };

  const handleReset = () => {
    setData([]);
    setShowGrid(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900 pb-20">

      {/* Header */}
      <header className="border-b border-slate-200 sticky top-0 z-10 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
            <span className="text-xl font-bold tracking-normal text-slate-900">Dins' Timetable Maker</span>
          </div>
          <div className="flex items-center gap-4">
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 pt-10">
        {!showGrid ? (
          <div className="max-w-3xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight">
                Transform your schedule into a <span className="text-emerald-600 font-bold">color-coded timetable.</span>
              </h1>
            </div>

            <FileUpload onDataLoaded={handleDataLoaded} />
            <HowToUse />

          </div>
        ) : (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <div className="flex flex-col xl:flex-row gap-8 items-start">
              <div className="flex-1 w-full relative">
                <Controls
                  onReset={handleReset}
                  entries={data}
                  targetId="timetable-content"
                />
                <TimetableGrid data={data} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
