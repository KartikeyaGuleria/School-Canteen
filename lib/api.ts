import type { Snack, Student, OrderPayload, Order } from "@/types";
import { snackStore, studentStore } from "./mockData";
import { generateReferralCode } from "./utils";

const delay = () => new Promise(resolve => setTimeout(resolve, 300));

export async function getSnacks(): Promise<Snack[]> {
  await delay();
  return [...snackStore];
}

export async function getStudents(): Promise<Student[]> {
  await delay();
  return [...studentStore];
}

export async function getStudentById(id: string): Promise<Student | undefined> {
  await delay();
  return studentStore.find(s => s.id === id);
}

export async function createStudent(name: string): Promise<Student> {
  await delay();
  const newStudent: Student = {
    id: `u${Date.now()}`,
    name,
    referralCode: generateReferralCode(name),
    totalSpent: 0,
    orders: []
  };
  studentStore.push(newStudent);
  return newStudent;
}

export async function placeOrder(payload: OrderPayload): Promise<Order> {
  await delay();
  
  const order: Order = {
    id: `o${Date.now()}`,
    snackId: payload.snackId,
    snackName: payload.snackName,
    studentId: payload.studentId,
    studentName: payload.studentName,
    quantity: payload.quantity,
    payableAmount: payload.snackPrice * payload.quantity,
    createdAt: new Date().toISOString()
  };

  const student = studentStore.find(s => s.id === payload.studentId);
  if (student) {
    student.orders.push(order);
    student.totalSpent += order.payableAmount;
  }

  const snack = snackStore.find(s => s.id === payload.snackId);
  if (snack) {
    snack.ordersCount += payload.quantity;
  }

  return order;
}
