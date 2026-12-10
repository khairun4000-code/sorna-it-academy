import { PlatformState } from '../types';

export const INITIAL_STATE: PlatformState = {
  adminPin: 'SIA2027',
  settings: {
    promoBanner: {
      bn: 'জানুয়ারি ২০২৭ আপডেটেড ব্যাচে ভর্তি ও প্রি-বুকিং চলছে! প্রথম বর্ষপূর্তি উপলক্ষে বিশেষ ছাড় পেতে কুপন ব্যবহার করুন:',
      en: 'January 2027 Updated Batch Pre-Booking Open! Use our 1st Anniversary promo coupon at checkout:',
    },
    promoCouponHighlight: 'SIA1YEAR',
    batchStatusNote: {
      bn: 'ইউটিউব ও ফেসবুকের নতুন আপডেট অনুযায়ী সম্পূর্ণ নতুন মডিউলে জানুয়ারি থেকে প্রতি মাসে ২টি লাইভ ব্যাচ শুরু হচ্ছে।',
      en: 'Launching 2 live batches every month starting January with fully updated YouTube & Facebook modules.',
    },
    contactPhone: '0188-4530160',
    itInfoPhone: '0175-8675483',
    whatsappNumber: '8801884530160',
    whatsappGroupUrl: 'https://chat.whatsapp.com/I84Gq4OgVAwFYtLohLu8GZ?s=cl&p=a&iam=2',
    incomeProofDriveUrl: 'https://drive.google.com/drive/folders/1oalxSOr64SfGZ9Wie6N8f9ViO91q6GY3?usp=sharing',
    contactEmail: 'sornaitacademy207@gmail.com',
    websiteDomain: 'www.sornaitacademy.com',
    bkashNagadNumber: '01758675483',
    rocketNumber: '01884530160',
    paymentNumber: '01758675483',
    facebookPageUrl: 'https://www.facebook.com',
    youtubeChannelUrl: 'https://www.youtube.com',
    merchantGatewayEnabled: false,
    merchantGatewayLabel: 'bKash / Nagad Instant Merchant Checkout',
    googleFormWebhookUrl: '',
    supabaseUrl: '',
    supabaseAnonKey: '',
    stats: {
      students2026: '২২০+',
      totalModules: '১৫+',
      monthlyBatches: '২টি/মাস',
      incomeTarget: '$2K–$5K',
    },
  },
  coupons: [
    {
      id: 'cp-1',
      code: 'SIA1YEAR',
      occasion: {
        bn: 'প্রথম বর্ষের বিশেষ সুবিধা (২০% ছাড়)',
        en: '1st Anniversary Special Offer (20% Off)',
      },
      type: 'percent',
      value: 20,
      active: true,
    },
    {
      id: 'cp-2',
      code: 'EKSHE21',
      occasion: {
        bn: '২১শে ফেব্রুয়ারি বিশেষ সম্মাননা ছাড় (৳৫০০ ছাড়)',
        en: '21st February Special Tribute Discount (৳500 Off)',
      },
      type: 'fixed',
      value: 500,
      minAmount: 2000,
      active: true,
    },
    {
      id: 'cp-3',
      code: 'JAN2027',
      occasion: {
        bn: 'জানুয়ারি নতুন ব্যাচ প্রি-বুকিং অফার (১৫% ছাড়)',
        en: 'January New Batch Early-Bird Offer (15% Off)',
      },
      type: 'percent',
      value: 15,
      active: true,
    },
  ],
  courses: [
    {
      id: 'yt-monetization',
      slug: 'youtube-monetization-course',
      category: 'ai-content',
      artwork: 'yt-monetization',
      featured: true,
      badge: { bn: 'কোর্স ০১ · অফিসিয়াল ট্র্যাক', en: 'Course 01 · Official Track' },
      title: {
        bn: 'YouTube Monetization Course (ইউটিউব মনিটাইজেশন কোর্স)',
        en: 'YouTube Monetization Course',
      },
      subtitle: {
        bn: 'ব্র্যান্ড ইউটিউব চ্যানেল তৈরি, ৪০০০ ঘণ্টা ওয়াচটাইম ও ১০০০ সাবস্ক্রাইবার / ১০M শর্টস ভিউ, VidIQ/TubeBuddy এসইও এবং AdSense PIN ও ব্যাংক সেটআপ।',
        en: 'Complete brand YouTube channel creation, 4000h watchtime / 10M Shorts views, VidIQ & TubeBuddy SEO, AdSense PIN & bank setup.',
      },
      instructor: { bn: 'স্বর্ণা আইটি লিড মেন্টর প্যানেল', en: 'Sorna IT Lead Mentor Panel' },
      instructorRole: { bn: 'ইউটিউব মনিটাইজেশন স্পেশালিস্ট', en: 'YouTube Monetization Specialist' },
      price: 2500,
      originalPrice: 4500,
      enrolledCount: 220,
      rating: 4.9,
      duration: { bn: '১.৫ মাস (প্রতি মাসে ২টি ব্যাচ)', en: '1.5 Months (2 Batches / Month)' },
      totalClasses: { bn: '১৫টি প্র্যাকটিক্যাল ক্লাস', en: '15 Practical Classes' },
      deliveryMode: 'hybrid',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ নতুন ব্যাচ', en: 'January 2027 New Batch' },
      pdfOutlineUrl: './assets/sorna-it-academy-course-outline.pdf',
      highlights: [
        { bn: 'লং ভিডিও (৪০০০ ঘণ্টা ও ১০০০ সাব) ও শর্টস (১০M ভিউ) মনিটাইজেশন গাইড', en: 'Long Video (4000h & 1K Subs) & Shorts (10M Views) YPP blueprint' },
        { bn: 'অন-পেজ/অফ-পেজ এসইও, VidIQ, TubeBuddy ও চ্যানেল সাইবার সিকিউরিটি', en: 'On-Page/Off-Page SEO, VidIQ, TubeBuddy & channel cyber security' },
        { bn: 'Google AdSense, চিঠির PIN ভেরিফিকেশন, US Tax ও ব্যাংক অ্যাকাউন্ট সেটআপ', en: 'Google AdSense, postal PIN verification, US Tax & bank account setup' },
      ],
      modules: [
        {
          classCode: 'Class 01',
          title: { bn: 'Professional Gmail, Cyber Security ও Brand YouTube Channel Setup', en: 'Professional Gmail, Cyber Security & Brand YouTube Setup' },
          topics: [
            { bn: 'Professional Gmail Account তৈরি, 2-Step Verification ও Recovery Email Setup', en: 'Professional Gmail setup, 2-Step Verification & Recovery Email' },
            { bn: 'Brand Name নির্বাচন, YouTube Channel Create, Verification, Logo & Banner Design', en: 'Brand Name selection, Channel creation, Verification & AI Branding' },
          ],
        },
        {
          classCode: 'Class 02',
          title: { bn: 'YouTube Monetization Policy, VidIQ & TubeBuddy SEO Mastery', en: 'YouTube Monetization Policy, VidIQ & TubeBuddy SEO' },
          topics: [
            { bn: 'Long Video (৪০০০ ঘণ্টা ও ১০০০ সাব) ও Shorts (৯০ দিনে ১০M ভিউ) পলিসি', en: 'Long Video & Shorts Monetization eligibility strategy' },
            { bn: 'On-Page SEO, Off-Page SEO, Automatic Title/Tag/Description ও SEO Score Optimization', en: 'On-Page/Off-Page SEO, high-CTR Thumbnails & SEO Score Optimization' },
          ],
        },
        {
          classCode: 'Class 03',
          title: { bn: 'Monetization Apply, Google AdSense, PIN Verification & Tax Setup', en: 'Monetization Apply, AdSense, PIN & Tax Setup' },
          topics: [
            { bn: 'Copyright Strike Handling, Low View Problem ও Monetization Reject Solution', en: 'Strike Handling, Low View troubleshooting & Reject appeals' },
            { bn: 'YouTube Monetization Apply, Bank Account Setup, Google AdSense PIN & Tax Form', en: 'Monetization application, Bank Account, AdSense PIN & Tax verification' },
          ],
        },
      ],
    },
    {
      id: 'fb-monetization',
      slug: 'facebook-monetization-course',
      category: 'ai-content',
      artwork: 'fb-monetization',
      featured: true,
      badge: { bn: 'কোর্স ০২ · অফিসিয়াল ট্র্যাক', en: 'Course 02 · Official Track' },
      title: {
        bn: 'Facebook Monetization Course (ফেসবুক মনিটাইজেশন কোর্স)',
        en: 'Facebook Monetization Course',
      },
      subtitle: {
        bn: '৫০০০ ফলোয়ার ও ৬০ হাজার মিনিট ওয়াচটাইম পূরণ, রিলস আপলোড স্ট্র্যাটেজি, Inauthentic Content সমাধান এবং ফেসবুক ব্যাংক পেআউট সেটআপ।',
        en: 'Master 5K followers & 60K watch minutes, viral Reels strategy, Inauthentic Content policy fixes, and Facebook payout setup.',
      },
      instructor: { bn: 'স্বর্ণা আইটি লিড মেন্টর প্যানেল', en: 'Sorna IT Lead Mentor Panel' },
      instructorRole: { bn: 'ফেসবুক মনিটাইজেশন স্পেশালিস্ট', en: 'Facebook Monetization Specialist' },
      price: 2000,
      originalPrice: 3500,
      enrolledCount: 195,
      rating: 4.9,
      duration: { bn: '১.৫ মাস', en: '1.5 Months' },
      totalClasses: { bn: '১২টি লাইভ ক্লাস', en: '12 Live Classes' },
      deliveryMode: 'hybrid',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ নতুন ব্যাচ', en: 'January 2027 New Batch' },
      highlights: [
        { bn: 'নরমাল ৫০০০ ফলোয়ার ও ৬০কে মিনিট ওয়াচটাইম দ্রুত অর্জনের স্ট্র্যাটেজি', en: 'Fast-track roadmap for 5,000 followers & 60k minutes watchtime' },
        { bn: 'Facebook Reels Upload Strategy, Content Calendar ও Video Scheduling', en: 'Facebook Reels Upload Strategy, Content Calendar & Scheduling' },
        { bn: 'Inauthentic / Unoriginal Content রিমুভ ও ব্যাংক পেআউট ভেরিফিকেশন', en: 'Resolving Inauthentic Content flags & verifying bank payouts' },
      ],
      modules: [
        {
          classCode: 'Module 01',
          title: { bn: 'Facebook Account, Professional Mode & Brand Page Setup', en: 'Account Security, Professional Mode & Brand Page Setup' },
          topics: [
            { bn: 'নিরাপদ Facebook Account তৈরি, Professional Mode, Brand Page ও Cyber Security', en: 'Secure Account setup, Professional Mode, Brand Page & Cyber Security' },
            { bn: 'Facebook Reels Upload Strategy, Viral Hooks ও Content Calendar', en: 'Reels viral upload strategy & consistent Content Calendar' },
          ],
        },
        {
          classCode: 'Module 02',
          title: { bn: 'Inauthentic Content Solution & Facebook Monetization Payout', en: 'Inauthentic Content Solution & Monetization Payout' },
          topics: [
            { bn: 'AI Content System, পলিসি ইস্যু সমাধান ও Monetization Reject Appeal', en: 'AI Content compliance, policy fixes & rejection appeals' },
            { bn: 'Facebook Monetization Apply, Bank Account ও Tax Information Setup', en: 'Facebook Monetization apply, Bank & Tax setup' },
          ],
        },
      ],
    },
    {
      id: 'live-streaming',
      slug: 'football-cricket-live-secret-course',
      category: 'marketing-live',
      artwork: 'live-streaming',
      featured: true,
      badge: { bn: 'কোর্স ০৩ · IPL · BPL · PPL · SPL', en: 'Course 03 · IPL · BPL · PPL · SPL' },
      title: {
        bn: 'Football & Cricket Live Secret Course (IPL, BPL, PPL, SPL)',
        en: 'Football & Cricket Live Secret Course (IPL, BPL, PPL, SPL)',
      },
      subtitle: {
        bn: 'OBS Studio, Cricfy TV, HDStream TV, Replug ও TDR Nova দিয়ে IPL, BPL, PPL, SPL ক্রিকেট ও ফুটবল ম্যাচ নো-কপিরাইট লাইভ স্ট্রিমিংয়ের সিক্রেট মেথড।',
        en: 'Secret no-copyright live broadcast methods for IPL, BPL, PPL, SPL cricket & football matches plus News & Waz live using OBS Studio & TDR Nova.',
      },
      instructor: { bn: 'স্বর্ণা আইটি লাইভ ব্রডকাস্ট টিম', en: 'Sorna IT Live Broadcast Team' },
      instructorRole: { bn: 'লাইভ স্ট্রিমিং স্পেশালিস্ট', en: 'Live Streaming Specialist' },
      price: 2500,
      originalPrice: 4500,
      enrolledCount: 160,
      rating: 4.9,
      duration: { bn: '১ মাস', en: '1 Month' },
      totalClasses: { bn: '১০টি প্র্যাকটিক্যাল ক্লাস', en: '10 Practical Classes' },
      deliveryMode: 'online',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ স্পেশাল ব্যাচ', en: 'January 2027 Special Batch' },
      highlights: [
        { bn: 'IPL, BPL, PPL, SPL ক্রিকেট ও আন্তর্জাতিক ফুটবল ম্যাচ নো-কপিরাইট লাইভ সিক্রেট', en: 'No-copyright live streaming secrets for IPL, BPL, PPL, SPL & Football' },
        { bn: 'OBS Studio, BlueStacks, Cricfy TV, HDStream TV, Replug ও TDR Nova সেটআপ', en: 'Complete OBS Studio, BlueStacks, Cricfy TV, HDStream & TDR Nova setup' },
        { bn: '১-১ UltraViewer দিয়ে সরাসরি আপনার পিসিতে লাইভ সেটআপ কনফিগারেশন', en: '1-on-1 UltraViewer hands-on broadcast setup directly on your PC' },
      ],
      modules: [
        {
          classCode: 'Module 01',
          title: { bn: 'OBS Studio, Audio/Video Routing & Bonus Broadcast Software', en: 'OBS Studio, Audio/Video Routing & Broadcast Tools' },
          topics: [
            { bn: 'BlueStacks App, Cricfy TV, HDStream TV, OBS Studio, Replug Setup ও TDR Nova ইনস্টলেশন', en: 'Installing & configuring BlueStacks, Cricfy TV, HDStream TV, OBS, Replug & TDR Nova' },
            { bn: 'প্রফেশনাল লাইভ স্কোরবোর্ড ওভারলে, সিন সুইচিং ও অডিও প্রসেসিং', en: 'Pro live scoreboard overlays, scene switching & audio processing' },
          ],
        },
        {
          classCode: 'Module 02',
          title: { bn: 'Cricket Live (IPL, BPL, PPL, SPL), Football Live, News & Waz Live', en: 'Cricket (IPL, BPL, PPL, SPL), Football, News & Waz Live' },
          topics: [
            { bn: 'ফেসবুক ও ইউটিউবে No-Copyright Live Setup ও স্ট্রাইক প্রটেকশন সিক্রেট মেথড', en: 'Safe Facebook & YouTube No-Copyright Live Setup & strike protection' },
            { bn: 'লাইভ স্ট্রিমিং থেকে দ্রুত ফলোয়ার, ওয়াচটাইম ও মনিটাইজেশন গ্রোথ', en: 'Rapid follower & watchtime scaling via live sports broadcasts' },
          ],
        },
      ],
    },
    {
      id: 'cartoon-2d3d',
      slug: '2d-3d-animation-cartoons-creation-course',
      category: 'ai-content',
      artwork: 'cartoon-2d3d',
      featured: true,
      badge: { bn: 'কোর্স ০৪ · 2D ও 3D কার্টুন', en: 'Course 04 · 2D & 3D Cartoon' },
      title: {
        bn: '2D & 3D Animation Cartoons Creation Course',
        en: '2D & 3D Animation Cartoons Creation Course',
      },
      subtitle: {
        bn: 'কনসিসটেন্ট 2D ও 3D কার্টুন ক্যারেক্টার তৈরি, বাংলা কার্টুন ভয়েসওভার, হাল্ক/বিড়াল/গরিলা/খাবারের ভাইরাল অ্যানিমেশন এবং CapCut Pro ও Premiere Pro এডিটিং।',
        en: 'Create consistent 2D & 3D cartoon characters, Bangla cartoon voiceovers, viral animation stories, and edit in CapCut Pro & Premiere Pro.',
      },
      instructor: { bn: 'স্বর্ণা আইটি অ্যানিমেশন মেন্টর প্যানেল', en: 'Sorna IT Animation Mentor Panel' },
      instructorRole: { bn: '2D/3D ও এআই অ্যানিমেশন এক্সপার্ট', en: '2D/3D & AI Animation Expert' },
      price: 3000,
      originalPrice: 5000,
      enrolledCount: 180,
      rating: 4.9,
      duration: { bn: '২ মাস', en: '2 Months' },
      totalClasses: { bn: '১৪টি প্র্যাকটিক্যাল ক্লাস', en: '14 Practical Classes' },
      deliveryMode: 'hybrid',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ নতুন ব্যাচ', en: 'January 2027 New Batch' },
      pdfOutlineUrl: './assets/sorna-it-academy-course-outline.pdf',
      highlights: [
        { bn: '2D ও 3D কার্টুন ক্যারেক্টার ক্রিয়েশন, স্টোরিবোর্ডিং ও সিন অ্যানিমেশন', en: 'Consistent 2D & 3D cartoon character creation & scene animation' },
        { bn: 'ন্যাচারাল বাংলা কার্টুন ভয়েস, ElevenLabs ও Google AI Studio ভয়েস জেনারেশন', en: 'Natural Bangla cartoon voiceovers with ElevenLabs & Google AI Studio' },
        { bn: 'হাল্ক, বিড়াল, গরিলা, সবজি/খাবার/ফল কার্টুন শর্টস ও লং ভিডিও ভাইরাল সিস্টেম', en: 'Viral cartoon shorts & long-form animation upload growth system' },
      ],
      modules: [
        {
          classCode: 'Module 01',
          title: { bn: '2D & 3D Cartoon Character Creation ও Story Research', en: '2D & 3D Cartoon Character Design & Story Research' },
          topics: [
            { bn: 'কনসিসটেন্ট 2D ও 3D ক্যারেক্টার ডিজাইন, স্টোরি স্ক্রিপ্ট ও Master Prompt System', en: 'Consistent 2D/3D character pipelines, story scripting & Master Prompts' },
            { bn: 'হাল্ক, বিড়াল, গরিলা, সবজি, ফল ও ইলেকট্রনিক ভাইরাল কার্টুন কনসেপ্ট', en: 'Viral animation themes (Hulk, Cat, Gorilla, Food/Fruit & Kids Cartoons)' },
          ],
        },
        {
          classCode: 'Module 02',
          title: { bn: 'Bangla Cartoon Voice, Pro Editing & Viral Upload System', en: 'Bangla Cartoon Voice, Editing & Viral System' },
          topics: [
            { bn: 'Bangla Cartoon Voice তৈরি, Suno AI ব্যাকগ্রাউন্ড মিউজিক ও CapCut Pro / Premiere Pro এডিটিং', en: 'Bangla cartoon voices, Suno AI soundtracks & CapCut/Premiere editing' },
            { bn: 'ইউটিউব ও ফেসবুক গাইডলাইন মেনে কার্টুন আপলোড ও ভাইরাল সিস্টেম', en: 'Guideline-safe cartoon upload optimization & viral growth' },
          ],
        },
      ],
    },
    {
      id: 'us-copyright',
      slug: 'us-copyright-course',
      category: 'marketing-live',
      artwork: 'us-copyright',
      featured: true,
      badge: { bn: 'কোর্স ০৫ · ইউএস কপিরাইট ও কোডিং', en: 'Course 05 · US Copyright' },
      title: {
        bn: 'US Copyright Course (ইউএস কপিরাইট কোর্স)',
        en: 'US Copyright Course',
      },
      subtitle: {
        bn: 'ইউএস কপিরাইট ল, Fair Use গাইডলাইন, ইংলিশ/কলকাতা মুভি ও সিরিয়াল ফ্রি/পেইড ভিডিও কোডিং, কপিরাইট স্ট্রাইক হ্যান্ডলিং এবং চ্যানেল নিরাপদে মনিটাইজ করার পূর্ণাঙ্গ কোর্স।',
        en: 'Master US Copyright & Fair Use rules, Free & Paid Video Coding workflows, strike handling, and safe high-RPM content monetization.',
      },
      instructor: { bn: 'স্বর্ণা আইটি কপিরাইট স্পেশালিস্ট', en: 'Sorna IT Copyright Specialist' },
      instructorRole: { bn: 'কপিরাইট ও ভিডিও কোডিং মেন্টর', en: 'Copyright & Video Coding Mentor' },
      price: 3000,
      originalPrice: 5500,
      enrolledCount: 145,
      rating: 4.9,
      duration: { bn: '১.৫ মাস', en: '1.5 Months' },
      totalClasses: { bn: '১২টি স্পেশাল ক্লাস', en: '12 Specialized Classes' },
      deliveryMode: 'online',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ নতুন ব্যাচ', en: 'January 2027 New Batch' },
      pdfOutlineUrl: './assets/sorna-it-academy-course-outline.pdf',
      highlights: [
        { bn: 'US Copyright Policy, Fair Use ফ্রেমওয়ার্ক ও স্ট্রাইক হ্যান্ডলিং মাস্টারি', en: 'US Copyright Policy, Fair Use framework & Strike Handling mastery' },
        { bn: 'English Movie, Kolkata Movie, Cartoon ও Serial সোর্সিং — Free & Paid Video Coding', en: 'Movie, Cartoon & Serial sourcing with Free & Paid Video Coding techniques' },
        { bn: 'লো-ভিউ সমাধান, ডিসপিউট/অ্যাপিল এবং নিরাপদ মনিটাইজেশন সুরক্ষা', en: 'Copyright dispute/appeal handling, Low View fixes & safe monetization' },
      ],
      modules: [
        {
          classCode: 'Module 01',
          title: { bn: 'US Copyright Policy, Fair Use & Content ID Mastery', en: 'US Copyright Policy, Fair Use & Content ID Mastery' },
          topics: [
            { bn: 'ইউএস কপিরাইট আইন, ফেয়ার ইউজ রুলস এবং কপিরাইট ক্লেইম ও স্ট্রাইক হ্যান্ডলিং', en: 'US Copyright law, Fair Use principles & claim/strike protection' },
            { bn: 'Monetization Reject Solution এবং নিরাপদ কনটেন্ট ট্রান্সফরমেশন', en: 'Monetization rejection solutions & safe transformative editing' },
          ],
        },
        {
          classCode: 'Module 02',
          title: { bn: 'Video Coding Master System (Free Coding & Paid Coding)', en: 'Video Coding System (Free Coding & Paid Coding)' },
          topics: [
            { bn: 'English Movie Sites, Kolkata Movie Sites, Cartoon & Indian Serial সোর্সিং', en: 'Sourcing English/Kolkata Movies, Cartoons & Serials safely' },
            { bn: 'প্র্যাকটিক্যাল Free Coding এবং অ্যাডভান্সড Paid Coding অডিও-ভিডিও প্রসেসিং', en: 'Practical Free Coding & advanced Paid Coding pipelines' },
          ],
        },
      ],
    },
    {
      id: 'ai-video-animation',
      slug: 'ai-course-vo3-video-generation',
      category: 'ai-content',
      artwork: 'ai-animation',
      featured: true,
      badge: {
        bn: 'কোর্স ০৬ · ১৫ ক্লাস ফ্ল্যাগশিপ VO3 এআই',
        en: 'Course 06 · 15-Class VO3 AI Flagship',
      },
      title: {
        bn: 'AI Course (VO3 Video Generation) — Short Films, AI Movie, AI Drama, AI Story',
        en: 'AI Course (VO3 Video Generation) — Short Films, AI Movie, AI Drama, AI Story',
      },
      subtitle: {
        bn: 'VO3 ভিডিও জেনারেশন, Claude/Gemini/Flow/Runway/Suno/ElevenLabs দিয়ে Short Films, AI Movie, AI Drama, AI Story ও ১ ঘণ্টার লং ভিডিও তৈরির ১৫ ক্লাসের সম্পূর্ণ প্রোগ্রাম।',
        en: 'Complete 15-class flagship program covering VO3 Video Generation, Short Films, AI Movies, AI Dramas, AI Stories, Suno AI Music, and full Monetization.',
      },
      instructor: {
        bn: 'স্বর্ণা আইটি লিড মেন্টর প্যানেল',
        en: 'Sorna IT Lead Mentor Panel',
      },
      instructorRole: {
        bn: 'ফাউন্ডার ও সিনিয়র AI ভিডিও স্পেশালিস্ট',
        en: 'Founder & Senior AI Video Specialist',
      },
      price: 3500,
      originalPrice: 6000,
      enrolledCount: 220,
      rating: 5.0,
      duration: { bn: '২ মাস (প্রতি মাসে ২টি ব্যাচ)', en: '2 Months (2 Batches / Month)' },
      totalClasses: { bn: '১৫টি মূল ক্লাস + ৩টি বোনাস মডিউল', en: '15 Core Classes + 3 Bonus Modules' },
      deliveryMode: 'hybrid',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ স্পেশাল ব্যাচ', en: 'January 2027 Special Batch' },
      pdfOutlineUrl: './assets/sorna-it-academy-course-outline.pdf',
      highlights: [
        {
          bn: 'VO3 দিয়ে Short Films, AI Movie, AI Drama, AI Story ও ১০ মি.–১ ঘণ্টার লং ভিডিও তৈরি',
          en: 'Create Short Films, AI Movies, AI Dramas, AI Stories & 1-hour videos with VO3',
        },
        {
          bn: 'লাইফটাইম রেকর্ডেড ক্লাস ও UltraViewer-এ সরাসরি ১-১ সাপোর্ট সিস্টেম',
          en: 'Lifetime Recorded Classes + 1-on-1 UltraViewer direct remote support',
        },
        {
          bn: 'কোর্স শেষে প্রাইভেট গ্রুপভিত্তিক কাজ করে $2K – $5K ইনকাম করার সুযোগ',
          en: 'Post-course private group teamwork opportunity targeting $2K – $5K income',
        },
      ],
      modules: [
        {
          classCode: 'Class 01',
          title: { bn: 'Introduction & Software Setup', en: 'Introduction & Software Setup' },
          topics: [
            { bn: 'সকলের পরিচয়, সাইট পরিচিতি এবং প্রয়োজনীয় Apps Download', en: 'Batch orientation, platform walkthrough & required Apps Download' },
            { bn: 'Video & Audio Generation Sites: Claude AI, Gemini AI, Flow AI, Google AI Studio, Suno AI, DeepSeek AI, ChatGPT, Runway AI, Vids AI, ElevenLabs (Paid Voice)', en: 'Video & Audio Generation Sites: Claude AI, Gemini AI, Flow AI, Google AI Studio, Suno AI, DeepSeek AI, ChatGPT, Runway AI, Vids AI, ElevenLabs (Paid Voice)' },
            { bn: 'Bonus Software: BlueStacks App, Cricfy TV, HDStream TV, OBS Studio, Replug Setup, TDR Nova', en: 'Bonus Software: BlueStacks App, Cricfy TV, HDStream TV, OBS Studio, Replug Setup, TDR Nova' },
          ],
        },
        {
          classCode: 'Class 02',
          title: { bn: 'Facebook & YouTube Account Setup + Cyber Security', en: 'Facebook & YouTube Account Setup + Cyber Security' },
          topics: [
            { bn: 'Professional Gmail Account তৈরি, 2-Step Verification ও Recovery Email Setup', en: 'Professional Gmail creation, 2-Step Verification & Recovery Email Setup' },
            { bn: 'Facebook Account তৈরি ও Professional Mode সেটআপ', en: 'Facebook Account creation & Professional Mode setup' },
            { bn: 'অ্যাকাউন্ট সুরক্ষায় পূর্ণাঙ্গ Cyber Security System', en: 'Complete Cyber Security System for channel & page protection' },
          ],
        },
        {
          classCode: 'Bonus Module',
          isBonus: true,
          title: { bn: 'Monetization System & Inauthentic Content Solution (Bonus)', en: 'Monetization System & Inauthentic Content Solution (Bonus)' },
          topics: [
            { bn: 'YouTube Monetization Policy (Long: ৪০০০ ঘণ্টা ও ১০০০ সাব | Shorts: ৯০ দিনে ১০M ভিউ)', en: 'YouTube Monetization Policy (Long: 4,000h & 1K Subs | Shorts: 10M views in 90 days)' },
            { bn: 'Facebook Monetization Policy (৫০০০ ফলোয়ার ও ৬০,০০০ মিনিট ওয়াচটাইম)', en: 'Facebook Monetization Policy (5,000 followers & 60k minutes watchtime)' },
            { bn: 'Facebook Reels Upload Strategy, Content Calendar, Video Scheduling, AI Content System ও Inauthentic Content সমাধান', en: 'Facebook Reels Upload Strategy, Content Calendar, Scheduling & Inauthentic Content fix' },
          ],
        },
        {
          classCode: 'Class 03',
          title: { bn: 'Brand YouTube Channel Create & Facebook Page Setup', en: 'Brand YouTube Channel Create & Facebook Page Setup' },
          topics: [
            { bn: 'প্রফেশনাল Brand Name নির্বাচন, YouTube Channel Create ও Channel Verification', en: 'Brand Name selection, YouTube Channel creation & verification' },
            { bn: 'VidIQ Setup ও TubeBuddy Setup', en: 'VidIQ Setup & TubeBuddy Setup' },
            { bn: 'Facebook Page Create, Channel Branding, Logo & Banner Design (Canva & AI) এবং Basic SEO Setup', en: 'Facebook Page creation, Channel Branding, Canva & AI Logo/Banner Design & Basic SEO' },
          ],
        },
        {
          classCode: 'Class 04',
          title: { bn: 'VO3 AI Shorts & Reels Creation & Viral Upload Tricks', en: 'VO3 AI Shorts & Reels Creation & Viral Upload Tricks' },
          topics: [
            { bn: 'Niche Selection, Viral Topic Research (China Video, Duet Video), AI Script Writing ও 1-Click AI Video Creation', en: 'Niche Selection, Viral Topic Research, AI Script Writing & 1-Click AI Video Creation' },
            { bn: 'AI Voice (VO3 & Google AI Studio) এবং হাল্কের ভিডিও, বিড়ালের ভিডিও, কার্টুন ভিডিও, গরিলার ভিডিও, সবজি/খাবার/ফল/ইলেকট্রনিক ভিডিও তৈরি', en: 'VO3 & Google AI Studio Voice plus Hulk, Cat, Cartoon, Gorilla, Vegetable, Food, Fruit & Electronics viral AI videos' },
            { bn: 'Master Prompt System প্রদান, Video Editing (CapCut Pro & Premiere Pro), YouTube & FB Guideline, Shorts Upload Tricks ও Video Scheduling', en: 'Master Prompt System, CapCut Pro & Premiere Pro editing, Shorts upload tricks & scheduling' },
          ],
        },
        {
          classCode: 'Class 05',
          title: { bn: 'Short Films, AI Movie, AI Drama & AI Story Long Video (10 Min – 1 Hour)', en: 'Short Films, AI Movie, AI Drama & AI Story Long Videos (10 Min – 1 Hour)' },
          topics: [
            { bn: 'Story Research, AI Script Writing ও Scene-Based Short Films / AI Movie / AI Drama Creation', en: 'Story Research, AI Script Writing & Scene-Based Short Films, AI Movies & Dramas' },
            { bn: 'Prompt to Video / Image to Video (VO3 & Runway) এবং AI Voice (Google AI Studio / ElevenLabs)', en: 'Prompt-to-Video / Image-to-Video (VO3 & Runway) & ElevenLabs voiceovers' },
            { bn: '১০ মিনিট থেকে ১ ঘণ্টার লং AI স্টোরি ভিডিও তৈরি, AI Image Generation, AI Thumbnail ও Scheduling', en: '10-minute to 1-hour AI Story production, AI Thumbnails & scheduling' },
          ],
        },
        {
          classCode: 'Class 06',
          title: { bn: 'Long Video SEO & High-Ranking Upload', en: 'Long Video SEO & High-Ranking Upload' },
          topics: [
            { bn: 'On-Page SEO, Off-Page SEO এবং সঠিক Video Upload Method', en: 'On-Page SEO, Off-Page SEO & structured Video Upload Method' },
            { bn: 'Automatic Title, Tag, Description, Thumbnail Upload এবং ১০০% SEO Score Optimization', en: 'Automated metadata workflow, high-CTR Thumbnail Upload & SEO Score Optimization' },
          ],
        },
        {
          classCode: 'Class 07',
          title: { bn: 'Suno AI Music & Islamic Ghazal Creation', en: 'Suno AI Music & Islamic Ghazal Creation' },
          topics: [
            { bn: 'Suno AI দিয়ে অরিজিনাল গান তৈরি এবং গজল তৈরি', en: 'Creating original songs and Islamic Ghazals with Suno AI' },
            { bn: 'Video Link থেকে গান তৈরি এবং সম্পূর্ণ Copyright-Free Music System', en: 'Generating tracks from reference Video Links & Copyright-Free Music System' },
          ],
        },
        {
          classCode: 'Class 08',
          title: { bn: 'Advanced Channel Branding & Ecosystem Linking', en: 'Advanced Channel Branding & Ecosystem Linking' },
          topics: [
            { bn: 'সঠিক নিয়মে Playlist তৈরি, Community Tab ও Photo Upload কৌশল', en: 'High-retention Playlists, Community Tab engagement & Photo posts' },
            { bn: 'Other Channel Linking এবং শক্তিশালী Brand Identity তৈরি', en: 'Multi-channel cross-linking & cohesive Brand Identity' },
          ],
        },
        {
          classCode: 'Class 09',
          title: { bn: 'AI Cartoon Video & Bangla Cartoon Voice', en: 'AI Cartoon Video & Bangla Cartoon Voice' },
          topics: [
            { bn: 'কনসিসটেন্ট Cartoon Character Creation, AI Voice ও ন্যাচারাল Bangla Cartoon Voice', en: 'Consistent Cartoon Character Creation & natural Bangla Cartoon Voiceovers' },
            { bn: 'Cartoon Upload অপ্টিমাইজেশন এবং Viral System', en: 'Cartoon Upload optimization & viral growth system' },
          ],
        },
        {
          classCode: 'Class 10',
          title: { bn: 'AI News & Ready-Made News Video Studio', en: 'AI News & Ready-Made News Video Studio' },
          topics: [
            { bn: 'AI News Script লেখা এবং Ready-Made News Video Tools এর ব্যবহার', en: 'Automated AI News Scriptwriting & Ready-Made News Video Tools' },
            { bn: 'নিউজ প্রেজেন্টার AI Voice, News Upload ও ব্রডকাস্ট স্টাইল AI Thumbnail', en: 'Broadcast AI Voice, rapid News Upload & News Thumbnails' },
          ],
        },
        {
          classCode: 'Class 11',
          isBonus: true,
          title: { bn: 'Video Coding Master System (Bonus)', en: 'Video Coding Master System (Bonus)' },
          topics: [
            { bn: 'English Movie Sites, Kolkata Movie Sites, Cartoon Video Sites ও Indian Serial Sites সোর্সিং', en: 'Sourcing English Movie, Kolkata Movie, Cartoon & Indian Serial portals' },
            { bn: 'প্র্যাকটিক্যাল Free Coding এবং প্রিমিয়াম Paid Coding মেথড', en: 'Practical Free Coding & advanced Paid Coding workflows' },
          ],
        },
        {
          classCode: 'Class 12',
          isBonus: true,
          title: { bn: 'No-Copyright Live Streaming Setup (Bonus)', en: 'No-Copyright Live Streaming Setup (Bonus)' },
          topics: [
            { bn: 'Cricket Live (IPL/BPL/PPL/SPL), Football Live, News Live ও Waz Live সেটআপ', en: 'Cricket Live (IPL/BPL/PPL/SPL), Football Live, News Live & Waz Live' },
            { bn: 'নিরাপদ No-Copyright Live Setup ও OBS প্রো কনফিগারেশন', en: 'Safe No-Copyright Live Setup & OBS Studio broadcast configuration' },
          ],
        },
        {
          classCode: 'Class 13',
          title: { bn: 'Copyright Policy, Strike Handling & Problem Solving', en: 'Copyright Policy, Strike Handling & Problem Solving' },
          topics: [
            { bn: 'Copyright Policy, Strike Handling এবং সঠিক Fair Use গাইডলাইন', en: 'Copyright Policy mastery, Strike Handling & Fair Use guidelines' },
            { bn: 'Low View Problem সমাধান এবং Monetization Reject Solution', en: 'Fixing Low View bottlenecks & Monetization Rejection appeals' },
          ],
        },
        {
          classCode: 'Class 14',
          title: { bn: 'Monetization Apply, Google AdSense, Bank & Tax Setup', en: 'Monetization Apply, Google AdSense, Bank & Tax Setup' },
          topics: [
            { bn: 'YouTube Monetization Apply এবং Facebook Monetization Apply', en: 'Step-by-step YouTube & Facebook Monetization applications' },
            { bn: 'Bank Account Setup, Google AdSense Setup, PIN Verification ও Tax Information সাবমিশন', en: 'Bank Account linking, Google AdSense, PIN Verification & US Tax setup' },
          ],
        },
        {
          classCode: 'Class 15',
          title: { bn: 'Private Group, Team Work & Monthly Income Planning', en: 'Private Group, Team Work & Monthly Income Planning' },
          topics: [
            { bn: 'Private Group Create, Batch Winner ঘোষণা ও Team Member Setup', en: 'Private Group onboarding, Batch Winner recognition & Team Member Setup' },
            { bn: 'Task Distribution এবং $2K – $5K Monthly Income Planning রোডম্যাপ', en: 'Structured Task Distribution & $2K – $5K Monthly Income Planning roadmap' },
          ],
        },
      ],
    },
    {
      id: 'web-design-coding',
      slug: 'modern-web-design-coding',
      category: 'coding-automation',
      artwork: 'web-coding',
      badge: { bn: 'টেক ট্র্যাক · মেন্টর: কাউসার', en: 'Tech Track · Mentor: Kawsar' },
      title: {
        bn: 'মডার্ন ওয়েব ডিজাইন, ফুল-স্ট্যাক কোডিং ও এআই ওয়েব বিল্ডিং',
        en: 'Modern Web Design, Full-Stack Coding & AI Web Development',
      },
      subtitle: {
        bn: 'প্রিমিয়াম ই-কমার্স, একাডেমি পোর্টাল, অ্যাডমিন প্যানেল, ডোমেইন-হোস্টিং ও সিপ্যানেল ডিপ্লয়মেন্ট হাতে-কলমে শিখুন।',
        en: 'Build luxury e-commerce stores, LMS portals, custom admin dashboards, and deploy live on cPanel, Netlify & cloud.',
      },
      instructor: { bn: 'কাউসার (Kawsar)', en: 'Kawsar' },
      instructorRole: { bn: 'লিড ওয়েব ডেভেলপার ও টেক ইন্সট্রাক্টর', en: 'Lead Web Developer & Tech Instructor' },
      price: 3500,
      originalPrice: 6000,
      enrolledCount: 95,
      rating: 5.0,
      duration: { bn: '২.৫ মাস', en: '2.5 Months' },
      totalClasses: { bn: '২০টি লাইভ প্রজেক্ট ক্লাস', en: '20 Live Project Classes' },
      deliveryMode: 'hybrid',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ নতুন ব্যাচ', en: 'January 2027 New Batch' },
      highlights: [
        { bn: 'HTML, CSS, JavaScript, React ও মডার্ন AI কোডিং ওয়ার্কফ্লো', en: 'HTML, CSS, JavaScript, React & modern AI-assisted coding workflows' },
        { bn: 'ডাটাবেস, পেমেন্ট ফর্ম, অ্যাডমিন প্যানেল ও কুপন সিস্টেম তৈরি', en: 'Databases, checkout forms, admin dashboards & coupon engines' },
        { bn: 'রিয়েল ক্লায়েন্ট প্রজেক্ট ও লাইভ cPanel / Cloud হোস্টিং ডিপ্লয়মেন্ট', en: 'Real client portfolio builds & live cPanel / Cloud deployment' },
      ],
      modules: [
        {
          classCode: 'Module 01',
          title: { bn: 'মডার্ন ফ্রন্টএন্ড ডিজাইন ও রেসপনসিভ ইউআই সিস্টেম', en: 'Modern Frontend Design & Responsive UI Systems' },
          topics: [
            { bn: 'টাইপোগ্রাফি, কালার আর্কিটেকচার, মোবাইল-ফার্স্ট লেআউট ও কম্পোনেন্ট ডিজাইন', en: 'Typography, color architecture, mobile-first layouts & components' },
          ],
        },
        {
          classCode: 'Module 02',
          title: { bn: 'ফুল-স্ট্যাক ফিচার, Supabase ও লাইভ হোস্টিং ডিপ্লয়মেন্ট', en: 'Full-Stack Features, Supabase & Live Hosting Deployment' },
          topics: [
            { bn: 'অথেনটিকেশন, অ্যাডমিন প্যানেল ও ডোমেইন-হোস্টিং লাইভ সেটআপ', en: 'Authentication, admin control centers & live domain/cPanel launch' },
          ],
        },
      ],
    },
    {
      id: 'game-development',
      slug: 'game-making-development',
      category: 'coding-automation',
      artwork: 'game-dev',
      badge: { bn: 'টেক ট্র্যাক · মেন্টর: কাউসার', en: 'Tech Track · Mentor: Kawsar' },
      title: {
        bn: 'গেম মেকিং ও ইন্টারেক্টিভ ২ডি/থ্রিডি গেম ডেভেলপমেন্ট কোর্স',
        en: 'Game Making & Interactive 2D/3D Game Development Course',
      },
      subtitle: {
        bn: 'ব্রাউজার, পিসি ও মোবাইলের জন্য আকর্ষণীয় ২ডি ও থ্রিডি গেম তৈরি, ক্যারেক্টার কন্ট্রোল, সাউন্ড ও পাবলিশিং শিখুন।',
        en: 'Design, code, and ship playable 2D & 3D web and mobile games with physics, UI HUDs, audio, and monetization.',
      },
      instructor: { bn: 'কাউসার (Kawsar)', en: 'Kawsar' },
      instructorRole: { bn: 'গেম ও ইন্টারেক্টিভ মিডিয়া ডেভেলপার', en: 'Game & Interactive Media Developer' },
      price: 4000,
      originalPrice: 6500,
      enrolledCount: 68,
      rating: 4.9,
      duration: { bn: '২.৫ মাস', en: '2.5 Months' },
      totalClasses: { bn: '১৮টি প্র্যাকটিক্যাল ক্লাস', en: '18 Practical Classes' },
      deliveryMode: 'online',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ ব্যাচ', en: 'January 2027 Batch' },
      highlights: [
        { bn: 'গেম লুপ, লেভেল ডিজাইন, ফিজিক্স ও থ্রিডি অ্যাসেট পাইপলাইন', en: 'Core game loops, level design, physics & 3D asset pipelines' },
        { bn: '৩টি সম্পূর্ণ প্লেয়েবল গেম প্রজেক্ট পোর্টফোলিও তৈরি', en: 'Build 3 complete playable game portfolio projects' },
        { bn: 'ওয়েব ও মোবাইল অ্যাপ হিসেবে গেম পাবলিশিং গাইডলাইন', en: 'Publishing games for web portals and mobile platforms' },
      ],
      modules: [
        {
          classCode: 'Module 01',
          title: { bn: '২ডি ও থ্রিডি গেম ফাউন্ডেশন ও প্লেয়ার মেকানিক্স', en: '2D & 3D Game Foundations & Player Mechanics' },
          topics: [
            { bn: 'সিন সেটআপ, ক্যামেরা কন্ট্রোল, কলিশন ও স্কোরিং সিস্টেম', en: 'Scene setup, camera controls, collision & scoring systems' },
          ],
        },
        {
          classCode: 'Module 02',
          title: { bn: 'গেম ইউআই, সাউন্ড ইফেক্ট ও পারফরম্যান্স অপ্টিমাইজেশন', en: 'Game UI, Audio Polish & Release Packaging' },
          topics: [
            { bn: 'মেনু, HUD, ভিজ্যুয়াল ইফেক্ট ও রিলিজ বিল্ড তৈরি', en: 'Menus, HUDs, visual effects & production builds' },
          ],
        },
      ],
    },
    {
      id: 'n8n-automation',
      slug: 'n8n-ai-workflow-automation',
      category: 'coding-automation',
      artwork: 'n8n-automation',
      badge: { bn: 'টেক ট্র্যাক · মেন্টর: কাউসার', en: 'Tech Track · Mentor: Kawsar' },
      title: {
        bn: 'n8n এআই এজেন্ট ও বিজনেস ওয়ার্কফ্লো অটোমেশন মাস্টারক্লাস',
        en: 'n8n AI Agents & Business Workflow Automation Masterclass',
      },
      subtitle: {
        bn: 'কোডিং ছাড়াই ও কোডিংসহ n8n দিয়ে ফেসবুক মেসেঞ্জার বট, সোশ্যাল মিডিয়া অটো পোস্ট, গুগল শিট ও এআই এজেন্ট তৈরি করুন।',
        en: 'Automate content pipelines, WhatsApp/Messenger AI replies, CRM sheets, and multi-step AI agents using n8n.',
      },
      instructor: { bn: 'কাউসার (Kawsar)', en: 'Kawsar' },
      instructorRole: { bn: 'এআই ও অটোমেশন ইঞ্জিনিয়ার', en: 'AI & Automation Engineer' },
      price: 3000,
      originalPrice: 5200,
      enrolledCount: 84,
      rating: 5.0,
      duration: { bn: '১.৫ মাস', en: '1.5 Months' },
      totalClasses: { bn: '১৪টি লাইভ ক্লাস', en: '14 Live Classes' },
      deliveryMode: 'online',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ ব্যাচ', en: 'January 2027 Batch' },
      highlights: [
        { bn: 'n8n সেলফ-হোস্টিং ও ক্লাউড ওয়ার্কফ্লো আর্কিটেকচার', en: 'n8n self-hosting & cloud workflow architecture' },
        { bn: 'Gemini / OpenAI সংযুক্ত স্মার্ট কাস্টমার সাপোর্ট ও কনটেন্ট এজেন্ট', en: 'Gemini / LLM-powered smart support & content agents' },
        { bn: 'Google Sheets, Telegram, Email ও Webhook রিয়েল-টাইম ইন্টিগ্রেশন', en: 'Real-time Google Sheets, Telegram, Email & Webhook integrations' },
      ],
      modules: [
        {
          classCode: 'Module 01',
          title: { bn: 'n8n কোর নোডস, ওয়েবহুক ও এপিআই কানেক্টিভিটি', en: 'n8n Core Nodes, Webhooks & API Connectivity' },
          topics: [
            { bn: 'ট্রিগার, ডেটা ট্রান্সফরমেশন ও গুগল ওয়ার্কস্পেস অটোমেশন', en: 'Triggers, JSON transformation & Google Workspace automation' },
          ],
        },
        {
          classCode: 'Module 02',
          title: { bn: 'এআই এজেন্ট বিল্ডিং ও বিজনেস অটোমেশন প্রজেক্ট', en: 'AI Agent Building & Production Automation Pipelines' },
          topics: [
            { bn: 'অটোমেটেড লিড জেনারেশন, রিপ্লাই সিস্টেম ও কনটেন্ট পাবলিশিং', en: 'Automated lead capture, smart replies & content publishing' },
          ],
        },
      ],
    },
    {
      id: 'sia-master-bundle',
      slug: 'sia-all-in-one-career-bundle',
      category: 'bundle',
      artwork: 'master-bundle',
      featured: true,
      badge: { bn: 'সবচেয়ে সাশ্রয়ী ফুল A-to-Z বান্ডেল', en: 'Best Value Full A-to-Z Bundle' },
      title: {
        bn: 'স্বর্ণা আইটি ফুল A-to-Z অল-ইন-ওয়ান ক্যারিয়ার মাস্টার বান্ডেল',
        en: 'Sorna IT Full A-to-Z All-in-One Career Master Bundle',
      },
      subtitle: {
        bn: 'YouTube & Facebook Monetization, Cricket/Football Live Secret, 2D & 3D Cartoon, US Copyright, VO3 AI Movie/Drama + Web/Game/n8n — সব একসাথে!',
        en: 'Unlock all 6 official monetization & AI courses plus Web Coding, Game Dev & n8n Automation in one VIP master track.',
      },
      instructor: {
        bn: 'স্বর্ণা আইটি ফাউন্ডার ও কাউসার (ফুল মেন্টর প্যানেল)',
        en: 'Sorna IT Founder & Kawsar (Full Mentor Panel)',
      },
      instructorRole: { bn: 'কমপ্লিট ক্যারিয়ার মেন্টরশিপ টিম', en: 'Complete Career Mentorship Team' },
      price: 7500,
      originalPrice: 15000,
      enrolledCount: 62,
      rating: 5.0,
      duration: { bn: '৬ মাস সম্পূর্ণ গাইডলাইন + আজীবন অ্যাক্সেস', en: '6 Months Guided Track + Lifetime Access' },
      totalClasses: { bn: '১০০+ লাইভ ও রেকর্ডেড মাস্টারক্লাস', en: '100+ Live & Recorded Masterclasses' },
      deliveryMode: 'bundle',
      batchSchedule: { bn: 'জানুয়ারি ২০২৭ ভিআইপি ব্যাচ', en: 'January 2027 VIP Batch' },
      pdfOutlineUrl: './assets/sorna-it-academy-course-outline.pdf',
      highlights: [
        { bn: 'একাডেমির সকল ৬টি মূল কোর্স + টেক ট্র্যাক ও ভবিষ্যৎ আপডেট সম্পূর্ণ ফ্রি', en: 'Full access to all 6 core courses + tech tracks & future updates' },
        { bn: 'প্রাইভেট ইনকাম গ্রুপ ও ১-১ UltraViewer + Google Meet ভিআইপি সাপোর্ট', en: 'VIP Private Income Group + priority 1-on-1 UltraViewer & Google Meet support' },
        { bn: '৫০% সরাসরি বান্ডেল ছাড় + কুপন কোড প্রযোজ্য', en: '50% bundle savings + eligible for seasonal promo coupons' },
      ],
      modules: [
        {
          classCode: 'Track 01',
          title: { bn: 'YouTube & FB Monetization, Cricket/Football Live, 2D/3D Cartoon, US Copyright & VO3 AI', en: 'All 6 Official SIA Content, Live & AI Courses' },
          topics: [
            { bn: '১৫ ক্লাসের সম্পূর্ণ AI অ্যানিমেশন মডিউল, লাইভ স্ট্রিমিং ও অ্যাডসেন্স সেটআপ', en: 'Complete 15-class AI video blueprint, sports live & AdSense setup' },
          ],
        },
        {
          classCode: 'Track 02',
          title: { bn: 'মডার্ন ওয়েব কোডিং, গেম মেকিং ও n8n অটোমেশন (মেন্টর: কাউসার)', en: 'Modern Web Coding, Game Making & n8n Automation (Mentor: Kawsar)' },
          topics: [
            { bn: 'কাউসার-এর সরাসরি তত্ত্বাবধানে ওয়েবসাইট, গেম ও এআই অটোমেশন প্রজেক্ট বিল্ডিং', en: 'Hands-on web, game, and n8n automation builds led by Kawsar' },
          ],
        },
      ],
    },
  ],
  liveClassroom: {
    isLive: true,
    title: {
      bn: 'জানুয়ারি ২০২৭ নতুন আপডেটেড মডিউল ওরিয়েন্টেশন ও প্রশ্নোত্তর সেশন',
      en: 'January 2027 Updated Module Orientation & Live Q&A Session',
    },
    batchLabel: {
      bn: 'ব্যাচ ০১ (জানুয়ারি ২০২৭) · প্রতি সপ্তাহে লাইভ ক্লাস',
      en: 'Batch 01 (January 2027) · Weekly Live Sessions',
    },
    scheduleText: {
      bn: 'রাত ৯:০০টা — সরাসরি Google Meet লাইভ ক্লাসরুম',
      en: '9:00 PM BD Time — Live via Google Meet Classroom',
    },
    meetUrl: 'https://meet.google.com/',
    mentorName: {
      bn: 'স্বর্ণা আইটি লিড মেন্টর ও কাউসার',
      en: 'Sorna IT Lead Mentor & Kawsar',
    },
    announcement: {
      bn: 'পেমেন্ট অনুমোদিত শিক্ষার্থীরা এখান থেকে এক ক্লিকে সরাসরি লাইভ ক্লাসে যুক্ত হতে পারবেন এবং ক্লাস শেষে রেকর্ডেড ভিডিও অটোমেটিক পেয়ে যাবেন।',
      en: 'Approved students automatically receive one-click live class access here along with instant post-class recordings.',
    },
    chatMessages: [
      {
        id: 'm1',
        senderName: 'Sorna IT Mentor',
        senderRole: 'mentor',
        message: 'স্বাগতম সবাইকে! ক্লাস শুরুর ১০ মিনিট আগে এই প্যানেল থেকে সরাসরি Google Meet-এ জয়েন করবেন। যেকোনো সাপোর্টের জন্য আমাদের অফিশিয়াল WhatsApp Support Group-এ যুক্ত থাকুন।',
        timestamp: '08:50 PM',
      },
      {
        id: 'm2',
        senderName: 'তানভীর হাসান (SIA-0194)',
        senderRole: 'student',
        message: 'আসসালামু আলাইকুম ভাইয়া, আজকের ক্লাসে কি VO3 ভিডিও জেনারেশন ও ইউটিউব মনিটাইজেশন সেটআপ দেখানো হবে?',
        timestamp: '08:54 PM',
      },
      {
        id: 'm3',
        senderName: 'Sorna IT Mentor',
        senderRole: 'mentor',
        message: 'ওয়া আলাইকুমুস সালাম! হ্যাঁ, আজকের সেশনে VO3 মাস্টার প্রম্পট ও এআই ভয়েস জেনারেশন হাতে-কলমে দেখানো হবে।',
        timestamp: '08:56 PM',
      },
    ],
  },
  recordedLessons: [
    {
      id: 'rec-1',
      courseId: 'ai-video-animation',
      moduleNumber: 'Class 01',
      title: {
        bn: 'ক্লাস ০১: VO3 AI টুলস (Claude, Gemini, Flow, Runway, Suno, ElevenLabs) ও সফটওয়্যার সেটআপ',
        en: 'Class 01: Complete VO3 AI Tools Ecosystem & Software Setup',
      },
      duration: '58:20',
      videoUrl: 'https://drive.google.com/file/d/15y7oVHDmSDpdSk6AGlQoUX6ObVEx9LEG/preview',
      resourcesNote: {
        bn: 'ক্লাস নোট, সফটওয়্যার ডাউনলোড লিস্ট ও প্রম্পট শিট সংযুক্ত।',
        en: 'Includes software setup checklist and starter prompt pack.',
      },
    },
    {
      id: 'rec-2',
      courseId: 'yt-monetization',
      moduleNumber: 'Class 02',
      title: {
        bn: 'ক্লাস ০২: ইউটিউব মনিটাইজেশন ড্যাশবোর্ড লাইভ রিভিউ ও অ্যাডসেন্স অপ্টিমাইজেশন',
        en: 'Class 02: YouTube Monetization Dashboard Live Review & AdSense Setup',
      },
      duration: '01:04:15',
      videoUrl: 'https://drive.google.com/file/d/1JQxyByHRsldPFFgxCxuuSTnURPjJSiuo/preview',
      resourcesNote: {
        bn: 'চ্যানেল এসইও ও অ্যাডসেন্স চেকলিস্ট।',
        en: 'Channel SEO and AdSense checklist.',
      },
    },
    {
      id: 'rec-3',
      courseId: 'web-design-coding',
      moduleNumber: 'Class 01',
      title: {
        bn: 'ক্লাস ০১: মডার্ন ওয়েব আর্কিটেকচার, কম্পোনেন্ট ডিজাইন ও লাইভ হোস্টিং সেটআপ',
        en: 'Class 01: Modern Web Architecture, UI Components & Hosting Setup',
      },
      duration: '01:05:10',
      videoUrl: 'https://www.youtube.com/embed/Tn6-PIqc4UM',
      resourcesNote: {
        bn: 'স্টার্টার প্রজেক্ট কোড ও ডিপ্লয়মেন্ট চেকলিস্ট।',
        en: 'Starter project repository and cPanel deployment checklist.',
      },
    },
  ],
  publicVideos: [
    // Real Google Drive Income Proof Videos (01.mp4 - 07.mp4) directly from client's Drive folder!
    {
      id: 'sv-5',
      category: 'success',
      title: {
        bn: 'লাইভ ক্লাসে শিক্ষার্থী রুবেলের ইউটিউব স্টুডিও ইনকাম প্রুফ — মাত্র ২৮ দিনে ৪.৫ লক্ষ+ ভিউ ও ৭১.৬K ওয়াচ আওয়ার!',
        en: 'Student Rubel Live YouTube Studio Proof — 452.5K Views & 71.6K Watch Hours in 28 Days!',
      },
      studentOrTopic: {
        bn: 'শিক্ষার্থী: রুবেল · স্বর্ণা আইটি লাইভ Google Meet রিভিউ (Income Proof #05)',
        en: 'Student: Rubel · Sorna IT Live Google Meet Review (Income Proof #05)',
      },
      metricBadge: { bn: '৪৫২.৫K ভিউ · মনিটাইজড', en: '452.5K Views · Monetized' },
      youtubeUrl: 'https://drive.google.com/file/d/15y7oVHDmSDpdSk6AGlQoUX6ObVEx9LEG/preview',
      thumbnailUrl: './assets/income-proof/proof-5.jpg',
    },
    {
      id: 'sv-4',
      category: 'success',
      title: {
        bn: 'শিক্ষার্থী মো. আল আমিনের বাংলা গল্পের চ্যানেলে গ্রিন ডলার ($) মনিটাইজেশন প্রুফ — লাইভ Google Meet সেশন!',
        en: 'Student MD Al Amin Presenting Live Green Dollar ($) Monetized YouTube Studio in Class!',
      },
      studentOrTopic: {
        bn: 'শিক্ষার্থী: MD Al Amin · চ্যানেল: আলোর ঘর গল্প (Income Proof #04)',
        en: 'Student: MD Al Amin · Channel: Alor Ghor Golpo (Income Proof #04)',
      },
      metricBadge: { bn: 'গ্রিন ডলার ($) চালু', en: 'Green Dollar ($) Live' },
      youtubeUrl: 'https://drive.google.com/file/d/1JQxyByHRsldPFFgxCxuuSTnURPjJSiuo/preview',
      thumbnailUrl: './assets/income-proof/proof-4.jpg',
    },
    {
      id: 'sv-1',
      category: 'success',
      title: {
        bn: '২৯ জন শিক্ষার্থীর সামনে লাইভ স্ক্রিন শেয়ার — ১৯৯K, ১০০K ও ৭৪K সাবস্ক্রাইবার চ্যানেলের রিয়েল প্রুফ!',
        en: 'Live Screen Share in Front of 29 Students — 199K, 100K & 74K Subscriber Channels Proof!',
      },
      studentOrTopic: {
        bn: 'শিক্ষার্থী: Dj Anarul · ২৯ জন লাইভ ব্যাচ মেম্বার (Income Proof #01)',
        en: 'Student: Dj Anarul · 29 Live Batch Members (Income Proof #01)',
      },
      metricBadge: { bn: '১৯৯K+ সাবস্ক্রাইবার', en: '199K+ Subscribers' },
      youtubeUrl: 'https://drive.google.com/file/d/1hLEvBW4jldOszrlWWO9b4l5C99UoZ7CU/preview',
      thumbnailUrl: './assets/income-proof/proof-1.jpg',
    },
    {
      id: 'sv-2',
      category: 'success',
      title: {
        bn: 'স্বর্ণা আইটি লাইভ ব্যাচে ২৪ জন শিক্ষার্থীর সাথে চ্যানেল গ্রোথ ও মনিটাইজেশন লাইভ সাপোর্ট প্রুফ',
        en: 'Live Channel Growth & Monetization Proof Session With 24 Active Students',
      },
      studentOrTopic: {
        bn: 'স্বর্ণা আইটি লাইভ Google Meet সেশন · ২৪ জন শিক্ষার্থী (Income Proof #02)',
        en: 'Sorna IT Live Google Meet Session · 24 Students (Income Proof #02)',
      },
      metricBadge: { bn: 'লাইভ ব্যাচ প্রুফ #০২', en: 'Live Proof #02' },
      youtubeUrl: 'https://drive.google.com/file/d/1Hd80OcDt142lM0BvsSryGPEfNiKMZahi/preview',
      thumbnailUrl: './assets/income-proof/proof-2.jpg',
    },
    {
      id: 'sv-3',
      category: 'success',
      title: {
        bn: '২৬ জন শিক্ষার্থীর অংশগ্রহণে লাইভ প্রশ্নোত্তর ও চ্যানেল ইনকাম অডিট সেশন',
        en: 'Live Channel Revenue Audit & Q&A Session With 26 Batch Students',
      },
      studentOrTopic: {
        bn: 'স্বর্ণা আইটি লাইভ Google Meet ক্লাস · ২৬ জন শিক্ষার্থী (Income Proof #03)',
        en: 'Sorna IT Live Google Meet Class · 26 Students (Income Proof #03)',
      },
      metricBadge: { bn: 'লাইভ ব্যাচ প্রুফ #০৩', en: 'Live Proof #03' },
      youtubeUrl: 'https://drive.google.com/file/d/1oxBHZlyoopQMU5DAHINmNZWEEaxWLulQ/preview',
      thumbnailUrl: './assets/income-proof/proof-3.jpg',
    },
    {
      id: 'sv-6',
      category: 'success',
      title: {
        bn: '৫০ জন শিক্ষার্থীর মেগা লাইভ সাপোর্ট ও চ্যানেল অডিট ক্লাস — স্বর্ণা আইটি একাডেমি',
        en: '50-Student Mega Live Mentorship & Channel Proof Session — Sorna IT Academy',
      },
      studentOrTopic: {
        bn: 'স্বর্ণা আইটি মেগা লাইভ ক্লাস · ৫০ জন অংশগ্রহণকারী (Income Proof #06)',
        en: 'Sorna IT Mega Live Class · 50 Participants (Income Proof #06)',
      },
      metricBadge: { bn: '৫০+ লাইভ শিক্ষার্থী', en: '50+ Live Students' },
      youtubeUrl: 'https://drive.google.com/file/d/10S86wYQPQ28Jp1tlIGVsAMHNYgh7l2JJ/preview',
      thumbnailUrl: './assets/income-proof/proof-6.jpg',
    },
    {
      id: 'sv-7',
      category: 'success',
      title: {
        bn: '৪৫ জন শিক্ষার্থীর সামনে শাহাদাত সরকারের লাইভ স্ক্রিন-শেয়ার পারফরম্যান্স ও ইনকাম প্রুফ',
        en: 'Student Shahadat Sarkar Live Screen-Share Performance Proof in 45-Student Class',
      },
      studentOrTopic: {
        bn: 'শিক্ষার্থী: 02Shahadat Sarkar · ৪৫ জন লাইভ ব্যাচ মেম্বার (Income Proof #07)',
        en: 'Student: 02Shahadat Sarkar · 45 Live Batch Members (Income Proof #07)',
      },
      metricBadge: { bn: '৪৫+ লাইভ রিভিউ', en: '45+ Live Review' },
      youtubeUrl: 'https://drive.google.com/file/d/1p4w6BkMSAaWtLSNR6UP25XihyTT1si-1/preview',
      thumbnailUrl: './assets/income-proof/proof-7.jpg',
    },
    // Public Open Demo Classes
    {
      id: 'dm-1',
      category: 'demo',
      title: {
        bn: 'ফ্রি ডেমো ক্লাস ০১: কীভাবে VO3 এআই দিয়ে Short Films, AI Movie, AI Drama ও স্টোরি ভিডিও বানিয়ে আয় করবেন',
        en: 'Free Demo 01: Creating VO3 AI Short Films, Movies, Dramas & Stories for Monetization',
      },
      studentOrTopic: {
        bn: 'উন্মুক্ত ওরিয়েন্টেশন ক্লাস · লাইভ রেকর্ডিং',
        en: 'Open Orientation Session · Live Recording',
      },
      metricBadge: { bn: 'সবার জন্য ফ্রি', en: 'Free Access' },
      youtubeUrl: 'https://drive.google.com/file/d/15y7oVHDmSDpdSk6AGlQoUX6ObVEx9LEG/preview',
      thumbnailUrl: './assets/income-proof/proof-5.jpg',
    },
    {
      id: 'dm-2',
      category: 'demo',
      title: {
        bn: 'ফ্রি ডেমো ক্লাস ০২: ইউটিউব ও ফেসবুক মনিটাইজেশন পলিসি এবং লাইভ চ্যানেল রিভিউ সেশন',
        en: 'Free Demo 02: YouTube & Facebook Monetization Rules & Live Channel Audit',
      },
      studentOrTopic: {
        bn: 'ফাউন্ডার স্পেশাল গাইডলাইন সেশন',
        en: 'Founder Special Guideline Session',
      },
      metricBadge: { bn: 'সবার জন্য ফ্রি', en: 'Free Access' },
      youtubeUrl: 'https://drive.google.com/file/d/1JQxyByHRsldPFFgxCxuuSTnURPjJSiuo/preview',
      thumbnailUrl: './assets/income-proof/proof-4.jpg',
    },
    {
      id: 'dm-3',
      category: 'demo',
      title: {
        bn: 'ফ্রি ডেমো ক্লাস ০৩: ৫০+ শিক্ষার্থীর সাথে স্বর্ণা আইটির লাইভ গুগল মিট ক্লাস ও সাপোর্ট সিস্টেম',
        en: 'Free Demo 03: Inside Sorna IT Live Google Meet Classroom & 1-1 Support System',
      },
      studentOrTopic: {
        bn: 'লাইভ ক্লাস এক্সপেরিয়েন্স প্রিভিউ',
        en: 'Live Classroom Experience Preview',
      },
      metricBadge: { bn: 'সবার জন্য ফ্রি', en: 'Free Access' },
      youtubeUrl: 'https://drive.google.com/file/d/10S86wYQPQ28Jp1tlIGVsAMHNYgh7l2JJ/preview',
      thumbnailUrl: './assets/income-proof/proof-6.jpg',
    },
  ],
  notices: [
    {
      id: 'nt-1',
      important: true,
      title: {
        bn: 'জানুয়ারি ২০২৭ নতুন আপডেটেড ব্যাচে ভর্তি ও প্রি-বুকিং চলছে!',
        en: 'January 2027 Updated Module Batch Pre-Booking & Admission Open!',
      },
      detail: {
        bn: 'ইউটিউব ও ফেসবুকের সর্বশেষ আপডেট অনুযায়ী আমাদের ৬টি অফিশিয়াল কোর্স (YouTube & FB Monetization, IPL/BPL/PPL/SPL Live Secret, 2D & 3D Cartoon, US Copyright ও VO3 AI Course) নতুন মডিউলে শুরু হচ্ছে। SIA1YEAR কুপনে ২০% ছাড়!',
        en: 'Admissions are open for all 6 official courses with updated January modules. Use coupon SIA1YEAR for 20% off!',
      },
      date: '09/12/2026',
    },
    {
      id: 'nt-2',
      title: {
        bn: 'অফিশিয়াল ২৪/৭ হোয়াটসঅ্যাপ সাপোর্ট গ্রুপ ও পেমেন্ট নম্বর আপডেট',
        en: 'Official 24/7 WhatsApp Support Group & Payment Numbers Notice',
      },
      detail: {
        bn: 'যেকোনো তথ্যের জন্য ২৪/৭ যোগাযোগ: 0188-4530160 এবং IT সংক্রান্ত বিস্তারিত তথ্যের জন্য: 0175-8675483। bKash/Nagad Send Money নম্বর: 01758675483 এবং Rocket নম্বর: 01884530160।',
        en: '24/7 Contact/WhatsApp: 0188-4530160 | IT Related Details: 0175-8675483 | bKash & Nagad Send Money: 01758675483 | Rocket: 01884530160.',
      },
      date: '09/12/2026',
    },
    {
      id: 'nt-3',
      title: {
        bn: 'নতুন টেক ট্র্যাক যুক্ত হলো: ওয়েব ডিজাইন, গেম মেকিং এবং n8n এআই অটোমেশন!',
        en: 'New Tech Tracks Launched: Web Design, Game Making & n8n AI Automation!',
      },
      detail: {
        bn: 'স্বর্ণা আইটি একাডেমিতে এখন কনটেন্ট মনিটাইজেশনের পাশাপাশি মেন্টর কাউসার-এর তত্ত্বাবধানে মডার্ন কোডিং, গেম ডেভেলপমেন্ট ও n8n অটোমেশন কোর্সে ভর্তি হওয়া যাবে।',
        en: 'Alongside content monetization, students can now enroll in Web Design, Game Development, and n8n Automation led by Mentor Kawsar.',
      },
      date: '06/12/2026',
    },
  ],
  exams: [
    {
      id: 'ex-1',
      courseId: 'ai-video-animation',
      title: 'YouTube & Facebook AI Monetization Assessment — Batch Test 01',
      durationMinutes: 15,
      questions: [
        {
          question: 'ইউটিউব লং ভিডিও মনিটাইজেশনের জন্য শেষ ১২ মাসে কত ঘণ্টা ওয়াচটাইম ও সাবস্ক্রাইবার প্রয়োজন?',
          options: [
            '২০০০ ঘণ্টা ও ৫০০ সাবস্ক্রাইবার',
            '৪০০০ ঘণ্টা ও ১০০০ সাবস্ক্রাইবার',
            '৫০০০ ঘণ্টা ও ২০০০ সাবস্ক্রাইবার',
            '১০০০০ ঘণ্টা ও ১০০০ সাবস্ক্রাইবার',
          ],
          correctIndex: 1,
        },
        {
          question: 'ফেসবুক নরমাল মনিটাইজেশন পলিসি অনুযায়ী কত ফলোয়ার ও ওয়াচটাইম প্রয়োজন?',
          options: [
            '১০০০ ফলোয়ার ও ১০,০০০ মিনিট ওয়াচটাইম',
            '৩০০০ ফলোয়ার ও ৩০,০০০ মিনিট ওয়াচটাইম',
            '৫০০০ ফলোয়ার ও ৬০,০০০ মিনিট ওয়াচটাইম',
            '১০,০০০ ফলোয়ার ও ১ লক্ষ মিনিট ওয়াচটাইম',
          ],
          correctIndex: 2,
        },
        {
          question: 'স্বর্ণা আইটি একাডেমিতে শিক্ষার্থীদের সরাসরি পিসিতে ১-১ টেকনিক্যাল সাপোর্ট কোন সফটওয়্যারে দেওয়া হয়?',
          options: ['UltraViewer ও Google Meet', 'শুধুমাত্র ইমেইল', 'টেলিগ্রাম বট', 'কোনো রিমোট সাপোর্ট নেই'],
          correctIndex: 0,
        },
        {
          question: 'Short Films, AI Movie, AI Drama এবং AI Story তৈরির জন্য আমাদের ফ্ল্যাগশিপ কোর্সে কোন AI ভিডিও জেনারেশন শেখানো হয়?',
          options: ['VO3 Video Generation & AI Studio', 'শুধু MS Paint', 'পুরোনো ডস কমান্ড', 'কোনো AI টুল নয়'],
          correctIndex: 0,
        },
      ],
    },
    {
      id: 'ex-2',
      courseId: 'web-design-coding',
      title: 'Modern Web Design & Deployment — Foundation Quiz',
      durationMinutes: 10,
      questions: [
        {
          question: 'মোবাইল ও ডেস্কটপ সব স্ক্রিনে ওয়েবসাইট সুন্দরভাবে ফিট করার কৌশলকে কী বলা হয়?',
          options: ['Responsive Web Design', 'Static Printing', 'Audio Mastering', 'Video Coding'],
          correctIndex: 0,
        },
        {
          question: 'cPanel শেয়ার্ড হোস্টিংয়ে ওয়েবসাইটের মূল ফাইলগুলো সাধারণত কোন ফোল্ডারে আপলোড করতে হয়?',
          options: ['/tmp_cache', 'public_html', '/system32', '/downloads'],
          correctIndex: 1,
        },
      ],
    },
  ],
  students: [
    {
      id: 'st-demo-1',
      sid: 'SIA-2026-0218',
      fullName: 'মাহমুদুল হাসান',
      batchNo: 'Batch-01 (January 2027)',
      phone: '01711223344',
      whatsapp: '01711223344',
      email: 'mahmudul.demo@sornaitacademy.com',
      address: 'মিরপুর ১০, ঢাকা',
      facebookUrl: 'https://facebook.com/mahmudul.demo',
      password: '123456',
      approvedCourseIds: ['ai-video-animation', 'yt-monetization', 'fb-monetization'],
      certificateIssued: true,
      marks: [
        {
          examId: 'ex-1',
          examTitle: 'YouTube & Facebook AI Monetization Assessment — Batch Test 01',
          courseId: 'ai-video-animation',
          score: 100,
          totalQuestions: 4,
          completedAt: '05/12/2026',
        },
      ],
      createdAt: '01/12/2026',
    },
  ],
  orders: [
    {
      id: 'ord-demo-1',
      orderCode: 'ORD-SIA-9012',
      studentSid: 'SIA-2026-0218',
      fullName: 'মাহমুদুল হাসান',
      batchNo: 'Batch-01 (January 2027)',
      phone: '01711223344',
      whatsapp: '01711223344',
      email: 'mahmudul.demo@sornaitacademy.com',
      address: 'মিরপুর ১০, ঢাকা',
      facebookUrl: 'https://facebook.com/mahmudul.demo',
      courseIds: ['ai-video-animation'],
      subtotal: 3500,
      couponCode: 'SIA1YEAR',
      discount: 700,
      total: 2800,
      paymentMethod: 'bKash',
      senderNumber: '01711223344',
      trxId: 'BK98X42SIA',
      status: 'approved',
      syncedToGoogleSheet: true,
      createdAt: '05/12/2026, 09:15 PM',
    },
  ],
  freeBookings: [],
};
