import { BrowserRouter, Routes, Route } from "react-router-dom";

import LanguageSelect from "./pages/LanguageSelect";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Dashboard from "./pages/Dashboard";
import DashboardHome from "./pages/DashboardHome";
import Profile from "./pages/Profile";
import Vitals from "./pages/Vitals";
import Medications from "./pages/Medications";
import Visits from "./pages/Visits";
import Family from "./pages/Family";
import Documents from "./pages/Documents";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LanguageSelect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Dashboard Layout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          {/* Dashboard Home */}
          <Route index element={<DashboardHome />} />

          {/* Dashboard Pages */}
          <Route path="profile" element={<Profile />} />
          <Route path="vitals" element={<Vitals />} />
          <Route path="medications" element={<Medications />} />
          <Route path="visits" element={<Visits />} />
          <Route path="family" element={<Family />} />
          <Route path="documents" element={<Documents />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
