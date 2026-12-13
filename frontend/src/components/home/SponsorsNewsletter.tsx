import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../common/NewsCard';
import { api } from '../../lib/api';

interface Partner {
  id: string; name: string; tier: string; logo_text: string; logo_url: string; website: string;
}

export function PartnersSection() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    api.getSponsors()
      .then(data => setPartners(data))
      .catch(() => setLoadError(true));
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-ink-50 dark:bg-ink-900/40 border-y border-ink-100 dark:border-ink-700/50">
      <div className="container-zt">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <p className="section-label justify-center">Our partners</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-900 dark:text-white mt-3">
              Growing the game together
            </h2>
            <p className="text-ink-500 dark:text-ink-400 mt-3">
              Meet the partners supporting women’s sports in Rwanda.
            </p>
          </div>
        </Reveal>
        {loadError ? (
          <p className="mt-10 text-center text-sm text-red-500">Partner information is temporarily unavailable.</p>
        ) : partners.length ? (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            {partners.map((partner, i) => {
              const logo = partner.logo_url ? (
                <img src={partner.logo_url} alt={partner.name} className="max-h-14 max-w-44 object-contain" loading="lazy" />
              ) : (
                <span className="font-display text-xl sm:text-2xl font-bold text-ink-800 dark:text-ink-100">
                  {partner.logo_text || partner.name}
                </span>
              );

              return (
                <Reveal key={partner.id} delay={i * 0.06}>
                  <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}
                    className="flex h-32 w-60 items-center justify-center rounded-full border border-ink-100 bg-white px-8 shadow-lg shadow-ink-900/5 transition-colors hover:border-gold-400/50 dark:border-ink-700 dark:bg-ink-800">
                    {partner.website && partner.website !== '#' ? (
                      <a href={partner.website} target="_blank" rel="noopener noreferrer"
                        aria-label={`Visit ${partner.name}`} className="flex h-full w-full items-center justify-center">
                        {logo}
                      </a>
                    ) : logo}
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <p className="mt-10 text-center text-sm text-ink-400 dark:text-ink-500">Partner profiles will appear here soon.</p>
        )}
        <div className="mt-10 text-center">
          <Link to="/contact" className="btn-gold">Become a partner <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      await api.subscribe(email.trim(), 'website');
      setSubmitted(true);
      setEmail('');
    } catch {
      // still show success to avoid email enumeration
      setSubmitted(true);
      setEmail('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-radial-gold relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold-400/5 via-transparent to-transparent pointer-events-none" />
      <div className="container-zt relative">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-400 text-ink-950 mb-6 animate-glow">
              <Mail size={28} />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-900 dark:text-white mb-4">
              Never Miss a Moment
            </h2>
            <p className="text-ink-500 dark:text-ink-400 text-lg mb-8">
              Get the latest scores, exclusive interviews, and breaking news from women's sports delivered directly to your inbox.
            </p>
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 p-5 rounded-2xl bg-gold-400/15 border border-gold-400/30 text-gold-500">
                <Check size={22} />
                <span className="font-semibold">You're subscribed! Watch your inbox.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="Your email address" required className="input-zt flex-1" />
                <button type="submit" disabled={loading} className="btn-gold shrink-0">
                  {loading ? (
                    <span className="h-4 w-4 rounded-full border-2 border-ink-950/30 border-t-ink-950 animate-spin" />
                  ) : (
                    <ArrowRight size={18} />
                  )}
                </button>
              </form>
            )}
            <p className="mt-4 text-xs text-ink-400">No spam, unsubscribe anytime.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
