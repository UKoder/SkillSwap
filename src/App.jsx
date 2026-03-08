import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import BrowsePage from './pages/BrowsePage';
import SkillDetailPage from './pages/SkillDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import HowItWorksPage from './pages/HowItWorksPage';
import AddSkillPage from './pages/AddSkillPage';
import SettingsPage from './pages/SettingsPage';

// Pages that use their own full-screen layout (no navbar/footer)
const AUTH_ROUTES = ['/login', '/register'];

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth pages — standalone layout */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Main app pages with Navbar + Footer */}
        <Route path="/" element={<Layout><LandingPage /></Layout>} />
        <Route path="/browse" element={<Layout><BrowsePage /></Layout>} />
        <Route path="/skill/:id" element={<Layout><SkillDetailPage /></Layout>} />
        <Route path="/profile" element={<Layout><ProfilePage /></Layout>} />
        <Route path="/how-it-works" element={<Layout><HowItWorksPage /></Layout>} />
        <Route path="/add-skill" element={<Layout><AddSkillPage /></Layout>} />
        <Route path="/settings" element={<Layout><SettingsPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
