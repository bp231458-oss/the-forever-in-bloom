import React, { useState } from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../data/defaults';

export function AboutContactSection() {
  const { settings, submitInquiry } = useStore();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello The Forever in Bloom! I have a question about a handmade bouquet or custom gift.'
  );
  const instagramUrl = `https://www.instagram.com/${settings.instagramHandle.replace(/^@/, '')}/`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, contact detail, and message.');
      return;
    }
    submitInquiry({ name, contact, message });
    setSubmitted(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-[#E4EDDA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#9E4D5D] mb-2">
              About The Forever in Bloom
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#233E33] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Crafted by Hand to Last
            </h2>
            <p className="text-sm sm:text-base text-[#242B24] leading-relaxed mb-4">
              {settings.aboutStory}
            </p>
            <p className="text-xs sm:text-sm text-[#4E5A4F] leading-relaxed">
              {settings.deliveryNote}
            </p>
          </div>

          <div className="pt-6 border-t border-[#233E33]/12 space-y-3">
            <p className="text-xs font-semibold text-[#233E33]">
              Direct Channels
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#233E33] bg-[#F6FAF1] border border-[#233E33]/25 rounded-lg hover:bg-[#EEF4E7] transition-colors min-h-[42px]"
              >
                <Instagram className="w-4 h-4" />
                {settings.instagramHandle}
              </a>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors min-h-[42px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp {settings.whatsappNumber}
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 sm:p-8 boutique-shadow">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#233E33]">
            Send a Question or Custom Idea
          </h3>
          <p className="text-xs sm:text-sm text-[#4E5A4F] mt-1 mb-6">
            Planning a surprise, bulk event order, or custom colour palette?
            Leave a note below and we will get back to you.
          </p>

          {submitted ? (
            <div className="p-5 rounded-xl bg-[#EEF4E7] border border-[#233E33]/15 space-y-3">
              <p className="font-display text-2xl font-bold text-[#233E33]">
                Message Received
              </p>
              <p className="text-sm text-[#4E5A4F]">
                Thank you for reaching out to The Forever in Bloom. Your message
                has been saved for our team.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-[#233E33] underline underline-offset-4 cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#233E33] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-xs font-semibold text-[#233E33] mb-1.5"
                  >
                    Phone or Instagram Handle
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 ... or @handle"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#233E33] mb-1.5"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={600}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about the occasion, preferred colours, or delivery date..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-semibold text-[#9E2A3B]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="px-6 py-3 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors cursor-pointer min-h-[44px]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
