import React, { useState, useEffect } from 'react';
import Home from './main/Home';
import Login from "./auth/Login";
import Dashboard from "./auth/Dashboard";
import Signup from "./auth/Signup";
import ForgotPassword from "./auth/ForgotPassword";
import ChangePassword from "./auth/ChangePassword";
import Profile from "./auth/Profile";
import AboutUs from "./AboutUs";
import ContactUs from './ContactUs';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Error from './main/Error';
import Navbar from './main/Navbar';
import Loader from './main/Loader';
import CarExplore from './pages/CarExplore';
import BuyCarDetails from './pages/BuyCarDetails';
import Checkout from './pages/Checkout';
import ComingSoon from './ComingSoon';
import BookingConfirmed from './pages/BookingConfirmed';
import './ScrollToTopButton.css';
import { ArrowBigUpDash, Check } from 'lucide-react';
// Import React-Toastify
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS



function App() {
    const [loading, setLoading] = useState(true);
    const [showScrollToTop, setShowScrollToTop] = useState(false); // State for button visibility

    const ConditionalNavbar = () => {
        const location = useLocation();

        // List of routes where Navbar should not be displayed
        const noNavbarRoutes = [
            '/AdminDashboard',
            '/CarManagement',
            '/BookingManagement',
            '/PaymentManagement',
            '/UserManagement',
            '/AdminLogin',
            '/ReportDesign',
            '/login',
            '/Signup',
            '/Error',
        ];

        return !noNavbarRoutes.includes(location.pathname) ? <Navbar /> : null;
    };


    useEffect(() => {
        const initialLoadTimeout = setTimeout(() => {
            setLoading(false);
        }, 2500);

        // Detect scroll to show/hide the button
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            const windowHeight = window.innerHeight;
            setShowScrollToTop(scrollPosition > windowHeight * 0.4); // Show button after 40% scroll
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            clearTimeout(initialLoadTimeout);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Scroll to top function with animation
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            {/* Toast Container */}
            <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} newestOnTop={true} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
            <Router>
                {loading && <Loader />}
                <ConditionalNavbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/Dashboard" element={<Dashboard />} />
                    <Route path="/Signup" element={<Signup />} />
                    <Route path="/ForgotPassword" element={<ForgotPassword />} />
                    <Route path="/ChangePassword" element={<ChangePassword />} />
                    <Route path="/Profile" element={<Profile />} />
                    <Route path="/AboutUs" element={<AboutUs />} />
                    <Route path="/ContactUs" element={<ContactUs />} />
                    <Route path="/CarExplore" element={<CarExplore />} />
                    <Route path="/BuyCarDetails" element={<BuyCarDetails />} />
                    <Route path="/ComingSoon" element={<ComingSoon />} />
                    <Route path="/*" element={<Error />} />
                    <Route path="/rent/:id" element={<BuyCarDetails />} />
                    <Route path="/checkout/:id" element={<Checkout />} />
                    <Route path="/confirmed" element={<BookingConfirmed />} />
                    <Route path="/rent-details/:id" element={<BuyCarDetails />} />


                </Routes>
            </Router>

            {/* Scroll to Top Button */}
            {showScrollToTop && (
                <div className="scroll-to-top" onClick={scrollToTop}>
                    <ArrowBigUpDash />
                </div>
            )}
        </>
    );
}

export default App;