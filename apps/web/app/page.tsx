"use client";

import React, { useState } from "react";
import {
  Compass,
  Clock,
  MapPin,
  ShieldAlert,
  CloudSun,
  Waves,
  Satellite,
  Leaf,
  Navigation,
  CheckCircle2,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react";

// Import your sub-agents and judge agent components
import LaprasSubAgents, { SubAgentData } from "../components/LaprasSubAgents";
import LaprasJudgeAgent from "../components/LaprasJudgeAgent";

interface SubAgentTask {
  id: string;
  name: string;
  role: string;
  icon: React.ReactNode;
  status: "queued" | "dispatched" | "completed";
  priority: "HARD_CONSTRAINT" | "STANDARD" | "OPTIMIZATION";
  targetMetric: string;
}

export default function DashboardPage() {
  const [departureTime, setDepartureTime] = useState("05:00 AM");
  const [isReevaluating, setIsReevaluating] = useState(false);

  const planData = {
    planId: "ORCA-PLAN-20260827-01",
    rawQuery: "Find the safest productive fishing zone tomorrow at 5 AM from Digha.",
    objective: "fishing_zone_recommendation",
    location: {
      name: "Digha Coastline",
      lat: 21.62,
      lon: 87.51,
    },
  };

  // Pipeline tasks for the top Planner view
  const agentPipeline: SubAgentTask[] = [
    {
      id: "weather_agent",
      name: "Weather Agent",
      role: "Wind & Storm Risk Analyzer",
      icon: <CloudSun className="w-5 h-5 text-[#00E599]" />,
      status: "completed",
      priority: "HARD_CONSTRAINT",
      targetMetric: "Wind speed gusts & 08:30 threshold check",
    },
    {
      id: "ocean_agent",
      name: "Ocean Agent",
      role: "Hydrodynamics & SST",
      icon: <Waves className="w-5 h-5 text-[#00E599]" />,
      status: "completed",
      priority: "STANDARD",
      targetMetric: "Wave heights & thermal gradients",
    },
    {
      id: "satellite_agent",
      name: "Satellite Agent",
      role: "Earth Observation Telemetry",
      icon: <Satellite className="w-5 h-5 text-[#00E599]" />,
      status: "dispatched",
      priority: "STANDARD",
      targetMetric: "Chlorophyll concentration & turbidity",
    },
    {
      id: "safety_agent",
      name: "Safety Agent",
      role: "Veto & Hazard Evaluation",
      icon: <ShieldAlert className="w-5 h-5 text-rose-400" />,
      status: "dispatched",
      priority: "HARD_CONSTRAINT",
      targetMetric: "Maritime risk rating & zone exclusion",
    },
    {
      id: "ecology_agent",
      name: "Ecology Agent",
      role: "Marine Protected Areas",
      icon: <Leaf className="w-5 h-5 text-[#00E599]" />,
      status: "queued",
      priority: "HARD_CONSTRAINT",
      targetMetric: "Coral/sanctuary polygon intersection",
    },
  ];

  // Data for the Sub-Agents grid view matching your screenshot design
  const subAgentsData: SubAgentData[] = [
    {
      id: "1",
      name: "Fisheries Yield Agent",
      verdict: "Zone B-2",
      verdictType: "approve",
      observation: "Highest biomass density in 30 days; recommends immediate deployment before the shoal disperses.",
      signalWeight: 34,
    },
    {
      id: "2",
      name: "Cetacean Watch Agent",
      verdict: "Reject B-2",
      verdictType: "reject",
      observation: "Nine tagged humpbacks transiting the B-2 grid; acoustic overlap breaches protected-corridor policy.",
      signalWeight: 41,
    },
    {
      id: "3",
      name: "Metocean Agent",
      verdict: "Zone C-4",
      verdictType: "approve",
      observation: "Storm cell tracking east; C-4 stays inside the safe sea-state envelope for the full 72-hour window.",
      signalWeight: 25,
    }
  ];

  // Data for the Judge Agent final verdict
  const mockDecision = {
    recommendedZone: "Zone C-4",
    conflictSummary: "Hard constraints successfully applied. Zone B-2 offered superior biomass yield but was vetoed by the Cetacean Watch Agent due to protected-corridor breach. Metocean Agent confirmed C-4 is stable.",
    tradeoffReasons: [
      "Veto respected: Ecological corridor protection overrides short-term yield.",
      "Metocean conditions in C-4 remain within safe deployment thresholds.",
      "Sufficient viable biomass density exists in C-4 for a successful 72-hour survey."
    ]
  };

  const handleTimeToggle = (newTime: string) => {
    setIsReevaluating(true);
    setDepartureTime(newTime);
    setTimeout(() => setIsReevaluating(false), 600);
  };

  return (
    <main className="w-full min-h-screen bg-black p-4 md:p-8 space-y-8 text-neutral-100 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* ========================================================= */}
        {/* 1. PLANNER AGENT SECTION (Top)                           */}
        {/* ========================================================= */}
        <section className="space-y-6">
          {/* Header & Live Intent Status */}
          <div className="p-6 rounded-2xl bg-[#09090b] border border-emerald-900/40 shadow-2xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#00E599] animate-spin" style={{ animationDuration: '6s' }} />
                  <span className="text-xs font-mono tracking-widest text-[#00E599] uppercase">
                    ORCA // Intelligence Orchestrator
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-mono font-medium ${
                    isReevaluating ? "bg-amber-500/10 text-amber-300 border border-amber-500/30" : "bg-[#00E599]/10 text-[#00E599] border border-[#00E599]/30"
                  }`}>
                    {isReevaluating ? "RE-PLANNING" : "PLAN ACTIVE"}
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  "{planData.rawQuery}"
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-md border border-neutral-800 bg-neutral-900 text-neutral-400 font-mono text-xs">
                  ID: {planData.planId}
                </span>
                <button
                  onClick={() => handleTimeToggle(departureTime)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00E599] hover:bg-[#00C48C] text-black text-xs font-bold transition-all shadow-md shadow-[#00E599]/20"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isReevaluating ? "animate-spin" : ""}`} />
                  Re-decompose
                </button>
              </div>
            </div>
          </div>

          {/* Entity Extraction Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#09090b] border border-neutral-800">
              <div className="flex items-center gap-2 text-neutral-400 text-xs font-medium mb-2">
                <MapPin className="w-4 h-4 text-[#00E599]" /> Target Origin
              </div>
              <p className="text-base font-semibold text-white">{planData.location.name}</p>
              <p className="text-xs font-mono text-neutral-500 mt-0.5">
                {planData.location.lat}°N, {planData.location.lon}°E
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#09090b] border border-neutral-800">
              <div className="flex items-center gap-2 text-neutral-400 text-xs font-medium mb-2">
                <Clock className="w-4 h-4 text-[#00E599]" /> Departure Window
              </div>
              <p className="text-base font-semibold text-white">{departureTime}</p>
              <p className="text-xs font-mono text-neutral-500 mt-0.5">Target Horizon: +4.0 Hours</p>
            </div>

            <div className="p-4 rounded-xl bg-[#09090b] border border-neutral-800">
              <div className="flex items-center gap-2 text-neutral-400 text-xs font-medium mb-2">
                <Navigation className="w-4 h-4 text-[#00E599]" /> Mission Objective
              </div>
              <p className="text-base font-semibold text-white">Zone Selection</p>
              <p className="text-xs font-mono text-[#00E599] mt-0.5">Productivity Focused</p>
            </div>

            <div className="p-4 rounded-xl bg-[#09090b] border border-neutral-800">
              <div className="flex items-center gap-2 text-neutral-400 text-xs font-medium mb-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" /> Constraint Hierarchy
              </div>
              <p className="text-base font-semibold text-white">Safety First (Veto)</p>
              <p className="text-xs font-mono text-rose-400/80 mt-0.5">Hard Overrides Active</p>
            </div>
          </div>

          {/* Task Decomposition Pipeline (Planner DAG View) */}
          <div className="rounded-2xl bg-[#09090b] border border-emerald-900/40 overflow-hidden">
            <div className="flex justify-between items-center px-6 py-4 border-b border-neutral-800 bg-neutral-900/50">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-200">
                  Parallel Subagent Dispatch Graph
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[11px] bg-[#00E599]/10 text-[#00E599] border border-[#00E599]/30">
                  5 Agents Bound
                </span>
              </div>
              <span className="text-xs font-mono text-neutral-500 hidden sm:inline">Execution Mode: ASYNC_PARALLEL</span>
            </div>

            <div className="p-6 space-y-3">
              {agentPipeline.map((agent) => (
                <div
                  key={agent.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-xl bg-black border border-neutral-800 hover:border-emerald-800/60 transition-all gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#09090b] border border-neutral-800">
                      {agent.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-neutral-100">{agent.name}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                          agent.priority === "HARD_CONSTRAINT"
                            ? "bg-rose-950/40 text-rose-400 border border-rose-900/30"
                            : "bg-neutral-900 text-neutral-400 border border-neutral-800"
                        }`}>
                          {agent.priority}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400 mt-0.5">{agent.targetMetric}</p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-xs font-mono capitalize inline-flex items-center gap-1.5 ${
                    agent.status === "completed"
                      ? "bg-[#00E599]/10 text-[#00E599] border border-[#00E599]/30"
                      : agent.status === "dispatched"
                      ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      : "bg-neutral-900 text-neutral-400 border border-neutral-800"
                  }`}>
                    {agent.status === "completed" && <CheckCircle2 className="w-3 h-3 text-[#00E599]" />}
                    {agent.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* What-If Simulation Bar */}
          <div className="p-5 rounded-2xl bg-[#09090b] border border-neutral-800 space-y-4">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#00E599]" />
              <h4 className="text-sm font-semibold text-neutral-100">What-If Quick Simulation</h4>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Test dynamic re-planning by adjusting parameters before dispatching to Judge Agent.
            </p>
            <div className="space-y-2">
              <label className="text-xs text-neutral-400 font-medium">Shift Departure Window</label>
              <div className="grid grid-cols-3 gap-2 sm:max-w-md">
                {["05:00 AM", "07:00 AM", "09:00 AM"].map((time) => (
                  <button
                    key={time}
                    onClick={() => handleTimeToggle(time)}
                    className={`py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                      departureTime === time
                        ? "bg-[#00E599] text-black font-bold shadow-md shadow-[#00E599]/20"
                        : "bg-black hover:bg-neutral-900 text-neutral-400 border border-neutral-800"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. SUB-AGENTS SECTION (Middle)                           */}
        {/* ========================================================= */}
        <section className="space-y-4 pt-4">
          <div className="border-t border-neutral-800 pt-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-4">
              Specialist Sub-Agents Consensus Grid
            </h3>
            <LaprasSubAgents agents={subAgentsData} />
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. JUDGE AGENT SECTION (Bottom)                          */}
        {/* ========================================================= */}
        <section className="space-y-4 pb-12">
          <LaprasJudgeAgent decision={mockDecision} />
        </section>

      </div>
    </main>
  );
}