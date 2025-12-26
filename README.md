# HireNova Frontend

A Next.js TypeScript application for user signup and OTP verification.

## Features

- User signup with form validation
- OTP verification flow
- Protected dashboard
- Dark theme with purple gradients
- Responsive design

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file (copy from `.env.example`):
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
frontend/
├── app/
│   ├── dashboard/
│   │   └── page.tsx
│   ├── otp/
│   │   └── page.tsx
│   ├── signup/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   └── ui/
│       ├── Button.tsx
│       ├── FormGrid.tsx
│       ├── GoogleButton.tsx
│       ├── Input.tsx
│       ├── PasswordInput.tsx
│       └── ProgressHeader.tsx
├── lib/
│   ├── api.ts
│   └── auth.ts
└── package.json
```

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- React Hook Form
- Zod
- Axios

