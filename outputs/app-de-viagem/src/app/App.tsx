import { Navigate, Route, Routes } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { DetailPage } from "./routes/DetailPage";
import { HomePage } from "./routes/HomePage";
import { OnboardingPage } from "./routes/OnboardingPage";
import { SavedPlacesPage } from "./routes/SavedPlacesPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="places/:placeId" element={<DetailPage />} />
          <Route path="saved" element={<SavedPlacesPage />} />
          <Route path="onboarding" element={<OnboardingPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

