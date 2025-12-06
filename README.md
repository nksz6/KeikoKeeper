# KeikoKeeper

A home maintenance tracking application built with .NET 9 and Angular 17+.

## Features

- **Asset Management**: Track home appliances and systems with details like brand, model, location, and notes
- **Maintenance Scheduling**: Create recurring maintenance tasks with customizable frequencies
- **Smart Dashboard**: See overdue, due soon, and on-track tasks at a glance
- **Status Tracking**: Automatic calculation of next due dates and task status

## Tech Stack

**Backend:**
- .NET 9 Web API
- Entity Framework Core
- SQLite

**Frontend:**
- Angular 17+ (Standalone Components)
- TypeScript
- RxJS

## Getting Started

### Prerequisites

- .NET 9 SDK
- Node.js and npm
- Angular CLI

### Running the Backend
```bash
cd KeikoKeeper.Api
dotnet run
```

The API will be available at `http://localhost:5191`

### Running the Frontend
```bash
cd keiko-keeper-client
npm install
ng serve
```

The app will be available at `http://localhost:4200`

## Project Structure
```
KeikoKeeper/
├── KeikoKeeper.Api/          # .NET Backend
│   ├── Controllers/          # API endpoints
│   ├── Models/               # Entity models
│   ├── Data/                 # Database context
│   └── Program.cs            # App configuration
│
└── keiko-keeper-client/      # Angular Frontend
    └── src/app/
        ├── components/       # UI components
        │   ├── asset-card/
        │   ├── asset-form/
        │   └── dashboard/
        └── services/         # API services
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/assets | Get all assets with tasks |
| GET | /api/assets/{id} | Get single asset |
| POST | /api/assets | Create asset |
| PUT | /api/assets/{id} | Update asset |
| DELETE | /api/assets/{id} | Delete asset |
| GET | /api/maintenancetasks | Get all tasks |
| POST | /api/maintenancetasks | Create task |
| PUT | /api/maintenancetasks/{id}/complete | Mark task complete |
| DELETE | /api/maintenancetasks/{id} | Delete task |

## Future Enhancements

- Email notifications for upcoming maintenance
- Parts and supplies inventory tracking
- User authentication
- Data visualization and reports
- Pre-built templates for common appliances

## Authors

* **[Nick Kelley](https://github.com/nksz6)** - Lead Developer 