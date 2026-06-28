import { Routes, Route } from "react-router-dom";

function Dashboard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-cyan-400">
          🎬 Movie Clip Generator
        </h1>

        <p className="text-slate-400 mt-6 text-xl">
          Production Version 2026
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
    </Routes>
  );
}