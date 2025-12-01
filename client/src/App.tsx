import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Deposit from "./pages/Deposit";
import Payment from "./pages/Payment";
import Setup from "./pages/Setup";
import CasinoSimulator from "./pages/CasinoSimulator";
import LandingPage from "./pages/LandingPage";

function Router() {
  return (
    <Switch>
      {/* Public Platform Routes */}
      <Route path="/" component={LandingPage} />
      
      {/* Widget Routes (Iframe Mode) */}
      <Route path="/widget/setup" component={Setup} />
      <Route path="/widget/deposit" component={Deposit} />
      <Route path="/widget/payment" component={Payment} />
      
      {/* Partner Simulator (Dev Only) */}
      <Route path="/simulator" component={CasinoSimulator} />
      
      {/* Fallback */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
