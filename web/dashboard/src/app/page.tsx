'use client';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Navigation */}
      <nav className="bg-slate-900 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
            🚀 NovaForge AI
          </h1>
          <a
            href="/login"
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-2 px-6 rounded-lg transition"
          >
            Login
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold text-white mb-6">
            The Ultimate Discord AI Platform
          </h2>
          <p className="text-2xl text-slate-400 mb-8">
            Create servers, build bots, and monetize your creations—all with AI
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="/login"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition"
            >
              Get Started Free →
            </a>
            <a
              href="#features"
              className="border border-slate-400 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-slate-700 transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 my-24">
          {[
            {
              title: '🖥️ AI Server Creator',
              description: 'Generate complete Discord servers with channels, roles, and welcome systems in seconds',
            },
            {
              title: '🤖 No-Code Bot Builder',
              description: 'Create powerful Discord bots with our visual workflow builder—no coding required',
            },
            {
              title: '⛏️ Minecraft Tools',
              description: 'Generate plugins, configs, and manage your Minecraft servers effortlessly',
            },
            {
              title: '🛍️ AI Marketplace',
              description: 'Sell your creations and earn money from plugins, bots, and graphics',
            },
            {
              title: '💻 Website Builder',
              description: 'Create beautiful websites and landing pages for your servers with AI',
            },
            {
              title: '🎫 Ticket System',
              description: 'Manage support tickets with AI-powered responses and automation',
            },
          ].map((feature, i) => (
            <div key={i} className="bg-slate-700 rounded-lg p-8 border border-slate-600 hover:border-slate-500 transition">
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-300">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Pricing Section */}
        <div className="my-24">
          <h3 className="text-4xl font-bold text-white text-center mb-12">Simple Pricing</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Free',
                price: '$0',
                features: ['1 Server', '1 Bot', 'Basic Features', 'Community Support'],
              },
              {
                name: 'Pro',
                price: '$9.99',
                features: ['10 Servers', '5 Bots', 'Advanced Features', 'Email Support', 'Marketplace Access'],
                highlighted: true,
              },
              {
                name: 'Enterprise',
                price: '$99.99',
                features: ['Unlimited Servers', 'Unlimited Bots', 'All Features', 'Priority Support', 'White Label'],
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`rounded-lg p-8 border transition ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-blue-600 to-purple-600 border-purple-400 scale-105'
                    : 'bg-slate-700 border-slate-600'
                }`}
              >
                <h4 className="text-2xl font-bold text-white mb-2">{plan.name}</h4>
                <p className="text-3xl font-bold text-white mb-6">
                  {plan.price}
                  <span className="text-sm text-slate-300">/month</span>
                </p>
                <ul className="space-y-3 mb-8 text-slate-200">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center">
                      <span className="text-green-400 mr-2">✓</span> {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-white text-slate-900 font-bold py-2 rounded-lg hover:bg-slate-100 transition">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 mt-24">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-slate-400">
          <p>© 2024 NovaForge AI. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ for Developers, Gamers & Creators</p>
        </div>
      </footer>
    </div>
  );
}
