# Ecoyaan Checkout Flow

A simplified checkout flow built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. The flow guides a user from reviewing their cart through shipping address entry to a simulated payment and order confirmation.

---

## Features

- **Cart Screen** — SSR product listing with quantity controls, subtotal, shipping fee, and grand total
- **Shipping Address Screen** — Form with full validation (email format, 10-digit phone, 6-digit PIN)
- **Payment Screen** — Order confirmation with simulated payment method selection
- **Success Screen** — Animated order confirmation with generated order ID

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | React Context API |
| Icons | Lucide React |
| Data Fetching | Next.js Server Components (SSR) |

---

## Architecture

- **SSR via Server Components** — The cart page (`/cart`) is an async Server Component that fetches mock data server-side before sending HTML to the client.
- **Context API** — `CheckoutContext` holds cart items and shipping address across all steps without any external state library.
- **Mock API** — Data is served from `src/data/mock.json`, imported server-side in the cart page to simulate an API call.
- **Client/Server split** — Server Components handle data fetching; Client Components handle interactivity (quantity updates, form inputs, payment simulation).

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to `/cart` automatically.

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                  # Root layout with shared header
│   ├── page.tsx                    # Redirects to /cart
│   ├── cart/
│   │   ├── page.tsx                # SSR Server Component
│   │   └── CartClientParams.tsx    # Client-side cart UI
│   └── checkout/
│       ├── address/page.tsx        # Shipping address form
│       ├── payment/page.tsx        # Payment confirmation
│       └── success/page.tsx        # Order success screen
├── components/
│   ├── CartItemCard.tsx
│   ├── OrderSummaryPane.tsx
│   └── StepIndicator.tsx
├── context/
│   └── CheckoutContext.tsx
├── data/
│   └── mock.json                   # Mock cart data
└── types/
    └── index.ts
```

---

## Deployment

This is a standard Next.js app — deploy instantly on [Vercel](https://vercel.com/) by importing the repository. No additional configuration needed.
