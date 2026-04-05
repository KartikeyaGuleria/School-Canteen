# 🏫 School Canteen — Digital Ordering System

A prototype frontend for a school canteen ordering system built with **Next.js 14**, **TypeScript**, and **TailwindCSS**. Students can view snacks, place orders, and track spending history — all backed by in-memory mock data with localStorage persistence.

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js ≥ 18.x
- npm or yarn

### Install & Run

```bash
# Clone the repo
git clone https://github.com/KartikeyaGuleria/School-Canteen.git
cd School-Canteen

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
school-canteen/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout with nav + providers
│   ├── page.tsx                  # Redirect to /snacks
│   ├── snacks/
│   │   └── page.tsx              # Snacks listing page
│   ├── students/
│   │   ├── page.tsx              # Students list page
│   │   ├── new/
│   │   │   └── page.tsx          # Create student form page
│   │   └── [id]/
│   │       └── page.tsx          # Student detail + order history
│   └── globals.css
│
├── components/                   # Reusable UI components
│   ├── SnackCard.tsx             # Snack display card with Order button
│   ├── StudentListItem.tsx       # Student row with name, code, spent
│   ├── OrderForm.tsx             # Form: select student + quantity
│   ├── OrderModal.tsx            # Modal wrapper around OrderForm
│   ├── CreateStudentForm.tsx     # Controlled form with validation
│   ├── OrderHistoryItem.tsx      # Single order row in history table
│   ├── Navbar.tsx                # Top navigation bar
│   ├── LoadingSpinner.tsx        # Generic loading state
│   └── ErrorMessage.tsx          # Inline error display
│
├── store/                        # Zustand global state
│   ├── snackStore.ts             # Snack list + loading state
│   ├── studentStore.ts           # Students list + selected student
│   ├── orderStore.ts             # Orders + localStorage sync
│   └── uiStore.ts                # Modal state + toast messages
│
├── lib/
│   ├── api.ts                    # Mock API functions (async, with delay)
│   ├── mockData.ts               # Seed data for snacks + students
│   └── utils.ts                  # Referral code generator, formatters
│
├── types/
│   └── index.ts                  # Snack, Student, Order, FormValues types
│
├── hooks/
│   ├── useSnacks.ts              # Fetch + cache snacks
│   └── useStudents.ts            # Fetch + cache students
│
└── PROMPTS_USED.md
```

---

## 📦 Libraries Used

| Library               | Purpose                                         |
| --------------------- | ----------------------------------------------- |
| `next` 14             | App Router, SSR/CSR, file-based routing         |
| `typescript`          | Static typing throughout                        |
| `tailwindcss`         | Utility-first responsive styling                |
| `zustand`             | Lightweight global state management             |
| `react-hook-form`     | Form handling and validation                    |
| `zod`                 | Schema validation (paired with react-hook-form) |
| `@hookform/resolvers` | Connects Zod schemas to RHF                     |

---

## 🧪 Mock Data Approach

There is **no backend**. All data lives in `lib/mockData.ts` and is managed entirely in memory via Zustand stores. The API layer in `lib/api.ts` simulates real network calls using `Promise` with a short artificial delay (~300ms) to demonstrate loading states.

### Data Flow

```
mockData.ts  →  lib/api.ts (async mock)  →  Zustand stores  →  React components
```

### Seed Data (`lib/mockData.ts`)

```ts
export const MOCK_SNACKS: Snack[] = [
  { id: "s1", name: "Samosa", price: 15, ordersCount: 42 },
  { id: "s2", name: "Veg Sandwich", price: 30, ordersCount: 31 },
  { id: "s3", name: "Cold Drink", price: 20, ordersCount: 58 },
  { id: "s4", name: "Chocolate Bar", price: 25, ordersCount: 19 },
  { id: "s5", name: "French Fries", price: 40, ordersCount: 27 },
];

export const MOCK_STUDENTS: Student[] = [
  {
    id: "u1",
    name: "Aarav Sharma",
    referralCode: "AAR-7X2K",
    totalSpent: 0,
    orders: [],
  },
  {
    id: "u2",
    name: "Priya Mehta",
    referralCode: "PRI-9Q4M",
    totalSpent: 0,
    orders: [],
  },
  {
    id: "u3",
    name: "Rohan Verma",
    referralCode: "ROH-3L8N",
    totalSpent: 0,
    orders: [],
  },
];
```

