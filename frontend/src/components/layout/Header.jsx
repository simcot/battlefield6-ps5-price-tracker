import React from 'react';

const Header = () => {
  return (
    <header className="bg-battlefield-gray border-b-2 border-battlefield-green">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="tactical-border pl-4">
              <h1 className="text-3xl md:text-4xl font-military text-battlefield-orange uppercase tracking-wider">
                Battlefield 6
              </h1>
              <p className="text-sm text-battlefield-white/70 mt-1">PlayStation 5 Price Tracker</p>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-battlefield-green/20 px-4 py-2 rounded border border-battlefield-green">
              <span className="text-sm font-military text-battlefield-green">UK RETAILERS</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
