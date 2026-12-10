import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ChevronDown,
  Download,
  GraduationCap,
  ShoppingCart,
  Sparkles,
  Clock,
  Layers,
  Users,
} from 'lucide-react';
import { Course, Lang } from '../types';
import { formatBDT } from '../lib/store';
import { CourseArtwork } from './CourseArtwork';

interface CourseDetailModalProps {
  course: Course | null;
  lang: Lang;
  onClose: () => void;
  onAddToCart: (courseId: string) => void;
  onEnrollNow: (courseId: string) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  lang,
  onClose,
  onAddToCart,
  onEnrollNow,
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <img src="./assets/sia-mark.png" alt="SIA" className="h-6 w-auto" />
            <span className="text-sm font-bold text-[#0B6AB8]">
              {lang === 'bn' ? 'কোর্স কারিকুলাম ও বিস্তারিত মডিউল' : 'Course Syllabus & Detailed Curriculum'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-start">
            <div className="md:col-span-5 overflow-hidden rounded-2xl border border-slate-200">
              <CourseArtwork variant={course.artwork} lang={lang} />
            </div>

            <div className="md:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#F37820]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{course.badge[lang]}</span>
              </span>

              <h2 className="text-2xl font-bold text-slate-900 leading-snug">{course.title[lang]}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{course.subtitle[lang]}</p>

              <div className="flex flex-wrap gap-2.5 pt-1 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5">
                  <Layers className="h-4 w-4 text-[#0B6AB8]" />
                  {course.totalClasses[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5">
                  <Clock className="h-4 w-4 text-[#F37820]" />
                  {course.duration[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5">
                  <Users className="h-4 w-4 text-emerald-600" />
                  {course.enrolledCount}+ {lang === 'bn' ? 'শিক্ষার্থী' : 'Enrolled'}
                </span>
              </div>

              {course.pdfOutlineUrl && (
                <div className="pt-1">
                  <a
                    href={course.pdfOutlineUrl}
                    download="Sorna_IT_Academy_Course_Outline.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#0B6AB8]/30 bg-blue-50/70 px-4 py-2 text-xs sm:text-sm font-bold text-[#0B6AB8] hover:bg-blue-100/70 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {lang === 'bn'
                        ? 'অফিসিয়াল কোর্স আউটলাইন PDF ডাউনলোড করুন'
                        : 'Download Official Course Outline PDF'}
                    </span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Core Highlights */}
          <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-4 sm:p-5">
            <h3 className="text-sm font-bold text-emerald-950 mb-3">
              {lang === 'bn' ? 'এই কোর্সের বিশেষ সুবিধাসমূহ' : 'Special Benefits Included'}
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {course.highlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-2 rounded-xl bg-white p-3 border border-emerald-100">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="text-xs sm:text-[13px] font-medium text-slate-800">{hl[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Organized Class-by-Class Modules Accordion */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'bn'
                  ? `সম্পূর্ণ ক্লাস মডিউল (${course.modules.length}টি ধাপ)`
                  : `Complete Class-by-Class Curriculum (${course.modules.length} Units)`}
              </h3>
              <button
                type="button"
                onClick={() => setOpenIdx(openIdx === -1 ? 0 : -1)}
                className="text-xs font-bold text-[#0B6AB8] hover:underline"
              >
                {openIdx === -1
                  ? lang === 'bn'
                    ? 'প্রথম মডিউল দেখুন'
                    : 'Collapse All'
                  : lang === 'bn'
                  ? 'সবগুলো একসাথে খুলুন'
                  : 'Expand All'}
              </button>
            </div>

            <div className="space-y-2.5">
              {course.modules.map((mod, idx) => {
                const expanded = openIdx === -1 || openIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      mod.isBonus
                        ? 'border-amber-300/80 bg-amber-50/30'
                        : 'border-slate-200 bg-slate-50/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(expanded && openIdx !== -1 ? null : idx)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-white/80"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`rounded-lg px-2.5 py-1 font-latin text-xs font-extrabold ${
                            mod.isBonus
                              ? 'bg-[#F37820] text-white'
                              : 'bg-[#0B6AB8] text-white'
                          }`}
                        >
                          {mod.classCode}
                        </span>
                        <span className="text-sm sm:text-[15px] font-bold text-slate-900">
                          {mod.title[lang]}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          expanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {expanded && (
                      <div className="border-t border-slate-200/70 bg-white px-4 py-3.5">
                        <ul className="space-y-2">
                          {mod.topics.map((tp, tIdx) => (
                            <li key={tIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0B6AB8]" />
                              <span>{tp[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Conversion Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <span className="text-xs text-slate-500 block">
              {lang === 'bn' ? 'কোর্স ফি (কুপন প্রযোজ্য)' : 'Enrollment Fee (Coupon Eligible)'}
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

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onAddToCart(course.id);
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-[#0B6AB8] hover:text-[#0B6AB8]"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>{lang === 'bn' ? 'কার্টে রাখুন' : 'Add to Cart'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnrollNow(course.id);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#E31E24] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#c8191e]"
            >
              <GraduationCap className="h-4 w-4" />
              <span>{lang === 'bn' ? 'এখনই ভর্তি হন' : 'Enroll Now'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
