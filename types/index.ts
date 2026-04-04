export interface Snack {
  id: string;
  name: string;
  price: number;        // in ₹ (rupees)
  ordersCount: number;
}

export interface Order {
  id: string;
  snackId: string;
  snackName: string;
  studentId: string;
  studentName: string;
  quantity: number;       // 1–5
  payableAmount: number;  // price × quantity
  createdAt: string;      // ISO date string
}

export interface Student {
  id: string;
  name: string;
  referralCode: string;   // format: "AAR-7X2K"
  totalSpent: number;
  orders: Order[];
}

export interface OrderPayload {
  snackId: string;
  snackName: string;
  snackPrice: number;
  studentId: string;
  studentName: string;
  quantity: number;
}

export interface CreateStudentFormValues {
  name: string;
}

export interface OrderFormValues {
  studentId: string;
  quantity: number;
}
