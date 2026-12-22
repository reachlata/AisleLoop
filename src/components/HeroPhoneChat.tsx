import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { CheckCheck, Store } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'store' | 'customer';
  text: string;
  time: string;
}

interface ChatScenario {
  id: string;
  tabLabel: string;
  contactName: string;
  messages: ChatMessage[];
}

const SCENARIOS: ChatScenario[] = [
  {
    id: 'rating-fix',
    tabLabel: 'Google Rating Fix',
    contactName: 'Corner Harvest Market',
    messages: [
      {
        id: 'rf-1',
        sender: 'store',
        text: 'Hi Maya, thank you for visiting Corner Harvest Market today. Could you tap once to leave us a quick Google rating?',
        time: '5:14 PM',
      },
      {
        id: 'rf-2',
        sender: 'customer',
        text: 'Of course! The seasonal produce and specialty cheeses were great today. Just left a rating.',
        time: '5:16 PM',
      },
      {
        id: 'rf-3',
        sender: 'store',
        text: 'Thank you so much. We appreciate your support.',
        time: '5:16 PM',
      },
    ],
  },
  {
    id: 'ask-message',
    tabLabel: 'Your Ask Message',
    contactName: 'Draft Preview',
    messages: [
      {
        id: 'am-1',
        sender: 'store',
        text: 'Here is the review ask we wrote for your shop: "Hi [Name], thanks for stopping by Fresh Basket today! Mind sharing a quick Google rating?"',
        time: '11:02 AM',
      },
      {
        id: 'am-2',
        sender: 'customer',
        text: 'Can we mention weekend baked goods and keep it warm and friendly?',
        time: '11:04 AM',
      },
      {
        id: 'am-3',
        sender: 'store',
        text: 'Updated and ready for your check. Nothing goes live until you say yes.',
        time: '11:05 AM',
      },
    ],
  },
  {
    id: 'reminder-pack',
    tabLabel: 'Review & Reminder',
    contactName: 'Corner Harvest Market',
    messages: [
      {
        id: 'rp-1',
        sender: 'store',
        text: 'Hi Sam, fresh local berries, sourdough loaves, and small-batch pantry jars just arrived at the market. Wanted you to know first.',
        time: '10:30 AM',
      },
      {
        id: 'rp-2',
        sender: 'customer',
        text: 'Thanks for the heads up! Stopping by after work today.',
        time: '10:34 AM',
      },
      {
        id: 'rp-3',
        sender: 'store',
        text: 'We look forward to seeing you.',
        time: '10:34 AM',
      },
    ],
  },
];

export function HeroPhoneChat() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [userLocked, setUserLocked] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(
    prefersReducedMotion ? 3 : 1
  );

  const activeScenario = SCENARIOS[activeIndex];

  // Type/reveal messages sequentially for the active tab
  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(activeScenario.messages.length);
      return;
    }

    setVisibleCount(1);
    const t1 = window.setTimeout(() => setVisibleCount(2), 1100);
    const t2 = window.setTimeout(() => setVisibleCount(3), 2300);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [activeIndex, activeScenario.messages.length, prefersReducedMotion]);

  // Auto-cycle tabs until user taps one
  useEffect(() => {
    if (prefersReducedMotion || userLocked) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCENARIOS.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, userLocked]);

  const handleSelectTab = (idx: number) => {
    setUserLocked(true);
    setActiveIndex(idx);
  };

  return (
    <div className="w-full max-w-[390px] mx-auto lg:ml-auto">
      {/* Tabs above phone */}
      <div
        role="tablist"
        aria-label="Example chat setups"
        className="flex items-center gap-1.5 p-1 rounded-full bg-[#091B16] border border-[#163B30] mb-4 overflow-x-auto"
      >
        {SCENARIOS.map((scenario, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={scenario.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectTab(idx)}
              className={`flex-1 px-3 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                isActive
                  ? 'bg-[#C8F26B] text-[#0F2A22]'
                  : 'text-[#F4F2EC]/80 hover:text-white'
              }`}
            >
              {scenario.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Phone frame */}
      <div className="rounded-[28px] bg-[#091B16] p-2.5 border border-[#163B30] shadow-xl">
        <div className="rounded-[22px] overflow-hidden bg-[#ECE5DD]">
          {/* WhatsApp Header */}
          <div className="bg-[#0F2A22] px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0">
              <Store className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {activeScenario.contactName}
              </p>
              <p className="text-[11px] text-[#F4F2EC]/70">WhatsApp Business</p>
            </div>
          </div>

          {/* Messages area */}
          <div className="p-4 min-h-[296px] flex flex-col justify-end gap-2.5 bg-[#EFEAE2]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScenario.id}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-2.5"
              >
                {activeScenario.messages
                  .slice(0, visibleCount)
                  .map((msg) => {
                    const isStore = msg.sender === 'store';
                    return (
                      <motion.div
                        key={msg.id}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.97 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug shadow-xs ${
                          isStore
                            ? 'self-end bg-[#D9FDD3] text-[#0F2A22] rounded-tr-xs'
                            : 'self-start bg-white text-[#0F2A22] rounded-tl-xs'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#0F2A22]/55">
                          <span>{msg.time}</span>
                          {isStore && (
                            <CheckCheck className="w-3 h-3 text-[#0F2A22]/70" aria-hidden="true" />
                          )}
                        </div>
                      </motion.div>
                    );
                  })}

                {!prefersReducedMotion &&
                  visibleCount < activeScenario.messages.length && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="self-start bg-white rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-xs inline-flex items-center gap-1.5"
                      aria-label="Typing message"
                    >
                      <motion.span
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        className="w-1.5 h-1.5 rounded-full bg-[#0F2A22]/40"
                      />
                      <motion.span
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                        className="w-1.5 h-1.5 rounded-full bg-[#0F2A22]/40"
                      />
                      <motion.span
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                        className="w-1.5 h-1.5 rounded-full bg-[#0F2A22]/40"
                      />
                    </motion.div>
                  )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs font-medium text-[#F4F2EC]/70">
        Example chat
      </p>
    </div>
  );
}
