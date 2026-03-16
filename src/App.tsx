import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import SaalverlegungErstellenPage from "./pages/SaalverlegungErstellenPage";
import SaalverlegungDetailPage from "./pages/SaalverlegungDetailPage";
import ProfilPage from "./pages/ProfilPage";
import MeineEintraegePage from "./pages/MeineEintraegePage";
import ImpressumPage from "./pages/ImpressumPage";
import DatenschutzPage from "./pages/DatenschutzPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/neu"
            element={
              <ProtectedRoute>
                <SaalverlegungErstellenPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/verlegung/:id"
            element={
              <ProtectedRoute>
                <SaalverlegungDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bearbeiten/:id"
            element={
              <ProtectedRoute>
                <SaalverlegungErstellenPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/meine-eintraege"
            element={
              <ProtectedRoute>
                <MeineEintraegePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profil/:id"
            element={
              <ProtectedRoute>
                <ProfilPage />
              </ProtectedRoute>
            }
          />
          <Route path="/impressum" element={<ImpressumPage />} />
          <Route path="/datenschutz" element={<DatenschutzPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
