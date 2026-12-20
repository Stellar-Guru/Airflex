"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "../context/AuthContext";
import ThemeProvider from "../context/ThemeProvider";
import { ToastProvider } from "../../components/ToastProvider";

/**
 * Composes app-wide client providers.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>{children}</ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}