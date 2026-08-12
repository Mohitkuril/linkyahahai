import React from 'react';
import { ArrowLeft, Zap } from 'lucide-react';
import links from '../data/links.json';
import { LinkCard } from './LinkCard';

export const AllLinks: React.FC = () => (
  <main className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 md:px-12">
    <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 transition hover:text-[#fbb400]">
      <ArrowLeft size={16} /> Back to home
    </a>
    <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex items-center gap-2"><Zap className="fill-[#fbb400] text-[#fbb400]" size={23} /><h1 className="text-3xl font-black text-white">All Trending Links</h1></div>
        <p className="mt-2 text-sm text-gray-400">Every useful link, all in one place.</p>
      </div>
      <span className="text-sm font-bold text-[#fbb400]">{links.length} links</span>
    </div>
    <section className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {links.map((item) => <LinkCard key={item.id} item={item} />)}
    </section>
  </main>
);
