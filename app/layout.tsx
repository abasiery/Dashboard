import type { ReactNode } from "react";
import { StoreProvider } from "./StoreProvider";

import "./globals.css";
import { AuthGuard } from "@/components/auth-guard";
import { ThemeProvider } from "@/components/theme-provider";
import { type Metadata, type Viewport } from "next";

interface Props {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: Props) {
  return (
    <StoreProvider>
      <html lang="en" suppressHydrationWarning>
        <body>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <AuthGuard>{children}</AuthGuard>
          </ThemeProvider>
        </body>
      </html>
    </StoreProvider>
  );
}

export const metadata: Metadata = {
  title: "Dashboard | React, Next.js, Redux Toolkit",
  description: "Responsive dashboard with auth, data table, and charts",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};
