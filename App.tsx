import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TerminalLayout } from "@/components/TerminalLayout";
import { AuthProvider, useAuth } from "@/lib/auth";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import YearView from "@/pages/YearView";
import MonthView from "@/pages/MonthView";
import DayView from "@/pages/DayView";
import Settings from "@/pages/Settings";
import AuthPage from "@/pages/AuthPage";

function ProtectedRoute({ component: Component, ...rest }: any) {
  const { user } = useAuth();
  if (!user) return <AuthPage />;
  return <Component {...rest} />;
}

function Router() {
  return (
    <TerminalLayout>
      <Switch>
        <Route path="/auth" component={AuthPage} />
        <Route path="/">{(params) => <ProtectedRoute component={Dashboard} {...params} />}</Route>
        <Route path="/year">{(params) => <ProtectedRoute component={YearView} {...params} />}</Route>
        <Route path="/month/:year/:month">{(params) => <ProtectedRoute component={MonthView} {...params} />}</Route>
        <Route path="/day/:year/:month/:day">{(params) => <ProtectedRoute component={DayView} {...params} />}</Route>
        <Route path="/settings">{(params) => <ProtectedRoute component={Settings} {...params} />}</Route>
        <Route component={NotFound} />
      </Switch>
    </TerminalLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Toaster />
        <Router />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
