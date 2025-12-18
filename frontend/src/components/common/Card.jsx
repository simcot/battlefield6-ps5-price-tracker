import React from 'react';

const Card = ({ children, className = '', hover = true }) => {
  return (
    <div className={`card p-6 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
