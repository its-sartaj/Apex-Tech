import { useState, useEffect, useRef, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MessageSquare, Send, CheckCircle2, Copy, Check, Clock, Sparkles, AlertCircle } from 'lucide-react';
import { COMPANY_DETAILS, SERVICES, getServiceBySlug } from '../data';
import { saveInquiry } from '../utils/inquiries';

interface ContactSectionProps {
  preselectedService?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ContactSection({ preselectedService }: ContactSectionProps) {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const matchedParamService = getServiceBySlug(serviceParam ?? undefined)?.title;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    matchedParamService ||
      (typeof preselectedService === 'string' && preselectedService.trim()
        ? preselectedService.trim()
        : SERVICES[0].title)
  );

  useEffect(() => {
    if (matchedParamService) {
      setService(matchedParamService);
    } else if (typeof preselectedService === 'string' && preselectedService.trim()) {
      setService(preselectedService.trim());
    }
  }, [matchedParamService, preselectedService]);
  const [projectScope, setProjectScope] = useState('Full Platform Build');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const submitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyPhoneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyEmailTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
      if (copyPhoneTimerRef.current) clearTimeout(copyPhoneTimerRef.current);
      if (copyEmailTimerRef.current) clearTimeout(copyEmailTimerRef.current);
    };
  }, []);

  // Field validation and shake state
  const [errors, setErrors] = useState<FormErrors>({});
  const [shakeKeys, setShakeKeys] = useState<{ [key: string]: number }>({
    name: 0,
    email: 0,
    phone: 0,
    message: 0,
  });

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    const newShakeKeys = { ...shakeKeys };

    // Validate Name
    if (!name.trim()) {
      newErrors.name = 'Please enter your name';
      newShakeKeys.name = (newShakeKeys.name || 0) + 1;
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
      newShakeKeys.name = (newShakeKeys.name || 0) + 1;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Please enter your email address';
      newShakeKeys.email = (newShakeKeys.email || 0) + 1;
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email (e.g. you@company.com)';
      newShakeKeys.email = (newShakeKeys.email || 0) + 1;
    }

    // Validate Phone (optional, but if provided must be realistic)
    if (phone.trim() && phone.trim().replace(/\D/g, '').length < 7) {
      newErrors.phone = 'Please enter a valid phone number (min 7 digits)';
      newShakeKeys.phone = (newShakeKeys.phone || 0) + 1;
    }

    setErrors(newErrors);
    setShakeKeys(newShakeKeys);

    return Object.keys(newErrors).length === 0;
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handleEmailChange = (val: string) => {
    setEmail(val);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handlePhoneChange = (val: string) => {
    setPhone(val);
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const copyTextSafely = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyPhone = async () => {
    const ok = await copyTextSafely(COMPANY_DETAILS.phoneRaw);
    if (!ok) return;
    setCopiedPhone(true);
    if (copyPhoneTimerRef.current) clearTimeout(copyPhoneTimerRef.current);
    copyPhoneTimerRef.current = setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleCopyEmail = async () => {
    const ok = await copyTextSafely(COMPANY_DETAILS.email);
    if (!ok) return;
    setCopiedEmail(true);
    if (copyEmailTimerRef.current) clearTimeout(copyEmailTimerRef.current);
    copyEmailTimerRef.current = setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const isValid = validateForm();
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      saveInquiry({
        type: 'contact_form',
        name,
        email,
        phone,
        service,
        scope: projectScope,
        message,
      });
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
      submitTimerRef.current = setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 450);
    } catch (err) {
      console.error('Failed to submit contact inquiry:', err);
      setIsSubmitting(false);
      setSubmitError('Unable to process inquiry right now. Please call or WhatsApp us directly.');
    }
  };

  const getWhatsAppSubmitUrl = () => {
    const text = `Hi Apex Tech Team,
My Name: ${name || 'Prospective Client'}
Email: ${email || 'Not provided'}
Phone: ${phone || 'Not provided'}
Service Interested: ${service}
Project Scope: ${projectScope}
Message: ${message || 'I would like to discuss a new digital project with your team.'}`;
    return `https://wa.me/91${COMPANY_DETAILS.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="pt-16 sm:pt-20 pb-28 sm:pb-24 bg-white relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#714B67]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-16"
        >
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight">
            Ready to start the climb to your apex?
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mt-3 font-normal">
            Reach out directly by phone, WhatsApp, or email. We respond to all project inquiries within 2 hours.
          </p>
        </motion.div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Hub Cards */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Phone Primary Box */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-50 rounded-3xl p-7 border border-slate-200 space-y-4 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#714B67]/10 border border-[#714B67]/30 text-[#714B67] flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#714B67]" />
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#017E84]" />
                      <span className="text-[#017E84]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy number</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Direct Telephone Line
                </span>
                <div className="font-display font-black text-2xl sm:text-3xl text-slate-900 mt-0.5">
                  <a
                    href={`tel:${COMPANY_DETAILS.phoneTel}`}
                    className="hover:text-[#714B67] transition-colors font-mono"
                  >
                    {COMPANY_DETAILS.phone}
                  </a>
                </div>
                <p className="text-xs text-slate-600 mt-1 font-normal">
                  Direct line to engineering & project leadership. Available Mon–Sat 9AM–8PM IST.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center gap-3">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`tel:${COMPANY_DETAILS.phoneTel}`}
                  className="flex-1 py-3 px-4 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white text-xs font-bold text-center transition-colors shadow-sm"
                >
                  Call {COMPANY_DETAILS.phoneRaw}
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={COMPANY_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold text-center transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </motion.a>
              </div>
            </motion.div>

            {/* Email Box */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-50 rounded-3xl p-7 border border-slate-200 space-y-4 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#017E84]/10 border border-[#017E84]/30 text-[#017E84] flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#017E84]" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                  title="Copy Email Address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#017E84]" />
                      <span className="text-[#017E84]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Official Email
                </span>
                <div className="font-display font-bold text-lg sm:text-xl text-slate-900 mt-0.5 font-mono break-all">
                  <a
                    href={`mailto:${COMPANY_DETAILS.email}`}
                    className="hover:text-[#714B67] transition-colors"
                  >
                    {COMPANY_DETAILS.email}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200">
                <motion.a
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  href={`mailto:${COMPANY_DETAILS.email}?subject=Project%20Inquiry%20-%20Apex%20Tech`}
                  className="w-full block py-2.5 px-4 rounded-full bg-white border border-slate-200 hover:bg-[#017E84] hover:text-white text-slate-800 text-xs font-bold text-center transition-colors shadow-2xs"
                >
                  Send Email Message →
                </motion.a>
              </div>
            </motion.div>

            {/* Operating Details Card */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs text-slate-600 shadow-2xs">
              <div className="flex items-center gap-2.5 text-slate-900 font-semibold">
                <Clock className="w-4 h-4 text-[#714B67]" />
                <span>Operating Hours: {COMPANY_DETAILS.hours}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-900 font-semibold">
                <Sparkles className="w-4 h-4 text-[#017E84]" />
                <span>Response Guarantee: {COMPANY_DETAILS.responseTime}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Proposal & Discovery Request Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-slate-50 text-slate-900 rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-12 space-y-5"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12, stiffness: 200 }}
                    className="w-16 h-16 rounded-full bg-[#017E84]/10 text-[#017E84] mx-auto flex items-center justify-center border border-[#017E84]/30"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <h2 className="font-display font-extrabold text-3xl text-slate-900">
                    Message Sent Successfully!
                  </h2>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed font-normal">
                    Thank you, <strong className="text-slate-900">{name}</strong>. An Apex Tech solutions architect will review your project requirements and get in touch at <strong className="text-slate-900">{email}</strong> / <strong className="text-slate-900 font-mono">{phone || 'your phone'}</strong> within 2 hours.
                  </p>
                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      href={getWhatsAppSubmitUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5D] transition-colors flex items-center gap-2 shadow-md"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Also open on WhatsApp</span>
                    </motion.a>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-3 rounded-full bg-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-300 transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#017E84]">
                      Project Discovery & Scope Form
                    </span>
                    <span className="text-xs text-slate-500">
                      Average reply: 45 mins
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input with Shake Animation */}
                    <motion.div
                      key={`shake-name-${shakeKeys.name}`}
                      animate={shakeKeys.name > 0 ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
                      transition={{ duration: 0.42, ease: [0.36, 0.07, 0.19, 0.97] }}
                    >
                      <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-slate-800 block mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        placeholder="e.g. Rahul Sharma"
                        value={name}
                        onChange={(e) => handleNameChange(e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none transition-all duration-200 ${
                          errors.name
                            ? 'bg-rose-50 border-2 border-rose-500 focus:border-rose-600 focus:ring-2 focus:ring-rose-500/20'
                            : 'bg-white border border-slate-300 focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67]'
                        }`}
                      />
                      <AnimatePresence>
                        {errors.name && (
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

                    {/* Email Input with Shake Animation */}
                    <motion.div
                      key={`shake-email-${shakeKeys.email}`}
                      animate={shakeKeys.email > 0 ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
                      transition={{ duration: 0.42, ease: [0.36, 0.07, 0.19, 0.97] }}
                    >
                      <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-slate-800 block mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none transition-all duration-200 ${
                          errors.email
                            ? 'bg-rose-50 border-2 border-rose-500 focus:border-rose-600 focus:ring-2 focus:ring-rose-500/20'
                            : 'bg-white border border-slate-300 focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67]'
                        }`}
                      />
                      <AnimatePresence>
                        {errors.email && (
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone Input with Shake Animation */}
                    <motion.div
                      key={`shake-phone-${shakeKeys.phone}`}
                      animate={shakeKeys.phone > 0 ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
                      transition={{ duration: 0.42, ease: [0.36, 0.07, 0.19, 0.97] }}
                    >
                      <label htmlFor="contact-phone" className="text-xs font-bold uppercase tracking-wider text-slate-800 block mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none transition-all duration-200 ${
                          errors.phone
                            ? 'bg-rose-50 border-2 border-rose-500 focus:border-rose-600 focus:ring-2 focus:ring-rose-500/20'
                            : 'bg-white border border-slate-300 focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67]'
                        }`}
                      />
                      <AnimatePresence>
                        {errors.phone && (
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

                    <div>
                      <label htmlFor="contact-service" className="text-xs font-bold uppercase tracking-wider text-slate-800 block mb-1.5">
                        Discipline of Interest
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67] transition-colors"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title} className="bg-white text-slate-900">
                            {s.title}
                          </option>
                        ))}
                        <option value="Complete Web & SEO Package" className="bg-white text-slate-900">
                          Complete Web &amp; SEO Package (Web + UI/UX + SEO)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block mb-1.5">
                      Target Project Scale
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {['MVP / Rapid Sprint', 'Full Platform Build', 'Enterprise Scale'].map((scope) => (
                        <motion.button
                          key={scope}
                          type="button"
                          aria-pressed={projectScope === scope}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setProjectScope(scope)}
                          className={`py-2.5 px-3 min-h-[44px] rounded-xl text-xs font-bold border transition-all cursor-pointer leading-snug ${
                            projectScope === scope
                              ? 'bg-[#714B67] text-white border-[#714B67] shadow-sm'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          {scope}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-slate-800 block mb-1.5">
                      Tell us about your project goals
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      placeholder="Briefly describe what you're building, target audience, key features, or current site URL..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#714B67] focus:ring-1 focus:ring-[#714B67] transition-colors"
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:flex-1 py-3.5 px-6 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Project Inquiry</span>
                        </>
                      )}
                    </motion.button>

                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={getWhatsAppSubmitUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </motion.a>
                  </div>

                  <div className="text-center text-[11px] text-slate-500 pt-2 font-normal">
                    🔒 Direct engineering response within 2 hours. 100% confidential.
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
