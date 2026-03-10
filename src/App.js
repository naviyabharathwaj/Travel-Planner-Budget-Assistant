import React, { useEffect } from 'react'; 
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './pages/HomeStyle.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import LearnMore from './pages/LearnMore';
import Signup from './pages/signup'; 
import Login from './pages/login';

import Planner from './pages/Planner';
import TripCreated from './pages/TripCreated';
import Itinerary from './pages/Itinerary';

import Budget from './pages/Budget';

import Dashboard from './pages/Dashboard';

import AdminPanel from './pages/AdminPanel';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/learn-more" element={<LearnMore />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/trip-created" element={<TripCreated />} />
            <Route path="/itinerary" element={<Itinerary />} />
            <Route path="/budget" element={<Budget />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;