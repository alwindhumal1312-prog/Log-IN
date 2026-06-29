import React, { useState, useEffect } from 'react';
import {
  Search, Star, Heart, ShoppingCart, Trash2, ArrowRight, Clock,
  Sparkles, CheckCircle, ChevronLeft, ChevronRight, X, User,
  Bell, MapPin, CreditCard, ShieldCheck, ShoppingBag
} from 'lucide-react';
import './Dashboard.css';

// Mock Product Database
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Aura ANC Wireless Headphones',
    category: 'Electronics',
    price: 249,
    rating: 4.8,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
    tag: 'Featured',
    discount: 15,
  },
  {
    id: 2,
    name: 'Nova Heritage Leather Backpack',
    category: 'Fashion',
    price: 120,
    rating: 4.6,
    reviews: 95,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80',
    tag: 'Trending',
    discount: 0,
  },
  {
    id: 3,
    name: 'Eclipse OLED Smartwatch',
    category: 'Electronics',
    price: 199,
    rating: 4.7,
    reviews: 160,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80',
    tag: 'Flash Sale',
    discount: 35,
    stockLeft: 4,
  },
  {
    id: 4,
    name: 'Zenith Organic Ceramic Vase',
    category: 'Home & Living',
    price: 65,
    rating: 4.5,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=400&q=80',
    tag: 'Featured',
    discount: 10,
  },
  {
    id: 5,
    name: 'Orion Tactile Mechanical Keyboard',
    category: 'Electronics',
    price: 150,
    rating: 4.9,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=400&q=80',
    tag: 'Featured',
    discount: 0,
  },
  {
    id: 6,
    name: 'Velvet Bloom Eau de Parfum',
    category: 'Beauty & Cosmetics',
    price: 95,
    rating: 4.4,
    reviews: 78,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=400&q=80',
    tag: 'Flash Sale',
    discount: 50,
    stockLeft: 7,
  },
  {
    id: 7,
    name: 'Apex Speedknit Running Sneakers',
    category: 'Fitness & Sports',
    price: 135,
    rating: 4.8,
    reviews: 145,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80',
    tag: 'Featured',
    discount: 20,
  },
  {
    id: 8,
    name: 'Nebula UltraShort Smart Projector',
    category: 'Electronics',
    price: 349,
    rating: 4.9,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=400&q=80',
    tag: 'Trending',
    discount: 0,
  },
];

// Carousel Slides
const CAROUSEL_SLIDES = [
  {
    title: 'Elevate Your Digital Sound',
    desc: 'Uncompromising acoustic fidelity. Immerse in the Aura ANC wireless headphone series. Now up to 25% off.',
    cta: 'Explore Sound',
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80',
    badge: 'Limited Series',
  },
  {
    title: 'Premium Craft Essentials',
    desc: 'Minimalist leatherwear designed for modern professional transit. High-durability canvas & hardware.',
    cta: 'Shop Collection',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    badge: 'New Season',
  },
  {
    title: 'Redefining Smart Spaces',
    desc: 'Transform your workspaces and living chambers with curated ambient technology and organic ceramics.',
    cta: 'Browse Interior',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    badge: 'Curated Picks',
  },
];

