
import React, { useState } from 'react';
import { SecurityAlert } from '../types';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  ShieldAlert,
  Info
} from 'lucide-react';

interface SecurityLogsViewProps {
  alerts: SecurityAlert[];
}

const SecurityLogsView: React.FC<SecurityLogsViewProps> = ({ alerts }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAlerts = alerts.filter(alert => 
    alert.guardName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alert.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Security Logs</h2>
          <p className="text-slate-400">Comprehensive audit trail of all system events</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700 transition-all">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-4 bg-slate-900/50 border-b border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search by guard, type or ID..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-300 outline-none focus:border-blue-600/50 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-sm border border-slate-700">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-950 text-slate-500 text-xs font-bold uppercase tracking-widest border-b border-slate-800">
              <tr>
                <th className="px-6 py-4">Event ID</th>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Guard Unit</th>
                <th className="px-6 py-4">Event Type</th>
                <th className="px-6 py-4">Severity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredAlerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4 text-xs font-mono text-slate-500">#{alert.id.slice(-6)}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-300">{new Date(alert.timestamp).toLocaleDateString()}</p>
                    <p className="text-[10px] text-slate-500">{new Date(alert.timestamp).toLocaleTimeString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-[10px] font-bold">
                        {alert.guardName.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-slate-200">{alert.guardName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <ShieldAlert className={`w-4 h-4 ${alert.severity === 'high' ? 'text-red-500' : 'text-amber-500'}`} />
                      {alert.type.replace('_', ' ')}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${
                      alert.severity === 'high' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 
                      'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                    }`}>
                      {alert.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-medium flex items-center gap-1.5 ${alert.resolved ? 'text-emerald-400' : 'text-slate-500'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${alert.resolved ? 'bg-emerald-400' : 'bg-slate-500'}`}></div>
                      {alert.resolved ? 'Resolved' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                      <Info className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-800 flex items-center justify-between">
          <p className="text-xs text-slate-500">Showing 1-10 of {filteredAlerts.length} entries</p>
          <div className="flex gap-2">
            <button className="p-1.5 text-slate-500 hover:text-white bg-slate-800 border border-slate-700 rounded-lg">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-slate-500 hover:text-white bg-slate-800 border border-slate-700 rounded-lg">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityLogsView;
