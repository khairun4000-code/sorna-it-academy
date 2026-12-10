import React from 'react';
import {
  Sparkles,
  TrendingUp,
  PlayCircle,
  Radio,
  Code2,
  Gamepad2,
  Workflow,
  Crown,
  Facebook,
  Film,
  ShieldCheck,
} from 'lucide-react';
import { ArtworkVariant, Lang } from '../types';

interface Props {
  variant: ArtworkVariant;
  lang: Lang;
  className?: string;
}

const VARIANT_META: Record<
  ArtworkVariant,
  {
    bg: string;
    accent: string;
    tag: { bn: string; en: string };
    headline: { bn: string; en: string };
    tools: string[];
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  'yt-monetization': {
    bg: 'from-[#23080D] via-[#590D19] to-[#1A0912]',
    accent: '#F87171',
    tag: { bn: 'কোর্স ০১ · ইউটিউব মনিটাইজেশন', en: 'COURSE 01 · YOUTUBE YPP' },
    headline: { bn: 'YouTube Monetization Course', en: 'YouTube Monetization Course' },
    tools: ['4000h Watchtime', 'VidIQ SEO', 'AdSense PIN', 'Bank & Tax'],
    Icon: PlayCircle,
  },
  'fb-monetization': {
    bg: 'from-[#081938] via-[#103783] to-[#091D42]',
    accent: '#60A5FA',
    tag: { bn: 'কোর্স ০২ · ফেসবুক মনিটাইজেশন', en: 'COURSE 02 · FACEBOOK' },
    headline: { bn: 'Facebook Monetization Course', en: 'Facebook Monetization Course' },
    tools: ['5K Followers', '60K Minutes', 'Reels Ads', 'Policy Fix'],
    Icon: Facebook,
  },
  'live-streaming': {
    bg: 'from-[#1F0B18] via-[#4A1230] to-[#0F172A]',
    accent: '#FB7185',
    tag: { bn: 'কোর্স ০৩ · IPL · BPL · PPL · SPL', en: 'COURSE 03 · LIVE SECRET' },
    headline: { bn: 'Football & Cricket Live Secret Course', en: 'Football & Cricket Live Secret' },
    tools: ['IPL / BPL', 'PPL / SPL', 'OBS Studio', 'No-Copyright'],
    Icon: Radio,
  },
  'cartoon-2d3d': {
    bg: 'from-[#1B0D33] via-[#3B1870] to-[#101936]',
    accent: '#F472B6',
    tag: { bn: 'কোর্স ০৪ · 2D ও 3D কার্টুন', en: 'COURSE 04 · 2D & 3D CARTOON' },
    headline: { bn: '2D & 3D Animation Cartoons Creation', en: '2D & 3D Animation Cartoons' },
    tools: ['2D & 3D Rig', 'Bangla Voice', 'Character AI', 'Viral Upload'],
    Icon: Film,
  },
  'us-copyright': {
    bg: 'from-[#071C24] via-[#0B3D4F] to-[#081326]',
    accent: '#34D399',
    tag: { bn: 'কোর্স ০৫ · ইউএস কপিরাইট মাস্টারি', en: 'COURSE 05 · US COPYRIGHT' },
    headline: { bn: 'US Copyright Course', en: 'US Copyright Course' },
    tools: ['Fair Use', 'Video Coding', 'Strike Fix', 'US Content'],
    Icon: ShieldCheck,
  },
  'ai-animation': {
    bg: 'from-[#070E24] via-[#0B2559] to-[#1D1038]',
    accent: '#F37820',
    tag: { bn: 'কোর্স ০৬ · VO3 এআই ভিডিও জেনারেশন', en: 'COURSE 06 · VO3 AI STUDIO' },
    headline: { bn: 'AI Course (VO3 Video Generation)', en: 'AI Course (VO3 Video Gen)' },
    tools: ['Short Films', 'AI Movie', 'AI Drama', 'AI Story'],
    Icon: Sparkles,
  },
  'digital-marketing': {
    bg: 'from-[#081A2E] via-[#0B3B66] to-[#0A2540]',
    accent: '#38BDF8',
    tag: { bn: 'অ্যাডস ও গ্রোথ ফানেল', en: 'ADS & FUNNEL GROWTH' },
    headline: { bn: 'প্রফেশনাল ডিজিটাল মার্কেটিং', en: 'Digital Marketing Mastery' },
    tools: ['Meta Ads', 'Pixel', 'YouTube', 'Analytics'],
    Icon: TrendingUp,
  },
  'web-coding': {
    bg: 'from-[#061826] via-[#0C3547] to-[#081C24]',
    accent: '#2DD4BF',
    tag: { bn: 'মেন্টর: কাউসার', en: 'MENTOR: KAWSAR' },
    headline: { bn: 'মডার্ন ওয়েব ডিজাইন ও কোডিং', en: 'Modern Web & Full-Stack' },
    tools: ['React', 'TypeScript', 'Supabase', 'cPanel'],
    Icon: Code2,
  },
  'game-dev': {
    bg: 'from-[#140B2E] via-[#2B1663] to-[#0D132A]',
    accent: '#C084FC',
    tag: { bn: 'মেন্টর: কাউসার', en: 'MENTOR: KAWSAR' },
    headline: { bn: 'গেম মেকিং ও থ্রিডি ডেভেলপমেন্ট', en: '2D & 3D Game Making' },
    tools: ['3D Engine', 'Physics', 'Game UI', 'Web/Mobile'],
    Icon: Gamepad2,
  },
  'n8n-automation': {
    bg: 'from-[#1F1016] via-[#451A2B] to-[#0E1726]',
    accent: '#FB923C',
    tag: { bn: 'মেন্টর: কাউসার', en: 'MENTOR: KAWSAR' },
    headline: { bn: 'n8n এআই এজেন্ট ও অটোমেশন', en: 'n8n AI Workflow Agents' },
    tools: ['n8n', 'AI Agents', 'Webhooks', 'CRM Sheets'],
    Icon: Workflow,
  },
  'master-bundle': {
    bg: 'from-[#1B1305] via-[#3D2607] to-[#0A1122]',
    accent: '#FBBF24',
    tag: { bn: 'অল-ইন-ওয়ান ভিআইপি প্যাক', en: 'ALL-IN-ONE VIP BUNDLE' },
    headline: { bn: 'ফুল A-to-Z ক্যারিয়ার মাস্টার বান্ডেল', en: 'Full A-to-Z Career Bundle' },
    tools: ['All Courses', 'VIP Support', 'Team Income', '50% Save'],
    Icon: Crown,
  },
};