const Dashboard = ({
  userEmail,
  onLogout,
  cartItems,
  setCartItems,
  wishlistItems,
  setWishlistItems,
  notifications,
  setNotifications,
  cartOpen,
  setCartOpen,
  wishlistOpen,
  setWishlistOpen,
  notificationsOpen,
  setNotificationsOpen,
  profileOpen,
  setProfileOpen,
  triggerAlert,
}) => {
  // Navigation & Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);

  // Countdown timer for Flash Sale
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  // Update timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Carousel AutoPlay
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  // Filter products by category AND search query
  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredProducts = filteredProducts.filter(p => p.tag === 'Featured');
  const trendingProducts = filteredProducts.filter(p => p.tag === 'Trending');
  const flashSaleProducts = MOCK_PRODUCTS.filter(p => p.tag === 'Flash Sale');

  // Cart operations
  const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    triggerAlert('success', `Added "${product.name}" to your shopping cart.`);
  };

  const updateCartQuantity = (productId, amount) => {
    setCartItems(
      cartItems
        .map((item) => {
          if (item.id === productId) {
            const nextQty = item.quantity + amount;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId, productName) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
    triggerAlert('warning', `Removed "${productName}" from cart.`);
  };

  const handleCheckout = () => {
    triggerAlert('success', 'Processing payment secure gateway. Mock order confirmed!');
    setCartItems([]);
    setCartOpen(false);
    
    // Add success notification
    const newNotify = {
      id: Date.now(),
      text: 'Order #NX-4820 received successfully! Preparing tracking dispatch details.',
      time: 'Just now',
      read: false
    };
    setNotifications([newNotify, ...notifications]);
  };

  // Wishlist operations
  const toggleWishlist = (product) => {
    const exists = wishlistItems.some((item) => item.id === product.id);
    if (exists) {
      setWishlistItems(wishlistItems.filter((item) => item.id !== product.id));
      triggerAlert('warning', `Removed "${product.name}" from your wishlist.`);
    } else {
      setWishlistItems([...wishlistItems, product]);
      triggerAlert('success', `Added "${product.name}" to your wishlist.`);
    }
  };

  const moveWishlistToCart = (product) => {
    addToCart(product);
    setWishlistItems(wishlistItems.filter((item) => item.id !== product.id));
  };

  // Helper to format values
  const formatCurrency = (val) => '₹' + Math.round(val * 83).toLocaleString('en-IN');

  // Cart pricing math
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * (1 - (item.discount || 0) / 100) * item.quantity, 0);
  const cartTax = cartSubtotal * 0.08;
  const cartTotal = cartSubtotal + cartTax;

  return (
    <main className="dashboard-root animate-fade-in">
      
      {/* 1. Header Toolbar (Search + Quick Stats) */}
      <section className="dashboard-toolbar">
        <div className="toolbar-search-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="toolbar-search"
            placeholder="Search premium products, tech, luxury collections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
              <X size={16} />
            </button>
          )}
        </div>
      </section>

      {/* 2. Hero Interactive Banner Slider */}
      <section className="hero-banner-section">
        <div className="carousel-track-container">
          {CAROUSEL_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`carousel-slide ${idx === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.85)), url(${slide.image})` }}
            >
              <div className="slide-content">
                <span className="slide-badge">{slide.badge}</span>
                <h2 className="slide-title">{slide.title}</h2>
                <p className="slide-desc">{slide.desc}</p>
                <button className="slide-btn" onClick={() => setSelectedCategory('All')}>
                  <span>{slide.cta}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Carousel controls */}
        <button
          className="carousel-arrow left"
          onClick={() => setCurrentSlide((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)}
          aria-label="Previous Slide"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          className="carousel-arrow right"
          onClick={() => setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length)}
          aria-label="Next Slide"
        >
          <ChevronRight size={24} />
        </button>

        <div className="carousel-dots">
          {CAROUSEL_SLIDES.map((_, idx) => (
            <span
              key={idx}
              className={`carousel-dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
            ></span>
          ))}
        </div>
      </section>

      {/* 3. Product Categories Grid */}
      <section className="categories-grid-section" id="categories">
        <div className="section-header-box">
          <h3 className="section-title">Explore Collections</h3>
          <p className="section-subtitle">Curated styles and technologies tailored for you</p>
        </div>
        
        <div className="categories-row">
          {['All', 'Electronics', 'Fashion', 'Home & Living', 'Beauty & Cosmetics', 'Fitness & Sports'].map((cat) => (
            <button
              key={cat}
              className={`category-tag-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 4. Flash Sale Section */}
      <section className="flash-sale-section" id="deals">
        <div className="flash-header glass-effect">
          <div className="flash-header-left">
            <span className="live-pill">LIVE</span>
            <h3 className="flash-title">Lightning Deals</h3>
          </div>
          <div className="flash-timer">
            <Clock size={16} className="timer-icon" />
            <span className="timer-text">Ends in:</span>
            <span className="timer-digits">
              {String(timeLeft.hours).padStart(2, '0')}:
              {String(timeLeft.minutes).padStart(2, '0')}:
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className="flash-grid">
          {flashSaleProducts.map((product) => {
            const discPrice = product.price * (1 - product.discount / 100);
            return (
              <div key={product.id} className="flash-card glass-effect">
                <div className="flash-badge">{product.discount}% OFF</div>
                <div className="flash-image-wrapper">
                  <img src={product.image} alt={product.name} className="flash-image" />
                </div>
                <div className="flash-body">
                  <h4 className="flash-product-name">{product.name}</h4>
                  <div className="rating-row">
                    <Star className="star-filled" size={14} />
                    <span className="rating-score">{product.rating}</span>
                  </div>
                  <div className="price-row">
                    <span className="discounted-price">{formatCurrency(discPrice)}</span>
                    <span className="original-price">{formatCurrency(product.price)}</span>
                  </div>
                  
                  {/* Stock remaining indicator */}
                  <div className="stock-meter">
                    <div className="stock-info">
                      <span>Limited Stock</span>
                      <span>{product.stockLeft} left</span>
                    </div>
                    <div className="stock-bar-track">
                      <div
                        className="stock-bar-fill"
                        style={{ width: `${(product.stockLeft / 10) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <button className="flash-add-btn" onClick={() => addToCart(product)}>
                    <ShoppingCart size={16} />
                    <span>Secure Deal</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Product Sections Grid */}
      <section className="product-grids-wrapper">
        
        {/* Featured Products */}
        {featuredProducts.length > 0 && (
          <div className="grid-block">
            <div className="section-header-box">
              <h3 className="section-title">Featured Drops</h3>
              <p className="section-subtitle">Exquisite design aesthetics chosen by NexCart</p>
            </div>
            
            <div className="products-grid">
              {featuredProducts.map((product) => {
                const isWished = wishlistItems.some(item => item.id === product.id);
                const hasDiscount = product.discount > 0;
                const price = product.price;
                const finalPrice = hasDiscount ? price * (1 - product.discount / 100) : price;
                
                return (
                  <div key={product.id} className="product-card glass-effect">
                    <button
                      className={`wishlist-toggle ${isWished ? 'active' : ''}`}
                      onClick={() => toggleWishlist(product)}
                      aria-label="Add to Wishlist"
                    >
                      <Heart size={16} className="heart-icon" />
                    </button>
                    {hasDiscount && <div className="discount-tag">-{product.discount}%</div>}
                    <div className="product-image-box">
                      <img src={product.image} alt={product.name} className="product-image" />
                    </div>
                    <div className="product-details">
                      <span className="product-cat-label">{product.category}</span>
                      <h4 className="product-title-txt">{product.name}</h4>
                      <div className="rating-row">
                        <div className="stars">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={i < Math.floor(product.rating) ? 'star-filled' : 'star-empty'}
                            />
                          ))}
                        </div>
                        <span className="review-count">({product.reviews})</span>
                      </div>
                      <div className="price-footer">
                        <div className="price-stack">
                          <span className="current-price">{formatCurrency(finalPrice)}</span>
                          {hasDiscount && <span className="old-price">{formatCurrency(price)}</span>}
                        </div>
                        <button className="add-cart-btn" onClick={() => addToCart(product)} aria-label="Add to Cart">
                          <ShoppingCart size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Trending Products */}
        {trendingProducts.length > 0 && (
          <div className="grid-block">
            <div className="section-header-box">
              <h3 className="section-title">Trending Now</h3>
              <p className="section-subtitle">Highly sought-after items making waves this week</p>
            </div>
            
            <div className="products-grid">
              {trendingProducts.map((product) => {
                const isWished = wishlistItems.some(item => item.id === product.id);
                return (
                  <div key={product.id} className="product-card glass-effect">
                    <button
                      className={`wishlist-toggle ${isWished ? 'active' : ''}`}
                      onClick={() => toggleWishlist(product)}
                      aria-label="Add to Wishlist"
                    >
                      <Heart size={16} className="heart-icon" />
                    </button>
                    <div className="product-image-box">
                      <img src={product.image} alt={product.name} className="product-image" />
                    </div>
                    <div className="product-details">
                      <span className="product-cat-label">{product.category}</span>
                      <h4 className="product-title-txt">{product.name}</h4>
                      <div className="rating-row">
                        <div className="stars">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={i < Math.floor(product.rating) ? 'star-filled' : 'star-empty'}
                            />
                          ))}
                        </div>
                        <span className="review-count">({product.reviews})</span>
                      </div>
                      <div className="price-footer">
                        <div className="price-stack">
                          <span className="current-price">{formatCurrency(product.price)}</span>
                        </div>
                        <button className="add-cart-btn" onClick={() => addToCart(product)} aria-label="Add to Cart">
                          <ShoppingCart size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="empty-search-box glass-effect">
            <Sparkles size={48} className="empty-icon" />
            <h3>No Products Found</h3>
            <p>We couldn't find matches for "{searchQuery}" in category "{selectedCategory}".</p>
            <button className="reset-search-btn" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* ======================================================== */}
      {/* SLIDE DRAWERS & MODALS OVERLAYS */}
      {/* ======================================================== */}

      {/* A. Shopping Cart Drawer */}
      <div className={`drawer-overlay ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)}>
        <div className="drawer-panel glass-effect" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <h3 className="drawer-title">Shopping Cart ({cartItems.length})</h3>
            <button className="drawer-close-btn" onClick={() => setCartOpen(false)}>
              <X size={20} />
            </button>
          </div>
          
          <div className="drawer-body">
            {cartItems.length === 0 ? (
              <div className="drawer-empty-state">
                <ShoppingCart size={64} className="empty-state-icon" />
                <p className="empty-text">Your cart is currently empty</p>
                <button className="empty-action-btn" onClick={() => setCartOpen(false)}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="cart-items-list">
                {cartItems.map((item) => {
                  const finalPrice = item.price * (1 - (item.discount || 0) / 100);
                  return (
                    <div key={item.id} className="cart-item-card glass-effect">
                      <img src={item.image} alt={item.name} className="cart-item-img" />
                      <div className="cart-item-details">
                        <h4 className="cart-item-name">{item.name}</h4>
                        <span className="cart-item-price">{formatCurrency(finalPrice)}</span>
                        <div className="quantity-controller">
                          <button className="qty-btn" onClick={() => updateCartQuantity(item.id, -1)}>-</button>
                          <span className="qty-val">{item.quantity}</span>
                          <button className="qty-btn" onClick={() => updateCartQuantity(item.id, 1)}>+</button>
                        </div>
                      </div>
                      <button
                        className="cart-item-delete"
                        onClick={() => removeFromCart(item.id, item.name)}
                        aria-label="Delete item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="drawer-footer">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Est. Tax (8%)</span>
                <span>{formatCurrency(cartTax)}</span>
              </div>
              <div className="summary-row total">
                <span>Total Amount</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* B. Wishlist Drawer */}
      <div className={`drawer-overlay ${wishlistOpen ? 'open' : ''}`} onClick={() => setWishlistOpen(false)}>
        <div className="drawer-panel glass-effect" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <h3 className="drawer-title">My Wishlist ({wishlistItems.length})</h3>
            <button className="drawer-close-btn" onClick={() => setWishlistOpen(false)}>
              <X size={20} />
            </button>
          </div>
          
          <div className="drawer-body">
            {wishlistItems.length === 0 ? (
              <div className="drawer-empty-state">
                <Heart size={64} className="empty-state-icon" />
                <p className="empty-text">Your wishlist is empty</p>
                <button className="empty-action-btn" onClick={() => setWishlistOpen(false)}>
                  Find Items to Love
                </button>
              </div>
            ) : (
              <div className="cart-items-list">
                {wishlistItems.map((item) => (
                  <div key={item.id} className="cart-item-card glass-effect">
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-details">
                      <h4 className="cart-item-name">{item.name}</h4>
                      <span className="cart-item-price">{formatCurrency(item.price)}</span>
                      <button className="move-to-cart-btn" onClick={() => moveWishlistToCart(item)}>
                        <ShoppingCart size={12} />
                        <span>Move to Cart</span>
                      </button>
                    </div>
                    <button
                      className="cart-item-delete"
                      onClick={() => toggleWishlist(item)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* C. Notifications Dropdown Panel overlay */}
      {notificationsOpen && (
        <div className="notifications-dropdown glass-effect animate-slide-up">
          <div className="dropdown-header">
            <h4>Alerts & News</h4>
            <button className="clear-notifications" onClick={() => setNotifications([])}>
              Clear All
            </button>
          </div>
          <div className="dropdown-body">
            {notifications.length === 0 ? (
              <div className="empty-dropdown">
                <Bell size={24} className="muted-icon" />
                <p>No new notifications</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div key={n.id} className={`notification-item ${n.read ? 'read' : 'unread'}`}>
                  <div className="notify-marker"></div>
                  <div className="notify-content">
                    <p className="notify-txt">{n.text}</p>
                    <span className="notify-time">{n.time}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* D. Profile Settings Modal */}
      {profileOpen && (
        <div className="modal-backdrop" onClick={() => setProfileOpen(false)}>
          <div className="profile-modal glass-effect animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">My Profile</h3>
              <button className="modal-close-btn" onClick={() => setProfileOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-body">
              {/* User Avatar Card */}
              <div className="profile-avatar-card glass-effect">
                <div className="profile-avatar">
                  <User size={32} />
                </div>
                <div className="profile-details">
                  <h4 className="profile-name">Premium Member</h4>
                  <p className="profile-email">{userEmail}</p>
                  <span className="membership-badge">
                    <ShieldCheck size={12} className="shield-icon" />
                    Verified Customer
                  </span>
                </div>
              </div>

              {/* Delivery / Billing Addresses */}
              <div className="profile-info-section">
                <h4 className="info-title">
                  <MapPin size={16} />
                  <span>Default Shipping Address</span>
                </h4>
                <div className="address-box glass-effect">
                  <p className="address-name">John Doe</p>
                  <p>742 Evergreen Terrace</p>
                  <p>Springfield, OR 97477</p>
                  <p>United States</p>
                </div>
              </div>

              {/* Saved Cards */}
              <div className="profile-info-section">
                <h4 className="info-title">
                  <CreditCard size={16} />
                  <span>Linked Payment Methods</span>
                </h4>
                <div className="payment-box glass-effect">
                  <div className="payment-card-logo">VISA</div>
                  <div className="payment-card-details">
                    <p className="card-number">•••• •••• •••• 4242</p>
                    <p className="card-expiry">Expires 12/29</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-modal-logout" onClick={() => { setProfileOpen(false); onLogout(); }} id="modal-logout-btn">
                Log Out of NexCart
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Dashboard;
