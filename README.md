# MeChat

A real-time messaging application built with Next.js, React, TypeScript, and Socket.IO. MeChat provides a responsive chat experience with authentication, direct and group conversations, real-time messaging, user presence, search, and profile management.


## Live Application

**[Open MeChat](https://me-chat-eta.vercel.app)**

Want to explore the application without creating an account?

Use the **Demo Login** button on the login page to enter the application instantly with a pre-configured demo account.

> **For recruiters and reviewers:** No registration is required. The demo account is provided so you can quickly explore the application's features without going through the sign-up process.

## Project Ecosystem
```text
MeChat
├── Frontend (Next.js)
└── Backend API (Node.js + Express)
```

The frontend communicates with the deployed backend API and Socket.IO server for authentication, data management, and real-time communication.

## Features
* User registration and login
* Demo login for quick access
* Protected authentication routes
* Guest-only authentication routes
* Direct conversations
* Group conversation creation
* Real-time messaging with Socket.IO
* Message history
* Online/offline user presence
* Multiple browser/device connections
* User search
* Conversation search
* Profile editing
* Logout
* Optimistic message updates
* Responsive chat interface for medium and large screens
* Light and dark theme support

## Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* TanStack React Query
* Axios
* Socket.IO Client
* React Hook Form
* Zod
* shadcn/ui
* Lucide React
* date-fns
* Sonner

## Architecture

The frontend uses the Next.js App Router with feature-based component organization.

```text
app/
├── (auth)/
│   ├── login/
│   └── register/
│
└── (chat)/
    └── chat/
        └── [conversationId]/

components/
├── auth/
├── chat/
│   ├── conversation/
│   ├── info/
│   ├── message/
│   ├── new-conversation/
│   ├── profile/
│   └── sidebar/
├── forms/
├── shared/
└── ui/

hooks/
├── auth/
├── conversations/
├── messages/
├── profile/
├── socket/
└── users/

lib/
├── api/
├── cache/
├── chat/
├── conversations/
├── messages/
├── query/
└── socket.ts

services/
├── auth.service.ts
├── conversation.service.ts
├── message.service.ts
└── user.service.ts

schemas/
store/
types/
```

The application separates UI components, data-fetching hooks, API services, client-side utilities, state management, validation schemas, and shared types.

## Client-Side Architecture
### Next.js App Router

The application uses route groups to separate authentication and chat experiences:

* (auth) contains login and registration.
* (chat) contains the main messaging workspace.
* Dynamic conversation routes handle individual conversations.

### Component Architecture

Chat functionality is divided into reusable components for:

* Conversations and conversation lists
* Messages and message groups
* Message input and message status
* Direct and group conversation creation
* Conversation information
* User profiles
* Search
* Sidebar navigation
* Authentication forms

Reusable UI primitives are also maintained separately to keep the application consistent and easier to extend.

## State Management & Data Fetching

TanStack React Query is used for server-state management, caching, and synchronization.

The application organizes query and mutation logic through custom hooks such as:

* Authentication hooks
* Conversation hooks
* Message hooks
* User search hooks
* Profile hooks

Client-side caching is used for conversations, messages, and users.

Optimistic message updates provide a more responsive messaging experience while requests are being processed by the backend.

## Real-Time Communication

Socket.IO Client handles real-time communication between the frontend and backend.

The socket layer is responsible for:

* Establishing authenticated socket connections
* Receiving real-time messages
* Tracking online users
* Handling online/offline presence
* Joining conversation rooms
* Leaving conversation rooms
* Supporting multiple active connections for the same user

The Socket.IO client connects to the same deployed backend service used by the REST API.

## Authentication

Authentication is handled through the backend API using HTTP-only cookies.

The frontend provides:

* Registration
* Login
* Demo login
* Current-user state
* Protected routes
* Guest-only routes
* Logout

Authentication state is managed through dedicated hooks and an authentication store.

API requests include credentials so the browser can send the authentication cookie to the backend.

## Form Validation

Forms use React Hook Form with Zod validation.

Validation schemas are maintained separately from UI components, keeping form validation reusable and easier to maintain.

## Responsive Design

The current interface is designed and tested primarily for medium and large screen sizes.

The chat workspace is structured around:

* Conversation sidebar
* Conversation workspace
* Message area
* Conversation information panel

Mobile-specific layouts are planned as the project continues to evolve.

## Environment Variables

The frontend uses environment variables to configure communication with the deployed backend.

NEXT_PUBLIC_API_URL=<https://mechat-api.onrender.com/api>

NEXT_PUBLIC_SOCKET_URL=<https://mechat-api.onrender.com>


For local development, these can point to the local backend:

NEXT_PUBLIC_API_URL=http://localhost:5000/api

NEXT_PUBLIC_SOCKET_URL=http://localhost:5000

Create a .env.local file in the project root when running the application locally.

## Local Setup

Clone the repository:
```text
git clone <repository-url>
cd mechat
```

Install dependencies:
```text
npm install
```

Create a .env.local file:
```text
NEXT_PUBLIC_API_URL=<http://localhost:5000/api>
NEXT_PUBLIC_SOCKET_URL=<http://localhost:5000>
```

Make sure the MeChat backend is running locally on port 5000.

Run the development server:
```text
npm run dev
```

The frontend will be available at:

<http://localhost:3000>

## Future Improvements

The project is actively being developed. Planned improvements include:

* Message reactions
* Read receipts
* Last-seen timestamps
* Expanded media handling
* Mobile-responsive layouts
* Additional messaging features

## What This Project Demonstrates
* Next.js App Router architecture
* TypeScript and strongly typed application design
* Real-time communication with Socket.IO
* REST API integration with Axios
* Server-state management with TanStack React Query
* Optimistic UI updates
* Authentication and protected routes
* HTTP-only cookie-based authentication
* Form handling and validation
* Feature-based component architecture
* Client-side caching
* Reusable UI component design
* Real-time presence management
* Responsive interface development
* Full-stack frontend/backend integration

## Related Projects
### Backend API

The backend provides the REST API, authentication, database access, and Socket.IO server used by the frontend.

<https://github.com/MrVyde/mechat-api>

## Repository

<https://github.com/MrVyde/mechat>