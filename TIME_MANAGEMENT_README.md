# Time Management & Workforce Tracking System

A comprehensive time tracking and workforce management solution built with React, TypeScript, and Supabase.

## Features

### 🕐 Clock-In/Out System
- Real-time clock in/out functionality
- Break management (start/end breaks)
- Location tracking with geofencing support
- Device ID tracking for security
- Live session timers and status indicators
- Validation of clock action sequences

### 📊 Activity Monitoring
- Real-time activity tracking
- Application usage monitoring
- Idle time detection
- Productivity scoring
- Team activity overview (for managers)
- Export functionality (CSV)

### 📈 Work Session Analytics
- Daily active vs idle time charts
- Productivity score trends
- Clock events heatmap
- Top applications usage
- KPI dashboards
- Drill-down capabilities
- Export to CSV/PDF

### 📅 Shift Scheduling
- Calendar and list views
- Create, edit, and delete shifts
- Publish/unpublish shifts
- Drag-and-drop scheduling (planned)
- Overlap detection
- Team member assignment
- Status tracking (planned, published, completed, cancelled)

### 🔒 Compliance & Security
- Policy management with markdown support
- Policy acknowledgements
- Audit logging
- Security settings configuration
- Password policies
- Session timeout settings
- Geofencing configuration
- Data retention policies

## Demo Accounts

The system comes with pre-seeded demo accounts:

| Role | Email | Password | Permissions |
|------|-------|----------|-------------|
| Admin | admin@demo.local | Admin123! | Full system access |
| Manager | manager@demo.local | Manager123! | Team management, scheduling |
| Employee | employee@demo.local | Employee123! | Clock in/out, view own data |

## Quick Start

### 1. Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase CLI (optional, for local development)

### 2. Installation
```bash
# Clone the repository
git clone <repository-url>
cd agency-eccly-suite

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
```

### 3. Database Setup
```bash
# Run database migrations
npm run db:migrate

# Seed demo data
npm run db:seed

# Or reset and seed in one command
npm run db:reset
```

### 4. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

## Database Schema

### Core Tables

#### Users & Tenants
- `user_profiles` - User information and roles
- `tenants` - Multi-tenant organization support
- `tenant_members` - User-tenant relationships

#### Time Tracking
- `clock_events` - Clock in/out and break events
- `activity_samples` - Application usage and activity data
- `work_sessions` - Aggregated work session data

#### Scheduling
- `shifts` - Shift definitions and assignments
- `exception_flags` - Time tracking exceptions and violations

#### Compliance
- `policies` - Company policies and procedures
- `acknowledgements` - Policy acknowledgements
- `audit_logs` - System activity audit trail
- `security_settings` - Security configuration

## API Endpoints

### Clock Events
- `POST /api/clock` - Record clock event
- `GET /api/clock/today` - Get today's clock status
- `GET /api/clock/events` - Get clock event history

### Activity Monitoring
- `GET /api/activity` - Get activity samples
- `GET /api/activity/summary` - Get activity summary
- `POST /api/activity/sample` - Record activity sample

### Analytics
- `GET /api/analytics/kpis` - Get KPI data
- `GET /api/analytics/heatmap` - Get clock events heatmap
- `GET /api/analytics/sessions` - Get work sessions data

### Shift Management
- `GET /api/shifts` - Get shifts
- `POST /api/shifts` - Create shift
- `PUT /api/shifts/:id` - Update shift
- `DELETE /api/shifts/:id` - Delete shift
- `POST /api/shifts/:id/publish` - Publish shift

### Compliance
- `GET /api/policies` - Get policies
- `POST /api/policies` - Create policy
- `PUT /api/policies/:id` - Update policy
- `POST /api/policies/:id/ack` - Acknowledge policy
- `GET /api/audit` - Get audit logs
- `GET /api/security-settings` - Get security settings

## Role-Based Access Control

### Employee
- Clock in/out and manage breaks
- View own activity data
- View own analytics
- View assigned shifts
- Read and acknowledge policies

### Manager
- All employee permissions
- View team activity and analytics
- Create and manage shifts
- Resolve exception flags
- View team compliance status

### Admin
- All manager permissions
- Manage users and roles
- Create and manage policies
- Configure security settings
- Access audit logs
- System configuration

## Security Features

### Authentication
- JWT-based authentication
- Secure cookie handling
- Session management
- Role-based access control

### Data Protection
- Row-level security (RLS) policies
- Encrypted data transmission
- Audit logging for all actions
- Data retention policies

### Geofencing
- Location-based access control
- Configurable geofence radius
- GPS coordinate tracking
- Violation detection

## Configuration

### Environment Variables
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_APP_URL=http://localhost:8080
```

### Security Settings
- Password complexity requirements
- Session timeout duration
- Geofence radius and coordinates
- IP allowlist
- Data retention period

## Development

### Project Structure
```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── layout/       # Layout components
├── pages/
│   └── time/         # Time management pages
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
└── integrations/     # External service integrations
```

### Key Technologies
- **Frontend**: React 18, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Charts**: Recharts
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime

### Testing
```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Deployment

### Production Build
```bash
npm run build
npm run start
```

### Docker Deployment
```bash
docker compose up -d
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the demo data for examples

## Roadmap

### Planned Features
- [ ] Email notifications for shift assignments
- [ ] Mobile app for clock in/out
- [ ] Advanced reporting and analytics
- [ ] Integration with payroll systems
- [ ] Time-off request management
- [ ] Advanced geofencing with multiple locations
- [ ] Real-time collaboration features
- [ ] API rate limiting and monitoring
- [ ] Advanced audit trail with data export
- [ ] Multi-language support
