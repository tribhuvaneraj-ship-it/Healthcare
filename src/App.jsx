import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/page";
import DashboardPage from "./components/dashboard/page";
import ProfilePage from "./profile/page";
import AboutPage from "./about/page";
import ContactPage from "./contact/page";
import HealthPage from "./health/page";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/health" element={<HealthPage />} />
          </Routes>
        </main>
        <footer className="text-center py-6 text-sm text-slate-500 border-t border-white/5">
          Health Care App &copy; 2026
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
