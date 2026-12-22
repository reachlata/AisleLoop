import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  BellRing,
  Check,
  CheckCheck,
  ChevronDown,
  FileCheck2,
  MapPin,
  MessageSquare,
  Star,
} from 'lucide-react';
import { BrandLogo, LogoMark } from './components/BrandLogo';
import { HeroPhoneChat } from './components/HeroPhoneChat';
import { MarqueeBand } from './components/MarqueeBand';
import { RevenueCalculator } from './components/RevenueCalculator';
import {
  BookingButton,
  RevealPhoto,
  WordRevealHeadline,
} from './components/MotionPrimitives';

const WHAT_CHANGES_CARDS = [
  {
    icon: Star,
    heading: 'Your cashiers never have to stop and ask for reviews',
    body: 'With The Google Rating Fix, the AI texts your shopper a short ask after each sale. Good reviews start coming in while your team keeps the checkout line moving.',
  },
  {
    icon: FileCheck2,
    heading: 'You check every word before your message goes live',
    body: 'We write the review ask message with you so it fits your shop. You read and approve the exact note before a single shopper receives it.',
  },
  {
    icon: BellRing,
    heading: 'Your regular shoppers remember your market first',
    body: 'With The Review and Reminder Pack, gentle WhatsApp reminders keep your fresh produce, pantry goods, and seasonal specials top of mind.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Book your free audit call',
    body: 'Pick a time on our calendar that fits around your shop hours. No forms to fill out.',
  },
  {
    number: '02',
    title: 'Get your plan',
    body: 'We look at where you lose shoppers today, write your ask message with you, and give you a clear plan.',
  },
  {
    number: '03',
    title: 'We set it up on your WhatsApp',
    body: 'Once you check the message and approve it, we turn it on so it runs quietly on your WhatsApp.',
  },
];

const AUDIT_TAKEAWAYS = [
  {
    title: 'Where you lose customers today',
    body: 'See the exact gaps between checkout, Google reviews, and repeat visits.',
  },
  {
    title: 'What to automate first',
    body: 'Leave with a clear order of steps tailored to how your counter runs.',
  },
  {
    title: 'A clear price for your business',
    body: 'We walk through your setup and give you a straight price on the call.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'Who is this for?',
    answer:
      'We work with grocers, independent boutique food markets, and neighborhood specialty shops. Everything runs on your WhatsApp so it fits right into your daily counter routine.',
  },
  {
    question: 'What does it cost?',
    answer:
      'It depends on your business and what you want to set up. We do not list prices here. You get a clear plan and a clear price for your shop on the free audit call.',
  },
  {
    question: 'What do you set up?',
    answer:
      'We set up The Google Rating Fix and The Review and Reminder Pack for grocers, independent boutique food markets, and neighborhood specialty shops. After each sale, the AI texts your customer a short ask to rate your shop, and sends helpful WhatsApp reminders. We write the ask message with you, and you check it before it goes live.',
  },
  {
    question: 'How do I start?',
    answer:
      'Book your free 1:1 audit call using any button on this page. You will get your plan on the call, check your custom message, and then we set everything up on your WhatsApp.',
  },
];

