import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { AppLayout } from "@/components/layout/AppLayout";
import NotFound from "@/pages/not-found";

// Pages
import Splash from "@/pages/Splash";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Home from "@/pages/Home";
import FindItem from "@/pages/FindItem";
import Scanning from "@/pages/Scanning";
import Result from "@/pages/Result";
import History from "@/pages/History";
import Community from "@/pages/Community";
import Settings from "@/pages/Settings";
import Help from "@/pages/Help";
import Profile from "@/pages/Profile";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function ProtectedRoute({ component: Component }: { component: any }) {
  const { user, isGuest, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="h-full flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;
  }
  
  if (!user && !isGuest) {
    window.location.href = "/login";
    return null;
  }
  
  return <Component />;
}

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Splash} />
        <Route path="/login" component={Login} />
        <Route path="/signup" component={Signup} />
        
        {/* Protected Routes */}
        <Route path="/home" component={() => <ProtectedRoute component={Home} />} />
        <Route path="/find" component={() => <ProtectedRoute component={FindItem} />} />
        <Route path="/scan" component={() => <ProtectedRoute component={Scanning} />} />
        <Route path="/result" component={() => <ProtectedRoute component={Result} />} />
        <Route path="/history" component={() => <ProtectedRoute component={History} />} />
        <Route path="/community" component={() => <ProtectedRoute component={Community} />} />
        <Route path="/settings" component={() => <ProtectedRoute component={Settings} />} />
        <Route path="/help" component={() => <ProtectedRoute component={Help} />} />
        <Route path="/profile" component={() => <ProtectedRoute component={Profile} />} />
        
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <Router />
          </AuthProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
