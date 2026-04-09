import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import CreatePass from "./pages/CreatePass";
import ActivePasses from "./pages/ActivePasses";
import PassHistory from "./pages/PassHistory";
import PassDetails from "./pages/PassDetails";
import SecurityCheckpoint from "./pages/SecurityCheckpoint";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "create-pass", Component: CreatePass },
      { path: "active-passes", Component: ActivePasses },
      { path: "history", Component: PassHistory },
      { path: "pass/:id", Component: PassDetails },
      { path: "checkpoint", Component: SecurityCheckpoint },
      { path: "settings", Component: Settings },
      { path: "*", Component: NotFound },
    ],
  },
]);
