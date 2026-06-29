import React from 'react';
import { ShoppingCart, Package, ShoppingBag, Truck, Gift } from 'lucide-react';
import './Background.css';

const Background = () => {
  // Define 10 floating icons with randomized positions, sizes, and animation delay offsets
  const floatingIcons = [
    { Icon: ShoppingCart, size: 28, top: '15%', left: '10%', delay: '0s', duration: '20s' },
    { Icon: Package, size: 36, top: '25%', left: '80%', delay: '2s', duration: '24s' },
    { Icon: ShoppingBag, size: 32, top: '65%', left: '15%', delay: '4s', duration: '22s' },
    { Icon: Truck, size: 40, top: '80%', left: '75%', delay: '1s', duration: '26s' },
    { Icon: Gift, size: 30, top: '45%', left: '85%', delay: '5s', duration: '18s' },
    { Icon: ShoppingCart, size: 32, top: '75%', left: '45%', delay: '3s', duration: '25s' },
    { Icon: Package, size: 26, top: '10%', left: '50%', delay: '7s', duration: '21s' },
    { Icon: ShoppingBag, size: 38, top: '40%', left: '8%', delay: '6s', duration: '23s' },
    { Icon: Gift, size: 34, top: '85%', left: '20%', delay: '8s', duration: '19s' },
    { Icon: Truck, size: 28, top: '55%', left: '60%', delay: '9s', duration: '27s' },
  ];

  return (
    <div className="ambient-background">
      {/* Radial ambient glowing orbs */}
      <div className="glow-orb glow-orb-1"></div>
      <div className="glow-orb glow-orb-2"></div>
      <div className="glow-orb glow-orb-3"></div>

      {/* Floating shopping elements */}
      <div className="floating-elements-container">
        {floatingIcons.map((item, index) => {
          const { Icon, size, top, left, delay, duration } = item;
          return (
            <div
              key={index}
              className="floating-icon-wrapper"
              style={{
                top,
                left,
                animationDelay: delay,
                animationDuration: duration,
              }}
            >
              <Icon size={size} strokeWidth={1.5} className="floating-icon" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Background;
