import { BrowserRouter, Route, Routes } from "react-router";
import { Providers } from "@/app/providers";
import { DashboardPage } from "@/features/dashboard/dashboard-page";

export function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

  return (
    <Providers>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="*" element={<DashboardPage />} />
        </Routes>
      </BrowserRouter>
    </Providers>
  );
}
