# MessageApp

MessageApp is a responsive social messaging frontend built with React and Vite. It includes a polished landing page, sign-in and sign-up experience, conversation interface, contact browsing, and social profile views.

## Features

- Animated welcome screen with GSAP transitions
- Sign-in and sign-up interface
- Responsive chat layout for desktop and mobile
- Contact and conversation selection
- Local message composer with send-action feedback
- Current-user profile with posts and contacts
- Selected-user profile with post and liked-post tabs
- Responsive Tailwind CSS styling
- Iosevka Charon font integration
- React Router-based navigation

## Tech Stack

| Category | Technology |
| --- | --- |
| UI | React 19 |
| Routing | React Router 7 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4 |
| Animation | GSAP 3 |
| Icons | React Icons |
| Font | Iosevka Charon |
| Linting | ESLint 9 |

## Application Routes

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | FrontPage | Landing experience and primary call to action |
| `/signup` | SignUp | Sign-in and sign-up forms |
| `/homepage` | HomePage | Contacts and chat interface |
| `/profilepage` | ProfilePage | Current-user profile |
| `/userprofile` | UserProfilePage | Selected contact profile |

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer

### Installation

From the frontend directory:

```bash
cd MessageApp/Frontend
npm install
```

### Run locally

```bash
npm run dev
```

Vite will print the local development URL in the terminal, usually:

```text
http://localhost:5173/
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```text
Frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── front img.jpg
│   ├── components/
│   ├── Pages/
│   │   ├── FrontPage.jsx
│   │   ├── SignUp.jsx
│   │   ├── HomePage.jsx
│   │   ├── ProfilePage.jsx
│   │   └── UserProfilePage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## Demo Data and State

This is currently a frontend prototype:

- Sign-in and sign-up submissions navigate to the homepage; they do not authenticate users or create accounts.
- Contacts and posts are sample data held in React components.
- Sent messages are stored only in local component state and disappear when the page refreshes.
- No database, API, WebSocket, real-time service, or persistent storage is connected.

Before using the app in production, connect these flows to a backend and add proper validation, authentication, authorization, and error handling.

## Build

Create an optimized production bundle:

```bash
npm run build
```

The output is written to:

```text
Frontend/dist/
```

Preview it locally:

```bash
npm run preview
```

## Deployment

The Vite configuration sets the application base to `/MessageApp/`:

```js
base: '/MessageApp/'
```

This base path is suitable for deployment under `https://<domain>/MessageApp/`. When deploying to a different subdirectory or the domain root, update `base` in `vite.config.js` and configure the hosting platform to serve `index.html` for React Router paths.

## Development Notes

- Use `BrowserRouter` routes without a trailing `#/` pattern.
- External profile and post images are loaded from Unsplash and require network access.
- The chat view uses a mobile-first contact-to-chat transition controlled by `activeChat`.
- GSAP context cleanup is used on animated pages to prevent animation leaks.

## License

No license has been declared for this project. Add a license file before publishing or distributing the application.