import type { Snack, Student } from "@/types";

export const snackStore: Snack[] = [
  { id: "s1", name: "Samosa",        price: 15, ordersCount: 42 },
  { id: "s2", name: "Veg Sandwich",  price: 30, ordersCount: 31 },
  { id: "s3", name: "Cold Drink",    price: 20, ordersCount: 58 },
  { id: "s4", name: "Chocolate Bar", price: 25, ordersCount: 19 },
  { id: "s5", name: "French Fries",  price: 40, ordersCount: 27 },
  { id: "s6", name: "Mango Juice",   price: 25, ordersCount: 34 },
];

export const studentStore: Student[] = [
  { id: "u1", name: "Aarav Sharma",  referralCode: "AAR-7X2K", totalSpent: 0, orders: [] },
  { id: "u2", name: "Priya Mehta",   referralCode: "PRI-9Q4M", totalSpent: 0, orders: [] },
  { id: "u3", name: "Rohan Verma",   referralCode: "ROH-3L8N", totalSpent: 0, orders: [] },
];
