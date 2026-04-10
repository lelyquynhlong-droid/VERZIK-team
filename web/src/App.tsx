"use client";
import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate,
  useParams,
  useLocation,
} from "react-router-dom";

import {
  CustomSidebarProvider,
  SidebarInset,
} from "@/components/layout/custom-sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";

const Dashboard = React.lazy(() => import("@/pages/dashboard.tsx"));
const Setting = React.lazy(() => import("@/pages/setting.tsx"));
const DataLibrary = React.lazy(() => import("@/pages/data-library.tsx"));
const Monitoring = React.lazy(() => import("@/pages/monitoring.tsx"));
const Analytics = React.lazy(() => import("@/pages/analytics.tsx"));
const Models = React.lazy(() => import("@/pages/models.tsx"));
const Team = React.lazy(() => import("@/pages/team.tsx"));
const Reports = React.lazy(() => import("@/pages/reports"));
const Help = React.lazy(() => import("@/pages/help.tsx"));
const Documentation = React.lazy(() => import("@/pages/documentation.tsx"));
const Search = React.lazy(() => import("@/pages/search.tsx"));
const Login = React.lazy(() => import("@/pages/login.tsx"));

import { SiteHeader } from "@/components/layout/site-header";
import { SocketProvider } from "@/contexts/SocketContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ScrollToTop } from "@/components/custom/scroll-to-top";
import { Toaster } from "@/components/ui/sonner";
import { LoadingProvider } from "@/contexts/LoadingContext";
import { TopProgressBar } from "@/components/custom/top-progress-bar";
import { PageLoadingOverlay } from "@/components/custom/page-loading-overlay";

const RouteScrollReset = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    const container = document.getElementById("main-scroll-container");
    if (container) container.scrollTop = 0;
  }, [pathname]);

  return null;
};

/**
 * 🚀 FIX 1: KHÔNG redirect khi chưa loading xong
 */
const ViewerGuardedLayout = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

/**
 * 🚀 FIX 2: Prefix guard đơn giản hóa (tránh loop)
 */
const PrefixGuardedLayout = () => {
  const { prefix } = useParams<{ prefix: string }>();
  const location = useLocation();

  const { isLoading } = useAuth();

  if (isLoading) return null;

  return <Outlet />;
};

const RootLayout = () => (
  <ThemeProvider>
    <AuthProvider>
      <TopProgressBar />
      <LoadingProvider>
        <SocketProvider>
          <CustomSidebarProvider>
            <AppSidebar />
            <SidebarInset>
              <RouteScrollReset />
              <SiteHeader />

              <main className="relative flex flex-1 flex-col">
                <PageLoadingOverlay />

                <React.Suspense
"use client";
import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate,
  useLocation,
  useParams,
} from "react-router-dom";

import {
  CustomSidebarProvider,
  SidebarInset,
} from "@/components/layout/custom-sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";

import { SiteHeader } from "@/components/layout/site-header";
import { SocketProvider } from "@/contexts/SocketContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ScrollToTop } from "@/components/custom/scroll-to-top";
import { Toaster } from "@/components/ui/sonner";
import { LoadingProvider } from "@/contexts/LoadingContext";
import { TopProgressBar } from "@/components/custom/top-progress-bar";
import { PageLoadingOverlay } from "@/components/custom/page-loading-overlay";

// Pages
const Dashboard = React.lazy(() => import("@/pages/dashboard.tsx"));
const Setting = React.lazy(() => import("@/pages/setting.tsx"));
const DataLibrary = React.lazy(() => import("@/pages/data-library.tsx"));
const Monitoring = React.lazy(() => import("@/pages/monitoring.tsx"));
const Analytics = React.lazy(() => import("@/pages/analytics.tsx"));
const Models = React.lazy(() => import("@/pages/models.tsx"));
const Team = React.lazy(() => import("@/pages/team.tsx"));
const Reports = React.lazy(() => import("@/pages/reports"));
const Help = React.lazy(() => import("@/pages/help.tsx"));
const Documentation = React.lazy(() => import("@/pages/documentation.tsx"));
const Search = React.lazy(() => import("@/pages/search.tsx"));
const Login = React.lazy(() => import("@/pages/login.tsx"));

/**
 * 🚀 Scroll reset
 */
const RouteScrollReset = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    const container = document.getElementById("main-scroll-container");
    if (container) container.scrollTop = 0;
  }, [pathname]);

  return null;
};

/**
 * 🚀 GUARD VIEWER - FIX RACE CONDITION
 */
const ViewerGuardedLayout = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // 🔥 FIX QUAN TRỌNG NHẤT
  if (isLoading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

/**
 * 🚀 PREFIX GUARD (giữ đơn giản, tránh bug loop)
 */
const PrefixGuardedLayout = () => {
  const { isLoading } = useAuth();

  if (isLoading) return null;

  return <Outlet />;
};

/**
 * 🚀 ROOT LAYOUT - ONLY ONE PROVIDER TREE
 */
const RootLayout = () => (
  <ThemeProvider>
    <AuthProvider>
      <TopProgressBar />
      <LoadingProvider>
        <SocketProvider>
          <CustomSidebarProvider>
            <AppSidebar />
            <SidebarInset>
              <RouteScrollReset />
              <SiteHeader />

              <main className="relative flex flex-1 flex-col">
                <PageLoadingOverlay />

                <React.Suspense
                  fallback={
                    <div className="flex flex-1 items-center justify-center">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
                    </div>
                  }
                >
                  <Outlet />
                </React.Suspense>
              </main>
            </SidebarInset>
          </CustomSidebarProvider>

          <ScrollToTop />
        </SocketProvider>
      </LoadingProvider>
    </AuthProvider>

    <Toaster richColors position="top-right" />
  </ThemeProvider>
);

/**
 * 🚀 ROUTER
 */
const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <React.Suspense fallback={null}>
        <Login />
      </React.Suspense>
    ),
  },
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        element: <ViewerGuardedLayout />,
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },

          { path: "dashboard", element: <Dashboard /> },
          { path: "monitoring", element: <Monitoring /> },
          { path: "analytics", element: <Analytics /> },
          { path: "models", element: <Models /> },
          { path: "team", element: <Team /> },
          { path: "data-library", element: <DataLibrary /> },
          { path: "reports", element: <Reports /> },
          { path: "settings", element: <Setting /> },
          { path: "help", element: <Help /> },
          { path: "documentation", element: <Documentation /> },
          { path: "search", element: <Search /> },
        ],
      },

      {
        path: ":prefix",
        element: <PrefixGuardedLayout />,
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },

          { path: "dashboard", element: <Dashboard /> },
          { path: "monitoring", element: <Monitoring /> },
          { path: "analytics", element: <Analytics /> },
          { path: "models", element: <Models /> },
          { path: "team", element: <Team /> },
          { path: "data-library", element: <DataLibrary /> },
          { path: "reports", element: <Reports /> },
          { path: "settings", element: <Setting /> },
          { path: "help", element: <Help /> },
          { path: "documentation", element: <Documentation /> },
          { path: "search", element: <Search /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}