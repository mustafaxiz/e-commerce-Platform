Modern E-Commerce Store

An e-commerce platform built for speed and security. This project features a fully functional authentication system and a dark mode toggle for an enhanced user experience.

Tech Stack

    Frontend: React 19

    Styling: Tailwind CSS 4.0

    Build Tool: Vite

    Database & Auth: Supabase

    Icons: Lucide React & React Icons

    Routing: React Router DOM 7

    AI Tools: AI-Assisted Development

Key Features

    Authentication: Secure Sign Up and Sign In powered by Supabase Auth.

    Protected Routes: User profiles and sensitive areas are restricted to authenticated users.

    Product Catalog: Detailed product display using modals to showcase features and specifications.

    Dark Mode: Built-in theme switcher that persists in local storage.

    Support System: A functional contact form that sends messages directly to the database.

Project Structure

    src/components: Reusable UI elements (Header, Footer, ProductCard).

    src/Context: Authentication context for global state management.

    src/Services: API calls and logic for Supabase interactions.

    src/Supabase.ts: Client configuration for database connection.

Security

This project follows security best practices by:

    Environment Variables: Using .env files to hide API keys from the public repository.

    Database Security: Implementing Row Level Security (RLS) in Supabase to protect user data.

    Route Protection: Securing client-side routes using a ProtectedRoute wrapper.
