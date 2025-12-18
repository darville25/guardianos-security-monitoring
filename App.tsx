
import React, { useState, useEffect, useCallback } from 'react';
import { UserRole, Guard, SecurityAlert, User } from './types';
import { MOCK_ADMIN, MOCK_GUARDS, MOCK_ALERTS } from './constants';
import { isOutsideRadius } from './utils/geo';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import LiveMapView from './components/LiveMapView';
import SecurityLogsView from './components/SecurityLogsView';
import SubscriptionView from './components/SubscriptionView';
import LoginView from './components/LoginView';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'map' | 'logs' | 'billing'>('dashboard');
  const [guards, setGuards] = useState<Guard[]>(MOCK_GUARDS);
  const [alerts, setAlerts] = useState<SecurityAlert[]>(MOCK_ALERTS);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Simulation Logic: Randomly move guards and check for geofence breaches
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      setGuards(prevGuards => {
        return prevGuards.map(guard => {
          if (guard.status !== 'active') return guard;

          // Tiny random movement
          const newLat = guard.currentLocation.lat + (Math.random() - 0.5) * 0.005;
          const newLng = guard.currentLocation.lng + (Math.random() - 0.5) * 0.005;
          const breach = isOutsideRadius({ lat: newLat, lng: newLng }, guard.centerPoint, guard.assignedRadius);

          // If a new breach occurs, create an alert
          if (breach && !guard.currentLocation.isBreach) {
            const newAlert: SecurityAlert = {
              id: `alert-${Date.now()}`,
              guardId: guard.id,
              guardName: guard.name,
              type: 'GEOFENCE_BREACH',
              severity: 'medium',
              timestamp: Date.now(),
              location: { lat: newLat, lng: newLng },
              resolved: false
            };
            setAlerts(prev => [newAlert, ...prev]);
          }

          return {
            ...guard,
            currentLocation: {
              lat: newLat,
              lng: newLng,
              timestamp: Date.now(),
              isBreach: breach
            }
          };
        });
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [user]);

  const handleLogin = (role: UserRole) => {
    // Simulate auth
    setUser(MOCK_ADMIN); // For demo, we just login as super admin
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      {/* Sidebar - Desktop */}
      <div className="hidden md:flex">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onLogout={handleLogout} 
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          user={user} 
          toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          alertCount={alerts.filter(a => !a.resolved).length}
        />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 bg-slate-900/50">
          {activeTab === 'dashboard' && <DashboardView guards={guards} alerts={alerts} />}
          {activeTab === 'map' && <LiveMapView guards={guards} />}
          {activeTab === 'logs' && <SecurityLogsView alerts={alerts} />}
          {activeTab === 'billing' && <SubscriptionView />}
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="w-64 bg-slate-900 shadow-2xl">
            <Sidebar 
              activeTab={activeTab} 
              setActiveTab={(t) => { setActiveTab(t); setIsMobileMenuOpen(false); }} 
              onLogout={handleLogout} 
            />
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
        </div>
      )}
    </div>
  );
};

export default App;
