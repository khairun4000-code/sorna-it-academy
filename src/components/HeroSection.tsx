import React from 'react';
import {
  GraduationCap,
  BookOpen,
  Sparkles,
  PlayCircle,
  Facebook,
  Radio,
  Film,
  ShieldCheck,
  Users,
  CalendarClock,
  Award,
  MessageCircle,
} from 'lucide-react';
import { ActivePage, CourseCategory, Lang, SiteSettings } from '../types';

interface HeroSectionProps {
  lang: Lang;
  settings: SiteSettings;
  onSelectCategory: (cat: CourseCategory) => void;
  onNavigate: (page: ActivePage, categoryFilter?: CourseCategory) => void;
  onOpenBookFreeModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  settings,
  onSelectCategory,
  onNavigate,
  onOpenBookFreeModal,
}) => {
  const quickTracks: {
    cat: CourseCategory;
    label: { bn: string; en: string };
    sub: { bn: string; en: string };
    accentBorder: string;
    pillBg: string;
    Icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      cat: 'ai-content',
      label: { bn: 'YouTube Monetization', en: 'YouTube Monetization' },
      sub: { bn: 'কোর্স ০১ · অ্যাডসেন্স ও এসইও', en: 'Course 01 · YPP & SEO' },
      accentBorder: 'hover:border-red-400/80',
      pillBg: 'from-[#E31E24] to-rose-600',
      Icon: PlayCircle,
    },
    {
      cat: 'ai-content',
      label: { bn: 'Facebook Monetization', en: 'Facebook Monetization' },
      sub: { bn: 'কোর্স ০২ · রিলস ও পেআউট', en: 'Course 02 · Reels & Ads' },
      accentBorder: 'hover:border-sky-400/80',
      pillBg: 'from-[#0B6AB8] to-blue-600',
      Icon: Facebook,
    },
    {
      cat: 'marketing-live',
      label: { bn: 'Football & Cricket Live', en: 'Football & Cricket Live' },
      sub: { bn: 'কোর্স ০৩ · IPL, BPL, PPL, SPL', en: 'Course 03 · IPL, BPL, PPL, SPL' },
      accentBorder: 'hover:border-rose-400/80',
      pillBg: 'from-rose-600 to-pink-600',
      Icon: Radio,
    },
    {
      cat: 'ai-content',
      label: { bn: '2D & 3D Animation Cartoons', en: '2D & 3D Animation Cartoons' },
      sub: { bn: 'কোর্স ০৪ · কার্টুন ক্রিয়েশন', en: 'Course 04 · Cartoons Creation' },
      accentBorder: 'hover:border-purple-400/80',
      pillBg: 'from-purple-600 to-fuchsia-600',
      Icon: Film,
    },
    {
      cat: 'marketing-live',
      label: { bn: 'US Copyright Course', en: 'US Copyright Course' },
      sub: { bn: 'কোর্স ০৫ · কপিরাইট ও কোডিং', en: 'Course 05 · US Copyright' },
      accentBorder: 'hover:border-emerald-400/80',
      pillBg: 'from-emerald-500 to-teal-600',
      Icon: ShieldCheck,
    },
    {
      cat: 'ai-content',
      label: { bn: 'AI Course (VO3 Video)', en: 'AI Course (VO3 Video)' },
      sub: { bn: 'কোর্স ০৬ · Short Films & Movie', en: 'Course 06 · AI Movie & Drama' },
      accentBorder: 'hover:border-amber-400/80',
      pillBg: 'from-[#F37820] to-amber-500',
      Icon: Sparkles,
    },
  ];

  const scrollToCoursesWithCat = (cat: CourseCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('sia-courses-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('courses', cat);
    }
  };

  return (
    <section className="relative">
      {/* Dark Cosmic Horizon Stage */}
      <div className="sia-cosmic-stage sia-starfield pt-12 pb-24 sm:pt-16 sm:pb-28 text-white">
        <div className="sia-horizon-arc" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-6">
          {/* Status Pill */}
          <div className="mx-auto flex max-w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs sm:text-sm font-medium text-slate-200 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{settings.batchStatusNote[lang]}</span>
          </div>

          {/* Center Authoritative Headline */}
          <div className="mx-auto mt-6 max-w-4xl text-center">
            <h1 className="text-3xl font-bold leading-[1.2] tracking-tight sm:text-5xl lg:text-[56px]">
              {lang === 'bn'
                ? 'দক্ষতা অর্জন করুন, অনলাইনে নিজের স্থায়ী আয়ের ক্যারিয়ার গড়ুন'
                : 'Master High-Income Digital Skills & Build Your Own Media Career'}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
              {lang === 'bn'
                ? 'স্বর্ণা আইটি একাডেমি (SIA)-তে YouTube ও Facebook Monetization, Football & Cricket Live Secret (IPL, BPL, PPL, SPL), 2D & 3D Animation Cartoons, US Copyright এবং VO3 AI Video Generation (Short Films, AI Movie, AI Drama, AI Story) শিখুন সরাসরি মেন্টরদের তত্ত্বাবধানে।'
                : 'Hands-on training in YouTube & Facebook Monetization, Football & Cricket Live Secret (IPL, BPL, PPL, SPL), 2D & 3D Animation Cartoons, US Copyright, and VO3 AI Video Generation (Short Films, AI Movies, AI Dramas, AI Stories).'}
            </p>

            {/* Primary Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToCoursesWithCat('all')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E31E24] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-red-950/50 hover:bg-[#c8191e] transition-colors"
              >
                <GraduationCap className="h-5 w-5" />
                <span>{lang === 'bn' ? 'এখনই ভর্তি হন' : 'Enroll Now'}</span>
              </button>

              <a
                href={settings.whatsappGroupUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-5 py-3.5 text-sm sm:text-base font-bold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{lang === 'bn' ? 'WhatsApp সাপোর্ট গ্রুপে জয়েন করুন' : 'Join WhatsApp Support Group'}</span>
              </a>

              <button
                type="button"
                onClick={onOpenBookFreeModal}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-5 py-3.5 text-sm sm:text-base font-bold text-white backdrop-blur-sm hover:bg-white/15 transition-colors"
              >
                <BookOpen className="h-5 w-5 text-[#F37820]" />
                <span>{lang === 'bn' ? 'ফ্রি ওরিয়েন্টেশন বুক করুন' : 'Book Free Orientation'}</span>
              </button>
            </div>
          </div>

          {/* 6 Interactive Track Cards (10MS-inspired clean dark bordered track selectors) */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {quickTracks.map((track, idx) => {
              const Icon = track.Icon;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToCoursesWithCat(track.cat)}
                  className={`group flex flex-col items-center rounded-2xl border border-white/15 bg-[#0C1324]/90 p-4 text-center backdrop-blur-md transition-all duration-200 hover:-translate-y-1 ${track.accentBorder}`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${track.pillBg} text-white shadow-md`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-white group-hover:text-amber-200 transition-colors">
                    {track.label[lang]}
                  </h3>
                  <p className="mt-1 text-[11.5px] text-slate-400">{track.sub[lang]}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Elevated 4-Column Achievement Metrics Bar */}
      <div className="relative z-20 mx-auto -mt-12 max-w-6xl px-4 lg:px-6">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-900/5 md:grid-cols-4 sm:p-7">
          <div className="flex items-center gap-3.5 border-b border-slate-100 pb-3 md:border-b-0 md:border-r md:pb-0 md:pr-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0B6AB8]">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">{settings.stats.students2026}</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500">
                {lang === 'bn' ? '২০২৬ ব্যাচের শিক্ষার্থী' : 'Trained in 2026 Alone'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 border-b border-slate-100 pb-3 md:border-b-0 md:border-r md:pb-0 md:pr-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#F37820]">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">{settings.stats.totalModules}</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500">
                {lang === 'bn' ? 'প্র্যাকটিক্যাল AI ও টেক মডিউল' : 'Practical AI & Tech Modules'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 md:border-r md:border-slate-100 md:pr-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#E31E24]">
              <CalendarClock className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">{settings.stats.monthlyBatches}</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500">
                {lang === 'bn' ? 'নতুন লাইভ মেন্টরশিপ ব্যাচ' : 'Live Mentorship Batches'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <div className="font-latin text-2xl sm:text-3xl font-extrabold text-slate-900">
                {settings.stats.incomeTarget}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500">
                {lang === 'bn' ? 'গ্রুপভিত্তিক টিম ইনকাম রোডম্যাপ' : 'Group Team Income Target'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
