import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Welcome from "./pages/Welcome";
import CreateWallet from "./pages/CreateWallet";
import Deposit from "./pages/Deposit";
import Payment from "./pages/Payment";
import CasinoSimulator from "./pages/CasinoSimulator";

function Router() {
  return (
    <Switch>
      <Route path="/" component={CasinoSimulator} />
      <Route path="/welcome" component={Welcome} />
      <Route path="/create-wallet" component={CreateWallet} />
      <Route path="/deposit" component={Deposit} />
      <Route path="/payment" component={Payment} />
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
