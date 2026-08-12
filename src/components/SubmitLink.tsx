import React, { useState } from 'react';
import { Link2, Send, X } from 'lucide-react';

export const SubmitLink: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const closeModal = () => {
    setIsOpen(false);
    setIsSubmitted(false);
    setError('');
  };

  const submitLink = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      ...Object.fromEntries(formData),
      access_key: '27f4ba34-b6c7-49e3-8e81-380a16608aac',
      subject: 'New LinkYahaHai channel submission',
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        setIsSubmitted(true);
      } else {
        setError(result.message || 'Could not submit your link. Please try again.');
      }
    } catch {
      setError('Could not submit your link. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section id="submit-link" className="mx-auto max-w-[1600px] scroll-mt-24 px-5 py-8 sm:px-8 md:px-12">
        <div className="relative overflow-hidden rounded-2xl border border-[#f97316]/20 shadow-xl shadow-black/20">
          <picture>
            <source media="(max-width: 639px)" srcSet="/koinayalinkformmobile.png" />
            <img
              src="/koinayalinkform.png"
              alt="Submit a new link"
              className="w-full"
            />
          </picture>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="absolute left-1/2 top-[69%] hidden -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-lg bg-[#fbb400] px-7 py-3 text-sm font-black text-[#251706] shadow-lg shadow-black/40 transition hover:-translate-y-[55%] hover:bg-[#ffd04a] sm:inline-flex"
          >
            <Link2 size={15} className="stroke-[3]" />
            SUBMIT LINK
          </button>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="mx-auto mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#fbb400] px-5 py-3.5 text-sm font-black text-[#251706] shadow-lg shadow-black/30 transition hover:bg-[#ffd04a] sm:hidden"
        >
          <Link2 size={16} className="stroke-[3]" />
          SUBMIT LINK
        </button>
      </section>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="submit-link-title">
          <div className="relative w-full max-w-md rounded-2xl border border-[#f59e0b]/30 bg-[#18100d] p-6 shadow-2xl shadow-black/60 sm:p-8">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close submission form"
              className="absolute right-4 top-4 rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>

            {isSubmitted ? (
              <div className="py-8 text-center">
                <div className="mb-4 text-4xl">✨</div>
                <h2 id="submit-link-title" className="text-2xl font-black text-[#fbb400]">Link submitted!</h2>
                <p className="mt-2 text-sm text-gray-300">Thanks bhai — we’ll check it and add it soon.</p>
                <button type="button" onClick={closeModal} className="mt-6 rounded-lg bg-[#fbb400] px-5 py-2.5 text-sm font-black text-[#251706] hover:bg-[#ffd04a]">Done</button>
              </div>
            ) : (
              <form onSubmit={submitLink}>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#f59e0b]">Share a good one</p>
                <h2 id="submit-link-title" className="text-2xl font-black text-white">Submit your channel link</h2>
                <p className="mt-2 text-sm text-gray-400">Drop the details and we’ll review it for the directory.</p>

                <label className="mt-6 block text-sm font-bold text-gray-200" htmlFor="channel-name">Name of channel</label>
                <input id="channel-name" name="channelName" required placeholder="e.g. Raju Mistri" className="mt-2 w-full rounded-lg border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#f59e0b]" />

                <label className="mt-5 block text-sm font-bold text-gray-200" htmlFor="channel-link">Channel link</label>
                <input id="channel-link" name="channelLink" type="url" required placeholder="https://..." className="mt-2 w-full rounded-lg border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#f59e0b]" />
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

                {error && <p role="alert" className="mt-4 text-sm font-medium text-red-400">{error}</p>}

                <button type="submit" disabled={isSubmitting} className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-[#fbb400] px-5 py-3.5 text-sm font-black text-[#251706] shadow-lg shadow-black/30 transition hover:bg-[#ffd04a] disabled:cursor-not-allowed disabled:opacity-70">
                  <Send size={17} className="stroke-[2.5]" />
                  {isSubmitting ? 'SUBMITTING...' : 'SUBMIT LINK'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
