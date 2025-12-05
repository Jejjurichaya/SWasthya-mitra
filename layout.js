import React from 'react';
import { Toaster } from "@/components/ui/sonner";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {children}
      <Toaster position="top-center" />
    </div>
  );
}