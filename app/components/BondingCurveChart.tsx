"use client";

interface BondingCurveChartProps {
  currentPrice: number;
  supply: number;
  maxSupply: number;
}

export function BondingCurveChart({ currentPrice, supply, maxSupply }: BondingCurveChartProps) {
  // Generate curve points for visualization
  const generateCurvePoints = () => {
    const points = [];
    const steps = 50;
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * maxSupply;
      // Simple bonding curve: price = basePrice * (1 + supply/maxSupply)^2
      const y = 0.01 * Math.pow(1 + x / maxSupply, 2);
      points.push({ x, y });
    }
    return points;
  };

  const curvePoints = generateCurvePoints();
  const maxPrice = Math.max(...curvePoints.map(p => p.y));

  return (
    <div className="card">
      <h3 className="font-semibold text-text mb-4">Bonding Curve</h3>
      <div className="relative h-48 bg-gray-50 rounded-md p-4">
        <svg className="w-full h-full" viewBox="0 0 300 150">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="30" height="15" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 15" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Curve */}
          <path
            d={`M ${curvePoints.map((p, i) => 
              `${i === 0 ? 'M' : 'L'} ${(p.x / maxSupply) * 280 + 10} ${150 - (p.y / maxPrice) * 130 - 10}`
            ).join(' ')}`}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="2"
          />
          
          {/* Current position */}
          <circle
            cx={(supply / maxSupply) * 280 + 10}
            cy={150 - (currentPrice / maxPrice) * 130 - 10}
            r="4"
            fill="#6366f1"
          />
          
          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Labels */}
        <div className="absolute bottom-2 left-2 text-xs text-muted">
          Supply: {supply}/{maxSupply}
        </div>
        <div className="absolute top-2 right-2 text-xs text-muted">
          Price: {currentPrice.toFixed(4)} ETH
        </div>
      </div>
    </div>
  );
}
