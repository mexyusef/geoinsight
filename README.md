# GeoInsight

GeoInsight is a comprehensive geopolitical and geoeconomic intelligence platform that provides real-time insights, risk analysis, and trend monitoring for global events. The platform aggregates news from multiple international sources, processes geopolitical data, and presents actionable intelligence through an intuitive dashboard.

## Features

- **Real-time Intelligence Dashboard**: Monitor global risks, track emerging trends, and access actionable insights
- **News Aggregation**: Collects and processes news from multiple international sources including SCMP, Washington Post, Guardian, New York Times, Financial Times, and others
- **Geopolitical Analysis**: Comprehensive analysis of regional risks, incident trends, and risk distribution
- **Alert System**: Customizable alerts for critical geopolitical events with configurable rules
- **Report Generation**: Detailed intelligence reports with various categories and analytics
- **Risk Monitoring**: Live tracking of geopolitical risk points and events across regions
- **Market Indicators**: Integration of economic indicators to assess geoeconomic impacts

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Backend**: Node.js/Express API server
- **Database**: Supabase (PostgreSQL)
- **News Scraping**: Playwright for web scraping, fast-xml-parser for RSS feeds
- **State Management**: React Query for data fetching and caching
- **UI Components**: Radix UI primitives, Framer Motion for animations
- **Routing**: React Router DOM
- **Build Tool**: Vite

## Architecture

The application consists of two main parts:

1. **Frontend**: A React-based single page application with multiple sections including:
   - Landing page with hero, features, and pricing
   - Authentication system (sign-in, free trial activation)
   - Interactive dashboard for intelligence overview
   - GeoAnalysis section for regional risk analysis
   - Alerts management system
   - Reports section
   - Settings and user management

2. **Backend**: An Express.js API server that:
   - Scrapes news from multiple RSS feeds and websites
   - Stores data in Supabase database
   - Provides API endpoints for dashboard data, alerts, reports, etc.
   - Manages user trials and subscriptions

## Setup

### Prerequisites

- Node.js (v18 or higher)
- Bun (for faster package management) or npm/yarn
- Supabase account for database

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mexyusef/geoinsight.git
   cd geoinsight
   ```

2. Install dependencies:
   ```bash
   bun install
   # or
   npm install
   ```

3. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

4. Configure environment variables in `.env`:
   - Set your Supabase URL and service role key
   - Configure news scraping settings if needed

5. Start the development server:
   ```bash
   bun run dev
   # or
   npm run dev
   ```

6. Start the news aggregation server:
   ```bash
   bun run news-server
   # or
   npm run news-server
   ```

## API Endpoints

The backend server provides the following endpoints:

- `GET /health` - Health check
- `GET /api/news` - Get aggregated news from multiple sources
- `POST /api/trial/activate` - Activate a free trial for users
- `GET /api/trial/status` - Get trial status for a tenant
- `GET /api/dashboard` - Get dashboard overview data
- `GET /api/geo-analysis` - Get geopolitical analysis data
- `GET /api/alerts` - Get alerts data
- `GET /api/reports` - Get reports data
- `GET /api/settings` - Get user settings data

## Free Trial System

GeoInsight includes a comprehensive trial management system:

- Users can request a free trial through the UI
- The system validates user information and creates a tenant
- Trial duration is configurable (default 14 days)
- Prevents multiple trials from the same email address
- Tracks trial status and expiration dates

## Data Sources

The platform aggregates intelligence from various sources:

- Financial Times
- New York Times
- Washington Post
- The Guardian
- South China Morning Post
- Sydney Morning Herald

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a pull request

## License

MIT License - see the [LICENSE](LICENSE) file for details.