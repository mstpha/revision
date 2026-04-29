import React, { useState } from 'react';
import CourseQuiz from './CourseQuiz';
import FlutterPortal from './FlutterQuiz';

function App() {
  const [activeTab, setActiveTab] = useState<'RN' | 'FLUTTER'>('RN');

  return (
    <div className="App">
      {/* Simple Navigation Toggle */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] flex gap-4 bg-white p-2 rounded-full shadow-2xl border border-slate-200">
        <button 
          onClick={() => setActiveTab('RN')}
          className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'RN' ? 'bg-blue-600 text-white' : 'bg-transparent text-slate-600'}`}
        >
          React Native
        </button>
        <button 
          onClick={() => setActiveTab('FLUTTER')}
          className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'FLUTTER' ? 'bg-indigo-600 text-white' : 'bg-transparent text-slate-600'}`}
        >
          Flutter
        </button>
      </div>

      {/* Conditional Rendering */}
      {activeTab === 'RN' ? <CourseQuiz /> : <FlutterPortal />}
    </div>
  );
}

export default App;