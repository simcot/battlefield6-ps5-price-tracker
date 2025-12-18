import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-battlefield-gray border-t border-battlefield-green/30 mt-12">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center text-battlefield-white/50 text-sm">
          <p className="font-military">
            Price data updates every 6 hours
          </p>
          <p className="mt-2">
            © 2025 Battlefield 6 Price Checker. Not affiliated with EA or DICE.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
