import { BrowserRouter, Route, Routes } from "react-router";
import { Providers } from "@/app/providers";
import { DashboardPage } from "@/app/routes/dashboard";

export function App() {
  return (
    <Providers>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="*" element={<DashboardPage />} />
        </Routes>
      </BrowserRouter>
    </Providers>
  );
}
