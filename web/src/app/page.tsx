"use client";

import React, { useState } from 'react';
import { ApiKeyGuard } from '@/components/ApiKeyGuard';
import { SocialStrategist } from '@/components/SocialStrategist';
import { AdminDashboard } from '@/components/AdminDashboard';
import { LayoutDashboard, Command } from 'lucide-react';

export default function Home() {
  const [view, setView] = useState<'app' | 'admin'>('app');

  return (
    <ApiKeyGuard>
      <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500 selection:text-white relative">
        {/* Shared Dynamic Background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute -bottom-[40%] -right-[20%] w-[80%] h-[80%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
        </div>

        {/* Navigation Toggle */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-black/50 backdrop-blur-xl border border-white/10 rounded-full p-1.5 flex items-center shadow-2xl shadow-purple-900/20">
          <button
            onClick={() => setView('app')}
            className={`flex items-center px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
              view === 'app' ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Command className="w-3.5 h-3.5 mr-2" /> Studio
          </button>
          <button
            onClick={() => setView('admin')}
            className={`flex items-center px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
              view === 'admin' ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' : 'text-gray-400 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5 mr-2" /> Admin
          </button>
        </div>

        <div className="relative z-10">
          {view === 'app' ? <SocialStrategist /> : <AdminDashboard />}
        </div>
      </div>
    </ApiKeyGuard>
  );
}
