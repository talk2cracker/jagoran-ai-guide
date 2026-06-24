import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Toaster } from './components/ui/sonner';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import { Spinner } from './components/ui/spinner';

const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const AIAssistant = lazy(() => import('./pages/AIAssistant'));
const Offices = lazy(() => import('./pages/Offices'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Admin = lazy(() => import('./pages/Admin'));
const Auth = lazy(() => import('./pages/Auth'));

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
          <Header />
          <main className="flex-grow">
            <Suspense fallback={<div className="flex items-center justify-center h-screen"><Spinner /></div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/ai-assistant" element={<AIAssistant />} />
                <Route path="/offices" element={<Offices />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/login" element={<Auth mode="login" />} />
                <Route path="/register" element={<Auth mode="register" />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
        <Toaster />
      </Router>
    </LanguageProvider>
  );
}

export default App;
