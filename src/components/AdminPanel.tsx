import React, { useState } from 'react';
import {
  ShieldCheck,
  Check,
  X,
  Plus,
  Trash2,
  Download,
  Copy,
  Video,
  Tag,
  Users,
  BookOpen,
  Settings,
  Bell,
  LogOut,
  Eye,
} from 'lucide-react';
import {
  Coupon,
  Course,
  Lang,
  MCQExam,
  NoticeItem,
  PlatformState,
  PublicVideoItem,
  RecordedLesson,
} from '../types';
import { formatBDT } from '../lib/store';

interface AdminPanelProps {
  lang: Lang;
  state: PlatformState;
  isAdminUnlocked: boolean;
  onUnlockAdmin: (pin: string) => boolean;
  onLockAdmin: () => void;
  onUpdateState: (updater: (prev: PlatformState) => PlatformState) => void;
}

const GOOGLE_APPS_SCRIPT_SNIPPET = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp","OrderCode","StudentID","FullName","BatchNo","Phone","WhatsApp","Email","Address","FacebookURL","Courses","Subtotal","Coupon","Discount","TotalBDT","Method","SenderPhone","TrxID"]);
  }
  sheet.appendRow([data.submittedAt, data.orderCode, data.studentSid, data.fullName, data.batchNo, data.phone, data.whatsapp, data.email, data.address, data.facebookUrl, data.courses, data.subtotalBDT, data.couponCode, data.discountBDT, data.totalPaidBDT, data.paymentMethod, data.senderNumber, data.trxId]);
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}`;

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lang,
  state,
  isAdminUnlocked,
  onUnlockAdmin,
  onLockAdmin,
  onUpdateState,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [tab, setTab] = useState<'orders' | 'coupons' | 'courses' | 'classroom' | 'notices' | 'settings'>('orders');
  const [showPasswords, setShowPasswords] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  // Coupon form
  const [cpCode, setCpCode] = useState('');
  const [cpOccasion, setCpOccasion] = useState('');
  const [cpType, setCpType] = useState<'percent' | 'fixed'>('percent');
  const [cpVal, setCpVal] = useState('20');

  // Video form
  const [vidTitle, setVidTitle] = useState('');
  const [vidUrl, setVidUrl] = useState('');
  const [vidType, setVidType] = useState<'recorded' | 'demo' | 'success'>('recorded');
  const [vidCourseId, setVidCourseId] = useState(state.courses[0]?.id || 'ai-video-animation');
  const [vidModNum, setVidModNum] = useState('Class 02');

  // Notice & Exam form
  const [ntTitle, setNtTitle] = useState('');
  const [ntDetail, setNtDetail] = useState('');
  const [exTitle, setExTitle] = useState('');
  const [exCourseId, setExCourseId] = useState(state.courses[0]?.id || 'ai-video-animation');
  const [exRawLines, setExRawLines] = useState('');

  if (!isAdminUnlocked) {
    const handleUnlock = (e: React.FormEvent) => {
      e.preventDefault();
      if (!onUnlockAdmin(pinInput.trim())) {
        setPinError(lang === 'bn' ? 'অ্যাডমিন পিন সঠিক নয়।' : 'Incorrect Admin PIN.');
      } else {
        setPinError('');
      }
    };

    return (
      <section className="py-16">
        <div className="mx-auto max-w-md px-4">
          <form
            onSubmit={handleUnlock}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl space-y-4"
          >
            <div className="flex items-center gap-2.5 text-[#0B6AB8]">
              <ShieldCheck className="h-7 w-7" />
              <h1 className="text-xl font-bold text-slate-900">
                {lang === 'bn' ? 'অ্যাডমিন কন্ট্রোল প্যানেল' : 'Owner Admin Control Center'}
              </h1>
            </div>
            <p className="text-xs text-slate-500">
              {lang === 'bn'
                ? 'স্বর্ণা আইটি একাডেমির ভর্তি অনুমোদন, স্টুডেন্ট অ্যাকাউন্ট, কুপন ও কোর্স কন্ট্রোল করতে পিন দিন। (ডিফল্ট পিন: SIA2027)'
                : 'Enter Owner PIN to manage enrollments, student logins, coupons, courses & live links. (Default PIN: SIA2027)'}
            </p>
            <input
              type="password"
              required
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter Admin PIN"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 font-latin text-sm focus:border-[#0B6AB8] focus:outline-none"
            />
            {pinError && <p className="text-xs font-bold text-red-600">{pinError}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#070B14] py-3 text-sm font-bold text-white hover:bg-[#0B6AB8] transition-colors"
            >
              {lang === 'bn' ? 'অ্যাডমিন প্যানেলে প্রবেশ করুন' : 'Unlock Admin Panel'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  const totalApprovedRevenue = state.orders
    .filter((o) => o.status === 'approved')
    .reduce((s, o) => s + o.total, 0);
  const pendingCount = state.orders.filter((o) => o.status === 'pending').length;

  const approveOrder = (orderId: string) => {
    onUpdateState((prev) => {
      const target = prev.orders.find((o) => o.id === orderId);
      if (!target) return prev;
      const updatedOrders = prev.orders.map((o) =>
        o.id === orderId ? { ...o, status: 'approved' as const } : o
      );
      const updatedStudents = prev.students.map((st) => {
        if (st.sid === target.studentSid || st.phone === target.phone) {
          const mergedIds = Array.from(new Set([...st.approvedCourseIds, ...target.courseIds]));
          return { ...st, approvedCourseIds: mergedIds };
        }
        return st;
      });
      return { ...prev, orders: updatedOrders, students: updatedStudents };
    });
  };

  const rejectOrder = (orderId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status: 'rejected' as const } : o)),
    }));
  };

  const exportAdmissionsCsv = () => {
    const headers = [
      'OrderCode',
      'StudentSID',
      'FullName',
      'BatchNo',
      'Phone',
      'WhatsApp',
      'Email',
      'Address',
      'FacebookURL',
      'Courses',
      'Coupon',
      'TotalBDT',
      'Method',
      'SenderPhone',
      'TrxID',
      'Status',
      'CreatedAt',
    ];
    const rows = state.orders.map((o) => [
      o.orderCode,
      o.studentSid,
      o.fullName,
      o.batchNo,
      o.phone,
      o.whatsapp,
      o.email,
      o.address,
      o.facebookUrl,
      o.courseIds.join(';'),
      o.couponCode || '',
      String(o.total),
      o.paymentMethod,
      o.senderNumber,
      o.trxId,
      o.status,
      o.createdAt,
    ]);
    const csv =
      '\uFEFF' +
      [headers, ...rows]
        .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Sorna_IT_Academy_Admissions_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const addCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = cpCode.trim().toUpperCase();
    if (!code || !cpOccasion.trim()) return;
    const newCp: Coupon = {
      id: `cp-${Date.now()}`,
      code,
      occasion: { bn: cpOccasion.trim(), en: cpOccasion.trim() },
      type: cpType,
      value: Math.max(1, Number(cpVal) || 10),
      active: true,
    };
    onUpdateState((prev) => ({ ...prev, coupons: [newCp, ...prev.coupons] }));
    setCpCode('');
    setCpOccasion('');
  };

  const toEmbedUrl = (raw: string): string => {
    const m = raw.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
    return m ? `https://www.youtube.com/embed/${m[1]}` : raw;
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vidTitle.trim() || !vidUrl.trim()) return;
    const embed = toEmbedUrl(vidUrl.trim());

    if (vidType === 'recorded') {
      const rec: RecordedLesson = {
        id: `rec-${Date.now()}`,
        courseId: vidCourseId,
        moduleNumber: vidModNum.trim() || 'Class',
        title: { bn: vidTitle.trim(), en: vidTitle.trim() },
        duration: '45:00',
        videoUrl: embed,
      };
      onUpdateState((prev) => ({ ...prev, recordedLessons: [rec, ...prev.recordedLessons] }));
    } else {
      const pub: PublicVideoItem = {
        id: `pub-${Date.now()}`,
        category: vidType,
        title: { bn: vidTitle.trim(), en: vidTitle.trim() },
        studentOrTopic: {
          bn: vidType === 'demo' ? 'উন্মুক্ত ডেমো ক্লাস' : 'স্বর্ণা আইটি সফল শিক্ষার্থী',
          en: vidType === 'demo' ? 'Free Open Demo' : 'Sorna IT Student Story',
        },
        metricBadge: {
          bn: vidType === 'demo' ? 'সবার জন্য ফ্রি' : 'ভেরিফায়েড সাফল্য',
          en: vidType === 'demo' ? 'Free Access' : 'Verified Success',
        },
        youtubeUrl: embed,
      };
      onUpdateState((prev) => ({ ...prev, publicVideos: [pub, ...prev.publicVideos] }));
    }
    setVidTitle('');
    setVidUrl('');
  };

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ntTitle.trim()) return;
    const item: NoticeItem = {
      id: `nt-${Date.now()}`,
      important: true,
      title: { bn: ntTitle.trim(), en: ntTitle.trim() },
      detail: { bn: ntDetail.trim() || ntTitle.trim(), en: ntDetail.trim() || ntTitle.trim() },
      date: new Date().toLocaleDateString('en-GB'),
    };
    onUpdateState((prev) => ({ ...prev, notices: [item, ...prev.notices] }));
    setNtTitle('');
    setNtDetail('');
  };

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exTitle.trim() || !exRawLines.trim()) return;
    const questions = exRawLines
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split('|').map((s) => s.trim());
        return {
          question: parts[0] || 'Question',
          options: [parts[1] || 'A', parts[2] || 'B', parts[3] || 'C', parts[4] || 'D'] as [
            string,
            string,
            string,
            string
          ],
          correctIndex: Math.max(0, Math.min(3, (Number(parts[5]) || 1) - 1)),
        };
      });
    if (!questions.length) return;
    const newEx: MCQExam = {
      id: `ex-${Date.now()}`,
      courseId: exCourseId,
      title: exTitle.trim(),
      durationMinutes: 15,
      questions,
    };
    onUpdateState((prev) => ({ ...prev, exams: [newEx, ...prev.exams] }));
    setExTitle('');
    setExRawLines('');
  };

  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-6 space-y-6">
        {/* Top Owner Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#070B14] p-6 text-white">
          <div>
            <span className="text-xs font-bold text-[#F37820]">100% OWNER CONTROLLED PANEL</span>
            <h1 className="text-2xl font-bold">
              {lang === 'bn'
                ? 'স্বর্ণা আইটি একাডেমি (SIA) — অ্যাডমিন প্যানেল'
                : 'Sorna IT Academy (SIA) — Master Admin Panel'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={exportAdmissionsCsv}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-emerald-500"
            >
              <Download className="h-4 w-4" />
              <span>{lang === 'bn' ? 'অ্যাডমিশন CSV ডাউনলোড' : 'Export Admissions CSV'}</span>
            </button>
            <button
              type="button"
              onClick={onLockAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-white/20"
            >
              <LogOut className="h-4 w-4" />
              <span>{lang === 'bn' ? 'লক করুন' : 'Lock'}</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs text-slate-500">{lang === 'bn' ? 'অনুমোদিত আয়' : 'Approved Revenue'}</div>
            <div className="mt-1 text-2xl font-extrabold text-emerald-700">
              {formatBDT(totalApprovedRevenue, lang)}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs text-slate-500">{lang === 'bn' ? 'অপেক্ষমাণ ভর্তি আবেদন' : 'Pending Orders'}</div>
            <div className="mt-1 text-2xl font-extrabold text-[#E31E24]">{pendingCount}</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs text-slate-500">{lang === 'bn' ? 'রেজিস্টার্ড শিক্ষার্থী' : 'Portal Students'}</div>
            <div className="mt-1 text-2xl font-extrabold text-[#0B6AB8]">{state.students.length}</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs text-slate-500">{lang === 'bn' ? 'সক্রিয় কুপন কোড' : 'Active Coupons'}</div>
            <div className="mt-1 text-2xl font-extrabold text-[#F37820]">
              {state.coupons.filter((c) => c.active).length}
            </div>
          </div>
        </div>

        {/* Admin Navigation */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['orders', Users, lang === 'bn' ? 'ভর্তি ও স্টুডেন্ট লগইন তথ্য' : 'Admissions & Student Logins'],
              ['coupons', Tag, lang === 'bn' ? 'কুপন কোড ম্যানেজার' : 'Promo Coupons'],
              ['courses', BookOpen, lang === 'bn' ? 'কোর্স ও ফি পরিবর্তন' : 'Courses & Fees'],
              ['classroom', Video, lang === 'bn' ? 'লাইভ ক্লাস ও ভিডিও' : 'Live Class & Videos'],
              ['notices', Bell, lang === 'bn' ? 'নোটিশ ও MCQ পরীক্ষা' : 'Notices & Exams'],
              ['settings', Settings, lang === 'bn' ? 'Google Form ও পেমেন্ট সেটিংস' : 'Google Form & Settings'],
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

        {/* 1. Admissions, Payment Approval & Student Login Credentials */}
        {tab === 'orders' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 overflow-x-auto">
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                {lang === 'bn' ? 'সকল ভর্তি আবেদন ও TrxID অনুমোদন' : 'Student Enrollments & TrxID Verification'}
              </h2>
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="pb-2.5">{lang === 'bn' ? 'শিক্ষার্থী ও ব্যাচ' : 'Student & Batch'}</th>
                    <th className="pb-2.5">{lang === 'bn' ? 'যোগাযোগ ও ফেসবুক' : 'Contact & FB'}</th>
                    <th className="pb-2.5">{lang === 'bn' ? 'কোর্স ও ফি' : 'Courses & Total'}</th>
                    <th className="pb-2.5">{lang === 'bn' ? 'পেমেন্ট ও TrxID' : 'Payment & TrxID'}</th>
                    <th className="pb-2.5">{lang === 'bn' ? 'অ্যাকশন' : 'Status / Action'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.orders.map((ord) => (
                    <tr key={ord.id}>
                      <td className="py-3 pr-3">
                        <div className="font-bold text-slate-900">{ord.fullName}</div>
                        <div className="font-latin text-xs text-[#0B6AB8] font-semibold">{ord.studentSid}</div>
                        <div className="text-xs text-slate-500">{ord.batchNo}</div>
                      </td>
                      <td className="py-3 pr-3 text-xs">
                        <div className="font-latin font-semibold">{ord.phone}</div>
                        <div className="text-slate-500">{ord.email}</div>
                        <div className="text-slate-500">{ord.address}</div>
                        {ord.facebookUrl && (
                          <a
                            href={ord.facebookUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#0B6AB8] underline"
                          >
                            Facebook Profile
                          </a>
                        )}
                      </td>
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-slate-800">
                          {ord.courseIds
                            .map((cid) => state.courses.find((c) => c.id === cid)?.title.bn || cid)
                            .join(', ')}
                        </div>
                        <div className="font-extrabold text-emerald-700">
                          {formatBDT(ord.total, lang)}
                          {ord.couponCode ? ` (${ord.couponCode})` : ''}
                        </div>
                      </td>
                      <td className="py-3 pr-3 font-latin text-xs">
                        <div className="font-bold text-slate-900">{ord.paymentMethod}</div>
                        <div>From: {ord.senderNumber}</div>
                        <div className="font-extrabold text-[#E31E24]">TrxID: {ord.trxId}</div>
                      </td>
                      <td className="py-3">
                        {ord.status === 'approved' ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                            <Check className="h-3.5 w-3.5" /> Approved
                          </span>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => approveOrder(ord.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
                            >
                              <Check className="h-3.5 w-3.5" /> Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => rejectOrder(ord.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-2.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-200"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Student Login Accounts Directory (Explicitly requested at 35:55!) */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 overflow-x-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                  {lang === 'bn'
                    ? 'স্টুডেন্ট অ্যাকাউন্ট ও লগইন ইনফরমেশন তালিকা'
                    : 'Registered Student Login Accounts'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowPasswords((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{showPasswords ? 'Hide Passwords' : 'Show Login Passwords'}</span>
                </button>
              </div>

              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="pb-2">SID</th>
                    <th className="pb-2">{lang === 'bn' ? 'নাম' : 'Name'}</th>
                    <th className="pb-2">{lang === 'bn' ? 'লগইন মোবাইল / ইমেইল' : 'Phone / Email'}</th>
                    <th className="pb-2">{lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}</th>
                    <th className="pb-2">{lang === 'bn' ? 'অনুমোদিত কোর্স' : 'Unlocked Courses'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.students.map((st) => (
                    <tr key={st.id}>
                      <td className="py-2.5 font-latin font-bold text-[#0B6AB8]">{st.sid}</td>
                      <td className="py-2.5 font-semibold text-slate-900">{st.fullName}</td>
                      <td className="py-2.5 font-latin">
                        {st.phone} · {st.email}
                      </td>
                      <td className="py-2.5 font-latin font-semibold text-slate-700">
                        {showPasswords ? st.password : '••••••'}
                      </td>
                      <td className="py-2.5 text-xs text-emerald-700 font-semibold">
                        {st.approvedCourseIds.length || 0} active
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Free Orientation Bookings */}
            {state.freeBookings.length > 0 && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-3">
                  {lang === 'bn' ? 'ফ্রি ডেমো / ওরিয়েন্টেশন ক্লাস বুকিং তালিকা' : 'Free Class Bookings'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {state.freeBookings.map((fb) => (
                    <div key={fb.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                      <div className="font-bold text-slate-900 text-sm">{fb.fullName}</div>
                      <div className="font-latin font-semibold text-[#0B6AB8]">{fb.phone}</div>
                      <div className="text-slate-600 mt-1">
                        {fb.preferredTrack} ({fb.mode})
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 2. Self-Service Coupon Code Manager (04:45–05:11) */}
        {tab === 'coupons' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={addCoupon}
              className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {lang === 'bn' ? 'নতুন অফার কুপন কোড তৈরি করুন' : 'Create New Promo Coupon'}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === 'bn'
                  ? 'প্রথম বর্ষপূর্তি, ২১শে ফেব্রুয়ারি বা ফেসবুক অ্যাড ক্যাম্পেইনের জন্য যেকোনো সময় কুপন তৈরি করুন।'
                  : 'Create instant discount codes for anniversaries, national days, or Facebook ad campaigns.'}
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={cpCode}
                  onChange={(e) => setCpCode(e.target.value)}
                  placeholder="e.g. VICTORY16 or SIA500"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-latin text-sm uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'অফারের নাম / উপলক্ষ *' : 'Occasion Label *'}
                </label>
                <input
                  type="text"
                  required
                  value={cpOccasion}
                  onChange={(e) => setCpOccasion(e.target.value)}
                  placeholder="যেমন: প্রথম বর্ষের বিশেষ ছাড়"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Discount Type</label>
                  <select
                    value={cpType}
                    onChange={(e) => setCpType(e.target.value as 'percent' | 'fixed')}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="percent">Percentage (%)</option>
                    <option value="fixed">Flat BDT (৳)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Value</label>
                  <input
                    type="number"
                    required
                    value={cpVal}
                    onChange={(e) => setCpVal(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E31E24] py-3 text-sm font-bold text-white hover:bg-[#c8191e]"
              >
                <Plus className="h-4 w-4" />
                <span>{lang === 'bn' ? 'কুপন যুক্ত করুন' : 'Save Coupon Code'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 space-y-3">
              <h2 className="text-lg font-bold text-slate-900">
                {lang === 'bn' ? 'বর্তমান কুপন তালিকা' : 'Active & Saved Coupons'}
              </h2>
              {state.coupons.map((cp) => (
                <div
                  key={cp.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-[#070B14] px-2.5 py-1 font-latin text-xs font-extrabold text-amber-300">
                        {cp.code}
                      </span>
                      <span className="font-latin text-xs font-bold text-emerald-700">
                        {cp.type === 'percent' ? `${cp.value}% OFF` : `৳${cp.value} OFF`}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-800">{cp.occasion[lang]}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          coupons: prev.coupons.map((x) =>
                            x.id === cp.id ? { ...x, active: !x.active } : x
                          ),
                        }))
                      }
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                        cp.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {cp.active ? 'Active' : 'Paused'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          coupons: prev.coupons.filter((x) => x.id !== cp.id),
                        }))
                      }
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Courses & Dynamic Fee Editor */}
        {tab === 'courses' && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'bn'
                ? 'কোর্স ফি ও ব্যাচ শিডিউল কন্ট্রোল'
                : 'Course Fee & Batch Schedule Manager'}
            </h2>
            <div className="space-y-3">
              {state.courses.map((course: Course, idx: number) => (
                <div
                  key={course.id}
                  className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 md:grid-cols-12 items-center"
                >
                  <div className="md:col-span-5">
                    <div className="text-sm font-bold text-slate-900">{course.title[lang]}</div>
                    <div className="text-xs text-slate-500">{course.instructor[lang]}</div>
                  </div>
                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-bold text-slate-500">Batch Label</label>
                    <input
                      type="text"
                      value={course.batchSchedule.bn}
                      onChange={(e) => {
                        const val = e.target.value;
                        onUpdateState((prev) => {
                          const copy = [...prev.courses];
                          copy[idx] = {
                            ...copy[idx],
                            batchSchedule: { bn: val, en: val },
                          };
                          return { ...prev, courses: copy };
                        });
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500">Offer Fee (৳)</label>
                    <input
                      type="number"
                      value={course.price}
                      onChange={(e) => {
                        const price = Math.max(0, Number(e.target.value) || 0);
                        onUpdateState((prev) => {
                          const copy = [...prev.courses];
                          copy[idx] = { ...copy[idx], price };
                          return { ...prev, courses: copy };
                        });
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-latin text-sm font-bold"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500">Regular Fee (৳)</label>
                    <input
                      type="number"
                      value={course.originalPrice}
                      onChange={(e) => {
                        const originalPrice = Math.max(0, Number(e.target.value) || 0);
                        onUpdateState((prev) => {
                          const copy = [...prev.courses];
                          copy[idx] = { ...copy[idx], originalPrice };
                          return { ...prev, courses: copy };
                        });
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-latin text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Live Classroom & Video Library Manager */}
        {tab === 'classroom' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                {lang === 'bn' ? 'অটোমেটিক লাইভ ক্লাসরুম কনফিগারেশন' : 'Live Google Meet Classroom Control'}
              </h2>
              <label className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                <input
                  type="checkbox"
                  checked={state.liveClassroom.isLive}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      liveClassroom: { ...prev.liveClassroom, isLive: e.target.checked },
                    }))
                  }
                  className="h-4 w-4"
                />
                <span>{lang === 'bn' ? 'লাইভ ক্লাস স্ট্যাটাস সক্রিয় রাখুন' : 'Mark Classroom LIVE'}</span>
              </label>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Google Meet Live URL</label>
                <input
                  type="url"
                  value={state.liveClassroom.meetUrl}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      liveClassroom: { ...prev.liveClassroom, meetUrl: e.target.value },
                    }))
                  }
                  placeholder="https://meet.google.com/xxx-xxxx-xxx"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-latin text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Live Session Title</label>
                <input
                  type="text"
                  value={state.liveClassroom.title.bn}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      liveClassroom: {
                        ...prev.liveClassroom,
                        title: { bn: e.target.value, en: e.target.value },
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Schedule Time Text</label>
                <input
                  type="text"
                  value={state.liveClassroom.scheduleText.bn}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      liveClassroom: {
                        ...prev.liveClassroom,
                        scheduleText: { bn: e.target.value, en: e.target.value },
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <form
              onSubmit={handleAddVideo}
              className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {lang === 'bn'
                  ? 'রেকর্ডেড ক্লাস / ডেমো / সাকসেস ভিডিও যুক্ত করুন'
                  : 'Add Recorded / Demo / Success Video'}
              </h2>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Video Category</label>
                <select
                  value={vidType}
                  onChange={(e) => setVidType(e.target.value as 'recorded' | 'demo' | 'success')}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  <option value="recorded">Paid Course Recorded Class (Portal Only)</option>
                  <option value="demo">Public Free Demo Class</option>
                  <option value="success">Student Success Proof Video</option>
                </select>
              </div>

              {vidType === 'recorded' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Course</label>
                    <select
                      value={vidCourseId}
                      onChange={(e) => setVidCourseId(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                    >
                      {state.courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title.en}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Class Number</label>
                    <input
                      type="text"
                      value={vidModNum}
                      onChange={(e) => setVidModNum(e.target.value)}
                      placeholder="Class 02"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-xs"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Video Title *</label>
                <input
                  type="text"
                  required
                  value={vidTitle}
                  onChange={(e) => setVidTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">YouTube / Video Link *</label>
                <input
                  type="url"
                  required
                  value={vidUrl}
                  onChange={(e) => setVidUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-latin text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B6AB8] py-3 text-sm font-bold text-white hover:bg-[#095596]"
              >
                {lang === 'bn' ? 'ভিডিও প্রকাশ করুন' : 'Publish Video'}
              </button>
            </form>
          </div>
        )}

        {/* 5. Notices & MCQ Exams */}
        {tab === 'notices' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddNotice}
              className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {lang === 'bn' ? 'নতুন নোটিশ প্রকাশ করুন' : 'Post Academy Notice'}
              </h2>
              <input
                type="text"
                required
                value={ntTitle}
                onChange={(e) => setNtTitle(e.target.value)}
                placeholder="নোটিশের শিরোনাম"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={ntDetail}
                onChange={(e) => setNtDetail(e.target.value)}
                placeholder="বিস্তারিত বিবরণ..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B6AB8] py-2.5 text-sm font-bold text-white"
              >
                {lang === 'bn' ? 'নোটিশ যুক্ত করুন' : 'Publish Notice'}
              </button>
            </form>

            <form
              onSubmit={handleAddExam}
              className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {lang === 'bn' ? 'নতুন MCQ পরীক্ষা তৈরি করুন' : 'Create MCQ Assessment'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={exTitle}
                  onChange={(e) => setExTitle(e.target.value)}
                  placeholder="Exam Title"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <select
                  value={exCourseId}
                  onChange={(e) => setExCourseId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {state.courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title.en}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={4}
                required
                value={exRawLines}
                onChange={(e) => setExRawLines(e.target.value)}
                placeholder="প্রশ্ন | অপশন A | অপশন B | অপশন C | অপশন D | সঠিক উত্তর (1-4) — প্রতি লাইনে একটি প্রশ্ন"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#E31E24] py-2.5 text-sm font-bold text-white"
              >
                {lang === 'bn' ? 'MCQ পরীক্ষা সেভ করুন' : 'Create MCQ Exam'}
              </button>
            </form>
          </div>
        )}

        {/* 6. Sorna IT Academy Dedicated Google Sheet Sync & Payment Settings */}
        {tab === 'settings' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                {lang === 'bn'
                  ? 'পেমেন্ট নম্বর, মার্চেন্ট গেটওয়ে ও যোগাযোগ সেটিংস'
                  : 'Payment Numbers, Merchant Gateway & Contact Info'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    bKash & Nagad Number (Send Money)
                  </label>
                  <input
                    type="text"
                    value={state.settings.bkashNagadNumber}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          bkashNagadNumber: e.target.value,
                          paymentNumber: e.target.value,
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Rocket Number (Send Money)
                  </label>
                  <input
                    type="text"
                    value={state.settings.rocketNumber}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, rocketNumber: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">24/7 Support Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={state.settings.contactPhone}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, contactPhone: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">IT Related Details Phone</label>
                  <input
                    type="text"
                    value={state.settings.itInfoPhone}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, itInfoPhone: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Official Academy Gmail</label>
                  <input
                    type="email"
                    value={state.settings.contactEmail}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, contactEmail: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Support Group URL</label>
                  <input
                    type="url"
                    value={state.settings.whatsappGroupUrl}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, whatsappGroupUrl: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Income Proof Google Drive Folder URL</label>
                  <input
                    type="url"
                    value={state.settings.incomeProofDriveUrl}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, incomeProofDriveUrl: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-xs"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 pt-2 text-sm font-bold text-slate-800">
                <input
                  type="checkbox"
                  checked={state.settings.merchantGatewayEnabled}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, merchantGatewayEnabled: e.target.checked },
                    }))
                  }
                  className="h-4 w-4"
                />
                <span>
                  {lang === 'bn'
                    ? 'bKash / Nagad মার্চেন্ট পেমেন্ট গেটওয়ে অপশন সক্রিয় করুন'
                    : 'Enable bKash / Nagad Merchant Gateway Checkout Option'}
                </span>
              </label>
            </div>

            <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                {lang === 'bn'
                  ? 'স্বর্ণা আইটি একাডেমি Google Sheet / Form অটো-সিঙ্ক'
                  : 'Sorna IT Academy Gmail / Google Sheet Auto-Sync'}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'bn'
                  ? 'কোনো কাঁচা Google Form এম্বেড ছাড়াই ওয়েবসাইটের সুন্দর ফর্মের সকল তথ্য স্বর্ণা আইটি একাডেমির ডেডিকেটেড জিমেইলের Google Sheet-এ অটোমেটিক পাঠাতে নিচের Apps Script Web App URL পেস্ট করুন।'
                  : 'Automatically send native website admission entries straight to your dedicated Sorna IT Academy Gmail Google Sheet.'}
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Google Apps Script / Webhook URL
                </label>
                <input
                  type="url"
                  value={state.settings.googleFormWebhookUrl}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, googleFormWebhookUrl: e.target.value },
                    }))
                  }
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-latin text-xs"
                />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">
                    1-Click Google Sheet Apps Script Code
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(GOOGLE_APPS_SCRIPT_SNIPPET);
                      setCopiedScript(true);
                      setTimeout(() => setCopiedScript(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0B6AB8] px-2.5 py-1 text-xs font-bold text-white"
                  >
                    <Copy className="h-3 w-3" />
                    <span>{copiedScript ? 'Copied!' : 'Copy Script'}</span>
                  </button>
                </div>
                <pre className="max-h-28 overflow-auto rounded-lg bg-slate-900 p-2.5 font-latin text-[10.5px] text-slate-200">
                  {GOOGLE_APPS_SCRIPT_SNIPPET}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
