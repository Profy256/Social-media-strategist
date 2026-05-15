"use client";

import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  Users, 
  Video, 
  Zap, 
  TrendingUp, 
  Clock, 
  ShieldCheck,
  ArrowUpRight,
  ArrowDownRight,
  Activity
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const stats = [
    { label: 'Total Strategies', value: '1,284', change: '+12.5%', icon: Zap, color: 'text-purple-500' },
    { label: 'Videos Rendered', value: '856', change: '+18.2%', icon: Video, color: 'text-blue-500' },
    { label: 'Active Users', value: '342', change: '-2.4%', icon: Users, color: 'text-green-500' },
    { label: 'API Usage', value: '89%', change: 'Normal', icon: Activity, color: 'text-orange-500' },
  ];

  const recentActivity = [
    { user: 'Alex M.', action: 'Generated Strategy', time: '2m ago', status: 'Success' },
    { user: 'Sarah K.', action: 'Rendered Video Ad', time: '15m ago', status: 'Success' },
    { user: 'TechCorp', action: 'New Account Created', time: '1h ago', status: 'Success' },
    { user: 'John D.', action: 'Video Render Failed', time: '2h ago', status: 'Error' },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white">Admin <span className="text-purple-500">Dashboard</span></h1>
          <p className="text-gray-400 text-sm">Real-time overview of SocialPulse performance.</p>
        </div>
        <div className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
          <ShieldCheck className="w-4 h-4 text-green-500" />
          <span className="text-xs font-bold uppercase tracking-widest text-white">System Secure</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl bg-white/5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center text-[10px] font-bold ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {stat.change} {stat.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3 ml-1" /> : <ArrowDownRight className="w-3 h-3 ml-1" />}
              </div>
            </div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-black text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Placeholder */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md text-white">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold flex items-center">
              <TrendingUp className="w-5 h-5 mr-3 text-purple-500" /> Usage Trends
            </h2>
            <select className="bg-black/40 border border-white/10 rounded-lg px-3 py-1 text-xs outline-none text-white">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-between gap-2">
            {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  className="w-full bg-gradient-to-t from-purple-600/20 to-purple-500 rounded-t-lg"
                />
                <span className="text-[10px] text-gray-500 font-bold">Day {i+1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md text-white">
          <h2 className="text-xl font-bold mb-8 flex items-center">
            <Clock className="w-5 h-5 mr-3 text-purple-500" /> Recent Activity
          </h2>
          <div className="space-y-6">
            {recentActivity.map((act, i) => (
              <div key={i} className="flex items-start justify-between border-b border-white/5 pb-4 last:border-0">
                <div>
                  <p className="text-sm font-bold">{act.user}</p>
                  <p className="text-xs text-gray-500">{act.action}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">{act.time}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${act.status === 'Success' ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>
                    {act.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 border border-white/10 rounded-2xl text-xs font-bold hover:bg-white/5 transition-all text-white">
            View All Logs
          </button>
        </div>
      </div>
    </div>
  );
};
