import React, { createContext, useState, useContext, useCallback } from 'react';
import { priceAPI } from '../services/api';

const PriceContext = createContext();

export const usePriceContext = () => {
  const context = useContext(PriceContext);
  if (!context) {
    throw new Error('usePriceContext must be used within PriceProvider');
  }
  return context;
};

export const PriceProvider = ({ children }) => {
  const [prices, setPrices] = useState([]);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastRefresh, setLastRefresh] = useState(null);
  const [warning, setWarning] = useState(null);

  const fetchPrices = useCallback(async () => {
    setLoading(true);
    setError(null);
    setWarning(null);

    try {
      const response = await priceAPI.getCurrentPrices();
      const data = response.data;

      setProduct(data.product);
      setPrices(data.prices || []);
      setLastRefresh(data.lastRefresh);
      setWarning(data.warning || null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch prices');
      console.error('Error fetching prices:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    prices,
    product,
    loading,
    error,
    lastRefresh,
    warning,
    fetchPrices
  };

  return (
    <PriceContext.Provider value={value}>
      {children}
    </PriceContext.Provider>
  );
};

export default PriceContext;