### Mock API (`lib/api.ts`)

```ts
const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

export async function getSnacks(): Promise<Snack[]> {
  await delay();
  return snackStore; // in-memory array
}

export async function createStudent(name: string): Promise<Student> {
  await delay();
  const student: Student = {
    id: crypto.randomUUID(),
    name,
    referralCode: generateReferralCode(name),
    totalSpent: 0,
    orders: [],
  };
  studentStore.push(student);
  return student;
}

export async function placeOrder(payload: OrderPayload): Promise<Order> {
  await delay();
  const order: Order = {
    ...payload,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  // updates student totalSpent and appends to their orders[]
  return order;
}
```

### localStorage Persistence

Recent orders are saved to `localStorage` under the key `canteen_orders` via Zustand's `persist` middleware. This survives page refreshes:

```ts
// store/orderStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useOrderStore = create(
  persist(
    (set, get) => ({ orders: [], placeOrder: async (...) => { ... } }),
    { name: 'canteen_orders' }
  )
);
```

---

## 🗂️ TypeScript Types

```ts
// types/index.ts

export interface Snack {
  id: string;
  name: string;
  price: number;
  ordersCount: number;
}

export interface Order {
  id: string;
  snackId: string;
  snackName: string;
  studentId: string;
  quantity: number; // 1–5
  payableAmount: number; // price × quantity
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  referralCode: string;
  totalSpent: number;
  orders: Order[];
}

export interface CreateStudentFormValues {
  name: string; // min 2 chars, required
}

export interface OrderFormValues {
  studentId: string;
  quantity: number; // 1–5
}
```

---

## 🗺️ Pages & Routes

| Route            | Component           | Description                                                   |
| ---------------- | ------------------- | ------------------------------------------------------------- |
| `/snacks`        | `SnacksPage`        | Grid of all snacks. Click "Order" opens `OrderModal`          |
| `/students`      | `StudentsPage`      | List of students with name, referral code, total spent        |
| `/students/new`  | `CreateStudentPage` | Form to add a new student (auto-generates referral code)      |
| `/students/[id]` | `StudentDetailPage` | Student info + order history table + "Place New Order" button |

---

## ✅ Features

- **Snacks listing** — name, price, and total orders count per snack
- **Order modal** — select student and quantity (1–5) with real-time payable amount preview
- **Form validation** — React Hook Form + Zod schemas with inline error messages
- **Student listing** — name, referral code, total amount spent
- **Student detail** — full order history with snack name, quantity, and payable amount
- **Create student** — name validation; referral code auto-generated from initials + random suffix
- **Loading states** — spinner on every async fetch operation
- **Error handling** — inline error messages for failed API calls and form submissions
- **Responsive layout** — mobile-first grid with TailwindCSS breakpoints
- **Persistent orders** — stored in `localStorage` via Zustand `persist` middleware
- **Toast notifications** — success/error feedback after placing orders or creating students

---

## 🧠 State Management Design

Zustand was chosen over Redux for its minimal boilerplate, zero-config setup, and first-class TypeScript support.

```
uiStore        ← modal open/close, toast queue
snackStore     ← snack list, loading flag, error state
studentStore   ← student list, selected student, loading/error
orderStore     ← order list, persisted automatically via localStorage
```

Each store exposes typed actions alongside state. Components never mutate state directly — they call store actions only.

---

## 🎨 UI/UX Decisions

- **TailwindCSS** provides a consistent spacing scale, color palette, and responsive breakpoints with no runtime overhead
- **OrderModal** keeps context — placing an order doesn't navigate away from the snacks page
- **Quantity stepper** (`+` / `−` buttons, range 1–5) is more touch-friendly on mobile than a `<select>`
- **Referral code format**: `[INITIALS]-[4-char alphanumeric]` (e.g. `AAR-7X2K`)
- **Payable amount** is shown in real time as the user adjusts quantity in the order form
- **Error boundaries** at the page level catch unexpected render errors and show a fallback UI

---

## 📝 Notes

- No backend or external API is required — the app is fully self-contained
- Reloading the page preserves recent orders (localStorage); `totalSpent` per student is recalculated from persisted orders on app mount
- `crypto.randomUUID()` is used for ID generation (available in all modern browsers and Node ≥ 15)
- To reset all data, clear `localStorage` key `canteen_orders` in DevTools → Application → Local Storage
