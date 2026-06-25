import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import UsersPage from "./UsersPage";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/users" element={<UsersPage />} />
        <Route path="*" element={<Navigate to="/users?page=1" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);