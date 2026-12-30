import type { Root } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router";
import AdminDashboard from "./app/pages/AdminDashboard";
import AuthPage from "./app/pages/AuthPage";
import "./styles/index.css";

/** The earlier /login and /admin pages, kept apart so portfolio visitors never download them. */
export const mount = (root: Root, basename: string) => {
  document.getElementById("boot")?.remove();
  root.render(
    <QueryClientProvider client={new QueryClient()}>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route path="/login" element={<AuthPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>,
  );
};
