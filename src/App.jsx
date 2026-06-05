import React from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import RoyalSuites from './components/RoyalSuites';
import Facilities from './components/Facilities';
import Reviews from './components/Reviews'; 
import Footer from './components/Footer';
import Chatbot from './components/Chatbot'; // Dynamic AI Hub Inject

export default function App() {
  return (
    <div className="bg-[#fcfbfa] min-h-screen antialiased relative w-full overflow-x-hidden">
      <Navbar />
      <HeroSlider />
      <RoyalSuites />
      <Facilities />
      <Reviews />
      <Footer />
      <Chatbot /> {/* Absolute Floating System Mount */}
    </div>
  );
}