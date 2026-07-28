import '@vly-ai/integrations';
import { Toaster } from "@/components/ui/sonner";
import { InstallPWA } from "@/components/InstallPWA";
import { StrictMode, useEffect, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import "./index.css";

// Lazy load route components for better code splitting
const Landing = lazy(() => import("./pages/Landing.tsx"));
const KnowledgeGraph = lazy(() => import("./pages/KnowledgeGraph.tsx"));
const TopicDetail = lazy(() => import("./pages/TopicDetail.tsx"));
const Profile = lazy(() => import("./pages/Profile.tsx"));
const Graph = lazy(() => import("./pages/Graph.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

// Simple loading fallback for route transitions
function RouteLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse text-muted-foreground">Loading...</div>
    </div>
  );
}

function RouteSyncer() {
  const location = useLocation();
  useEffect(() => {
    window.parent.postMessage(
      { type: "iframe-route-change", path: location.pathname },
      "*",
    );
  }, [location.pathname]);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.data?.type === "navigate") {
        if (event.data.direction === "back") window.history.back();
        if (event.data.direction === "forward") window.history.forward();
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return null;
}


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <RouteSyncer />
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/knowledge" element={<KnowledgeGraph />} />
          <Route path="/topic/:id" element={<TopicDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/graph" element={<Graph />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <InstallPWA />
      <Toaster />
    </BrowserRouter>
  </StrictMode>,
);
