import React from 'react';
import { PriceProvider } from './context/PriceContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import './styles/battlefield-theme.css';

function App() {
  return (
    <PriceProvider>
      <div className="min-h-screen flex flex-col bg-battlefield-black">
        <Header />
        <main className="flex-grow">
          <Home />
        </main>
        <Footer />
      </div>
    </PriceProvider>
  );
}

export default App;
