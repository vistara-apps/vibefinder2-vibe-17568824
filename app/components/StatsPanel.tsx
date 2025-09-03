'use client';

interface StatsPanelProps {
  stats: {
    trendingCount: number;
    risingTrends: string[];
    fallingTrends: string[];
    userSavedCount?: number;
  };
}

export function StatsPanel({ stats }: StatsPanelProps) {
  return (
    <div className="glass-card p-6">
      <h3 className="text-white font-bold mb-4">Trend Insights</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/10 rounded-lg p-4">
          <div className="text-3xl font-bold text-white mb-1">
            {stats.trendingCount}
          </div>
          <div className="text-white/60 text-sm">
            Trending Spots
          </div>
        </div>
        
        {stats.userSavedCount !== undefined && (
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-3xl font-bold text-white mb-1">
              {stats.userSavedCount}
            </div>
            <div className="text-white/60 text-sm">
              Saved Spots
            </div>
          </div>
        )}
      </div>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-white font-medium mb-2">Rising Trends</h4>
          <div className="flex flex-wrap gap-2">
            {stats.risingTrends.length > 0 ? (
              stats.risingTrends.map((trend) => (
                <span
                  key={trend}
                  className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-xs font-medium"
                >
                  {trend} ↑
                </span>
              ))
            ) : (
              <p className="text-white/40 text-sm">No rising trends detected</p>
            )}
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-medium mb-2">Falling Trends</h4>
          <div className="flex flex-wrap gap-2">
            {stats.fallingTrends.length > 0 ? (
              stats.fallingTrends.map((trend) => (
                <span
                  key={trend}
                  className="px-3 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-full text-xs font-medium"
                >
                  {trend} ↓
                </span>
              ))
            ) : (
              <p className="text-white/40 text-sm">No falling trends detected</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

