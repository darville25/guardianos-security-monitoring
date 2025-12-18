
import React, { useEffect, useRef } from 'react';
import { Guard } from '../types';
import L from 'leaflet';

interface LiveMapViewProps {
  guards: Guard[];
}

const LiveMapView: React.FC<LiveMapViewProps> = ({ guards }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: { marker: L.Marker; circle: L.Circle } }>({});

  useEffect(() => {
    if (!mapRef.current || leafletMap.current) return;

    leafletMap.current = L.map(mapRef.current).setView([40.7128, -74.0060], 13);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO'
    }).addTo(leafletMap.current);

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!leafletMap.current) return;

    guards.forEach(guard => {
      const { id, name, currentLocation, centerPoint, assignedRadius } = guard;
      const isBreach = currentLocation.isBreach;

      // Create or Update Markers
      if (!markersRef.current[id]) {
        // Create Geofence Circle
        const circle = L.circle([centerPoint.lat, centerPoint.lng], {
          radius: assignedRadius,
          color: '#3b82f6',
          fillColor: '#3b82f6',
          fillOpacity: 0.1,
          weight: 2
        }).addTo(leafletMap.current!);

        // Create Marker
        const customIcon = L.divIcon({
          className: 'custom-div-icon',
          html: `
            <div class="relative flex items-center justify-center">
              <div class="w-8 h-8 rounded-full border-2 ${isBreach ? 'border-red-500 bg-red-600' : 'border-emerald-500 bg-emerald-600'} flex items-center justify-center text-white shadow-lg overflow-hidden">
                <img src="${guard.avatar}" class="w-full h-full object-cover" />
              </div>
              <div class="absolute -top-1 -right-1 w-3 h-3 ${isBreach ? 'bg-red-500' : 'bg-emerald-500'} rounded-full border border-white animate-pulse"></div>
            </div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });

        const marker = L.marker([currentLocation.lat, currentLocation.lng], { icon: customIcon })
          .addTo(leafletMap.current!)
          .bindPopup(`<b>${name}</b><br>Status: ${guard.status}<br>${isBreach ? '<span class="text-red-500 font-bold">OUTSIDE RADIUS</span>' : 'Safe'}`);

        markersRef.current[id] = { marker, circle };
      } else {
        const { marker, circle } = markersRef.current[id];
        
        // Update positions
        marker.setLatLng([currentLocation.lat, currentLocation.lng]);
        
        // Update styling based on breach
        const customIcon = L.divIcon({
          className: 'custom-div-icon',
          html: `
            <div class="relative flex items-center justify-center">
              <div class="w-8 h-8 rounded-full border-2 ${isBreach ? 'border-red-500 bg-red-600' : 'border-emerald-500 bg-emerald-600'} flex items-center justify-center text-white shadow-lg overflow-hidden">
                <img src="${guard.avatar}" class="w-full h-full object-cover" />
              </div>
              <div class="absolute -top-1 -right-1 w-3 h-3 ${isBreach ? 'bg-red-500' : 'bg-emerald-500'} rounded-full border border-white animate-pulse"></div>
            </div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });
        marker.setIcon(customIcon);
        
        circle.setStyle({
          color: isBreach ? '#ef4444' : '#3b82f6',
          fillColor: isBreach ? '#ef4444' : '#3b82f6'
        });
      }
    });
  }, [guards]);

  return (
    <div className="h-full flex flex-col">
      <div className="mb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Live Tracking</h2>
          <p className="text-slate-400 text-sm">Real-time GPS telemetry for all active units</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700">
            Center Map
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-blue-600/20">
            Export Feed
          </button>
        </div>
      </div>
      
      <div className="flex-1 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl relative">
        <div ref={mapRef} className="absolute inset-0 z-0"></div>
        
        {/* Map Legend */}
        <div className="absolute bottom-6 right-6 z-10 bg-slate-950/90 border border-slate-800 p-4 rounded-xl shadow-xl backdrop-blur-md">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Map Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
              <span className="text-xs text-slate-300">Guard In-Zone</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-slate-300">Active Breach</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border-2 border-blue-500 bg-blue-500/10"></div>
              <span className="text-xs text-slate-300">Geofence Radius</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMapView;
