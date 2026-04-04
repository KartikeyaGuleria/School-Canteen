"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname.startsWith(path);
  };

  return (
    <nav className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/snacks" className="flex items-center gap-2 text-xl font-bold">
              <span className="text-2xl">🍽️</span>
              Canteen
            </Link>
          </div>
          
          <div className="flex items-center space-x-4 md:space-x-8">
            <Link 
              href="/snacks" 
              className={`px-3 py-2 rounded-md font-medium transition-colors ${
                isActive("/snacks") 
                  ? "bg-green-700 text-yellow-300 underline underline-offset-4" 
                  : "hover:text-yellow-300"
              }`}
            >
              Snacks
            </Link>
            <Link 
              href="/students" 
              className={`px-3 py-2 rounded-md font-medium transition-colors ${
                isActive("/students") && pathname !== "/students/new"
                  ? "bg-green-700 text-yellow-300 underline underline-offset-4" 
                  : "hover:text-yellow-300"
              }`}
            >
              Students
            </Link>
            <Link 
              href="/students/new" 
              className={`px-3 py-2 rounded-md font-medium transition-colors ${
                pathname === "/students/new"
                  ? "bg-green-700 text-yellow-300 underline underline-offset-4" 
                  : "hover:text-yellow-300"
              }`}
            >
              + New Student
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
