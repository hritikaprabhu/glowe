import { FormEvent, useState } from 'react';
import { BookOpen, Clock, Heart, Leaf, Mail } from 'lucide-react';
import { ABOUT_FAQS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function AboutContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Routine & Product Advice');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    showToast('Message sent to the Glowé care team');
  };

  return (
    <div className="animate-fade-in">
      {/* About Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-b border-outline-variant">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
          <p className="font-body text-label-md text-primary">About Glowé</p>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Skincare Made Simple at Every Stage of Life.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Glowé was created around a simple belief: your natural skin does not need to be &ldquo;fixed.&rdquo; It deserves hydration, comfort, and an easy daily routine you actually enjoy.
          </p>
        </div>
      </section>

      {/* Brand Pillars */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {[
            {
              icon: Heart,
              title: 'Confidence & Comfort',
              desc: 'Messaging and formulas built around healthy-looking skin, never age-related insecurity.',
            },
            {
              icon: BookOpen,
              title: 'Plain-Language Education',
              desc: 'Clear steps and honest ingredient guides so you always know what you are putting on your skin.',
            },
            {
              icon: Leaf,
              title: 'Consistent Self-Care',
              desc: 'Thoughtful, affordable routines designed to fit busy mornings and quiet evenings.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="h-full bg-surface-container-low border border-outline-variant rounded-md p-8 flex flex-col gap-1"
            >
              <pillar.icon className="w-5 h-5 text-primary" strokeWidth={1.6} />
              <h2 className="font-headline text-headline-sm text-on-surface mt-1">
                {pillar.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form & Support */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Get in Touch
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Have a question about choosing a routine, an order, or an ingredient? Our skincare care team replies within one business day.
            </p>
            <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-2">
              <div className="flex items-center gap-2 font-body text-body-md text-on-surface">
                <Mail className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} />
                <span>care@gloweskincare.com</span>
              </div>
              <div className="flex items-center gap-2 font-body text-body-md text-on-surface">
                <Clock className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} />
                <span>Mon–Fri · 9:00 AM – 6:00 PM PST</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-8 flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-body text-label-md text-on-surface">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Maya Lin"
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-body text-label-md text-on-surface">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@email.com"
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-body text-label-md text-on-surface">Topic</span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none cursor-pointer"
              >
                <option value="Routine & Product Advice">Routine &amp; Product Advice</option>
                <option value="Order & Shipping">Order &amp; Shipping</option>
                <option value="Ingredients & Sensitivity">Ingredients &amp; Sensitivity</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-body text-label-md text-on-surface">Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help..."
                className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              {submitted ? (
                <span className="font-body text-label-md text-success">
                  Thank you! Your message has been sent.
                </span>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="ml-auto inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap hover:bg-on-primary-container transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Common FAQs */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
        <div className="border-t border-outline-variant pt-12">
          <h2 className="font-headline text-headline-md text-on-surface mb-6">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {ABOUT_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-1"
              >
                <h3 className="font-title text-title-md text-on-surface">
                  {faq.question}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
