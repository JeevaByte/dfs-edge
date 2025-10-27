# DFS Edge - Advanced Daily Fantasy Sports Platform

## Project Overview

**DFS Edge** is an AI-powered platform designed to help Daily Fantasy Sports players optimize their lineup strategies across multiple sports. Formerly known as "LineupIQ", this application provides advanced analytics, lineup building tools, and AI-driven recommendations to maximize winning potential in DFS contests.

## Features

### Current Capabilities
- **Multi-Sport Support**: NFL, NBA, MLB, PGA, MMA, NHL
- **Lineup Builder**: Intuitive interface to build lineups from scratch with position constraints
- **CSV Import**: Import existing lineups from major DFS platforms (DraftKings, FanDuel, etc.)
- **AI-Powered Analysis**: Advanced algorithms provide lineup grading and optimization recommendations
- **Real-time Insights**: Instant feedback on lineup strength, salary optimization, and player projections
- **Responsive Design**: Fully responsive UI for desktop and mobile access
- **Modern Tech Stack**: Built with React, TypeScript, Tailwind CSS, and Supabase for robust performance

### Core Functionality
- Interactive lineup building with sport-specific position requirements
- Salary cap management and optimization suggestions
- Player projection analysis and correlation insights
- Risk assessment and lineup balancing recommendations
- Performance tracking and historical analysis

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **State Management**: React Query (TanStack Query) for server state
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives

## Project Status

### ✅ Completed Features
- **Homepage**: Engaging landing page with value proposition
- **Authentication System**: Secure login/signup flow
- **Dashboard Interface**: Central hub for lineup management
- **Sport Selection**: Multi-sport support (NFL, NBA, MLB, etc.)
- **Lineup Builder**: Complete lineup creation interface with position constraints
- **Lineup Analysis**: AI-powered analysis with recommendations
- **Responsive UI**: Mobile-friendly design using shadcn/ui components
- **Route Structure**: Proper routing for navigation
- **Basic Styling**: Consistent design system with Tailwind CSS

### 🚧 In Progress / Planned Features
- **CSV Upload**: Direct import functionality for existing lineups
- **Advanced AI Analytics**: More sophisticated recommendation algorithms
- **Historical Performance Tracking**: Long-term metrics and insights
- **Social Features**: Lineup sharing and community aspects
- **Real-time Data Integration**: Live player stats and injury reports
- **Advanced Filters**: More granular player selection criteria
- **Lineup Optimization Engine**: Automatic lineup generation based on parameters
- **Custom Contest Support**: Different contest type configurations
- **Mobile App**: Native mobile application for iOS/Android
- **API Integration**: Third-party DFS platform integrations

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or bun package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/JeevaByte/dfs-edge.git
```

2. Navigate to the project directory:
```bash
cd dfs-edge
```

3. Install dependencies:
```bash
npm install
# or
bun install
```

4. Set up environment variables:
Create a `.env` file in the root directory with the following (use `.env.example` as reference):
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Start the development server:
```bash
npm run dev
# or
bun run dev
```

6. Open your browser to `http://localhost:5173` to see the application

### Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Creates a production build
- `npm run preview` - Locally previews the production build
- `npm run lint` - Runs ESLint to check for code quality issues

## Project Architecture

- `src/components/` - Reusable UI components including shadcn/ui customizations
- `src/pages/` - Main application pages (Home, Dashboard, Auth, etc.)
- `src/integrations/supabase/` - Supabase client and type definitions
- `src/hooks/` - Custom React hooks
- `src/lib/` - Utility functions and shared logic
- `public/` - Static assets

## Contributing

We welcome contributions from the community! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Development Guidelines
- Follow the existing code style and conventions
- Write clear, descriptive commit messages
- Add tests for new functionality when possible
- Update documentation as needed

## Deployment

This application can be deployed to various platforms:

- **Vercel**: Optimal for React applications
- **Netlify**: Simple deployment with git integration
- **GitHub Pages**: For static hosting
- **AWS Amplify**: For more complex deployments
- **Any platform** that supports static React applications

For Supabase integration, ensure your environment variables are properly configured in your deployment environment.

## Environment Variables

The following environment variables are required for proper operation:

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key for client-side access

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/JeevaByte/dfs-edge/issues) section to see if it's a known problem
2. Search for similar problems in the repository
3. If you can't find a solution, open a new issue with detailed information about the problem
4. Include steps to reproduce the issue when possible

## About the Project

DFS Edge was created to bridge the gap between recreational DFS players and professional-level lineup optimization. By leveraging AI and advanced analytics, we aim to democratize access to the same tools used by winning DFS professionals, making the platform more accessible and profitable for all players.

The application is currently in active development, with new features and improvements being added regularly based on user feedback and market demand.
