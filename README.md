# VibeFinder

Stop doomscrolling, start discovering: Your AI guide to trending local spots.

## Overview

VibeFinder is an AI-powered web application that curates and displays trending local experiences and events based on real-time social media video analysis, presented visually on a map.

## Features

### AI-Powered Social Curation
Scans Instagram and TikTok videos in real-time to identify trending venues, events, and experiences. Extracts key information like atmosphere, crowd, and activity type.

### Interactive Map View
Displays curated recommendations on an interactive map, allowing users to easily visualize what's happening around them.

### Real-time Trend Insights
Shows *why* a place is trending by integrating short video clips, user sentiment, and key activity highlights directly into recommendations.

### Personalized 'Vibe' Matching
Learns user preferences for atmosphere, crowd, and activity from their social media behavior to tailor recommendations.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Authentication, Storage)
- **APIs**:
  - EnsembleData for social media scraping
  - SocialKit for video analysis
  - OpenAI for natural language processing
  - Google Maps for geocoding and mapping

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn
- Supabase account
- API keys for: EnsembleData, SocialKit, OpenAI, Google Maps

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/vibefinder.git
   cd vibefinder
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Create a `.env.local` file in the root directory with the following variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ENSEMBLE_DATA_API_KEY=your_ensemble_data_api_key
   SOCIAL_KIT_API_KEY=your_social_kit_api_key
   OPENAI_API_KEY=your_openai_api_key
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Setup

1. Create a new Supabase project.
2. Run the migration script in `db/migrations/01_initial_schema.sql`.

## Project Structure

```
vibefinder/
├── app/                  # Next.js app directory
│   ├── auth/             # Authentication pages
│   ├── components/       # React components
│   ├── data/             # Mock data
│   ├── lib/              # Utility functions and API clients
│   │   ├── api/          # API integrations
│   │   ├── auth/         # Authentication utilities
│   │   ├── db/           # Database utilities
│   │   └── recommendations/ # Recommendation engine
│   ├── types/            # TypeScript type definitions
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout component
│   └── page.tsx          # Home page component
├── db/                   # Database migrations
├── public/               # Static assets
├── .env.local            # Environment variables (not in repo)
├── next.config.js        # Next.js configuration
├── package.json          # Project dependencies
├── tailwind.config.js    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Business Model

VibeFinder uses a subscription model:
- **Free Tier**: Basic recommendations
- **Premium Tier**: $5/month for advanced filtering, personalized vibe matching, and more

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.io/)
- [Tailwind CSS](https://tailwindcss.com/)
- [OpenAI](https://openai.com/)
- [Google Maps](https://developers.google.com/maps)

