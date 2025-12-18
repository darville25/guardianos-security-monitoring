
import React from 'react';
import { SUBSCRIPTION_PLANS } from '../constants';
import { Check, ShieldCheck, Zap, Star } from 'lucide-react';

const SubscriptionView: React.FC = () => {
  return (
    <div className="space-y-8 py-4">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Scaling & Subscriptions</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Choose the right operational scale for your security force. Upgrade as your team grows.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SUBSCRIPTION_PLANS.map((plan, idx) => (
          <div 
            key={plan.id}
            className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-2 ${
              idx === 1 
                ? 'bg-gradient-to-br from-blue-900/40 to-slate-950 border-blue-500 shadow-2xl shadow-blue-500/10' 
                : 'bg-slate-900 border-slate-800'
            }`}
          >
            {idx === 1 && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                Most Popular
              </div>
            )}
            
            <div className="mb-6">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
                idx === 0 ? 'bg-slate-800 text-slate-400' : 
                idx === 1 ? 'bg-blue-600 text-white' : 
                'bg-amber-500 text-white'
              }`}>
                {idx === 0 ? <ShieldCheck className="w-6 h-6" /> : 
                 idx === 1 ? <Zap className="w-6 h-6" /> : 
                 <Star className="w-6 h-6" />}
              </div>
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="text-slate-500 text-sm mt-1">Up to {plan.maxGuards} units</p>
            </div>

            <div className="mb-8">
              <span className="text-4xl font-bold text-white">${plan.price}</span>
              <span className="text-slate-500 text-sm ml-1">/month</span>
            </div>

            <ul className="flex-1 space-y-4 mb-10">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded-2xl font-bold text-sm transition-all ${
              idx === 1 
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30' 
                : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
            }`}>
              {idx === 1 ? 'Switch Plan' : 'Select Plan'}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-6">
          <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-500">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white">Current Active Usage</h4>
            <p className="text-slate-400 text-sm">You are currently monitoring 3 guards across 2 sectors.</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-500 font-bold uppercase">Next Billing Cycle</p>
            <p className="text-sm text-slate-200">October 24, 2024</p>
          </div>
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl text-sm font-semibold border border-slate-700">
            Manage Billing
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionView;
