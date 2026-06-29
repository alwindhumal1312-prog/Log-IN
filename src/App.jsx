import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Background from './components/Background';
import LoginCard from './components/LoginCard';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import './App.css';

// Initial Mock Notifications
const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    text: 'Welcome to NexCart! Enjoy your premium member benefits and custom dashboard.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    text: 'Flash Sale is live! Save up to 50% on selected electronic accessories.',
    time: '5 hours ago',
    read: true,
  },
];

function App() {
  // Authentication & View states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [currentView, setCurrentView] = useState('login'); // 'login' | 'signup'

  // E-commerce items states
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // Overlay panel toggles
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Toast Notification Alerts
  const [toasts, setToasts] = useState([]);

  // Toast trigger function
  const triggerAlert = (type, message) => {
    const id = Date.now();
    const newToast = { id, type, message };
    setToasts((prev) => [...prev, newToast]);

    // Automatically remove toast after 3.5s
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3500);
  };

  // Close overlays when logging out
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
    setCartItems([]);
    setWishlistItems([]);
    setCartOpen(false);
    setWishlistOpen(false);
    setNotificationsOpen(false);
    setProfileOpen(false);
    triggerAlert('warning', 'You have been successfully logged out.');
  };

  const handleLoginSuccess = (email) => {
    setUserEmail(email);
    setIsLoggedIn(true);
    triggerAlert('success', `Access granted! Welcome, ${email}`);
  };

  // Toggle utility for drawers (mutually exclusive opening)
  const handleOpenCart = () => {
    setCartOpen(true);
    setWishlistOpen(false);
    setNotificationsOpen(false);
    setProfileOpen(false);
  };

  const handleOpenWishlist = () => {
    setWishlistOpen(true);
    setCartOpen(false);
    setNotificationsOpen(false);
    setProfileOpen(false);
  };

  const handleOpenNotifications = () => {
    setNotificationsOpen(!notificationsOpen);
    setCartOpen(false);
    setWishlistOpen(false);
    setProfileOpen(false);

    // Mark notifications as read when opening dropdown
    if (!notificationsOpen) {
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    }
  };

  const handleOpenProfile = () => {
    setProfileOpen(true);
    setCartOpen(false);
    setWishlistOpen(false);
    setNotificationsOpen(false);
  };

  // Close notifications dropdown if clicking elsewhere
  const handleGlobalClick = () => {
    if (notificationsOpen) {
      setNotificationsOpen(false);
    }
  };

  // Calculate badges
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app-container" onClick={handleGlobalClick}>
      {/* Background renders floating icon animations for guest users */}
      {!isLoggedIn && <Background />}

      {/* Unified Global Navbar */}
      <Navbar
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        currentView={currentView}
        setCurrentView={setCurrentView}
        cartCount={cartCount}
        wishlistCount={wishlistItems.length}
        notificationsCount={unreadNotificationsCount}
        onOpenCart={handleOpenCart}
        onOpenWishlist={handleOpenWishlist}
        onOpenNotifications={(e) => {
          e.stopPropagation();
          handleOpenNotifications();
        }}
        onOpenProfile={handleOpenProfile}
      />

      {/* Floating Toast Notification Containers */}
      <div className="alert-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`alert-toast ${toast.type}`}>
            <span className="alert-message">{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Main Core Router View */}
      {isLoggedIn ? (
        <Dashboard
          userEmail={userEmail}
          onLogout={handleLogout}
          cartItems={cartItems}
          setCartItems={setCartItems}
          wishlistItems={wishlistItems}
          setWishlistItems={setWishlistItems}
          notifications={notifications}
          setNotifications={setNotifications}
          cartOpen={cartOpen}
          setCartOpen={setCartOpen}
          wishlistOpen={wishlistOpen}
          setWishlistOpen={setWishlistOpen}
          notificationsOpen={notificationsOpen}
          setNotificationsOpen={setNotificationsOpen}
          profileOpen={profileOpen}
          setProfileOpen={setProfileOpen}
          triggerAlert={triggerAlert}
        />
      ) : (
        <div className="auth-layout">
          <LoginCard
            view={currentView}
            setView={setCurrentView}
            onLoginSuccess={handleLoginSuccess}
            triggerAlert={triggerAlert}
          />
        </div>
      )}

      {/* Sticky Bottom Footer */}
      <Footer />
    </div>
  );
}

export default App;
