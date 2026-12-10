import React, { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  Globe,
  Facebook,
  Youtube,
  MessageCircle,
  Smartphone,
  Award,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { ActivePage, CourseCategory, Lang, SiteSettings } from '../types';

interface FooterProps {
  lang: Lang;
  settings: SiteSettings;
  onNavigate: (page: ActivePage, categoryFilter?: CourseCategory) => void;
  onOpenVerifyModal: () => void;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  settings,
  onNavigate,
  onOpenVerifyModal,
}) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [appNotice, setAppNotice] = useState('');

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      setDeferredPrompt(null);
    } else {
      setAppNotice(
        lang === 'bn'
          ? 'মোবাইল ব্রাউজারের মেনু থেকে "Add to Home Screen / Install App" সিলেক্ট করে অ্যাপ হিসেবে ব্যবহার করুন।'
          : 'Use your browser menu ("Add to Home Screen / Install App") to install Sorna IT Academy as an app.'
      );
      setTimeout(() => setAppNotice(''), 5000);
    }
  };

  return (
    <footer className="bg-[#060913] text-slate-300 border-t border-white/10 no-print">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand, Tagline & App-Ready Install */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-block rounded-2xl bg-white px-4 py-2.5 shadow-md">
              <img
                src="./assets/sia-logo.png"
                alt="Sorna IT Academy (SIA)"
                className="h-11 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              {lang === 'bn'
                ? 'স্বর্ণা আইটি একাডেমি (SIA) — নতুন প্রজন্মের জন্য হাতে-কলমে AI ভিডিও অ্যানিমেশন, ইউটিউব ও ফেসবুক মনিটাইজেশন, ডিজিটাল মার্কেটিং এবং মডার্ন কোডিং ও অটোমেশন লার্নিং প্ল্যাটফর্ম।'
                : 'Sorna IT Academy (SIA) — Learn Digital Skills & Build Your Online Income Career through practical live mentorship and lifetime recorded classes.'}
            </p>

            {/* Mobile App / PWA Install CTA (14:05–14:45) */}
            <div className="pt-1">
              <button
                type="button"
                onClick={handleInstallApp}
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-bold text-white hover:border-[#F37820]/60 hover:bg-white/10 transition-colors"
              >
                <Smartphone className="h-4 w-4 text-[#F37820]" />
                <span>
                  {lang === 'bn'
                    ? 'মোবাইল অ্যাপ হিসেবে ইনস্টল করুন (App Ready)'
                    : 'Install Mobile Web App (Play Store Ready)'}
                </span>
              </button>
              {appNotice && <p className="mt-2 text-xs text-amber-300">{appNotice}</p>}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={settings.facebookPageUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-[#0B6AB8] transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={settings.youtubeChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-[#E31E24] transition-colors"
                aria-label="YouTube Channel"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={settings.whatsappGroupUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-emerald-600 transition-colors"
                aria-label="WhatsApp Support Group"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Popular Courses (Official 6 Courses) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-base font-bold text-white">
              {lang === 'bn' ? 'অফিশিয়াল কোর্সসমূহ' : 'Official Courses'}
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses', 'ai-content')}
                  className="hover:text-white transition-colors text-left"
                >
                  {lang === 'bn' ? '১. YouTube Monetization Course' : '1. YouTube Monetization Course'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses', 'ai-content')}
                  className="hover:text-white transition-colors text-left"
                >
                  {lang === 'bn' ? '২. Facebook Monetization Course' : '2. Facebook Monetization Course'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses', 'marketing-live')}
                  className="hover:text-white transition-colors text-left"
                >
                  {lang === 'bn' ? '৩. Football & Cricket Live Secret (IPL/BPL/PPL/SPL)' : '3. Football & Cricket Live Secret'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses', 'ai-content')}
                  className="hover:text-white transition-colors text-left"
                >
                  {lang === 'bn' ? '৪. 2D & 3D Animation Cartoons Creation' : '4. 2D & 3D Animation Cartoons'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses', 'marketing-live')}
                  className="hover:text-white transition-colors text-left"
                >
                  {lang === 'bn' ? '৫. US Copyright Course' : '5. US Copyright Course'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses', 'ai-content')}
                  className="hover:text-white transition-colors text-left"
                >
                  {lang === 'bn' ? '৬. AI Course (VO3 Short Films, Movie, Drama)' : '6. AI Course (VO3 Video Generation)'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links & Dedicated About Page */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-base font-bold text-white">
              {lang === 'bn' ? 'প্রয়োজনীয় লিংকস' : 'Quick Links'}
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'bn' ? 'আমাদের সম্পর্কে (About)' : 'About Us'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('demo')}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'bn' ? 'ফ্রি ডেমো ক্লাস' : 'Free Demo Classes'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('success')}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'bn' ? 'সফলতার গল্প' : 'Success Stories'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenVerifyModal}
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>{lang === 'bn' ? 'সার্টিফিকেট ভেরিফাই করুন' : 'Verify Certificate'}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portal')}
                  className="hover:text-white transition-colors"
                >
                  {lang === 'bn' ? 'স্টুডেন্ট ড্যাশবোর্ড' : 'Student Portal'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-300 text-xs transition-colors"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{lang === 'bn' ? 'অ্যাডমিন প্যানেল' : 'Admin Panel'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Official Contact & Payment Methods */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-base font-bold text-white">
              {lang === 'bn' ? 'যোগাযোগ ও পেমেন্ট মাধ্যম' : 'Contact & Payment'}
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2 font-latin">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F37820]" />
                <div>
                  <a
                    href={`tel:${settings.contactPhone.replace(/[^0-9+]/g, '')}`}
                    className="hover:text-white font-semibold block"
                  >
                    {settings.contactPhone} (24/7 Support)
                  </a>
                  <a
                    href={`tel:${settings.itInfoPhone.replace(/[^0-9+]/g, '')}`}
                    className="text-xs text-slate-400 hover:text-white block"
                  >
                    IT Details: {settings.itInfoPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2 text-xs sm:text-sm">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={settings.whatsappGroupUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-emerald-400 hover:text-emerald-300 hover:underline"
                >
                  {lang === 'bn' ? 'WhatsApp Support Group-এ জয়েন করুন' : 'Join WhatsApp Support Group'}
                </a>
              </li>
              <li className="flex items-center gap-2 font-latin text-xs sm:text-sm">
                <Mail className="h-4 w-4 shrink-0 text-[#0B6AB8]" />
                <a href={`mailto:${settings.contactEmail}`} className="hover:text-white break-all">
                  {settings.contactEmail}
                </a>
              </li>
              <li className="flex items-center gap-2 text-xs text-slate-400">
                <Globe className="h-4 w-4 shrink-0 text-sky-400" />
                <a
                  href={settings.incomeProofDriveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white underline"
                >
                  {lang === 'bn' ? 'Google Drive Income Proof ফোল্ডার' : 'Official Income Proof (Drive)'}
                </a>
              </li>
            </ul>

            <div className="pt-1.5 space-y-1.5">
              <span className="block text-xs text-slate-400">
                {lang === 'bn' ? 'পেমেন্ট (Send Money):' : 'Payment (Send Money):'}
              </span>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs">
                <span className="flex gap-1">
                  <span className="rounded bg-[#E2136E] px-1.5 py-0.5 font-latin font-bold text-white">bKash</span>
                  <span className="rounded bg-[#F6921E] px-1.5 py-0.5 font-latin font-bold text-white">Nagad</span>
                </span>
                <span className="font-latin font-bold text-white">{settings.bkashNagadNumber}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs">
                <span className="rounded bg-[#8C3494] px-1.5 py-0.5 font-latin font-bold text-white">Rocket</span>
                <span className="font-latin font-bold text-white">{settings.rocketNumber}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Explicit Client-Requested "Created by Kawsar" Signature Bar */}
      <div className="border-t border-white/10 bg-[#04060D] px-4 pt-5 pb-20 sm:pb-5 lg:pl-6 lg:pr-48">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row text-xs sm:text-sm">
          <p className="text-slate-400 text-center sm:text-left">
            © {new Date().getFullYear()}{' '}
            <strong className="text-white">
              {lang === 'bn'
                ? 'স্বর্ণা আইটি একাডেমি | SORNA IT ACADEMY (SIA)'
                : 'SORNA IT ACADEMY (SIA)'}
            </strong>{' '}
            — {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All Rights Reserved.'}
          </p>

          {/* Styled "Created by Kawsar" badge explicitly requested by client at 10:48–10:56 */}
          <div className="sm:mr-36 lg:mr-0 inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-gradient-to-r from-[#0B6AB8]/25 via-[#F37820]/20 to-[#E31E24]/25 px-4 py-1.5 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#F37820]" />
            <span className="font-latin text-xs sm:text-[13px] font-bold tracking-wide text-white">
              Created by <span className="text-amber-300 font-extrabold">Kawsar</span>
            </span>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Support Group Button */}
      <a
        href={settings.whatsappGroupUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-xl shadow-emerald-950/30 hover:bg-emerald-400 transition-transform hover:scale-105"
        aria-label="Join SIA WhatsApp Support Group"
      >
        <MessageCircle className="h-5 w-5 fill-slate-950/10" />
        <span className="hidden sm:inline">{lang === 'bn' ? 'WhatsApp সাপোর্ট' : 'WhatsApp Support'}</span>
      </a>
    </footer>
  );
};
