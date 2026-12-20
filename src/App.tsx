import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TerminalConsole } from "./components/TerminalConsole";

const Index    = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));

// The site is a single page; these paths scroll to their section
const SECTIONS = ["about", "experience", "skills", "projects", "contact"];

const queryClient = new QueryClient();

const Loader = () => (
  <div className="flex min-h-screen items-center justify-center bg-bg">
    <div className="flex gap-1.5">
      {[0, 1, 2].map(i => (
        <span key={i} className="h-2 w-2 rounded-full bg-brand" style={{
          animation: 'blink 1s ease-in-out infinite',
          animationDelay: `${i * 0.2}s`,
        }} />
      ))}
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/"         element={<Index />} />
            {SECTIONS.map(id => <Route key={id} path={`/${id}`} element={<Index />} />)}
            <Route path="*"         element={<NotFound />} />
          </Routes>
          <TerminalConsole />
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
