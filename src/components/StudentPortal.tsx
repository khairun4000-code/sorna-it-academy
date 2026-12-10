import React, { useState } from 'react';
import {
  Video,
  BookOpen,
  ClipboardCheck,
  Award,
  LogOut,
  Send,
  Lock,
  CheckCircle2,
  Clock,
  ExternalLink,
  Printer,
  UserPlus,
  LogIn,
  ShieldAlert,
  Download,
} from 'lucide-react';
import {
  Course,
  EnrollmentOrder,
  Lang,
  LiveClassroomState,
  MCQExam,
  RecordedLesson,
  StudentAccount,
} from '../types';
import { calculateGrade, formatBDT } from '../lib/store';

interface StudentPortalProps {
  lang: Lang;
  currentStudent: StudentAccount | null;
  students: StudentAccount[];
  orders: EnrollmentOrder[];
  courses: Course[];
  liveClassroom: LiveClassroomState;
  recordedLessons: RecordedLesson[];
  exams: MCQExam[];
  onLogin: (identifier: string, password: string) => boolean;
  onRegister: (data: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    facebookUrl: string;
    password: string;
  }) => StudentAccount;
  onLogout: () => void;
  onPostLiveMessage: (message: string) => void;
  onSubmitExamScore: (examId: string, examTitle: string, courseId: string, score: number, totalQ: number) => void;
  onBrowseCourses: () => void;
  onOpenAdmin: () => void;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({
  lang,
  currentStudent,
  orders,
  courses,
  liveClassroom,
  recordedLessons,
  exams,
  onLogin,
  onRegister,
  onLogout,
  onPostLiveMessage,
  onSubmitExamScore,
  onBrowseCourses,
  onOpenAdmin,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [identifier, setIdentifier] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [authError, setAuthError] = useState('');

  // Registration fields
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regAddress, setRegAddress] = useState('');
  const [regFb, setRegFb] = useState('');
  const [regPass, setRegPass] = useState('');

  // Dashboard active tab
  const [tab, setTab] = useState<'live' | 'recordings' | 'exams' | 'orders' | 'certificate'>('live');
  const [chatText, setChatText] = useState('');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [activeExam, setActiveExam] = useState<MCQExam | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  if (!currentStudent) {
    const handleLoginSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setAuthError('');
      const ok = onLogin(identifier.trim(), loginPass.trim());
      if (!ok) {
        setAuthError(
          lang === 'bn'
            ? 'মোবাইল নম্বর / ইমেইল / স্টুডেন্ট আইডি অথবা পাসওয়ার্ড মেলেনি।'
            : 'Invalid phone/email/ID or password.'
        );
      }
    };

    const handleRegSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setAuthError('');
      if (!regName.trim() || !regPhone.trim() || regPass.trim().length < 4) {
        setAuthError(
          lang === 'bn'
            ? 'অনুগ্রহ করে নাম, মোবাইল নম্বর এবং কমপক্ষে ৪ অক্ষরের পাসওয়ার্ড দিন।'
            : 'Please enter your name, phone number, and a 4+ character password.'
        );
        return;
      }
      onRegister({
        fullName: regName.trim(),
        phone: regPhone.trim(),
        email: regEmail.trim(),
        address: regAddress.trim(),
        facebookUrl: regFb.trim(),
        password: regPass.trim(),
      });
    };

    return (
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-xl px-4">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <div className="bg-[#070B14] px-6 py-6 text-white text-center">
              <img src="./assets/sia-mark.png" alt="SIA" className="mx-auto h-10 w-auto mb-2" />
              <h1 className="text-2xl font-bold">
                {lang === 'bn' ? 'স্বর্ণা আইটি স্টুডেন্ট পোর্টাল' : 'Sorna IT Student Portal'}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                {lang === 'bn'
                  ? 'অটোমেটিক লাইভ ক্লাসরুম, আজীবন রেকর্ডেড ভিডিও, পরীক্ষা ও মার্কশিট'
                  : 'Automated Live Classroom, Lifetime Recordings, MCQ Exams & Marksheets'}
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              {/* Toggle Login / Register */}
              <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 transition-colors ${
                    authMode === 'login' ? 'bg-white text-[#0B6AB8] shadow-sm' : 'text-slate-600'
                  }`}
                >
                  <LogIn className="h-4 w-4" />
                  <span>{lang === 'bn' ? 'স্টুডেন্ট লগইন' : 'Student Login'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setAuthError('');
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 transition-colors ${
                    authMode === 'register' ? 'bg-white text-[#0B6AB8] shadow-sm' : 'text-slate-600'
                  }`}
                >
                  <UserPlus className="h-4 w-4" />
                  <span>{lang === 'bn' ? 'নতুন অ্যাকাউন্ট' : 'Create Account'}</span>
                </button>
              </div>

              {authError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700">
                  {authError}
                </div>
              )}

              {authMode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn'
                        ? 'মোবাইল নম্বর / ইমেইল / স্টুডেন্ট আইডি'
                        : 'Phone Number / Email / Student ID'}
                    </label>
                    <input
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="01XXXXXXXXX or SIA-2026-0218"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B6AB8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B6AB8] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#E31E24] py-3 text-sm font-bold text-white shadow hover:bg-[#c8191e] transition-colors"
                  >
                    {lang === 'bn' ? 'ড্যাশবোর্ডে প্রবেশ করুন' : 'Sign In to Classroom'}
                  </button>

                  {/* Quick Demo Preview Login */}
                  <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      {lang === 'bn'
                        ? 'ডেমো স্টুডেন্ট হিসেবে ক্লাসরুম প্রিভিউ দেখতে চান?'
                        : 'Preview an approved student classroom account:'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onLogin('01711223344', '123456')}
                      className="rounded-lg bg-[#0B6AB8] px-3 py-1.5 font-bold text-white hover:bg-[#095596]"
                    >
                      {lang === 'bn' ? 'ডেমো স্টুডেন্ট লগইন' : 'Demo Student Login'}
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleRegSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'পূর্ণ নাম *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Phone *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-latin text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {lang === 'bn' ? 'ইমেইল' : 'Email'}
                      </label>
                      <input
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-latin text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'ঠিকানা' : 'Address'}
                    </label>
                    <input
                      type="text"
                      value={regAddress}
                      onChange={(e) => setRegAddress(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'ফেসবুক প্রোফাইল লিংক' : 'Facebook Profile URL'}
                    </label>
                    <input
                      type="url"
                      value={regFb}
                      onChange={(e) => setRegFb(e.target.value)}
                      placeholder="https://facebook.com/..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-latin text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'নতুন পাসওয়ার্ড *' : 'Create Password *'}
                    </label>
                    <input
                      type="password"
                      required
                      value={regPass}
                      onChange={(e) => setRegPass(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#0B6AB8] py-3 text-sm font-bold text-white hover:bg-[#095596]"
                  >
                    {lang === 'bn' ? 'অ্যাকাউন্ট তৈরি করুন' : 'Create Student Account'}
                  </button>
                </form>
              )}

              <div className="border-t border-slate-100 pt-4 text-center">
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-xs font-semibold text-slate-400 hover:text-[#0B6AB8]"
                >
                  {lang === 'bn' ? 'অ্যাডমিন কন্ট্রোল প্যানেল লগইন' : 'Admin Control Panel Access'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const approvedIds = currentStudent.approvedCourseIds || [];
  const hasBundle = approvedIds.includes('sia-master-bundle');
  const unlockedCourses = courses.filter((c) => hasBundle || approvedIds.includes(c.id));
  const myOrders = orders.filter(
    (o) => o.studentSid === currentStudent.sid || o.phone === currentStudent.phone
  );
  const unlockedRecordings = recordedLessons.filter(
    (r) => hasBundle || approvedIds.includes(r.courseId)
  );
  const unlockedExams = exams.filter((ex) => hasBundle || approvedIds.includes(ex.courseId));
  const currentLesson =
    unlockedRecordings.find((r) => r.id === activeLessonId) || unlockedRecordings[0] || null;

  const submitLiveChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    onPostLiveMessage(chatText.trim());
    setChatText('');
  };

  const finishExam = () => {
    if (!activeExam) return;
    let right = 0;
    activeExam.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) right += 1;
    });
    const pct = Math.round((right / activeExam.questions.length) * 100);
    onSubmitExamScore(
      activeExam.id,
      activeExam.title,
      activeExam.courseId,
      pct,
      activeExam.questions.length
    );
    setActiveExam(null);
    setAnswers({});
  };

  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-6 space-y-6">
        {/* Student Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#070B14] p-6 text-white shadow-lg">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B6AB8] text-xl font-extrabold">
              {currentStudent.fullName.charAt(0)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold">{currentStudent.fullName}</h1>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-0.5 font-latin text-xs font-bold text-emerald-300">
                  {currentStudent.sid}
                </span>
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
                {currentStudent.batchNo} · {currentStudent.phone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 no-print">
            <button
              type="button"
              onClick={onBrowseCourses}
              className="rounded-xl bg-[#F37820] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#dc6a18]"
            >
              {lang === 'bn' ? '+ নতুন কোর্সে ভর্তি হন' : '+ Enroll in Course'}
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-white/20"
            >
              <LogOut className="h-4 w-4" />
              <span>{lang === 'bn' ? 'লগআউট' : 'Logout'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 no-print">
          {(
            [
              ['live', Video, lang === 'bn' ? 'লাইভ ক্লাসরুম' : 'Live Classroom'],
              ['recordings', BookOpen, lang === 'bn' ? 'রেকর্ডেড ক্লাস' : 'Recorded Classes'],
              ['exams', ClipboardCheck, lang === 'bn' ? 'MCQ পরীক্ষা ও মার্কশিট' : 'Exams & Marksheet'],
              ['orders', Clock, lang === 'bn' ? 'ভর্তি ও পেমেন্ট স্ট্যাটাস' : 'Enrollment Status'],
              ['certificate', Award, lang === 'bn' ? 'সার্টিফিকেট' : 'Certificate'],
            ] as const
          ).map(([id, Icon, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                tab === id
                  ? 'bg-[#0B6AB8] text-white shadow'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0B6AB8]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: Automated Live Classroom + Live Interaction */}
        {tab === 'live' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold ${
                    liveClassroom.isLive
                      ? 'bg-red-50 text-[#E31E24] border border-red-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      liveClassroom.isLive ? 'bg-[#E31E24] animate-pulse' : 'bg-slate-400'
                    }`}
                  />
                  {liveClassroom.isLive
                    ? lang === 'bn'
                      ? 'লাইভ ক্লাসরুম সক্রিয় আছে'
                      : 'Live Classroom Active'
                    : lang === 'bn'
                    ? 'পরবর্তী নির্ধারিত ক্লাস'
                    : 'Scheduled Next Session'}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {liveClassroom.batchLabel[lang]}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-slate-900">{liveClassroom.title[lang]}</h2>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-sm">
                <div className="font-bold text-slate-800">{liveClassroom.scheduleText[lang]}</div>
                <div className="text-slate-600">
                  {lang === 'bn' ? 'মেন্টর: ' : 'Mentor: '}
                  <span className="font-semibold text-slate-900">{liveClassroom.mentorName[lang]}</span>
                </div>
                <p className="text-xs text-slate-500 pt-1">{liveClassroom.announcement[lang]}</p>
              </div>

              {unlockedCourses.length > 0 ? (
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={liveClassroom.meetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#E31E24] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg hover:bg-[#c8191e]"
                  >
                    <Video className="h-5 w-5" />
                    <span>
                      {lang === 'bn'
                        ? 'সরাসরি Google Meet লাইভ ক্লাসে যোগ দিন'
                        : 'Join Live Class on Google Meet'}
                    </span>
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <a
                    href="./assets/sorna-it-academy-course-outline.pdf"
                    download="Sorna_IT_Academy_Course_Outline.pdf"
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-[#0B6AB8] hover:bg-blue-50"
                  >
                    <Download className="h-4 w-4" />
                    <span>{lang === 'bn' ? 'কোর্স মডিউল PDF' : 'Course Outline PDF'}</span>
                  </a>
                </div>
              ) : (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3">
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <div className="text-sm font-bold text-amber-950">
                      {lang === 'bn'
                        ? 'লাইভ ক্লাসরুম আনলক করতে কোর্সে ভর্তি বা পেমেন্ট অনুমোদন প্রয়োজন'
                        : 'Course Approval Required to Unlock Direct Live Join Link'}
                    </div>
                    <p className="mt-1 text-xs text-amber-800">
                      {lang === 'bn'
                        ? 'আপনি ইতিমধ্যে পেমেন্ট জমা দিয়ে থাকলে অ্যাডমিন অনুমোদনের সাথে সাথেই এখানে জয়েন বাটন সক্রিয় হয়ে যাবে।'
                        : 'If you already submitted your TrxID, the join button unlocks automatically once verified by Admin.'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Live Interaction / Q&A Feed */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 flex flex-col h-[460px]">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                {lang === 'bn'
                  ? 'লাইভ ক্লাস ইন্টারেকশন ও প্রশ্নোত্তর'
                  : 'Live Class Interaction & Q&A'}
              </h3>

              <div className="flex-1 overflow-y-auto py-4 space-y-3">
                {liveClassroom.chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-2xl p-3.5 text-xs sm:text-sm ${
                      msg.senderRole === 'mentor'
                        ? 'bg-blue-50/90 border border-blue-100'
                        : 'bg-slate-50 border border-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`font-bold ${
                          msg.senderRole === 'mentor' ? 'text-[#0B6AB8]' : 'text-slate-800'
                        }`}
                      >
                        {msg.senderName}
                      </span>
                      <span className="font-latin text-[11px] text-slate-400">{msg.timestamp}</span>
                    </div>
                    <p className="text-slate-700">{msg.message}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={submitLiveChat} className="flex gap-2 pt-2 border-t border-slate-100">
                <input
                  type="text"
                  value={chatText}
                  onChange={(e) => setChatText(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'ক্লাস সম্পর্কিত আপনার প্রশ্ন লিখুন...'
                      : 'Ask a question to the mentor...'
                  }
                  className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#0B6AB8] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-xl bg-[#0B6AB8] px-4 py-2 text-white hover:bg-[#095596]"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 2: Lifetime Recorded Classes */}
        {tab === 'recordings' && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            {unlockedRecordings.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <ShieldAlert className="mx-auto h-10 w-10 text-amber-500" />
                <h3 className="text-lg font-bold text-slate-900">
                  {lang === 'bn'
                    ? 'পেমেন্ট অনুমোদনের পর রেকর্ডেড ক্লাস আনলক হবে'
                    : 'Recorded Classes Unlock After Payment Approval'}
                </h3>
                <button
                  type="button"
                  onClick={onBrowseCourses}
                  className="rounded-xl bg-[#0B6AB8] px-5 py-2.5 text-sm font-bold text-white"
                >
                  {lang === 'bn' ? 'কোর্সসমূহ দেখুন' : 'View Courses'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8 space-y-4">
                  {currentLesson && (
                    <>
                      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-black aspect-video">
                        <iframe
                          src={currentLesson.videoUrl}
                          title={currentLesson.title[lang]}
                          className="h-full w-full border-0"
                          allowFullScreen
                        />
                      </div>
                      <div>
                        <span className="rounded-md bg-blue-50 px-2.5 py-1 font-latin text-xs font-bold text-[#0B6AB8]">
                          {currentLesson.moduleNumber} · {currentLesson.duration}
                        </span>
                        <h2 className="mt-2 text-xl font-bold text-slate-900">
                          {currentLesson.title[lang]}
                        </h2>
                        {currentLesson.resourcesNote && (
                          <p className="mt-1 text-sm text-slate-600">
                            {currentLesson.resourcesNote[lang]}
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </div>

                <div className="lg:col-span-4 space-y-2.5">
                  <h3 className="text-sm font-bold text-slate-700 mb-2">
                    {lang === 'bn' ? 'ক্লাস প্লেলিস্ট (আজীবন অ্যাক্সেস)' : 'Class Archive (Lifetime Access)'}
                  </h3>
                  {unlockedRecordings.map((rec) => {
                    const active = currentLesson?.id === rec.id;
                    return (
                      <button
                        key={rec.id}
                        type="button"
                        onClick={() => setActiveLessonId(rec.id)}
                        className={`w-full rounded-2xl border p-3.5 text-left transition-colors ${
                          active
                            ? 'border-[#0B6AB8] bg-blue-50/70'
                            : 'border-slate-200 bg-slate-50/60 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-[#0B6AB8]">
                          <span className="font-latin">{rec.moduleNumber}</span>
                          <span className="font-latin text-slate-500">{rec.duration}</span>
                        </div>
                        <div className="mt-1 text-sm font-bold text-slate-900 line-clamp-2">
                          {rec.title[lang]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Online MCQ Exams & Marksheet */}
        {tab === 'exams' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                {lang === 'bn' ? 'অনলাইন MCQ পরীক্ষা' : 'Online MCQ Assessments'}
              </h2>

              {activeExam ? (
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h3 className="font-bold text-slate-900">{activeExam.title}</h3>
                    <button
                      type="button"
                      onClick={() => setActiveExam(null)}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800"
                    >
                      {lang === 'bn' ? 'বাতিল করুন' : 'Cancel'}
                    </button>
                  </div>

                  {activeExam.questions.map((q, qIdx) => (
                    <div key={qIdx} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                      <div className="text-sm font-bold text-slate-900">
                        {qIdx + 1}. {q.question}
                      </div>
                      <div className="space-y-2">
                        {q.options.map((opt, oIdx) => (
                          <label
                            key={oIdx}
                            className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm hover:border-[#0B6AB8]"
                          >
                            <input
                              type="radio"
                              name={`q-${qIdx}`}
                              checked={answers[qIdx] === oIdx}
                              onChange={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                              className="h-4 w-4 text-[#0B6AB8]"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={finishExam}
                    className="w-full rounded-xl bg-[#E31E24] py-3 text-sm font-bold text-white hover:bg-[#c8191e]"
                  >
                    {lang === 'bn' ? 'উত্তরপত্র জমা দিন' : 'Submit Exam & View Result'}
                  </button>
                </div>
              ) : unlockedExams.length === 0 ? (
                <p className="text-sm text-slate-500">
                  {lang === 'bn'
                    ? 'কোর্স অনুমোদনের পর আপনার জন্য নির্ধারিত MCQ পরীক্ষা এখানে পাওয়া যাবে।'
                    : 'Assigned MCQ exams appear here once your course enrollment is active.'}
                </p>
              ) : (
                <div className="space-y-3">
                  {unlockedExams.map((ex) => {
                    const taken = currentStudent.marks.find((m) => m.examId === ex.id);
                    return (
                      <div
                        key={ex.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                      >
                        <div>
                          <div className="text-sm font-bold text-slate-900">{ex.title}</div>
                          <div className="text-xs text-slate-500">
                            {ex.questions.length} MCQ · {ex.durationMinutes} mins
                          </div>
                        </div>
                        {taken ? (
                          <span className="rounded-full bg-emerald-100 px-3 py-1 font-latin text-xs font-extrabold text-emerald-800">
                            Score: {taken.score}/100 ({calculateGrade(taken.score).letter})
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setAnswers({});
                              setActiveExam(ex);
                            }}
                            className="rounded-xl bg-[#0B6AB8] px-4 py-2 text-xs font-bold text-white hover:bg-[#095596]"
                          >
                            {lang === 'bn' ? 'পরীক্ষা শুরু করুন' : 'Start Exam'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Official Marksheet Table */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                {lang === 'bn' ? 'অ্যাকাডেমিক মার্কশিট' : 'Student Marksheet'}
              </h2>
              {currentStudent.marks.length === 0 ? (
                <p className="text-sm text-slate-500">
                  {lang === 'bn' ? 'এখনও কোনো পরীক্ষার ফলাফল যুক্ত হয়নি।' : 'No exam records yet.'}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500">
                        <th className="pb-2">{lang === 'bn' ? 'পরীক্ষা' : 'Assessment'}</th>
                        <th className="pb-2">{lang === 'bn' ? 'নম্বর' : 'Marks'}</th>
                        <th className="pb-2">{lang === 'bn' ? 'গ্রেড' : 'Grade'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {currentStudent.marks.map((m, i) => {
                        const gr = calculateGrade(m.score);
                        return (
                          <tr key={i}>
                            <td className="py-3 pr-2 font-semibold text-slate-800">{m.examTitle}</td>
                            <td className="py-3 font-latin font-bold text-slate-900">{m.score}/100</td>
                            <td className="py-3">
                              <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-latin text-xs font-extrabold text-emerald-800">
                                {gr.letter} ({gr.gpa})
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Enrollment & Payment Orders */}
        {tab === 'orders' && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              {lang === 'bn' ? 'আমার ভর্তি ও পেমেন্ট হিস্ট্রি' : 'My Admissions & Payment Status'}
            </h2>
            {myOrders.length === 0 ? (
              <p className="text-sm text-slate-500">
                {lang === 'bn' ? 'এখনও কোনো ভর্তির অর্ডার পাওয়া যায়নি।' : 'No enrollment orders found.'}
              </p>
            ) : (
              <div className="space-y-3">
                {myOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-latin text-xs font-bold text-[#0B6AB8]">{ord.orderCode}</span>
                        <span className="text-xs text-slate-400">· {ord.createdAt}</span>
                      </div>
                      <div className="mt-1 text-sm font-bold text-slate-900">
                        {ord.courseIds
                          .map((cid) => courses.find((c) => c.id === cid)?.title[lang] || cid)
                          .join(', ')}
                      </div>
                      <div className="mt-0.5 font-latin text-xs text-slate-500">
                        {ord.paymentMethod} · TrxID: {ord.trxId}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-slate-900">{formatBDT(ord.total, lang)}</span>
                      {ord.status === 'approved' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {lang === 'bn' ? 'অনুমোদিত' : 'Approved'}
                        </span>
                      ) : ord.status === 'rejected' ? (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                          {lang === 'bn' ? 'বাতিল' : 'Rejected'}
                        </span>
                      ) : (
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                          {lang === 'bn' ? 'যাচাই চলছে' : 'Pending Review'}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: Official Printable Certificate */}
        {tab === 'certificate' && (
          <div className="space-y-4">
            {unlockedCourses.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">
                <p className="text-sm font-semibold text-slate-600">
                  {lang === 'bn'
                    ? 'কোর্স সম্পন্ন ও অনুমোদনের পর আপনার ভেরিফায়েড সার্টিফিকেট এখানে জেনারেট হবে।'
                    : 'Your verified certificate unlocks once enrolled in an approved course.'}
                </p>
              </div>
            ) : (
              <>
                <div className="flex justify-end no-print">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B6AB8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#095596]"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{lang === 'bn' ? 'সার্টিফিকেট প্রিন্ট / PDF সেভ করুন' : 'Print / Save PDF Certificate'}</span>
                  </button>
                </div>

                <div className="rounded-3xl border-8 border-double border-[#0B6AB8]/35 bg-white p-8 sm:p-14 text-center shadow-xl">
                  <img src="./assets/sia-logo.png" alt="Sorna IT Academy" className="mx-auto h-16 w-auto" />
                  <p className="mt-4 font-latin text-xs font-bold tracking-widest text-[#F37820]">
                    CERTIFICATE OF PROFESSIONAL COMPLETION
                  </p>
                  <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
                    {currentStudent.fullName}
                  </h2>
                  <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
                    has successfully participated in the professional practical training program{' '}
                    <strong className="text-slate-900">{unlockedCourses[0].title.en}</strong> at{' '}
                    <strong className="text-[#0B6AB8]">Sorna IT Academy (SIA)</strong> under {currentStudent.batchNo}.
                  </p>

                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-slate-200 pt-6 text-xs text-slate-600">
                    <div>
                      <div className="font-latin font-bold text-slate-900">{currentStudent.sid}</div>
                      <div>Verification ID</div>
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">Sorna IT Academy (SIA)</div>
                      <div>Founder & Academic Board</div>
                    </div>
                    <div>
                      <div className="font-latin font-bold text-slate-900">www.sornaitacademy.com</div>
                      <div>Official Verification Portal</div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
