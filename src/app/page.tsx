"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  GraduationCap,
  Award,
  Globe,
  FileCheck,
  Plane,
  Briefcase,
  Users,
  HeartHandshake,
  CheckCircle2,
  Star,
  ArrowRight,
  Phone,
  MessageCircle,
  X,
  ChevronDown,
  MapPin,
  Clock,
  Shield,
  TrendingUp,
  Sparkles,
  BookOpen,
  DollarSign,
  Building2,
  Menu,
} from "lucide-react";

/* ─── Animated Counter ─── */
function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ─── Fade In Section Wrapper ─── */
function FadeIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const dirMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...dirMap[direction] }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Live Notification ─── */
function LiveNotification() {
  const names = [
    "Rahim from Dhaka",
    "Fatima from Chittagong",
    "Karim from Sylhet",
    "Nusrat from Rajshahi",
    "Tanvir from Khulna",
    "Sadia from Comilla",
    "Arif from Gazipur",
    "Mithila from Rangpur",
  ];
  const actions = [
    "just booked a consultation",
    "got admitted to a US university",
    "received a scholarship offer",
    "got F1 visa approved",
  ];
  const [notification, setNotification] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = () => {
      const name = names[Math.floor(Math.random() * names.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      setNotification(`${name} ${action}`);
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
    };
    const timeout = setTimeout(show, 5000);
    const interval = setInterval(show, 15000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed bottom-6 left-6 z-40 hidden lg:block"
        >
          <div className="glass rounded-2xl px-5 py-3 flex items-center gap-3 premium-shadow">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <p className="text-sm text-navy font-medium">{notification}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Consultation Form ─── */
function ConsultationForm({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    education: "",
    intake: "",
    state: "",
    budget: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-royal focus:ring-2 focus:ring-royal/20 focus:outline-none transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <Input
          placeholder="Full Name *"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={inputClass}
        />
      </div>
      <div>
        <Input
          type="tel"
          placeholder="Phone / WhatsApp Number *"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className={inputClass}
        />
      </div>
      <div>
        <Input
          type="email"
          placeholder="Email Address *"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={inputClass}
        />
      </div>
      <div>
        <Select
          value={formData.education}
          onValueChange={(v) => setFormData({ ...formData, education: v })}
        >
          <SelectTrigger className={inputClass}>
            <SelectValue placeholder="Current Education *" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="hsc">HSC / Intermediate</SelectItem>
            <SelectItem value="bachelor">Bachelor&apos;s Degree</SelectItem>
            <SelectItem value="master">Master&apos;s Degree</SelectItem>
            <SelectItem value="diploma">Diploma</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Select
          value={formData.intake}
          onValueChange={(v) => setFormData({ ...formData, intake: v })}
        >
          <SelectTrigger className={inputClass}>
            <SelectValue placeholder="Preferred Intake" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="fall-2025">Fall 2025</SelectItem>
            <SelectItem value="spring-2026">Spring 2026</SelectItem>
            <SelectItem value="summer-2026">Summer 2026</SelectItem>
            <SelectItem value="fall-2026">Fall 2026</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={formData.budget}
          onValueChange={(v) => setFormData({ ...formData, budget: v })}
        >
          <SelectTrigger className={inputClass}>
            <SelectValue placeholder="Budget" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="8k-12k">$8K - $12K/yr</SelectItem>
            <SelectItem value="12k-18k">$12K - $18K/yr</SelectItem>
            <SelectItem value="18k-25k">$18K - $25K/yr</SelectItem>
            <SelectItem value="25k-plus">$25K+/yr</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button
        type="submit"
        className="w-full bg-gold text-navy font-bold text-base h-12 rounded-xl hover:bg-yellow-500 transition-all hover:scale-[1.02] gold-glow"
      >
        {submitted ? (
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" /> Submitted Successfully!
          </span>
        ) : (
          <span className="flex items-center gap-2">
            Get FREE Consultation <ArrowRight className="h-4 w-4" />
          </span>
        )}
      </Button>
      <p className="text-center text-xs text-slate-400 mt-1">
        No spam. Your data is safe and confidential.
      </p>
    </form>
  );
}

/* ─── FAQ Item ─── */
function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border border-slate-200 rounded-2xl overflow-hidden transition-all hover:border-royal/30">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-50/50 transition-colors"
      >
        <span className="font-semibold text-navy text-[15px] pr-4">{question}</span>
        <ChevronDown
          className={`h-5 w-5 text-royal shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Testimonial Card ─── */
function TestimonialCard({
  name,
  location,
  text,
  university,
  rating = 5,
}: {
  name: string;
  location: string;
  text: string;
  university: string;
  rating?: number;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 premium-shadow border border-slate-100 flex flex-col">
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-gold text-gold" />
        ))}
      </div>
      <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
        &ldquo;{text}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-royal to-navy flex items-center justify-center text-white font-bold text-sm">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-navy text-sm">{name}</p>
          <p className="text-xs text-slate-400">
            {university} &middot; {location}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── University Card ─── */
function UniversityCard({ name, state, image, tag }: { name: string; state: string; image: string; tag?: string }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="relative rounded-2xl overflow-hidden premium-shadow-lg group cursor-pointer"
    >
      <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-royal/10 to-navy/20 flex items-center justify-center">
          <Building2 className="h-16 w-16 text-royal/30 group-hover:text-royal/50 transition-colors" />
        </div>
        {tag && (
          <span className="absolute top-3 right-3 bg-gold text-navy text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
            {tag}
          </span>
        )}
      </div>
      <div className="p-4 bg-white">
        <h3 className="font-bold text-navy text-sm">{name}</h3>
        <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
          <MapPin className="h-3 w-3" /> {state}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── MAIN PAGE ─── */
export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFormOpen, setMobileFormOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sticky CTA on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowStickyCta(window.scrollY > 800);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Exit intent popup
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (e.clientY <= 0 && !showExitPopup) {
        setShowExitPopup(true);
      }
    };
    document.addEventListener("mouseout", handler);
    return () => document.removeEventListener("mouseout", handler);
  }, [showExitPopup]);

  const scrollToForm = useCallback(() => {
    if (window.innerWidth < 1024) {
      setMobileFormOpen(true);
    } else {
      document.getElementById("consultation-form")?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const faqs = [
    { q: "How much does it cost to study in the USA from Bangladesh?", a: "Tuition costs vary from $8,000 to $40,000 per year depending on the university and program. UCSG specializes in connecting students with affordable universities offering quality education starting from $8,000/year. We also help you find scholarships and financial aid to reduce costs significantly." },
    { q: "Can I work while studying in the USA on an F1 visa?", a: "Yes! Through CPT (Curricular Practical Training), you can work in positions related to your field of study during your program. After graduation, OPT (Optional Practical Training) allows you to work for up to 12 months, and STEM graduates can extend this to 36 months. Many of our partner universities offer excellent CPT/OPT opportunities from day one." },
    { q: "What is the F1 visa success rate with UCSG?", a: "UCSG maintains a very high visa success rate through thorough documentation preparation, mock interview sessions, and personalized guidance throughout the entire visa application process. Our experienced counselors work closely with each student to ensure they are fully prepared for their visa interview." },
    { q: "Do I need IELTS or TOEFL to apply?", a: "Many of our partner universities offer conditional admission and pathway programs for students who haven't taken standardized English tests. Some universities also accept Duolingo English Test scores, which are more affordable and convenient. We help you find the best option based on your profile." },
    { q: "What are the intake seasons for US universities?", a: "The main intakes are Fall (August/September), Spring (January/February), and Summer (May/June). Fall is the most popular intake with the most course options and scholarship opportunities, but Spring intake also has many advantages including smaller class sizes and potentially faster admission processing." },
    { q: "How long does the admission process take?", a: "The typical admission process takes 2-4 months from application to receiving your I-20 document. We recommend starting the process at least 4-6 months before your intended start date to allow sufficient time for application processing, visa appointment scheduling, and travel arrangements." },
    { q: "Can I transfer credits from my Bangladeshi university?", a: "Yes, many US universities accept transfer credits from accredited Bangladeshi institutions. Our counselors evaluate your transcripts and work with university admission offices to maximize the number of credits that can transfer, potentially saving you significant time and tuition costs." },
    { q: "What scholarships are available for Bangladeshi students?", a: "There are multiple scholarship opportunities including merit-based scholarships (up to 50-70% tuition waiver), graduate assistantships, international student scholarships, and need-based financial aid. UCSG has established relationships with universities that offer generous scholarship packages specifically for Bangladeshi students." },
    { q: "Do you help with accommodation in the USA?", a: "Yes, we provide comprehensive support including helping you find on-campus housing, off-campus apartments, and homestay options. Our onshore US office ensures you receive continued support upon arrival, making your transition to life in America as smooth as possible." },
    { q: "What documents do I need for admission?", a: "Key documents include: academic transcripts, passport copy, statement of purpose, letters of recommendation, financial support documents, and standardized test scores (if applicable). Our team provides a detailed checklist and helps you prepare each document to meet university requirements." },
    { q: "Is USA education recognized in Bangladesh?", a: "Absolutely. Degrees from accredited US universities are recognized worldwide, including in Bangladesh. A US degree significantly enhances your career prospects both internationally and in Bangladesh, with many graduates securing positions at top multinational companies." },
    { q: "Can my parents visit me in the USA?", a: "Yes, your parents can apply for a B1/B2 visitor visa to visit you in the USA. We provide guidance on the visitor visa application process, including invitation letters and supporting documentation to help increase the chances of approval." },
    { q: "What support do you provide after I arrive in the USA?", a: "UCSG has an onshore office in Delaware, USA, providing ongoing support including airport pickup assistance, accommodation setup, bank account opening, phone SIM setup, and academic guidance. We ensure you never feel alone throughout your US journey." },
    { q: "Are there hybrid/online class options available?", a: "Yes! Many of our partner universities offer hybrid programs that combine online and in-person classes. This flexibility allows you to manage your schedule more effectively, especially if you plan to work during your studies through CPT opportunities." },
    { q: "What is the minimum GPA required for admission?", a: "Requirements vary by university and program. Generally, a minimum GPA of 2.5-3.0 on a 4.0 scale is required for undergraduate programs, and 2.8-3.2 for graduate programs. However, some universities have more flexible requirements, and we help match you with institutions that fit your academic profile." },
    { q: "Do you offer services for graduate students (Master's/PhD)?", a: "Yes, we provide comprehensive support for graduate program applications including university selection, application preparation, GRE/GMAT guidance, research proposal development, scholarship applications, and visa processing for both Master's and PhD programs." },
    { q: "How is UCSG different from other education consultants?", a: "UCSG was founded by Joy Chowdhury, a multilingual U.S. Army veteran and former student government president. We have an onshore US office for ongoing support, a custom CRM tool for end-to-end case management, and we prioritize student happiness over profit. Our counselors are fully trained and multilingual, available both online and onsite in Bangladesh." },
    { q: "Can I stay in the USA after graduation?", a: "Yes, there are several pathways: OPT allows you to work for 12-36 months after graduation; H-1B visa sponsorship through your employer; STEM OPT extension for eligible fields; and transition to green card through employment or family sponsorship. We provide career guidance to help you navigate these options." },
    { q: "What is CPT and when can I start working?", a: "CPT (Curricular Practical Training) is work authorization that allows F1 students to work in positions directly related to their major. You can typically begin CPT after completing one academic year (two semesters). Many of our partner universities have policies that allow CPT from the first semester for eligible programs." },
    { q: "How do I get started with UCSG?", a: "Simply book a free consultation through our website or WhatsApp. During the consultation, our expert counselors will assess your profile, discuss your goals, and create a personalized plan for your US education journey. There's no obligation — we're here to help you make the best decision for your future." },
    { q: "What are the most affordable US states for international students?", a: "Some of the most affordable states include Texas, Missouri, Florida, Kansas, and Ohio, where universities offer competitive tuition rates along with scholarship opportunities. UCSG has partnerships with universities across these states, ensuring you get the best value for your education investment." },
  ];

  const services = [
    { icon: DollarSign, title: "Affordable Universities", desc: "Access 100+ partner universities with tuition starting from $8,000/year, carefully selected for value and quality." },
    { icon: Award, title: "Scholarship Assistance", desc: "Expert guidance on merit-based, graduate, transfer, and international student scholarships up to 70% tuition waiver." },
    { icon: Building2, title: "University Selection", desc: "Personalized matching based on your academic profile, budget, location preference, and career goals." },
    { icon: FileCheck, title: "Application Support", desc: "End-to-end application management including SOP writing, document preparation, and submission tracking." },
    { icon: Shield, title: "Visa Guidance", desc: "Comprehensive F1 visa preparation with mock interviews, documentation review, and confidence building." },
    { icon: Plane, title: "Travel Assistance", desc: "Pre-departure orientation, flight booking guidance, airport pickup coordination, and first-week support in the USA." },
    { icon: Briefcase, title: "Career Guidance", desc: "CPT/OPT preparation, resume building, interview coaching, and job search strategies for the US market." },
    { icon: HeartHandshake, title: "Personalized Counseling", desc: "Dedicated multilingual counselor assigned to your case with ongoing support from application to graduation." },
  ];

  const timelineSteps = [
    { step: "Dream", icon: Sparkles, desc: "You envision studying in America" },
    { step: "Consultation", icon: MessageCircle, desc: "Free session with our expert counselor" },
    { step: "University Selection", icon: Building2, desc: "We find your perfect university match" },
    { step: "Application", icon: FileCheck, desc: "We handle your complete application" },
    { step: "Admission", icon: CheckCircle2, desc: "You receive your acceptance letter & I-20" },
    { step: "Visa", icon: Shield, desc: "F1 visa prep & successful approval" },
    { step: "Fly to USA", icon: Plane, desc: "Begin your American journey" },
    { step: "Start Your Career", icon: TrendingUp, desc: "CPT/OPT work & build your future" },
  ];

  const scholarships = [
    { title: "Merit Scholarships", desc: "Up to 70% tuition waiver based on academic excellence, GPA, and standardized test scores.", amount: "Up to 70%", color: "from-royal to-blue-600" },
    { title: "Graduate Assistantships", desc: "Teaching and research assistant positions that include tuition remission and monthly stipends.", amount: "Full + Stipend", color: "from-navy to-navy-light" },
    { title: "Transfer Scholarships", desc: "Special financial aid for students transferring from Bangladeshi or other international institutions.", amount: "Up to 50%", color: "from-gold to-yellow-500" },
    { title: "International Scholarships", desc: "Dedicated funding for international students demonstrating leadership and community involvement.", amount: "Up to 60%", color: "from-emerald-500 to-teal-600" },
  ];

  const testimonials = [
    { name: "Rafiq Ahmed", location: "Dhaka", university: "Arizona State University", text: "UCSG made my American dream a reality. Their team helped me get into Arizona State with a 60% scholarship. The visa preparation was outstanding — I felt completely confident going into my interview." },
    { name: "Priya Das", location: "Chittagong", university: "University of Texas", text: "I was overwhelmed by the whole process, but UCSG simplified everything. From choosing the right university to getting my visa, they were with me every step. Now I'm working on CPT at a tech company!" },
    { name: "Tanvir Hasan", location: "Sylhet", university: "Purdue University", text: "The personalized counseling I received was exceptional. They understood my budget constraints and found me an amazing university that offered both quality education and affordability. Highly recommend UCSG!" },
    { name: "Nusrat Jahan", location: "Rajshahi", university: "George Mason University", text: "As a parent, I was worried about sending my daughter to the US. UCSG's transparency and ongoing support gave us complete peace of mind. Their US office is always available for any help." },
    { name: "Arif Rahman", location: "Khulna", university: "Florida International University", text: "UCSG's scholarship guidance helped me save over $30,000 across my degree. Their relationship with universities means they know exactly what each school is looking for in applicants." },
    { name: "Sadia Islam", location: "Comilla", university: "University of Central Missouri", text: "From my first consultation to landing my OPT job, UCSG has been incredible. Their mock interview sessions for the visa were so thorough that my actual interview felt easy!" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* ═══ NAVBAR ═══ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass shadow-lg py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-gold" />
            <span className="font-bold text-lg text-white">
              UCSG
            </span>
          </div>
          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {["Services", "Universities", "Scholarships", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-white/80 hover:text-white transition-colors font-medium"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/13028935594"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <Button
              onClick={scrollToForm}
              className="bg-gold text-navy font-bold hover:bg-yellow-500 rounded-xl px-6"
            >
              Book FREE Consultation
            </Button>
          </div>
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden text-white p-2"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-navy"
          >
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-7 w-7 text-gold" />
                <span className="font-bold text-lg text-white">UCSG</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white p-2"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center gap-8 pt-20">
              {["Services", "Universities", "Scholarships", "FAQ"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-semibold text-white hover:text-gold transition-colors"
                >
                  {item}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-6 w-full px-8">
                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToForm();
                  }}
                  className="w-full bg-gold text-navy font-bold h-12 rounded-xl text-base"
                >
                  Book FREE Consultation
                </Button>
                <a
                  href="https://wa.me/13028935594"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    className="w-full border-white/30 text-white h-12 rounded-xl text-base hover:bg-white/10"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" /> Chat on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ HERO SECTION ═══ */}
      <section className="relative min-h-screen hero-gradient overflow-hidden flex items-center">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-royal/20 rounded-full blur-[120px]" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[80px]" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="text-center lg:text-left">
              <FadeIn delay={0.1}>
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
                  <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm text-white/90 font-medium">
                    Trusted by 10,000+ Students
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
                  Your American Dream Starts With One{" "}
                  <span className="text-gold">Smart Decision</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.3}>
                <p className="text-lg sm:text-xl text-white/75 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                  Helping Bangladeshi students secure admission to affordable U.S.
                  universities with expert guidance, scholarship support, and visa
                  assistance.
                </p>
              </FadeIn>

              <FadeIn delay={0.4}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                  <Button
                    onClick={scrollToForm}
                    size="lg"
                    className="bg-gold text-navy font-bold h-14 px-8 text-base rounded-2xl hover:bg-yellow-400 gold-glow transition-all hover:scale-105"
                  >
                    Book FREE Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <a
                    href="https://wa.me/13028935594"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white/30 text-white h-14 px-8 text-base rounded-2xl hover:bg-white/10 backdrop-blur-sm"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Chat on WhatsApp
                    </Button>
                  </a>
                </div>
              </FadeIn>

              <FadeIn delay={0.5}>
                <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start">
                  {[
                    "Affordable Universities",
                    "Scholarship Guidance",
                    "Admission Support",
                    "Visa Assistance",
                    "CPT & OPT",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-1.5 text-sm text-white/70"
                    >
                      <CheckCircle2 className="h-4 w-4 text-green-400" />
                      {item}
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Right: Consultation Form (Desktop) */}
            <FadeIn delay={0.6} direction="right" className="hidden lg:block">
              <div
                id="consultation-form"
                className="bg-white rounded-3xl p-8 premium-shadow-lg max-w-md ml-auto"
              >
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-navy mb-2">
                    Get Your Free Consultation
                  </h2>
                  <p className="text-sm text-slate-500">
                    No fees, no obligation. Just honest guidance.
                  </p>
                </div>
                <ConsultationForm variant="desktop" />
              </div>
            </FadeIn>
          </div>

          {/* Trust Badges */}
          <FadeIn delay={0.7}>
            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 lg:gap-16">
              {[
                { icon: Users, label: "10,000+ Students Guided" },
                { icon: Shield, label: "Trusted Education Consultants" },
                { icon: Clock, label: "Fast Response Time" },
                { icon: CheckCircle2, label: "High Visa Success Support" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 text-white/60"
                >
                  <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-gold" />
                  </div>
                  <span className="text-sm font-medium text-white/80">{label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 50C240 90 480 10 720 50C960 90 1200 10 1440 50V100H0V50Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* ═══ EMOTIONAL STORY SECTION ═══ */}
      <section className="py-20 sm:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-slate-50 to-blue-50 premium-shadow-lg overflow-hidden flex items-center justify-center">
                  <div className="text-center p-8">
                    <GraduationCap className="h-20 w-20 text-royal/20 mx-auto mb-4" />
                    <p className="text-navy/30 font-medium">A student&apos;s journey from Bangladesh to America</p>
                  </div>
                </div>
                {/* Floating card */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 premium-shadow-lg border border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-navy text-sm">Visa Approved!</p>
                      <p className="text-xs text-slate-400">F1 Visa - Fall 2025</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} direction="right">
              <span className="text-royal font-semibold text-sm uppercase tracking-wider">
                Your Journey
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-6 leading-tight">
                Every Great Journey Begins With One{" "}
                <span className="text-royal">Decision</span>
              </h2>
              <div className="space-y-5 text-slate-600 leading-relaxed">
                <p>
                  It starts with a dream — a vision of walking across a university campus in
                  America, diploma in hand, ready to build the future you&apos;ve always imagined.
                  For thousands of Bangladeshi students, that dream felt out of reach. But with
                  the right guidance, it became their reality.
                </p>
                <p>
                  At Universal Consulting Services Group, we&apos;ve witnessed this transformation
                  thousands of times. Founded by Joy Chowdhury — a multilingual U.S. Army veteran
                  who understands both cultures deeply — UCSG exists because we believe every
                  deserving student deserves access to world-class education, regardless of their
                  financial situation.
                </p>
                <p>
                  From your very first consultation to the moment you land in the United States,
                  our dedicated team walks beside you. We handle the complexity so you can focus
                  on what matters — preparing for the incredible journey ahead.
                </p>
              </div>
              <div className="flex items-center gap-4 mt-8">
                <Button
                  onClick={scrollToForm}
                  className="bg-royal text-white font-semibold rounded-xl px-6 hover:bg-royal/90 royal-glow"
                >
                  Start Your Journey <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══ WHY CHOOSE US ═══ */}
      <section id="services" className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Everything You Need to Study in the USA
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              UCSG provides comprehensive, end-to-end support for your entire US education
              journey. From first consultation to career placement, we&apos;re with you every step.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl p-6 premium-shadow border border-slate-100 h-full group hover:border-royal/20 transition-colors"
                >
                  <div className="h-12 w-12 rounded-xl bg-blue-50 group-hover:bg-royal flex items-center justify-center mb-4 transition-colors">
                    <s.icon className="h-6 w-6 text-royal group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-navy mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STUDENT JOURNEY TIMELINE ═══ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">
              Your Path to Success
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              The Student Journey
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              From your first dream to launching your career in America — here&apos;s the proven
              path thousands of UCSG students have followed.
            </p>
          </FadeIn>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-royal/20 via-royal to-gold/20 -translate-y-1/2" />

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 lg:gap-2">
              {timelineSteps.map((step, i) => (
                <FadeIn key={step.step} delay={i * 0.1}>
                  <div className="flex flex-col items-center text-center group">
                    <div className="relative z-10 h-14 w-14 rounded-2xl bg-white border-2 border-royal/20 group-hover:border-royal group-hover:bg-royal flex items-center justify-center mb-3 transition-all premium-shadow">
                      <step.icon className="h-6 w-6 text-royal group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-bold text-navy text-xs sm:text-sm mb-1">
                      {step.step}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed hidden sm:block">
                      {step.desc}
                    </p>
                    {i < timelineSteps.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-royal/30 mt-2 lg:hidden" />
                    )}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ UNIVERSITY SHOWCASE ═══ */}
      <section id="universities" className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">
              Partner Universities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Top Universities Awaiting You
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              UCSG partners with 100+ accredited US universities, including some of the
              nation&apos;s most respected institutions.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Harvard University", state: "Massachusetts", tag: "Ivy League" },
              { name: "Arizona State University", state: "Arizona", tag: "Popular" },
              { name: "Purdue University", state: "Indiana", tag: "Top STEM" },
              { name: "George Mason University", state: "Virginia", tag: "CPT Friendly" },
              { name: "University of Texas", state: "Texas", tag: "Affordable" },
              { name: "University of Central Missouri", state: "Missouri", tag: "Budget Friendly" },
              { name: "Florida International University", state: "Florida", tag: "Diverse" },
              { name: "100+ More Universities", state: "Across the USA", tag: "All States" },
            ].map((uni, i) => (
              <FadeIn key={uni.name} delay={i * 0.08}>
                <UniversityCard {...uni} image="" />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SCHOLARSHIP SECTION ═══ */}
      <section id="scholarships" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">
              Financial Aid
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Scholarships That Make It Possible
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Don&apos;t let finances hold you back. Explore the many scholarship opportunities
              available to Bangladeshi students studying in the USA.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-6">
            {scholarships.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative rounded-2xl overflow-hidden premium-shadow-lg"
                >
                  <div
                    className={`bg-gradient-to-br ${s.color} p-8 text-white h-full`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold">{s.title}</h3>
                      <span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-bold">
                        {s.amount}
                      </span>
                    </div>
                    <p className="text-white/85 leading-relaxed text-sm">{s.desc}</p>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CPT & OPT SECTION ═══ */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-navy to-navy-light relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-royal/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[100px]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">
              Work & Study
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
              CPT &amp; OPT: Work While You Study
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              One of the biggest advantages of studying in the USA is the ability to gain
              real-world work experience during and after your studies.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            <FadeIn>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full">
                <div className="h-14 w-14 rounded-2xl bg-royal/30 flex items-center justify-center mb-6">
                  <Briefcase className="h-7 w-7 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  CPT — Curricular Practical Training
                </h3>
                <ul className="space-y-3 text-white/70 text-sm">
                  {[
                    "Work during your studies in positions related to your major",
                    "Available after completing one academic year (two semesters)",
                    "Can be part-time (20 hrs/week) or full-time during breaks",
                    "Gain real US work experience while earning your degree",
                    "Many partner universities offer CPT from the first semester",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.15} direction="right">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full">
                <div className="h-14 w-14 rounded-2xl bg-gold/20 flex items-center justify-center mb-6">
                  <TrendingUp className="h-7 w-7 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  OPT — Optional Practical Training
                </h3>
                <ul className="space-y-3 text-white/70 text-sm">
                  {[
                    "Work for up to 12 months after completing your degree",
                    "STEM graduates eligible for 24-month extension (36 months total)",
                    "Work authorization for any employer in your field of study",
                    "Valuable pathway to H-1B visa and permanent residency",
                    "Build professional network and US resume for long-term career",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══ NUMBERS SECTION ═══ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-royal to-navy rounded-3xl p-8 sm:p-12 lg:p-16 premium-shadow-lg relative overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-gold/10 rounded-full blur-[80px]" />
              <div className="absolute -bottom-20 -left-20 w-[250px] h-[250px] bg-white/5 rounded-full blur-[80px]" />
            </div>
            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
              {[
                { value: 10000, suffix: "+", label: "Students Guided", icon: Users },
                { value: 95, suffix: "%", label: "Application Success", icon: CheckCircle2 },
                { value: 100, suffix: "+", label: "Partner Universities", icon: Building2 },
                { value: 15, suffix: "+", label: "Years Experience", icon: Award },
              ].map((stat, i) => (
                <FadeIn key={stat.label} delay={i * 0.1}>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white/10 mb-4">
                      <stat.icon className="h-6 w-6 text-gold" />
                    </div>
                    <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                      <AnimatedCounter
                        end={stat.value}
                        suffix={stat.suffix}
                      />
                    </div>
                    <p className="text-white/60 text-sm font-medium">{stat.label}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">
              Success Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              What Our Students Say
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Real stories from real students who trusted UCSG with their American dream.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.08}>
                <TestimonialCard {...t} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ SECTION ═══ */}
      <section id="faq" className="py-20 sm:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500">
              Everything you need to know about studying in the USA with UCSG.
            </p>
          </FadeIn>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.03}>
                <FAQItem
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA SECTION ═══ */}
      <section className="py-20 sm:py-28 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Ready To Start Your{" "}
              <span className="text-gold">American Journey?</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
              Book your FREE consultation today and take the first step toward studying at
              an affordable US university. No fees, no obligation — just honest guidance
              from experts who care about your future.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={scrollToForm}
                size="lg"
                className="bg-gold text-navy font-bold h-14 px-10 text-base rounded-2xl hover:bg-yellow-400 gold-glow transition-all hover:scale-105"
              >
                Book FREE Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <a
                href="https://wa.me/13028935594"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white h-14 px-10 text-base rounded-2xl hover:bg-white/10"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white/50 text-sm">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" /> 100% Free Consultation
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> Response Within 2 Hours
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" /> No Obligation
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-navy text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="h-7 w-7 text-gold" />
                <span className="font-bold text-lg">UCSG</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                Universal Consulting Services Group — Your trusted partner for studying
                in the United States. Founded by a U.S. Army veteran with a passion
                for education.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/universalconsultingservices"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-royal transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/13028935594"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-green-600 transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {["About Us", "Services", "Universities", "Scholarships", "FAQ", "Contact"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase().replace(" ", "-")}`}
                        className="text-white/50 hover:text-white text-sm transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">
                Services
              </h3>
              <ul className="space-y-2.5">
                {[
                  "University Admission",
                  "Visa Processing",
                  "Scholarship Guidance",
                  "CPT/OPT Support",
                  "Career Counseling",
                  "Travel Assistance",
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#services"
                      className="text-white/50 hover:text-white text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">
                Contact Us
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-white/50 text-sm">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                  Delaware, USA
                </li>
                <li className="flex items-start gap-3 text-white/50 text-sm">
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                  <a
                    href="tel:+13028935594"
                    className="hover:text-white transition-colors"
                  >
                    +1 (302) 893-5594
                  </a>
                </li>
                <li className="flex items-start gap-3 text-white/50 text-sm">
                  <MessageCircle className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                  <a
                    href="https://wa.me/13028935594"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
                <li className="flex items-start gap-3 text-white/50 text-sm">
                  <svg
                    className="h-4 w-4 mt-0.5 shrink-0 text-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <a
                    href="mailto:info@universalconsultingservices.com"
                    className="hover:text-white transition-colors"
                  >
                    info@universalconsultingservices.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              &copy; {new Date().getFullYear()} Universal Consulting Services Group. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ═══ CONVERSION OPTIMIZATION ELEMENTS ═══ */}

      {/* Mobile Bottom Form Trigger */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-white/90 backdrop-blur-lg border-t border-slate-200">
        <div className="flex gap-2">
          <a
            href="https://wa.me/13028935594"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <Button className="w-full h-12 rounded-xl border border-green-200 bg-green-50 text-green-700 hover:bg-green-100 font-semibold">
              <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
            </Button>
          </a>
          <Button
            onClick={() => setMobileFormOpen(true)}
            className="flex-[2] h-12 rounded-xl bg-gold text-navy font-bold hover:bg-yellow-500 gold-glow"
          >
            Book FREE Consultation
          </Button>
        </div>
      </div>

      {/* Mobile Bottom Sheet Form */}
      <Sheet open={mobileFormOpen} onOpenChange={setMobileFormOpen}>
        <SheetContent side="bottom" className="rounded-t-3xl max-h-[90vh] overflow-y-auto">
          <SheetHeader className="text-center mb-4">
            <SheetTitle className="text-xl font-bold text-navy">
              Get Your Free Consultation
            </SheetTitle>
            <SheetDescription>
              Fill in your details and our expert counselor will contact you within 2 hours.
            </SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-8">
            <ConsultationForm variant="mobile" />
          </div>
        </SheetContent>
      </Sheet>

      {/* Desktop Sticky CTA */}
      <AnimatePresence>
        {showStickyCta && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 right-6 z-40 hidden lg:flex items-center gap-3"
          >
            <div className="glass rounded-2xl px-5 py-3 premium-shadow">
              <p className="text-sm font-medium text-navy mr-4">Ready to study in USA?</p>
              <div className="flex gap-2">
                <a
                  href="tel:+13028935594"
                  className="h-10 w-10 rounded-xl bg-royal/10 flex items-center justify-center hover:bg-royal hover:text-white transition-colors text-royal"
                  aria-label="Call us"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <Button
                  onClick={scrollToForm}
                  className="bg-gold text-navy font-bold rounded-xl px-5 hover:bg-yellow-500 gold-glow"
                >
                  Book FREE Consultation
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/13028935594"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 lg:bottom-8 right-4 lg:right-6 z-40 h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Live Notification */}
      <LiveNotification />

      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showExitPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowExitPopup(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white rounded-3xl max-w-md w-full p-8 premium-shadow-lg text-center"
            >
              <button
                onClick={() => setShowExitPopup(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                aria-label="Close popup"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="h-16 w-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-gold" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-2">
                Wait! Don&apos;t Leave Without Your Free Guide
              </h3>
              <p className="text-slate-500 mb-6 text-sm leading-relaxed">
                Get a free consultation and discover how you can study at an affordable
                US university with scholarship support. No fees, no obligation.
              </p>
              <Button
                onClick={() => {
                  setShowExitPopup(false);
                  scrollToForm();
                }}
                className="w-full bg-gold text-navy font-bold h-12 rounded-xl hover:bg-yellow-500 gold-glow mb-3"
              >
                Get My Free Consultation
              </Button>
              <button
                onClick={() => setShowExitPopup(false)}
                className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
              >
                No thanks, I&apos;ll figure it out alone
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}