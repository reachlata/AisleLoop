import React, { useState } from 'react';
import { AnimatedNumber, BookingButton, WordRevealHeadline } from './MotionPrimitives';

export function RevenueCalculator() {
  const [customersPerMonth, setCustomersPerMonth] = useState(1200);
  const [missedShare, setMissedShare] = useState(15);
  const [averageBasket, setAverageBasket] = useState(60);

  const lostMonthly = Math.round(
    customersPerMonth * (missedShare / 100) * averageBasket
  );
  const lostYearly = lostMonthly * 12;

  return (
    <section
      id="calculator"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="max-w-2xl mb-10 sm:mb-12">
        <WordRevealHeadline
          text="What missed repeat visits cost you"
          className="text-3xl sm:text-5xl font-bold text-[#0F2A22] leading-[1.08]"
        />
        <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/75 leading-relaxed">
          When shoppers leave without leaving a review or getting a gentle
          reminder, many visit another market next week. Slide your numbers
          below to see what that adds up to.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Left: Sliders */}
        <div className="lg:col-span-7 rounded-[24px] bg-white p-6 sm:p-8 border border-[#0F2A22]/8 shadow-xs flex flex-col justify-between gap-7">
          <div>
            <p className="text-sm font-semibold text-[#0F2A22]/70 uppercase tracking-[0.12em]">
              Your numbers
            </p>
          </div>

          <div className="space-y-7">
            {/* Slider 1 */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <label
                  htmlFor="calc-customers"
                  className="text-base font-semibold text-[#0F2A22]"
                >
                  Shoppers each month
                </label>
                <span className="font-display text-xl font-bold text-[#0F2A22] tabular-nums">
                  {customersPerMonth.toLocaleString('en-US')}
                </span>
              </div>
              <input
                id="calc-customers"
                type="range"
                min={200}
                max={5000}
                step={50}
                value={customersPerMonth}
                onChange={(e) => setCustomersPerMonth(Number(e.target.value))}
                className="kirana-slider"
              />
              <div className="flex justify-between text-xs text-[#0F2A22]/55 mt-1.5 tabular-nums">
                <span>200</span>
                <span>5,000</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <label
                  htmlFor="calc-missed"
                  className="text-base font-semibold text-[#0F2A22]"
                >
                  Share who miss their next trip
                </label>
                <span className="font-display text-xl font-bold text-[#0F2A22] tabular-nums">
                  {missedShare}%
                </span>
              </div>
              <input
                id="calc-missed"
                type="range"
                min={5}
                max={50}
                step={1}
                value={missedShare}
                onChange={(e) => setMissedShare(Number(e.target.value))}
                className="kirana-slider"
              />
              <div className="flex justify-between text-xs text-[#0F2A22]/55 mt-1.5 tabular-nums">
                <span>5%</span>
                <span>50%</span>
              </div>
            </div>

            {/* Slider 3 */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <label
                  htmlFor="calc-basket"
                  className="text-base font-semibold text-[#0F2A22]"
                >
                  Average basket size
                </label>
                <span className="font-display text-xl font-bold text-[#0F2A22] tabular-nums">
                  ${averageBasket}
                </span>
              </div>
              <input
                id="calc-basket"
                type="range"
                min={20}
                max={200}
                step={5}
                value={averageBasket}
                onChange={(e) => setAverageBasket(Number(e.target.value))}
                className="kirana-slider"
              />
              <div className="flex justify-between text-xs text-[#0F2A22]/55 mt-1.5 tabular-nums">
                <span>$20</span>
                <span>$200</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Output Panel */}
        <div className="lg:col-span-5 rounded-[24px] bg-[#0F2A22] text-[#F4F2EC] p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-[#F4F2EC]/75">
                Money lost a month
              </p>
              <p className="mt-1 font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
                <AnimatedNumber value={lostMonthly} prefix="$" />
              </p>
            </div>

            <div className="h-px bg-[#163B30]" />

            <div>
              <p className="text-sm font-medium text-[#F4F2EC]/75">
                Money lost a year
              </p>
              <p className="mt-1 font-display text-4xl sm:text-5xl font-bold text-[#C8F26B] tracking-tight">
                <AnimatedNumber value={lostYearly} prefix="$" />
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <p className="text-sm text-[#F4F2EC]/80 leading-relaxed">
              Your estimate. We go through it on the free audit call.
            </p>
            <BookingButton className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
