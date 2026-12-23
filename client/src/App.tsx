import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Bio from "./pages/Bio";
import Consulting from "./pages/Consulting";
import Publications from "./pages/Publications";
import Projects from "./pages/Projects";
import Journalism from "./pages/Journalism";
import Awards from "./pages/Awards";
import Impact from "./pages/Impact";
import MediaCoverage from "./pages/MediaCoverage";
import Contact from "./pages/Contact";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/bio" component={Bio} />
      <Route path="/consulting" component={Consulting} />
      <Route path="/projects" component={Projects} />
      <Route path="/publications" component={Publications} />
      <Route path="/research" component={Publications} />
      <Route path="/journalism" component={Journalism} />
      <Route path="/awards" component={Awards} />
      <Route path="/impact" component={Impact} />
      <Route path="/media-coverage" component={MediaCoverage} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Layout>
        <Router />
      </Layout>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;