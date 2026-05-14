import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  AtSign,
  BarChart3,
  Box,
  Check,
  Code2,
  Cpu,
  Globe,
  Layers,
  LineChart,
  Lock,
  Menu,
  MessageSquare,
  Radar,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";

const glassPanel =
  "rounded-2xl border border-white/[0.09] bg-white/[0.035] shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset,0_28px_90px_-28px_rgba(0,0,0,0.88)] backdrop-blur-2xl";

const navGlass =
  "rounded-full border border-white/[0.11] bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl";

const springSoft = { type: "spring", stiffness: 320, damping: 28 };

const navLinks = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Platform", href: "#platform" },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[100]"
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 transition-all duration-500 ${
          scrolled ? "h-28 bg-gradient-to-b from-[#030306]/95 to-transparent" : "h-24 bg-gradient-to-b from-[#030306]/88 to-transparent"
        }`}
      />
      <nav
        className={`relative z-[1] mx-auto mt-3 flex max-w-[1280px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all duration-500 ease-out sm:mt-4 sm:gap-4 sm:rounded-full sm:px-4 sm:py-2.5 md:px-5 ${
          scrolled
            ? "border-white/[0.14] bg-[#06060f]/82 shadow-[0_20px_70px_-24px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.08),0_0_40px_-16px_rgba(99,102,241,0.18)] backdrop-blur-2xl backdrop-saturate-150 sm:shadow-[0_24px_80px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08),0_0_50px_-12px_rgba(34,211,238,0.12)]"
            : "border-white/[0.07] bg-[#070712]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl sm:bg-[#070712]/40"
        }`}
        aria-label="Primary"
      >
        <a
          href="#"
          className="group flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400/60"
        >
          <motion.span
            whileHover={reduceMotion ? undefined : { scale: 1.06 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/50 via-fuchsia-500/35 to-cyan-400/40 ring-1 ring-white/15 shadow-[0_0_36px_-4px_rgba(99,102,241,0.55)] transition-shadow duration-500 group-hover:shadow-[0_0_48px_-2px_rgba(34,211,238,0.45)]"
          >
            <span className="absolute inset-0 rounded-xl bg-gradient-to-t from-white/10 to-transparent opacity-60" />
            <span className="relative font-['Syne'] text-sm font-extrabold tracking-tight text-white">
              F
            </span>
          </motion.span>
          <span className="font-['Syne'] text-lg font-bold tracking-tight text-white sm:text-xl">
            FlowSync
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent">
              AI
            </span>
          </span>
        </a>

        <div
          className={`hidden max-w-[min(100%,40rem)] flex-wrap items-center justify-center gap-0.5 rounded-full px-1 py-1 md:flex xl:max-w-none ${navGlass}`}
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group/nav relative rounded-full px-2.5 py-2.5 text-xs font-medium text-white/60 transition-colors duration-300 hover:text-white sm:px-3.5 sm:text-[0.8125rem]"
            >
              <span className="relative z-10">{l.label}</span>
              <span className="absolute inset-x-2 -bottom-px h-px scale-x-0 bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent transition-transform duration-300 group-hover/nav:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 md:flex md:pl-1">
          <motion.a
            href="#signin"
            whileHover={reduceMotion ? undefined : { y: -1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            className={`min-h-11 rounded-full px-5 py-2.5 text-sm font-semibold text-white/80 transition-colors duration-300 hover:bg-white/[0.08] hover:text-white ${navGlass}`}
          >
            Sign in
          </motion.a>
          <motion.a
            href="#demo"
            whileHover={reduceMotion ? undefined : { y: -1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            className="group relative min-h-11 overflow-hidden rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black shadow-[0_0_44px_-8px_rgba(255,255,255,0.5)] transition-shadow duration-500 hover:shadow-[0_0_56px_-4px_rgba(34,211,238,0.5)]"
          >
            <span className="relative z-10">Get started</span>
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-400/25 via-indigo-400/20 to-fuchsia-400/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </motion.a>
        </div>

        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          className={`flex size-11 min-h-11 min-w-11 items-center justify-center rounded-xl text-white md:hidden ${navGlass}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </motion.button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={reduceMotion ? false : { opacity: 1 }}
            exit={reduceMotion ? false : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[90] bg-[#030306]/75 backdrop-blur-2xl md:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={reduceMotion ? false : { y: -16, opacity: 0, filter: "blur(6px)" }}
              animate={reduceMotion ? false : { y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={reduceMotion ? false : { y: -12, opacity: 0, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="absolute left-3 right-3 top-[4.5rem] max-h-[min(78vh,540px)] overflow-y-auto overflow-x-hidden rounded-3xl border border-white/12 bg-[#0a0a14]/95 p-2 shadow-[0_0_100px_-24px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] sm:left-4 sm:right-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-0.5 p-2">
                {navLinks.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                    animate={reduceMotion ? false : { opacity: 1, x: 0 }}
                    transition={{ delay: 0.035 * i, type: "spring", stiffness: 400, damping: 28 }}
                    className="rounded-2xl px-4 py-3.5 text-[0.9375rem] font-medium text-white/88 transition-colors hover:bg-white/[0.07]"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </motion.a>
                ))}
              </div>
              <div className="flex flex-col gap-2 border-t border-white/10 p-4">
                <motion.a
                  href="#signin"
                  whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                  className="min-h-12 rounded-2xl border border-white/12 bg-white/[0.05] py-3.5 text-center text-sm font-semibold text-white/90 transition hover:bg-white/[0.09]"
                  onClick={() => setOpen(false)}
                >
                  Sign in
                </motion.a>
                <motion.a
                  href="#demo"
                  whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                  className="min-h-12 rounded-2xl bg-white py-3.5 text-center text-sm font-semibold text-black shadow-[0_0_40px_-8px_rgba(255,255,255,0.4)] transition hover:shadow-[0_0_48px_-4px_rgba(34,211,238,0.35)]"
                  onClick={() => setOpen(false)}
                >
                  Get started
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 380, damping: 36 },
  },
};

function FeatureMini({ icon: Icon, title, subtitle, delay }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, ...springSoft }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      className={`${glassPanel} ${cardHover} group flex flex-col gap-2 p-4`}
    >
      <div className="flex size-9 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 transition duration-300 group-hover:ring-cyan-400/25">
        <Icon className="size-4 text-cyan-200/90" />
      </div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="text-xs leading-relaxed text-white/45">{subtitle}</p>
    </motion.div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="product"
      className="relative isolate min-h-screen scroll-mt-28 overflow-hidden pt-[5.75rem] pb-24 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[#030306]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, rgba(255,255,255,0.14) 0%, transparent 45%), radial-gradient(90% 60% at 100% 0%, rgba(99,102,241,0.18) 0%, transparent 50%), radial-gradient(80% 50% at 0% 100%, rgba(6,182,212,0.12) 0%, transparent 55%)",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-white/[0.07] via-transparent to-transparent" />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-[520px] w-[520px] rounded-full bg-indigo-600/35 blur-[120px]"
        animate={
          reduceMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }
        }
        transition={
          reduceMotion ? undefined : { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-[480px] w-[480px] rounded-full bg-cyan-500/25 blur-[110px]"
        animate={
          reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }
        }
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[58%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-[100px]"
        animate={reduceMotion ? undefined : { y: [0, 24, 0], opacity: [0.25, 0.4, 0.25] }}
        transition={
          reduceMotion ? undefined : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] opacity-50" />

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col gap-12 px-4 sm:gap-14 sm:px-8 lg:flex-row lg:items-center lg:gap-16 lg:px-10">
        <motion.div
          id="signin"
          tabIndex={-1}
          className="flex-1 scroll-mt-32 outline-none lg:max-w-xl xl:max-w-[34rem]"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item} className="mb-6 inline-flex">
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-white/10 ${glassPanel} px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/70`}
            >
              <Sparkles className="size-3.5 text-cyan-300" aria-hidden />
              New · Agentic orchestration
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-balance font-['Syne'] text-[2.125rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl sm:tracking-[-0.035em] lg:text-[3.35rem] xl:text-[3.65rem]"
          >
            Run your entire stack{" "}
            <span className="animate-gradient-text bg-gradient-to-r from-cyan-200 via-indigo-200 to-fuchsia-200 bg-clip-text text-transparent">
              on autopilot
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-lg text-pretty text-[0.9375rem] leading-[1.65] text-white/52 sm:text-lg sm:leading-relaxed"
          >
            FlowSync AI connects tools, data, and policies into one live control plane.
            Ship workflows in hours — with observability your CFO and security team can
            trust.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-4"
          >
            <motion.a
              href="#demo"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_44px_-8px_rgba(255,255,255,0.55)] transition-shadow duration-500 hover:shadow-[0_0_60px_-6px_rgba(99,102,241,0.55)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start free trial
                <ArrowRight className="size-4 transition duration-300 group-hover:translate-x-0.5" />
              </span>
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-400/30 via-indigo-400/30 to-fuchsia-400/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.a>
            <motion.a
              href="#demo"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white/88 transition duration-300 hover:border-white/20 hover:bg-white/[0.08] ${glassPanel}`}
            >
              Watch demo
            </motion.a>
          </motion.div>

          <motion.div
            id="solutions"
            variants={item}
            className="mt-12 grid scroll-mt-28 grid-cols-3 gap-3 sm:max-w-md"
          >
            {[
              { label: "Uptime SLA", value: "99.99%" },
              { label: "Deploy time", value: "< 10m" },
              { label: "Workflows live", value: "12k+" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={reduceMotion ? undefined : { y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className={`rounded-xl px-3 py-3 text-center shadow-[0_0_0_0_rgba(34,211,238,0)] transition-shadow duration-500 sm:px-4 ${glassPanel} hover:shadow-[0_0_32px_-8px_rgba(34,211,238,0.15)]`}
              >
                <p className="font-['Syne'] text-lg font-bold text-white sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-white/45 sm:text-xs">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <div
          id="demo"
          className="relative flex flex-1 scroll-mt-28 justify-center lg:justify-end"
        >
          <div className="grid w-full max-w-md grid-cols-2 gap-3 sm:max-w-lg sm:gap-4 lg:hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, ...springSoft }}
              className={`col-span-2 ${glassPanel} p-4 sm:p-5`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium uppercase tracking-widest text-white/50">
                  Live throughput
                </p>
                <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                  Healthy
                </span>
              </div>
              <div className="mt-4 flex h-28 items-end gap-1.5 sm:h-32">
                {[40, 65, 48, 82, 58, 90, 72, 95, 68, 88, 76, 100].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-indigo-500/20 to-cyan-300/70"
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{
                      delay: 0.5 + i * 0.04,
                      type: "spring",
                      stiffness: 260,
                      damping: 22,
                    }}
                  />
                ))}
              </div>
            </motion.div>
            <FeatureMini
              icon={ShieldCheck}
              title="Policy engine"
              subtitle="Composable rules"
              delay={0.45}
            />
            <FeatureMini icon={Zap} title="Edge sync" subtitle="Sub-50ms writes" delay={0.52} />
          </div>

          <div className="relative hidden h-[440px] w-full max-w-[540px] lg:block xl:h-[480px] xl:max-w-[580px]">
            <motion.div
              className="absolute left-4 top-6 z-20 w-[220px]"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className={`${glassPanel} p-4`}
                animate={reduceMotion ? false : { y: [0, -10, 0] }}
                transition={
                  reduceMotion ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/40 to-cyan-400/30 ring-1 ring-white/15">
                    <Cpu className="size-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Neural routing</p>
                    <p className="text-xs text-white/45">Auto-scaled · multi-region</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute -right-2 bottom-10 z-20 w-[200px]"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className={`${glassPanel} p-4`}
                animate={reduceMotion ? false : { y: [0, 12, 0] }}
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
                }
              >
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>MRR delta</span>
                  <BarChart3 className="size-3.5 text-cyan-300/80" />
                </div>
                <p className="mt-2 font-['Syne'] text-2xl font-bold text-white">+24.8%</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300"
                    initial={{ width: 0 }}
                    animate={{ width: "72%" }}
                    transition={{ delay: 0.9, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative z-10 mx-auto mt-4 h-full w-[92%] max-h-[400px] xl:max-h-[440px]"
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="h-full overflow-hidden rounded-[28px] border border-white/[0.12] bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-1 shadow-[0_0_120px_-20px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-3xl"
                animate={reduceMotion ? false : { y: [0, -8, 0] }}
                transition={
                  reduceMotion ? undefined : { duration: 9, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <div className="flex h-full flex-col rounded-[24px] border border-white/5 bg-black/40 p-5 sm:p-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div className="flex gap-2">
                      <span className="size-2.5 rounded-full bg-red-400/90" />
                      <span className="size-2.5 rounded-full bg-amber-400/90" />
                      <span className="size-2.5 rounded-full bg-emerald-400/90" />
                    </div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/35">
                      app.flowsync.ai
                    </span>
                  </div>
                  <div className="mt-5 grid flex-1 grid-cols-3 gap-3">
                    <div className="col-span-2 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/15 via-transparent to-cyan-500/10 p-4">
                      <p className="text-xs text-white/45">Pipeline health</p>
                      <p className="mt-1 font-['Syne'] text-2xl font-bold text-white">Operational</p>
                      <div className="mt-4 space-y-2">
                        {[88, 72, 94].map((w, i) => (
                          <div key={i} className="h-2 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400"
                              initial={{ width: 0 }}
                              animate={{ width: `${w}%` }}
                              transition={{
                                delay: 0.7 + i * 0.12,
                                duration: 0.9,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-[10px] uppercase tracking-wider text-white/40">API</p>
                        <p className="mt-1 font-['Syne'] text-lg font-bold text-cyan-200">12ms</p>
                      </div>
                      <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-[10px] uppercase tracking-wider text-white/40">Queues</p>
                        <p className="mt-1 font-['Syne'] text-lg font-bold text-fuchsia-200">0</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                      <p className="text-[10px] text-white/40">Automations</p>
                      <p className="text-sm font-semibold text-white">142 active</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                      <p className="text-[10px] text-white/40">Risk score</p>
                      <p className="text-sm font-semibold text-emerald-300">Low</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_60%,rgba(99,102,241,0.22),transparent_55%)] blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

const brands = [
  { name: "Northwind", tone: "from-sky-400/80 to-cyan-300/60" },
  { name: "Orbital", tone: "from-violet-400/80 to-fuchsia-400/60" },
  { name: "Vertex", tone: "from-emerald-400/75 to-teal-300/55" },
  { name: "Helio", tone: "from-amber-400/80 to-orange-400/55" },
  { name: "Stratum", tone: "from-indigo-400/80 to-blue-400/60" },
  { name: "Cascade", tone: "from-rose-400/75 to-pink-400/55" },
];

const glassCard =
  "rounded-2xl border border-white/[0.09] bg-white/[0.035] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_28px_90px_-40px_rgba(0,0,0,0.92)] backdrop-blur-2xl";

const cardHover =
  "transition-all duration-500 ease-out hover:border-cyan-400/30 hover:bg-white/[0.06] hover:shadow-[0_0_0_1px_rgba(34,211,238,0.12),0_32px_80px_-28px_rgba(99,102,241,0.3)]";

const view = { once: true, margin: "-10% 0px", amount: 0.2 };
const viewTight = { once: true, margin: "-5% 0px", amount: 0.15 };

function AmbientBackdrop() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030306]"
    >
      <div
        className={`absolute inset-0 ${reduceMotion ? "opacity-30" : "animate-mesh-drift opacity-[0.42]"}`}
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 15% 5%, rgba(99,102,241,0.34), transparent 52%), radial-gradient(ellipse 75% 55% at 92% 8%, rgba(6,182,212,0.2), transparent 48%), radial-gradient(ellipse 70% 50% at 48% 92%, rgba(217,70,239,0.14), transparent 55%)",
        }}
      />
      {!reduceMotion ? (
        <>
          <div
            className="absolute -left-[18%] top-[12%] h-[min(72vh,640px)] w-[min(72vh,640px)] rounded-full bg-indigo-600/16 blur-[130px] animate-mesh-drift-slow"
            style={{ animationDelay: "-4s" }}
          />
          <div
            className="absolute -right-[12%] bottom-[0%] h-[min(60vh,520px)] w-[min(60vh,520px)] rounded-full bg-cyan-400/12 blur-[110px] animate-mesh-drift"
            style={{ animationDelay: "-10s" }}
          />
        </>
      ) : null}
      <div
        className="absolute inset-0 opacity-[0.22] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

function SectionHeader({ eyebrow, title, accent, subtitle }) {
  return (
    <div className="mx-auto max-w-2xl px-1 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-white/38 sm:text-xs sm:tracking-[0.35em]">
        {eyebrow}
      </p>
      <h2 className="mt-5 text-balance font-['Syne'] text-[1.65rem] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.125rem]">
        {title}{" "}
        {accent ? (
          <span className="bg-gradient-to-r from-cyan-200 via-indigo-200 to-fuchsia-200 bg-clip-text text-transparent">
            {accent}
          </span>
        ) : null}
      </h2>
      {subtitle ? (
        <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-[1.65] text-white/48 sm:text-base sm:leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

const featureItems = [
  {
    icon: Workflow,
    title: "Visual orchestration",
    desc: "Compose agents, APIs, and human steps with guardrails that compile to production-ready graphs.",
  },
  {
    icon: Lock,
    title: "Zero-trust by default",
    desc: "Policy-as-code, audit trails, and per-tenant isolation keep regulated data on rails.",
  },
  {
    icon: Radar,
    title: "Live observability",
    desc: "Latency, spend, and drift in one timeline so teams resolve before customers notice.",
  },
  {
    icon: LineChart,
    title: "Revenue-aware ML",
    desc: "Signals enrich CRM, billing, and product telemetry so automations target real uplift.",
  },
  {
    icon: Layers,
    title: "Composable integrations",
    desc: "Turnkey connectors with backoff, schema evolution, and replay-safe writes.",
  },
  {
    icon: Box,
    title: "Edge-ready runtime",
    desc: "Run close to users with deterministic versioning and hot swaps that never drop work.",
  },
];

function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="relative scroll-mt-28 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-transparent to-transparent" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            eyebrow="Capabilities"
            title="Everything you need to"
            accent="ship faster"
            subtitle="Purpose-built primitives for operators who refuse to choose between speed and control."
          />
        </motion.div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {featureItems.map((f, i) => (
            <motion.article
              key={f.title}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewTight}
              transition={{
                delay: reduceMotion ? 0 : 0.05 * i,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              whileTap={reduceMotion ? undefined : { scale: 0.995 }}
              className={`group relative overflow-hidden ${glassPanel} ${cardHover} p-6`}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-gradient-to-br from-indigo-500/25 to-cyan-400/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex size-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition group-hover:ring-cyan-400/35">
                <f.icon className="size-5 text-cyan-200/90" aria-hidden />
              </div>
              <h3 className="relative mt-5 font-['Syne'] text-lg font-bold text-white">{f.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-white/50">{f.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BentoGrid() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="platform" className="relative scroll-mt-28 py-24 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(70%,520px)] w-[min(90%,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            eyebrow="Platform"
            title="A cockpit for"
            accent="complex systems"
            subtitle="Bento-style modules that snap together — from ingestion to approvals — without sacrificing craft."
          />
        </motion.div>

        <div className="mt-14 grid auto-rows-[minmax(148px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewTight}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { scale: 1.01 }}
            className={`sm:col-span-2 sm:row-span-2 ${glassPanel} ${cardHover} relative overflow-hidden p-6 lg:p-8`}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/15 via-transparent to-cyan-500/10" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
              Unified graph
            </p>
            <p className="mt-3 max-w-md font-['Syne'] text-2xl font-bold leading-tight text-white sm:text-3xl">
              One live map for dependencies, owners, and blast radius.
            </p>
            <p className="mt-3 max-w-lg text-sm text-white/50">
              Trace every hop across SaaS, data warehouses, and internal services. Pinpoint
              regressions before they become revenue incidents.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-2 sm:max-w-md">
              {["Ingest", "Transform", "Act"].map((step, i) => (
                <div
                  key={step}
                  className="rounded-xl border border-white/10 bg-black/30 px-3 py-3 text-center text-xs font-semibold text-white/70"
                >
                  <span className="mb-1 block text-[10px] text-white/35">0{i + 1}</span>
                  {step}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewTight}
            transition={{ delay: 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`${glassPanel} ${cardHover} flex flex-col justify-between p-5`}
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
                Approvals
              </p>
              <p className="mt-2 font-['Syne'] text-xl font-bold text-white">Human-in-loop</p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/45">
              SLAs, escalations, and evidence packs generated automatically.
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewTight}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`${glassPanel} ${cardHover} flex flex-col justify-between p-5`}
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
                Sandboxes
              </p>
              <p className="mt-2 font-['Syne'] text-xl font-bold text-cyan-200">Branch & replay</p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/45">
              Clone production traffic into isolated lanes for safe experiments.
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewTight}
            transition={{ delay: 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`sm:col-span-2 ${glassPanel} ${cardHover} flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between`}
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
                Cost guardrails
              </p>
              <p className="mt-1 font-['Syne'] text-lg font-bold text-white">Budget-aware routing</p>
              <p className="mt-1 text-sm text-white/45">Throttle expensive models when margins compress.</p>
            </div>
            <div className="flex items-end gap-1 sm:h-16">
              {[35, 55, 42, 70, 50, 88, 62].map((h, i) => (
                <motion.div
                  key={i}
                  className="w-2 rounded-t-sm bg-gradient-to-t from-fuchsia-500/30 to-cyan-300/70 sm:w-2.5"
                  initial={{ height: 8 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.04, type: "spring", stiffness: 280, damping: 22 }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewTight}
            transition={{ delay: 0.14, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`${glassPanel} ${cardHover} p-5`}
          >
            <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
              Compliance
            </p>
            <p className="mt-2 font-['Syne'] text-lg font-bold text-white">Export-ready</p>
            <p className="mt-2 text-xs text-white/45">SOC2, ISO2701, HIPAA mapping packs.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const pricingTiers = [
  {
    name: "Starter",
    price: "$299",
    period: "/mo",
    blurb: "For lean teams validating orchestration.",
    features: ["5k workflow runs", "10 seats", "Email support", "SOC2-ready controls"],
    cta: "Start trial",
    href: "#demo",
    highlight: false,
  },
  {
    name: "Scale",
    price: "$899",
    period: "/mo",
    blurb: "For teams running revenue-critical automations.",
    features: [
      "Unlimited runs",
      "SSO + SCIM",
      "Priority support",
      "Advanced policies",
      "Dedicated success",
    ],
    cta: "Talk to sales",
    href: "#cta",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    blurb: "For global fleets with bespoke compliance.",
    features: ["VPC / on-prem", "24/7 TAM", "Custom SLAs", "Private previews"],
    cta: "Book architecture",
    href: "#cta",
    highlight: false,
  },
];

function PricingTable() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      className="relative scroll-mt-28 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-fuchsia-950/10 to-transparent" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            eyebrow="Pricing"
            title="Transparent plans that"
            accent="scale with you"
            subtitle="Start fast on Starter, graduate to Scale when automation becomes your default interface."
          />
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-md gap-4 sm:max-w-none lg:grid-cols-3 lg:gap-5">
          {pricingTiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewTight}
              transition={{
                delay: reduceMotion ? 0 : 0.08 * i,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduceMotion ? undefined : { y: -7, scale: tier.highlight ? 1.02 : 1.01 }}
              className={`relative flex flex-col overflow-hidden rounded-3xl border p-6 sm:p-8 ${
                tier.highlight
                  ? "border-cyan-400/40 bg-gradient-to-b from-white/[0.11] to-white/[0.035] shadow-[0_0_0_1px_rgba(34,211,238,0.15),0_0_88px_-28px_rgba(34,211,238,0.38)] ring-1 ring-cyan-400/15"
                  : `${glassPanel} ${cardHover}`
              }`}
            >
              {tier.highlight ? (
                <span className="absolute right-5 top-5 rounded-full bg-cyan-400/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200 ring-1 ring-cyan-400/30">
                  Popular
                </span>
              ) : null}
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                {tier.name}
              </p>
              <p className="mt-4 flex items-baseline gap-1 font-['Syne'] text-4xl font-extrabold text-white">
                {tier.price}
                {tier.period ? (
                  <span className="text-base font-semibold text-white/45">{tier.period}</span>
                ) : null}
              </p>
              <p className="mt-2 text-sm text-white/50">{tier.blurb}</p>
              <ul className="mt-8 flex flex-1 flex-col gap-3 text-sm text-white/70">
                {tier.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-cyan-300/90" aria-hidden />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={tier.href}
                className={`mt-8 inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-300 ${
                  tier.highlight
                    ? "bg-white text-black shadow-[0_0_44px_-8px_rgba(255,255,255,0.5)] hover:shadow-[0_0_56px_-4px_rgba(34,211,238,0.5)] active:scale-[0.98]"
                    : `border border-white/15 bg-white/[0.05] text-white hover:bg-white/[0.1] active:scale-[0.98] ${navGlass}`
                }`}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "FlowSync turned our billing exceptions into a same-day loop. We recovered margin we did not know we were leaking.",
    name: "Elena Park",
    role: "VP RevOps, Vertex",
  },
  {
    quote:
      "The policy layer is the first tool our security team did not fight us on. We shipped in a week, not a quarter.",
    name: "Marcus Reid",
    role: "CTO, Orbital",
  },
  {
    quote:
      "Feels like a product from 2028. Our SREs finally have a narrative for every automated decision.",
    name: "Priya Nair",
    role: "Head of Platform, Northwind",
  },
];

function Testimonials() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="relative scroll-mt-28 py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-indigo-950/25 to-transparent" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            eyebrow="Testimonials"
            title="Loved by teams who ship"
            accent="with conviction"
            subtitle="Operators, engineers, and execs align when the interface matches the ambition."
          />
        </motion.div>

        <div className="mt-16 grid gap-4 md:grid-cols-3 md:gap-5">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewTight}
              transition={{
                delay: reduceMotion ? 0 : 0.07 * i,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              whileTap={reduceMotion ? undefined : { scale: 0.995 }}
              className={`${glassPanel} ${cardHover} relative overflow-hidden p-6`}
            >
              <MessageSquare
                className="absolute -right-2 -top-2 size-16 text-white/[0.04]"
                aria-hidden
              />
              <blockquote className="relative text-sm leading-relaxed text-white/75">
                “{t.quote}”
              </blockquote>
              <figcaption className="relative mt-6 border-t border-white/10 pt-5">
                <p className="font-['Syne'] text-base font-bold text-white">{t.name}</p>
                <p className="mt-1 text-xs text-white/45">{t.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="cta" className="relative scroll-mt-28 pb-28 sm:pb-32 lg:pb-36">
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`relative overflow-hidden ${glassPanel} px-6 py-11 sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-12`}
        >
          <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-fuchsia-600/15 blur-[100px]" />
          <div className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-gradient-to-br from-indigo-500/35 to-cyan-400/25 blur-[110px]" />
          <div className="relative max-w-xl text-center lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-white/42 sm:text-xs">
              Ready when you are
            </p>
            <h2 className="mt-4 text-balance font-['Syne'] text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl">
              Deploy your first{" "}
              <span className="animate-gradient-text bg-gradient-to-r from-cyan-200 via-indigo-200 to-fuchsia-200 bg-clip-text text-transparent">
                autonomous workflow
              </span>{" "}
              this week.
            </h2>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-white/48 sm:text-base">
              White-glove onboarding, migration playbooks, and a solution architect on every
              Scale &amp; Enterprise deal.
            </p>
          </div>
          <div className="relative mt-10 flex w-full flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:justify-center lg:mt-0 lg:w-auto lg:flex-col lg:items-end">
            <motion.a
              href="#demo"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black shadow-[0_0_48px_-8px_rgba(255,255,255,0.5)] transition-shadow duration-500 hover:shadow-[0_0_60px_-4px_rgba(34,211,238,0.45)]"
            >
              Start free trial
              <ArrowRight className="size-4" aria-hidden />
            </motion.a>
            <motion.a
              href="#customers"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className={`inline-flex min-h-12 items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold text-white/90 transition-colors duration-300 hover:bg-white/[0.08] ${navGlass}`}
            >
              View customer stories
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    {
      title: "Product",
      links: [
        { label: "Overview", href: "#product" },
        { label: "Features", href: "#features" },
        { label: "Platform", href: "#platform" },
        { label: "Pricing", href: "#pricing" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Customers", href: "#customers" },
        { label: "Stories", href: "#testimonials" },
        { label: "Careers", href: "#cta" },
        { label: "Press", href: "#cta" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Docs", href: "#features" },
        { label: "API", href: "#platform" },
        { label: "Status", href: "#platform" },
        { label: "Security", href: "#features" },
      ],
    },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#04040c]/90 pb-12 pt-16 backdrop-blur-2xl sm:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <a href="#" className="inline-flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/50 via-fuchsia-500/35 to-cyan-400/40 ring-1 ring-white/15">
                <span className="font-['Syne'] text-sm font-extrabold text-white">F</span>
              </span>
              <span className="font-['Syne'] text-lg font-bold text-white">
                FlowSync<span className="text-cyan-300">AI</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/45">
              The control plane for autonomous operations — glossy, fast, and unapologetically
              serious about uptime.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Code2, label: "Developers" },
                { Icon: Globe, label: "Website" },
                { Icon: AtSign, label: "Contact" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className={`flex size-10 items-center justify-center rounded-xl text-white/60 transition hover:text-white ${navGlass}`}
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3 lg:max-w-xl">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                  {c.title}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-white/55">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="transition hover:text-white hover:underline hover:decoration-cyan-400/60 hover:underline-offset-4"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.06] pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} FlowSync AI. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="transition hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition hover:text-white">
              Terms
            </a>
            <a href="#" className="transition hover:text-white">
              DPA
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function TrustedBy() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="customers"
      className="relative isolate scroll-mt-28 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,720px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-white/40 sm:text-xs">
            Trusted by teams shipping at scale
          </p>
          <h2 className="mt-4 font-['Syne'] text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2rem]">
            Built for{" "}
            <span className="bg-gradient-to-r from-white via-white to-white/50 bg-clip-text text-transparent">
              mission-critical
            </span>{" "}
            operations
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/50 sm:text-base">
            From growth-stage to enterprise — teams pick FlowSync when reliability and
            velocity both have to win.
          </p>
        </motion.div>

        <div className="mt-12 sm:mt-14">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {brands.map((b, i) => (
              <motion.div
                key={b.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  delay: reduceMotion ? 0 : 0.05 * i,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative overflow-hidden ${glassCard} ${cardHover} px-4 py-6 sm:py-7`}
              >
                <motion.div
                  aria-hidden
                  className={`absolute -right-6 -top-6 size-24 rounded-full bg-gradient-to-br ${b.tone} opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-35`}
                  animate={
                    reduceMotion
                      ? undefined
                      : { scale: [1, 1.08, 1], opacity: [0.15, 0.28, 0.15] }
                  }
                  transition={
                    reduceMotion
                      ? undefined
                      : { duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut" }
                  }
                />
                <p className="relative text-center font-['Syne'] text-sm font-bold tracking-tight text-white/90 sm:text-base">
                  {b.name}
                </p>
                <p className="relative mt-1 text-center text-[10px] uppercase tracking-widest text-white/35">
                  Enterprise
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-10 hidden overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] py-4 sm:block lg:mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex gap-12 px-6"
            animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
            transition={
              reduceMotion ? undefined : { duration: 28, repeat: Infinity, ease: "linear" }
            }
          >
            {[...brands, ...brands].map((b, i) => (
              <span
                key={`${b.name}-${i}`}
                className="shrink-0 text-sm font-semibold uppercase tracking-[0.2em] text-white/25"
              >
                {b.name}
                <span className="mx-10 text-white/10">·</span>
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="relative isolate min-h-screen overflow-x-hidden bg-transparent text-white">
      <AmbientBackdrop />
      <div className="relative z-[1]">
        <Navbar />
        <Hero />
        <TrustedBy />
        <Features />
        <BentoGrid />
        <PricingTable />
        <Testimonials />
        <CtaBand />
        <Footer />
      </div>
    </main>
  );
}
