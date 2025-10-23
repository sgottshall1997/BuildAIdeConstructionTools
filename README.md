# BuildAIde

**Your AI-Powered Construction & Renovation Assistant**

An AI-powered tool suite for homeowners and construction professionals to plan, estimate, and execute smarter. BuildAIde combines intelligent automation with industry expertise to transform complex construction decisions into intuitive, data-driven experiences.

## Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL database (provided via Replit)

### Local Development
```bash
# Install dependencies
npm install

# Start development server (runs both frontend and backend)
npm run dev
```

The application will be available at `http://localhost:5000`

## Project Structure

BuildAIde follows a modular MVC architecture with clean separation of concerns:

```
project-root/
├── client/src/              # Frontend React application
│   ├── components/          # Reusable UI components
│   ├── pages/              # Page components and routes
│   ├── sections/           # Landing page sections
│   └── lib/                # Utilities and helpers
├── server/                 # Backend Express application
│   └── src/
│       ├── controllers/    # Request handlers
│       ├── services/       # Business logic
│       ├── routes/         # API route definitions
│       ├── prompts/        # AI prompt templates
│       └── utils/          # Server utilities
├── shared/                 # Shared types and schemas
│   └── schema.ts           # Database schema (Drizzle ORM)
├── AuthForFutureIntegration/  # Authentication code (preserved for future use)
└── OldToolCode/           # Archived legacy files
```

## Navigation Flow

1. **Landing Page** (`/`) - Marketing page with hero section
2. **Enter Tools** button - Direct access to tools selection
3. **Tools Page** (`/tools`) - Choose your user type:
   - **Enter Pro Tools** - Navigate to professional dashboard (`/dashboard`)
   - **Enter Homeowner Tools** - Navigate to consumer dashboard (`/consumer-dashboard`)

## Tool Suite

### Professional/Contractor Tools
- **Bid Estimator** - Generate accurate project estimates with AI-powered cost analysis
- **Project Scheduler** - Visual timeline management with crew assignments and permit tracking
- **Material Price Tracker** - Real-time material costs with trend analysis and alerts
- **Property Investment Analyzer** - ROI calculations and market analysis for flip opportunities
- **Subcontractor Network** - Manage contractor relationships with AI-powered matching
- **Lead Finder** - Discover new business opportunities with market intelligence
- **Construction AI Assistant** - Expert guidance on codes, best practices, and project decisions

### Homeowner/Consumer Tools
- **Budget Planner** - Smart cost planning with instant estimates and budget forecasts
- **Investment ROI Tool** - Calculate returns for flips and rentals with comprehensive analysis
- **Property Analyzer** - Discover renovation opportunities with AI-powered property insights
- **Contractor Quote Comparison** - Compare multiple quotes with AI recommendations and red flag detection
- **Permit Research Assistant** - Navigate permit requirements with location-specific guidance
- **Renovation Concierge** - 24/7 AI advisor for renovation planning and decision-making

## Demo Mode

BuildAIde includes a comprehensive demo mode that showcases all features with realistic mock data, perfect for testing and demonstrations.

### What Demo Mode Does:
- **Prevents Database Writes**: All data operations are simulated
- **Pre-filled Realistic Data**: Properties, estimates, schedules, and contractor information
- **Full Feature Access**: Experience all tools without affecting real data
- **AI Response Simulation**: Mock AI responses for testing workflows

### Enable Demo Mode:
```bash
# Set environment variable in .env
VITE_DEMO_MODE=true
```

When demo mode is active, you'll see a "Demo Mode" indicator throughout the application.

## Key Features

### AI-Powered Intelligence
- OpenAI GPT-4o integration for expert construction advice
- Intelligent cost estimation with regional pricing
- Market trend analysis and predictive insights
- Automated risk assessment and mitigation suggestions

