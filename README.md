# Mini Job Board Application

### Overview

Jobsy is a minimalistic job board application built with Next.js, React, TypeScript, TailwindCSS, and Firebase.
It allows companies to create and manage job postings, while users can browse and explore open positions with a clean and modern interface.

The project follows good development practices such as schema validation with Zod, server-side authentication using Firebase Admin SDK, and separation between client and server logic for scalability and security.

---

### Deploy

The project is deployed on Vercel and available online at:
https://jobsy-psi-six.vercel.app/

- Admin account

|      E-mail     | Password |
|-----------------|----------|
| admin@gmail.com | admin123 |

---

### Tech Stack

| Category               | Technologies                               | Why these choices                                                                                                                                                                                                    |
| ---------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Frontend**           | React · Next.js · TypeScript · TailwindCSS | I used **Next.js** for the mix of SSR and static generation, keeping everything fast and SEO-friendly. **TypeScript** helps catch bugs early, and **TailwindCSS** speeds up styling while keeping a consistent look. |
| **Backend**            | Next.js API Routes                         | Keeping backend and frontend together in the same project makes it easier to manage, test, and deploy. It’s simple but powerful enough for what the app needs.                                                       |
| **Testing**            | Vitest                                     | A fast and modern test runner that works perfectly with TypeScript — great for quick unit and integration tests without heavy setup.                                                                                 |
| **Database**           | Firebase Firestore                         | Real-time, serverless, and super easy to integrate with the rest of Firebase. Perfect for small projects that still need a reliable database.                                                                        |
| **Authentication**     | Firebase Authentication                    | Easy to set up and secure out of the box. It handles sign-up, login, and session cookies without me having to build a custom auth flow.                                                                              |
| **Forms & Validation** | React Hook Form · Zod                      | **React Hook Form** keeps forms simple and performant. **Zod** adds type-safe validation that works on both client and server.                                                                                       |
| **Code Quality**       | ESLint · Prettier                          | Keeps the code clean and consistent, and makes working with TypeScript a lot smoother.                                                                                                                               |

---

### Key Decisions

Before writing any code, I like to start with a small RFC-style document — defining routes, data models, type schemas, folder structure, and the main technologies I’ll use (along with their pros and cons).
That initial planning became the foundation for this project.

It’s not a set of strict rules, but rather a guide that helps me stay organized and make decisions faster while developing.
I genuinely believe that good preparation matters way more than jumping straight into coding without a clear direction.

Having that blueprint early on made it much easier to keep the project modular, consistent, and easier to expand later.

Below is a small part of that document on Notion:

```
### 1. Data Model

### Job
{
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  type: "full_time" | "part_time" | "contract" | "internship";
  salaryMin?: number;
  salaryMax?: number;
  tags: string[];
  description: string;
  status: "active" | "archived";
  ownerId: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

### User

{
  uid: string;
  email: string;
  displayName: string;
  role: "user" | "admin";
  createdAt: Timestamp;
}

### 2. API Contract

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/login` | Authenticate user and set httpOnly cookie |
| `POST` | `/api/auth/logout` | Clear auth cookie |
| `POST` | `/api/auth/register` | Sign up user |
| `GET` | `/api/auth/me` | Check user auth |
| `GET` | `/api/jobs` | List jobs (supports filters and pagination) |
| `POST` | `/api/jobs` | Create new job (admin-only) |
| `GET` | `/api/jobs/:id` | Get job details |
| `DELETE` | `/api/jobs/:id` | Delete job (admin-only) |

### 3. App Structure

src/
├─ app/
│  ├─ page.tsx                     # Landing Page
│  ├─ jobs/[id]/page.tsx           # Job Detail
│  ├─ login/page.tsx               # Login
│  ├─ admin/
│  │  ├─ page.tsx                  # Dashboard
│  │  ├─ new/page.tsx              # Create Job
│  │  └─ jobs/[id]/edit/page.tsx   # Edit Job
│  └─ api/
│     ├─ auth/
│     │  ├─ login/route.ts
│     │  └─ logout/route.ts
│     └─ jobs/
│        ├─ route.ts               # GET(list), POST(create)
│        └─ [id]/route.ts          # GET, PATCH, DELETE
├─ features/                       # Functional domains
│  ├─ jobs/                        # Jobs logic, types, API
│  └─ auth/                        # Auth logic
├─ server/                         # Server-side utils
│  ├─ firebase/                    # Firebase Admin + Web SDK
│  ├─ services/                    # Business logic
│  └─ http/                        # Error handling
├─ lib/                            # Utilities
├─ tests/                          # Vitest suites
└─ public/

### 4. Security & Roles

