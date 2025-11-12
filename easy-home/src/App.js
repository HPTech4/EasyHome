import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from "./components/Navbar";
import Footer from "./components/Footers";


//  Lazy-load pages for performance
const Home = lazy(() => import("./Pages/home"));
const Listing = lazy(() => import("./Pages/listing"));
const Details = lazy(() => import("./Pages/details"));
const Login = lazy(() => import("./Pages/login"));
const Register = lazy(() => import("./Pages/register"));
const TenantDashboard = lazy(() => import("./Pages/tenantDashboard"));
const LandlordDashboard = lazy(() => import("./Pages/landlordDashboard"));


function ProtectedRoute({ children, requiredRole }) {
  const raw = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  if (!raw && !token) return <Navigate to="/login" replace />;

  if (requiredRole && raw) {
    try {
      const user = JSON.parse(raw);
      if (user.role !== requiredRole) return <Navigate to="/" replace />;
    } catch (e) {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
}

function App() {
  return (
    <div className="appWrapper">
      <Router>
        <Navbar />

        {/* Suspense for lazy-loaded routes */}
        <Suspense fallback={<div style={{ padding: 40, textAlign: "center" }}>Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listing" element={<Listing />} />
            <Route path="/details/:id" element={<Details />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/tenant" element={<ProtectedRoute requiredRole="tenant"><TenantDashboard /></ProtectedRoute>} />
            <Route path="/landlord" element={<ProtectedRoute requiredRole="landlord"><LandlordDashboard /></ProtectedRoute>} />
          </Routes>
        </Suspense>

          <Footer />
        {/* Toast container for global notifications */}
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
      </Router>
    </div>
  );
}

export default App;
