import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesBanner from './components/FeaturesBanner';
import AboutUs from './components/MiddleTheme';
import LastArrivals from './components/Bestsellers';
import QuoteBanner from './components/QuoteBanner';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import { useReveal } from './hooks/useReveal';
import './App.css';

function App() {
  useReveal();

  return (
    <div className="bg-[#121212] min-h-screen">
      <Navbar />
      <main className="w-full max-w-[1600px] mx-auto pt-4 pb-12 px-4 md:px-8">
        <Hero />
        <FeaturesBanner />
        <AboutUs />
        <LastArrivals />
        <QuoteBanner />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
