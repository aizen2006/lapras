"use client";

import React from "react";
import { motion } from "framer-motion";
import { CloudSun, Waves, ShieldAlert } from "lucide-react";

// 1. Define the exact shape of the data we expect from the backend later
export interface SubAgentData {
  id: string;
  name: string;
  riskScore: number;
  preferredZone: string;
  observation: string;
}

// 2. Animation settings for the staggered cascade effect
const container = { 
  hidden: { opacity: 0 }, 
  show: { opacity: 1, transition: { staggerChildren: 0.15 } } 
};
const item = { 
  hidden: { y: 20, opacity: 0 }, 
  show: { y: 0, opacity: 1 } 
};

export default function LaprasSubAgents({ agents }: { agents: SubAgentData[] }) {
  
  // Assign appropriate icons based on the agent's name
  const getIcon = (name: string) => {
    if (name.includes("Weather")) return <CloudSun className="w-5 h-5 text-amber-400" />;
    if (name.includes("Ocean")) return <Waves className="w-5 h-5 text-cyan-400" />;
    if (name.includes("Safety")) return <ShieldAlert className="w-5 h-5 text-rose-400" />;
    return <ShieldAlert className="w-5 h-5 text-zinc-400" />; 
  };

  return (
    <div className="w-full">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 mb-4">
        Parallel Sub-Agents Reasoning
      </h3>
      
      <motion.div 
        variants={container} 
        initial="hidden" 
        animate="show" 
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {agents.map((agent) => (
          <motion.div key={agent.id} variants={item}>
            
            {/* 
              INTERACTIVE CARD UI 
              Notice the cursor-pointer, hover:border-zinc-600, and active:scale-[0.98] 
            */}
            <div 
              onClick={() => console.log(`Clicked on ${agent.name} for more evidence!`)}
              className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 hover:border-zinc-600 transition-all shadow-lg backdrop-blur-sm cursor-pointer active:scale-[0.98]"
            >
              <div className="flex items-center gap-2 mb-3">
                {getIcon(agent.name)}
                <h4 className="font-semibold text-zinc-100">{agent.name}</h4>
              </div>
              
              <p className="text-sm text-zinc-400 mb-5 min-h-[40px] leading-relaxed">
                {agent.observation}
              </p>
              
              <div className="pt-3 border-t border-zinc-700/50 flex justify-between items-center text-sm">
                <span className="text-zinc-400">
                  Risk: <strong className="text-white">{agent.riskScore}/100</strong>
                </span>
                <span className="font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                  Zone {agent.preferredZone}
                </span>
              </div>
            </div>

          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}