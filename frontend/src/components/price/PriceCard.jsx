import React from 'react';
import Card from '../common/Card';

const PriceCard = ({ retailer, price, availability, productUrl, isLowest, onClick }) => {
  const availabilityColor = 
    availability === 'In Stock' ? 'text-green-400' :
    availability === 'Limited Stock' ? 'text-yellow-400' :
    'text-red-400';

  return (
    <Card className={`relative ${isLowest ? 'ring-2 ring-battlefield-orange' : ''}`}>
      {isLowest && (
        <div className="absolute -top-3 left-4 bg-battlefield-orange px-3 py-1 rounded-full">
          <span className="text-xs font-military font-bold text-white">BEST PRICE</span>
        </div>
      )}
      
      <div className="flex flex-col h-full">
        {/* Retailer Info */}
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 bg-white rounded flex items-center justify-center mr-4">
            <span className="text-gray-800 font-bold text-sm">{retailer.name.slice(0, 4)}</span>
          </div>
          <div>
            <h3 className="font-military text-lg text-battlefield-white">{retailer.name}</h3>
            <p className={`text-sm font-semibold ${availabilityColor}`}>{availability}</p>
          </div>
        </div>

        {/* Price */}
        <div className="flex-grow mb-4">
          <div className="text-4xl font-military text-battlefield-orange">
            £{price.amount.toFixed(2)}
          </div>
          <p className="text-xs text-battlefield-white/50 mt-1">GBP</p>
        </div>

        {/* Buy Button */}
        <button
          onClick={() => onClick(productUrl)}
          className="w-full btn-secondary text-sm py-3"
          aria-label={`Buy from ${retailer.name}`}
        >
          View Deal
        </button>
      </div>
    </Card>
  );
};

export default PriceCard;
