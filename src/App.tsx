import React, { useEffect, useState } from 'react';
import {
  ActivePage,
  Course,
  CourseCategory,
  EnrollmentOrder,
  Lang,
  PlatformState,
  StudentAccount,
} from './types';
import {
  hydratePlatformState,
  loadLocalState,
  persistPlatformState,
  syncOrderToGoogleSheet,
} from './lib/store';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoursesSection } from './components/CoursesSection';
import { CourseDetailModal } from './components/CourseDetailModal';
import { HybridShowcase } from './components/HybridShowcase';
import { BenefitsAndSuccess } from './components/BenefitsAndSuccess';
import { CheckoutDrawer } from './components/CheckoutDrawer';
import { StudentPortal } from './components/StudentPortal';
import { AdminPanel } from './components/AdminPanel';
import {
  AboutPage,
  BookFreeClassModal,
  ContactPage,
  NoticesPage,
  VerifyCertificateModal,
  VideoGalleryPage,
} from './components/SubPagesAndModals';
import { Footer } from './components/Footer';

const SESSION_STUDENT_KEY = 'sia_active_student_sid';
const SESSION_CART_KEY = 'sia_cart_ids';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('bn');
  const [state, setState] = useState<PlatformState>(() => loadLocalState());
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Cart & modals
  const [cartIds, setCartIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SESSION_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [detailCourse, setDetailCourse] = useState<Course | null>(null);
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [bookFreeOpen, setBookFreeOpen] = useState(false);

  // Student & Admin session
  const [currentStudentSid, setCurrentStudentSid] = useState<string | null>(() => {
    try {
      return localStorage.getItem(SESSION_STUDENT_KEY);
    } catch {
      return null;
    }
  });
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);

  useEffect(() => {
    hydratePlatformState().then((remote) => {
      setState(remote);
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SESSION_CART_KEY, JSON.stringify(cartIds));
    } catch {
      // ignore
    }
  }, [cartIds]);

  const updatePlatformState = (updater: (prev: PlatformState) => PlatformState) => {
    setState((prev) => {
      const next = updater(prev);
      persistPlatformState(next);
      return next;
    });
  };

  const currentStudent =
    state.students.find((s) => s.sid === currentStudentSid) || null;

  const navigate = (page: ActivePage, categoryFilter?: CourseCategory) => {
    if (categoryFilter) {
      setSelectedCategory(categoryFilter);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (courseId: string) => {
    setCartIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
  };

  const enrollNow = (courseId: string) => {
    setCartIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
    setCartOpen(true);
  };

  const removeFromCart = (courseId: string) => {
    setCartIds((prev) => prev.filter((id) => id !== courseId));
  };

  const cartSubtotal = state.courses
    .filter((c) => cartIds.includes(c.id))
    .reduce((sum, c) => sum + c.price, 0);

  const handleCompleteEnrollment = async (payload: {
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
  }): Promise<{ order: EnrollmentOrder; student: StudentAccount }> => {
    const selectedCourses = state.courses.filter((c) => cartIds.includes(c.id));
    const subtotal = selectedCourses.reduce((s, c) => s + c.price, 0);
    const total = Math.max(0, subtotal - payload.discount);
    const autoApprove = payload.paymentMethod === 'MerchantGateway';

    let targetStudent =
      currentStudent ||
      state.students.find(
        (s) => s.phone === payload.phone || (payload.email && s.email === payload.email)
      ) ||
      null;

    if (!targetStudent) {
      const nextNum = state.students.length + 219;
      targetStudent = {
        id: `st-${Date.now()}`,
        sid: `SIA-2027-${String(nextNum).padStart(4, '0')}`,
        fullName: payload.fullName,
        batchNo: payload.batchNo,
        phone: payload.phone,
        whatsapp: payload.whatsapp,
        email: payload.email,
        address: payload.address,
        facebookUrl: payload.facebookUrl,
        password: payload.password,
        approvedCourseIds: autoApprove ? [...cartIds] : [],
        marks: [],
        createdAt: new Date().toLocaleDateString('en-GB'),
      };
    } else if (autoApprove) {
      targetStudent = {
        ...targetStudent,
        approvedCourseIds: Array.from(new Set([...targetStudent.approvedCourseIds, ...cartIds])),
      };
    }

    const order: EnrollmentOrder = {
      id: `ord-${Date.now()}`,
      orderCode: `ORD-SIA-${Math.floor(1000 + Math.random() * 9000)}`,
      studentSid: targetStudent.sid,
      fullName: payload.fullName,
      batchNo: payload.batchNo,
      phone: payload.phone,
      whatsapp: payload.whatsapp,
      email: payload.email,
      address: payload.address,
      facebookUrl: payload.facebookUrl,
      courseIds: [...cartIds],
      subtotal,
      couponCode: payload.couponCode,
      discount: payload.discount,
      total,
      paymentMethod: payload.paymentMethod,
      senderNumber: payload.senderNumber,
      trxId: payload.trxId,
      status: autoApprove ? 'approved' : 'pending',
      syncedToGoogleSheet: false,
      createdAt: new Date().toLocaleString('en-GB'),
    };

    const synced = await syncOrderToGoogleSheet(
      state.settings.googleFormWebhookUrl,
      order,
      selectedCourses.map((c) => c.title.en)
    );
    order.syncedToGoogleSheet = synced;

    const savedStudent = targetStudent;
    updatePlatformState((prev) => {
      const exists = prev.students.some((s) => s.sid === savedStudent.sid);
      const updatedStudents = exists
        ? prev.students.map((s) => (s.sid === savedStudent.sid ? savedStudent : s))
        : [savedStudent, ...prev.students];
      return {
        ...prev,
        students: updatedStudents,
        orders: [order, ...prev.orders],
      };
    });

    setCurrentStudentSid(savedStudent.sid);
    try {
      localStorage.setItem(SESSION_STUDENT_KEY, savedStudent.sid);
    } catch {
      // ignore
    }
    setCartIds([]);

    return { order, student: savedStudent };
  };

  const handleStudentLogin = (identifier: string, password: string): boolean => {
    const clean = identifier.toLowerCase();
    const match = state.students.find(
      (s) =>
        (s.phone === identifier ||
          s.email.toLowerCase() === clean ||
          s.sid.toLowerCase() === clean) &&
        s.password === password
    );
    if (!match) return false;
    setCurrentStudentSid(match.sid);
    try {
      localStorage.setItem(SESSION_STUDENT_KEY, match.sid);
    } catch {
      // ignore
    }
    return true;
  };

  const handleStudentRegister = (data: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    facebookUrl: string;
    password: string;
  }): StudentAccount => {
    const nextNum = state.students.length + 219;
    const created: StudentAccount = {
      id: `st-${Date.now()}`,
      sid: `SIA-2027-${String(nextNum).padStart(4, '0')}`,
      fullName: data.fullName,
      batchNo: 'Batch-01 (January 2027)',
      phone: data.phone,
      whatsapp: data.phone,
      email: data.email || `${data.phone}@sornaitacademy.com`,
      address: data.address,
      facebookUrl: data.facebookUrl,
      password: data.password,
      approvedCourseIds: [],
      marks: [],
      createdAt: new Date().toLocaleDateString('en-GB'),
    };
    updatePlatformState((prev) => ({
      ...prev,
      students: [created, ...prev.students],
    }));
    setCurrentStudentSid(created.sid);
    try {
      localStorage.setItem(SESSION_STUDENT_KEY, created.sid);
    } catch {
      // ignore
    }
    return created;
  };

  const handleStudentLogout = () => {
    setCurrentStudentSid(null);
    try {
      localStorage.removeItem(SESSION_STUDENT_KEY);
    } catch {
      // ignore
    }
  };

  const successVideos = state.publicVideos.filter((v) => v.category === 'success');
  const demoVideos = state.publicVideos.filter((v) => v.category === 'demo');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'bn' ? 'en' : 'bn'))}
        activePage={activePage}
        onNavigate={navigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartIds.length}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setCartOpen(true)}
        currentStudent={currentStudent}
        settings={state.settings}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection
              lang={lang}
              settings={state.settings}
              onSelectCategory={setSelectedCategory}
              onNavigate={navigate}
              onOpenBookFreeModal={() => setBookFreeOpen(true)}
            />
            <CoursesSection
              lang={lang}
              courses={state.courses}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              cartIds={cartIds}
              onAddToCart={addToCart}
              onEnrollNow={enrollNow}
              onViewDetails={(c) => setDetailCourse(c)}
            />
            <HybridShowcase
              lang={lang}
              demoVideos={demoVideos}
              onOpenBookFreeModal={() => setBookFreeOpen(true)}
              onNavigate={navigate}
            />
            <BenefitsAndSuccess
              lang={lang}
              settings={state.settings}
              successVideos={successVideos}
              notices={state.notices}
              onNavigate={navigate}
            />
          </>
        )}

        {activePage === 'courses' && (
          <CoursesSection
            lang={lang}
            courses={state.courses}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            cartIds={cartIds}
            onAddToCart={addToCart}
            onEnrollNow={enrollNow}
            onViewDetails={(c) => setDetailCourse(c)}
          />
        )}

        {activePage === 'about' && (
          <AboutPage lang={lang} settings={state.settings} onNavigate={navigate} />
        )}

        {activePage === 'demo' && (
          <VideoGalleryPage
            lang={lang}
            mode="demo"
            videos={demoVideos}
            onBackHome={() => navigate('home')}
            onEnrollClick={() => navigate('courses', 'all')}
          />
        )}

        {activePage === 'success' && (
          <VideoGalleryPage
            lang={lang}
            mode="success"
            videos={successVideos}
            incomeProofDriveUrl={state.settings.incomeProofDriveUrl}
            onBackHome={() => navigate('home')}
            onEnrollClick={() => navigate('courses', 'all')}
          />
        )}

        {activePage === 'notices' && <NoticesPage lang={lang} notices={state.notices} />}

        {activePage === 'contact' && (
          <ContactPage
            lang={lang}
            settings={state.settings}
            onOpenBookFreeModal={() => setBookFreeOpen(true)}
          />
        )}

        {activePage === 'portal' && (
          <StudentPortal
            lang={lang}
            currentStudent={currentStudent}
            students={state.students}
            orders={state.orders}
            courses={state.courses}
            liveClassroom={state.liveClassroom}
            recordedLessons={state.recordedLessons}
            exams={state.exams}
            onLogin={handleStudentLogin}
            onRegister={handleStudentRegister}
            onLogout={handleStudentLogout}
            onPostLiveMessage={(message) => {
              if (!currentStudent) return;
              updatePlatformState((prev) => ({
                ...prev,
                liveClassroom: {
                  ...prev.liveClassroom,
                  chatMessages: [
                    ...prev.liveClassroom.chatMessages,
                    {
                      id: `msg-${Date.now()}`,
                      senderName: `${currentStudent.fullName} (${currentStudent.sid})`,
                      senderRole: 'student',
                      message,
                      timestamp: new Date().toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      }),
                    },
                  ],
                },
              }));
            }}
            onSubmitExamScore={(examId, examTitle, courseId, score, totalQuestions) => {
              if (!currentStudent) return;
              updatePlatformState((prev) => ({
                ...prev,
                students: prev.students.map((st) =>
                  st.sid === currentStudent.sid
                    ? {
                        ...st,
                        marks: [
                          ...st.marks.filter((m) => m.examId !== examId),
                          {
                            examId,
                            examTitle,
                            courseId,
                            score,
                            totalQuestions,
                            completedAt: new Date().toLocaleDateString('en-GB'),
                          },
                        ],
                      }
                    : st
                ),
              }));
            }}
            onBrowseCourses={() => navigate('courses', 'all')}
            onOpenAdmin={() => navigate('admin')}
          />
        )}

        {activePage === 'admin' && (
          <AdminPanel
            lang={lang}
            state={state}
            isAdminUnlocked={isAdminUnlocked}
            onUnlockAdmin={(pin) => {
              if (pin === (state.adminPin || 'SIA2027')) {
                setIsAdminUnlocked(true);
                return true;
              }
              return false;
            }}
            onLockAdmin={() => setIsAdminUnlocked(false)}
            onUpdateState={updatePlatformState}
          />
        )}
      </main>

      <Footer
        lang={lang}
        settings={state.settings}
        onNavigate={navigate}
        onOpenVerifyModal={() => setVerifyOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <CourseDetailModal
        course={detailCourse}
        lang={lang}
        onClose={() => setDetailCourse(null)}
        onAddToCart={addToCart}
        onEnrollNow={enrollNow}
      />

      <CheckoutDrawer
        open={cartOpen}
        lang={lang}
        cartIds={cartIds}
        courses={state.courses}
        coupons={state.coupons}
        settings={state.settings}
        currentStudent={currentStudent}
        onClose={() => setCartOpen(false)}
        onRemoveFromCart={removeFromCart}
        onClearCart={() => setCartIds([])}
        onCompleteEnrollment={handleCompleteEnrollment}
        onGoToPortal={() => navigate('portal')}
      />

      <VerifyCertificateModal
        open={verifyOpen}
        lang={lang}
        students={state.students}
        onClose={() => setVerifyOpen(false)}
      />

      <BookFreeClassModal
        open={bookFreeOpen}
        lang={lang}
        onClose={() => setBookFreeOpen(false)}
        onSubmitBooking={(booking) => {
          updatePlatformState((prev) => ({
            ...prev,
            freeBookings: [
              {
                id: `fb-${Date.now()}`,
                ...booking,
                createdAt: new Date().toLocaleString('en-GB'),
              },
              ...prev.freeBookings,
            ],
          }));
        }}
      />
    </div>
  );
};

export default App;
