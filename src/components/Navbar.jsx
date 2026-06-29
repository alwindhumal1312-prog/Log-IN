import React, { useState } from 'react';
import { Menu, X, ShoppingCart, Heart, Bell, User, ShoppingBag } from 'lucide-react';
import './Navbar.css';

const Navbar = ({
  isLoggedIn,
  onLogout,
  currentView,
  setCurrentView,
  cartCount = 0,
  wishlistCount = 0,
  notificationsCount = 0,
  onOpenCart,
  onOpenWishlist,
  onOpenNotifications,
  onOpenProfile,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="sticky-header glass-effect">
      <div className="navbar-container">
        {/* Brand Logo */}
        <div className="nav-logo" onClick={() => handleNavClick(isLoggedIn ? 'dashboard' : 'login')}>
          <ShoppingBag className="logo-icon" />
          <span className="logo-text">
            Nex<span className="text-gradient">Cart</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#categories" className="nav-link">Categories</a>
          <a href="#deals" className="nav-link">Deals</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        {/* Action Buttons & Status Icons */}
        <div className="nav-actions">
          {isLoggedIn ? (
            <div className="auth-actions">
              {/* Wishlist Button */}
              <button
                className="icon-btn-badge"
                onClick={onOpenWishlist}
                aria-label="Open Wishlist"
                id="navbar-wishlist-btn"
              >
                <Heart className="action-icon" />
                {wishlistCount > 0 && <span className="badge-count animate-pop">{wishlistCount}</span>}
              </button>

              {/* Cart Button */}
              <button
                className="icon-btn-badge"
                onClick={onOpenCart}
                aria-label="Open Cart"
                id="navbar-cart-btn"
              >
                <ShoppingCart className="action-icon" />
                {cartCount > 0 && <span className="badge-count animate-pop">{cartCount}</span>}
              </button>

              {/* Notifications Button */}
              <button
                className="icon-btn-badge"
                onClick={onOpenNotifications}
                aria-label="Notifications"
                id="navbar-notify-btn"
              >
                <Bell className="action-icon" />
                {notificationsCount > 0 && (
                  <span className="badge-count alert-dot animate-pop">
                    {notificationsCount}
                  </span>
                )}
              </button>

              {/* User Profile Trigger */}
              <button
                className="profile-trigger"
                onClick={onOpenProfile}
                aria-label="User Profile"
                id="navbar-profile-btn"
              >
                <div className="avatar-wrapper">
                  <User size={18} />
                </div>
                <span className="profile-label">Profile</span>
              </button>

              {/* Logout Button */}
              <button className="btn-logout" onClick={onLogout} id="navbar-logout-btn">
                Logout
              </button>
            </div>
          ) : (
            <div className="guest-actions">
              <button
                className={`btn-link ${currentView === 'login' ? 'active' : ''}`}
                onClick={() => handleNavClick('login')}
                id="navbar-login-btn"
              >
                Login
              </button>
              <button
                className="btn-primary"
                onClick={() => handleNavClick('signup')}
                id="navbar-signup-btn"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger toggle */}
        <button
          className="mobile-toggle"
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''} glass-effect`}>
        <nav className="mobile-nav">
          <a href="#home" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Home
          </a>
          <a href="#categories" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Categories
          </a>
          <a href="#deals" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Deals
          </a>
          <a href="#about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            About
          </a>
          <a href="#contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Contact
          </a>
          
          <hr className="drawer-separator" />
          
          {isLoggedIn ? (
            <div className="mobile-drawer-auth">
              <button
                className="mobile-drawer-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProfile();
                }}
              >
                <User size={18} /> Profile Settings
              </button>
              <button
                className="mobile-drawer-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWishlist();
                }}
              >
                <Heart size={18} /> Wishlist ({wishlistCount})
              </button>
              <button
                className="mobile-drawer-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
              >
                <ShoppingCart size={18} /> Shopping Cart ({cartCount})
              </button>
              <button
                className="mobile-drawer-btn text-error"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="mobile-drawer-guest">
              <button className="mobile-action-btn btn-secondary" onClick={() => handleNavClick('login')}>
                Login
              </button>
              <button className="mobile-action-btn btn-primary" onClick={() => handleNavClick('signup')}>
                Sign Up
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
