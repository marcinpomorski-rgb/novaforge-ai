'use client';

import { useAuthStore } from '@/store/authStore';
import { useEffect } from 'react';

export default function Dashboard() {
  const { user, token } = useAuthStore();

  useEffect(() => {
    if (!token) {
      // Redirect to login
      window.location.href = '/login';
    }
  }, [token]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🚀 NovaForge AI Dashboard</h1>
          <p className="text-slate-400">Welcome back, {user?.username}!</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Servers Created', value: '5', icon: '🖥️' },
            { label: 'Bots Active', value: '3', icon: '🤖' },
            { label: 'Team Members', value: '12', icon: '👥' },
            { label: 'Marketplace Items', value: '42', icon: '📦' },
          ].map((stat, i) => (
            <div key={i} className="bg-slate-700 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <span className="text-4xl">{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Create Server */}
          <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-4">📝 Create Server</h2>
            <p className="text-slate-400 mb-6">Generate a complete Discord server with AI in seconds</p>
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 rounded-lg transition">
              Start Creating →
            </button>
          </div>

          {/* Create Bot */}
          <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-4">🤖 Create Bot</h2>
            <p className="text-slate-400 mb-6">Build powerful Discord bots without coding</p>
            <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 rounded-lg transition">
              Build Bot →
            </button>
          </div>

          {/* Marketplace */}
          <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-4">🛍️ Marketplace</h2>
            <p className="text-slate-400 mb-6">Browse and sell plugins, bots, and graphics</p>
            <button className="w-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-bold py-3 rounded-lg transition">
              Go to Marketplace →
            </button>
          </div>

          {/* Minecraft Panel */}
          <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-4">⛏️ Minecraft Panel</h2>
            <p className="text-slate-400 mb-6">Generate plugins and manage your servers</p>
            <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-bold py-3 rounded-lg transition">
              Open Panel →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
