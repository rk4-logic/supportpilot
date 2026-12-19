import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom"; // Use "react-router" if on v7
import DashboardLayout from "./components/layout/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import TicketsPage from "./pages/TicketsPage";
import {
  CustomersPage,
  KnowledgeBasePage,
  AnalyticsPage,
} from "./pages/OtherPages";
import NotFoundPage from "./pages/NotFoundPage";

const router = createBrowserRouter([
  {
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "tickets", element: <TicketsPage /> },
      { path: "customers", element: <CustomersPage /> },
      { path: "knowledge-base", element: <KnowledgeBasePage /> },
      { path: "analytics", element: <AnalyticsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
