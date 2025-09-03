'use client';

export function FeatureIntro() {
  const features = [
    {
      title: 'AI-Powered Social Curation',
      description: 'Discover trending venues and experiences based on real-time social media analysis',
      icon: '🤖',
    },
    {
      title: 'Interactive Map View',
      description: 'Visualize recommendations on an interactive map to easily plan your outings',
      icon: '🗺️',
    },
    {
      title: 'Real-time Trend Insights',
      description: 'See why places are trending with video clips and social proof',
      icon: '📈',
    },
    {
      title: 'Personalized Vibe Matching',
      description: 'Get recommendations that match your unique preferences and style',
      icon: '✨',
    },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-4">Welcome to VibeFinder</h2>
      <p className="text-white/80 mb-8">
        Stop doomscrolling, start discovering. VibeFinder is your AI guide to trending local spots.
        Let's set up your personalized experience in just a few steps.
      </p>
      
      <div className="space-y-4">
        {features.map((feature) => (
          <div key={feature.title} className="flex items-start">
            <div className="text-2xl mr-3 mt-1">{feature.icon}</div>
            <div>
              <h3 className="text-white font-medium">{feature.title}</h3>
              <p className="text-white/60">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

