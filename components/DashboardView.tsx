
import React, { useState, useEffect } from 'react';
import { Guard, SecurityAlert } from '../types';
import { analyzeIncidents } from '../services/securityAI';
import { 
  Users, 
  AlertTriangle, 
  MapPin, 
  Activity,
  ArrowUpRight,
  ShieldAlert,
  BrainCircuit,
  Loader2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', alerts: 4, activity: 80 },
  { name: 'Tue', alerts: 7, activity: 95 },
  { name: 'Wed', alerts: 2, activity: 70 },
  { name: 'Thu', alerts: 9, activity: 85 },
  { name: 'Fri', alerts: 5, activity: 90 },
  { name: 'Sat', alerts: 1, activity: 40 },
  { name: 'Sun', alerts: 3, activity: 45 },
];

interface DashboardViewProps {
  guards: Guard[];
  alerts: SecurityAlert[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ guards, alerts }) => {
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    const fetchAI = async () => {
      setLoadingAI(true);
      const result = await analyzeIncidents(alerts, guards);
      setAiAnalysis(result);
      setLoadingAI(false);
    };
    fetchAI();
  }, []);

  const stats = [
    { label: 'Total Guards', value: guards.length, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Active Alerts', value: alerts.filter(a => !a.resolved).length, icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-500/10' },
    { label: 'Inside Zones', value: guards.filter(g => !g.currentLocation.isBreach).length, icon: MapPin, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Safety Score', value: '98.2%', icon: Activity, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Operational Overview</h2>
          <p className="text-slate-400">Real-time system health and security metrics</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          LIVE UPDATING
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl hover:border-slate-700 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-2.5 rounded-xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-emerald-500 text-xs font-bold flex items-center gap-1">
                +12% <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-white">Activity Patterns</h3>
            <select className="bg-slate-800 border-none outline-none text-xs text-slate-300 rounded-lg px-2 py-1">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="activity" stroke="#3b82f6" fillOpacity={1} fill="url(#colorActivity)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Analysis Panel */}
        <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/30 p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <BrainCircuit className="w-24 h-24 text-indigo-400" />
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-indigo-500 p-2 rounded-lg">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold text-lg text-white">AI Safety Insights</h3>
          </div>
          
          {loadingAI ? (
            <div className="flex flex-col items-center justify-center h-48 gap-3">
              <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
              <p className="text-slate-400 text-sm animate-pulse">Analyzing system patterns...</p>
            </div>
          ) : aiAnalysis ? (
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="text-sm text-slate-300">Risk Assessment:</span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  aiAnalysis.riskLevel === 'Low' ? 'bg-emerald-500/20 text-emerald-400' : 
                  aiAnalysis.riskLevel === 'Medium' ? 'bg-amber-500/20 text-amber-400' : 
                  'bg-red-500/20 text-red-400'
                }`}>
                  {aiAnalysis.riskLevel}
                </span>
              </div>
              <p className="text-sm text-slate-300 italic leading-relaxed">
                "{aiAnalysis.summary}"
              </p>
              <div className="space-y-2">
                <p className="text-xs font-bold text-indigo-300 uppercase tracking-widest">Recommended Actions</p>
                {aiAnalysis.recommendations.map((rec: string, i: number) => (
                  <div key={i} className="flex gap-2 text-xs text-slate-400 items-start">
                    <div className="mt-1 w-1.5 h-1.5 bg-indigo-500 rounded-full flex-shrink-0"></div>
                    {rec}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-sm">Waiting for data telemetry...</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Guards Status */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-bold text-white">Guard Deployment</h3>
            <button className="text-sm text-blue-400 font-medium">View All</button>
          </div>
          <div className="divide-y divide-slate-800">
            {guards.map(guard => (
              <div key={guard.id} className="p-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={guard.avatar} className="w-10 h-10 rounded-full bg-slate-800" alt={guard.name} />
                    <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-slate-900 ${
                      guard.status === 'active' ? 'bg-emerald-500' : 'bg-slate-500'
                    }`}></span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200">{guard.name}</h4>
                    <p className="text-xs text-slate-500">{guard.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-bold mb-1 ${guard.currentLocation.isBreach ? 'text-red-400' : 'text-emerald-400'}`}>
                    {guard.currentLocation.isBreach ? 'ZONE BREACH' : 'IN POSITION'}
                  </p>
                  <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ${guard.currentLocation.isBreach ? 'bg-red-500 w-full' : 'bg-emerald-500 w-2/3'}`}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Alerts Feed */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-bold text-white">Security Feed</h3>
            <button className="text-sm text-blue-400 font-medium">History</button>
          </div>
          <div className="p-4 space-y-4">
            {alerts.slice(0, 4).map(alert => (
              <div key={alert.id} className="flex gap-4 p-4 rounded-xl bg-slate-800/40 border border-slate-800 hover:border-slate-700 transition-all">
                <div className={`p-2 rounded-lg h-fit ${
                  alert.severity === 'high' ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-500'
                }`}>
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h5 className="text-sm font-bold text-slate-200">{alert.type}</h5>
                    <span className="text-[10px] font-medium text-slate-500">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {alert.guardName} triggered a boundary alert near Sector 4.
                  </p>
                  {!alert.resolved && (
                    <div className="flex gap-2 mt-3">
                      <button className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded-lg transition-colors">
                        DISPATCH
                      </button>
                      <button className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white text-[10px] font-bold rounded-lg transition-colors">
                        ACKNOWLEDGE
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
