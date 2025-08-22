import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFoundPage from "./pages/not-found";
import HomePage from "./pages/home";
import VietnamDetail from "./pages/vietnam-detail";
import ThailandDetail from "./pages/thailand-detail";
import CambodiaDetail from "./pages/cambodia-detail";
import BaliDetail from "./pages/bali-detail";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/vietnam-discovery-tour" component={VietnamDetail} />
      <Route path="/thailand-tour" component={ThailandDetail} />
      <Route path="/cambodia-tour" component={CambodiaDetail} />
      <Route path="/bali-luxury-tour" component={BaliDetail} />
      <Route component={NotFoundPage} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;