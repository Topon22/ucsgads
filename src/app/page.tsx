"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import Image from "next/image";
import {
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
  ArrowUp,
  Quote,
  Zap,
  Target,
} from "lucide-react";

/* ═══════════════════════════════════════════════════
   SCROLL PROGRESS BAR
   ═══════════════════════════════════════════════════ */
/* ═══════════════════════════════════════
   LOADING SCREEN
   ═══════════════════════════════════════ */
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1800);
    const t3 = setTimeout(() => {
      setPhase(3);
      setTimeout(onComplete, 500);
    }, 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  useEffect(() => {
    if (phase < 2) {
      const iv = setInterval(() => {
        setProgress((p) => {
          if (p >= 85) return 85;
          return p + Math.random() * 15 + 5;
        });
      }, 200);
      return () => clearInterval(iv);
    }
  }, [phase]);

  const displayProgress = phase >= 2 ? 100 : progress;

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-navy"
      animate={phase === 3 ? { opacity: 0, scale: 1.05 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-8"
      >
        <motion.div
          animate={phase >= 1 ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 1.5, repeat: phase >= 1 ? Infinity : 0, ease: "easeInOut" }}
        >
          <Image src="/images/logo.png" alt="UCSG Logo" width={100} height={100} className="rounded-2xl" priority />
        </motion.div>
        {/* Glow ring */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-gold/40"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1.5, opacity: [0, 0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center px-4"
      >
        Universal Consulting Services
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-white/50 text-sm mb-10"
      >
        Your Bridge to American Education
      </motion.p>

      {/* Progress bar */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={phase >= 2 ? { opacity: 1, scaleX: 1 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.5 }}
        className="w-56 sm:w-64 h-1 bg-white/10 rounded-full overflow-hidden"
      >
        <motion.div
          className="h-full bg-gradient-to-r from-royal via-gold to-royal rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${Math.min(displayProgress, 100)}%` }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-white/30 text-xs mt-3"
      >
        {phase < 2 ? "Loading experience..." : "Ready!"}
      </motion.p>
    </motion.div>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-royal via-gold to-royal z-[100] origin-left"
      style={{ scaleX }}
    />
  );
}

/* ═══════════════════════════════════════════════════
   BACK TO TOP BUTTON
   ═══════════════════════════════════════════════════ */
function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-28 lg:bottom-24 left-4 lg:left-6 z-40 h-12 w-12 rounded-full bg-navy text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════
   ANIMATED COUNTER
   ═══════════════════════════════════════════════════ */
function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2.5,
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
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ═══════════════════════════════════════════════════
   SECTION REVEAL (stagger children)
   ═══════════════════════════════════════════════════ */
function SectionReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   STAGGER CONTAINER
   ═══════════════════════════════════════════════════ */
function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const staggerChild = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ═══════════════════════════════════════════════════
   3D TILT CARD
   ═══════════════════════════════════════════════════ */
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [6, -6]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-6, 6]), { stiffness: 200, damping: 30 });

  const handleMouse = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }, [x, y]);

  const handleLeave = useCallback(() => {
    x.set(0.5);
    y.set(0.5);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   MARQUEE
   ═══════════════════════════════════════════════════ */
function Marquee({ children, speed = 30, reverse = false }: { children: React.ReactNode; speed?: number; reverse?: boolean }) {
  return (
    <div className="relative overflow-hidden">
      <motion.div
        animate={{ x: reverse ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ x: { repeat: Infinity, ease: "linear", duration: speed } }}
        className="flex shrink-0 gap-6"
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAGNETIC BUTTON
   ═══════════════════════════════════════════════════ */
function MagneticButton({ children, className = "", onClick, href, variant = "default" }: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "default" | "outline";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouse = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.25);
    y.set((e.clientY - cy) * 0.25);
  }, [x, y]);

  const handleLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const Comp = href ? "a" : "button";

  return (
    <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} style={{ x: springX, y: springY }} className="inline-block">
      <Comp
        href={href}
        onClick={onClick}
        target={href ? "_blank" : undefined}
        rel={href ? "noopener noreferrer" : undefined}
        className={`inline-flex items-center justify-center gap-2 font-bold sm:h-14 h-12 sm:px-8 px-5 sm:text-base text-sm rounded-2xl transition-all cursor-pointer ${
          variant === "default"
            ? "bg-gold text-navy hover:bg-yellow-400 gold-glow hover:scale-105"
            : "border border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
        } ${className}`}
      >
        {children}
      </Comp>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   LIVE NOTIFICATION
   ═══════════════════════════════════════════════════ */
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
      setNotification(`${names[Math.floor(Math.random() * names.length)]} ${actions[Math.floor(Math.random() * actions.length)]}`);
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
    };
    const t = setTimeout(show, 5000);
    const i = setInterval(show, 15000);
    return () => { clearTimeout(t); clearInterval(i); };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 left-6 z-40 hidden lg:block"
        >
          <div className="glass rounded-2xl px-5 py-3 flex items-center gap-3 premium-shadow">
            <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
            <p className="text-sm text-navy font-medium">{notification}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════
   CONSULTATION FORM
   ═══════════════════════════════════════════════════ */
function ConsultationForm() {
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", education: "", intake: "", state: "", budget: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [fieldFocus, setFieldFocus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const ic = "w-full rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm px-4 py-3.5 text-sm text-navy placeholder:text-slate-400 focus:border-royal focus:ring-2 focus:ring-royal/20 focus:outline-none transition-all duration-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      {[
        { key: "name", placeholder: "Full Name *", type: "text" },
        { key: "phone", placeholder: "Phone / WhatsApp Number *", type: "tel" },
        { key: "email", placeholder: "Email Address *", type: "email" },
      ].map((f) => (
        <motion.div key={f.key} animate={fieldFocus === f.key ? { scale: 1.02 } : { scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
          <Input
            type={f.type}
            placeholder={f.placeholder}
            required
            value={formData[f.key as keyof typeof formData]}
            onChange={(e) => setFormData({ ...formData, [f.key]: e.target.value })}
            onFocus={() => setFieldFocus(f.key)}
            onBlur={() => setFieldFocus(null)}
            className={ic}
          />
        </motion.div>
      ))}
      <motion.div animate={fieldFocus === "education" ? { scale: 1.02 } : { scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
        <Select value={formData.education} onValueChange={(v) => setFormData({ ...formData, education: v })}>
          <SelectTrigger className={ic} onFocus={() => setFieldFocus("education")} onBlur={() => setFieldFocus(null)}>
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
      </motion.div>
      <div className="grid grid-cols-2 gap-3">
        <motion.div animate={fieldFocus === "intake" ? { scale: 1.02 } : { scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
          <Select value={formData.intake} onValueChange={(v) => setFormData({ ...formData, intake: v })}>
            <SelectTrigger className={ic} onFocus={() => setFieldFocus("intake")} onBlur={() => setFieldFocus(null)}>
              <SelectValue placeholder="Preferred Intake" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fall-2025">Fall 2025</SelectItem>
              <SelectItem value="spring-2026">Spring 2026</SelectItem>
              <SelectItem value="summer-2026">Summer 2026</SelectItem>
              <SelectItem value="fall-2026">Fall 2026</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>
        <motion.div animate={fieldFocus === "budget" ? { scale: 1.02 } : { scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
          <Select value={formData.budget} onValueChange={(v) => setFormData({ ...formData, budget: v })}>
            <SelectTrigger className={ic} onFocus={() => setFieldFocus("budget")} onBlur={() => setFieldFocus(null)}>
              <SelectValue placeholder="Budget" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="8k-12k">$8K-$12K/yr</SelectItem>
              <SelectItem value="12k-18k">$12K-$18K/yr</SelectItem>
              <SelectItem value="18k-25k">$18K-$25K/yr</SelectItem>
              <SelectItem value="25k-plus">$25K+/yr</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>
      </div>
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          type="submit"
          className="w-full bg-gold text-navy font-bold text-base h-13 rounded-xl hover:bg-yellow-500 transition-all gold-glow relative overflow-hidden group"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {submitted ? (
              <><CheckCircle2 className="h-5 w-5" /> Submitted Successfully!</>
            ) : (
              <>Get FREE Consultation <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></>
            )}
          </span>
          {!submitted && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ["-200%", "200%"] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            />
          )}
        </Button>
      </motion.div>
      <p className="text-center text-xs text-slate-400 mt-1">
        <Shield className="h-3 w-3 inline mr-1" /> No spam. Your data is safe and confidential.
      </p>
    </form>
  );
}

/* ═══════════════════════════════════════════════════
   FAQ ITEM
   ═══════════════════════════════════════════════════ */
function FAQItem({ question, answer, isOpen, onClick }: {
  question: string; answer: string; isOpen: boolean; onClick: () => void;
}) {
  return (
    <motion.div
      layout
      className="border border-slate-200 rounded-2xl overflow-hidden transition-colors hover:border-royal/30"
    >
      <motion.button layout onClick={onClick} className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-50/50 transition-colors">
        <span className="font-semibold text-navy text-[15px] pr-4">{question}</span>
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="shrink-0">
          <ChevronDown className="h-5 w-5 text-royal" />
        </motion.span>
      </motion.button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   TESTIMONIAL CARD
   ═══════════════════════════════════════════════════ */
function TestimonialCard({ name, location, text, university, rating = 5 }: {
  name: string; location: string; text: string; university: string; rating?: number;
}) {
  return (
    <motion.div variants={staggerChild} whileHover={{ y: -8, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
      <div className="bg-white rounded-2xl p-6 premium-shadow-lg border border-slate-100 flex flex-col h-full relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold/10 to-transparent rounded-bl-full" />
        <Quote className="h-8 w-8 text-gold/30 absolute top-4 right-4" />
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: rating }).map((_, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
              <Star className="h-4 w-4 fill-gold text-gold" />
            </motion.div>
          ))}
        </div>
        <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1 relative z-10">&ldquo;{text}&rdquo;</p>
        <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="h-11 w-11 rounded-full bg-gradient-to-br from-royal to-navy flex items-center justify-center text-white font-bold text-sm"
          >
            {name.charAt(0)}
          </motion.div>
          <div>
            <p className="font-semibold text-navy text-sm">{name}</p>
            <p className="text-xs text-slate-400">{university} &middot; {location}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   UNIVERSITY CARD
   ═══════════════════════════════════════════════════ */
function UniversityCard({ name, state, image, tag }: {
  name: string; state: string; image: string; tag?: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      variants={staggerChild}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative rounded-2xl overflow-hidden premium-shadow-lg group cursor-pointer"
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <Image
          src={image}
          alt={`${name} campus`}
          fill
          className={`object-cover transition-transform duration-700 ${hovered ? "scale-110" : "scale-100"}`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent transition-opacity duration-500 ${hovered ? "opacity-100" : "opacity-70"}`} />
        {tag && (
          <motion.span
            initial={{ x: 20, opacity: 0 }}
            animate={hovered ? { x: 0, opacity: 1 } : { x: 20, opacity: 0 }}
            className="absolute top-3 right-3 bg-gold text-navy text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide"
          >
            {tag}
          </motion.span>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-bold text-white text-sm drop-shadow-lg">{name}</h3>
          <p className="text-xs text-white/70 flex items-center gap-1 mt-1">
            <MapPin className="h-3 w-3" /> {state}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   PARALLAX SECTION
   ═══════════════════════════════════════════════════ */
function ParallaxSection({ offset = 50, className = "", children }: {
  offset?: number; className?: string; children: React.ReactNode;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   FLOATING PARTICLES
   ═══════════════════════════════════════════════════ */
function FloatingParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/10"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   TEXT REVEAL ANIMATION
   ═══════════════════════════════════════════════════ */
function TextReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.5, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   MAIN PAGE
   ═════════════════════════════════════════════════════════════════════ */
export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFormOpen, setMobileFormOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowStickyCta(window.scrollY > 800);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (e.clientY <= 0 && !showExitPopup) setShowExitPopup(true); };
    document.addEventListener("mouseout", handler);
    return () => document.removeEventListener("mouseout", handler);
  }, [showExitPopup]);

  const scrollToForm = useCallback(() => {
    if (window.innerWidth < 1024) setMobileFormOpen(true);
    else document.getElementById("consultation-form")?.scrollIntoView({ behavior: "smooth" });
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
    { q: "What is CPT and when can I start working?", a: "CPT (Curricular Practical Training) is work authorization that allows F1 students to work in positions directly related to their major. You can typically begin CPT after completing one academic year. Many of our partner universities have policies that allow CPT from the first semester for eligible programs." },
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
    { step: "Consultation", icon: MessageCircle, desc: "Free session with our expert" },
    { step: "University Selection", icon: Building2, desc: "We find your perfect match" },
    { step: "Application", icon: FileCheck, desc: "We handle your complete application" },
    { step: "Admission", icon: CheckCircle2, desc: "Acceptance letter & I-20" },
    { step: "Visa", icon: Shield, desc: "F1 visa prep & approval" },
    { step: "Fly to USA", icon: Plane, desc: "Begin your American journey" },
    { step: "Career", icon: TrendingUp, desc: "CPT/OPT work & build future" },
  ];

  const scholarships = [
    { title: "Merit Scholarships", desc: "Up to 70% tuition waiver based on academic excellence, GPA, and standardized test scores.", amount: "Up to 70%", color: "from-royal to-blue-600", icon: Star },
    { title: "Graduate Assistantships", desc: "Teaching and research assistant positions that include tuition remission and monthly stipends.", amount: "Full + Stipend", color: "from-navy to-navy-light", icon: BookOpen },
    { title: "Transfer Scholarships", desc: "Special financial aid for students transferring from Bangladeshi or other international institutions.", amount: "Up to 50%", color: "from-gold to-yellow-500", icon: Globe },
    { title: "International Scholarships", desc: "Dedicated funding for international students demonstrating leadership and community involvement.", amount: "Up to 60%", color: "from-emerald-500 to-teal-600", icon: Target },
  ];

  const testimonials = [
    { name: "Rafiq Ahmed", location: "Dhaka", university: "Arizona State University", text: "UCSG made my American dream a reality. Their team helped me get into Arizona State with a 60% scholarship. The visa preparation was outstanding — I felt completely confident going into my interview." },
    { name: "Priya Das", location: "Chittagong", university: "University of Texas", text: "I was overwhelmed by the whole process, but UCSG simplified everything. From choosing the right university to getting my visa, they were with me every step. Now I'm working on CPT at a tech company!" },
    { name: "Tanvir Hasan", location: "Sylhet", university: "Purdue University", text: "The personalized counseling I received was exceptional. They understood my budget constraints and found me an amazing university that offered both quality education and affordability. Highly recommend UCSG!" },
    { name: "Nusrat Jahan", location: "Rajshahi", university: "George Mason University", text: "As a parent, I was worried about sending my daughter to the US. UCSG's transparency and ongoing support gave us complete peace of mind. Their US office is always available for any help." },
    { name: "Arif Rahman", location: "Khulna", university: "Florida International University", text: "UCSG's scholarship guidance helped me save over $30,000 across my degree. Their relationship with universities means they know exactly what each school is looking for in applicants." },
    { name: "Sadia Islam", location: "Comilla", university: "University of Central Missouri", text: "From my first consultation to landing my OPT job, UCSG has been incredible. Their mock interview sessions for the visa were so thorough that my actual interview felt easy!" },
  ];

  const universities = [
    { name: "Harvard University", state: "Massachusetts", image: "/images/universities/harvard.png", tag: "Ivy League" },
    { name: "Arizona State University", state: "Arizona", image: "/images/universities/arizona-state.png", tag: "Popular" },
    { name: "Purdue University", state: "Indiana", image: "/images/universities/purdue.png", tag: "Top STEM" },
    { name: "George Mason University", state: "Virginia", image: "/images/universities/george-mason.png", tag: "CPT Friendly" },
    { name: "University of Texas", state: "Texas", image: "/images/universities/texas.png", tag: "Affordable" },
    { name: "Univ. of Central Missouri", state: "Missouri", image: "/images/universities/central-missouri.png", tag: "Budget Friendly" },
    { name: "Florida International Univ.", state: "Florida", image: "/images/universities/fiu.png", tag: "Diverse" },
  ];

  return (
    <>
    <AnimatePresence mode="wait">
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
    </AnimatePresence>

    {!loading && <div className="min-h-screen flex flex-col overflow-x-hidden">
      <ScrollProgressBar />
      <BackToTop />

      {/* ═════════════ NAVBAR ═════════════ */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass shadow-lg py-2" : "bg-transparent py-4"}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <motion.div className="flex items-center gap-2.5" whileHover={{ scale: 1.03 }}>
            <Image src="/images/logo.png" alt="UCSG Logo" width={36} height={36} className="rounded-lg" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-sm sm:text-base text-white tracking-tight">UCSG</span>
              <span className="text-[9px] sm:text-[10px] text-white/50 hidden sm:block -mt-0.5">Universal Consulting Services</span>
            </div>
          </motion.div>
          <div className="hidden lg:flex items-center gap-8">
            {["Services", "Universities", "Scholarships", "FAQ"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-white/80 hover:text-white transition-colors font-medium relative group"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.3 }}
              >
                {item}
                <motion.span className="absolute -bottom-1 left-0 h-0.5 bg-gold rounded-full" initial={{ width: 0 }} whileHover={{ width: "100%" }} transition={{ duration: 0.3 }} />
              </motion.a>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <a href="https://wa.me/13028935594" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <Button onClick={scrollToForm} className="bg-gold text-navy font-bold hover:bg-yellow-500 rounded-xl px-6 hover:scale-105 transition-transform">
              Book FREE Consultation
            </Button>
          </div>
          <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden text-white p-2" aria-label="Open menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed inset-0 z-[60] bg-navy">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-2.5"><Image src="/images/logo.png" alt="UCSG Logo" width={32} height={32} className="rounded-lg" /><div className="flex flex-col leading-tight"><span className="font-bold text-lg text-white">UCSG</span><span className="text-[10px] text-white/50 -mt-0.5">Universal Consulting Services</span></div></div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-white p-2" aria-label="Close menu"><X className="h-6 w-6" /></button>
            </div>
            <div className="flex flex-col items-center justify-center gap-8 pt-20">
              {["Services", "Universities", "Scholarships", "FAQ"].map((item, i) => (
                <motion.a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-white hover:text-gold transition-colors" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                  {item}
                </motion.a>
              ))}
              <div className="flex flex-col gap-3 mt-6 w-full px-8">
                <Button onClick={() => { setMobileMenuOpen(false); scrollToForm(); }} className="w-full bg-gold text-navy font-bold h-12 rounded-xl text-base">Book FREE Consultation</Button>
                <a href="https://wa.me/13028935594" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full border-white/30 text-white h-12 rounded-xl text-base hover:bg-white/10"><MessageCircle className="h-5 w-5 mr-2" /> Chat on WhatsApp</Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═════════════ HERO SECTION ═════════════ */}
      <section className="relative min-h-screen hero-gradient overflow-hidden flex items-center">
        <FloatingParticles />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-royal/20 rounded-full blur-[120px]" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[100px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)", backgroundSize: "60px 60px" }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-16 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                </span>
                <span className="text-sm text-white/90 font-medium">Trusted by 10,000+ Students</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-[1.85rem] leading-[1.15] sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-white tracking-tight mb-6">
                Your American Dream Starts With One{" "}
                <motion.span
                  className="text-gold inline-block"
                  animate={{ backgroundPosition: ["0% center", "100% center"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                  style={{ backgroundImage: "linear-gradient(90deg, #F4B400, #FFD700, #F4B400)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                >
                  Smart Decision
                </motion.span>
              </motion.h1>

              <TextReveal text="Helping Bangladeshi students secure admission to affordable U.S. universities with expert guidance, scholarship support, and visa assistance." className="text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0" />

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <MagneticButton onClick={scrollToForm}>
                  Book FREE Consultation <ArrowRight className="ml-2 h-5 w-5" />
                </MagneticButton>
                <MagneticButton href="https://wa.me/13028935594" variant="outline">
                  <MessageCircle className="mr-2 h-5 w-5" /> Chat on WhatsApp
                </MagneticButton>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start">
                {["Affordable Universities", "Scholarship Guidance", "Admission Support", "Visa Assistance", "CPT & OPT"].map((item, i) => (
                  <motion.div key={item} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.1 }} className="flex items-center gap-1.5 text-sm text-white/70">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9 + i * 0.1, type: "spring", stiffness: 400 }}>
                      <CheckCircle2 className="h-4 w-4 text-green-400" />
                    </motion.div>
                    {item}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Desktop Form */}
            <motion.div initial={{ opacity: 0, x: 60, rotateY: -10 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }} className="hidden lg:block">
              <div id="consultation-form" className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 premium-shadow-lg max-w-md ml-auto border border-white/20">
                <motion.div className="text-center mb-6" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-gold/10 mb-3">
                    <Zap className="h-6 w-6 text-gold" />
                  </div>
                  <h2 className="text-2xl font-bold text-navy mb-1">Get Your Free Consultation</h2>
                  <p className="text-sm text-slate-500">No fees, no obligation. Just honest guidance.</p>
                </motion.div>
                <ConsultationForm />
              </div>
            </motion.div>
          </div>

          {/* Trust Badges Marquee */}
          <ParallaxSection offset={20} className="mt-16">
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
              {[
                { icon: Users, label: "10,000+ Students Guided" },
                { icon: Shield, label: "Trusted Education Consultants" },
                { icon: Clock, label: "Fast Response Time" },
                { icon: CheckCircle2, label: "High Visa Success Support" },
              ].map(({ icon: Icon, label }, i) => (
                <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.15 }} className="flex items-center gap-3 text-white/60">
                  <motion.div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center" whileHover={{ rotate: 10, scale: 1.1 }}>
                    <Icon className="h-5 w-5 text-gold" />
                  </motion.div>
                  <span className="text-sm font-medium text-white/80">{label}</span>
                </motion.div>
              ))}
            </div>
          </ParallaxSection>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 50C240 90 480 10 720 50C960 90 1200 10 1440 50V100H0V50Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ═════════════ PARTNER LOGOS MARQUEE ═════════════ */}
      <section className="py-8 bg-white border-b border-slate-100 overflow-hidden">
        <Marquee speed={25}>
          {["Harvard", "Arizona State", "Purdue", "George Mason", "University of Texas", "Central Missouri", "Florida International", "100+ More"].map((u) => (
            <div key={u} className="flex items-center gap-2 px-8 text-slate-300 font-bold text-lg whitespace-nowrap">
              <Building2 className="h-5 w-5" /> {u}
            </div>
          ))}
        </Marquee>
      </section>

      {/* ═════════════ EMOTIONAL STORY ═════════════ */}
      <section className="py-20 sm:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ParallaxSection offset={30}>
              <div className="relative">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="rounded-3xl overflow-hidden premium-shadow-lg">
                  <Image src="/images/sections/emotional-story.png" alt="Student receiving acceptance letter" width={640} height={400} className="w-full h-auto object-cover" priority />
                </motion.div>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-4 sm:-bottom-6 -right-3 sm:-right-6 bg-white rounded-2xl p-3 sm:p-4 premium-shadow-lg border border-slate-100">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-green-100 flex items-center justify-center">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                        <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
                      </motion.div>
                    </div>
                    <div>
                      <p className="font-bold text-navy text-xs sm:text-sm">Visa Approved!</p>
                      <p className="text-[10px] sm:text-xs text-slate-400">F1 Visa - Fall 2025</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </ParallaxSection>

            <SectionReveal delay={0.2} direction="right">
              <span className="text-royal font-semibold text-sm uppercase tracking-wider">Your Journey</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-6 leading-tight">
                Every Great Journey Begins With One <span className="text-royal">Decision</span>
              </h2>
              <div className="space-y-5 text-slate-600 leading-relaxed">
                <TextReveal text="It starts with a dream — a vision of walking across a university campus in America, diploma in hand, ready to build the future you've always imagined. For thousands of Bangladeshi students, that dream felt out of reach. But with the right guidance, it became their reality." />
                <TextReveal text="At Universal Consulting Services Group, we've witnessed this transformation thousands of times. Founded by Joy Chowdhury — a multilingual U.S. Army veteran who understands both cultures deeply — UCSG exists because we believe every deserving student deserves access to world-class education." />
                <TextReveal text="From your very first consultation to the moment you land in the United States, our dedicated team walks beside you. We handle the complexity so you can focus on what matters — preparing for the incredible journey ahead." />
              </div>
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 }} className="mt-8">
                <MagneticButton onClick={scrollToForm} className="bg-royal! text-white! hover:bg-royal/90! royal-glow!">
                  Start Your Journey <ArrowRight className="ml-2 h-4 w-4" />
                </MagneticButton>
              </motion.div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ═════════════ WHY CHOOSE US ═════════════ */}
      <section id="services" className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionReveal className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">Everything You Need to Study in the USA</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">UCSG provides comprehensive, end-to-end support for your entire US education journey.</p>
          </SectionReveal>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.08}>
            {services.map((s) => (
              <TiltCard key={s.title}>
                <motion.div variants={staggerChild} className="bg-white rounded-2xl p-6 premium-shadow border border-slate-100 h-full group hover:border-royal/20 transition-all duration-300 cursor-pointer">
                  <motion.div className="h-12 w-12 rounded-xl bg-blue-50 group-hover:bg-royal flex items-center justify-center mb-4 transition-colors duration-300">
                    <s.icon className="h-6 w-6 text-royal group-hover:text-white transition-colors duration-300" />
                  </motion.div>
                  <h3 className="font-bold text-navy mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              </TiltCard>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═════════════ TIMELINE ═════════════ */}
      <section className="py-20 sm:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionReveal className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">Your Path to Success</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">The Student Journey</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">From your first dream to launching your career in America.</p>
          </SectionReveal>

          <div className="relative">
            {/* Animated connecting line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2">
              <motion.div
                className="h-full bg-gradient-to-r from-royal via-gold to-royal"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
              />
            </div>

            <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6 lg:gap-2" staggerDelay={0.12}>
              {timelineSteps.map((step, i) => (
                <motion.div key={step.step} variants={staggerChild} className="flex flex-col items-center text-center group">
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative z-10 h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-white border-2 border-royal/20 group-hover:border-gold group-hover:bg-gold flex items-center justify-center mb-2 sm:mb-3 transition-all duration-300 premium-shadow"
                  >
                    <step.icon className="h-6 w-6 text-royal group-hover:text-navy transition-colors duration-300" />
                    <motion.span
                      className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-royal text-white text-[10px] font-bold flex items-center justify-center"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 400 }}
                    >
                      {i + 1}
                    </motion.span>
                  </motion.div>
                  <h3 className="font-bold text-navy text-[11px] sm:text-sm mb-0.5 sm:mb-1">{step.step}</h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed hidden sm:block">{step.desc}</p>
                </motion.div>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ═════════════ UNIVERSITY SHOWCASE ═════════════ */}
      <section id="universities" className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionReveal className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">Partner Universities</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">Top Universities Awaiting You</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">UCSG partners with 100+ accredited US universities across America.</p>
          </SectionReveal>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" staggerDelay={0.1}>
            {universities.map((uni) => (
              <UniversityCard key={uni.name} {...uni} />
            ))}
            <motion.div variants={staggerChild} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="relative rounded-2xl overflow-hidden premium-shadow-lg cursor-pointer">
              <div className="aspect-[4/3] bg-gradient-to-br from-navy to-royal relative overflow-hidden flex items-center justify-center">
                <FloatingParticles />
                <div className="relative z-10 text-center p-4">
                  <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                    <Building2 className="h-12 w-12 text-white/50 mx-auto mb-2" />
                  </motion.div>
                  <p className="font-bold text-white text-lg">100+ More</p>
                  <p className="text-white/60 text-sm">Universities Across the USA</p>
                </div>
              </div>
            </motion.div>
          </StaggerContainer>
        </div>
      </section>

      {/* ═════════════ SCHOLARSHIP ═════════════ */}
      <section id="scholarships" className="py-20 sm:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionReveal className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">Financial Aid</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">Scholarships That Make It Possible</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Don't let finances hold you back. Explore the many scholarship opportunities available.</p>
          </SectionReveal>

          <StaggerContainer className="grid sm:grid-cols-2 gap-6" staggerDelay={0.12}>
            {scholarships.map((s) => (
              <motion.div
                key={s.title}
                variants={staggerChild}
                whileHover={{ scale: 1.03, rotateY: 3 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative rounded-2xl overflow-hidden premium-shadow-lg cursor-pointer group"
              >
                <div className={`bg-gradient-to-br ${s.color} p-8 text-white h-full relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-20 -right-20 w-60 h-60 rounded-full border border-white/10" />
                    <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full border border-white/10" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                          <s.icon className="h-6 w-6" />
                        </motion.div>
                        <h3 className="text-xl font-bold">{s.title}</h3>
                      </div>
                      <motion.span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-bold" whileHover={{ scale: 1.1 }} animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                        {s.amount}
                      </motion.span>
                    </div>
                    <p className="text-white/85 leading-relaxed text-sm">{s.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═════════════ CPT & OPT ═════════════ */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-navy to-navy-light relative overflow-hidden">
        <FloatingParticles />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <SectionReveal className="text-center mb-16">
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">Work & Study</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">CPT &amp; OPT: Work While You Study</h2>
            <p className="text-white/60 max-w-2xl mx-auto">One of the biggest advantages of studying in the USA is the ability to gain real-world work experience.</p>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-8">
            <SectionReveal>
              <TiltCard>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full group hover:bg-white/10 transition-colors duration-500">
                  <div className="h-14 w-14 rounded-2xl bg-royal/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Briefcase className="h-7 w-7 text-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">CPT — Curricular Practical Training</h3>
                  <ul className="space-y-3 text-white/70 text-sm">
                    {["Work during your studies in positions related to your major", "Available after completing one academic year", "Part-time (20 hrs/week) or full-time during breaks", "Gain real US work experience while earning your degree", "Many partner universities offer CPT from first semester"].map((item, i) => (
                      <motion.li key={item} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-2">
                        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.2, type: "spring" }}>
                          <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                        </motion.div>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </SectionReveal>

            <SectionReveal delay={0.15}>
              <TiltCard>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full group hover:bg-white/10 transition-colors duration-500">
                  <div className="h-14 w-14 rounded-2xl bg-gold/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="h-7 w-7 text-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">OPT — Optional Practical Training</h3>
                  <ul className="space-y-3 text-white/70 text-sm">
                    {["Work up to 12 months after completing your degree", "STEM graduates eligible for 24-month extension (36 total)", "Work authorization for any employer in your field", "Valuable pathway to H-1B visa and permanent residency", "Build professional network and US resume for career"].map((item, i) => (
                      <motion.li key={item} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.1 }} className="flex items-start gap-2">
                        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.3, type: "spring" }}>
                          <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                        </motion.div>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ═════════════ NUMBERS ═════════════ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-royal to-navy rounded-3xl p-8 sm:p-12 lg:p-16 premium-shadow-lg relative overflow-hidden"
          >
            <FloatingParticles />
            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
              {[
                { value: 10000, suffix: "+", label: "Students Guided", icon: Users },
                { value: 95, suffix: "%", label: "Application Success", icon: CheckCircle2 },
                { value: 100, suffix: "+", label: "Partner Universities", icon: Building2 },
                { value: 15, suffix: "+", label: "Years Experience", icon: Award },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center cursor-default"
                >
                  <motion.div
                    className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white/10 mb-4"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                  >
                    <stat.icon className="h-6 w-6 text-gold" />
                  </motion.div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-1 sm:mb-2">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-white/60 text-sm font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═════════════ TESTIMONIALS ═════════════ */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionReveal className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">Success Stories</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">What Our Students Say</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Real stories from real students who trusted UCSG with their American dream.</p>
          </SectionReveal>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {testimonials.map((t) => <TestimonialCard key={t.name} {...t} />)}
          </StaggerContainer>
        </div>
      </section>

      {/* ═════════════ CELEBRATION IMAGE BREAK ═════════════ */}
      <section className="relative h-48 sm:h-64 md:h-80 lg:h-96 overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }}>
          <Image src="/images/sections/celebration.png" alt="Students celebrating graduation" fill className="object-cover" sizes="100vw" />
        </motion.div>
        <div className="absolute inset-0 bg-navy/60 backdrop-blur-[2px]" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <SectionReveal>
            <motion.h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 px-2">Your Success Story Starts Here</motion.h2>
            <motion.p className="text-white/80 text-sm sm:text-lg max-w-2xl mx-auto mb-6 sm:mb-8 px-4">Join thousands of Bangladeshi students who are already living their American dream.</motion.p>
            <MagneticButton onClick={scrollToForm} className="bg-gold! text-navy! hover:bg-yellow-400! gold-glow!">
              Book Your Free Spot <ArrowRight className="ml-2 h-5 w-5" />
            </MagneticButton>
          </SectionReveal>
        </div>
      </section>

      {/* ═════════════ FAQ ═════════════ */}
      <section id="faq" className="py-20 sm:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionReveal className="text-center mb-16">
            <span className="text-royal font-semibold text-sm uppercase tracking-wider">Got Questions?</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-500">Everything you need to know about studying in the USA with UCSG.</p>
          </SectionReveal>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                <FAQItem question={faq.q} answer={faq.a} isOpen={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════ FINAL CTA ═════════════ */}
      <section className="py-20 sm:py-28 hero-gradient relative overflow-hidden">
        <FloatingParticles />
        <div className="absolute inset-0"><div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[120px]" /></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <SectionReveal>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Ready To Start Your <span className="text-gold">American Journey?</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">Book your FREE consultation today. No fees, no obligation — just honest guidance from experts who care about your future.</p>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <MagneticButton onClick={scrollToForm}>Book FREE Consultation <ArrowRight className="ml-2 h-5 w-5" /></MagneticButton>
              <MagneticButton href="https://wa.me/13028935594" variant="outline"><MessageCircle className="mr-2 h-5 w-5" /> Chat on WhatsApp</MagneticButton>
            </div>
          </SectionReveal>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white/50 text-sm">
            <div className="flex items-center gap-2"><Shield className="h-4 w-4" /> 100% Free</div>
            <div className="flex items-center gap-2"><Clock className="h-4 w-4" /> Response Within 2 Hours</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> No Obligation</div>
          </motion.div>
        </div>
      </section>

      {/* ═════════════ FOOTER ═════════════ */}
      <footer className="bg-navy text-white pt-14 sm:pt-16 pb-24 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <Image src="/images/logo.png" alt="UCSG Logo" width={32} height={32} className="rounded-lg" />
                <div className="flex flex-col leading-tight">
                  <span className="font-bold text-base text-white">UCSG</span>
                  <span className="text-[10px] text-white/50 -mt-0.5">Universal Consulting Services Group</span>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-4">Universal Consulting Services Group — Your trusted partner for studying in the United States. Founded by a U.S. Army veteran.</p>
              <div className="flex gap-3">
                {[
                  { icon: (
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                  ), href: "https://www.facebook.com/universalconsultingservices", label: "Facebook" },
                  { icon: <MessageCircle className="h-5 w-5" />, href: "https://wa.me/13028935594", label: "WhatsApp" },
                ].map(({ icon, href, label }) => (
                  <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1, y: -2 }} className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-royal transition-colors" aria-label={label}>{icon}</motion.a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Quick Links</h3>
              <ul className="space-y-2.5">
                {["About Us", "Services", "Universities", "Scholarships", "FAQ", "Contact"].map((link) => (
                  <li key={link}><a href={`#${link.toLowerCase().replace(" ", "-")}`} className="text-white/50 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Services</h3>
              <ul className="space-y-2.5">
                {["University Admission", "Visa Processing", "Scholarship Guidance", "CPT/OPT Support", "Career Counseling", "Travel Assistance"].map((link) => (
                  <li key={link}><a href="#services" className="text-white/50 hover:text-white text-sm transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Contact Us</h3>
              <ul className="space-y-3">
                {[
                  { icon: <MapPin className="h-4 w-4" />, text: "Delaware, USA" },
                  { icon: <Phone className="h-4 w-4" />, text: "+1 (302) 893-5594", href: "tel:+13028935594" },
                  { icon: <MessageCircle className="h-4 w-4" />, text: "WhatsApp", href: "https://wa.me/13028935594" },
                  { icon: <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, text: "info@universalconsultingservices.com", href: "mailto:info@universalconsultingservices.com" },
                ].map(({ icon, text, href }) => (
                  <li key={text} className="flex items-start gap-3 text-white/50 text-sm">
                    <span className="text-gold mt-0.5 shrink-0">{icon}</span>
                    {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="hover:text-white transition-colors">{text}</a> : text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">&copy; {new Date().getFullYear()} Universal Consulting Services Group. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ═══ CONVERSION ELEMENTS ═══ */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-white/90 backdrop-blur-lg border-t border-slate-200">
        <div className="flex gap-2">
          <a href="https://wa.me/13028935594" target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button className="w-full h-12 rounded-xl border border-green-200 bg-green-50 text-green-700 hover:bg-green-100 font-semibold"><MessageCircle className="mr-2 h-4 w-4" /> WhatsApp</Button>
          </a>
          <Button onClick={() => setMobileFormOpen(true)} className="flex-[2] h-12 rounded-xl bg-gold text-navy font-bold hover:bg-yellow-500 gold-glow">Book FREE Consultation</Button>
        </div>
      </div>

      <Sheet open={mobileFormOpen} onOpenChange={setMobileFormOpen}>
        <SheetContent side="bottom" className="rounded-t-3xl max-h-[90vh] overflow-y-auto">
          <SheetHeader className="text-center mb-4">
            <SheetTitle className="text-xl font-bold text-navy">Get Your Free Consultation</SheetTitle>
            <SheetDescription>Fill in your details and we'll contact you within 2 hours.</SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-8"><ConsultationForm /></div>
        </SheetContent>
      </Sheet>

      <AnimatePresence>
        {showStickyCta && (
          <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} className="fixed bottom-6 right-6 z-40 hidden lg:flex items-center gap-3">
            <div className="glass rounded-2xl px-5 py-3 premium-shadow">
              <p className="text-sm font-medium text-navy mr-4">Ready to study in USA?</p>
              <div className="flex gap-2">
                <a href="tel:+13028935594" className="h-10 w-10 rounded-xl bg-royal/10 flex items-center justify-center hover:bg-royal hover:text-white transition-colors text-royal" aria-label="Call us"><Phone className="h-4 w-4" /></a>
                <Button onClick={scrollToForm} className="bg-gold text-navy font-bold rounded-xl px-5 hover:bg-yellow-500 gold-glow">Book FREE Consultation</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/13028935594"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 lg:bottom-8 right-4 lg:right-6 z-40 h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-lg"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>

      <LiveNotification />

      <AnimatePresence>
        {showExitPopup && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowExitPopup(false)} />
            <motion.div initial={{ scale: 0.8, opacity: 0, rotateX: 15 }} animate={{ scale: 1, opacity: 1, rotateX: 0 }} exit={{ scale: 0.8, opacity: 0, rotateX: -15 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} className="relative bg-white rounded-3xl max-w-md w-full p-8 premium-shadow-lg text-center">
              <button onClick={() => setShowExitPopup(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600" aria-label="Close popup"><X className="h-5 w-5" /></button>
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity }} className="h-16 w-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-gold" />
              </motion.div>
              <h3 className="text-2xl font-bold text-navy mb-2">Wait! Don&apos;t Leave Without Your Free Guide</h3>
              <p className="text-slate-500 mb-6 text-sm leading-relaxed">Get a free consultation and discover how you can study at an affordable US university with scholarship support.</p>
              <Button onClick={() => { setShowExitPopup(false); scrollToForm(); }} className="w-full bg-gold text-navy font-bold h-12 rounded-xl hover:bg-yellow-500 gold-glow mb-3">Get My Free Consultation</Button>
              <button onClick={() => setShowExitPopup(false)} className="text-sm text-slate-400 hover:text-slate-600 transition-colors">No thanks, I&apos;ll figure it out alone</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    }
    </>
  );
}