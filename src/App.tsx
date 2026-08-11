import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Trending } from './components/Trending';
import { Categories } from './components/Categories';
import { SubmitLink } from './components/SubmitLink';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#12100e] text-gray-100 flex flex-col selection:bg-[#e13a1a]/30 selection:text-[#f87171]">
      {/* Navigation Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero />

        {/* Trending Links Section */}
        <Trending />

        {/* Categories & About Section */}
        <Categories />

        {/* Submit New Link Banner */}
        <SubmitLink />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default App;
