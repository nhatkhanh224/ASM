"use client";

import React, { useState } from "react";
import AssetManagementApp from "@/components/AssestManagement";
import DebtManagement from "@/components/DebtManagement";
import GoalManagement from "@/components/GoalManagement";
import CapitalJournal from "@/components/CapitalJournal";
import { Wallet, CreditCard, Target, BookOpen, TrendingUp, Activity, Calculator } from "lucide-react";
import CompoundInterestView from "@/components/CompoundInterestView";
import MartingaleCalculator from "@/components/MartingaleCalculator";
import FuturesCalculator from "@/components/FuturesCalculator";
import ThemeToggle from "@/components/ThemeToggle";
import KVaultLogo from "@/components/KVaultLogo";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"asset" | "debt" | "goal" | "capital" | "compound" | "martingale" | "futures">("asset");

  return (
    <div className="app-shell min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/70 via-slate-50 to-blue-50/70 text-slate-800">
      {/* Global Top Navigation */}
      <div className="app-top-nav bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
          <KVaultLogo size={36} className="hidden sm:inline-flex" />
          <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto overflow-y-hidden">
            <div className="flex w-max space-x-2">
            <button
              onClick={() => setActiveTab("asset")}
              className={`px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-all duration-200 ${
                activeTab === "asset"
                  ? "bg-indigo-600 text-white shadow-md scale-105"
                  : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600"
              }`}
            >
              <Wallet className="w-5 h-5" />
              <span>Quản lý tài sản</span>
            </button>
            <button
              onClick={() => setActiveTab("debt")}
              className={`px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-all duration-200 ${
                activeTab === "debt"
                  ? "bg-rose-600 text-white shadow-md scale-105"
                  : "text-slate-600 hover:bg-slate-100 hover:text-rose-600"
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span>Quản lý nợ</span>
            </button>
            <button
              onClick={() => setActiveTab("goal")}
              className={`px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-all duration-200 ${
                activeTab === "goal"
                  ? "bg-emerald-600 text-white shadow-md scale-105"
                  : "text-slate-600 hover:bg-slate-100 hover:text-emerald-600"
              }`}
            >
              <Target className="w-5 h-5" />
              <span>Mục tiêu</span>
            </button>
            <button
              onClick={() => setActiveTab("capital")}
              className={`px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-all duration-200 ${
                activeTab === "capital"
                  ? "bg-violet-600 text-white shadow-md scale-105"
                  : "text-slate-600 hover:bg-slate-100 hover:text-violet-600"
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>Nhật ký vốn</span>
            </button>
            <button
              onClick={() => setActiveTab("compound")}
              className={`px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-all duration-200 ${
                activeTab === "compound"
                  ? "bg-emerald-600 text-white shadow-md scale-105"
                  : "text-slate-600 hover:bg-slate-100 hover:text-emerald-600"
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span>Lãi kép</span>
            </button>
            <button
              onClick={() => setActiveTab("martingale")}
              className={`px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-all duration-200 ${
                activeTab === "martingale"
                  ? "bg-violet-600 text-white shadow-md scale-105"
                  : "text-slate-600 hover:bg-slate-100 hover:text-violet-600"
              }`}
            >
              <Calculator className="w-5 h-5" />
              <span>Martingale</span>
            </button>
            <button
              onClick={() => setActiveTab("futures")}
              className={`px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-all duration-200 ${
                activeTab === "futures"
                  ? "bg-amber-600 text-white shadow-md scale-105"
                  : "text-slate-600 hover:bg-slate-100 hover:text-amber-600"
              }`}
            >
              <Activity className="w-5 h-5" />
              <span>Futures</span>
            </button>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === "asset" && (
        <div className="-mt-0">
          <AssetManagementApp />
        </div>
      )}
      
      {activeTab === "debt" && (
        <div className="max-w-6xl mx-auto p-6 pt-8">
          <DebtManagement />
        </div>
      )}

      {activeTab === "goal" && (
        <div className="max-w-6xl mx-auto p-6 pt-8">
          <GoalManagement />
        </div>
      )}

      {activeTab === "capital" && (
        <div className="max-w-6xl mx-auto p-6 pt-8">
          <CapitalJournal />
        </div>
      )}
      {activeTab === "compound" && (
        <div className="max-w-6xl mx-auto p-6 pt-8">
          <CompoundInterestView />
        </div>
      )}
      {activeTab === "martingale" && (
        <div className="max-w-6xl mx-auto p-6 pt-8">
          <MartingaleCalculator />
        </div>
      )}
      {activeTab === "futures" && (
        <div className="max-w-6xl mx-auto p-6 pt-8">
          <FuturesCalculator />
        </div>
      )}
    </div>
  );
}