### Dual-Mode Interface
- **Professional Mode**: Advanced tools for contractors and industry experts
- **Consumer Mode**: Simplified interface for homeowners and DIY enthusiasts
- Dedicated dashboards for each user type with tailored workflows

### Modern Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite for fast development and optimized builds
- Tailwind CSS with custom design system
- Radix UI primitives with shadcn/ui component library
- TanStack Query for server state management
- Wouter for lightweight client-side routing

**Backend:**
- Node.js with Express.js server
- TypeScript with ES modules
- Modular MVC architecture (controllers, services, routes)
- RESTful API design with JSON responses
- Multer for file upload handling

**Database:**
- PostgreSQL (Neon-backed)
- Drizzle ORM for type-safe database operations
- Drizzle Kit for schema management

**AI Integration:**
- OpenAI API for intelligent features
- Custom prompt engineering for construction domain
- JSON and markdown response parsing
- Graceful error handling with fallback responses

## Configuration

### Environment Variables
```bash
# Required for AI features
OPENAI_API_KEY=your_openai_api_key_here

# Database connection (automatically provided in Replit)
DATABASE_URL=postgresql://...

# Optional: Enable demo mode
VITE_DEMO_MODE=true

# Optional: Custom waitlist URL
VITE_WAITLIST_URL=https://your-waitlist-url.com

# Optional: Hide unfinished features
VITE_RELEASE_MODE=true
```

### Development Scripts
```bash
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm run start        # Run production build
npm run db:push      # Push database schema changes
```

### Database Management

BuildAIde uses Drizzle ORM for database operations:

1. **Schema Definition**: All models defined in `shared/schema.ts`
2. **Migrations**: Use `npm run db:push` to sync schema changes (no manual SQL migrations)
3. **Force Push**: Use `npm run db:push --force` if there are data-loss warnings

## Architecture

### Request Pipeline
1. Client request → Express middleware → Demo mode check
2. API route handlers → Business logic in services → Database operations
3. AI processing (if required) → Response formatting
4. JSON response → Client state management → UI updates

### Design Principles
- **Frontend-Heavy**: Maximum functionality in React with minimal backend dependency
- **API-First Design**: Clean separation between frontend and backend services
- **Modular Backend**: Controllers handle requests, services contain business logic
- **Component-Based**: Reusable UI components with consistent styling
- **Type-Safe**: Full TypeScript coverage for development confidence

### File Organization
- **Active Code**: `client/src/` and `server/src/` contain all production code
- **Shared Types**: `shared/schema.ts` for database models and Zod schemas
- **Auth Code**: `AuthForFutureIntegration/` preserves authentication for future use
- **Archived Files**: `OldToolCode/` contains legacy files with documentation

## Authentication (Future Integration)

Authentication code has been preserved in `AuthForFutureIntegration/` and includes:
- Backend: Auth controllers, routes, services, interfaces
- Frontend: Login, signup, password reset, and protected route components
- Complete README with integration instructions

The authentication system will be integrated when needed without affecting current functionality.

## Deployment

BuildAIde is designed for deployment on Replit:

**Production Build:**
- Frontend: Vite builds optimized static assets to `/dist/public`
- Backend: ESBuild bundles server code to `/dist/index.js`
- Assets: Static files served from Express with proper caching

**Replit Configuration:**
- Modules: Node.js 20, Web, PostgreSQL 16
- Development: `npm run dev` for hot-reload development
- Production: `npm run build && npm run start`
- Deployment: Autoscale deployment target with build pipeline

## Contributing

BuildAIde is designed for extensibility and welcomes contributions:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Guidelines
- Follow existing code conventions and patterns
- Use TypeScript for all new code
- Add data-testid attributes to interactive elements
- Test changes before submitting
- Update documentation as needed

## License

This project is proprietary software. All rights reserved.

## Support

For support, feature requests, or bug reports:
- Create an issue in this repository
- Contact the development team
- Join our early access program for priority support

---

**Built for the construction industry**

Making construction smarter, one project at a time.
