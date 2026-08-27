import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { 
  Sparkles, 
  Send, 
  Paperclip, 
  Wrench, 
  Compass, 
  ShieldCheck, 
  FileText, 
  Layers, 
  MessageSquare, 
  Settings, 
  LogOut, 
  ChevronRight,
  Activity,
  AlertTriangle
} from "lucide-react";

// --- beUI Motion Tokens ---
const SPRING_PRESS = { type: "spring", stiffness: 400, damping: 25 };
const SPRING_LAYOUT = { type: "spring", stiffness: 300, damping: 30 };
const EASE_OUT = { duration: 0.25, ease: [0.16, 1, 0.3, 1] };

export default function OrcaMarineApp() {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("chat");
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState<string>("");
  const [showResult, setShowResult] = useState(false);

  // Background Multi-Agent Orchestration (PDF Pipeline)
  const handleRunPipeline = async (promptText: string) => {
    const text = promptText || query;
    if (!text) return;

    setIsProcessing(true);
    setShowResult(false);

    // 1. Planner Agent: Decomposes query & selects agents
    setCurrentStep("Planner Agent: Parsing constraints & creating task graph...");
    await new Promise((r) => setTimeout(r, 900));

    // 2. Parallel Subagents: Weather, Ocean, Satellite, Safety, Ecology
    setCurrentStep("Subagents: Fetching satellite, weather & ocean bathymetry tools...");
    await new Promise((r) => setTimeout(r, 1200));

    // 3. Judge Agent: Detects conflicts, evaluates safety veto & calculates trade-offs
    setCurrentStep("Judge Agent: Resolving Zone A vs Zone B conflict...");
    await new Promise((r) => setTimeout(r, 1000));

    setIsProcessing(false);
    setShowResult(true);
  };

  return (
    <div className="flex h-screen w-screen bg-[#070b12] text-slate-100 font-sans p-4 overflow-hidden select-none">
      {/* Main Outer Container replicating image dark rounded shell */}
      <div className="flex w-full h-full bg-[#0d131f]/90 border border-slate-800/80 rounded-[32px] overflow-hidden shadow-2xl relative backdrop-blur-xl">
        
        {/* LEFT FLOATING SIDEBAR */}
        <aside className="w-20 flex flex-col items-center justify-between py-7 border-r border-slate-800/50 bg-[#090d16]/60">
          <div className="flex flex-col items-center gap-6">
            <span className="font-extrabold tracking-widest text-lg text-white">LIX</span>
            
            <nav className="flex flex-col gap-3 mt-4">
              <motion.button 
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                transition={SPRING_PRESS}
                onClick={() => setActiveTab("chat")}
                className={`p-3 rounded-full transition-colors ${activeTab === "chat" ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/20" : "text-slate-400 hover:text-white"}`}
              >
                <MessageSquare className="w-5 h-5" />
              </motion.button>
              
              <motion.button 
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                transition={SPRING_PRESS}
                onClick={() => setActiveTab("explore")}
                className={`p-3 rounded-full transition-colors ${activeTab === "explore" ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/20" : "text-slate-400 hover:text-white"}`}
              >
                <Layers className="w-5 h-5" />
              </motion.button>
            </nav>
          </div>

          <div className="flex flex-col items-center gap-4">
            <button className="p-2.5 rounded-full text-slate-400 hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-600 to-indigo-500 border border-cyan-400/30 overflow-hidden flex items-center justify-center font-bold text-xs">
              SIH
            </div>
          </div>
        </aside>

        {/* MAIN CANVAS */}
        <main className="flex-1 flex flex-col items-center justify-between p-8 relative overflow-y-auto">
          
          {/* TOP / CENTER ORB REPLACED WITH LAPRAS POKEMON */}
          <div className="flex flex-col items-center mt-4">
            <motion.div 
              className="relative w-44 h-44 rounded-full flex items-center justify-center p-2"
              animate={isProcessing ? { scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] } : { y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Background Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/30 to-purple-600/20 blur-xl"></div>
              
              {/* Lapras Image Container */}
              <div className="relative w-36 h-36 rounded-full border border-cyan-400/30 bg-[#111927]/80 backdrop-blur-md flex items-center justify-center shadow-inner overflow-hidden">
                <img 
                  src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png" 
                  alt="Lapras Marine Agent"
                  className="w-28 h-28 object-contain filter drop-shadow-[0_0_12px_rgba(34,211,238,0.4)]"
                />
              </div>
            </motion.div>

            {/* Main Greeting */}
            <div className="text-center mt-3">
              <h3 className="text-slate-400 text-sm font-medium">ORCA Marine Intelligence</h3>
              <h1 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mt-1">
                How can I help today?
              </h1>
              <p className="text-slate-400 text-xs mt-1.5 max-w-sm">
                Autonomous reasoning over marine weather, bathymetry, and satellite safety layers.
              </p>
            </div>
          </div>

          {/* AGENT STATUS CHIP (Appears only during execution) */}
          <AnimatePresence>
            {isProcessing && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={EASE_OUT}
                className="flex items-center gap-2.5 px-4 py-2 bg-cyan-950/40 border border-cyan-500/30 rounded-full text-xs text-cyan-300 backdrop-blur-md mt-2"
              >
                <Activity className="w-3.5 h-3.5 animate-spin" />
                <span>{currentStep}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* JUDGE AGENT OUTPUT RESULT MODAL (Streamed on Finish) */}
          <AnimatePresence>
            {showResult && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={SPRING_LAYOUT}
                className="w-full max-w-2xl bg-[#111a2e]/90 border border-cyan-500/30 rounded-2xl p-4 my-2 text-left backdrop-blur-xl shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Judge Agent Verdict: Zone B Recommended</span>
                  </div>
                  <span className="text-xs text-slate-400">Confidence: 86% | Risk: 24/100</span>
                </div>
                <div className="text-xs space-y-1.5 text-slate-300">
                  <p><strong className="text-white">Planner Agent:</strong> Decomposed query across 5 parallel tools.</p>
                  <p><strong className="text-amber-400">Subagent Conflict:</strong> Fishing Agent preferred Zone A (+18% catch rate), but Weather & Safety Agents vetoed Zone A due to elevated wind & wave spikes after 08:30.</p>
                  <p><strong className="text-cyan-400">Judge Explanation:</strong> Safety & ecological constraints outweigh productivity advantage. Zone B selected as safest viable marine route.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* INPUT BAR CONTAINER (Matching screenshot prompt card layout) */}
          <div className="w-full max-w-2xl flex flex-col gap-4 mt-2">
            
            <div className="bg-[#121927]/90 border border-slate-700/60 rounded-3xl p-3 backdrop-blur-md shadow-xl flex flex-col gap-2">
              <div className="flex items-center gap-1.5 px-3 pt-1 text-slate-400 text-xs">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Multi-agent reasoning pipeline active</span>
              </div>

              <textarea 
                rows={2}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask marine planning query (e.g. Find safest productive fishing zone from Digha tomorrow at 5 AM)..."
                className="w-full bg-transparent px-3 text-sm text-white placeholder-slate-500 focus:outline-none resize-none"
              />

              <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 px-1">
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/50 hover:bg-slate-800 text-slate-300 text-xs transition-colors">
                    <Paperclip className="w-3.5 h-3.5" />
                    <span>Import file</span>
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/50 hover:bg-slate-800 text-slate-300 text-xs transition-colors">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Tools</span>
                  </button>
                </div>

                <motion.button 
                  whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                  transition={SPRING_PRESS}
                  onClick={() => handleRunPipeline(query)}
                  disabled={isProcessing}
                  className="w-8 h-8 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 flex items-center justify-center transition-colors shadow-md disabled:opacity-50"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </motion.button>
              </div>
            </div>

            {/* 3 QUICK ACTION CARDS (Bottom Cards in Screenshot) */}
            <div className="grid grid-cols-3 gap-3">
              <motion.button 
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={SPRING_PRESS}
                onClick={() => handleRunPipeline("Find safest productive zone tomorrow at 5 AM from Digha")}
                className="flex flex-col text-left p-3.5 bg-[#121927]/60 hover:bg-[#152033] border border-slate-800 rounded-2xl transition-all group"
              >
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-medium mb-1">
                  <Compass className="w-4 h-4" />
                  <span>Fishing Zones</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">Safest productive fishing areas around Digha.</p>
              </motion.button>

              <motion.button 
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={SPRING_PRESS}
                onClick={() => handleRunPipeline("Assess cyclone and wind hazard risk for next 12 hours")}
                className="flex flex-col text-left p-3.5 bg-[#121927]/60 hover:bg-[#152033] border border-slate-800 rounded-2xl transition-all group"
              >
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-medium mb-1">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Hazard Alert</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">Check weather deteriorations & risk vetoes.</p>
              </motion.button>

              <motion.button 
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={SPRING_PRESS}
                onClick={() => handleRunPipeline("Summarise multi-agent telemetry report")}
                className="flex flex-col text-left p-3.5 bg-[#121927]/60 hover:bg-[#152033] border border-slate-800 rounded-2xl transition-all group"
              >
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-medium mb-1">
                  <FileText className="w-4 h-4" />
                  <span>Telemetry</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">Summarise evidence chain and data provenance.</p>
              </motion.button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}