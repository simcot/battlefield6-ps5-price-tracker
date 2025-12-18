import React from 'react';

const Loading = ({ message = 'Loading prices...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-16 h-16 border-4 border-battlefield-orange border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-battlefield-white/70 font-military text-lg">{message}</p>
    </div>
  );
};

export default Loading;
