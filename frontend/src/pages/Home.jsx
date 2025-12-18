import React from 'react';
import { usePrices } from '../hooks/usePrices';
import PriceComparison from '../components/price/PriceComparison';

const Home = () => {
  const { prices, product, loading, error, lastRefresh, warning, fetchPrices } = usePrices();

  const handleRetailerClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleRetry = () => {
    fetchPrices();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Product Header */}
      {product && (
        <div className="text-center mb-12">
          <div className="inline-block bg-battlefield-gray rounded-lg p-6 border border-battlefield-green/30">
            <h2 className="text-3xl md:text-4xl font-military text-battlefield-orange mb-2">
              {product.name}
            </h2>
            <div className="flex items-center justify-center space-x-2">
              <span className="bg-battlefield-green px-3 py-1 rounded text-sm font-military text-white">
                {product.platform}
              </span>
              <span className="text-battlefield-white/70 text-sm">
                Compare prices from UK retailers
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Price Comparison */}
      <PriceComparison
        prices={prices}
        loading={loading}
        error={error}
        lastRefresh={lastRefresh}
        warning={warning}
        onRetry={handleRetry}
        onRetailerClick={handleRetailerClick}
      />
    </div>
  );
};

export default Home;
