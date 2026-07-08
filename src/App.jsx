import { useState } from 'react';

function App() {
  const [churchName, setChurchName] = useState("");

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-2 tracking-tight text-blue-400">
        MinistryCore
      </h1>
      <p className="text-slate-400 mb-6 text-lg">
        Church management made simple.
      </p>
      
      <div className="w-full max-w-md bg-slate-800 p-6 rounded-xl shadow-xl border border-slate-700">
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Enter Church Name
        </label>
        <input 
          type="text" 
          value={churchName}
          onChange={(e) => setChurchName(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-600 text-white focus:outline-none focus:border-blue-500 transition-colors"
          placeholder="e.g. Living Chapel"
        />
        
        {churchName && (
          <p className="mt-4 text-sm text-blue-300 font-medium bg-blue-950/50 p-3 rounded-lg border border-blue-900/50">
            You typed: <span className="text-white font-bold">{churchName}</span>
          </p>
        )}
      </div>
    </div>
  );
}

export default App;