import { useState, FormEvent, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MessageSquare, CheckCircle2, Sparkles, ShieldCheck, ArrowRight, Lock, AlertCircle } from 'lucide-react';
import { COMPANY_DETAILS, SERVICES } from '../data';
import { saveInquiry } from '../utils/inquiries';
import Logo from './Logo';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

interface ModalErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const VALID_SERVICES = [
  ...SERVICES.map((s) => s.title),
  'Complete Digital Studio Overhaul',
];

function resolveServiceTitle(value: unknown): string {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed && VALID_SERVICES.includes(trimmed)) {
      return trimmed;
    }
    if (trimmed === 'Web Development') {
      return SERVICES[0].title;
    }
  }
  return SERVICES[0].title;
}

export default function ConsultationModal({ isOpen, onClose, defaultService }: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(() => resolveServiceTitle(defaultService));
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const submitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Field validation, touched, and shake state
  const [errors, setErrors] = useState<ModalErrors>({});
  const [touched, setTouched] = useState<{ name: boolean; email: boolean; phone: boolean }>({
    name: false,
    email: false,
    phone: false,
  });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [shakeKeys, setShakeKeys] = useState<{ [key: string]: number }>({
    name: 0,
    email: 0,
    phone: 0,
  });

  // Sync default service when changed
  useEffect(() => {
    if (typeof defaultService === 'string' && defaultService.trim()) {
      setService(resolveServiceTitle(defaultService));
    }
  }, [defaultService]);

  // Reset all form values, touched states, and errors whenever modal opens or closes
  useEffect(() => {
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setService(resolveServiceTitle(defaultService));
    setSubmitted(false);
    setIsSubmitting(false);
    setSubmitError(null);
    setErrors({});
    setTouched({ name: false, email: false, phone: false });
    setSubmitAttempted(false);
    setShakeKeys({ name: 0, email: 0, phone: 0 });
  }, [isOpen, defaultService]);

  // Cleanup pending submit timer on unmount
  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  // Lock body scroll cleanly and handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const validateField = (field: 'name' | 'email' | 'phone', value: string): string | undefined => {
    if (field === 'name') {
      if (!value.trim()) return 'Please enter your full name';
      if (value.trim().length < 2) return 'Name must be at least 2 characters';
      return undefined;
    }
    if (field === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) return 'Please enter your email address';
      if (!emailRegex.test(value.trim())) return 'Please enter a valid email (e.g. you@company.com)';
      return undefined;
    }
    if (field === 'phone') {
      if (value.trim() && value.trim().replace(/\D/g, '').length < 7) {
        return 'Please enter a valid phone number (min 7 digits)';
      }
      return undefined;
    }
    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: ModalErrors = {};
    const newShakeKeys = { ...shakeKeys };

    const nameErr = validateField('name', name);
    if (nameErr) {
      newErrors.name = nameErr;
      newShakeKeys.name = (newShakeKeys.name || 0) + 1;
    }

    const emailErr = validateField('email', email);
    if (emailErr) {
      newErrors.email = emailErr;
      newShakeKeys.email = (newShakeKeys.email || 0) + 1;
    }

    const phoneErr = validateField('phone', phone);
    if (phoneErr) {
      newErrors.phone = phoneErr;
      newShakeKeys.phone = (newShakeKeys.phone || 0) + 1;
    }

    setErrors(newErrors);
    setShakeKeys(newShakeKeys);

    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: 'name' | 'email' | 'phone', value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (touched.name || submitAttempted) {
      setErrors((prev) => ({ ...prev, name: validateField('name', val) }));
    }
  };

  const handleEmailChange = (val: string) => {
    setEmail(val);
    if (touched.email || submitAttempted) {
      setErrors((prev) => ({ ...prev, email: validateField('email', val) }));
    }
  };

  const handlePhoneChange = (val: string) => {
    setPhone(val);
    if (touched.phone || submitAttempted) {
      setErrors((prev) => ({ ...prev, phone: validateField('phone', val) }));
    }
  };

  const showNameError = (touched.name || submitAttempted) && Boolean(errors.name);
  const showEmailError = (touched.email || submitAttempted) && Boolean(errors.email);
  const showPhoneError = (touched.phone || submitAttempted) && Boolean(errors.phone);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitAttempted(true);
    setTouched({ name: true, email: true, phone: true });
    const isValid = validateForm();
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      const safeService = resolveServiceTitle(service);
      saveInquiry({
        type: 'consultation_modal',
        name,
        email,
        phone,
        service: safeService,
        scope: 'Direct Discovery',
        message: notes,
      });
      // Smooth micro-delay for realistic feedback
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
      submitTimerRef.current = setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
      }, 400);
    } catch (err) {
      console.error('Failed to submit consultation request:', err);
      setIsSubmitting(false);
      setSubmitError('Unable to submit inquiry at this moment. Please use WhatsApp or call directly.');
    }
  };

  const getWhatsAppQuickUrl = () => {
    const safeService = resolveServiceTitle(service);
    const text = `Hi Apex Tech Team! I want to start a project.
Name: ${name || 'Prospective Client'}
Service: ${safeService}
Phone: ${phone || 'Not provided'}
Email: ${email || 'Not provided'}
Scope: ${notes || 'Discussing our upcoming digital roadmap.'}`;
    return `https://wa.me/91${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
          {/* Backdrop with smooth fade */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container: Perfectly Flex-Structured for 100% Smooth Scrolling & Always Visible Submit */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{
              type: 'spring',
              damping: 26,
              stiffness: 320,
              mass: 0.8,
            }}
            className="bg-white text-slate-900 rounded-3xl max-w-lg w-full max-h-[92vh] sm:max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 relative z-10 overflow-hidden"
          >
            {/* 1. FIXED MODAL HEADER (Always Visible at Top) */}
            <div className="px-5 py-3.5 sm:px-6 sm:py-4 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white z-20">
              <Logo size="sm" subtitleText="Project Intake" />

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex text-[10px] font-bold uppercase tracking-widest text-[#017E84] bg-[#017E84]/10 border border-[#017E84]/30 px-2.5 py-0.5 rounded-full items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>2h Fast Response</span>
                </span>

                <motion.button
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300 cursor-pointer"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* 2. BODY CONTENT */}
            {submitted ? (
              /* Success Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 sm:p-8 text-center space-y-5 my-auto overflow-y-auto"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 14, stiffness: 220 }}
                  className="w-16 h-16 rounded-full bg-[#017E84]/10 text-[#017E84] mx-auto flex items-center justify-center border border-[#017E84]/30 shadow-sm"
                >
                  <CheckCircle2 className="w-9 h-9" />
                </motion.div>

                <div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900">
                    Project Request Received!
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-sm mx-auto">
                    Thank you, <strong className="text-slate-900">{name || 'Client'}</strong>. Our lead architect will review your <span className="text-[#017E84] font-semibold">{resolveServiceTitle(service)}</span> requirements and connect with you within 2 hours.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 flex items-center justify-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-[#017E84]" />
                  <span>Your submission is encrypted and confidential</span>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={getWhatsAppQuickUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-full bg-[#25D366] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:bg-[#1EBE5D] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Open Instant WhatsApp Chat ({COMPANY_DETAILS.phoneRaw})</span>
                  </motion.a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                    className="w-full py-2.5 px-4 rounded-full bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    Done & Close Window
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Main Intake Form with Wrapped Form Architecture */
              <form onSubmit={handleSubmit} noValidate className="flex flex-col flex-1 min-h-0 overflow-hidden">
                {/* Scrollable Form Body with Smooth Touch Drag & Generous Bottom Padding */}
                <div
                  ref={scrollContainerRef}
                  className="flex-1 overflow-y-auto px-5 sm:px-7 pt-4 pb-8 space-y-3.5 sm:space-y-4 overscroll-contain scroll-smooth"
                >
                  <div className="mb-2">
                    <h3 id="modal-project-title" className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
                      Start Your Project
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Tell us about your project or call direct at{' '}
                      <a
                        href={`tel:${COMPANY_DETAILS.phoneTel}`}
                        className="font-bold text-slate-900 font-mono underline hover:text-[#714B67] transition-colors"
                      >
                        {COMPANY_DETAILS.phone}
                      </a>
                    </p>
                  </div>

                  {/* 1. Full Name Field with Shake Animation */}
                  <motion.div
                    key={`modal-name-${shakeKeys.name}`}
                    animate={shakeKeys.name > 0 ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
                    transition={{ duration: 0.42, ease: [0.36, 0.07, 0.19, 0.97] }}
                  >
                    <label htmlFor="modal-name" className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="modal-name"
                      name="name"
                      autoComplete="name"
                      placeholder="e.g. Johnathan Smith"
                      value={name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      onBlur={(e) => handleBlur('name', e.target.value)}
                      className={`w-full px-3.5 py-2.5 sm:py-3 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all duration-200 ${
                        showNameError
                          ? 'bg-rose-50 border-2 border-rose-500 focus:border-rose-600 focus:ring-2 focus:ring-rose-500/20'
                          : 'bg-slate-50 border border-slate-300 focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67]'
                      }`}
                    />
                    <AnimatePresence>
                      {showNameError && (
                        <motion.div
                          initial={{ opacity: 0, y: -4, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: 'auto' }}
                          exit={{ opacity: 0, y: -4, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center gap-1.5 text-xs text-rose-600 font-medium mt-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* 2. Email & Phone Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Email Field with Shake Animation */}
                    <motion.div
                      key={`modal-email-${shakeKeys.email}`}
                      animate={shakeKeys.email > 0 ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
                      transition={{ duration: 0.42, ease: [0.36, 0.07, 0.19, 0.97] }}
                    >
                      <label htmlFor="modal-email" className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="modal-email"
                        name="email"
                        autoComplete="email"
                        placeholder="john@company.com"
                        value={email}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        onBlur={(e) => handleBlur('email', e.target.value)}
                        className={`w-full px-3.5 py-2.5 sm:py-3 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all duration-200 ${
                          showEmailError
                            ? 'bg-rose-50 border-2 border-rose-500 focus:border-rose-600 focus:ring-2 focus:ring-rose-500/20'
                            : 'bg-slate-50 border border-slate-300 focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67]'
                        }`}
                      />
                      <AnimatePresence>
                        {showEmailError && (
                          <motion.div
                            initial={{ opacity: 0, y: -4, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -4, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center gap-1.5 text-xs text-rose-600 font-medium mt-1.5"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>

                    {/* Phone Field with Shake Animation */}
                    <motion.div
                      key={`modal-phone-${shakeKeys.phone}`}
                      animate={shakeKeys.phone > 0 ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
                      transition={{ duration: 0.42, ease: [0.36, 0.07, 0.19, 0.97] }}
                    >
                      <label htmlFor="modal-phone" className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        id="modal-phone"
                        name="phone"
                        autoComplete="tel"
                        placeholder="+91 7979968347"
                        value={phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        onBlur={(e) => handleBlur('phone', e.target.value)}
                        className={`w-full px-3.5 py-2.5 sm:py-3 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all duration-200 ${
                          showPhoneError
                            ? 'bg-rose-50 border-2 border-rose-500 focus:border-rose-600 focus:ring-2 focus:ring-rose-500/20'
                            : 'bg-slate-50 border border-slate-300 focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67]'
                        }`}
                      />
                      <AnimatePresence>
                        {showPhoneError && (
                          <motion.div
                            initial={{ opacity: 0, y: -4, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -4, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center gap-1.5 text-xs text-rose-600 font-medium mt-1.5"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>

                  {/* 3. Service Discipline Selection */}
                  <div className="scroll-mb-10">
                    <label htmlFor="modal-service" className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block mb-1">
                      Project Service Required
                    </label>
                    <select
                      id="modal-service"
                      name="service"
                      value={resolveServiceTitle(service)}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67] transition-all cursor-pointer scroll-mb-10"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title} className="bg-white text-slate-900">
                          {s.title}
                        </option>
                      ))}
                      <option value="Complete Digital Studio Overhaul" className="bg-white text-slate-900">
                        Complete Digital Studio Overhaul
                      </option>
                    </select>
                  </div>

                  {/* 4. Notes / Goals */}
                  <div>
                    <label htmlFor="modal-notes" className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block mb-1">
                      Project Scope &amp; Goals
                    </label>
                    <textarea
                      id="modal-notes"
                      name="notes"
                      rows={2}
                      placeholder="Brief details regarding timeline, budget, references, or key deliverables..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67] transition-all resize-none"
                    />
                  </div>

                  {/* Trust Micro-Badges */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 pb-1">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#017E84]" />
                      <span>Confidential NDA Guaranteed</span>
                    </div>
                    <span className="text-[#017E84] font-semibold">100% IP Ownership</span>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}
                </div>

                {/* 3. PINNED BOTTOM ACTION FOOTER (ALWAYS VISIBLE & INSTANTLY CLICKABLE) */}
                <div className="px-5 py-3.5 sm:px-7 sm:py-4 border-t border-slate-200 bg-white shadow-[0_-4px_12px_rgba(15,23,42,0.05)] shrink-0 flex flex-col gap-2 z-20">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    id="modal-submit-project-btn"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white font-bold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Project Request</span>
                        <ArrowRight className="w-4 h-4 ml-1 opacity-70" />
                      </>
                    )}
                  </motion.button>

                  <motion.a
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    href={getWhatsAppQuickUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-full bg-emerald-50 hover:bg-[#25D366] text-emerald-700 hover:text-white font-bold text-xs transition-all duration-200 flex items-center justify-center gap-2 border border-emerald-200 cursor-pointer text-center"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Direct Chat on WhatsApp ({COMPANY_DETAILS.phoneRaw})</span>
                  </motion.a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
