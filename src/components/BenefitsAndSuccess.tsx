import React, { useState } from 'react';
import {
  CheckCircle2,
  Play,
  Star,
  Bell,
  Video,
  Headphones,
  MonitorCheck,
  Users,
  Film,
  Briefcase,
  Award,
  Code2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { ActivePage, Lang, NoticeItem, PublicVideoItem, SiteSettings } from '../types';

interface BenefitsAndSuccessProps {
  lang: Lang;
  settings: SiteSettings;
  successVideos: PublicVideoItem[];
  notices: NoticeItem[];
  onNavigate: (page: ActivePage) => void;
}

export const BenefitsAndSuccess: React.FC<BenefitsAndSuccessProps> = ({
  lang,
  settings,
  successVideos,
  notices,
  onNavigate,
}) => {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  // Strictly show ONLY 3 curated videos on the homepage per client instruction (03:07–03:17)
  const homeVideos = successVideos.slice(0, 3);

  const courseBenefits = [
    {
      bn: 'প্রতি মাসে ২টি নতুন লাইভ ব্যাচ এবং সরাসরি Google Meet-এ ইন্টারেক্টিভ ক্লাস।',
      en: '2 live batches every month with interactive sessions hosted on Google Meet.',
    },
    {
      bn: 'ফাইভার বা মার্কেটপ্লেসের ওপর নির্ভর না করে নিজস্ব YouTube চ্যানেল ও Facebook পেজ মনিটাইজেশন করে স্থায়ী আয়।',
      en: 'Build sustainable income from your own YouTube channels & Facebook pages without marketplace dependency.',
    },
    {
      bn: 'UltraViewer সফটওয়্যারের মাধ্যমে মেন্টর কর্তৃক সরাসরি ১-১ পিসি রিমোট সাপোর্ট।',
      en: 'Direct 1-on-1 remote PC troubleshooting via UltraViewer whenever you get stuck.',
    },
    {
      bn: 'ফেসবুক পেজ ও হোয়াটসঅ্যাপে দ্রুত উত্তরের জন্য ডেডিকেটেড সাপোর্ট টিম।',
      en: 'Dedicated support staff answering student queries across Facebook Page & WhatsApp.',
    },
    {
      bn: 'প্রতিটি ক্লাস শেষে স্টুডেন্ট ড্যাশবোর্ডে আজীবন মেয়াদে এইচডি রেকর্ডেড ভিডিও ব্যাকআপ।',
      en: 'Lifetime HD recorded video backups unlocked inside your personal Student Portal.',
    },
    {
      bn: 'Google AdSense, চিঠির PIN ভেরিফিকেশন, US Tax ফর্ম এবং লোকাল ব্যাংক অ্যাকাউন্ট সেটআপে পূর্ণ সহায়তা।',
      en: 'End-to-end help with Google AdSense, postal PIN verification, US Tax forms & bank setup.',
    },
    {
      bn: 'কোর্স শেষে প্রাইভেট গ্রুপ তৈরি করে টিমভিত্তিক কাজের মাধ্যমে $2K–$5K মাসিক ইনকাম প্ল্যানিং।',
      en: 'Post-course private team formation and task distribution targeting $2K–$5K monthly revenue.',
    },
    {
      bn: 'অনলাইন MCQ পরীক্ষা, অটোমেটেড মার্কশিট ও অনলাইনে ভেরিফাইযোগ্য প্রফেশনাল সার্টিফিকেট।',
      en: 'Online MCQ assessments, automated marksheets, and verifiable completion certificates.',
    },
  ];

  const writtenReviews = [
    {
      name: { bn: 'মাহমুদুল হাসান', en: 'Mahmudul Hasan' },
      role: { bn: 'ব্যাচ ০৮ · ইউটিউব এআই অ্যানিমেশন', en: 'Batch 08 · AI Video Animation' },
      quote: {
        bn: 'শুরুতে আমি একদম নতুন ছিলাম। মাস্টার প্রম্পট আর ১১ল্যাবস ভয়েস সেটআপ শেখার পর আমার কার্টুন চ্যানেল ২ মাসেই মনিটাইজ হয়েছে। UltraViewer সাপোর্ট সত্যিই অসাধারণ।',
        en: 'I started as a complete beginner. With the Master Prompt workflow and UltraViewer support, my AI cartoon channel achieved monetization within 2 months.',
      },
    },
    {
      name: { bn: 'সাদিয়া আফরিন', en: 'Sadia Afrin' },
      role: { bn: 'ব্যাচ ০৯ · ফেসবুক মনিটাইজেশন', en: 'Batch 09 · Facebook Monetization' },
      quote: {
        bn: 'ফেসবুক পেজে বারবার Inauthentic Content সমস্যা আসছিল। ক্লাসের গাইডলাইন মেনে কাজ করায় পেজ মনিটাইজ হয়েছে এবং এখন নিয়মিত রিলস ও লং ভিডিও থেকে আয় করছি।',
        en: 'I struggled with Facebook policy issues before joining. Following the exact Reels & originality workflow resolved everything and unlocked payouts.',
      },
    },
    {
      name: { bn: 'তানভীর আহমেদ', en: 'Tanvir Ahmed' },
      role: { bn: 'ব্যাচ ১১ · ওয়েব ডিজাইন ও অটোমেশন', en: 'Batch 11 · Web & Automation' },
      quote: {
        bn: 'কাউসার ভাইয়ের ক্লাসে যেভাবে প্র্যাকটিক্যাল প্রজেক্ট ও লাইভ হোস্টিং ডিপ্লয়মেন্ট দেখানো হয়, তা অন্য কোথাও পাইনি। নিজের পোর্টফোলিও সাইট নিজেই বানিয়ে ফেলেছি।',
        en: 'Kawsar Bhai teaches real production projects and live hosting step by step. I built and deployed my own full client website during the batch.',
      },
    },
  ];

  // Customized "আমাদের সেবা সমূহ" placed at the very end/bottom of the homepage (02:01–02:35)
  const ourServices = [
    {
      icon: Video,
      color: 'text-[#E31E24] bg-red-50',
      title: { bn: 'ইন্টারেক্টিভ লাইভ ক্লাস', en: 'Interactive Live Classes' },
      desc: {
        bn: 'প্রতি মাসে ২টি নতুন ব্যাচে আপডেটেড সিলেবাস অনুযায়ী হাতে-কলমে লাইভ প্রশিক্ষণ।',
        en: 'Hands-on live classes across 2 monthly batches following the latest platform updates.',
      },
    },
    {
      icon: Headphones,
      color: 'text-[#0B6AB8] bg-blue-50',
      title: { bn: '২৪ ঘণ্টা ডেডিকেটেড সাপোর্ট', en: '24/7 Dedicated Support' },
      desc: {
        bn: 'ফেসবুক পেজ, হোয়াটসঅ্যাপ ও স্টুডেন্ট কমিউনিটিতে আমাদের সাপোর্ট টিমের সার্বক্ষণিক সহায়তা।',
        en: 'Round-the-clock guidance from our dedicated support team via Facebook & WhatsApp.',
      },
    },
    {
      icon: Users,
      color: 'text-emerald-600 bg-emerald-50',
      title: { bn: 'সরাসরি Google Meet সাপোর্ট', en: 'Live Google Meet Support' },
      desc: {
        bn: 'যেকোনো জটিল বিষয়ে সরাসরি Google Meet-এ যুক্ত হয়ে প্রশ্নোত্তর ও লাইভ প্রবলেম সলভিং।',
        en: 'Live screen-sharing and direct Q&A troubleshooting sessions over Google Meet.',
      },
    },
    {
      icon: MonitorCheck,
      color: 'text-[#F37820] bg-orange-50',
      title: { bn: '১-১ UltraViewer রিমোট সহায়তা', en: '1-on-1 UltraViewer Help' },
      desc: {
        bn: 'সফটওয়্যার সেটআপ, OBS কনফিগারেশন বা অ্যাডসেন্স আবেদনে সরাসরি আপনার পিসিতে সাপোর্ট।',
        en: 'Direct remote desktop assistance via UltraViewer for software, OBS & AdSense setup.',
      },
    },
    {
      icon: Film,
      color: 'text-purple-600 bg-purple-50',
      title: { bn: 'ক্লাস শেষে আজীবন রেকর্ডেড ভিডিও', en: 'Lifetime Recorded Videos' },
      desc: {
        bn: 'স্টুডেন্ট ড্যাশবোর্ডে প্রতিটি ক্লাসের এইচডি রেকর্ডেড ভিডিও আজীবন দেখার নিশ্চয়তা।',
        en: 'Watch and rewatch HD recordings of every class inside your portal forever.',
      },
    },
    {
      icon: Briefcase,
      color: 'text-teal-600 bg-teal-50',
      title: { bn: 'প্রাইভেট টিম ওয়ার্ক ও ইনকাম প্ল্যান', en: 'Private Team Income System' },
      desc: {
        bn: 'কোর্স শেষে প্রাইভেট গ্রুপে যুক্ত হয়ে দলগতভাবে বড় চ্যানেল ও পেজ প্রজেক্টে কাজের সুযোগ।',
        en: 'Join post-course private teams with structured task distribution and revenue goals.',
      },
    },
  ];

  return (
    <div className="space-y-20 py-10">
      {/* 1. আমাদের কোর্স করার সুবিধা গুলো হলো */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">
                {lang === 'bn'
                  ? 'আমাদের কোর্স করার সুবিধাগুলো হলো'
                  : 'Why Learn With Sorna IT Academy'}
              </h2>
              <p className="mt-2 text-base text-slate-600">
                {lang === 'bn'
                  ? 'স্বর্ণা আইটি একাডেমি আপনাকে শুধু থিওরি নয়, বাস্তব ইনকাম ও চ্যানেল মনিটাইজেশন পর্যন্ত হাতে ধরে এগিয়ে নিয়ে যায়।'
                  : 'Practical mentorship engineered around real channel monetization, automation, and sustainable digital careers.'}
              </p>

              <ul className="mt-6 space-y-3.5">
                {courseBenefits.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#0B6AB8]" />
                    <span className="text-[15px] text-slate-700 leading-relaxed">{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <img
                  src="./assets/creator-studio.jpg"
                  alt="Sorna IT Studio Setup"
                  className="h-64 w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                  <div className="text-xl font-extrabold text-[#0B6AB8]">100%</div>
                  <div className="mt-0.5 text-xs font-semibold text-slate-700">
                    {lang === 'bn' ? 'প্র্যাকটিক্যাল প্রজেক্ট গাইডলাইন' : 'Hands-on Practical Workflow'}
                  </div>
                </div>
                <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-4">
                  <div className="text-xl font-extrabold text-[#F37820]">1-on-1</div>
                  <div className="mt-0.5 text-xs font-semibold text-slate-700">
                    {lang === 'bn' ? 'UltraViewer ও Meet সাপোর্ট' : 'UltraViewer & Meet Support'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. শিক্ষার্থীদের সফলতা ও ইনকাম প্রুফ (Strictly 3 Videos + More Button!) */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1 text-amber-500 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">
            {lang === 'bn'
              ? 'শিক্ষার্থীদের সফলতা ও মনিটাইজেশন প্রুফ'
              : 'Student Success & Monetization Proof'}
          </h2>
          <p className="mt-2 text-base text-slate-600">
            {lang === 'bn'
              ? 'আমাদের প্রশিক্ষণ নিয়ে শিক্ষার্থীরা কীভাবে নিজেদের চ্যানেল, পেজ ও প্রজেক্ট থেকে সফলভাবে আয় করছেন দেখুন।'
              : 'Watch real student journeys across YouTube AdSense, Facebook monetization, and digital projects.'}
          </p>
        </div>

        {/* 3 Clean Video Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {homeVideos.map((vid) => {
            const isPlaying = playingVideoId === vid.id;
            return (
              <div
                key={vid.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg"
              >
                <div className="relative aspect-video bg-slate-950">
                  {isPlaying ? (
                    <iframe
                      src={vid.youtubeUrl}
                      title={vid.title[lang]}
                      className="h-full w-full border-0"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingVideoId(vid.id)}
                      className="group relative flex h-full w-full flex-col justify-between overflow-hidden bg-slate-950 p-4 text-left text-white"
                    >
                      {vid.thumbnailUrl && (
                        <img
                          src={vid.thumbnailUrl}
                          alt={vid.title[lang]}
                          className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/60" />

                      <div className="relative z-10 flex items-center justify-between w-full">
                        <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#0B6AB8] shadow">
                          SIA INCOME PROOF
                        </span>
                        <span className="rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[11px] font-bold text-slate-950 shadow">
                          {vid.metricBadge[lang]}
                        </span>
                      </div>

                      <div className="relative z-10 my-auto flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E31E24] text-white shadow-xl shadow-red-600/50 transition-transform group-hover:scale-110">
                          <Play className="ml-0.5 h-6 w-6 fill-white" />
                        </span>
                      </div>

                      <p className="relative z-10 text-xs font-semibold text-white/95 line-clamp-1 drop-shadow">
                        {vid.studentOrTopic[lang]}
                      </p>
                    </button>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="text-[15px] font-bold text-slate-900 leading-snug">
                    {vid.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{vid.studentOrTopic[lang]}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean "More" Button + Official Google Drive Income Proof Folder */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('success')}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0B6AB8] bg-white px-6 py-3 text-sm font-bold text-[#0B6AB8] hover:bg-[#0B6AB8] hover:text-white transition-colors"
          >
            <span>
              {lang === 'bn'
                ? `আরও সফলতার ভিডিও দেখুন (${successVideos.length}টি ভিডিও)`
                : `View More Income Proof Videos (${successVideos.length} Videos)`}
            </span>
          </button>

          <a
            href={settings.incomeProofDriveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-500 transition-colors"
          >
            <span>
              {lang === 'bn'
                ? 'Google Drive-এ সকল Income Proof দেখুন'
                : 'Open Official Income Proof Folder (Google Drive)'}
            </span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Written Student Feedback Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {writtenReviews.map((rev, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">“{rev.quote[lang]}”</p>
              <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 font-bold text-[#0B6AB8]">
                  {rev.name.en.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">{rev.name[lang]}</div>
                  <div className="text-xs text-slate-500">{rev.role[lang]}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Mentor Panel & Notice Board Split Section */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Mentors */}
          <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              {lang === 'bn' ? 'আমাদের অভিজ্ঞ মেন্টর প্যানেল' : 'Meet Our Lead Mentors'}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {lang === 'bn'
                ? 'বাস্তব কাজের অভিজ্ঞতাসম্পন্ন মেন্টরদের সরাসরি গাইডলাইনে প্রতিটি ব্যাচ পরিচালিত হয়।'
                : 'Every batch is led directly by practicing monetization specialists and software engineers.'}
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B6AB8] to-[#084b82] text-white shadow">
                  <Award className="h-7 w-7" />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-[#F37820]">
                    {lang === 'bn' ? 'ফাউন্ডার ও প্রধান প্রশিক্ষক' : 'Founder & Lead Instructor'}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900">
                    {lang === 'bn'
                      ? 'স্বর্ণা আইটি ফাউন্ডার ও মনিটাইজেশন মেন্টর'
                      : 'Sorna IT Founder & Monetization Lead'}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {lang === 'bn'
                      ? 'YouTube & Facebook AI Video Animation, Monetization, Suno AI, Live Streaming ও AdSense স্পেশালিস্ট (২০২৬ সালেই ২২০+ শিক্ষার্থীকে প্রশিক্ষণ প্রদান)।'
                      : 'Specialist in YouTube & Facebook AI Video Animation, Monetization, Live Streaming & AdSense (220+ students trained in 2026).'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow">
                  <Code2 className="h-7 w-7" />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    {lang === 'bn' ? 'টেক ও কোডিং মেন্টর' : 'Tech & Coding Instructor'}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900">
                    {lang === 'bn' ? 'কাউসার (Kawsar)' : 'Kawsar'}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {lang === 'bn'
                      ? 'মডার্ন ওয়েব ডিজাইন, ফুল-স্ট্যাক কোডিং, ২ডি/থ্রিডি গেম ডেভেলপমেন্ট এবং n8n এআই ওয়ার্কফ্লো অটোমেশন ইন্সট্রাক্টর।'
                      : 'Instructor for Modern Web Design, Full-Stack Coding, 2D/3D Game Making, and n8n AI Workflow Automation.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Notice Board */}
          <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-[#F37820]" />
                <h2 className="text-2xl font-bold text-slate-900">
                  {lang === 'bn' ? 'অফিসিয়াল নোটিশ বোর্ড' : 'Official Notice Board'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('notices')}
                className="text-xs font-bold text-[#0B6AB8] hover:underline"
              >
                {lang === 'bn' ? 'সকল নোটিশ' : 'All Notices'}
              </button>
            </div>

            <div className="mt-5 space-y-3 flex-1">
              {notices.slice(0, 3).map((nt) => (
                <div
                  key={nt.id}
                  className={`rounded-2xl border-l-4 p-4 ${
                    nt.important
                      ? 'border-l-[#E31E24] bg-red-50/40 border border-red-100'
                      : 'border-l-[#0B6AB8] bg-slate-50 border border-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-bold text-slate-700 inline-flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-[#F37820]" />
                      {nt.important
                        ? lang === 'bn'
                          ? 'জরুরি ঘোষণা'
                          : 'Priority Update'
                        : lang === 'bn'
                        ? 'একাডেমি নোটিশ'
                        : 'Academy Update'}
                    </span>
                    <span className="font-latin">{nt.date}</span>
                  </div>
                  <h3 className="mt-1 text-sm sm:text-[15px] font-bold text-slate-900">
                    {nt.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 line-clamp-2">
                    {nt.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. VERY END OF HOMEPAGE: আমাদের সেবা সমূহ (Explicit Client Placement Instruction 02:29–02:35) */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6 pb-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">
            {lang === 'bn' ? 'আমাদের সেবা সমূহ' : 'Our Core Student Services'}
          </h2>
          <p className="mt-2 text-base text-slate-600">
            {lang === 'bn'
              ? 'ভর্তি হওয়ার পর থেকে শুরু করে প্রথম অনলাইন ইনকাম পর্যন্ত আমাদের প্রতিটি সেবা আপনার পাশে থাকবে।'
              : 'Customized end-to-end support services designed around every Sorna IT Academy student.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ourServices.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0B6AB8]/40 hover:shadow-md"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${srv.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{srv.title[lang]}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{srv.desc[lang]}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
