import { useEffect } from 'react';
import { usePriceContext } from '../context/PriceContext';

export const usePrices = () => {
  const context = usePriceContext();

  useEffect(() => {
    // Fetch prices on mount
    context.fetchPrices();
  }, []);

  return context;
};

export default usePrices;
