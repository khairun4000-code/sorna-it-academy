import React, { useState } from 'react';
import {
  Play,
  Award,
  CheckCircle2,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  Bell,
  X,
  Search,
  ShieldCheck,
  CalendarCheck,
  ArrowLeft,
  ExternalLink,
  Users,
} from 'lucide-react';
import {
  ActivePage,
  Lang,
  NoticeItem,
  PublicVideoItem,
  SiteSettings,
  StudentAccount,
} from '../types';

export const AboutPage: React.FC<{
  lang: Lang;
  settings: SiteSettings;
  onNavigate: (p: ActivePage) => void;
}> = ({ lang, settings, onNavigate }) => {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 lg:px-6 space-y-12">
        <div className="rounded-3xl bg-[#070B14] p-8 sm:p-12 text-white">
          <span className="inline-block rounded-full bg-[#F37820]/20 border border-[#F37820]/40 px-3.5 py-1 text-xs font-bold text-amber-300">
            SORNA IT ACADEMY (SIA)
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-bold leading-tight">
            {lang === 'bn'
              ? 'আমাদের সম্পর্কে — স্বর্ণা আইটি একাডেমি (SIA)'
              : 'About Sorna IT Academy (SIA)'}
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {lang === 'bn'
              ? 'স্বর্ণা আইটি একাডেমি (SIA) একটি আধুনিক ও ফলাফলমুখী ডিজিটাল স্কিল প্রশিক্ষণ প্রতিষ্ঠান। আমাদের মূল লক্ষ্য শিক্ষার্থীদের নিজস্ব YouTube চ্যানেল, Facebook পেজ, AI ভিডিও প্রোডাকশন, ডিজিটাল মার্কেটিং এবং মডার্ন কোডিং ও অটোমেশনের মাধ্যমে আত্মনির্ভরশীল অনলাইন ক্যারিয়ার গড়ে দেওয়া।'
              : 'Sorna IT Academy (SIA) is a modern practical digital training institute dedicated to helping students build independent online income careers through YouTube & Facebook AI media, Digital Marketing, Modern Web Coding, Game Making, and AI Automation.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-3xl border border-slate-200 shadow-md">
            <img
              src="./assets/classroom-bd.jpg"
              alt="Sorna IT Academy Mentorship"
              className="h-80 w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {lang === 'bn'
                ? 'কেন আমরা গতানুগতিক প্রতিষ্ঠানের চেয়ে আলাদা?'
                : 'What Makes Sorna IT Academy Different'}
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#0B6AB8]" />
                <span>
                  {lang === 'bn'
                    ? 'শুধুমাত্র ২০২৬ সালেই ২২০+ শিক্ষার্থীকে সফলভাবে হাতে-কলমে প্রশিক্ষণ প্রদান।'
                    : 'Over 220+ students trained hands-on in 2026 alone.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#0B6AB8]" />
                <span>
                  {lang === 'bn'
                    ? 'মার্কেটপ্লেসে বিডিংয়ের অপেক্ষায় না থেকে নিজস্ব কনটেন্ট, চ্যানেল ও পেজ মনিটাইজেশন সিস্টেম।'
                    : 'Focus on owning monetized digital channels and assets without freelance bidding dependency.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#0B6AB8]" />
                <span>
                  {lang === 'bn'
                    ? 'প্রতি মাসে ২টি নতুন ব্যাচ এবং প্ল্যাটফর্মের নতুন আপডেট অনুযায়ী নিয়মিত সিলেবাস আধুনিকায়ন।'
                    : '2 live batches every month with continuously updated modules matching platform algorithm changes.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#0B6AB8]" />
                <span>
                  {lang === 'bn'
                    ? 'Google Meet লাইভ সাপোর্ট, ১-১ UltraViewer পিসি সমাধান এবং ডেডিকেটেড সাপোর্ট টিম।'
                    : 'Direct Google Meet live support, 1-on-1 UltraViewer remote help, and dedicated support staff.'}
                </span>
              </li>
            </ul>

            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="rounded-xl bg-[#E31E24] px-6 py-3 text-sm font-bold text-white hover:bg-[#c8191e]"
              >
                {lang === 'bn' ? 'আমাদের কোর্সগুলো দেখুন' : 'Explore Courses'}
              </button>
              <a
                href={`tel:${settings.contactPhone}`}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-latin text-sm font-bold text-slate-800 hover:bg-slate-50"
              >
                📞 {settings.contactPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const VideoGalleryPage: React.FC<{
  lang: Lang;
  mode: 'success' | 'demo';
  videos: PublicVideoItem[];
  incomeProofDriveUrl?: string;
  onBackHome: () => void;
  onEnrollClick: () => void;
}> = ({ lang, mode, videos, incomeProofDriveUrl, onBackHome, onEnrollClick }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B6AB8] hover:underline mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === 'bn' ? 'হোমপেজে ফিরে যান' : 'Back to Home'}</span>
            </button>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              {mode === 'demo'
                ? lang === 'bn'
                  ? 'সবার জন্য উন্মুক্ত ফ্রি ডেমো ক্লাস'
                  : 'Free Open Demo Classes'
                : lang === 'bn'
                ? 'শিক্ষার্থীদের সকল সফলতা ও ইনকাম প্রুফ ভিডিও'
                : 'All Student Success & Monetization Stories'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {mode === 'success' && incomeProofDriveUrl && (
              <a
                href={incomeProofDriveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow hover:bg-emerald-500"
              >
                <span>{lang === 'bn' ? 'Google Drive ফোল্ডার খুলুন' : 'Open Google Drive Folder'}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={onEnrollClick}
              className="rounded-xl bg-[#E31E24] px-5 py-3 text-sm font-bold text-white shadow hover:bg-[#c8191e]"
            >
              {lang === 'bn' ? 'পছন্দের কোর্সে ভর্তি হন' : 'Enroll in a Course'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((vid) => {
            const active = playingId === vid.id;
            return (
              <div
                key={vid.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative aspect-video bg-slate-950">
                  {active ? (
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
                      onClick={() => setPlayingId(vid.id)}
                      className="group relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-slate-950 p-6 text-white"
                    >
                      {vid.thumbnailUrl && (
                        <img
                          src={vid.thumbnailUrl}
                          alt={vid.title[lang]}
                          className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-slate-950/50" />
                      <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#E31E24] shadow-xl transition-transform group-hover:scale-110">
                        <Play className="ml-0.5 h-6 w-6 fill-white" />
                      </span>
                      <span className="relative z-10 rounded-full bg-emerald-500/95 px-3 py-0.5 text-xs font-bold text-slate-950">
                        {vid.metricBadge[lang]}
                      </span>
                    </button>
                  )}
                </div>
                <div className="p-5">
                  <span className="inline-block rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-[#0B6AB8]">
                    {vid.metricBadge[lang]}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-slate-900 leading-snug">
                    {vid.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{vid.studentOrTopic[lang]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const NoticesPage: React.FC<{ lang: Lang; notices: NoticeItem[] }> = ({ lang, notices }) => (
  <section className="py-12 sm:py-16">
    <div className="mx-auto max-w-5xl px-4 lg:px-6 space-y-6">
      <div className="flex items-center gap-2.5">
        <Bell className="h-7 w-7 text-[#F37820]" />
        <h1 className="text-3xl font-bold text-slate-900">
          {lang === 'bn' ? 'অফিসিয়াল নোটিশ বোর্ড' : 'Official Academy Notice Board'}
        </h1>
      </div>

      <div className="space-y-4">
        {notices.map((nt, i) => (
          <div
            key={nt.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span className="font-bold text-[#0B6AB8]">#{i + 1}</span>
              <span className="font-latin font-semibold">{nt.date}</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">{nt.title[lang]}</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{nt.detail[lang]}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const ContactPage: React.FC<{
  lang: Lang;
  settings: SiteSettings;
  onOpenBookFreeModal: () => void;
}> = ({ lang, settings, onOpenBookFreeModal }) => (
  <section className="py-12 sm:py-16">
    <div className="mx-auto max-w-6xl px-4 lg:px-6 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
          {lang === 'bn' ? 'আমাদের সাথে যোগাযোগ করুন' : 'Contact Sorna IT Academy'}
        </h1>
        <p className="mt-2 text-slate-600 text-sm sm:text-base">
          {lang === 'bn'
            ? 'কোর্স, ভর্তি, পেমেন্ট অথবা ফ্রি ক্যারিয়ার গাইডলাইনের জন্য যেকোনো সময় কল বা মেসেজ করুন।'
            : 'Reach out anytime for admission assistance, batch schedules, or 1-on-1 career guidance.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Card 1: 24/7 Support & IT Details Phones + Exact Payment Numbers */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3">
          <Phone className="h-8 w-8 text-[#0B6AB8]" />
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'যোগাযোগ ও পেমেন্ট নম্বর' : 'Official Support & Payment Numbers'}
          </h3>
          <div className="space-y-1.5 text-sm">
            <div>
              <span className="text-xs font-semibold text-slate-500 block">
                {lang === 'bn' ? 'যোগাযোগ নম্বর (24/7 Support & WhatsApp):' : '24/7 Support & WhatsApp Message:'}
              </span>
              <a
                href={`tel:${settings.contactPhone.replace(/[^0-9+]/g, '')}`}
                className="font-latin text-lg font-extrabold text-[#0B6AB8] hover:underline"
              >
                {settings.contactPhone}
              </a>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 block">
                {lang === 'bn' ? 'IT সংক্রান্ত বিস্তারিত তথ্যের জন্য:' : 'Any Information for IT Related Details:'}
              </span>
              <a
                href={`tel:${settings.itInfoPhone.replace(/[^0-9+]/g, '')}`}
                className="font-latin text-lg font-extrabold text-slate-900 hover:text-[#0B6AB8]"
              >
                {settings.itInfoPhone}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3 space-y-1.5 text-xs">
            <div className="font-bold text-slate-800">
              {lang === 'bn' ? 'পেমেন্ট সিস্টেম (Send Money):' : 'Payment System (Send Money):'}
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex gap-1">
                <span className="rounded bg-[#E2136E] px-2 py-0.5 font-latin font-bold text-white">bKash</span>
                <span className="rounded bg-[#F6921E] px-2 py-0.5 font-latin font-bold text-white">Nagad</span>
              </span>
              <span className="font-latin font-extrabold text-slate-900">{settings.bkashNagadNumber}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded bg-[#8C3494] px-2 py-0.5 font-latin font-bold text-white">Rocket</span>
              <span className="font-latin font-extrabold text-slate-900">{settings.rocketNumber}</span>
            </div>
          </div>
        </div>

        {/* Card 2: Official WhatsApp Support Group + Direct WhatsApp */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3.5">
          <MessageCircle className="h-8 w-8 text-emerald-600" />
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'অফিশিয়াল হোয়াটসঅ্যাপ সাপোর্ট গ্রুপ' : 'Official WhatsApp Support Group'}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {lang === 'bn'
              ? 'SORNA IT ACADEMY (SIA) SUPPORT গ্রুপে জয়েন করে ২৪/৭ সরাসরি সাপোর্ট, নতুন ব্যাচের আপডেট ও গাইডলাইন পান।'
              : 'Join SORNA IT ACADEMY (SIA) SUPPORT group for 24/7 direct assistance, live updates, and mentorship guidance.'}
          </p>
          <div className="space-y-2 pt-1">
            <a
              href={settings.whatsappGroupUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
            >
              <Users className="h-4 w-4" />
              <span>{lang === 'bn' ? 'WhatsApp Support Group-এ জয়েন করুন' : 'Join WhatsApp Support Group'}</span>
            </a>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 font-latin text-xs font-bold text-emerald-800 hover:bg-emerald-100"
            >
              <span>Direct WhatsApp (24/7): {settings.contactPhone}</span>
            </a>
          </div>
        </div>

        {/* Card 3: Official Gmail, Income Proof Drive & Free Orientation */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3">
          <Mail className="h-8 w-8 text-[#F37820]" />
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'অফিশিয়াল জিমেইল ও ইনকাম প্রুফ' : 'Official Email & Income Proof'}
          </h3>
          <a
            href={`mailto:${settings.contactEmail}`}
            className="block font-latin text-sm font-bold text-[#0B6AB8] hover:underline break-all"
          >
            {settings.contactEmail}
          </a>
          <div className="flex items-center gap-1.5 font-latin text-xs text-slate-500">
            <Globe className="h-4 w-4 text-[#0B6AB8]" />
            <span>{settings.websiteDomain}</span>
          </div>
          <a
            href={settings.incomeProofDriveUrl}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 py-2.5 text-xs font-bold text-[#0B6AB8] hover:bg-blue-100"
          >
            <span>{lang === 'bn' ? 'Google Drive Income Proof দেখুন' : 'View Google Drive Income Proofs'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onOpenBookFreeModal}
            className="w-full rounded-xl bg-[#070B14] py-2.5 text-xs font-bold text-white hover:bg-[#0B6AB8]"
          >
            {lang === 'bn' ? 'ফ্রি ওরিয়েন্টেশন ক্লাস বুক করুন' : 'Book Free Orientation'}
          </button>
        </div>
      </div>
    </div>
  </section>
);

export const VerifyCertificateModal: React.FC<{
  open: boolean;
  lang: Lang;
  students: StudentAccount[];
  onClose: () => void;
}> = ({ open, lang, students, onClose }) => {
  const [sidQuery, setSidQuery] = useState('');
  const [searched, setSearched] = useState(false);

  if (!open) return null;

  const found = students.find(
    (s) => s.sid.toLowerCase() === sidQuery.trim().toLowerCase() || s.phone === sidQuery.trim()
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#0B6AB8]">
            <Award className="h-6 w-6" />
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'bn' ? 'সার্টিফিকেট ও আইডি ভেরিফিকেশন' : 'Verify Certificate & Student ID'}
            </h3>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-xs text-slate-500">
          {lang === 'bn'
            ? 'শিক্ষার্থীর স্টুডেন্ট আইডি (যেমন: SIA-2026-0218) দিয়ে সত্যতা যাচাই করুন।'
            : 'Enter a Student ID (e.g. SIA-2026-0218) to verify enrollment & completion status.'}
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            value={sidQuery}
            onChange={(e) => {
              setSidQuery(e.target.value);
              setSearched(false);
            }}
            placeholder="SIA-2026-0218"
            className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 font-latin text-sm uppercase"
          />
          <button
            type="button"
            onClick={() => setSearched(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B6AB8] px-4 py-2 text-xs font-bold text-white"
          >
            <Search className="h-4 w-4" />
            <span>{lang === 'bn' ? 'যাচাই' : 'Verify'}</span>
          </button>
        </div>

        {searched && (
          <div className="pt-1">
            {found ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 space-y-1 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-emerald-800 text-sm">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{lang === 'bn' ? 'ভেরিফায়েড শিক্ষার্থী' : 'Verified Student Record'}</span>
                </div>
                <div className="font-bold text-slate-900 text-sm pt-1">{found.fullName}</div>
                <div className="font-latin text-slate-600">ID: {found.sid}</div>
                <div className="text-slate-600">{found.batchNo}</div>
              </div>
            ) : (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700">
                {lang === 'bn'
                  ? 'এই আইডিতে কোনো রেকর্ড পাওয়া যায়নি। সঠিক স্টুডেন্ট আইডি লিখুন।'
                  : 'No verified student record found for that ID.'}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const BookFreeClassModal: React.FC<{
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onSubmitBooking: (data: {
    fullName: string;
    phone: string;
    preferredTrack: string;
    mode: 'offline' | 'online';
  }) => void;
}> = ({ open, lang, onClose, onSubmitBooking }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTrack, setPreferredTrack] = useState('YouTube Monetization Course');
  const [mode, setMode] = useState<'offline' | 'online'>('online');
  const [done, setDone] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    onSubmitBooking({
      fullName: fullName.trim(),
      phone: phone.trim(),
      preferredTrack,
      mode,
    });
    setDone(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={() => {
        setDone(false);
        onClose();
      }}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-600">
            <CalendarCheck className="h-6 w-6" />
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'bn'
                ? 'ফ্রি ক্লাস ও ক্যারিয়ার কাউন্সেলিং বুক করুন'
                : 'Book a Free Orientation Class'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              onClose();
            }}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {done ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center space-y-2">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <h4 className="font-bold text-slate-900">
              {lang === 'bn' ? 'আপনার ফ্রি ক্লাস বুকিং সম্পন্ন হয়েছে!' : 'Free Session Reserved!'}
            </h4>
            <p className="text-xs text-slate-600">
              {lang === 'bn'
                ? 'আমাদের সাপোর্ট টিম শীঘ্রই আপনার মোবাইল নম্বরে যোগাযোগ করে সময় ও লিংক জানিয়ে দেবে।'
                : 'Our support team will reach out shortly with your session link and schedule.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {lang === 'bn' ? 'আপনার নাম *' : 'Your Name *'}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {lang === 'bn' ? 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *' : 'Phone / WhatsApp Number *'}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-latin text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {lang === 'bn' ? 'কোন বিষয়ে জানতে আগ্রহী?' : 'Preferred Skill Track'}
              </label>
              <select
                value={preferredTrack}
                onChange={(e) => setPreferredTrack(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option>YouTube Monetization Course</option>
                <option>Facebook Monetization Course</option>
                <option>Football & Cricket Live Secret Course (IPL, BPL, PPL, SPL)</option>
                <option>2D & 3D Animation Cartoons Creation Course</option>
                <option>US Copyright Course</option>
                <option>AI Course (VO3 Video Generation — Short Films, AI Movie, AI Drama, AI Story)</option>
                <option>Web Design, Game Dev & n8n Automation (Mentor: Kawsar)</option>
                <option>Full A-to-Z Career Master Bundle</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => setMode('online')}
                className={`rounded-xl py-2.5 border ${
                  mode === 'online'
                    ? 'border-[#0B6AB8] bg-blue-50 text-[#0B6AB8]'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                {lang === 'bn' ? 'অনলাইন Google Meet' : 'Online Google Meet'}
              </button>
              <button
                type="button"
                onClick={() => setMode('offline')}
                className={`rounded-xl py-2.5 border ${
                  mode === 'offline'
                    ? 'border-[#0B6AB8] bg-blue-50 text-[#0B6AB8]'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                {lang === 'bn' ? 'সরাসরি সেন্টার কাউন্সেলিং' : 'Direct Counselling'}
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-500"
            >
              {lang === 'bn' ? 'ফ্রি সিট কনফার্ম করুন' : 'Confirm Free Booking'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
