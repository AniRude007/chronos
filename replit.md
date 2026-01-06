# Chronos Log - Metacognitive Journaling App

## Overview

Chronos Log is a specialized metacognitive journaling application focused on temporal granularity. The app follows a strict temporal hierarchy navigation pattern (Year → Month → Day → Hour) allowing users to log thoughts and states at specific hour blocks throughout their day.

The application features a dark, cyberpunk/terminal aesthetic with monospaced fonts, scanline effects, and a minimalist interface. Data is stored in Firebase Firestore with Firebase Authentication for user management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state, React hooks for local state
- **Styling**: Tailwind CSS with custom cyberpunk theme variables, shadcn/ui components
- **Icons**: Lucide React
- **Date Handling**: date-fns for date formatting and manipulation

### Backend Architecture
- **Server**: Express.js with TypeScript
- **Build System**: Custom esbuild script for production bundling with Vite for client
- **API Pattern**: Minimal REST endpoints (app is primarily client-focused)
- **Development**: tsx for TypeScript execution in development

### Authentication & Data Storage
- **Authentication**: Firebase Authentication (email/password)
- **Database**: Firebase Firestore for cloud persistence
- **Data Structure**: User documents containing nested entries object, keyed by `{date}-{hour}` format

### Key Design Patterns
1. **Temporal Navigation Hierarchy**: Year → Month → Day → Hour views with breadcrumb navigation
2. **Protected Routes**: Authentication wrapper component redirects unauthenticated users
3. **Real-time Sync**: Firestore onSnapshot listeners for live data updates
4. **Auto-save**: Entries save automatically on content changes

### Directory Structure
- `/client/src` - React frontend application
- `/client/src/components` - Reusable UI components including shadcn/ui
- `/client/src/pages` - Route-level page components
- `/client/src/hooks` - Custom React hooks (entries, auth, toast)
- `/client/src/lib` - Utilities, Firebase config, query client
- `/server` - Express backend with routes and static file serving
- `/shared` - Shared TypeScript types and schemas (Drizzle/Zod)

## External Dependencies

### Firebase Services
- **Firebase Authentication**: User registration and login with email/password
- **Firebase Firestore**: NoSQL document database for storing journal entries per user

### Database Schema (Drizzle - PostgreSQL ready)
The shared schema defines an `entries` table structure for potential future PostgreSQL migration:
- `id`: Serial primary key
- `date`: Text field (YYYY-MM-DD format)
- `hour`: Integer (0-23)
- `content`: Text (markdown supported)
- `tags`: Text array for metacognitive tagging
- `createdAt`/`updatedAt`: Timestamps

### UI Component Library
- shadcn/ui components (Radix UI primitives with Tailwind styling)
- Full component suite including dialogs, forms, navigation, and data display

### Build & Development Tools
- Vite with React plugin for frontend
- esbuild for server bundling
- TypeScript throughout with path aliases (@/, @shared/)
- PostCSS with Tailwind and Autoprefixer