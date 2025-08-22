# Overview

This is a full-stack web application built with React on the frontend and Express.js on the backend. The application appears to be a travel quote request form that allows users to input their travel preferences and generate WhatsApp messages for travel agencies. The project uses modern web technologies including TypeScript, Tailwind CSS, and shadcn/ui components for the frontend, with Drizzle ORM for database operations and PostgreSQL as the database.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Build Tool**: Vite for development and production builds
- **UI Components**: Comprehensive shadcn/ui component system with Radix UI primitives

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development**: tsx for TypeScript execution in development
- **Production**: esbuild for bundling server code
- **Architecture Pattern**: RESTful API design with route prefixing (/api)
- **Error Handling**: Centralized error handling middleware
- **Request Logging**: Custom middleware for API request logging

## Data Storage Solutions
- **Database**: PostgreSQL (configured for production)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **Development Storage**: In-memory storage implementation for development
- **Schema Management**: Drizzle migrations with schema definitions in shared directory
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL storage
- **User Schema**: Basic user model with username/password authentication
- **Storage Interface**: Abstracted storage layer supporting both in-memory and database implementations

## External Dependencies
- **Database**: Neon PostgreSQL for serverless database hosting
- **WhatsApp Integration**: Client-side WhatsApp URL generation for quote requests
- **Fonts**: Google Fonts integration (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Icons**: Lucide React for consistent iconography
- **Development**: Enhanced development environment with error overlay and debugging tools

## Project Structure
- **Monorepo Layout**: Shared schema and types between client and server
- **Client Directory**: React application with organized component structure
- **Server Directory**: Express API with modular route organization
- **Shared Directory**: Common TypeScript definitions and database schemas
- **Component Organization**: shadcn/ui components with consistent styling and accessibility