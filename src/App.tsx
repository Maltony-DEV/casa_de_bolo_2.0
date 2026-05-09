import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuCategories from './components/MenuCategories';
import MiddleTheme from './components/MiddleTheme';
import Bestsellers from './components/Bestsellers';
import Features from './components/Features';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <MenuCategories />
        <MiddleTheme />
        <Bestsellers />
        <Features />
      </main>
      <Footer />
    </div>
  );
}

export default App;
