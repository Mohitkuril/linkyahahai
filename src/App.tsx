import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Trending } from './components/Trending';
import { SubmitLink } from './components/SubmitLink';
import { AllLinks } from './components/AllLinks';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const isAllLinksPage = window.location.pathname === '/all-links';

  return (
    <div className="min-h-screen bg-[#12100e] text-gray-100 flex flex-col selection:bg-[#e13a1a]/30 selection:text-[#f87171]">
      {/* Navigation Header */}
      <Header />

      {isAllLinksPage ? (
        <AllLinks />
      ) : (
        <main className="flex-grow">
          <Hero />
          <Trending />
          <SubmitLink />
        </main>
      )}
      <Footer />
      <Analytics />
    </div>
  );
};

export default App;
