'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { type MapPoint } from '@/lib/mock-data';

// Marker type config (same as parent)
const MARKER_CONFIG = {
  geoStory: { color: '#E74C3C' },
  beacon: { color: '#3498db' },
  meetup: { color: '#2ECC71' },
  task: { color: '#F1C40F' },
  shop: { color: '#e67e22' },
};

type MarkerType = keyof typeof MARKER_CONFIG;

function getMarkerIcon(type: MarkerType, isSelected: boolean): L.DivIcon {
  const config = MARKER_CONFIG[type];
  const size = isSelected ? 40 : 28;
  const iconMap: Record<MarkerType, string> = {
    geoStory: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
    beacon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`,
    meetup: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    task: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    shop: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>`,
  };

  const html = `
    <div style="
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: ${config.color};
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px ${config.color}80, 0 0 0 ${isSelected ? '4px' : '3px'} ${config.color}40;
      transition: all 0.2s ease;
      cursor: pointer;
    ">
      ${iconMap[type]}
    </div>
  `;

  return L.divIcon({
    html,
    className: 'tochka-map-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function MapController({ selectedPoint }: { selectedPoint: MapPoint | null }) {
  const map = useMap();
  useEffect(() => {
    if (selectedPoint) {
      map.flyTo([selectedPoint.lat, selectedPoint.lng], 15, { duration: 0.8 });
    }
  }, [selectedPoint, map]);
  return null;
}

export default function LeafletMapInner({
  filteredPoints,
  onSelectPoint,
  selectedPointId,
}: {
  filteredPoints: MapPoint[];
  onSelectPoint: (point: MapPoint) => void;
  selectedPointId: string | null;
}) {
  const MOSCOW_CENTER: [number, number] = [55.7558, 37.6173];

  return (
    <MapContainer
      center={MOSCOW_CENTER}
      zoom={12}
      className="w-full h-full"
      zoomControl={false}
      attributionControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapController selectedPoint={selectedPointId ? filteredPoints.find(p => p.id === selectedPointId) || null : null} />
      {filteredPoints.map((point) => {
        const config = MARKER_CONFIG[point.type];
        const isSelected = selectedPointId === point.id;
        const icon = getMarkerIcon(point.type, isSelected);
        return (
          <Marker
            key={point.id}
            position={[point.lat, point.lng]}
            icon={icon}
            eventHandlers={{
              click: () => onSelectPoint(point),
            }}
          >
            <Popup>
              <div className="flex items-center gap-2 min-w-[140px]">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: config.color }}
                />
                <span className="text-sm font-semibold text-foreground">{point.title}</span>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
