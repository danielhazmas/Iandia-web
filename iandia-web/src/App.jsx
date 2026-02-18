import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Brain, Database, Sparkles, ArrowRight, ChevronRight, Zap, BarChart3, Bot, Menu, X, Globe } from "lucide-react";

/* ──────────────────────────────────────────────
   IMAGES — tus fotos en /public/images/
   ────────────────────────────────────────────── */
const IMAGES = {
  hero:     "/images/hero-bg.jpg",
  services: "/images/services-bg.jpg",
  work:     "/images/work-bg.jpg",
  process:  "/images/process-bg.jpg",
  cta:      "/images/cta-bg.jpg",
  footer:   "/images/footer-bg.jpg",
  logo:     "/images/iandia-logo.png",
};

/* ──────────────────────────────────────────────
   STAGGER VARIANTS — animaciones escalonadas
   ────────────────────────────────────────────── */
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const staggerItem = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const staggerItemLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const staggerItemRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const staggerItemScale = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

/* ──────────────────────────────────────────────
   useStagger — hook para activar al scroll
   ────────────────────────────────────────────── */
const useStagger = (margin = "-80px") => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin });
  return { ref, animate: isInView ? "visible" : "hidden" };
};

/* ──────────────────────────────────────────────
   LOGO
   ────────────────────────────────────────────── */
const Logo = ({ className = "", showText = true, size = "default" }) => {
  const h = size === "small" ? "h-8" : size === "large" ? "h-16" : "h-10";
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className={`flex items-center gap-2.5 cursor-pointer ${className}`}>
      <img src={IMAGES.logo} alt="IANDIA" className={`${h} w-auto`} />
      {showText && (
        <span className="font-bold tracking-[0.18em] bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent"
          style={{ fontSize: size === "small" ? "1.05rem" : size === "large" ? "2rem" : "1.35rem" }}>
          IANDIA
        </span>
      )}
    </motion.div>
  );
};

/* ──────────────────────────────────────────────
   FROSTED BACKGROUND
   ────────────────────────────────────────────── */
const FrostedBg = ({ src, opacity = 0.25, children, className = "", overlayClass = "" }) => (
  <div className={`relative overflow-hidden ${className}`}>
    <div className="absolute inset-0">
      <img src={src} alt="" className="w-full h-full object-cover" style={{ opacity, filter: "blur(4px)" }} />
    </div>
    <div className={`absolute inset-0 ${overlayClass || "bg-white/70 backdrop-blur-2xl"}`} />
    <div className="relative z-10">{children}</div>
  </div>
);

/* ──────────────────────────────────────────────
   SHIMMER BUTTON — hover glow + shimmer + lift
   ────────────────────────────────────────────── */
