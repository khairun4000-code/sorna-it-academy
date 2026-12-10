import React, { useState } from 'react';
import {
  X,
  Trash2,
  Tag,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Printer,
  ArrowRight,
  Lock,
} from 'lucide-react';
import {
  Coupon,
  Course,
  EnrollmentOrder,
  Lang,
  SiteSettings,
  StudentAccount,
} from '../types';
import { formatBDT } from '../lib/store';

interface CheckoutDrawerProps {
  open: boolean;
  lang: Lang;
  cartIds: string[];
  courses: Course[];
  coupons: Coupon[];
  settings: SiteSettings;
  currentStudent: StudentAccount | null;
  onClose: () => void;
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onCompleteEnrollment: (payload: {
    fullName: string;
    batchNo: string;
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    facebookUrl: string;
    password: string;
    couponCode?: string;
    discount: number;
    paymentMethod: 'bKash' | 'Nagad' | 'Rocket' | 'MerchantGateway';
    senderNumber: string;
    trxId: string;
  }) => Promise<{ order: EnrollmentOrder; student: StudentAccount }>;
  onGoToPortal: () => void;
}

export const CheckoutDrawer: React.FC<CheckoutDrawerProps> = ({
  open,
  lang,
  cartIds,
  courses,
  coupons,
  settings,
  currentStudent,
  onClose,
  onRemoveFromCart,
  onCompleteEnrollment,
  onGoToPortal,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');
  const [copiedNum, setCopiedNum] = useState(false);

  // Exact 7 Native Checkout Admission Form Fields (05:12–05:35) + Account Password
  const [fullName, setFullName] = useState(currentStudent?.fullName || '');
  const [batchNo, setBatchNo] = useState(currentStudent?.batchNo || 'Batch-01 (January 2027)');
  const [phone, setPhone] = useState(currentStudent?.phone || '');
  const [whatsapp, setWhatsapp] = useState(currentStudent?.whatsapp || '');
  const [email, setEmail] = useState(currentStudent?.email || '');
  const [address, setAddress] = useState(currentStudent?.address || '');
  const [facebookUrl, setFacebookUrl] = useState(currentStudent?.facebookUrl || '');
  const [password, setPassword] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<'bKash' | 'Nagad' | 'Rocket' | 'MerchantGateway'>('bKash');
  const [senderNumber, setSenderNumber] = useState('');
  const [trxId, setTrxId] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{ order: EnrollmentOrder; student: StudentAccount } | null>(null);

  if (!open) return null;

  const cartCourses = courses.filter((c) => cartIds.includes(c.id));
  const subtotal = cartCourses.reduce((sum, c) => sum + c.price, 0);

  let discount = 0;
  if (appliedCoupon && subtotal > 0) {
    if (!appliedCoupon.minAmount || subtotal >= appliedCoupon.minAmount) {
      discount =
        appliedCoupon.type === 'percent'
          ? Math.round((subtotal * appliedCoupon.value) / 100)
          : Math.min(subtotal, appliedCoupon.value);
    }
  }
  const total = Math.max(0, subtotal - discount);

  const handleApplyCoupon = () => {
    setCouponError('');
    const clean = couponInput.trim().toUpperCase();
    if (!clean) return;
    const found = coupons.find((c) => c.active && c.code.toUpperCase() === clean);
    if (!found) {
      setAppliedCoupon(null);
      setCouponError(
        lang === 'bn'
          ? 'কুপন কোডটি সঠিক নয় অথবা মেয়াদ শেষ হয়েছে।'
          : 'Invalid or expired coupon code.'
      );
      return;
    }
    if (found.minAmount && subtotal < found.minAmount) {
      setAppliedCoupon(null);
      setCouponError(
        lang === 'bn'
          ? `এই কুপনটি ব্যবহার করতে ন্যূনতম ৳${found.minAmount} মূল্যের কোর্স প্রয়োজন।`
          : `Minimum cart total of ৳${found.minAmount} required for this coupon.`
      );
      return;
    }
    setAppliedCoupon(found);
  };

  const activePaymentNumber =
    paymentMethod === 'Rocket'
      ? settings.rocketNumber || '01884530160'
      : settings.bkashNagadNumber || '01758675483';

  const copyPayNumber = () => {
    navigator.clipboard?.writeText(activePaymentNumber);
    setCopiedNum(true);
    setTimeout(() => setCopiedNum(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (cartCourses.length === 0) {
      setFormError(lang === 'bn' ? 'অনুগ্রহ করে অন্তত একটি কোর্স সিলেক্ট করুন।' : 'Please add at least one course.');
      return;
    }
    if (!fullName.trim() || !batchNo.trim() || !phone.trim() || !email.trim() || !address.trim() || !facebookUrl.trim()) {
      setFormError(
        lang === 'bn'
          ? 'অনুগ্রহ করে সকল তারকা (*) চিহ্নিত আবশ্যক ঘরগুলো পূরণ করুন।'
          : 'Please complete all required (*) admission fields.'
      );
      return;
    }
    if (!currentStudent && password.trim().length < 4) {
      setFormError(
        lang === 'bn'
          ? 'স্টুডেন্ট পোর্টালে লগইনের জন্য কমপক্ষে ৪ অক্ষরের একটি পাসওয়ার্ড দিন।'
          : 'Please set at least a 4-character password for your Student Portal login.'
      );
      return;
    }
    if (paymentMethod !== 'MerchantGateway' && (!senderNumber.trim() || !trxId.trim())) {
      setFormError(
        lang === 'bn'
          ? 'পেমেন্ট পাঠানোর মোবাইল নম্বর এবং Transaction ID (TrxID) লিখুন।'
          : 'Please enter the sender mobile number and Transaction ID (TrxID).'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await onCompleteEnrollment({
        fullName: fullName.trim(),
        batchNo: batchNo.trim(),
        phone: phone.trim(),
        whatsapp: whatsapp.trim() || phone.trim(),
        email: email.trim(),
        address: address.trim(),
        facebookUrl: facebookUrl.trim(),
        password: password.trim() || '123456',
        couponCode: appliedCoupon?.code,
        discount,
        paymentMethod,
        senderNumber: senderNumber.trim() || phone.trim(),
        trxId: paymentMethod === 'MerchantGateway' ? `MERCHANT-${Date.now().toString().slice(-6)}` : trxId.trim(),
      });
      setReceipt(res);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#070B14] px-6 py-4 text-white">
          <div>
            <h2 className="text-lg font-bold">
              {receipt
                ? lang === 'bn'
                  ? 'ভর্তি আবেদন সফলভাবে সম্পন্ন হয়েছে!'
                  : 'Admission Submitted Successfully!'
                : lang === 'bn'
                ? 'অনলাইন সেলফ-অ্যাডমিশন ও চেকআউট'
                : 'Self-Service Online Admission & Checkout'}
            </h2>
            <p className="text-xs text-slate-300">
              {lang === 'bn'
                ? 'স্বর্ণা আইটি একাডেমি (SIA) — নিরাপদ অটোমেটেড ভর্তি সিস্টেম'
                : 'Sorna IT Academy (SIA) — Official Automated Admission'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              onClose();
            }}
            className="rounded-xl border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {receipt ? (
            <div className="space-y-6">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {lang === 'bn'
                    ? `অভিনন্দন, ${receipt.student.fullName}!`
                    : `Congratulations, ${receipt.student.fullName}!`}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {lang === 'bn'
                    ? 'আপনার ভর্তির তথ্য আমাদের ডাটাবেস ও অফিসিয়াল অ্যাডমিশন শিটে জমা হয়েছে। অ্যাডমিন আপনার TrxID যাচাই করা মাত্রই স্টুডেন্ট পোর্টালে লাইভ ও রেকর্ডেড ক্লাস চালু হয়ে যাবে।'
                    : 'Your admission form has been recorded. Once your TrxID is verified, full Live & Recorded Classroom access unlocks automatically inside your Student Portal.'}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">{lang === 'bn' ? 'স্টুডেন্ট আইডি:' : 'Student ID:'}</span>
                  <span className="font-latin font-extrabold text-[#0B6AB8]">{receipt.student.sid}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{lang === 'bn' ? 'অর্ডার কোড:' : 'Order Code:'}</span>
                  <span className="font-latin font-bold text-slate-900">{receipt.order.orderCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{lang === 'bn' ? 'ব্যাচ নং:' : 'Batch No:'}</span>
                  <span className="font-semibold text-slate-900">{receipt.order.batchNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{lang === 'bn' ? 'পেমেন্ট মাধ্যম ও TrxID:' : 'Payment & TrxID:'}</span>
                  <span className="font-latin font-bold text-slate-900">
                    {receipt.order.paymentMethod} · {receipt.order.trxId}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base">
                  <span className="font-bold text-slate-800">{lang === 'bn' ? 'সর্বমোট পরিশোধিত:' : 'Total Amount:'}</span>
                  <span className="font-extrabold text-emerald-700">{formatBDT(receipt.order.total, lang)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white py-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
                >
                  <Printer className="h-4 w-4" />
                  <span>{lang === 'bn' ? 'রিসিট প্রিন্ট করুন' : 'Print Receipt'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    onClose();
                    onGoToPortal();
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B6AB8] py-3 text-sm font-bold text-white hover:bg-[#095596]"
                >
                  <span>{lang === 'bn' ? 'স্টুডেন্ট ড্যাশবোর্ডে যান' : 'Open Student Dashboard'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : cartCourses.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-lg font-bold text-slate-800">
                {lang === 'bn'
                  ? 'আপনার অ্যাডমিশন কার্টে বর্তমানে কোনো কোর্স নেই।'
                  : 'Your admission cart is currently empty.'}
              </p>
              <p className="text-sm text-slate-500">
                {lang === 'bn'
                  ? 'পছন্দের কোর্স সিলেক্ট করে “এখনই ভর্তি হন” বাটনে ক্লিক করুন।'
                  : 'Select any course from our catalog to begin enrollment.'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#0B6AB8] px-6 py-2.5 text-sm font-bold text-white"
              >
                {lang === 'bn' ? 'কোর্সসমূহ দেখুন' : 'Browse Courses'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Selected Courses Summary */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="text-xs font-bold text-slate-500">
                  {lang === 'bn' ? 'নির্বাচিত কোর্সসমূহ' : 'Selected Courses'}
                </div>
                {cartCourses.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 border border-slate-200/80"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">{c.title[lang]}</div>
                      <div className="text-xs text-slate-500">{c.batchSchedule[lang]}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-slate-900">{formatBDT(c.price, lang)}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveFromCart(c.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        title="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Coupon Code Box */}
                <div className="pt-2">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
                    <Tag className="h-3.5 w-3.5 text-[#F37820]" />
                    <span>
                      {lang === 'bn'
                        ? 'প্রোমো / অফার কুপন কোড (যেমন: SIA1YEAR, EKSHE21)'
                        : 'Promo / Offer Coupon Code (e.g. SIA1YEAR)'}
                    </span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder={lang === 'bn' ? 'কুপন কোড লিখুন...' : 'Enter coupon code...'}
                      className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 font-latin text-sm uppercase focus:border-[#0B6AB8] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="rounded-xl bg-slate-900 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#0B6AB8] transition-colors"
                    >
                      {lang === 'bn' ? 'কুপন প্রয়োগ' : 'Apply Coupon'}
                    </button>
                  </div>
                  {couponError && <p className="mt-1 text-xs font-medium text-red-600">{couponError}</p>}
                  {appliedCoupon && (
                    <p className="mt-1.5 text-xs font-bold text-emerald-700">
                      ✓ {appliedCoupon.occasion[lang]} — {formatBDT(discount, lang)}{' '}
                      {lang === 'bn' ? 'ছাড় যুক্ত হয়েছে!' : 'discount applied!'}
                    </p>
                  )}
                </div>

                {/* Totals */}
                <div className="border-t border-slate-200 pt-3 space-y-1 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>{lang === 'bn' ? 'সাবটোটাল:' : 'Subtotal:'}</span>
                    <span>{formatBDT(subtotal, lang)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>{lang === 'bn' ? 'কুপন ডিসকাউন্ট:' : 'Coupon Discount:'}</span>
                      <span>- {formatBDT(discount, lang)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-extrabold text-slate-900 pt-1">
                    <span>{lang === 'bn' ? 'সর্বমোট দেয় ফি:' : 'Total Payable:'}</span>
                    <span className="text-[#E31E24]">{formatBDT(total, lang)}</span>
                  </div>
                </div>
              </div>

              {/* 2. Native Student Admission Form (Exact 7 Client-Requested Fields + Portal Password) */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2">
                  {lang === 'bn' ? 'শিক্ষার্থীর ভর্তি তথ্যাবলি (Admission Details)' : 'Student Admission Details'}
                </h3>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'শিক্ষার্থীর পূর্ণ নাম (Student Full Name) *' : 'Student Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={lang === 'bn' ? 'আপনার পূর্ণ নাম লিখুন' : 'Enter your full name'}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B6AB8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'ব্যাচ নং (Batch No) *' : 'Batch No *'}
                    </label>
                    <select
                      value={batchNo}
                      onChange={(e) => setBatchNo(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B6AB8] focus:outline-none"
                    >
                      <option value="Batch-01 (January 2027 - 1st Batch)">Batch-01 (January 2027 - 1st Batch)</option>
                      <option value="Batch-02 (January 2027 - 2nd Batch)">Batch-02 (January 2027 - 2nd Batch)</option>
                      <option value="VIP Bundle Batch (2027)">VIP Bundle Batch (2027)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'মোবাইল নম্বর (Phone) *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-latin text-sm focus:border-[#0B6AB8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'হোয়াটসঅ্যাপ নম্বর (WhatsApp - ঐচ্ছিক)' : 'WhatsApp Number (Optional)'}
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-latin text-sm focus:border-[#0B6AB8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'ইমেইল অ্যাড্রেস (Email Address) *' : 'Email Address *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-latin text-sm focus:border-[#0B6AB8] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'বর্তমান ঠিকানা (Your Address) *' : 'Your Full Address *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={lang === 'bn' ? 'থানা, জেলা ও বিস্তারিত ঠিকানা' : 'Thana, District & street address'}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B6AB8] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {lang === 'bn' ? 'ফেসবুক প্রোফাইল লিংক (Facebook Profile URL) *' : 'Facebook Profile URL *'}
                    </label>
                    <input
                      type="url"
                      required
                      value={facebookUrl}
                      onChange={(e) => setFacebookUrl(e.target.value)}
                      placeholder="https://facebook.com/your.profile"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-latin text-sm focus:border-[#0B6AB8] focus:outline-none"
                    />
                  </div>

                  {!currentStudent && (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                        <Lock className="h-3.5 w-3.5 text-[#0B6AB8]" />
                        <span>
                          {lang === 'bn'
                            ? 'স্টুডেন্ট ড্যাশবোর্ড পাসওয়ার্ড তৈরি করুন *'
                            : 'Create Student Portal Password *'}
                        </span>
                      </label>
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={
                          lang === 'bn'
                            ? 'পোর্টালে লগইন করে ক্লাস করার জন্য পাসওয়ার্ড দিন'
                            : 'Set a password to access your live & recorded classes'
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B6AB8] focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* 3. Bangladeshi Payment Section (Send Money + Merchant Gateway Ready) */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-4">
                <h3 className="text-base font-bold text-slate-900">
                  {lang === 'bn' ? 'পেমেন্ট মাধ্যম নির্বাচন করুন' : 'Select Payment Method'}
                </h3>

                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      ['bKash', 'bg-[#E2136E]', 'bKash'],
                      ['Nagad', 'bg-[#F6921E]', 'Nagad'],
                      ['Rocket', 'bg-[#8C3494]', 'Rocket'],
                    ] as const
                  ).map(([id, bg, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`rounded-xl py-2.5 font-latin text-sm font-extrabold transition-all ${
                        paymentMethod === id
                          ? `${bg} text-white ring-2 ring-offset-2 ring-slate-900 shadow`
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {settings.merchantGatewayEnabled && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('MerchantGateway')}
                    className={`w-full rounded-xl py-2.5 text-sm font-bold border transition-all ${
                      paymentMethod === 'MerchantGateway'
                        ? 'bg-[#0B6AB8] text-white border-[#0B6AB8]'
                        : 'bg-white text-slate-800 border-slate-200'
                    }`}
                  >
                    {settings.merchantGatewayLabel}
                  </button>
                )}

                {paymentMethod !== 'MerchantGateway' && (
                  <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-medium text-slate-700">
                        {lang === 'bn'
                          ? `নিচের ${paymentMethod} পার্সোনাল নম্বরে ${formatBDT(total, lang)} Send Money করুন:`
                          : `Send Money (${formatBDT(total, lang)}) to our official ${paymentMethod} number:`}
                      </span>
                      <button
                        type="button"
                        onClick={copyPayNumber}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 font-latin text-sm font-extrabold text-[#0B6AB8] hover:bg-blue-100"
                      >
                        <span>{activePaymentNumber}</span>
                        {copiedNum ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>

                    <div className="rounded-lg bg-slate-50 px-3 py-2 text-[11.5px] font-medium text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                      <span>
                        <strong className="text-[#E2136E]">bKash / Nagad (Send Money):</strong>{' '}
                        <span className="font-latin font-bold text-slate-900">{settings.bkashNagadNumber}</span>
                      </span>
                      <span>
                        <strong className="text-[#8C3494]">Rocket (Send Money):</strong>{' '}
                        <span className="font-latin font-bold text-slate-900">{settings.rocketNumber}</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {lang === 'bn' ? 'যে নম্বর থেকে টাকা পাঠিয়েছেন *' : 'Sender Mobile Number *'}
                        </label>
                        <input
                          type="tel"
                          required
                          value={senderNumber}
                          onChange={(e) => setSenderNumber(e.target.value)}
                          placeholder="01XXXXXXXXX"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-sm focus:border-[#0B6AB8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {lang === 'bn' ? 'ট্রানজেকশন আইডি (TrxID) *' : 'Transaction ID (TrxID) *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={trxId}
                          onChange={(e) => setTrxId(e.target.value)}
                          placeholder="e.g. BK94A82X..."
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 font-latin text-sm uppercase focus:border-[#0B6AB8] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E31E24] py-4 text-base font-bold text-white shadow-lg hover:bg-[#c8191e] disabled:opacity-60 transition-colors"
              >
                <ShieldCheck className="h-5 w-5" />
                <span>
                  {submitting
                    ? lang === 'bn'
                      ? 'ভর্তি সম্পন্ন হচ্ছে...'
                      : 'Submitting Admission...'
                    : lang === 'bn'
                    ? `ভর্তি নিশ্চিত করুন (${formatBDT(total, lang)})`
                    : `Complete Enrollment (${formatBDT(total, lang)})`}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
