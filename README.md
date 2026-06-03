# NextGen Learning Dashboard

## Overview

A modern learning dashboard built using Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

## Features

* Server-side data fetching using Next.js Server Components
* Dynamic course data from Supabase
* Bento Grid dashboard layout
* Animated course cards
* Learning activity visualization
* Responsive design for desktop, tablet, and mobile
* Sidebar navigation with Framer Motion layout animations
* Animated progress indicators
* Loading skeletons and error handling

## Tech Stack

* Next.js 15
* TypeScript
* Supabase
* Tailwind CSS
* Framer Motion
* Lucide React

## Architecture

### Server Components

The dashboard page fetches course data directly from Supabase using a Server Component. This keeps data fetching on the server and reduces client-side JavaScript.

### Client Components

Interactive UI components such as the Sidebar, Mobile Navigation, Animated Course Grid, and Course Cards are implemented as Client Components to support Framer Motion animations and user interactions.

### Error Handling

A custom error boundary is implemented using `error.tsx` and loading states are handled through `loading.tsx`.

## Environment Variables

Create a `.env.local` file:

NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=

## Challenges Faced

* Managing Server Component and Client Component separation.
* Implementing staggered Framer Motion animations.
* Building a responsive Bento Grid layout.
* Dynamically rendering icons from database values.

## Run Locally

npm install

npm run dev
