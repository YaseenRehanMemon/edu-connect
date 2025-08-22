# College Portal

## Overview

This is a full-stack college management system built with React, Express, and TypeScript. The application provides a comprehensive platform for managing academic activities including timetables, attendance, notes, assignments, exams, and analytics. It serves three user roles: administrators, teachers, and students, each with role-specific features and permissions.

The system is designed to streamline college operations by digitizing common academic processes and providing real-time insights through dashboards and analytics. It includes features for notification management, quiz creation, and academic performance tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The client-side application follows a modern React architecture using:

- **React 18** with functional components and hooks for state management
- **TypeScript** for type safety and better developer experience
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query** for server state management, caching, and data synchronization
- **Shadcn/ui** component library built on Radix UI primitives for consistent UI components
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Vite** as the build tool for fast development and optimized production builds

The application uses a centralized app shell pattern with a sidebar navigation and topbar, providing consistent layout across all pages. State management is handled through React Query for server state and custom hooks for local UI state.

### Backend Architecture

The server-side follows a REST API architecture:

- **Express.js** server with TypeScript for API endpoints
- **Modular route structure** with dedicated handlers for each feature area
- **Middleware-based request/response logging** for debugging and monitoring
- **Storage abstraction layer** that defines interfaces for data operations
- **Error handling middleware** for consistent error responses

The backend is structured to support multiple database implementations through the storage interface pattern, making it easy to switch between different data persistence layers.

### Database Design

The system uses **Drizzle ORM** with PostgreSQL for data persistence:

- **Type-safe database schema** defined in TypeScript using Drizzle's schema builder
- **Relational data model** with proper foreign key relationships between entities
- **Zod integration** for runtime schema validation
- **Migration support** through Drizzle Kit for database versioning

Key entities include Users, Classes, Subjects, Teachers, Students, TimetableSlots, AttendanceMark, Notes, Assignments, Exams, and supporting tables for the academic workflow.

### Authentication & Authorization

The application implements a role-based access control system:

- **Three user roles**: admin, teacher, and student
- **Role-based UI rendering** with conditional feature access
- **Custom hooks** for role checking and permission management
- **Session-based authentication** (implementation in progress)

### Styling & Design System

The UI follows a cohesive design system:

- **Shadcn/ui components** for consistent interface elements
- **Custom CSS variables** for theme colors and design tokens
- **Dark/light theme support** with system preference detection
- **Responsive design** with mobile-first approach
- **Accessibility features** built into Radix UI components

### Development Environment

The project is configured for modern development workflows:

- **Vite development server** with hot module replacement
- **TypeScript strict mode** for enhanced type checking
- **ESModules** throughout the codebase
- **Path aliases** for clean import statements
- **Replit integration** with custom plugins for cloud development

## External Dependencies

### Database & ORM
- **Neon Database** - Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Drizzle ORM** - Type-safe database toolkit (drizzle-orm, drizzle-kit)
- **PostgreSQL connection pooling** for efficient database connections

### UI & Components
- **Radix UI** - Headless component primitives for accessibility and flexibility
- **Tailwind CSS** - Utility-first CSS framework with custom configuration
- **Lucide React** - Icon library for consistent iconography
- **Recharts** - Chart library for analytics and data visualization

### State Management & API
- **TanStack React Query** - Server state management and caching
- **Wouter** - Lightweight routing library
- **React Hook Form** - Form state management with validation

### Development Tools
- **Vite** - Build tool and development server
- **TypeScript** - Type system and compiler
- **ESBuild** - Fast JavaScript bundler for production builds
- **Replit plugins** - Cloud development environment integration

### Utilities
- **date-fns** - Date manipulation and formatting
- **clsx & tailwind-merge** - Conditional CSS class management
- **Zod** - Schema validation library
- **nanoid** - Unique ID generation

The application is designed to be deployed on cloud platforms with environment-based configuration for database connections and other external services.