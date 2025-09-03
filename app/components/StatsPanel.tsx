'use client';

import { TrendingUp, Users, Clock, Star } from 'lucide-react';
import { Recommendation } from '../types';

interface StatsPanelProps {
  recommendations: Recommendation[];
}

export function StatsPanel({ recommendations }: StatsPanelProps) {
  const avgTrendScore = recommendations.reduce((acc, rec) => acc + rec.trend_score, 0) / recommendations.length;
  const hotSpots = recommendations.filter(rec => rec.trend_score > 90).length;
  const totalSpots = recommendations.length;

  const stats = [
    {
      label: 'Avg Trend Score',
      value: `${Math.round(avgTrendScore)}%`,
      icon: TrendingUp,
      color: 'text-accent'
    },
    {
      label: 'Hot Spots',
      value: hotSpots.toString(),
      icon: Star,
      color: 'text-orange-400'
    },
    {
      label: 'Total Spots',
      value: totalSpots.toString(),
      icon: Users,
      color: 'text-blue-400'
    }
  ];

  return (
    <div className="glass-card p-6">
      <h3 className="text-white font-bold mb-4">Live Stats</h3>
      
      <div className="space-y-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
              <span className="text-white/80 text-sm">{stat.label}</span>
            </div>
            <span className="text-white font-bold">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Mini chart visualization */}
      <div className="mt-6">
        <h4 className="text-white/80 text-sm mb-3">Trend Distribution</h4>
        <div className="space-y-2">
          {['90-100%', '80-89%', '70-79%'].map((range, index) => {
            const count = recommendations.filter(rec => {
              const score = rec.trend_score;
              if (index === 0) return score >= 90;
              if (index === 1) return score >= 80 && score < 90;
              return score >= 70 && score < 80;
            }).length;
            
            const percentage = (count / totalSpots) * 100;
            
            return (
              <div key={range} className="flex items-center space-x-2">
                <span className="text-white/60 text-xs w-12">{range}</span>
                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-white/60 text-xs w-8">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
