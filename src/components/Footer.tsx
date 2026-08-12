import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-10 border-t border-white/10 bg-[#0e0a08] px-6 py-6 md:px-12">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 text-sm text-gray-400 sm:flex-row">
        <span>© {new Date().getFullYear()} LinkYahaHai</span>
        <p className="flex items-center gap-1.5">
          Made with <Heart size={15} className="fill-[#e13a1a] text-[#e13a1a]" /> by
          <a href="https://mohitkuril.xyz/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#fbb400] transition hover:text-[#ffd04a]">mohitkuril</a>
        </p>
        <div className="flex items-center gap-1">
          <a href="https://github.com/mohitkuril" target="_blank" rel="noopener noreferrer" aria-label="Mohit Kuril on GitHub" className="rounded-lg p-2 text-gray-300 transition hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current"><path d="M12 2C6.477 2 2 6.484 2 12.018c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.866-.014-1.7-2.782.605-3.369-1.342-3.369-1.342-.455-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.004.07 1.532 1.033 1.532 1.033.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.987 1.03-2.687-.103-.253-.447-1.27.098-2.648 0 0 .84-.269 2.75 1.026A9.563 9.563 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.295 2.748-1.026 2.748-1.026.546 1.378.202 2.395.1 2.648.64.7 1.028 1.594 1.028 2.687 0 3.848-2.338 4.695-4.566 4.943.359.31.678.921.678 1.856 0 1.34-.012 2.422-.012 2.752 0 .268.18.58.688.481A10.019 10.019 0 0 0 22 12.018C22 6.484 17.522 2 12 2Z" /></svg>
          </a>
          {[
            ['https://www.instagram.com/haseebxanwer', 'Haseeb Anwer on Instagram'],
            ['https://www.instagram.com/mohitkuril5', 'Mohit Kuril on Instagram'],
          ].map(([href, label]) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-lg p-2 text-gray-300 transition hover:bg-white/10 hover:text-[#fbb400]">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-[2]"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" /></svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