export const CourseArtwork: React.FC<Props> = ({ variant, lang, className = '' }) => {
  const meta = VARIANT_META[variant];
  const { Icon } = meta;

  return (
    <div
      className={`relative aspect-[16/9.4] w-full overflow-hidden bg-gradient-to-br ${meta.bg} p-4 text-white select-none ${className}`}
    >
      {/* Architectural grid + radial glow */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 400 235"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="400" height="235" fill={`url(#grid-${variant})`} />
        <circle cx="335" cy="48" r="88" fill={meta.accent} fillOpacity="0.24" />
        <path
          d="M-20 205 C 90 145, 220 225, 420 120"
          stroke={meta.accent}
          strokeOpacity="0.5"
          strokeWidth="2"
          fill="none"
        />
      </svg>

      {/* Top bar: SIA brand pill + track tag */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#0B6AB8] shadow-sm">
          <img src="./assets/sia-mark.png" alt="" className="h-3.5 w-auto object-contain" />
          <span>SIA</span>
        </span>
        <span
          className="rounded-full border border-white/20 bg-black/35 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide backdrop-blur-sm"
          style={{ color: meta.accent }}
        >
          {meta.tag[lang]}
        </span>
      </div>

      {/* Center visual emblem + headline */}
      <div className="relative z-10 mt-4 flex items-center justify-between gap-3">
        <div className="max-w-[76%]">
          <p className="text-[17px] font-bold leading-snug text-white drop-shadow-sm sm:text-[18px]">
            {meta.headline[lang]}
          </p>
        </div>
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-inner backdrop-blur-md"
          style={{ boxShadow: `0 0 28px -4px ${meta.accent}66` }}
        >
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>

      {/* Tool chips */}
      <div className="absolute bottom-3.5 left-4 right-4 z-10 flex flex-wrap items-center gap-1.5">
        {meta.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-latin text-[10.5px] font-semibold text-white/90 backdrop-blur-sm"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
};
