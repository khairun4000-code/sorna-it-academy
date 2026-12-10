import React from 'react';
import {
  Star,
  ShoppingCart,
  GraduationCap,
  Layers,
  Clock,
  Check,
  FileText,
  Users,
} from 'lucide-react';
import { Course, CourseCategory, Lang } from '../types';
import { formatBDT } from '../lib/store';
import { CourseArtwork } from './CourseArtwork';

interface CoursesSectionProps {
  lang: Lang;
  courses: Course[];
  selectedCategory: CourseCategory;
  onSelectCategory: (cat: CourseCategory) => void;
  searchQuery: string;
  cartIds: string[];
  onAddToCart: (courseId: string) => void;
  onEnrollNow: (courseId: string) => void;
  onViewDetails: (course: Course) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  lang,
  courses,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  cartIds,
  onAddToCart,
  onEnrollNow,
  onViewDetails,
}) => {
  const categories: { id: CourseCategory; label: { bn: string; en: string } }[] = [
    { id: 'all', label: { bn: 'সকল কোর্স', en: 'All Courses' } },
    { id: 'ai-content', label: { bn: 'মনিটাইজেশন, কার্টুন ও VO3 AI', en: 'Monetization, Cartoon & VO3 AI' } },
    { id: 'marketing-live', label: { bn: 'লাইভ সিক্রেট ও US কপিরাইট', en: 'Sports Live & US Copyright' } },
    { id: 'coding-automation', label: { bn: 'ওয়েব, গেম ও n8n অটোমেশন', en: 'Web, Game & n8n' } },
    { id: 'bundle', label: { bn: 'ফুল A-to-Z বান্ডেল', en: 'Full A-to-Z Bundle' } },
  ];

  const q = searchQuery.trim().toLowerCase();
  const filtered = courses.filter((c) => {
    const matchCat = selectedCategory === 'all' || c.category === selectedCategory;
    if (!matchCat) return false;
    if (!q) return true;
    return (
      c.title.bn.toLowerCase().includes(q) ||
      c.title.en.toLowerCase().includes(q) ||
      c.subtitle.bn.toLowerCase().includes(q) ||
      c.subtitle.en.toLowerCase().includes(q) ||
      c.instructor.bn.toLowerCase().includes(q) ||
      c.instructor.en.toLowerCase().includes(q)
    );
  });

  return (
    <section id="sia-courses-section" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        {/* Section Heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {lang === 'bn' ? 'আমাদের প্রফেশনাল কোর্সসমূহ' : 'Our Professional Courses'}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">
              {lang === 'bn'
                ? 'নিজের পছন্দের সিঙ্গেল স্কিল কোর্স অথবা সম্পূর্ণ A-to-Z মাস্টার বান্ডেল সিলেক্ট করে আজই ক্যারিয়ার যাত্রা শুরু করুন।'
                : 'Select an individual specialized skill course or unlock the complete A-to-Z Career Master Bundle.'}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#0B6AB8] text-white shadow-md shadow-blue-900/15'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0B6AB8] hover:text-[#0B6AB8]'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Course Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-lg font-semibold text-slate-800">
              {lang === 'bn'
                ? 'আপনার খোঁজা শব্দ অনুযায়ী কোনো কোর্স পাওয়া যায়নি।'
                : 'No courses matched your current search filter.'}
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="mt-4 rounded-xl bg-[#0B6AB8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#095696]"
            >
              {lang === 'bn' ? 'সবগুলো কোর্স দেখুন' : 'Show All Courses'}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => {
              const inCart = cartIds.includes(course.id);
              const isBundle = course.category === 'bundle';
              const discountPct =
                course.originalPrice > course.price
                  ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
                  : 0;

              return (
                <article
                  key={course.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
                    isBundle
                      ? 'border-amber-400/80 ring-2 ring-amber-400/25'
                      : 'border-slate-200/90 hover:border-[#0B6AB8]/50'
                  }`}
                >
                  {/* Custom Studio Thumbnail */}
                  <div className="relative cursor-pointer" onClick={() => onViewDetails(course)}>
                    <CourseArtwork variant={course.artwork} lang={lang} />
                    {discountPct > 0 && (
                      <span className="absolute right-3 bottom-3 z-20 rounded-lg bg-[#E31E24] px-2.5 py-1 text-xs font-extrabold text-white shadow">
                        {discountPct}% OFF
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    {/* Rating + Enrolled Count */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <div className="inline-flex items-center gap-1 font-bold text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-latin text-slate-800">{course.rating.toFixed(1)}</span>
                        <span className="text-slate-400 font-normal">
                          ({course.batchSchedule[lang]})
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-1 font-medium text-slate-600">
                        <Users className="h-3.5 w-3.5 text-[#0B6AB8]" />
                        <span>
                          {course.enrolledCount}+ {lang === 'bn' ? 'জন' : 'students'}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3
                      onClick={() => onViewDetails(course)}
                      className="mt-2.5 cursor-pointer text-lg font-bold leading-snug text-slate-900 group-hover:text-[#0B6AB8] transition-colors"
                    >
                      {course.title[lang]}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 leading-relaxed">
                      {course.subtitle[lang]}
                    </p>

                    {/* Meta Pills */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                        <Layers className="h-3.5 w-3.5 text-[#0B6AB8]" />
                        <span>{course.totalClasses[lang]}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                        <Clock className="h-3.5 w-3.5 text-[#F37820]" />
                        <span>{course.duration[lang]}</span>
                      </span>
                    </div>

                    {/* Instructor & Curriculum Trigger */}
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B6AB8] text-[11px] font-bold text-white">
                          SIA
                        </span>
                        <div>
                          <div className="font-bold text-slate-800">{course.instructor[lang]}</div>
                          <div className="text-[11px] text-slate-500">{course.instructorRole[lang]}</div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onViewDetails(course)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-bold text-[#0B6AB8] hover:border-[#0B6AB8] hover:bg-blue-50/60 transition-colors"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{lang === 'bn' ? 'মডিউল দেখুন' : 'Curriculum'}</span>
                      </button>
                    </div>

                    {/* Price & Action Footer */}
                    <div className="mt-auto pt-4">
                      <div className="flex items-baseline justify-between border-t border-slate-100 pt-3.5">
                        <div>
                          <span className="text-xs text-slate-500 block">
                            {lang === 'bn' ? 'কোর্স ফি' : 'Course Fee'}
                          </span>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-extrabold text-slate-900">
                              {formatBDT(course.price, lang)}
                            </span>
                            {course.originalPrice > course.price && (
                              <span className="text-sm text-slate-400 line-through">
                                {formatBDT(course.originalPrice, lang)}
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onAddToCart(course.id)}
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                            inCart
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#0B6AB8] hover:text-[#0B6AB8]'
                          }`}
                        >
                          {inCart ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>{lang === 'bn' ? 'কার্টে যুক্ত' : 'Added'}</span>
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="h-3.5 w-3.5" />
                              <span>{lang === 'bn' ? 'কার্টে রাখুন' : 'Add to Cart'}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onEnrollNow(course.id)}
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#E31E24] py-3 text-sm font-bold text-white shadow-sm hover:bg-[#c8191e] transition-colors"
                      >
                        <GraduationCap className="h-4 w-4" />
                        <span>
                          {lang === 'bn' ? 'এখনই কোর্সটি এনরোল করুন' : 'Enroll in This Course Now'}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
