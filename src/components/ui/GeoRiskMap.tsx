
import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface RiskPoint {
  id: string | number;
  lat: number;
  lng: number;
  level: 'low' | 'medium' | 'high' | 'critical';
  label: string;
  region: string;
  description?: string;
}

interface GeoRiskMapProps {
  width?: string;
  height?: string;
  className?: string;
  showControls?: boolean;
  points?: RiskPoint[];
  isLoading?: boolean;
}

// Default data for visualization when no points are provided
const DEFAULT_POINTS: RiskPoint[] = [
  { id: '1', lat: 40, lng: -100, level: 'medium', label: 'Trade Tensions', region: 'North America' },
  { id: '2', lat: 50, lng: 10, level: 'high', label: 'Energy Crisis', region: 'Europe' },
  { id: '3', lat: 35, lng: 139, level: 'low', label: 'Monetary Policy', region: 'East Asia' },
  { id: '4', lat: 55, lng: 37, level: 'high', label: 'Geopolitical Conflict', region: 'Eastern Europe' },
  { id: '5', lat: -33, lng: 151, level: 'low', label: 'Supply Chain', region: 'Oceania' },
  { id: '6', lat: 30, lng: 31, level: 'critical', label: 'Political Instability', region: 'Middle East & Africa' },
  { id: '7', lat: -15, lng: -55, level: 'medium', label: 'Economic Reform', region: 'South America' },
  { id: '8', lat: 20, lng: 77, level: 'medium', label: 'Market Volatility', region: 'South Asia' },
];

const getLevelColor = (level: RiskPoint['level']) => {
  switch (level) {
    case 'low': return 'bg-green-500';
    case 'medium': return 'bg-yellow-500';
    case 'high': return 'bg-orange-500';
    case 'critical': return 'bg-red-500';
    default: return 'bg-gray-500';
  }
};

const GeoRiskMap: React.FC<GeoRiskMapProps> = ({ 
  width = '100%', 
  height = '400px',
  className = '',
  showControls = true,
  points,
  isLoading = false
}) => {
  const [selectedRegion, setSelectedRegion] = useState<string | 'all'>('all');
  const [hoveredPoint, setHoveredPoint] = useState<RiskPoint | null>(null);

  useEffect(() => {
    setSelectedRegion('all');
  }, [points]);

  const riskPoints = (points && points.length > 0 ? points : DEFAULT_POINTS).map((point) => ({
    ...point,
    region: point.region || 'Unspecified'
  }));

  const filteredPoints = selectedRegion === 'all' 
    ? riskPoints 
    : riskPoints.filter(point => point.region === selectedRegion);

  const uniqueRegions = Array.from(new Set(riskPoints.map(point => point.region)));

  // Calculate coords from lat/lng for simplified display
  const latLngToPosition = (lat: number, lng: number) => {
    // Simple formula to map lat/lng to x/y position in our container
    const x = ((lng + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return { x, y };
  };

  return (
    <div 
      className={`relative overflow-hidden rounded-xl ${className}`} 
      style={{ width, height }}
    >
      {/* Map background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-indigo-900/10">
        <svg 
          className="w-full h-full text-blue-500/20" 
          viewBox="0 0 1200 600" 
          preserveAspectRatio="xMidYMid meet"
        >
          <use href="/world-map.svg#svg-object" />
        </svg>
      </div>

      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm z-10">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin"></div>
            <span className="mt-4 text-sm font-medium">Loading risk data...</span>
          </div>
        </div>
      )}

      {/* Risk points */}
      {!isLoading && filteredPoints.map((point) => {
        const { x, y } = latLngToPosition(point.lat, point.lng);
        const isHovered = hoveredPoint?.id === point.id;
        
        return (
          <div 
            key={point.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
            style={{ left: `${x}%`, top: `${y}%` }}
            onMouseEnter={() => setHoveredPoint(point)}
            onMouseLeave={() => setHoveredPoint(null)}
          >
            <div className={`
              ${getLevelColor(point.level)} rounded-full 
              ${isHovered ? 'w-5 h-5 shadow-lg shadow-' + getLevelColor(point.level).replace('bg-', '') + '/40' : 'w-3 h-3'}
              transition-all duration-300 cursor-pointer
            `}>
              {/* Pulse animation for critical points */}
              {point.level === 'critical' && (
                <span className="absolute inset-0 rounded-full animate-ping bg-red-500/75"></span>
              )}
            </div>
            
            {/* Tooltip */}
            {isHovered && (
              <div className="absolute z-20 glass-card rounded-lg p-3 w-48 shadow-xl -translate-x-1/2 translate-y-2 text-sm animate-fade-in">
                <div className="font-semibold flex items-center justify-between">
                  {point.label}
                  <span className={`inline-block w-2 h-2 rounded-full ${getLevelColor(point.level)}`}></span>
                </div>
                <div className="text-xs text-foreground/70 mt-1">{point.region}</div>
                <div className="text-xs mt-2 flex justify-between items-center">
                  <span className="capitalize font-medium text-foreground/80">
                    {point.level} risk
                  </span>
                  <button className="text-primary flex items-center text-xs hover:underline">
                    Details
                    <ArrowUpRight className="w-3 h-3 ml-1" />
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {!isLoading && filteredPoints.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm text-foreground/60">No risk annotations available for this selection.</span>
        </div>
      )}

      {/* Controls */}
      {showControls && (
        <div className="absolute bottom-3 left-3 right-3 glass-card rounded-lg p-2 flex flex-wrap justify-between items-center text-xs">
          <div className="flex space-x-1 items-center">
            <span className="mr-2 font-medium">Region:</span>
            <button 
              onClick={() => setSelectedRegion('all')}
              className={`px-2 py-1 rounded-md transition-all ${
                selectedRegion === 'all' 
                  ? 'bg-primary text-white' 
                  : 'hover:bg-white/10'
              }`}
            >
              All
            </button>
            {uniqueRegions.map(region => (
              <button 
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-2 py-1 rounded-md transition-all whitespace-nowrap ${
                  selectedRegion === region 
                    ? 'bg-primary text-white' 
                    : 'hover:bg-white/10'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
          
          <div className="flex space-x-3 mt-2 sm:mt-0">
            <div className="flex items-center space-x-1">
              <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
              <span>Low</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="inline-block w-2 h-2 rounded-full bg-yellow-500"></span>
              <span>Medium</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="inline-block w-2 h-2 rounded-full bg-orange-500"></span>
              <span>High</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="inline-block w-2 h-2 rounded-full bg-red-500"></span>
              <span>Critical</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeoRiskMap;
