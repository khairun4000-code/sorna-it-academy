import React from 'react';
import {
  Video,
  MonitorSmartphone,
  Headphones,
  FileCheck2,
  ClipboardCheck,
  Users2,
  Play,
  CalendarCheck,
  Sparkles,
  Laptop,
  MapPin,
} from 'lucide-react';
import { ActivePage, Lang, PublicVideoItem } from '../types';

interface HybridShowcaseProps {
  lang: Lang;
  demoVideos: PublicVideoItem[];
  onOpenBookFreeModal: () => void;
  onNavigate: (page: ActivePage) => void;
}

export const HybridShowcase: React.FC<HybridShowcaseProps> = ({
  lang,
  demoVideos,
  onOpenBookFreeModal,
  onNavigate,
}) => {
  const bentoItems = [
    {
      icon: Video,
      accent: 'from-[#F37820] to-[#E31E24]',
      title: {
        bn: 'সাপ্তাহিক ইন্টারেক্টিভ লাইভ ক্লাস',
        en: 'Weekly Interactive Live Classes',
      },
      desc: {
        bn: 'প্রতি মাসে ২টি নতুন ব্যাচ। সরাসরি মেন্টরের সাথে স্ক্রিন শেয়ার করে বাস্তব প্রজেক্ট ভিত্তিক লাইভ ক্লাস।',
        en: '2 new batches every month with live screen-shared practical sessions led directly by mentors.',
      },
    },
    {
      icon: MonitorSmartphone,
      accent: 'from-[#0B6AB8] to-sky-500',
      title: {
        bn: 'ক্লাস মিস? আজীবন রেকর্ডেড ক্লাস ব্যাকআপ!',
        en: 'Lifetime Recorded Class Access',
      },
      desc: {
        bn: 'প্রতিটি লাইভ ক্লাস শেষে স্টুডেন্ট পোর্টালে এইচডি রেকর্ডেড ভিডিও যুক্ত হয়, যা আজীবন যতবার খুশি দেখা যাবে।',
        en: 'Every session is archived in HD inside your Student Portal with lifetime replay access.',
      },
    },
    {
      icon: Laptop,
      accent: 'from-emerald-500 to-teal-600',
      title: {
        bn: '১-১ UltraViewer রিমোট সাপোর্ট সিস্টেম',
        en: '1-on-1 UltraViewer Direct Support',
      },
      desc: {
        bn: 'সফটওয়্যার ইনস্টল, OBS কনফিগ বা মনিটাইজেশন সেটআপে আটকে গেলে UltraViewer দিয়ে সরাসরি পিসিতে সমাধান।',
        en: 'Stuck on software setup or AdSense? Mentors connect directly via UltraViewer to fix it hands-on.',
      },
    },
    {
      icon: FileCheck2,
      accent: 'from-amber-500 to-orange-600',
      title: {
        bn: 'মাস্টার প্রম্পট সিস্টেম ও প্রিমিয়াম রিসোর্স',
        en: 'Master Prompt Pack & AI Toolkits',
      },
      desc: {
        bn: 'ভাইরাল AI কার্টুন, শর্টস, সুনো মিউজিক এবং লং ভিডিও তৈরির রেডিমেড মাস্টার প্রম্পট ও গাইডলাইন।',
        en: 'Ready-to-use Master Prompt System for AI shorts, cartoons, Suno tracks, and 1-hour documentaries.',
      },
    },
    {
      icon: ClipboardCheck,
      accent: 'from-purple-600 to-indigo-600',
      title: {
        bn: 'অনলাইন MCQ পরীক্ষা ও ভেরিফায়েড মার্কশিট',
        en: 'Online MCQ Exams & Verified Marksheet',
      },
      desc: {
        bn: 'স্টুডেন্ট পোর্টালে মডিউল ভিত্তিক অনলাইন পরীক্ষা, অটোমেটিক গ্রেডিং মার্কশিট এবং ভেরিফায়েড সার্টিফিকেট।',
        en: 'Module quizzes inside the Student Portal with instant GPA grading and verifiable certificates.',
      },
    },
    {
      icon: Users2,
      accent: 'from-rose-600 to-red-600',
      title: {
        bn: 'প্রাইভেট গ্রুপ ও $2K–$5K টিম ইনকাম প্ল্যান',
        en: 'Private Group & $2K–$5K Team Work',
      },
      desc: {
        bn: 'কোর্স শেষে সেরা শিক্ষার্থীদের নিয়ে প্রাইভেট টিম গঠন, টাস্ক ডিস্ট্রিবিউশন ও গ্রুপভিত্তিক আয়ের সুযোগ।',
        en: 'Post-course private team onboarding, batch winner awards, and structured monthly income planning.',
      },
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* 1. Hybrid Online + Offline Center Rounded Dark Showcase Container */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="sia-emerald-vault overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12 text-white">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {lang === 'bn'
                    ? 'শেখার সেরা সুযোগ অনলাইন ও অফলাইন দু’জায়গাতেই'
                    : 'Seamless Hybrid Learning — Online & Offline Mentorship'}
                </span>
              </span>

              <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
                {lang === 'bn'
                  ? 'ঘরে বসে অনলাইনে কিংবা সরাসরি মেন্টরশিপে — নিজের গতিতে দক্ষ হয়ে উঠুন'
                  : 'Learn From Home via Live Studio or Book an Interactive Mentorship Session'}
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {lang === 'bn'
                  ? 'স্বর্ণা আইটি একাডেমিতে আপনি বিশ্বের যেকোনো প্রান্ত থেকে Google Meet লাইভ ক্লাসরুমে যুক্ত হতে পারেন, অথবা আমাদের ফ্রি ওরিয়েন্টেশন ও অফলাইন গাইডলাইন সেশনে অংশ নিয়ে সরাসরি ক্যারিয়ার রোডম্যাপ বুঝে নিতে পারেন।'
                  : 'Join live interactive classes from anywhere via our integrated Google Meet Classroom, or reserve a free orientation & direct mentorship counselling session.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                    <Headphones className="h-4 w-4" />
                    <span>{lang === 'bn' ? 'অনলাইন লাইভ ব্যাচ' : 'Online Live Batches'}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    {lang === 'bn'
                      ? 'রাত ৯টায় লাইভ ক্লাস + পোর্টালে আজীবন রেকর্ড ভিডিও ও ১-১ UltraViewer সাপোর্ট।'
                      : 'Evening live sessions + lifetime portal recordings & 1-on-1 UltraViewer help.'}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <MapPin className="h-4 w-4" />
                    <span>{lang === 'bn' ? 'সরাসরি ওরিয়েন্টেশন ও কাউন্সেলিং' : '1-1 Career Counselling'}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    {lang === 'bn'
                      ? 'ভর্তির আগে ফ্রি ডেমো ও ১-১ ক্যারিয়ার কাউন্সেলিং সেশন বুক করার সুবিধা।'
                      : 'Book a free orientation class & 1-on-1 roadmap session before enrolling.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenBookFreeModal}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition-colors"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>
                    {lang === 'bn'
                      ? 'ফ্রি ক্লাস ও কাউন্সেলিং বুক করুন'
                      : 'Book a Free Orientation Class'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('demo')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/15 transition-colors"
                >
                  <Play className="h-4 w-4 text-[#F37820]" />
                  <span>{lang === 'bn' ? 'সকল ফ্রি ডেমো ভিডিও' : 'Watch All Demo Videos'}</span>
                </button>
              </div>
            </div>

            {/* Editorial Photography Collage */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-lg sm:col-span-2">
                <img
                  src="./assets/classroom-bd.jpg"
                  alt="Sorna IT Academy Interactive Mentorship"
                  className="h-56 sm:h-64 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900">
                <img
                  src="./assets/creator-studio.jpg"
                  alt="AI Video & Digital Monetization Studio"
                  className="h-36 w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-4">
                <span className="text-xs font-bold text-amber-300">
                  {lang === 'bn' ? 'সবার জন্য উন্মুক্ত ডেমো' : 'Open Demo Preview'}
                </span>
                <p className="text-sm font-bold text-white line-clamp-2">
                  {demoVideos[0]?.title[lang] ||
                    (lang === 'bn'
                      ? 'কীভাবে AI কার্টুন ও ভয়েসওভার তৈরি করে আয় করবেন'
                      : 'How to Build & Monetize AI Animation Channels')}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('demo')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:underline"
                >
                  <Play className="h-3.5 w-3.5 fill-emerald-300" />
                  <span>{lang === 'bn' ? 'এখনই প্লে করুন' : 'Watch Free Lesson'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 6-Card Bento Grid: অনলাইন ব্যাচের শিক্ষার্থীরা যা পাচ্ছে */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="sia-dark-vault rounded-3xl p-6 sm:p-10 lg:p-12 text-white">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl sm:text-4xl font-bold">
              {lang === 'bn'
                ? 'অনলাইন ব্যাচের শিক্ষার্থীরা যা পাচ্ছে'
                : 'Everything Included for Every Batch Student'}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300">
              {lang === 'bn'
                ? 'শুধু ভিডিও দেখা নয় — লাইভ ক্লাস, সরাসরি রিমোট সাপোর্ট, পরীক্ষা ও টিমওয়ার্কের মাধ্যমে পূর্ণাঙ্গ ক্যারিয়ার প্রস্তুতি।'
                : 'A complete ecosystem combining live mentorship, direct remote support, assessments, and team income tracks.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {bentoItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-lg`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title[lang]}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.desc[lang]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
