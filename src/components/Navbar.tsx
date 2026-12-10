import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  ChevronDown,
  LayoutDashboard,
  PhoneCall,
  Menu,
  X,
  Sparkles,
  TrendingUp,
  Code2,
  Crown,
  Check,
  Copy,
} from 'lucide-react';
import { ActivePage, CourseCategory, Lang, SiteSettings, StudentAccount } from '../types';
import { formatBDT } from '../lib/store';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  activePage: ActivePage;
  onNavigate: (page: ActivePage, categoryFilter?: CourseCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
  currentStudent: StudentAccount | null;
  settings: SiteSettings;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  activePage,
  onNavigate,
  searchQuery,
  onSearchChange,
  cartCount,
  cartSubtotal,
  onOpenCart,
  currentStudent,
  settings,
}) => {
  const [courseMenuOpen, setCourseMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPromo, setShowPromo] = useState(true);
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  const copyPromoCode = () => {
    if (!settings.promoCouponHighlight) return;
    navigator.clipboard?.writeText(settings.promoCouponHighlight);
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2000);
  };

  const courseDropdownItems: {
    cat: CourseCategory;
    title: { bn: string; en: string };
    desc: { bn: string; en: string };
    icon: React.ComponentType<{ className?: string }>;
    color: string;
  }[] = [
    {
      cat: 'ai-content',
      title: { bn: 'YouTube, Facebook, 2D/3D Cartoon ও VO3 AI', en: 'YouTube, FB, 2D/3D Cartoon & VO3 AI' },
      desc: { bn: 'মনিটাইজেশন, কার্টুন ক্রিয়েশন এবং VO3 AI Movie/Drama/Story', en: 'Monetization, 2D/3D Cartoons & VO3 Short Films/Movies' },
      icon: Sparkles,
      color: 'text-[#F37820] bg-orange-50',
    },
    {
      cat: 'marketing-live',
      title: { bn: 'Football/Cricket Live Secret ও US Copyright', en: 'Sports Live Secret & US Copyright' },
      desc: { bn: 'IPL, BPL, PPL, SPL লাইভ সিক্রেট ও US কপিরাইট মাস্টারি', en: 'IPL/BPL/PPL/SPL Live Secret & US Copyright Course' },
      icon: TrendingUp,
      color: 'text-[#0B6AB8] bg-sky-50',
    },
    {
      cat: 'coding-automation',
      title: { bn: 'ওয়েব ডিজাইন, গেম ও n8n অটোমেশন', en: 'Web Coding, Game Dev & n8n' },
      desc: { bn: 'মেন্টর কাউসার-এর প্র্যাকটিক্যাল টেক ও কোডিং ট্র্যাক', en: 'Hands-on Coding, Games & AI Workflows with Kawsar' },
      icon: Code2,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      cat: 'bundle',
      title: { bn: 'ফুল A-to-Z ক্যারিয়ার মাস্টার বান্ডেল', en: 'Full A-to-Z Career Bundle' },
      desc: { bn: 'সবগুলো কোর্স একসাথে ৫০% বিশেষ ছাড়ে', en: 'All academy tracks combined at 50% savings' },
      icon: Crown,
      color: 'text-amber-600 bg-amber-50',
    },
  ];

  return (
    <div className="sticky top-0 z-40 w-full shadow-sm no-print">
      {/* Top Promo Announcement Bar */}
      {showPromo && (
        <div className="bg-gradient-to-r from-[#070B14] via-[#7F1118] to-[#070B14] px-4 py-2 text-white border-b border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#F37820]" />
              <span className="font-medium">{settings.promoBanner[lang]}</span>
              {settings.promoCouponHighlight && (
                <button
                  type="button"
                  onClick={copyPromoCode}
                  className="inline-flex items-center gap-1 rounded-md border border-amber-400/50 bg-amber-400/15 px-2 py-0.5 font-latin font-bold text-amber-200 hover:bg-amber-400/25 transition-colors"
                  title={lang === 'bn' ? 'কুপন কোড কপি করুন' : 'Copy coupon code'}
                >
                  <span>{settings.promoCouponHighlight}</span>
                  {copiedCoupon ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                </button>
              )}
            </div>
            <div className="flex items-center gap-4">
              <a
                href={`tel:${settings.contactPhone.replace(/[^0-9+]/g, '')}`}
                className="hidden sm:inline-flex items-center gap-1.5 font-latin font-semibold text-emerald-300 hover:text-white"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>{settings.contactPhone} (24/7)</span>
              </a>
              <button
                type="button"
                onClick={() => setShowPromo(false)}
                className="rounded p-0.5 text-white/70 hover:bg-white/10 hover:text-white"
                aria-label="Close announcement"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main White Brand Header */}
      <header className="border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex shrink-0 items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6AB8] rounded-lg"
          >
            <img
              src="./assets/sia-logo.png"
              alt="Sorna IT Academy (SIA)"
              className="h-11 w-auto sm:h-12 object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5 whitespace-nowrap text-[14.5px] font-semibold text-slate-700">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors ${
                activePage === 'home' ? 'text-[#E31E24] bg-red-50/70' : 'hover:text-[#0B6AB8] hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? 'হোম' : 'Home'}
            </button>

            {/* Clean Structured Course Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCourseMenuOpen(true)}
              onMouseLeave={() => setCourseMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => onNavigate('courses', 'all')}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors ${
                  activePage === 'courses' ? 'text-[#E31E24] bg-red-50/70' : 'hover:text-[#0B6AB8] hover:bg-slate-50'
                }`}
              >
                <span>{lang === 'bn' ? 'সকল কোর্স' : 'Courses'}</span>
                <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${courseMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {courseMenuOpen && (
                <div className="absolute left-0 top-full pt-2 w-[370px] z-50">
                  <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                    <div className="space-y-1">
                      {courseDropdownItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.cat}
                            type="button"
                            onClick={() => {
                              setCourseMenuOpen(false);
                              onNavigate('courses', item.cat);
                            }}
                            className="flex w-full items-start gap-3 rounded-xl p-2.5 text-left hover:bg-slate-50 transition-colors"
                          >
                            <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.color}`}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-900">{item.title[lang]}</div>
                              <div className="text-xs font-normal text-slate-500">{item.desc[lang]}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-2 border-t border-slate-100 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCourseMenuOpen(false);
                          onNavigate('courses', 'all');
                        }}
                        className="w-full rounded-lg bg-slate-900 py-2 text-center text-xs font-bold text-white hover:bg-[#0B6AB8] transition-colors"
                      >
                        {lang === 'bn' ? 'সবগুলো কোর্স ও মডিউল দেখুন' : 'Browse Complete Course Catalog'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('demo')}
              className={`whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors ${
                activePage === 'demo' ? 'text-[#E31E24] bg-red-50/70' : 'hover:text-[#0B6AB8] hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? 'ডেমো ক্লাস' : 'Demo'}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('success')}
              className={`whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors ${
                activePage === 'success' ? 'text-[#E31E24] bg-red-50/70' : 'hover:text-[#0B6AB8] hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? 'সফলতার গল্প' : 'Success'}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('notices')}
              className={`whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors ${
                activePage === 'notices' ? 'text-[#E31E24] bg-red-50/70' : 'hover:text-[#0B6AB8] hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? 'নোটিশ' : 'Notice'}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors ${
                activePage === 'about' ? 'text-[#E31E24] bg-red-50/70' : 'hover:text-[#0B6AB8] hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About'}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors ${
                activePage === 'contact' ? 'text-[#E31E24] bg-red-50/70' : 'hover:text-[#0B6AB8] hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? 'যোগাযোগ' : 'Contact'}
            </button>
          </nav>

          {/* Search + Lang Toggle + Cart + Dashboard */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Search Pill */}
            <div className="relative hidden md:block w-36 2xl:w-52">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (activePage !== 'home' && activePage !== 'courses') {
                    onNavigate('courses', 'all');
                  }
                }}
                placeholder={lang === 'bn' ? 'কোর্স খুঁজুন...' : 'Search courses...'}
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0B6AB8] focus:bg-white focus:outline-none"
              />
            </div>

            {/* BN / EN Pill Toggle */}
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold"
              title="Switch Language"
            >
              <span
                className={`rounded-full px-2 py-1 transition-colors ${
                  lang === 'bn' ? 'bg-[#0B6AB8] text-white' : 'text-slate-600'
                }`}
              >
                বাং
              </span>
              <span
                className={`rounded-full px-2 py-1 font-latin transition-colors ${
                  lang === 'en' ? 'bg-[#0B6AB8] text-white' : 'text-slate-600'
                }`}
              >
                EN
              </span>
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-800 hover:border-[#0B6AB8] hover:bg-slate-50 transition-colors"
              aria-label="Open Admission Cart"
            >
              <ShoppingBag className="h-4 w-4 shrink-0 text-[#0B6AB8]" />
              <span className="hidden sm:inline font-latin">{formatBDT(cartSubtotal, lang)}</span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E31E24] px-1 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Primary Student Portal / Dashboard CTA */}
            <button
              type="button"
              onClick={() => onNavigate('portal')}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#E31E24] px-3.5 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#c8191e] transition-colors"
            >
              <LayoutDashboard className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline font-latin">
                {currentStudent
                  ? currentStudent.sid
                  : lang === 'bn'
                  ? 'ড্যাশবোর্ড'
                  : 'Dashboard'}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex xl:hidden items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={lang === 'bn' ? 'কোর্স খুঁজুন...' : 'Search courses...'}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-[#0B6AB8] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
              {(
                [
                  ['home', lang === 'bn' ? 'হোম' : 'Home'],
                  ['courses', lang === 'bn' ? 'সকল কোর্স' : 'All Courses'],
                  ['demo', lang === 'bn' ? 'ফ্রি ডেমো ক্লাস' : 'Free Demo'],
                  ['success', lang === 'bn' ? 'সফলতার গল্প' : 'Success Stories'],
                  ['notices', lang === 'bn' ? 'নোটিশ বোর্ড' : 'Notice Board'],
                  ['about', lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'],
                  ['contact', lang === 'bn' ? 'যোগাযোগ' : 'Contact'],
                  ['portal', lang === 'bn' ? 'স্টুডেন্ট পোর্টাল' : 'Student Portal'],
                ] as [ActivePage, string][]
              ).map(([pg, label]) => (
                <button
                  key={pg}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate(pg);
                  }}
                  className={`rounded-xl px-3 py-2.5 text-left ${
                    activePage === pg ? 'bg-[#0B6AB8] text-white' : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