const ShimmerButton = ({ children, className = "", variant = "primary", ...props }) => {
  const base = variant === "primary"
    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/25"
    : "bg-white/60 backdrop-blur-xl border border-white/40 text-gray-700";
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -3, boxShadow: variant === "primary" ? "0 20px 40px rgba(37,99,235,0.35)" : "0 15px 35px rgba(0,0,0,0.08)" }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`relative overflow-hidden rounded-2xl px-7 py-3.5 font-semibold text-sm tracking-wide transition-colors duration-300 ${base} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "primary" && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
          animate={{ x: ["-200%", "200%"] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
        />
      )}
    </motion.button>
  );
};

/* ──────────────────────────────────────────────
   GLASS CARD — hover: scale + glow + lift + tilt
   ────────────────────────────────────────────── */
const GlassCard = ({ children, className = "", hoverGlow = true }) => (
  <motion.div
    whileHover={hoverGlow ? {
      scale: 1.03,
      y: -8,
      rotateX: 2,
      rotateY: -1,
      boxShadow: "0 0 60px rgba(59,130,246,0.12), 0 30px 60px rgba(0,0,0,0.08)",
    } : {}}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className={`bg-white/60 backdrop-blur-2xl border border-white/50 shadow-xl rounded-3xl transition-colors duration-300 hover:border-blue-300/50 ${className}`}
    style={{ transformStyle: "preserve-3d" }}
  >
    {children}
  </motion.div>
);

/* ──────────────────────────────────────────────
   FLOATING SHAPES
   ────────────────────────────────────────────── */
const FloatingShapes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
    <motion.div className="absolute top-[12%] right-[10%] w-36 h-36 rounded-full border-[5px] border-blue-200/25"
      animate={{ rotate: 360, y: [0, -15, 0] }}
      transition={{ rotate: { duration: 35, repeat: Infinity, ease: "linear" }, y: { duration: 7, repeat: Infinity, ease: "easeInOut" } }} />
    <motion.div className="absolute top-[28%] left-[7%] w-20 h-20 bg-blue-100/30 backdrop-blur-sm rounded-2xl"
      animate={{ rotate: [45, 135, 45], y: [0, -25, 0] }}
      transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />
    <motion.div className="absolute bottom-[18%] right-[18%] w-28 h-28 rounded-full bg-gradient-to-br from-blue-100/40 to-sky-100/15"
      style={{ filter: "blur(3px)" }}
      animate={{ y: [0, 20, 0], x: [0, -12, 0] }}
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
    <motion.div className="absolute bottom-[35%] left-[55%] w-14 h-14 border-2 border-blue-100/20 rounded-xl"
      animate={{ rotate: -360 }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }} />
    {[...Array(8)].map((_, i) => (
      <motion.div key={i} className="absolute w-1.5 h-1.5 rounded-full bg-blue-300/25"
        style={{ top: `${15 + i * 10}%`, left: `${10 + i * 11}%` }}
        animate={{ opacity: [0.1, 0.45, 0.1], scale: [1, 1.8, 1] }}
        transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }} />
    ))}
  </div>
);

/* ══════════════════════════════════════════════
   NAVBAR
   ══════════════════════════════════════════════ */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  const links = ["Home", "Services", "Work", "About"];
  return (
    <motion.nav initial={{ y: -100, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-3xl">
      <div className={`flex items-center justify-between px-3 py-2.5 rounded-full transition-all duration-500 ${
        scrolled ? "bg-white/70 backdrop-blur-3xl shadow-lg shadow-black/[0.04] border border-white/60" : "bg-white/40 backdrop-blur-2xl border border-white/30"
      }`}>
        <a href="#" className="flex items-center pl-1"><Logo size="small" showText={false} /></a>
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <motion.a key={link} href={`#${link.toLowerCase()}`}
              whileHover={{ scale: 1.08, backgroundColor: "rgba(239,246,255,0.7)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-blue-600 rounded-full transition-colors duration-200">
              {link}
            </motion.a>
          ))}
        </div>
        <div className="hidden md:block">
          <ShimmerButton className="!py-2.5 !px-5 !text-xs !rounded-full">Get Started <ArrowRight className="w-3.5 h-3.5" /></ShimmerButton>
        </div>
        <button className="md:hidden p-2 mr-1" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5 text-gray-600" /> : <Menu className="w-5 h-5 text-gray-600" />}
        </button>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -15, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -15, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="md:hidden mt-2 bg-white/75 backdrop-blur-3xl border border-white/50 rounded-3xl shadow-xl p-4">
            {links.map((link, i) => (
              <motion.a key={link} href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                className="block px-4 py-3 text-sm font-medium text-gray-600 hover:text-blue-600 rounded-2xl hover:bg-blue-50/60 transition-all" onClick={() => setMobileOpen(false)}>
                {link}
              </motion.a>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="pt-2 px-2">
              <ShimmerButton className="!w-full !rounded-2xl !text-xs">Get Started <ArrowRight className="w-3.5 h-3.5" /></ShimmerButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

/* ══════════════════════════════════════════════
   HERO — parallax bg + staggered content
   ══════════════════════════════════════════════ */
const Hero = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, 60]);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <img src={IMAGES.hero} alt="" className="w-full h-full object-cover" style={{ filter: "blur(3px)" }} />
      </motion.div>
      <div className="absolute inset-0 bg-white/75 backdrop-blur-xl" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/95" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent" />
      <FloatingShapes />

      <motion.div style={{ opacity: contentOpacity, y: contentY }} className="relative z-10 max-w-5xl mx-auto text-center px-6 pt-24 pb-16">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 30, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/60 backdrop-blur-2xl border border-white/50 shadow-sm mb-8">
          <motion.div className="w-2 h-2 rounded-full bg-blue-500" animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }} transition={{ duration: 2, repeat: Infinity }} />
          <span className="text-xs font-semibold text-blue-600 tracking-widest uppercase">AI-Powered Innovation</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight text-gray-900 leading-[0.95] mb-6">
          The Future of{" "}
          <motion.span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 bg-clip-text text-transparent inline-block"
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            Intelligence
          </motion.span>
          <motion.span className="text-blue-600 inline-block" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 1.2, type: "spring", stiffness: 500 }}>.</motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10 font-light">
          We design, build, and deploy enterprise-grade AI systems that transform how businesses operate — from generative models to intelligent automation.
        </motion.p>

        {/* Buttons */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <ShimmerButton className="!px-9 !py-4 !text-sm !rounded-2xl">Start a Project <ArrowRight className="w-4 h-4" /></ShimmerButton>
          <ShimmerButton variant="secondary" className="!px-9 !py-4 !text-sm !rounded-2xl">View Our Work <ChevronRight className="w-4 h-4" /></ShimmerButton>
        </motion.div>

        {/* Stats — staggered */}
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}
          className="mt-20 flex justify-center">
          <div className="inline-grid grid-cols-3 gap-8 sm:gap-14 px-10 py-6 rounded-3xl bg-white/50 backdrop-blur-2xl border border-white/40 shadow-lg">
            {[
              { value: "150+", label: "AI Models Deployed" },
              { value: "98%", label: "Client Retention" },
              { value: "3.2B", label: "Data Points Processed" },
            ].map((stat, i) => (
              <motion.div key={i} variants={staggerItemScale}
                whileHover={{ scale: 1.12, y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="text-center cursor-default">
                <div className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-b from-gray-900 to-gray-600 bg-clip-text text-transparent">{stat.value}</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mt-1.5 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

/* ══════════════════════════════════════════════
   BENTO SERVICES — staggered grid + rich hover
   ══════════════════════════════════════════════ */
const services = [
  { title: "Generative AI", description: "Custom LLMs, image generation, and content creation pipelines tuned for your brand and data.", icon: Sparkles, gradient: "from-blue-500/10 to-cyan-500/5", span: "md:col-span-2 md:row-span-2", large: true },
  { title: "ML Solutions", description: "Predictive analytics, NLP, computer vision — production-ready models at scale.", icon: Brain, gradient: "from-indigo-500/10 to-blue-500/5", span: "md:col-span-1 md:row-span-1" },
  { title: "Data Engineering", description: "Modern data pipelines, lakes, and real-time processing architectures.", icon: Database, gradient: "from-sky-500/10 to-blue-500/5", span: "md:col-span-1 md:row-span-1" },
  { title: "AI Automation", description: "End-to-end intelligent workflows that eliminate repetitive tasks and accelerate operations across your entire org.", icon: Bot, gradient: "from-blue-600/10 to-violet-500/5", span: "md:col-span-2 md:row-span-1" },
];

const BentoServices = () => {
  const { ref, animate } = useStagger();
  return (
    <FrostedBg src={IMAGES.services} opacity={0.18}
      overlayClass="bg-gradient-to-b from-white/80 via-white/70 to-white/85 backdrop-blur-2xl"
      className="py-28 px-6">
      <section id="services" className="max-w-6xl mx-auto">
        {/* Section header staggered */}
        <motion.div ref={ref} initial="hidden" animate={animate} variants={staggerContainer} className="text-center mb-16">
          <motion.span variants={staggerItemScale} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-xl border border-white/50 shadow-sm text-xs font-semibold text-blue-600 tracking-widest uppercase mb-4">What We Do</motion.span>
          <motion.h2 variants={staggerItem} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mt-3">
            Built for the{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">AI era</span>
          </motion.h2>
        </motion.div>

        {/* Bento cards — each reveals on scroll */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[minmax(200px,auto)]">
          {services.map((service, i) => {
            const Icon = service.icon;
            const cardStagger = useStagger("-40px");
            return (
              <motion.div key={i} ref={cardStagger.ref} initial="hidden" animate={cardStagger.animate}
                variants={{ hidden: { opacity: 0, y: 60, scale: 0.92 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] } } }}
                className={service.span}>
                <GlassCard className="h-full p-8 flex flex-col justify-between relative overflow-hidden group cursor-pointer">
                  {/* Hover gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
                  <div className="relative z-10">
                    {/* Icon with hover spin + pulse */}
                    <motion.div whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                      transition={{ type: "spring", stiffness: 300, damping: 12 }}
                      className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-xl border border-blue-100/50 shadow-sm flex items-center justify-center mb-5 group-hover:shadow-lg group-hover:shadow-blue-500/15 transition-shadow duration-300">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </motion.div>
                    <h3 className={`font-bold tracking-tight text-gray-900 mb-3 ${service.large ? "text-2xl sm:text-3xl" : "text-xl"}`}>{service.title}</h3>
                    <p className={`text-gray-400 leading-relaxed font-light ${service.large ? "text-base max-w-sm" : "text-sm"}`}>{service.description}</p>
                  </div>
                  {/* Hover CTA slide-up */}
                  <div className="relative z-10 mt-6">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-3 group-hover:translate-y-0">
                      Learn more <motion.span className="inline-block" whileHover={{ x: 5 }}><ArrowRight className="w-3.5 h-3.5" /></motion.span>
                    </span>
                  </div>
                  {/* Hover glow orb */}
                  <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-blue-400/8 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>
    </FrostedBg>
  );
};

/* ══════════════════════════════════════════════
   CASE STUDIES — staggered cards + rich hover
   ══════════════════════════════════════════════ */
const WorkSection = () => {
  const cases = [
    { client: "FinTech Corp", result: "40% reduction in fraud detection time", tag: "ML / Computer Vision", color: "from-blue-600 to-blue-400" },
    { client: "MedAI Labs", result: "2.3x faster diagnostic accuracy", tag: "Generative AI", color: "from-cyan-500 to-blue-500" },
    { client: "RetailPro", result: "$12M annual revenue uplift", tag: "Data Engineering", color: "from-indigo-500 to-blue-500" },
  ];
  const header = useStagger();

  return (
    <FrostedBg src={IMAGES.work} opacity={0.2}
      overlayClass="bg-gradient-to-b from-white/85 via-white/75 to-white/90 backdrop-blur-2xl"
      className="py-28 px-6">
      <section id="work" className="max-w-6xl mx-auto">
        <motion.div ref={header.ref} initial="hidden" animate={header.animate} variants={staggerContainer} className="text-center mb-16">
          <motion.span variants={staggerItemScale} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-xl border border-white/50 shadow-sm text-xs font-semibold text-blue-600 tracking-widest uppercase mb-4">Case Studies</motion.span>
          <motion.h2 variants={staggerItem} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mt-3">
            Proven{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">results</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cases.map((c, i) => {
            const card = useStagger("-40px");
            return (
              <motion.div key={i} ref={card.ref} initial="hidden" animate={card.animate}
                variants={{ hidden: { opacity: 0, y: 70, rotateX: 8 }, visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.75, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] } } }}>
                <GlassCard className="p-7 group cursor-pointer h-full">
                  {/* Color banner with hover zoom */}
                  <motion.div whileHover={{ scale: 1.04 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`w-full h-44 rounded-2xl bg-gradient-to-br ${c.color} mb-6 flex items-center justify-center relative overflow-hidden`}>
                    <motion.div whileHover={{ rotate: 12, scale: 1.2 }} transition={{ type: "spring", stiffness: 200 }}>
                      <BarChart3 className="w-10 h-10 text-white/70" />
                    </motion.div>
                    <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full border-2 border-white/15" />
                    <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/10 blur-sm" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/20 backdrop-blur-md text-[10px] font-semibold text-white tracking-wide uppercase">{c.tag}</div>
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-blue-700 transition-colors duration-300">{c.client}</h3>
                  <p className="text-gray-400 text-sm mt-1.5 font-light">{c.result}</p>
                  <div className="mt-5">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:gap-3 transition-all duration-300">
                      Read case study <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>
    </FrostedBg>
  );
};

/* ══════════════════════════════════════════════
   PROCESS — stagger + number hover animation
   ══════════════════════════════════════════════ */
const ProcessSection = () => {
  const steps = [
    { num: "01", title: "Discovery", desc: "Deep-dive into your data, goals, and technical landscape." },
    { num: "02", title: "Architecture", desc: "Design intelligent systems for your scale and security needs." },
    { num: "03", title: "Build & Train", desc: "Develop, fine-tune, and test models against real-world scenarios." },
    { num: "04", title: "Deploy & Scale", desc: "Ship production-grade AI with monitoring and optimization." },
  ];
  const header = useStagger();

  return (
    <FrostedBg src={IMAGES.process} opacity={0.15}
      overlayClass="bg-gradient-to-b from-white/85 via-white/75 to-white/85 backdrop-blur-2xl"
      className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div ref={header.ref} initial="hidden" animate={header.animate} variants={staggerContainer} className="text-center mb-16">
          <motion.span variants={staggerItemScale} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-xl border border-white/50 shadow-sm text-xs font-semibold text-blue-600 tracking-widest uppercase mb-4">Our Process</motion.span>
          <motion.h2 variants={staggerItem} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mt-3">
            Concept to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">production</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {steps.map((step, i) => {
            const card = useStagger("-40px");
            const direction = i % 2 === 0 ? staggerItemLeft : staggerItemRight;
            return (
              <motion.div key={i} ref={card.ref} initial="hidden" animate={card.animate}
                variants={{ hidden: direction.hidden, visible: { ...direction.visible, transition: { ...direction.visible.transition, delay: i * 0.1 } } }}>
                <GlassCard className="p-8 group cursor-pointer">
                  {/* Number with hover scale + color shift */}
                  <motion.span whileHover={{ scale: 1.15, x: 5 }} transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="text-5xl font-black bg-gradient-to-b from-blue-200/80 to-blue-100/40 bg-clip-text text-transparent group-hover:from-blue-500 group-hover:to-blue-300 transition-all duration-500 inline-block">
                    {step.num}
                  </motion.span>
                  <h3 className="text-xl font-bold text-gray-900 tracking-tight mt-3 mb-2 group-hover:text-blue-700 transition-colors duration-300">{step.title}</h3>
                  <p className="text-gray-400 text-sm font-light leading-relaxed">{step.desc}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </FrostedBg>
  );
};

/* ══════════════════════════════════════════════
   CTA — reveal from scale + inner elements stagger
   ══════════════════════════════════════════════ */
const AboutCTA = () => {
  const section = useStagger();

  return (
    <FrostedBg src={IMAGES.cta} opacity={0.22}
      overlayClass="bg-gradient-to-br from-white/80 via-white/70 to-blue-50/60 backdrop-blur-2xl"
      className="py-28 px-6">
      <section id="about" className="max-w-4xl mx-auto text-center">
        <motion.div ref={section.ref} initial="hidden" animate={section.animate}
          variants={{ hidden: { opacity: 0, y: 80, scale: 0.9 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } } }}>
          <GlassCard className="p-12 sm:p-16 relative overflow-hidden" hoverGlow={false}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-cyan-50/20 rounded-3xl" />
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-400/8 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-cyan-400/8 rounded-full blur-3xl" />
            <motion.div initial="hidden" animate={section.animate} variants={staggerContainer} className="relative z-10">
              {/* Icon with hover pulse */}
              <motion.div variants={staggerItemScale}
                whileHover={{ rotate: [0, -15, 15, 0], scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center mx-auto mb-8 shadow-xl shadow-blue-500/20 cursor-pointer">
                <Zap className="w-7 h-7 text-white" />
              </motion.div>
              <motion.h2 variants={staggerItem} className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-5">
                Ready to build the{" "}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">future</span>?
              </motion.h2>
              <motion.p variants={staggerItem} className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed mb-10 font-light">
                Partner with a team that lives and breathes AI. From concept to production, we'll transform your most ambitious ideas into intelligent reality.
              </motion.p>
              <motion.div variants={staggerItem} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <ShimmerButton className="!px-10 !py-4 !text-sm !rounded-2xl">Schedule a Call <ArrowRight className="w-4 h-4" /></ShimmerButton>
                <ShimmerButton variant="secondary" className="!px-10 !py-4 !text-sm !rounded-2xl"><Globe className="w-4 h-4" /> hello@iandia.ai</ShimmerButton>
              </motion.div>
            </motion.div>
          </GlassCard>
        </motion.div>
      </section>
    </FrostedBg>
  );
};

/* ══════════════════════════════════════════════
   FOOTER — staggered reveal + hover links
   ══════════════════════════════════════════════ */
const Footer = () => {
  const footer = useStagger("-20px");
  return (
    <FrostedBg src={IMAGES.footer} opacity={0.1}
      overlayClass="bg-white/85 backdrop-blur-2xl"
      className="py-14 px-6 border-t border-gray-100/50">
      <motion.div ref={footer.ref} initial="hidden" animate={footer.animate} variants={staggerContainer}
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.div variants={staggerItemLeft}><Logo size="small" /></motion.div>
        <motion.div variants={staggerItem} className="flex items-center gap-8">
          {["Home", "Services", "Work", "About"].map((link) => (
            <motion.a key={link} href={`#${link.toLowerCase()}`}
              whileHover={{ scale: 1.12, y: -2, color: "#2563eb" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="text-sm text-gray-400 font-medium cursor-pointer">
              {link}
            </motion.a>
          ))}
        </motion.div>
        <motion.p variants={staggerItemRight} className="text-xs text-gray-300 font-medium">© 2026 IANDIA. All rights reserved.</motion.p>
      </motion.div>
    </FrostedBg>
  );
};

/* ══════════════════════════════════════════════
   APP
   ══════════════════════════════════════════════ */
export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased selection:bg-blue-100 selection:text-blue-900"
      style={{ fontFamily: "'SF Pro Display', 'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <Navbar />
      <Hero />
      <BentoServices />
      <WorkSection />
      <ProcessSection />
      <AboutCTA />
      <Footer />
    </div>
  );
}
