// Generates "AAR-7X2K" format from student name
export function generateReferralCode(name: string): string {
  const initials = name.trim().split(" ").map(w => w[0].toUpperCase()).join("").slice(0, 3);
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${initials}-${suffix}`;
}

// Formats number to ₹XX.XX
export function formatCurrency(amount: number): string {
  return `₹${amount.toFixed(2)}`;
}

// Formats ISO string to "12 Jun 2025, 3:45 PM"
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}