- **Authentication**: Firebase Auth (email/password).
- **Authorization**: Server-side check via Firebase Admin SDK using **custom claims** (`role=admin`).
- **Session**: httpOnly cookie (`__session`) storing ID Token.
- **Client**: Only reads role for UI behavior (not security enforcement).

### 5. Testing

- **UI Tests** – Components render & user flows (Vitest + React Testing Library).
- **API Tests** – Route handler tests via `next-test-api-route-handler`.
- **Utils Tests** – Validation and guards.

### 6. CI/CD & Quality

- **Linting/Formatting**: ESLint + Prettier.
- **Pre-commit Hooks**: Husky + lint-staged.
- **Commit Style**: Conventional Commits + Commitlint.
- **GitHub Actions**: Run lint, typecheck, and test on PRs.
- **Dependabot**: Weekly dependency updates.

### 7. Roadmap

1. Project initialization (tooling, CI/CD)
2. Base layout + Tailwind setup
3. Firebase configuration and environment setup
4. Job schemas (Zod)
5. `/api/jobs` routes (list/create)
6. Landing page with filters & pagination
7. Job detail page
8. Authentication flow
9. Admin dashboard (CRUD)
10. Testing & documentation
```

As you can probably tell, not everything from the initial RFC was followed to the letter.
For example, I decided not to include Husky, Commitlint, or GitHub Actions — they’re great tools for enforcing code standards and CI/CD automation, but they would add unnecessary complexity to a project that doesn’t really need that level of setup.

The RFC was still crucial, though.
It helped me structure the project clearly from the start, make better architectural decisions, and stay consistent during development.

---

### Known Limitations

This project was built as a prototype, focused on structure and core functionality rather than production-level polish.
Still, there are a few points I’d improve in future iterations:

- **TailwindCSS trade-off** — Using Tailwind helped me build faster, but it also made the code a bit harder to read. In a real project, I’d focus more on keeping styles organized and consistent.

- **Lack of code comments** — I skipped most comments to save time, which hurt readability and maintainability. Combined with Tailwind utility classes, it made some parts harder to follow later.

- **No pagination for jobs** — For simplicity, the GET route returns all jobs at once. Firestore supports pagination natively, so it’s something I’d definitely add in a real environment.

- **Branch and PR management** — I started organizing branches and pull requests but couldn’t maintain the workflow as planned. It’s something I want to improve, especially when working collaboratively.

- **Variable naming** — Some variable names could be clearer. I intentionally didn’t spend too much time refining them, but I recognize this makes maintenance harder in the long run.

- **Error handling** — There’s basic validation, but I didn’t spend enough time covering all possible edge cases, which could lead to unexpected errors in production.

- **Limited testing** — I wrote a few route tests, but broader coverage would increase confidence and prevent regressions.

- **Project structure** — I got a bit lost with folders and organization along the way, and it ended up less structured than I’d like. I prefer well-defined layers and clear separation of responsibilities, which make maintenance and scalability much easier.

Overall, these were conscious trade-offs to prioritize delivery and architecture.
Each one helped me identify specific areas to improve — especially documentation, testing, and overall code clarity.

---

### Future Improvements

If I had more time to continue developing this project, there are several areas I’d like to improve or expand:

- **Job applications** — Add a proper “apply” flow or integrate with an external platform to make job listings actionable.

- **Job editing & logs** — Allow admins to edit existing jobs, with update timestamps and change logs for auditability.

- **Backend logging** — Implement structured logs for better debugging and transparency.

- **Filters & search** — Move filters from the client to server-side routes and create database indexes for real queries and better scalability.

- **Testing** — Increase unit test coverage and add integration tests to ensure reliability across all routes and components.

- **CI/CD pipeline** — Set up GitHub Actions for continuous integration and automated testing before deployment.

- **Responsive design** — The layout works well on most devices, but I’d like to refine spacing and typography for smaller screens.

- **Visual design** — The UI could definitely be improved with more consistent styling, animations, and a more polished visual hierarchy.

- **Security** — Add rate limiting to sensitive routes, enforce stricter cookie policies, enable session revocation, and improve input sanitization.

- **Error handling & types** — Improve typing across async calls and create more detailed error responses for better debugging and stability.

These improvements would bring the project closer to a production-grade application, focusing on robustness, maintainability, and overall developer experience.

### How to Run

1. Clone the repository

```
git clone https://github.com/leofumagali/jobsy.git
cd jobsy
```

2. Install dependencies

```
npm install
```

3. Configure environment variables

```
# Firebase Web SDK (client)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Firebase Admin SDK (server)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

# Cookie
SESSION_COOKIE_MAX_DAYS=

# Base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

4. Run the development server

```
npm run dev
```