function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="rounded-[24px] bg-[#0F2A22] text-[#F4F2EC] p-7 sm:p-12 lg:p-14">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <WordRevealHeadline
            text="How your setup goes live"
            className="text-3xl sm:text-5xl font-bold text-white leading-[1.08]"
          />
        </div>

        <div className="relative">
          {/* Desktop horizontal connecting highlight line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-6 right-6 h-[3px] bg-[#163B30] rounded-full overflow-hidden"
          >
            <motion.div
              style={{
                scaleX: prefersReducedMotion ? 1 : lineScale,
              }}
              className="w-full h-full bg-[#C8F26B] origin-left"
            />
          </div>

          {/* Mobile vertical connecting highlight line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-6 bottom-12 left-6 w-[3px] bg-[#163B30] rounded-full overflow-hidden"
          >
            <motion.div
              style={{
                scaleY: prefersReducedMotion ? 1 : lineScale,
              }}
              className="w-full h-full bg-[#C8F26B] origin-top"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative z-10">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.48,
                  delay: prefersReducedMotion ? 0 : idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex md:flex-col gap-5 md:gap-6 items-start"
              >
                <div className="w-12 h-12 rounded-full bg-[#C8F26B] text-[#0F2A22] font-display font-bold text-base flex items-center justify-center shrink-0 ring-4 ring-[#0F2A22]">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#F4F2EC]/80 leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F2EC] text-[#0F2A22] flex flex-col">
        {/* 1. Top bar */}
        <header className="sticky top-0 z-30 bg-[#0F2A22]/95 backdrop-blur-md border-b border-[#163B30]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-8">
            <a
              href="#"
              aria-label="AisleLoop home"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F26B] rounded-lg"
            >
              <BrandLogo size="sm" />
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F4F2EC]/80"
            >
              <a
                href="#changes"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                What changes
              </a>
              <a
                href="#builds"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Sample builds
              </a>
              <a
                href="#calculator"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Your numbers
              </a>
              <a
                href="#how-it-works"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                How it works
              </a>
              <a
                href="#questions"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Questions
              </a>
            </nav>

            <BookingButton label="Free audit call" size="sm" />
          </div>
        </header>

        <main className="flex-1">
          {/* 2. Hero on the dark colour */}
          <section className="relative overflow-hidden bg-[#0F2A22] text-[#F4F2EC] pt-10 pb-16 sm:pt-16 sm:pb-24">
            {/* Soft drifting highlight glow */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: [0, 28, -16, 0],
                      y: [0, -20, 14, 0],
                      scale: [1, 1.08, 0.96, 1],
                    }
              }
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute -top-24 right-[-10%] w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] rounded-full bg-[#C8F26B]/14 blur-3xl will-change-transform"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-[-10%] w-[320px] h-[320px] rounded-full bg-[#163B30]/70 blur-3xl"
            />

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left column */}
              <div className="lg:col-span-7 flex flex-col items-start">
                <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#163B30] border border-[#C8F26B]/25 text-xs sm:text-sm font-medium text-[#F4F2EC] mb-6">
                  For grocers, independent boutique food markets &amp; neighborhood specialty shops
                </div>

                <WordRevealHeadline
                  as="h1"
                  text="Your happy shoppers leave without leaving a Google review"
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]"
                />

                <p className="mt-5 text-base sm:text-xl text-[#F4F2EC]/85 leading-relaxed max-w-xl">
                  Built for grocers, independent boutique food markets, and
                  neighborhood specialty shops. After each sale, our AI texts
                  your shopper a short review ask and brings regulars back with
                  gentle WhatsApp reminders.
                </p>

                <div className="mt-8 flex flex-col items-start gap-3 w-full sm:w-auto">
                  <BookingButton className="w-full sm:w-auto" />
                  <p className="text-xs sm:text-sm text-[#F4F2EC]/70">
                    Free 1:1 call. You leave with a plan to grow your shop with
                    AI.
                  </p>
                </div>
              </div>

              {/* Right column (below on phone) */}
              <div className="lg:col-span-5">
                <HeroPhoneChat />
              </div>
            </div>
          </section>

          {/* 3. Marquee */}
          <MarqueeBand />

          {/* 4. What changes for you */}
          <section
            id="changes"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
          >
            <div className="max-w-2xl mb-10 sm:mb-14">
              <WordRevealHeadline
                text="What changes for your shop"
                className="text-3xl sm:text-5xl font-bold text-[#0F2A22] leading-[1.08]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHAT_CHANGES_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.heading}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : idx * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-[24px] bg-white p-7 sm:p-8 border border-[#0F2A22]/8 shadow-xs flex flex-col items-start gap-6"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0">
                      <Icon className="w-7 h-7" strokeWidth={2.2} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F2A22] leading-snug">
                        {card.heading}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                        {card.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* 5. Sample builds */}
          <section
            id="builds"
            className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
          >
            <div className="max-w-2xl mb-12 sm:mb-16">
              <WordRevealHeadline
                text="See what we set up for you"
                className="text-3xl sm:text-5xl font-bold text-[#0F2A22] leading-[1.08]"
              />
            </div>

            <div className="space-y-16 sm:space-y-24">
              {/* Row 1: work-1.jpg left */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6">
                  <RevealPhoto
                    src="/work-1.jpg"
                    alt="Staff member smiling at a phone behind the front checkout counter of a neighborhood food market"
                    width={1200}
                    height={800}
                    badgePosition="bottom-left"
                    badge={
                      <div className="rounded-2xl bg-white p-3.5 shadow-lg border border-[#0F2A22]/10 text-[#0F2A22]">
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          <MessageSquare className="w-3.5 h-3.5 text-[#0F2A22]" aria-hidden="true" />
                          <span>WhatsApp Review Ask</span>
                        </div>
                        <p className="mt-1 text-xs text-[#0F2A22]/80 leading-snug">
                          Thank you for visiting today! Tap once to rate your
                          trip on Google.
                        </p>
                        <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] text-[#0F2A22]/55">
                          <span>Sent after checkout</span>
                          <CheckCheck className="w-3 h-3" aria-hidden="true" />
                        </div>
                      </div>
                    }
                  />
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2A22]/60">
                      Sample build
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0F2A22]">
                      The Google Rating Fix
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[20px] bg-white p-5 sm:p-6 border border-[#0F2A22]/8">
                      <h4 className="font-display text-base font-bold text-[#0F2A22]">
                        What you get
                      </h4>
                      <p className="mt-1.5 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                        After each sale, the AI texts your shopper a short ask
                        to rate your store on Google so happy customers can leave
                        a review in one tap.
                      </p>
                    </div>

                    <div className="rounded-[20px] bg-white p-5 sm:p-6 border border-[#0F2A22]/8">
                      <h4 className="font-display text-base font-bold text-[#0F2A22]">
                        What changes for you
                      </h4>
                      <p className="mt-1.5 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                        Good reviews start coming in steadily without your
                        cashier stopping work or asking awkwardly at the
                        register.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2: work-2.jpg right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 lg:order-2">
                  <RevealPhoto
                    src="/work-2.jpg"
                    alt="Shop owner glancing at a phone between customers inside a specialty food market"
                    width={1200}
                    height={800}
                    badgePosition="bottom-right"
                    badge={
                      <div className="rounded-2xl bg-[#0F2A22] p-3.5 shadow-lg text-[#F4F2EC]">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#C8F26B]">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ready for your check</span>
                        </div>
                        <p className="mt-1 text-xs text-[#F4F2EC]/85 leading-snug">
                          Your review ask draft is waiting for your approval
                          before going live.
                        </p>
                      </div>
                    }
                  />
                </div>

                <div className="lg:col-span-6 lg:order-1 space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2A22]/60">
                      Sample build
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0F2A22]">
                      Your Ask Message Checked First
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[20px] bg-white p-5 sm:p-6 border border-[#0F2A22]/8">
                      <h4 className="font-display text-base font-bold text-[#0F2A22]">
                        What you get
                      </h4>
                      <p className="mt-1.5 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                        We write the ask message with you, matched to your
                        store name and greeting style, and send it to you to
                        check before it goes live.
                      </p>
                    </div>

                    <div className="rounded-[20px] bg-white p-5 sm:p-6 border border-[#0F2A22]/8">
                      <h4 className="font-display text-base font-bold text-[#0F2A22]">
                        What changes for you
                      </h4>
                      <p className="mt-1.5 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                        You stay in full control of what your shoppers read.
                        Nothing ever goes out from your store until you approve
                        the wording.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 3: work-3.jpg left */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6">
                  <RevealPhoto
                    src="/work-3.jpg"
                    alt="Happy shopper holding a phone and a paper bag of fresh goods leaving a neighborhood specialty food market"
                    width={1200}
                    height={800}
                    badgePosition="bottom-left"
                    badge={
                      <div className="rounded-2xl bg-white p-3.5 shadow-lg border border-[#0F2A22]/10 text-[#0F2A22]">
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          <BellRing className="w-3.5 h-3.5 text-[#0F2A22]" aria-hidden="true" />
                          <span>Shopper Reminder</span>
                        </div>
                        <p className="mt-1 text-xs text-[#0F2A22]/80 leading-snug">
                          Fresh produce, bakery items, and weekend specials are
                          stocked today. See you soon!
                        </p>
                      </div>
                    }
                  />
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2A22]/60">
                      Sample build
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0F2A22]">
                      The Review and Reminder Pack
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[20px] bg-white p-5 sm:p-6 border border-[#0F2A22]/8">
                      <h4 className="font-display text-base font-bold text-[#0F2A22]">
                        What you get
                      </h4>
                      <p className="mt-1.5 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                        The complete WhatsApp review ask paired with gentle
                        shopper reminders built for grocers, independent
                        boutique food markets, and neighborhood specialty shops.
                      </p>
                    </div>

                    <div className="rounded-[20px] bg-white p-5 sm:p-6 border border-[#0F2A22]/8">
                      <h4 className="font-display text-base font-bold text-[#0F2A22]">
                        What changes for you
                      </h4>
                      <p className="mt-1.5 text-sm sm:text-base text-[#0F2A22]/75 leading-relaxed">
                        First-time visitors turn into regulars who remember your
                        shop for weekly produce, pantry staples, and curated
                        treats.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Proof (Calculator because Case studies is empty) */}
          <RevenueCalculator />

          {/* 7. How it works */}
          <HowItWorksSection />

          {/* 8. Founder */}
          <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <div className="rounded-[24px] bg-white p-7 sm:p-12 border border-[#0F2A22]/8 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center">
              <div className="md:col-span-5 lg:col-span-4">
                <div className="aspect-[4/5] rounded-[24px] bg-[#C8F26B] flex items-center justify-center p-12">
                  <LogoMark className="w-32 h-32 sm:w-36 sm:h-36" inverted />
                </div>
              </div>

              <div className="md:col-span-7 lg:col-span-8 flex flex-col items-start">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A22]">
                  Latha Patel
                </h2>
                <p className="mt-1.5 text-base font-semibold text-[#0F2A22]/70">
                  Founder, AisleLoop
                </p>
                <p className="mt-5 text-base sm:text-lg text-[#0F2A22]/80 leading-relaxed max-w-xl">
                  We help grocers, independent boutique food markets, and
                  neighborhood specialty shops earn steady Google reviews and
                  keep shoppers coming back on WhatsApp.
                </p>
                <div className="mt-7">
                  <BookingButton
                    label="Book a free call with Latha"
                    size="md"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 9. Free audit call, on the dark colour */}
          <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <div className="rounded-[24px] bg-[#0F2A22] text-[#F4F2EC] p-7 sm:p-12 lg:p-14">
              <div className="max-w-2xl">
                <WordRevealHeadline
                  text="Get your AI growth plan in a free 1:1 call"
                  className="text-3xl sm:text-5xl font-bold text-white leading-[1.08]"
                />
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {AUDIT_TAKEAWAYS.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-[20px] bg-[#163B30] p-6 flex flex-col gap-3"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#F4F2EC]/80 leading-relaxed">
                      {item.body}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10">
                <BookingButton />
              </div>
            </div>
          </section>

          {/* 10. Questions */}
          <section
            id="questions"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
          >
            <div className="mb-10 sm:mb-12">
              <WordRevealHeadline
                text="Questions you might have"
                className="text-3xl sm:text-5xl font-bold text-[#0F2A22] leading-[1.08]"
              />
            </div>

            <div className="space-y-4">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-[24px] bg-white border border-[#0F2A22]/8 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F2A22]"
                    >
                      <span className="font-display text-lg sm:text-xl font-bold text-[#0F2A22]">
                        {item.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-9 h-9 rounded-full bg-[#F4F2EC] text-[#0F2A22] flex items-center justify-center shrink-0"
                      >
                        <ChevronDown className="w-5 h-5" aria-hidden="true" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${idx}`}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, y: -6 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, y: -4 }
                          }
                          transition={{ duration: 0.2 }}
                          className="px-6 pb-6 sm:px-7 sm:pb-7"
                        >
                          <p className="text-sm sm:text-base text-[#0F2A22]/80 leading-relaxed">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 11. Closing */}
          <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-12 sm:pb-16">
            <div className="relative overflow-hidden rounded-[24px] bg-[#0F2A22] min-h-[380px] sm:min-h-[440px] flex items-center justify-center text-center p-7 sm:p-14">
              <img
                src="/place.jpg"
                alt="Wide calm view inside a bright boutique food market and neighborhood grocery store"
                width={1200}
                height={800}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#0F2A22]/85"
              />

              <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-7">
                <WordRevealHeadline
                  text="Bring more shoppers back to the market you built"
                  className="text-3xl sm:text-5xl font-bold text-white leading-[1.08]"
                />
                <BookingButton />
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-[#091B16] text-[#F4F2EC] border-t border-[#163B30] pt-10 pb-24 md:pb-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <BrandLogo size="sm" />
            <div className="flex items-center gap-2 text-sm text-[#F4F2EC]/75">
              <MapPin className="w-4 h-4 text-[#C8F26B] shrink-0" aria-hidden="true" />
              <span>For grocers, independent boutique food markets &amp; neighborhood specialty shops</span>
            </div>
          </div>
        </footer>

        {/* Mobile sticky bottom CTA bar */}
        <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#091B16]/95 backdrop-blur-md border-t border-[#163B30] px-4 py-2.5">
          <BookingButton className="w-full" size="md" />
        </div>
      </div>
    </MotionConfig>
  );
}
