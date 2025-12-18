import React from 'react';
import PriceCard from './PriceCard';

const RetailerList = ({ prices, onRetailerClick }) => {
  if (!prices || prices.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-battlefield-white/70 font-military">No price data available</p>
      </div>
    );
  }

  const lowestPrice = Math.min(...prices.map(p => p.price.amount));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {prices.map((priceData, index) => (
        <div key={`${priceData.retailer.id}-${index}`} className="animate-fadeIn">
          <PriceCard
            retailer={priceData.retailer}
            price={priceData.price}
            availability={priceData.availability}
            productUrl={priceData.productUrl}
            isLowest={priceData.price.amount === lowestPrice}
            onClick={onRetailerClick}
          />
        </div>
      ))}
    </div>
  );
};

export default RetailerList;
