'use client';

import { useAuthStore } from '@/store/authStore';
import { useEffect } from 'react';

export default function LoginPage() {
  const { login } = useAuthStore();

  useEffect(() => {
    // Get Discord OAuth code from URL
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    if (code) {
      login(code);
    }
  }, [login]);

  const handleDiscordLogin = () => {
    const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID;
    const redirectUri = `${window.location.origin}/login`;
    const discordAuthUrl = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=identify%20email`;
    window.location.href = discordAuthUrl;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 mb-2">
            🚀 NovaForge AI
          </h1>
          <p className="text-slate-400">Advanced Discord AI SaaS Platform</p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
          <h2 className="text-2xl font-bold text-white mb-6">Welcome Back</h2>

          {/* Features */}
          <ul className="space-y-3 mb-8 text-slate-300">
            <li className="flex items-center">
              <span className="text-green-400 mr-2">✓</span> Create Discord servers with AI
            </li>
            <li className="flex items-center">
              <span className="text-green-400 mr-2">✓</span> Build bots without coding
            </li>
            <li className="flex items-center">
              <span className="text-green-400 mr-2">✓</span> Access to marketplace
            </li>
            <li className="flex items-center">
              <span className="text-green-400 mr-2">✓</span> Premium features
            </li>
          </ul>

          {/* Discord Login Button */}
          <button
            onClick={handleDiscordLogin}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.211.375-.444.864-.607 1.25a18.27 18.27 0 0 0-5.487 0c-.163-.386-.395-.875-.607-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.975 14.975 0 0 0 1.293-2.1a.07.07 0 0 0-.038-.098a13.11 13.11 0 0 1-1.872-.892a.072.072 0 0 1-.009-.119c.125-.093.25-.19.37-.287a.075.075 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.075.075 0 0 1 .079.009c.12.098.245.195.369.288a.072.072 0 0 1-.01.119a12.901 12.901 0 0 1-1.873.892a.07.07 0 0 0-.038.098a14.995 14.995 0 0 0 1.293 2.1a.078.078 0 0 0 .084.028a19.963 19.963 0 0 0 6.002-3.03a.079.079 0 0 0 .033-.057c.5-4.491-.838-8.986-3.554-12.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-.965-2.157-2.156c0-1.193.959-2.157 2.157-2.157c1.203 0 2.157.964 2.157 2.157c0 1.19-.954 2.156-2.157 2.156zm7.975 0c-1.183 0-2.157-.965-2.157-2.156c0-1.193.959-2.157 2.157-2.157c1.203 0 2.157.964 2.157 2.157c0 1.19-.954 2.156-2.157 2.156z" />
            </svg>
            Login with Discord
          </button>

          <p className="text-center text-slate-400 text-sm mt-6">
            By logging in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
