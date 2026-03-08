"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import { rehydrateAuth, selectIsAuthenticated } from "@/lib/features/authSlice";
import type { AppDispatch } from "@/lib/store";

const LOGIN_PATH = "/login";

import { DashboardShell } from "@/components/dashboard-shell";

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const dispatch = useDispatch<AppDispatch>();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    dispatch(rehydrateAuth());
  }, [dispatch]);

  useEffect(() => {
    if (pathname === LOGIN_PATH) {
      if (isAuthenticated) router.replace("/");
      return;
    }
    if (!isAuthenticated) {
      router.replace(LOGIN_PATH);
    }
  }, [isAuthenticated, pathname, router]);

  if (pathname === LOGIN_PATH) {
    return <>{children}</>;
  }
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Redirecting to login...</p>
      </div>
    );
  }
  return <DashboardShell>{children}</DashboardShell>;
}
