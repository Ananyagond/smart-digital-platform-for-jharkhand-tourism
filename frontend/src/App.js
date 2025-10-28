import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';  // Your context

// Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Pages
import Home from './pages/Home/Home';
import Destinations from './pages/Destinations/Destinations';
import DestinationDetail from './pages/DestinationDetail/DestinationDetail';
import Booking from './pages/Booking/Booking';
import CulturalHub from './pages/CulturalHub/CulturalHub';
import Profile from './pages/Profile/Profile';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

// Styles
import './App.css';

function App() {
  return (
    <Router>  {/* Router wraps everything */}
      <AuthProvider>  {/* AuthProvider now inside Router */}
        <div className="App">
          <style>{`
            .logout-link { /* For top-level logout */
              color: #dc3545 !important; /* Red for visibility */
              font-weight: bold;
            }
            .loading-navbar { /* During auth load */
              text-align: center;
              padding: 20px;
              background: #f8f9fa;
            }
          `}</style>

          <Navbar />
          <main className="main-content">
            <Routes>  {/* v6: Routes instead of Switch */}
              <Route path="/" element={<Home />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:id" element={<DestinationDetail />} />
              <Route path="/booking/:id" element={<Booking />} />
              <Route path="/cultural-hub" element={<CulturalHub />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;